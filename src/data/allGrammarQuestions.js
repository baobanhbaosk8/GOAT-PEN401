import { GRAMMAR_QUESTIONS } from './grammar';
import { GRAMMAR_TOPICS } from './grammarCurriculum';

export const ALL_GRAMMAR_QUESTIONS = [
  ...GRAMMAR_QUESTIONS,
  ...GRAMMAR_TOPICS.flatMap((topic) =>
    topic.exercises.map((ex) => ({
      ...ex,
      unitId: topic.unitId,
      topicId: topic.id,
      topicTitle: topic.title
    }))
  )
];
