import { VOCABULARY_ITEMS } from '../data/vocabulary';
import { GRAMMAR_QUESTIONS } from '../data/grammar';
import { READING_PASSAGES } from '../data/reading';
import { ADDITIONAL_READING_PASSAGES } from '../data/readingSupplemental';
import { WRITING_PROMPTS } from '../data/writing';
import { analyzeTwoParagraphEssay } from './writingAnalyzer';

export const COMPETITION_CATEGORIES = [
  { id: 'vocabulary', label: 'Vocabulary', title: 'Từ vựng' },
  { id: 'grammar', label: 'Grammar', title: 'Ngữ pháp' },
  { id: 'reading', label: 'Reading', title: 'Đọc hiểu' },
  { id: 'writing', label: 'Writing', title: 'Writing theo rubric' },
  { id: 'mixed', label: 'Mixed', title: 'Thi hỗn hợp' }
];

function hashSeed(seed) {
  let hash = 2166136261;
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createRng(seed) {
  let state = hashSeed(seed) || 1;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function shuffle(list, rng) {
  const output = [...list];
  for (let index = output.length - 1; index > 0; index -= 1) {
    const other = Math.floor(rng() * (index + 1));
    [output[index], output[other]] = [output[other], output[index]];
  }
  return output;
}

function matchesUnit(item, unit) {
  return unit === 'all' || Number(item.unit) === Number(unit);
}

function makeVocabularyPool(unit, rng) {
  const source = VOCABULARY_ITEMS.filter((item) => matchesUnit(item, unit));
  return shuffle(source, rng).map((item) => {
    const distractors = shuffle(
      source.filter((other) => other.id !== item.id && other.meaningVi !== item.meaningVi),
      rng
    ).slice(0, 3);
    const choices = shuffle([item, ...distractors], rng);
    return {
      id: `vocab-${item.id}`,
      skill: 'vocabulary',
      unit: item.unit,
      prompt: `Choose the best meaning of “${item.word}”.`,
      context: item.example,
      choices: choices.map((choice) => choice.meaningVi),
      correctIndex: choices.findIndex((choice) => choice.id === item.id)
    };
  });
}

function makeGrammarPool(unit, rng) {
  return shuffle(GRAMMAR_QUESTIONS.filter((item) => matchesUnit(item, unit)), rng)
    .filter((item) => item.options?.length >= 2 && Number.isInteger(item.correctIndex))
    .map((item) => {
      const options = item.options.map((text, index) => ({ text, correct: index === item.correctIndex }));
      const choices = shuffle(options, rng);
      return {
        id: `grammar-${item.id}`,
        skill: 'grammar',
        unit: item.unit,
        prompt: item.question,
        choices: choices.map((choice) => choice.text),
        correctIndex: choices.findIndex((choice) => choice.correct)
      };
    });
}

function makeReadingPool(unit, rng) {
  const passages = [...READING_PASSAGES, ...ADDITIONAL_READING_PASSAGES]
    .filter((passage) => matchesUnit(passage, unit));
  return shuffle(passages.flatMap((passage) => {
    const context = (passage.paragraphs || []).map((part) => part.text).join('\n\n');
    return (passage.questions || []).filter((question) => question.options?.length >= 2)
      .map((question) => {
        const options = question.options.map((text, index) => ({ text, correct: index === question.correctIndex }));
        const choices = shuffle(options, rng);
        return {
          id: `reading-${question.id}`,
          skill: 'reading',
          unit: passage.unit,
          passageTitle: passage.title,
          context,
          prompt: question.question,
          choices: choices.map((choice) => choice.text),
          correctIndex: choices.findIndex((choice) => choice.correct)
        };
      });
  }), rng);
}

function makeWritingPrompt(unit, rng) {
  const eligible = WRITING_PROMPTS.filter((prompt) => unit === 'all' || Number(prompt.unit.replace(/\D/g, '')) === Number(unit));
  const selected = shuffle(eligible.length ? eligible : WRITING_PROMPTS, rng)[0];
  return {
    id: `writing-${selected.id}`,
    skill: 'writing',
    unit: selected.unit,
    prompt: selected.prompt,
    title: selected.topic
  };
}

export function buildCompetitionDeck({ category, unit = 'all', questionCount = 10, roomCode }) {
  const rng = createRng(`${roomCode}|${category}|${unit}`);
  if (category === 'writing') return [makeWritingPrompt(unit, rng)];

  const pools = {
    vocabulary: makeVocabularyPool(unit, rng),
    grammar: makeGrammarPool(unit, rng),
    reading: makeReadingPool(unit, rng)
  };
  let selected;
  if (category === 'mixed') {
    const buckets = Object.values(pools).map((pool) => [...pool]);
    selected = [];
    while (selected.length < questionCount && buckets.some((pool) => pool.length)) {
      for (const pool of buckets) {
        if (selected.length >= questionCount) break;
        if (pool.length) selected.push(pool.shift());
      }
    }
  } else {
    selected = pools[category] || [];
  }
  const questionPool = shuffle(selected, rng).slice(0, Math.max(1, questionCount));
  return questionPool.map((question) => {
    if (!question.choices) return question;
    const options = question.choices.map((text, index) => ({ text, correct: index === question.correctIndex }));
    const choices = shuffle(options, rng);
    return {
      ...question,
      choices: choices.map((choice) => choice.text),
      correctIndex: choices.findIndex((choice) => choice.correct)
    };
  });
}

export function scoreWritingCompetition(p1, p2) {
  const analysis = analyzeTwoParagraphEssay(p1, p2);
  const advTerms = (p1.match(/\b(advantage|benefit|positive|helpful|valuable|improve|convenient)\w*\b/gi) || []).length;
  const disTerms = (p2.match(/\b(disadvantage|drawback|problem|risk|negative|difficult|challenge|cost)\w*\b/gi) || []).length;
  const exampleCount = (`${p1} ${p2}`.match(/\b(for example|for instance|such as)\b/gi) || []).length;
  const paragraphOneWordCount = analysis.p1Words;
  const paragraphTwoWordCount = analysis.p2Words;
  const checks = [
    paragraphOneWordCount >= 70,
    paragraphTwoWordCount >= 70,
    advTerms >= 1,
    advTerms >= 2,
    disTerms >= 1,
    disTerms >= 2,
    analysis.overallAtEnd,
    exampleCount >= 2,
    analysis.usedConnectors.length >= 3,
    analysis.balanceStatus === 'balanced'
  ];
  return {
    score: checks.filter(Boolean).length,
    total: checks.length,
    checks: [
      { label: 'Paragraph 1 has 70+ words', ok: checks[0] },
      { label: 'Paragraph 2 has 70+ words', ok: checks[1] },
      { label: 'Paragraph 1 discusses advantages', ok: checks[2] },
      { label: 'Paragraph 1 develops two benefit points', ok: checks[3] },
      { label: 'Paragraph 2 discusses disadvantages', ok: checks[4] },
      { label: 'Paragraph 2 develops two drawback points', ok: checks[5] },
      { label: 'Overall statement ends Paragraph 2', ok: checks[6] },
      { label: 'At least two examples are included', ok: checks[7] },
      { label: 'Uses three or more linking expressions', ok: checks[8] },
      { label: 'Paragraph lengths are balanced', ok: checks[9] }
    ]
  };
}
