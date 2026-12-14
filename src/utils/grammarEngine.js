export function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Prepare a question for interactive rendering:
 * - For mcq / error / completion: shuffle options along with their optionExplanations.
 * - For fill / transform: keep as-is.
 */
export function prepareQuestionInstance(q) {
  if (q.type === 'fill' || q.type === 'transform') {
    return { ...q };
  }

  // Error Correction keeps original segment order [A]..[D] if marked, OR shuffles if non-positional;
  // Wait: if the sentence text contains (A)... (B)... (C)... (D)..., keep A-D order so labels match sentence!
  // Otherwise shuffle option positions cleanly.
  const isPositionalLabels =
    q.type === 'error' && /\(A\)|\[A\]/.test(q.question);

  if (isPositionalLabels) {
    return { ...q };
  }

  const indices = q.options.map((_, i) => i);
  const shuffledIndices = shuffleArray(indices);
  const options = shuffledIndices.map((i) => q.options[i]);
  const optionExplanations = q.optionExplanations
    ? shuffledIndices.map((i) => q.optionExplanations[i])
    : null;
  const correctIndex = shuffledIndices.indexOf(q.correctIndex);

  return {
    ...q,
    options,
    optionExplanations,
    correctIndex
  };
}

const CONTRACTION_MAP = [
  [/\bcan't\b/g, 'cannot'],
  [/\bcan not\b/g, 'cannot'],
  [/\bwon't\b/g, 'will not'],
  [/\bshan't\b/g, 'shall not'],
  [/\baren't\b/g, 'are not'],
  [/\bisn't\b/g, 'is not'],
  [/\bwasn't\b/g, 'was not'],
  [/\bweren't\b/g, 'were not'],
  [/\bdon't\b/g, 'do not'],
  [/\bdoesn't\b/g, 'does not'],
  [/\bdidn't\b/g, 'did not'],
  [/\bhaven't\b/g, 'have not'],
  [/\bhasn't\b/g, 'has not'],
  [/\bhadn't\b/g, 'had not'],
  [/\bwouldn't\b/g, 'would not'],
  [/\bcouldn't\b/g, 'could not'],
  [/\bshouldn't\b/g, 'should not'],
  [/\bmustn't\b/g, 'must not'],
  [/\bmightn't\b/g, 'might not'],
  [/\bi'm\b/g, 'i am'],
  [/\byou're\b/g, 'you are'],
  [/\bwe're\b/g, 'we are'],
  [/\bthey're\b/g, 'they are'],
  [/\bhe's\b/g, 'he is'],
  [/\bshe's\b/g, 'she is'],
  [/\bit's\b/g, 'it is'],
  [/\bi've\b/g, 'i have'],
  [/\byou've\b/g, 'you have'],
  [/\bwe've\b/g, 'we have'],
  [/\bthey've\b/g, 'they have'],
  [/\bi'd\b/g, 'i would'],
  [/\bhe'd\b/g, 'he would'],
  [/\bshe'd\b/g, 'she would'],
  [/\bthey'd\b/g, 'they would'],
  [/\bi'll\b/g, 'i will'],
  [/\byou'll\b/g, 'you will'],
  [/\bhe'll\b/g, 'he will'],
  [/\bshe'll\b/g, 'she will'],
  [/\bthey'll\b/g, 'they will'],
  [/\blet's\b/g, 'let us']
];

export function normalizeAnswerText(raw, expandContractions = true) {
  let s = String(raw || '')
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[.!?]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (expandContractions) {
    for (const [pattern, replacement] of CONTRACTION_MAP) {
      s = s.replace(pattern, replacement);
    }
  }
  return s;
}

export function gradeAnswer(q, userResponse) {
  if (q.type === 'fill' || q.type === 'transform') {
    const rawUser = String(userResponse || '').trim();
    if (!rawUser) return false;
    const expand = !q.strictPunctuation;
    const normUser = normalizeAnswerText(rawUser, expand);
    const acceptable = q.acceptableAnswers || [q.correctAnswer];
    return acceptable.some((ans) => {
      if (q.strictPunctuation) {
        return rawUser.replace(/\s+/g, ' ').trim() === String(ans).replace(/\s+/g, ' ').trim();
      }
      return normalizeAnswerText(ans, expand) === normUser;
    });
  }
  return userResponse === q.correctIndex;
}

export function pickBalancedQuestions(topics, unitIds, totalCount) {
  const unitTopics = topics.filter((t) => unitIds.includes(t.unitId));
  const perTopicPool = unitTopics.map((t) =>
    shuffleArray(
      t.exercises.map((ex) => ({
        ...ex,
        unitId: t.unitId,
        topicId: t.id,
        topicTitle: t.title
      }))
    )
  );

  const selected = [];
  let round = 0;
  while (selected.length < totalCount) {
    let addedInRound = false;
    for (const pool of perTopicPool) {
      if (round < pool.length && selected.length < totalCount) {
        selected.push(pool[round]);
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    round += 1;
  }

  return shuffleArray(selected).map(prepareQuestionInstance);
}
