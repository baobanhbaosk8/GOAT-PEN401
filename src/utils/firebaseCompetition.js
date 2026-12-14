// Firebase's web config identifies the project. Keep access protected with Firebase Auth and
// Firestore rules; this browser config is not a server credential.
const firebaseConfig = {
  apiKey: 'AIzaSyAhaXsOrFtgUIVorMG6-P3NQqWS2dqRRFs',
  authDomain: 'pen401.firebaseapp.com',
  projectId: 'pen401',
  storageBucket: 'pen401.firebasestorage.app',
  messagingSenderId: '32686299777',
  appId: '1:32686299777:web:e110bb89f1599f89ee0b80',
  measurementId: 'G-8EWF7PJZJB'
};

let servicesPromise;

async function getServices() {
  if (!servicesPromise) {
    servicesPromise = (async () => {
      const [appSdk, authSdk, firestoreSdk] = await Promise.all([
        import('firebase/app'),
        import('firebase/auth'),
        import('firebase/firestore')
      ]);
      const app = appSdk.getApps().find((item) => item.name === 'connectivity3-competition')
        || appSdk.initializeApp(firebaseConfig, 'connectivity3-competition');
      const auth = authSdk.getAuth(app);
      const user = auth.currentUser || (await authSdk.signInAnonymously(auth)).user;
      return { db: firestoreSdk.getFirestore(app), user, firestoreSdk };
    })().catch((error) => {
      servicesPromise = null;
      throw error;
    });
  }
  return servicesPromise;
}

function normalizeRoomCode(value) {
  return String(value || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 16);
}

function newRoomCode() {
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `C3-${suffix}`;
}

export async function createCompetitionRoom(config) {
  const { db, user, firestoreSdk } = await getServices();
  const { doc, runTransaction, serverTimestamp } = firestoreSdk;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const code = newRoomCode();
    const roomRef = doc(db, 'competitionRooms', code);
    const room = {
      code,
      ownerUid: user.uid,
      category: config.category,
      unit: config.unit,
      questionCount: config.questionCount,
      version: 1,
      createdAt: serverTimestamp()
    };
    const created = await runTransaction(db, async (transaction) => {
      const existing = await transaction.get(roomRef);
      if (existing.exists()) return false;
      transaction.set(roomRef, room);
      return true;
    });
    if (created) return { ...room, createdAt: null };
  }
  throw new Error('Không tạo được mã phòng mới. Vui lòng thử lại.');
}

export async function joinCompetitionRoom(rawCode) {
  const code = normalizeRoomCode(rawCode);
  if (!/^C3-[A-Z0-9]{4}$/.test(code)) {
    throw new Error('Mã phòng cần có dạng C3-AB12.');
  }
  const { db, firestoreSdk } = await getServices();
  const snapshot = await firestoreSdk.getDoc(firestoreSdk.doc(db, 'competitionRooms', code));
  if (!snapshot.exists()) throw new Error('Không tìm thấy phòng. Kiểm tra lại mã bạn bè gửi.');
  return { code, ...snapshot.data() };
}

export async function subscribeCompetitionAttempts(code, onUpdate, onError) {
  const { db, firestoreSdk } = await getServices();
  return firestoreSdk.onSnapshot(
    firestoreSdk.collection(db, 'competitionRooms', normalizeRoomCode(code), 'attempts'),
    (snapshot) => onUpdate(snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))),
    onError
  );
}

export async function saveCompetitionAttempt(code, attempt, attemptId) {
  const { db, user, firestoreSdk } = await getServices();
  const cleanName = String(attempt.name || '').trim().slice(0, 32) || 'Học viên';
  const record = {
    uid: user.uid,
    name: cleanName,
    category: attempt.category,
    unit: attempt.unit,
    score: Math.max(0, Math.floor(attempt.score)),
    total: Math.max(1, Math.floor(attempt.total)),
    pct: Math.max(0, Math.min(100, Math.round(attempt.pct))),
    timeSec: Math.max(0, Math.floor(attempt.timeSec)),
    submittedAt: firestoreSdk.serverTimestamp()
  };
  const safeAttemptId = String(attemptId || makeAttemptId()).replace(/[^A-Za-z0-9-]/g, '').slice(0, 80);
  const resultRef = firestoreSdk.doc(db, 'competitionRooms', normalizeRoomCode(code), 'attempts', safeAttemptId);
  const saved = await firestoreSdk.runTransaction(db, async (transaction) => {
    const existing = await transaction.get(resultRef);
    if (existing.exists()) return existing.data();
    transaction.set(resultRef, record);
    return record;
  });
  return { id: safeAttemptId, ...saved, submittedAt: saved.submittedAt || new Date() };
}

function makeAttemptId() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

export function competitionInviteUrl(code) {
  const url = new URL(window.location.href);
  url.search = new URLSearchParams({ room: normalizeRoomCode(code) }).toString();
  url.hash = '';
  return url.toString();
}

export function clearCompetitionInviteUrl() {
  const url = new URL(window.location.href);
  url.searchParams.delete('room');
  window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
}
