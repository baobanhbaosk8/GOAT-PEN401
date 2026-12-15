# Connectivity 3 Final Prep (Pearson Level 3 — CEFR B1)

Ứng dụng web ôn thi cuối kỳ **chi phí 0 đồng**, thiết kế riêng cho giáo trình **Pearson Connectivity Level 3 (Unit 1 – Unit 10)** gồm:
- **Vocabulary Lab:** 767 mục từ vựng, collocation và mẫu câu giao tiếp Unit 1–10 (flashcard + phát âm Web Speech API 0đ + game đua 60 giây *Word Sprint* + điền từ theo ngữ cảnh).
- **Grammar Lab:** Tóm tắt ngữ pháp cả 10 Unit + Trắc nghiệm & Tìm lỗi sai + Giải thích chi tiết + Tự động lưu câu sai vào *Mistake Bank*.
- **Grammar Lessons:** 53 chủ đề theo Unit 1–10, mỗi bài có tab Learn / Examples / Common Mistakes / Practice / Summary, practice 10 câu và tự động đánh dấu hoàn thành (>= 70%).
- **Reading Lab:** Giao diện chia đôi màn hình chuẩn phòng thi, bôi vàng từ khóa (Highlighter), đếm giờ và định vị dẫn chứng (*Evidence Locator*).
- **Writing Studio (Advantage & Disadvantage — 2 Paragraphs):** Khung viết 2 đoạn độc lập (Paragraph 1: Advantages, Paragraph 2: Disadvantages), chèn cụm từ nối 1 chạm, phân tích cân bằng số từ & lặp từ offline, bài mẫu phân tích màu, và nút **Copy Prompt chấm AI 0đ** (hoặc nhập Gemini Free API Key cá nhân).
- **Mock Test:** 2 đề ngẫu nhiên (Standard 35 phút, Marathon 45 phút) + **8 đề thi cố định (Final Paper 1–8)**: đề tổng hợp, đề giữa kỳ Units 1–5, đề Units 6–10, đề chuyên từ vựng – collocation, đề chuyên ngữ pháp – tìm lỗi sai và đề chuyên đọc hiểu. Đề cố định dùng seed nên mọi người làm cùng một đề sẽ thấy đúng cùng một bộ câu hỏi.
- **Test Center:** Unit Test (20 câu/20 phút), Progress Test 1–2 (40 câu/40 phút) và Full Grammar Test (50 câu/50 phút), có điểm theo Unit/chủ đề và lịch sử.

---

## Cách chạy trên máy (cần cài Node.js LTS)

1. Cài **Node.js LTS** tại https://nodejs.org/
2. Mở Terminal trong thư mục dự án và chạy:
```bash
npm install
npm run dev
```
3. Mở đường dẫn `http://localhost:5173` trên trình duyệt.

---

## Đưa lên GitHub Pages — chạy trên web GitHub (0 đồng, không cần Node.js)

Dự án đã được cấu hình sẵn cho GitHub Pages: `npm run build` xuất thẳng bản web tĩnh vào thư mục **`docs/`** (đường dẫn tương đối, chạy được ở `https://<username>.github.io/<ten-repo>/`). Thư mục `docs/` đã được build sẵn trong bộ source này, nên chỉ cần upload là chạy.

### Bước 1 — Tạo repo GitHub
1. Vào https://github.com → bấm dấu **+** góc trên phải → **New repository**.
2. Repository name: `Connectivity3Prep` (hoặc tên bất kỳ, không dấu).
3. Chọn **Public** → bấm **Create repository**.

### Bước 2 — Upload code
1. Ở trang repo mới (đang trống), bấm dòng **uploading an existing file**.
2. Mở thư mục `Connectivity3Prep` trên máy, bôi đen **tất cả** file/thư mục bên trong (gồm `docs`, `src`, `.gitignore`, `index.html`, `package.json`, `package-lock.json`, `vite.config.js`, `firestore.rules`, `README.md`, `BUILD-AND-DEPLOY.bat`, `.github` nếu có) rồi kéo thả vào trang upload.
   - Không có thư mục `node_modules` hay `dist` trong bộ source này — không cần upload chúng.
3. Chờ upload xong → bấm **Commit changes** (giữ nhánh `main`).

### Bước 3 — Bật GitHub Pages
1. Vào tab **Settings** của repo → mục **Pages** (cột trái).
2. **Build and deployment → Source**: chọn **Deploy from a branch**.
3. **Branch**: chọn `main`, thư mục chọn **`/docs`** → bấm **Save**.
4. Chờ 1–2 phút, tải lại trang Pages → link xuất hiện:
   `https://<username>.github.io/Connectivity3Prep/`

### Bước 4 — Cho phép tên miền github.io trên Firebase (để tab "Thi đấu" hoạt động)
1. Vào https://console.firebase.google.com/project/pen401/authentication/settings
2. Mục **Authorized domains** → **Add domain** → nhập `<username>.github.io` (chỉ tên miền, không có `/Connectivity3Prep`).
3. Kiểm tra **Authentication → Sign-in method** đã bật **Anonymous**.
4. Kiểm tra **Firestore Database → Rules** đã dán nội dung tệp `firestore.rules`.

> Ghi chú: nếu chưa làm Bước 4, các phần học (Vocab, Grammar, Reading, Writing, Mock Test, Bài thi) vẫn chạy bình thường trên máy người dùng; chỉ tab **Thi đấu** báo lỗi và sẽ hiện hướng dẫn ngay trên màn hình.

### Cách nhanh hơn — đẩy bằng 1 lần nháy đúp (cần cài Git for Windows)
1. Vẫn làm **Bước 1** ở trên để tạo repo trống trên GitHub (nhớ chọn **Public**, không tick "Add a README").
2. Nháy đúp **`PUSH-TO-GITHUB.bat`** trong thư mục này.
3. Khi cửa sổ hỏi, dán link repo vừa tạo (dạng `https://github.com/<username>/Connectivity3Prep.git`) rồi Enter; nếu Git hỏi đăng nhập GitHub thì chọn **Sign in with your browser**.
4. Xong thì làm tiếp **Bước 3** (bật Pages) và **Bước 4** (thêm domain Firebase).

### Cập nhật web sau khi sửa code (tùy chọn)
- Sửa code trong `src/` → nháy đúp **`BUILD-AND-DEPLOY.bat`** (cần Node.js trên máy) → bản mới được ghi vào `docs/` → upload lại thư mục `docs/` lên repo (Add file → Upload files → kéo thả `docs` → Commit). GitHub Pages tự cập nhật sau ~1 phút.

### Cách khác: Vercel / Netlify / Cloudflare Pages
Nếu dùng các nền tảng này thay cho GitHub Pages:
- Build command: `npm run build`
- Output directory: `docs`
- Framework preset: Vite

---

# Firebase group competitions

The app uses the Firebase web configuration in `src/utils/firebaseCompetition.js` to save each completed result and update a room leaderboard in real time. The configuration values identify a Firebase web app; Firestore rules and sign-in settings control access.

Before classmates can use the shared leaderboard:

1. In Firebase Console for project `pen401`, create a Cloud Firestore database.
2. Open **Authentication → Sign-in method** and enable **Anonymous** sign-in.
3. Publish the rules from `firestore.rules` in **Firestore Database → Rules**.
4. Add the website's domain under **Authentication → Settings → Authorized domains**.

The app records one result document per attempt. Vocabulary, grammar, reading and mixed rounds use a shared, seeded question order. Writing rounds use a 10-point structural rubric and never upload the essay text.

Scores are calculated in each browser, so these rules protect identities and data shape but cannot prevent a determined player from faking a score. Use a trusted Cloud Function to validate answers server-side if the leaderboard will be used for official prizes or grades.
