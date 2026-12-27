/**
 * Answers for the "Ask about Eman" button (js/assistant.js).
 * No AI and no server: a question is matched to a topic by keywords.
 * When the portfolio changes, update the texts here too.
 *
 * Keywords match the start of a word; end one with "$" to match the whole word.
 * `links` are ids from LINKS in js/assistant.js.
 */
(function () {
  'use strict';

  // Named things: these win over a technology or a general topic in the same question.
  const SPECIFIC = [
    {
      keys: ['case study', 'duplicate', 'double charge', 'race condition', 'idempoten', 'atomic lock', 'distributed lock', 'دراسه الحاله', 'مكرر', 'تكرار', 'الدفع المزدوج'],
      links: ['case-study'],
      en: 'At GoodsMart, the order endpoint could be hit twice within milliseconds at peak traffic, causing duplicate orders and double charges. Eman built a Redis atomic lock as reusable middleware that any endpoint can opt into. Duplicate charges on the protected endpoints dropped to near zero, and the pattern was reused for refunds, vouchers and warehouse stock.',
      ar: 'في GoodsMart كان من الممكن وصول طلب الشراء مرتين خلال أجزاء من الثانية وقت الذروة، مما سبّب طلبات ورسومًا مكررة. الحل الذي صممته إيمان: قفل ذري باستخدام Redis داخل Middleware قابل لإعادة الاستخدام. النتيجة: انخفاض الرسوم المكررة إلى ما يقارب الصفر، واستخدام نفس الحل في الاسترداد والقسائم ومخزون المستودع.'
    },
    {
      keys: ['goodsmart', 'goods mart', 'current job', 'current role', 'current company', 'currently work', 'work now', 'جودز', 'الوظيفه الحاليه', 'تعمل الان', 'تعمل حاليا'],
      links: ['experience', 'case-study'],
      en: 'Eman has been a Full Stack Developer (.NET and Angular) at GoodsMart since August 2024. Highlights: Redis locks that prevent duplicate transactions, database query optimization, Hangfire health checks, Serilog logging with AWS CloudWatch, and a route optimization module that cuts delivery time and cost.',
      ar: 'إيمان مطورة Full Stack (.NET و Angular) في GoodsMart منذ أغسطس 2024. أبرز الأعمال: أقفال Redis لمنع تكرار المعاملات، وتحسين استعلامات قواعد البيانات، وفحوصات يومية باستخدام Hangfire، وتسجيل الأخطاء عبر Serilog و AWS CloudWatch، ووحدة لتحسين مسارات التوصيل.'
    },
    {
      keys: ['all foods', 'allfoods', 'mis$', 'previous job', 'previous company', 'last job', 'اول فودز', 'الوظيفه السابقه'],
      links: ['experience'],
      en: 'From August 2023 to August 2024, Eman was a Software Developer (.NET and Blazor) at All Foods Tech. Main work: a Customer Complaints Management System, a Task Management System with role-based views, and customer-preference analytics.',
      ar: 'من أغسطس 2023 إلى أغسطس 2024: مطورة برمجيات (.NET و Blazor) في All Foods Tech. أبرز الأعمال: نظام إدارة شكاوى العملاء، ونظام إدارة المهام بصلاحيات مختلفة، وتحليلات تفضيلات العملاء.'
    },
    {
      keys: ['orange', 'intern$', 'internship', 'اورنج', 'تدريب'],
      links: ['experience'],
      en: 'Eman was a Software Developer Intern at Orange Digital Center from May to August 2022, leading backend API design for an ASP.NET Core service and shipping 20+ REST endpoints with EF Core and Dapper.',
      ar: 'تدريب كمطورة برمجيات في Orange Digital Center من مايو إلى أغسطس 2022: قيادة تصميم واجهات API لخدمة ASP.NET Core وتسليم أكثر من 20 نقطة REST باستخدام EF Core و Dapper.'
    },
    {
      keys: ['complaingate', 'complain', 'call center', 'شكاوي', 'مركز الاتصال'],
      links: ['projects'],
      en: 'ComplainGate is an ASP.NET Core solution for call centers, with officer routing and complaint management. It uses SignalR, Fast Report, Identity and EF Core.',
      ar: 'ComplainGate نظام ASP.NET Core لمراكز الاتصال، يشمل توجيه الشكاوى وإدارتها، باستخدام SignalR و Fast Report و Identity و EF Core.'
    },
    {
      keys: ['shopay', 'myshop', 'my shop', 'e-commerce', 'ecommerce', 'online store', 'متجر', 'تجاره الكترونيه'],
      links: ['projects', 'demos'],
      en: 'Shopay is a full online store with a shopping cart, Stripe payments and an admin dashboard, built with ASP.NET Core and deployed on Azure. There is a demo video on this page.',
      ar: 'Shopay متجر إلكتروني كامل: سلة مشتريات، ودفع عبر Stripe، ولوحة تحكم للإدارة، مبني بـ ASP.NET Core ومنشور على Azure. يوجد فيديو توضيحي في هذه الصفحة.'
    },
    {
      keys: ['taskboard', 'task board', 'kanban', 'task management', 'كانبان', 'اداره المهام'],
      links: ['projects', 'demos'],
      en: 'TaskBoard Suite is a task management system using DDD, CQRS, event sourcing, multitenancy and Onion architecture. The page also has a demo video of a drag-and-drop Kanban board with real-time updates.',
      ar: 'TaskBoard Suite نظام لإدارة المهام باستخدام DDD و CQRS و Event Sourcing و Multitenancy. وتعرض الصفحة أيضًا فيديو للوحة Kanban بالسحب والإفلات وتحديثات فورية.'
    },
    {
      keys: ['smart academy', 'school', 'مدرس', 'اكاديميه'],
      links: ['projects'],
      en: 'Smart Academy is a school management API with Clean Architecture, JWT authentication, the Mediator pattern, Serilog and multilingual support.',
      ar: 'Smart Academy واجهة API لإدارة المدارس بـ Clean Architecture، مع مصادقة JWT ونمط Mediator و Serilog ودعم تعدد اللغات.'
    },
    {
      keys: ['game zone', 'gamezone', 'gaming', 'game$', 'games$', 'العاب'],
      links: ['projects'],
      en: 'Game Zone is a gaming platform built with .NET 8 MVC, using the Repository and Unit of Work patterns.',
      ar: 'Game Zone منصة ألعاب مبنية بـ .NET 8 MVC باستخدام نمطي Repository و Unit of Work.'
    },
    {
      keys: ['graduation', 'virtual try', 'try-on', 'deep learning', 'computer vision', 'machine learning', 'مشروع التخرج', 'تجربه الملابس'],
      links: ['education'],
      en: "Eman's graduation project (2023, grade Excellent) was Virtual Try-On Clothes: a deep learning system in Python that shows clothes on a customer's own photo. It reached an SSIM score of 0.892 on high-resolution images.",
      ar: 'مشروع تخرج إيمان (2023، تقدير ممتاز): تجربة الملابس افتراضيًا، وهو نظام تعلم عميق بلغة Python يعرض الملابس على صورة العميل، بنتيجة SSIM بلغت 0.892.'
    }
  ];

  const GENERAL = [
    {
      keys: ['hi$', 'hello$', 'hey$', 'good morning', 'good evening', 'مرحبا', 'اهلا', 'السلام عليكم', 'هاي$'],
      links: [],
      en: 'Hello! What would you like to know about Eman? You can ask about experience, projects, skills, education or availability.',
      ar: 'أهلًا بك! ماذا تود أن تعرف عن إيمان؟ يمكنك السؤال عن الخبرة أو المشاريع أو المهارات أو الدراسة أو التوفر للعمل.'
    },
    {
      keys: ['thank', 'thx$', 'شكرا'],
      links: ['email'],
      en: "You're welcome! If you'd like to talk to Eman directly, email is the best way.",
      ar: 'على الرحب والسعة! للتواصل مع إيمان مباشرة، البريد الإلكتروني هو أفضل طريقة.'
    },
    {
      keys: ['who is', 'who are', 'about eman', 'tell me about', 'introduce', 'summary', 'overview', 'strongest', 'strongest experience', 'strength', 'why should', 'best at', 'من هي', 'من هو', 'نبذه', 'نقاط القوه', 'اقوي'],
      links: ['cv', 'experience'],
      en: 'Eman Shehta is a full-stack software engineer in Cairo with 3+ years of experience in .NET and Angular. The strongest area is backend work that stays fast and correct under load: distributed locking with Redis, query optimization and background processing. Eman has also solved 2000+ algorithmic problems.',
      ar: 'إيمان شحته مهندسة برمجيات Full Stack في القاهرة بخبرة تزيد عن 3 سنوات في .NET و Angular. أقوى المجالات: أنظمة خلفية سريعة وموثوقة تحت الضغط، باستخدام أقفال Redis وتحسين الاستعلامات والمعالجة في الخلفية، مع حل أكثر من 2000 مسألة خوارزميات.'
    },
    {
      keys: ['experience', 'work', 'job', 'career', 'compan', 'years', 'senior', 'خبر', 'عمل', 'وظيف', 'شرك', 'سنوات'],
      links: ['experience', 'cv'],
      en: 'Eman has 3+ years of experience:\n- GoodsMart: Full Stack Developer (.NET, Angular), Aug 2024 to present\n- All Foods Tech: Software Developer (.NET, Blazor), Aug 2023 to Aug 2024\n- Orange Digital Center: Software Developer Intern, May to Aug 2022',
      ar: 'خبرة إيمان أكثر من 3 سنوات:\n- GoodsMart: مطورة Full Stack (.NET و Angular)، من أغسطس 2024 حتى الآن\n- All Foods Tech: مطورة برمجيات (.NET و Blazor)، من أغسطس 2023 إلى أغسطس 2024\n- Orange Digital Center: تدريب، من مايو إلى أغسطس 2022'
    },
    {
      keys: ['project', 'portfolio', 'built', 'demo', 'مشروع', 'مشاريع', 'اعمال'],
      links: ['projects', 'demos'],
      en: 'Featured projects:\n- ComplainGate: call center and complaint management\n- Shopay: online store with Stripe payments\n- TaskBoard Suite: task management with DDD and CQRS\n- Smart Academy: school management API\n- Game Zone: gaming platform in .NET 8\nAsk about any of them for more detail.',
      ar: 'أبرز المشاريع:\n- ComplainGate: إدارة الشكاوى ومراكز الاتصال\n- Shopay: متجر إلكتروني مع دفع عبر Stripe\n- TaskBoard Suite: إدارة المهام بـ DDD و CQRS\n- Smart Academy: واجهة API لإدارة المدارس\n- Game Zone: منصة ألعاب بـ .NET 8\nاسأل عن أي مشروع لمزيد من التفاصيل.'
    },
    {
      keys: ['skill', 'stack', 'technolog', 'tech$', 'tools', 'programming language', 'coding language', 'backend', 'back-end', 'frontend', 'front-end', 'framework', 'database', 'architecture', 'design pattern', 'cloud', 'devops', 'مهار', 'تقني', 'لغات البرمجه', 'قواعد البيانات'],
      links: ['skills'],
      en: 'Main skills:\n- Backend: C#, ASP.NET Core, EF Core, SQL Server, Redis, Hangfire, SignalR\n- Frontend: Angular, Blazor, TypeScript, Bootstrap\n- Architecture: Clean Architecture, DDD, CQRS, SOLID\n- Cloud and DevOps: Docker, AWS, Azure, CI/CD\nYou can also ask about one technology, such as "Does Eman know Docker?"',
      ar: 'المهارات الأساسية:\n- الخلفية: C# و ASP.NET Core و EF Core و SQL Server و Redis و Hangfire و SignalR\n- الواجهات: Angular و Blazor و TypeScript و Bootstrap\n- المعمارية: Clean Architecture و DDD و CQRS و SOLID\n- السحابة: Docker و AWS و Azure و CI/CD\nيمكنك أيضًا السؤال عن تقنية محددة مثل Docker.'
    },
    {
      keys: ['availab', 'remote', 'hybrid', 'onsite', 'on-site', 'notice', 'start date', 'when can', 'open to', 'looking for', 'full-time', 'full time', 'relocat', 'متاح', 'عن بعد', 'فتره الاشعار', 'متي يمكن'],
      links: ['email', 'cv'],
      en: 'Yes, Eman is available for new opportunities: onsite, hybrid or remote, with a notice period of about one month. For anything more specific, such as relocation or contract type, please email Eman.',
      ar: 'نعم، إيمان متاحة لفرص عمل جديدة: من المكتب أو بشكل هجين أو عن بُعد، وفترة الإشعار حوالي شهر. للتفاصيل الأخرى مثل الانتقال أو نوع العقد، يُرجى المراسلة بالبريد الإلكتروني.'
    },
    {
      keys: ['salary', 'expected pay', 'compensation', 'hourly rate', 'راتب', 'مرتب'],
      links: ['email'],
      en: "The portfolio doesn't list salary expectations. Please email Eman to discuss them.",
      ar: 'لا يذكر الموقع الراتب المتوقع. يُرجى مراسلة إيمان بالبريد الإلكتروني لمناقشته.'
    },
    {
      keys: ['where is', 'where does eman live', 'location', 'located', 'based', 'city', 'country', 'اين', 'موقع', 'مدينه', 'تسكن', 'تعيش'],
      links: ['email'],
      en: 'Eman is based in Cairo, Egypt, and is open to onsite, hybrid or remote work.',
      ar: 'إيمان في القاهرة، مصر، مع إمكانية العمل من المكتب أو بشكل هجين أو عن بُعد.'
    },
    {
      keys: ['language', 'english', 'arabic', 'speak', 'لغات', 'اللغه', 'الانجليزيه'],
      links: ['skills'],
      en: 'Eman speaks Arabic (native) and English (B2, upper-intermediate).',
      ar: 'اللغات: العربية (اللغة الأم) والإنجليزية (مستوى B2، فوق المتوسط).'
    },
    {
      keys: ['education', 'universit', 'degree', 'study', 'studied', 'college', 'graduate', 'bachelor', 'جامع', 'دراس', 'درست', 'تعليم', 'شهاده جامعيه', 'مؤهل'],
      links: ['education'],
      en: 'Eman has a B.Sc. in Computer & Information Science from Ain Shams University (Computer Science Department, 2019 to 2023), with the grade Very Good. The graduation project was graded Excellent.',
      ar: 'بكالوريوس الحاسبات والمعلومات من جامعة عين شمس (قسم علوم الحاسب، 2019 - 2023) بتقدير جيد جدًا، ومشروع التخرج بتقدير ممتاز.'
    },
    {
      keys: ['award', 'certif', 'competition', 'contest', 'icpc', 'ecpc', 'hackerrank', 'leetcode', 'codeforces', 'problem solving', 'algorithm', 'جوائز', 'شهادات', 'مسابق', 'خوارزميات', 'حل المشكلات'],
      links: ['awards'],
      en: 'Highlights:\n- 2000+ problems solved on Codeforces and LeetCode\n- 109th place in the Egyptian Collegiate Programming Contest 2023\n- Girls ACPC 2022: 4 problems solved\n- Coach Academy problem solving, levels 1 to 3\n- HackerRank certifications in programming and SQL',
      ar: 'أبرز الإنجازات:\n- حل أكثر من 2000 مسألة على Codeforces و LeetCode\n- المركز 109 في المسابقة المصرية للبرمجة للجامعات 2023\n- مسابقة Girls ACPC 2022: حل 4 مسائل\n- مستويات Coach Academy من 1 إلى 3\n- شهادات HackerRank في البرمجة و SQL'
    },
    {
      keys: ['contact', 'email', 'e-mail', 'reach', 'hire', 'hiring', 'phone', 'call eman', 'linkedin', 'interview', 'message', 'تواصل', 'اتواصل', 'نتواصل', 'ايميل', 'بريد', 'توظيف', 'هاتف', 'مقابله'],
      links: ['email', 'linkedin', 'cv'],
      en: 'The best way to reach Eman is by email at emanshehta2001@gmail.com, or on LinkedIn.',
      ar: 'أفضل طريقة للتواصل مع إيمان: البريد الإلكتروني emanshehta2001@gmail.com أو LinkedIn.'
    },
    {
      keys: ['cv$', 'resume', 'résumé', 'سيره ذاتيه', 'السيره الذاتيه'],
      links: ['cv'],
      en: "You can open Eman's CV with the button below.",
      ar: 'يمكنك فتح السيرة الذاتية لإيمان من الزر أدناه.'
    },
    {
      keys: ['github', 'source code', 'repositor', 'جيت هاب'],
      links: ['github', 'projects'],
      en: "Eman's public code is on GitHub.",
      ar: 'الأكواد المنشورة لإيمان متاحة على GitHub.'
    },
    {
      keys: ['reading', 'book', 'learning now', 'كتاب', 'كتب', 'تقرا'],
      links: [],
      en: 'Finished: Clean Code, and Object-Oriented Analysis & Design. In progress: Designing Data-Intensive Applications, and Database Internals.',
      ar: 'كتب مكتملة: Clean Code و Object-Oriented Analysis & Design. قيد القراءة: Designing Data-Intensive Applications و Database Internals.'
    },
    {
      keys: ['testimonial', 'reference', 'recommendation', 'colleague', 'توصي'],
      links: ['email', 'linkedin'],
      en: 'The Testimonials section on this page has quotes from people Eman worked with, and references are available on request.',
      ar: 'قسم Testimonials في هذه الصفحة يعرض آراء من عملوا مع إيمان، والمراجع متاحة عند الطلب.'
    }
  ];

  // [name, words that mean it, where the portfolio shows it (optional)]
  const TECH = [
    ['ASP.NET Core / .NET', ['asp.net', '.net', 'dotnet', 'web api'], 'GoodsMart, All Foods Tech, Orange Digital Center, Shopay, ComplainGate'],
    ['C#', ['c#', 'csharp']],
    ['Angular', ['angular'], 'GoodsMart'],
    ['Blazor', ['blazor'], 'All Foods Tech'],
    ['Entity Framework Core', ['entity framework', 'ef core', 'ef'], 'All Foods Tech, Orange Digital Center, Shopay, ComplainGate'],
    ['Dapper', ['dapper'], 'Orange Digital Center'],
    ['Redis', ['redis'], 'GoodsMart, Kanban board'],
    ['Hangfire', ['hangfire'], 'GoodsMart'],
    ['SignalR', ['signalr'], 'ComplainGate, Kanban board'],
    ['Serilog', ['serilog'], 'GoodsMart, Smart Academy'],
    ['Stripe', ['stripe'], 'Shopay'],
    ['Azure', ['azure'], 'Shopay'],
    ['AWS', ['aws', 'cloudwatch'], 'GoodsMart (CloudWatch)'],
    ['Docker', ['docker']],
    ['CI/CD', ['ci/cd', 'cicd']],
    ['Sentry', ['sentry']],
    ['MySQL', ['mysql'], 'GoodsMart, Orange Digital Center'],
    ['SQL Server', ['sql server', 'mssql'], 'All Foods Tech, Orange Digital Center'],
    ['SQL', ['sql'], 'GoodsMart, All Foods Tech, Orange Digital Center'],
    ['xUnit', ['xunit'], 'GoodsMart'],
    ['JWT', ['jwt'], 'Smart Academy'],
    ['Clean Architecture', ['clean architecture'], 'GoodsMart, Smart Academy'],
    ['DDD', ['ddd', 'domain driven', 'domain-driven'], 'TaskBoard Suite, Kanban board'],
    ['CQRS', ['cqrs'], 'TaskBoard Suite, Kanban board'],
    ['SOLID', ['solid principles']],
    ['Agile / Scrum', ['agile', 'scrum'], 'All Foods Tech'],
    ['TypeScript', ['typescript']],
    ['JavaScript', ['javascript']],
    ['HTML and CSS', ['html', 'html5', 'css', 'css3']],
    ['Bootstrap', ['bootstrap']],
    ['jQuery', ['jquery']],
    ['Python', ['python'], 'the graduation project'],
    ['Java', ['java']],
    ['C++', ['c++', 'cpp']],
    ['Scala', ['scala']],
    ['Git', ['git']]
  ];
  const NOT_LISTED = {
    react: 'React', vue: 'Vue', 'next.js': 'Next.js', nextjs: 'Next.js', svelte: 'Svelte',
    'node.js': 'Node.js', nodejs: 'Node.js', node: 'Node.js', php: 'PHP', laravel: 'Laravel',
    ruby: 'Ruby', golang: 'Go', rust: 'Rust', kotlin: 'Kotlin', swift: 'Swift', flutter: 'Flutter',
    kubernetes: 'Kubernetes', k8s: 'Kubernetes', terraform: 'Terraform', kafka: 'Kafka',
    rabbitmq: 'RabbitMQ', mongodb: 'MongoDB', postgresql: 'PostgreSQL', postgres: 'PostgreSQL',
    graphql: 'GraphQL', django: 'Django', spring: 'Spring', gcp: 'Google Cloud', oracle: 'Oracle'
  };

  function normalize(text) {
    return text.toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, '') // Arabic vowel marks and stretching
      .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
  }

  const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const isArabic = s => /[\u0600-\u06FF]/.test(s);
  // Arabic attaches "and", "the", "for"... to the word, so allow those before a keyword.
  const START = '(?<![\\p{L}\\p{N}])';
  const ARABIC_PREFIX = '[وف]?(?:ال|[بلك]ال|لل|[بلك])?';

  function matches(text, key) {
    const whole = key.endsWith('$');
    const word = whole ? key.slice(0, -1) : key;
    return new RegExp(START + (isArabic(word) ? ARABIC_PREFIX : '') + escape(word) +
      (whole ? '(?![\\p{L}\\p{N}])' : ''), 'u').test(text);
  }

  function best(topics, text) {
    let winner = null;
    let top = 0;
    topics.forEach(topic => {
      const score = topic.keys.reduce((sum, key) => sum + (matches(text, key) ? key.length : 0), 0);
      if (score > top) { top = score; winner = topic; }
    });
    return winner;
  }

  // Like matches(), but the whole word: "java" must not match "javascript".
  function hasTech(text, word) {
    return new RegExp('(?<![\\p{L}\\p{N}.])' + escape(word) + '(?![\\p{L}\\p{N}+#])', 'u').test(text);
  }

  function techAnswer(text, ar) {
    let known = TECH.filter(([, words]) => words.some(w => hasTech(text, w)));
    if (known.some(([n]) => n === 'SQL Server')) known = known.filter(([n]) => n !== 'SQL');
    const missing = [...new Set(Object.keys(NOT_LISTED).filter(w => hasTech(text, w)).map(w => NOT_LISTED[w]))];
    if (!known.length && !missing.length) return null;

    const lines = known.map(([name, , where]) => ar
      ? `نعم، ${name} ضمن مهارات إيمان المذكورة في الموقع.` + (where ? ` مستخدمة في: ${where}.` : '')
      : `Yes, ${name} is among the skills on Eman's portfolio.` + (where ? ` Used in: ${where}.` : ''));
    missing.forEach(name => lines.push(ar
      ? `${name} غير مذكورة في الموقع. يمكنك سؤال إيمان مباشرة بالبريد الإلكتروني.`
      : `${name} isn't listed on the portfolio. You can ask Eman directly by email.`));
    return { text: lines.join('\n'), links: missing.length ? ['skills', 'email'] : ['skills', 'projects'] };
  }

  window.assistantAnswer = function (question) {
    const ar = isArabic(question);
    const text = normalize(question);
    const pick = topic => topic && { text: ar ? topic.ar : topic.en, links: topic.links };
    return pick(best(SPECIFIC, text)) || techAnswer(text, ar) || pick(best(GENERAL, text)) || {
      text: ar
        ? 'لم أجد إجابة لهذا السؤال في الموقع. جرّب السؤال عن الخبرة أو المشاريع أو المهارات أو التوفر، أو راسل إيمان مباشرة.'
        : "I don't have an answer to that. Try asking about experience, projects, skills or availability, or email Eman directly.",
      links: ['email', 'cv']
    };
  };
})();
