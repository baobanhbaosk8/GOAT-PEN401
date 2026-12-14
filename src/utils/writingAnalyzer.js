const COHESIVE_DEVICES = [
  'first and foremost',
  'on the one hand',
  'on the other hand',
  'furthermore',
  'moreover',
  'in addition',
  'for example',
  'for instance',
  'however',
  'nevertheless',
  'consequently',
  'as a result',
  'therefore',
  'finally',
  'first',
  'second',
  'while',
  'although',
  'whereas',
  'one major advantage',
  'one primary drawback',
  'another benefit',
  'another drawback'
];

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'if', 'in', 'on', 'at', 'to', 'for', 'of',
  'with', 'by', 'from', 'as', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'can', 'could', 'may',
  'might', 'must', 'should', 'that', 'this', 'these', 'those', 'it', 'its', 'they',
  'their', 'them', 'we', 'our', 'you', 'your', 'not', 'no', 'so', 'than', 'more',
  'most', 'also', 'such', 'there', 'which', 'who', 'when', 'where', 'while', 'one',
  'two', 'many', 'much', 'some', 'all', 'other', 'another'
]);

const UPGRADE_SUGGESTIONS = {
  good: 'beneficial / effective / valuable',
  bad: 'harmful / detrimental / inconvenient',
  advantage: 'benefit / merit / positive aspect',
  advantages: 'benefits / merits',
  disadvantage: 'drawback / limitation / negative aspect',
  disadvantages: 'drawbacks / limitations',
  people: 'individuals / residents / learners / commuters',
  very: 'significantly / considerably / highly',
  thing: 'factor / aspect / issue',
  things: 'factors / aspects / features'
};

export function countWords(text) {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

export function analyzeTwoParagraphEssay(p1, p2) {
  const p1Words = countWords(p1);
  const p2Words = countWords(p2);
  const totalWords = p1Words + p2Words;
  const finalSentence = p2.trim().split(/(?<=[.!?])\s+/).filter(Boolean).at(-1) || '';
  const overallAtEnd = /^Overall,\s+.+[.!?]$/i.test(finalSentence.trim());

  const combined = `${p1} ${p2}`;
  const lower = combined.toLowerCase();

  const usedConnectors = COHESIVE_DEVICES.filter((phrase) => {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escaped}\\b`, 'i').test(lower);
  });

  const contractions =
    combined.match(/\b[a-z]+(?:n't|'re|'ve|'ll|'d|'m|'s)\b/gi) || [];

  // Word repetition check (3+ times on content words >= 4 chars or tracked words)
  const tokens = lower.match(/\b[a-z]{3,}\b/g) || [];
  const freq = {};
  for (const token of tokens) {
    if (STOP_WORDS.has(token)) continue;
    freq[token] = (freq[token] || 0) + 1;
  }

  const repeatedWords = Object.entries(freq)
    .filter(([word, count]) => count >= 3 || (UPGRADE_SUGGESTIONS[word] && count >= 2))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([word, count]) => ({
      word,
      count,
      suggestion: UPGRADE_SUGGESTIONS[word] || null
    }));

  // Balance check
  let balanceStatus = 'empty';
  let balanceLabel = 'Hãy nhập nội dung cả 2 đoạn để kiểm tra cân đối.';
  if (p1Words > 0 && p2Words > 0) {
    const diff = Math.abs(p1Words - p2Words);
    const maxLen = Math.max(p1Words, p2Words);
    const ratioDiff = diff / maxLen;
    if (p1Words < 50 || p2Words < 50) {
      balanceStatus = 'short';
      balanceLabel = 'Mỗi đoạn nên đạt ít nhất 70–80 từ để đủ ý & ví dụ.';
    } else if (ratioDiff > 0.35) {
      balanceStatus = 'unbalanced';
      balanceLabel =
        p1Words > p2Words
          ? 'Đoạn 1 (Advantages) đang dài hơn khá nhiều — hãy bổ sung thêm ý/ví dụ cho Đoạn 2.'
          : 'Đoạn 2 (Disadvantages) đang dài hơn khá nhiều — hãy bổ sung thêm ý/ví dụ cho Đoạn 1.';
    } else {
      balanceStatus = 'balanced';
      balanceLabel = 'Độ dài 2 đoạn khá cân đối! (Chuẩn 2-paragraph)';
    }
  } else if (p1Words > 0 || p2Words > 0) {
    balanceStatus = 'short';
    balanceLabel = 'Đừng quên viết đủ cả 2 đoạn (Paragraph 1: Advantages & Paragraph 2: Disadvantages).';
  }

  return {
    p1Words,
    p2Words,
    totalWords,
    overallAtEnd,
    overallLabel: overallAtEnd
      ? 'Câu Overall đã nằm ở cuối Paragraph 2.'
      : 'Hãy thêm câu Overall để tóm tắt cả ưu điểm và nhược điểm ở cuối Paragraph 2.',
    usedConnectors,
    contractions: [...new Set(contractions)],
    repeatedWords,
    balanceStatus,
    balanceLabel
  };
}

export function buildGradingPrompt(promptText, p1, p2) {
  return `Bạn là giám khảo chấm thi tiếng Anh trình độ B1-B2 (giáo trình Pearson Connectivity Level 3).
Hãy chấm và sửa bài viết dạng "Advantage and Disadvantage (chỉ gồm 2 đoạn thân bài độc lập: Paragraph 1 = Advantages, Paragraph 2 = Disadvantages, KHÔNG yêu cầu mở bài/kết bài riêng)".

ĐỀ BÀI:
${promptText}

BÀI VIẾT CỦA TÔI:
[Paragraph 1 - Advantages]
${p1.trim() || '(Chưa viết)'}

[Paragraph 2 - Disadvantages]
${p2.trim() || '(Chưa viết)'}

Hãy phản hồi ngắn gọn bằng tiếng Việt theo 4 mục:
1. Điểm ước lượng (thang 10) theo 4 tiêu chí: Task Response (cân bằng 2 đoạn), Coherence (từ nối), Vocabulary (từ vựng học thuật B1+), Grammar.
2. Lỗi ngữ pháp / dùng từ cần sửa ngay (chỉ rõ câu sai -> câu sửa).
3. Gợi ý 3 cụm từ vựng/cấu trúc hay hơn (chuẩn Connectivity 3) để nâng band điểm.
4. Viết lại 1 phiên bản nâng cấp mượt hơn vẫn giữ nguyên 2 đoạn.`;
}
