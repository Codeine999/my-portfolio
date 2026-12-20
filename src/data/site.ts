/** Single source for identity, contact and SEO text. Replace the [bracketed] placeholders. */
export const site = {
  brand: 'Codeine',
  initials: 'CD',
  name: 'Codeine',
  email: 'petunda.paksa@gmail.com',
  github: 'https://github.com/codeine',
  githubUsername: 'codeine',
  linkedin: 'https://www.linkedin.com/',
  year: 2026,
  lang: 'th',
  locale: 'th_TH',
  title: 'Freeland — Freelance Software & AI Developer',
  description:
    'Freelance Software & AI Developer ออกแบบและพัฒนาระบบตั้งแต่ MVP ไปจนถึงระดับองค์กร และนำ AI (LLM, RAG, Agents) มาแก้ปัญหาจริงในธุรกิจ',
  themeColor: '#FFFFFF',
} as const;

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'ai', label: 'AI' },
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
] as const;
