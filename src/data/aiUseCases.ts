/** Apps the customer already has, shown on the left of the flow diagram. */
export const apps = [
  { title: 'เว็บไซต์', sub: 'Next.js · Astro' },
  { title: 'LINE OA / แชท', sub: 'ลูกค้าทักทุกช่องทาง' },
  { title: 'CRM / ERP', sub: 'ระบบเดิมที่ใช้อยู่' },
  { title: 'แอปมือถือ', sub: 'iOS · Android' },
];

/** The AI layer, left to right: how a question becomes an answer or an action. */
export const stages = [
  { no: '01', name: 'Ingest', sub: 'PDF · เว็บ · DB' },
  { no: '02', name: 'Embed', sub: 'embeddings' },
  { no: '03', name: 'Retrieve', sub: 'pgvector', highlight: true },
  { no: '04', name: 'Reason', sub: 'LLM + Agents' },
  { no: '05', name: 'Act', sub: 'tools · API' },
];

export const guardrails = { name: 'Guardrails', text: 'สิทธิ์ข้อมูล · audit log · คุมต้นทุน · fallback เมื่อโมเดลล่ม' };

/** Model providers the layer can talk to. */
export const models = [
  { name: 'GPT', vendor: 'OpenAI', logo: '/models/openai.png' },
  { name: 'Claude', vendor: 'Anthropic', logo: '/models/claude.png' },
  { name: 'Gemini', vendor: 'Google', logo: '/models/gemini.png' },
  { name: 'Qwen', vendor: 'Alibaba', logo: '/models/qwen.png' },
];

export const services = [
  { no: '01', title: 'ค้นหาความรู้จากเอกสาร', text: 'AI ตอบจากคู่มือ PDF และฐานข้อมูลของคุณ พร้อมบอกที่มาทุกคำตอบ' },
  { no: '02', title: 'เชื่อมแอปเข้ากับ AI', text: 'ต่อ AI เข้ากับ LINE เว็บไซต์ หรือแอปที่ลูกค้าใช้อยู่ ผ่าน API' },
  { no: '03', title: 'AI วิเคราะห์ข้อมูล', text: 'ถามเป็นภาษาไทย ได้คำตอบเป็นตัวเลขและกราฟจากข้อมูลจริง' },
  { no: '04', title: 'สร้างบริการ AI ของคุณ', text: 'เปลี่ยน AI เป็นบริการที่ขายได้ ครบทั้งสมาชิก คิดเงิน และ API' },
  { no: '05', title: 'นำ AI เข้าระบบเดิม', text: 'เพิ่มความสามารถ AI ให้ CRM ERP หรือหลังบ้านที่ใช้อยู่ ไม่ต้องรื้อใหม่' },
];
