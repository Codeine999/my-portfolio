export type Lang = 'th' | 'en';

export const translations = {
  // Base / Navigation
  'skip.main': {
    th: 'ข้ามไปเนื้อหาหลัก',
    en: 'Skip to main content',
  },
  'nav.letsTalk': {
    th: 'Let’s talk',
    en: 'Let’s talk',
  },
  'nav.menuLabel': {
    th: 'เปิดเมนู',
    en: 'Open menu',
  },

  // Hero
  'hero.hello': {
    th: 'สวัสดี',
    en: 'Hello',
  },
  'hero.iam': {
    th: 'ผมคือ Freelance',
    en: "I'm a Freelance",
  },
  'hero.desc': {
    th: 'ออกแบบและพัฒนาระบบตั้งแต่ MVP ไปจนถึงระดับ Enterprise สามารถพัฒนา Application ที่ซับซ้อนและรองรับผู้ใช้งานจำนวนมาก และนำ AI มาเชื่อมต่อกับ Backend ทำเป็น AI Service',
    en: 'I design and engineer systems from MVP to enterprise scale—building complex, high-traffic applications and integrating AI into backend architectures as reliable AI services.',
  },
  'hero.cta.work': {
    th: 'View my work',
    en: 'View my work',
  },
  'hero.cta.contact': {
    th: 'Get in touch',
    en: 'Get in touch',
  },

  // About
  'about.intro.lead': {
    th: 'สวัสดีครับ ผม เพชรอันดา เป็น Full Stack Developer ที่ทำงานมา 1.5 ปี ในสายงาน Fintech (Finance Technology) 1 ปี',
    en: "Hi, I'm Petunda—a Full Stack Developer with 1.5 years of industry experience, including a year specialising in Fintech (Financial Technology).",
  },
  'about.intro.body': {
    th: 'มีประสบการณ์ในการพัฒนา project application ที่ซับซ้อน สามารถพัฒนา application ได้ทุกรูปแบบทั้ง web application, mobile และ backend ทุกระบบ รวมถึงมีประสบการณ์ในการทำ AI application สามารถ end to end project ได้ภายในคนเดียว เคยทำงานให้ทั้งภาครัฐและเอกชน',
    en: 'I have hands-on experience architecting complex software across web, mobile, and backend systems, as well as production AI applications. Capable of delivering projects end to end independently, I have worked with both public-sector institutions and private enterprises.',
  },
  'about.stat.0.label': {
    th: 'ปีประสบการณ์',
    en: 'Years experience',
  },
  'about.stat.1.label': {
    th: 'โปรเจกต์ที่ส่งมอบ',
    en: 'Projects delivered',
  },
  'about.stat.2.label': {
    th: 'อุตสาหกรรม',
    en: 'Industries served',
  },
  'about.exp.0.summary': {
    th: 'กำลังเปิดรับโปรเจกต์ใหม่ — พร้อมช่วยออกแบบและพัฒนาระบบ Web, Mobile, Backend และ AI Application สามารถทำโปรเจกต์ที่มีความซับซ้อนสูง และรองรับการ Scale ผู้ใช้งานได้ระดับแสนถึงล้านคน',
    en: 'Currently available for new engagements—ready to architect and build web, mobile, backend, and AI applications engineered for high complexity and scalable from hundreds of thousands to millions of users.',
  },
  'about.exp.1.summary': {
    th: 'พัฒนาระบบซื้อขายทองคำแบบ Real-time ร่วมกับทีม ดูแล Logic การซื้อขาย (Buy & Sell), Order, ระบบ Gold Stock และรับราคาทองคำจากต่างประเทศกระจายผ่าน Socket ส่งให้ผู้ใช้',
    en: 'Collaborated on a real-time gold trading platform, owning buy/sell trading logic, order processing, and gold inventory management, while ingesting international price feeds and broadcasting live updates to users via WebSockets.',
  },
  'about.exp.2.summary': {
    th: 'พัฒนาระบบจองหาเพื่อนไปเที่ยว และแพลตฟอร์มเรียนออนไลน์กับติวเตอร์แบบ Live พร้อมชำระเงินผ่าน Omise Payment Gateway',
    en: 'Built a travel companion booking platform and a live online tutoring system featuring integrated payments via Omise Payment Gateway.',
  },

  // Services
  'services.desc': {
    th: 'ไม่ว่าจะเป็นเว็บแอประดับกลาง หรือระบบที่มีความซับซ้อนสูง ออกแบบให้ถูกตั้งแต่โครงสร้าง เพื่อให้ระบบโตต่อได้โดยไม่ต้องรื้อใหม่',
    en: 'Whether you need a focused web app or a highly complex platform, every system is architected properly from day one so it can scale smoothly without costly rewrites.',
  },
  'services.complexity.0.sub': {
    th: 'เว็บไซต์ / SEO',
    en: 'Websites & SEO',
  },
  'services.complexity.1.sub': {
    th: 'ทดสอบไอเดียให้ไว',
    en: 'Validate ideas rapidly',
  },
  'services.complexity.2.sub': {
    th: 'Multi-tenant, billing',
    en: 'Multi-tenant & billing',
  },
  'services.complexity.3.sub': {
    th: 'ERP, workflow, roles',
    en: 'ERP, workflows & roles',
  },
  'services.complexity.4.sub': {
    th: 'Realtime, event-driven',
    en: 'Real-time & event-driven',
  },
  'services.card.saas': {
    th: 'ระบบ multi-tenant, auth, subscription & billing, dashboard และ admin panel พร้อมใช้งานจริง',
    en: 'Production-ready multi-tenant architecture, authentication, subscriptions & billing, analytics dashboards, and admin panels.',
  },
  'services.card.business': {
    th: 'ERP, CRM, back-office และ workflow ที่ซับซ้อน พร้อมระบบสิทธิ์ (roles & permissions) ละเอียด',
    en: 'Custom ERP, CRM, back-office tools, and intricate business workflows complete with granular role-based access control.',
  },
  'services.small.0.text': {
    th: 'REST, GraphQL, gRPC เชื่อม payment, third-party และระบบเดิมขององค์กร',
    en: 'REST, GraphQL, and gRPC integrations connecting payment gateways, third-party APIs, and legacy enterprise systems.',
  },
  'services.small.1.text': {
    th: 'WebSocket, live collaboration, notification และ dashboard ที่อัปเดตทันที',
    en: 'WebSockets, live collaboration, instant notifications, and real-time dashboards built for low-latency updates.',
  },
  'services.small.2.text': {
    th: 'Microservices, message queue, event-driven ออกแบบให้ทนทานและ scale ได้จริง',
    en: 'Microservices, message queues, and event-driven systems engineered for fault tolerance and genuine horizontal scale.',
  },

  // AI Solutions
  'ai.desc': {
    th: 'ผมพัฒนา AI application และเชื่อมแอปที่คุณมีอยู่เข้ากับ AI เพื่อสร้างบริการใหม่ ตั้งแต่ค้นหาความรู้จากเอกสาร วิเคราะห์ข้อมูล ไปจนถึงบริการ AI ของคุณเอง ด้วย RAG, Vector search และ API จาก GPT, Claude, Gemini, Qwen',
    en: 'I build custom AI applications and connect existing products to AI to unlock new capabilities—from document knowledge retrieval and data analytics to standalone AI products—powered by RAG, vector search, and APIs from GPT, Claude, Gemini, and Qwen.',
  },
  'ai.cta.consult': {
    th: 'ปรึกษาโปรเจกต์ AI',
    en: 'Discuss an AI project',
  },
  'ai.cta.work': {
    th: 'ดูผลงาน',
    en: 'View work',
  },
  'ai.cap.models': {
    th: 'MODELS · เลือกได้',
    en: 'MODELS · FLEXIBLE',
  },
  'ai.cap.layer': {
    th: 'AI LAYER · ผมสร้างให้',
    en: 'AI LAYER · CUSTOM-BUILT',
  },
  'ai.app.0.title': {
    th: 'เว็บไซต์',
    en: 'Website',
  },
  'ai.app.1.title': {
    th: 'LINE OA / แชท',
    en: 'LINE OA / Chat',
  },
  'ai.app.1.sub': {
    th: 'ลูกค้าทักทุกช่องทาง',
    en: 'Omnichannel messaging',
  },
  'ai.app.2.sub': {
    th: 'ระบบเดิมที่ใช้อยู่',
    en: 'Existing internal systems',
  },
  'ai.app.3.title': {
    th: 'แอปมือถือ',
    en: 'Mobile App',
  },
  'ai.stage.0.sub': {
    th: 'PDF · เว็บ · DB',
    en: 'PDF · Web · DB',
  },
  'ai.guardrails.text': {
    th: 'สิทธิ์ข้อมูล · audit log · คุมต้นทุน · fallback เมื่อโมเดลล่ม',
    en: 'Access control · Audit logs · Cost caps · Automatic model failover',
  },
  'ai.svc.0.title': {
    th: 'ค้นหาความรู้จากเอกสาร',
    en: 'Document Knowledge Search',
  },
  'ai.svc.0.text': {
    th: 'AI ตอบจากคู่มือ PDF และฐานข้อมูลของคุณ พร้อมบอกที่มาทุกคำตอบ',
    en: 'Answers grounded in your manuals, PDFs, and databases—with clear source citations for every response.',
  },
  'ai.svc.1.title': {
    th: 'เชื่อมแอปเข้ากับ AI',
    en: 'AI App Integration',
  },
  'ai.svc.1.text': {
    th: 'ต่อ AI เข้ากับ LINE เว็บไซต์ หรือแอปที่ลูกค้าใช้อยู่ ผ่าน API',
    en: 'Seamlessly connect AI to LINE, websites, or the apps your customers already use via clean APIs.',
  },
  'ai.svc.2.title': {
    th: 'AI วิเคราะห์ข้อมูล',
    en: 'AI Data Analytics',
  },
  'ai.svc.2.text': {
    th: 'ถามเป็นภาษาไทย ได้คำตอบเป็นตัวเลขและกราฟจากข้อมูลจริง',
    en: 'Ask questions in plain language and receive verified figures and charts straight from your live data.',
  },
  'ai.svc.3.title': {
    th: 'สร้างบริการ AI ของคุณ',
    en: 'Custom AI Products',
  },
  'ai.svc.3.text': {
    th: 'เปลี่ยน AI เป็นบริการที่ขายได้ ครบทั้งสมาชิก คิดเงิน และ API',
    en: 'Turn AI capabilities into a commercial product with accounts, metered billing, and developer APIs.',
  },
  'ai.svc.4.title': {
    th: 'นำ AI เข้าระบบเดิม',
    en: 'Legacy System AI Upgrades',
  },
  'ai.svc.4.text': {
    th: 'เพิ่มความสามารถ AI ให้ CRM ERP หรือหลังบ้านที่ใช้อยู่ ไม่ต้องรื้อใหม่',
    en: 'Embed AI directly into your existing CRM, ERP, or back-office workflows without rebuilding from scratch.',
  },

  // Work
  'work.contrib.note': {
    th: 'Contribution graph · ดึงข้อมูลจริงจาก GitHub API',
    en: 'Contribution graph · Synced with GitHub activity',
  },
  'work.proj.0.summary': {
    th: 'หนึ่งในผู้พัฒนาระบบเทรดทองคำแบบ Real-time ให้กับร้านทองที่มีชื่อเสียงหลายแห่งในประเทศ รองรับ Buy/Sell, Limit Price และ Deposit/Withdraw โดยเชื่อมต่อ API กับธนาคารจริง',
    en: 'Core contributor to a real-time gold trading platform serving leading bullion dealers nationwide, supporting buy/sell orders, limit pricing, and deposits/withdrawals integrated directly with live banking APIs.',
  },
  'work.proj.1.summary': {
    th: 'เว็บไซต์มหาวิทยาลัยและระบบรับสมัครนักศึกษา ป.โท รองรับการสมัครทั้งผ่าน AI Chat และ Application Form โดยจัดเก็บข้อมูลในระบบหลังบ้าน',
    en: 'University website and postgraduate admissions portal enabling candidates to apply via either an AI chat assistant or a structured application form, synced to a centralised back-office system.',
  },
  'work.proj.2.summary': {
    th: 'ระบบ AI ตอบแชทแทนแอดมินผ่าน LINE, Facebook และ Website เทรนข้อมูลจากธุรกิจของคุณผ่าน Embedding, Ranking และ AI Pipeline ให้ตอบได้เหมือนแอดมินคนจริง',
    en: 'Automated customer-service AI across LINE, Facebook, and the web, trained on business knowledge through an embedding, ranking, and AI pipeline to respond as naturally as a human agent.',
  },
  'work.proj.3.summary': {
    th: 'แพลตฟอร์มเรียนออนไลน์กับติวเตอร์แบบสด เปิดกล้องและแชร์หน้าจอผ่านระบบได้โดยตรง พร้อมระบบ Booking ตารางเรียนและ Payment ชำระค่าบริการ',
    en: 'Live online tutoring platform featuring built-in video calls and screen sharing, seamlessly paired with lesson scheduling and integrated online payments.',
  },
  'work.note': {
    th: '* ไม่สามารถแสดงงานหรือเปิดเผยงานทั้งหมดได้ เนื่องจากเป็นงานของบริษัท',
    en: '* Not all projects can be displayed or disclosed publicly due to company confidentiality agreements.',
  },

  // Security
  'security.desc': {
    th: 'การโจมตีไซเบอร์เกิดขึ้นทุกวัน ทุกบรรทัดที่เราเขียนจึงผ่านการตรวจโดย Claude หลายพันครั้ง แบบเดียวกับตัวอย่างนี้ ก่อนจะถึงมือผู้ใช้จริง',
    en: 'Cyber threats happen every day. Every line of code we ship undergoes thousands of automated Claude security reviews—just like the example here—before ever reaching production.',
  },
  'security.comment.status': {
    th: 'ตรวจพบความเสี่ยง',
    en: 'flagged a risk',
  },
  'security.comment.body': {
    th: 'ค่า <code class="rounded bg-zinc-100 px-1.25 py-px font-mono text-[12.5px]">id</code> มาจากผู้ใช้โดยตรง ถูกนำไปต่อเป็นคำสั่ง SQL เสี่ยงต่อ SQL injection ควรเปลี่ยนเป็น parameterized query',
    en: 'User-supplied <code class="rounded bg-zinc-100 px-1.25 py-px font-mono text-[12.5px]">id</code> is interpolated directly into the SQL query, creating a SQL injection vulnerability. Use a parameterized query instead.',
  },
  'security.comment.fixed': {
    th: 'แก้แล้ว · ผ่าน test ซ้ำก่อน deploy',
    en: 'Resolved · Re-tested before deploy',
  },
  'security.step.0.title': {
    th: 'สแกนทุกการเปลี่ยนแปลง',
    en: 'Scan every change',
  },
  'security.step.0.text': {
    th: 'Claude ตรวจโค้ดทุก commit หลายพันครั้งตลอดโปรเจกต์ ไม่ใช่ตรวจครั้งเดียวก่อนขึ้นระบบ',
    en: 'Claude reviews code across every commit throughout development—thousands of checks per project, not a single audit before launch.',
  },
  'security.step.1.title': {
    th: 'แก้ก่อนถึงมือผู้ใช้',
    en: 'Fix before users see it',
  },
  'security.step.1.text': {
    th: 'ทุกจุดเสี่ยงถูกแก้และรัน test ซ้ำ ก่อน deploy ขึ้น production',
    en: 'Every identified vulnerability is patched and verified with automated tests prior to production deployment.',
  },
  'security.step.2.title': {
    th: 'Audit ก่อนส่งมอบ',
    en: 'Audit before handover',
  },
  'security.step.2.text': {
    th: 'ตรวจทั้งระบบอีกรอบ พร้อมสรุปรายงานให้ลูกค้าเก็บไว้',
    en: 'A comprehensive final security review is performed across the entire codebase, complete with a concise report for your records.',
  },

  // Stack
  'stack.desc': {
    th: 'เลือกเทคโนโลยีตามโจทย์ ไม่ใช่ตามความเคยชิน — ตั้งแต่ frontend ไปจนถึง infrastructure',
    en: 'Technologies chosen for the problem at hand—never out of habit—from frontend interfaces right down to infrastructure.',
  },

  // Contact
  'contact.desc': {
    th: 'มีไอเดีย มีระบบที่อยากพัฒนา หรืออยากนำ AI มาใช้ในธุรกิจ — คุยกันได้เลย',
    en: 'Have an idea, a system to build, or want to put AI to work in your business? Let’s talk.',
  },
} as const satisfies Record<string, { th: string; en: string }>;

export type I18nKey = keyof typeof translations;
