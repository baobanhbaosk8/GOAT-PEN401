import { UNIT_1_TOPICS } from './unit1';
import { UNIT_2_TOPICS } from './unit2';
import { UNIT_3_TOPICS } from './unit3';
import { UNIT_4_TOPICS } from './unit4';
import { UNIT_5_TOPICS } from './unit5';
import { UNIT_6_TOPICS } from './unit6';
import { UNIT_7_TOPICS } from './unit7';
import { UNIT_8_TOPICS } from './unit8';
import { UNIT_9_TOPICS } from './unit9';
import { UNIT_10_TOPICS } from './unit10';

export const GRAMMAR_TOPICS = [
  ...UNIT_1_TOPICS,
  ...UNIT_2_TOPICS,
  ...UNIT_3_TOPICS,
  ...UNIT_4_TOPICS,
  ...UNIT_5_TOPICS,
  ...UNIT_6_TOPICS,
  ...UNIT_7_TOPICS,
  ...UNIT_8_TOPICS,
  ...UNIT_9_TOPICS,
  ...UNIT_10_TOPICS
];

export const TOPICS_BY_UNIT = GRAMMAR_TOPICS.reduce((acc, topic) => {
  if (!acc[topic.unitId]) acc[topic.unitId] = [];
  acc[topic.unitId].push(topic);
  return acc;
}, {});

export const TOTAL_GRAMMAR_TOPICS = GRAMMAR_TOPICS.length;
