import type { Category } from '../types';

export const categories: Category[] = [
  { id: 'c1', key: 'action', name: { en: 'Action & Adventure', ar: 'أكشن ومغامرة' }, description: { en: 'Story-driven thrills and epic journeys.', ar: 'إثارة قصصية ورحلات ملحمية.' }, icon: 'swords' },
  { id: 'c2', key: 'rpg', name: { en: 'RPG & Open World', ar: 'تقمص أدوار وعالم مفتوح' }, description: { en: 'Vast worlds and deep character progression.', ar: 'عوالم واسعة وتطور عميق للشخصيات.' }, icon: 'map' },
  { id: 'c3', key: 'multiplayer', name: { en: 'Multiplayer', ar: 'متعدد اللاعبين' }, description: { en: 'Team up or compete with friends.', ar: 'تعاون أو تنافس مع الأصدقاء.' }, icon: 'users' },
  { id: 'c4', key: 'fps', name: { en: 'FPS', ar: 'تصويب منظور أول' }, description: { en: 'Fast-paced competitive shooters.', ar: 'ألعاب تصويب سريعة وتنافسية.' }, icon: 'crosshair' },
  { id: 'c5', key: 'racing', name: { en: 'Racing', ar: 'سباقات' }, description: { en: 'Speed, style, and precision.', ar: 'سرعة وأناقة ودقة.' }, icon: 'gauge' },
  { id: 'c6', key: 'strategy', name: { en: 'Strategy', ar: 'استراتيجية' }, description: { en: 'Plan, build, and outsmart opponents.', ar: 'خطط وابنِ وتفوق على الخصوم.' }, icon: 'chess' },
];
