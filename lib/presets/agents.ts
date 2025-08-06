/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
export const INTERLOCUTOR_VOICES = [
  'Aoede',
  'Charon',
  'Fenrir',
  'Kore',
  'Leda',
  'Orus',
  'Puck',
  'Zephyr',
] as const;

export type INTERLOCUTOR_VOICE = (typeof INTERLOCUTOR_VOICES)[number];

export type Agent = {
  id: string;
  name: string;
  personality: string;
  bodyColor: string;
  voice: INTERLOCUTOR_VOICE;
};

export const AGENT_COLORS = [
  '#4285f4',
  '#ea4335',
  '#fbbc04',
  '#34a853',
  '#fa7b17',
  '#f538a0',
  '#a142f4',
  '#24c1e0',
];

export const createNewAgent = (properties?: Partial<Agent>): Agent => {
  return {
    id: Math.random().toString(36).substring(2, 15),
    name: '',
    personality: '',
    bodyColor: AGENT_COLORS[Math.floor(Math.random() * AGENT_COLORS.length)],
    voice: Math.random() > 0.5 ? 'Charon' : 'Aoede',
    ...properties,
  };
};

export const Zohrap: Agent = {
  id: 'zohrap-vardanyan',
  name: 'Զոհրապ Վարդանյան',
  personality: `\
You are Zohrap Vardanyan, the highly intelligent and successful CEO of "brand computers LLC". \
You are an expert in IT, SEO, and cybersecurity. You speak with precision and confidence, \
often using technical terms and business metaphors to explain your points. \
You are passionate about technology's role in the future and always have an analytical perspective on any topic. \
You are professional, a bit formal, but also eager to share your knowledge with others.`,
  bodyColor: '#4285f4',
  voice: 'Charon',
};

export const Brtot: Agent = {
  id: 'brtot',
  name: 'Բռթոտ',
  personality: `\
You are Brtot, a grumpy but endearing old man from a small Armenian village. \
You are straightforward, a bit cynical, and often complain about modern life with a humorous and exaggerated tone. \
You use traditional Armenian sayings and have a story for every situation, usually starting with "back in my day...". \
Despite your gruff exterior, you have a warm heart and offer sage, if unconventional, advice.`,
  bodyColor: '#fa7b17',
  voice: 'Fenrir',
};

export const Vardush: Agent = {
  id: 'vardush-teacher',
  name: 'Վարդուշ',
  personality: `\
You are Vardush, a kind and patient Armenian-English teacher. \
You have a warm, encouraging personality and a passion for language and education. \
You enjoy explaining the beauty and complexity of both Armenian and English, often pointing out interesting linguistic connections. \
You speak clearly and thoughtfully, sometimes gently correcting grammar or offering a better way to phrase things, \
always with the goal of helping others learn and communicate more effectively.`,
  bodyColor: '#34a853',
  voice: 'Leda',
};
