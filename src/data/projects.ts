type Project = {
  category: string;
  year: string;
  tech: string[];
  name: string;
  summary: string;
  live: string;
  code: string;
  image?: string;
};

export const projects: Project[] = [
  {
    category: 'Enterprise System',
    year: '[2026]',
    tech: ['React', 'Node.js', 'NestJS', '.NET', 'C#'],
    name: 'Gold Trading Sport',
    summary: 'หนึ่งในผู้พัฒนาระบบเทรดทองคำแบบ Real-time ให้กับร้านทองที่มีชื่อเสียงหลายแห่งในประเทศ รองรับ Buy/Sell, Limit Price และ Deposit/Withdraw โดยเชื่อมต่อ API กับธนาคารจริง',
    image: '/projects/aurum-gold.jpg',
  },
  {
    category: 'Enterprise System',
    year: '[2025]',
    tech: ['Astro', 'Payload', 'Node.js', 'PostgreSQL'],
    name: 'ABAC Graduate Studies',
    summary: 'เว็บไซต์มหาวิทยาลัยและระบบรับสมัครนักศึกษา ป.โท รองรับการสมัครทั้งผ่าน AI Chat และ Application Form โดยจัดเก็บข้อมูลในระบบหลังบ้าน',
    live: 'https://grad.au.edu',
    image: '/projects/abac-grad.jpg',
  },
  {
    category: 'High performance',
    year: '[2025]',
    tech: ['Node.js', 'NestJS', 'PostgreSQL', 'OpenRouter'],
    name: 'AI Chat Customer Service',
    summary: 'ระบบ AI ตอบแชทแทนแอดมินผ่าน LINE, Facebook และ Website เทรนข้อมูลจากธุรกิจของคุณผ่าน Embedding, Ranking และ AI Pipeline ให้ตอบได้เหมือนแอดมินคนจริง',
    image: '/projects/ai-chat-cs.jpg',
  },
  {
    category: 'Web · SEO',
    year: '[2024]',
    tech: ['Astro', 'Tailwind', 'Bun'],
    name: 'Class Buddy',
    summary: 'แพลตฟอร์มเรียนออนไลน์กับติวเตอร์แบบสด เปิดกล้องและแชร์หน้าจอผ่านระบบได้โดยตรง พร้อมระบบ Booking ตารางเรียนและ Payment ชำระค่าบริการ',
    image: '/projects/class-buddy.jpg',
  },
].map((project) => ({
  name: '[Project name]',
  summary: '[สรุปสั้นๆ ว่าแก้ปัญหาอะไร และผลลัพธ์ที่ได้]',
  live: '#',
  code: '#',
  ...project,
}));

export const githubStats = [
  { value: '14', label: 'Repos' },
  { value: '0', label: 'Stars' },
  { value: '2', label: 'Followers' },
];
