/* ============================================================
   Mahmoud Alyosify — Content source of truth
   Every text field is { en, ar }. Sections render from here.
   ============================================================ */

const SITE = {

  /* ── Identity ───────────────────────────────────────────── */
  person: {
    name: 'Mahmoud Alyosify',
    nameAr: 'محمود اليوسفي',
    aliasAr: 'محمود سيد يوسف',
    role: {
      en: 'AI & Machine Learning Engineer',
      ar: 'مهندس ذكاء اصطناعي وتعلّم آلي'
    },
    roles: {
      en: ['LLM Systems Engineer', 'Multi-Agent Architect', 'MSc AI · Queen\'s University', 'Instructor to 10,000+'],
      ar: ['مهندس أنظمة نماذج لغوية', 'مهندس أنظمة متعددة الوكلاء', 'ماجستير ذكاء اصطناعي · جامعة كوينز', 'مُعلّم لأكثر من 10,000 متعلّم']
    },
    location: { en: 'New Cairo, Egypt · Open to relocation', ar: 'القاهرة الجديدة، مصر · منفتح على الانتقال' },
    photo: 'img/img-mahmoud- april 2026.PNG',
    hero: 'img/FatFooter-En.png',
    email: 'mahmoud.alyosify@gmail.com',
    emailAcademic: 'mahmoud.alyosify@queensu.ca',
    phone: '+20 114 555 7959'
  },

  links: {
    orcid:       'https://orcid.org/0009-0005-1336-2726',
    linkedin:    'https://linkedin.com/in/mahmoudalyosify',
    github:      'https://github.com/MahmoudAlyosify',
    huggingface: 'https://huggingface.co/mahmoudalyosify',
    kaggle:      'https://kaggle.com/mahmoudalyosify',
    credly:      'https://www.credly.com/users/mahmoud-alyosify',
    youtube:     'https://www.youtube.com/@EinshtenMisr',
    udemy:       'https://www.udemy.com/user/mahmoud-sayed-youssef-kotb-2/',
    medium:      'https://medium.com/@mahmoudalyosify',
    x:           'https://x.com/MahmoudAlyosify',
    facebook:    'https://www.facebook.com/MahmoudAlyosify/',
    whatsapp:    'https://wa.me/+201145557959',
    cv:          'Files/Mahmoud-Alyosify-ML-CV.pdf',
    site:        'https://mahmoudalyosifysite.github.io/'
  },

  /* ── Hero stats ─────────────────────────────────────────── */
  stats: [
    { value: 10000, suffix: '+', label: { en: 'Learners taught',    ar: 'متعلّم' } },
    { value: 700,   suffix: 'K+', label: { en: 'YouTube views',     ar: 'مشاهدة على يوتيوب' } },
    { value: 12,    suffix: '+',  label: { en: 'AI systems shipped', ar: 'نظام ذكاء اصطناعي' } },
    { value: 20,    suffix: '+',  label: { en: 'Certifications',     ar: 'شهادة معتمدة' } }
  ],

  /* ── About ──────────────────────────────────────────────── */
  about: {
    lead: {
      en: 'I build end-to-end intelligent systems — from LLM fine-tuning and decoding-time inference optimisation to multi-agent OSINT platforms and deep reinforcement learning for cloud autoscaling.',
      ar: 'أبني أنظمة ذكية متكاملة — من ضبط النماذج اللغوية وتحسين الاستدلال وقت فك التشفير، إلى منصات استخبارات مفتوحة المصدر متعددة الوكلاء، والتعلّم المعزز العميق للتوسّع السحابي.'
    },
    body: {
      en: 'I completed an MSc in Artificial Intelligence at Queen\'s University, Canada in October 2026 with a perfect 4.30 / 4.30 GPA, on a Digilians Presidential Scholarship, with a master\'s thesis on training-free, decoding-time efficiency for large language models. Along the way I have delivered production-oriented systems on AWS spanning autonomous threat intelligence, retrieval-ready vision pipelines, deep-RL cloud autoscaling, and satellite collision risk prediction — and taught more than 10,000 learners in Arabic across 700K+ views.',
      ar: 'أتممت ماجستير الذكاء الاصطناعي في جامعة كوينز بكندا في أكتوبر 2026 بمعدل كامل 4.30 / 4.30، بمنحة Digilians الرئاسية، ورسالتي عن كفاءة النماذج اللغوية وقت فك التشفير دون إعادة تدريب. وعلى الطريق سلّمت أنظمة جاهزة للإنتاج على AWS تشمل استخبارات التهديدات الذاتية، وسلاسل رؤية حاسوبية جاهزة للاسترجاع، وتوسّعًا سحابيًا بالتعلّم المعزز، والتنبؤ بمخاطر تصادم الأقمار الصناعية — ودرّست أكثر من 10,000 متعلّم بالعربية بأكثر من 700 ألف مشاهدة.'
    },
    /* Rendered after the body copy; may contain a link. */
    note: {
      en: 'I recently presented at the <a href="https://www.queensu.ca/ctl/programs-and-events/ai-teaching-and-learning-forum-2026" target="_blank" rel="noopener">AI Teaching and Learning Forum 2026</a> at Queen\'s University — <a href="Files/2026%20AI%20In%20Teaching%20and%20Learning%20Forum%20%20Thank%20You.pdf" target="_blank" rel="noopener">see the thank-you letter</a>.',
      ar: 'وقدّمت مؤخرًا عرضًا في <a href="https://www.queensu.ca/ctl/programs-and-events/ai-teaching-and-learning-forum-2026" target="_blank" rel="noopener">منتدى AI Teaching and Learning Forum 2026</a> بجامعة كوينز — <a href="Files/2026%20AI%20In%20Teaching%20and%20Learning%20Forum%20%20Thank%20You.pdf" target="_blank" rel="noopener">شاهد خطاب الشكر</a>.'
    },
    facts: [
      { iconImg: 'img/_web/logos/queens.webp', iconImgDark: 'img/_web/logos/queens-dark.webp', k: { en: 'MSc Artificial Intelligence', ar: 'ماجستير الذكاء الاصطناعي' },   v: { en: 'Queen\'s University, Canada — GPA 4.30 / 4.30 · completed Oct 2026', ar: 'جامعة كوينز، كندا — معدل 4.30 / 4.30 · أُنجز أكتوبر 2026' }, url: 'https://www.queensu.ca/',
        // Until the degree is conferred (Spring 2027), the university's letter
        // confirming completion opens from the title, as the BSc certificate does.
        cert: {
          img: 'img/_web/degree/msc-completion-letter.webp',
          pdf: 'Files/Mahmoud%20Kotb%20MSc%20Completion%20Letter%20-%20Queens%20University%20-%2027%20Oct%202026.pdf',
          hint:    { en: 'View the letter confirming the MSc is complete', ar: 'عرض خطاب إتمام الماجستير' },
          alt:     { en: 'Letter from the School of Graduate Studies and Postdoctoral Affairs, Queen\'s University, dated 27 October 2026, confirming that Mahmoud Sayed Youssef Kotb completed all requirements for the Master of Science on 27 October 2026', ar: 'خطاب من كلية الدراسات العليا بجامعة كوينز بتاريخ 27 أكتوبر 2026 يؤكد إتمام محمود سيد يوسف قطب جميع متطلبات درجة الماجستير' },
          caption: { en: 'Completion letter — School of Graduate Studies and Postdoctoral Affairs, Queen\'s University, 27 October 2026. The degree is conferred at the Spring 2027 convocation.', ar: 'خطاب إتمام الماجستير — كلية الدراسات العليا، جامعة كوينز، 27 أكتوبر 2026. تُمنح الدرجة في حفل تخرج ربيع 2027.' }
        },
        // Further documents, each opened from its own button under the line.
        // The public copy of the GPA letter leaves the student number out.
        docs: [{
          label:   { en: 'Cumulative GPA letter', ar: 'خطاب المعدل التراكمي' },
          title:   { en: 'Cumulative GPA letter — 4.30 / 4.30', ar: 'خطاب المعدل التراكمي — 4.30 / 4.30' },
          img: 'img/_web/degree/msc-cgpa-letter.webp',
          pdf: 'Files/Mahmoud%20Kotb%20MSc%20Cumulative%20GPA%20Letter%20-%20Queens%20University%20-%207%20Nov%202026.pdf',
          alt:     { en: 'Cumulative GPA letter from the Office of the University Registrar, Queen\'s University, stating a cumulative GPA of 4.30 for Mahmoud Sayed Youssef Kotb, graduate student, signed by the University Registrar and stamped', ar: 'خطاب المعدل التراكمي من مكتب المسجّل بجامعة كوينز يثبت معدلًا تراكميًا قدره 4.30 لمحمود سيد يوسف قطب، طالب دراسات عليا، موقّعًا من مسجّل الجامعة ومختومًا' },
          caption: { en: 'Cumulative GPA letter — Office of the University Registrar, Queen\'s University, correct as of 7 November 2026. Cumulative GPA 4.30 on a 4.30 scale. The student number is left out of this copy.', ar: 'خطاب المعدل التراكمي — مكتب مسجّل جامعة كوينز، صحيح حتى 7 نوفمبر 2026. المعدل التراكمي 4.30 من 4.30. حُذف الرقم الجامعي من هذه النسخة.' }
        }] },
      { iconImg: 'img/_web/logos/assiut.webp', iconImgDark: 'img/_web/logos/assiut-dark.webp', k: { en: 'BSc Computer & Information Science', ar: 'بكالوريوس علوم الحاسب والمعلومات' }, v: { en: 'Bioinformatics, Assiut University — GPA 3.53 / 4.00', ar: 'المعلوماتية الحيوية، جامعة أسيوط — معدل 3.53 / 4.00' }, url: 'https://www.aun.edu.eg/main/',
        // The graduation certificate opens as a pop-up (js/lightbox.js) from the title.
        cert: {
          img: 'img/_web/degree/bsc-graduation-certificate-ar.webp',
          hint:    { en: 'View the graduation certificate, with an English translation', ar: 'عرض شهادة التخرج مع ترجمتها الإنجليزية' },
          alt:     { en: 'Graduation certificate of Mahmoud Sayed Youssef Kotb, Faculty of Computers and Information, Assiut University (in Arabic)', ar: 'شهادة تخرج محمود سيد يوسف قطب من كلية الحاسبات والمعلومات، جامعة أسيوط' },
          caption: { en: 'Graduation certificate — Faculty of Computers and Information, Assiut University (the original, in Arabic)', ar: 'شهادة التخرج — كلية الحاسبات والمعلومات، جامعة أسيوط (النسخة الأصلية)' },
          // The certificate is printed in Arabic only. "Translate to English" lays an
          // English reading over each printed line, where it stands (js/lightbox.js).
          // Boxes are [x, y, w, h] in the photograph's own pixels; fs is the type size
          // in the same pixels; bg is the paper under that line, sampled from the photo.
          translation: {
            size: [1183, 857],
            lines: [
              { b: [322, 110, 504, 70],  fs: 40, k: 'title', bg: '#dedbd3', t: 'Graduation Certificate' },
              { b: [960, 186, 120, 22],  fs: 13, k: 'small', bg: '#e1ddd5', t: 'Assiut University' },
              { b: [62, 208, 1024, 58],  fs: 21, bg: '#dfdcd5', t: 'Having reviewed the examination results of the Faculty of Computers and Information, Assiut University, approved by its Council on 12 July 2023,' },
              { b: [322, 277, 556, 46],  fs: 23, bg: '#dcdad1', t: 'the University Council resolved, on 25 July 2023,' },
              { b: [252, 327, 834, 47],  fs: 23, bg: '#dddad2', t: 'to award Mr. Mahmoud Sayed Youssef Kotb, son of Mr. Sayed Youssef Kotb,' },
              { b: [300, 382, 540, 40],  fs: 22, bg: '#dad8cf', t: 'born in Assiut in the year 2000 AD,' },
              { b: [226, 434, 732, 54],  fs: 21, bg: '#dad8cf', t: 'the degree of Bachelor of Computers and Information, majoring in Bioinformatics Systems,' },
              { b: [300, 488, 506, 40],  fs: 22, bg: '#dad8d0', t: 'with the grade of Very Good with Honours.' },
              { b: [222, 549, 712, 44],  fs: 22, bg: '#d7d5cc', t: 'Issued in Rajab 1447 AH — January 2026 AD' },
              { b: [652, 624, 196, 44],  fs: 20, k: 'sign', bg: '#d0cdc4', t: 'Dean of the Faculty' },
              { b: [236, 624, 206, 44],  fs: 20, k: 'sign', bg: '#dcd9d2', t: 'University President' }
            ]
          }
        } },
      { icon: '🏅', k: { en: 'IBM AI Developer Professional Certificate', ar: 'شهادة IBM AI Developer الاحترافية' }, v: { en: 'IBM · Coursera — 10 courses, Oct 2026', ar: 'IBM · Coursera — 10 دورات، أكتوبر 2026' }, url: 'https://coursera.org/verify/professional-cert/15WOCTI1CB11' },
      { icon: '🔬', k: { en: 'Research focus', ar: 'محور البحث' },                              v: { en: 'Token-efficient LLM inference · Verbosity-aware decoding', ar: 'استدلال موفّر للتوكنات · فك تشفير واعٍ بالإسهاب' } },
      { icon: '🌍', k: { en: 'Languages', ar: 'اللغات' },                                        v: { en: 'Arabic (native) · English (professional working)', ar: 'العربية (اللغة الأم) · الإنجليزية (احترافية)' } }
    ]
  },

  /* ── Experience timeline ────────────────────────────────── */
  experience: [
    {
      date: { en: 'Jul 2025 — Sep 2025', ar: 'يوليو 2025 — سبتمبر 2025' },
      role: { en: 'Machine Learning Instructor', ar: 'مدرّب تعلّم الآلة' },
      org:  { en: 'National Telecommunication Institute (NTI) · Cairo', ar: 'المعهد القومي للاتصالات (NTI) · القاهرة' },
      url: 'https://www.nti.sci.eg/',
      points: {
        en: [
          'Delivered a 90-hour hands-on ML programme covering supervised learning, PCA and neural networks for engineering and CS students.',
          'Designed practical projects and assessments grounded in real-world ML deployment.'
        ],
        ar: [
          'قدّمت برنامجًا عمليًا مدته 90 ساعة يغطي التعلّم الخاضع للإشراف وPCA والشبكات العصبية لطلاب الهندسة وعلوم الحاسب.',
          'صمّمت مشاريع وتقييمات عملية مبنية على تطبيقات تعلّم الآلة في الإنتاج.'
        ]
      }
    },
    {
      date: { en: 'Jun 2025 — Jul 2025', ar: 'يونيو 2025 — يوليو 2025' },
      role: { en: 'AI in Cybersecurity Intern', ar: 'متدرّب الذكاء الاصطناعي في الأمن السيبراني' },
      org:  { en: 'e& Egypt (Etisalat) · via NTI On-the-Job Training', ar: 'e& مصر (اتصالات) · عبر تدريب NTI الميداني' },
      url: 'https://www.eand.com.eg/',
      points: {
        en: [
          'Applied AI-driven security tooling across threat intelligence, digital forensics and enterprise security analysis.',
          'Worked hands-on with SOC tooling, memory forensics (Volatility), DLP and penetration-testing suites.'
        ],
        ar: [
          'طبّقت أدوات أمنية مدعومة بالذكاء الاصطناعي في استخبارات التهديدات والتحليل الجنائي الرقمي وتحليل أمن المؤسسات.',
          'عملت عمليًا مع أدوات SOC والتحليل الجنائي للذاكرة (Volatility) وDLP وأدوات اختبار الاختراق.'
        ]
      }
    },
    {
      date: { en: 'Feb 2024 — Mar 2025', ar: 'فبراير 2024 — مارس 2025' },
      role: { en: 'Systems Engineer (Military Service)', ar: 'مهندس أنظمة (الخدمة العسكرية)' },
      org:  { en: 'National Company for Roads Building & Development · Cairo', ar: 'الشركة الوطنية لبناء وتطوير الطرق · القاهرة' },
      url: null,
      points: {
        en: [
          'Supported backend systems for national toll infrastructure serving 50%+ of Egyptian vehicles across 70%+ of national roads.',
          'Co-developed an internal data-management and reporting desktop application in C#, .NET, Entity Framework, SQL Server and Crystal Reports.'
        ],
        ar: [
          'دعّمت الأنظمة الخلفية للبنية التحتية الوطنية لجمع الرسوم التي تخدم أكثر من 50% من المركبات المصرية عبر أكثر من 70% من الطرق.',
          'شاركت في تطوير تطبيق سطح مكتب لإدارة البيانات والتقارير باستخدام C# و.NET وEntity Framework وSQL Server وCrystal Reports.'
        ]
      }
    },
    {
      date: { en: '2020 — Present', ar: '2020 — حتى الآن' },
      role: { en: 'Online Instructor — AI, Algorithms & Data Science', ar: 'مدرّب أونلاين — الذكاء الاصطناعي والخوارزميات وعلوم البيانات' },
      org:  { en: 'Udemy & YouTube (Einstein Misr)', ar: 'Udemy ويوتيوب (أينشتاين مصر)' },
      url: 'https://www.youtube.com/@EinshtenMisr',
      points: {
        en: [
          'Built and taught Arabic-language technical curricula reaching 10,000+ learners.',
          'Accumulated 700K+ YouTube views through structured lessons and worked problem sets.'
        ],
        ar: [
          'بنيت ودرّست مناهج تقنية بالعربية وصلت لأكثر من 10,000 متعلّم.',
          'حققت أكثر من 700 ألف مشاهدة على يوتيوب عبر دروس منظمة وحلول لمسائل عملية.'
        ]
      }
    },
    {
      date: { en: 'Jul 2023 — Sep 2023', ar: 'يوليو 2023 — سبتمبر 2023' },
      role: { en: 'Machine Learning Intern', ar: 'متدرّب تعلّم الآلة' },
      org:  { en: 'ITIDA / Egypt Makes Electronics — 200 hrs', ar: 'ITIDA / مصر تصنع الإلكترونيات — 200 ساعة' },
      url: 'https://itida.gov.eg/',
      points: {
        en: ['Completed an intensive 200-hour ML programme covering supervised and unsupervised learning, neural networks and model evaluation.'],
        ar: ['أكملت برنامجًا مكثفًا مدته 200 ساعة يغطي التعلّم الخاضع وغير الخاضع للإشراف والشبكات العصبية وتقييم النماذج.']
      }
    }
  ],

  /* ── Projects ───────────────────────────────────────────── */
  projects: [
    {
      featured: true,
      period: { en: 'Nov 2026 — Present', ar: 'نوفمبر 2026 — حتى الآن' },
      kind: { en: 'Voice AI · in development', ar: 'ذكاء اصطناعي صوتي · قيد التطوير' },
      title: 'BA',
      subtitle: { en: 'Your Voice. Your Identity. — Personalised Voice Generation', ar: 'صوتك. هويتك. — توليد صوت شخصي' },
      desc: {
        en: 'A personalised voice-generation model that speaks any text in your own voice, from a 10–15 second recording, in Egyptian Arabic, English and French (beta) — named after the Ba, the part of the soul that in ancient Egyptian belief carries a person\'s individuality. Chosen after a bake-off of eight voice-cloning systems on Egyptian Arabic, the unchanged VoxCPM2 weights are driven by BA\'s own engine: it cleans the reference and transcribes it with Whisper, writes numbers, prices and English loanwords the Egyptian way, checks every chunk and regenerates failures, and embeds an inaudible AudioSeal watermark in every output. On held-out Egyptian sentences it more than halves the character error rate (0.069 → 0.030) and raises the share labelled Egyptian from 0.82 to 0.89, with no failed output (automatic metrics); the watermark survived 64 kbit/s MP3 in 60 of 60 files. Nothing is generated until the user confirms the voice is theirs or that they have the speaker\'s permission.',
        ar: 'نموذج شخصي لتوليد الصوت ينطق أي نص بصوتك أنت، انطلاقًا من تسجيل مدته 10–15 ثانية، باللهجة المصرية والإنجليزية والفرنسية (تجريبية) — وقد سُمّي على اسم «البا»، الجزء من الروح الذي يحمل في المعتقد المصري القديم شخصية الإنسان وتفرّده. بعد مقارنة ثمانية أنظمة لاستنساخ الصوت على اللهجة المصرية وقع الاختيار على VoxCPM2، وتُستخدم أوزانه دون أي تعديل ويقودها محرّك BA الخاص: ينظّف التسجيل المرجعي ويفرّغه نصيًا بـ Whisper، ويكتب الأرقام والأسعار والكلمات الإنجليزية الدخيلة بالطريقة المصرية، ويفحص كل مقطع ويعيد توليد ما يفشل منه، ويضمّن في كل مخرَج علامة مائية صوتية غير مسموعة من AudioSeal. وعلى جمل مصرية لم تُستخدم في الضبط خفّض معدل الخطأ في الحروف إلى أقل من النصف (من 0.069 إلى 0.030)، ورفع نسبة ما يُصنَّف مصريًا من 0.82 إلى 0.89، دون أي مخرَج فاشل (بمقاييس آلية)؛ وظلّت العلامة المائية قابلة للكشف في 60 من 60 ملفًا بعد ضغطها بصيغة MP3 بمعدل 64 كيلوبت/ث. ولا يولّد شيئًا قبل أن يؤكد المستخدم أن الصوت صوته أو أن لديه إذن صاحبه.'
      },
      tags: ['Text-to-Speech', 'Voice Cloning', 'Egyptian Arabic', 'VoxCPM2', 'Whisper', 'AudioSeal', 'Gradio · ZeroGPU'],
      cover: 'ba',
      coverUrl: 'https://huggingface.co/spaces/mahmoudalyosify/BA',
      links: [
        { label: { en: 'Try it · Space', ar: 'جرّبه · Space' }, url: 'https://huggingface.co/spaces/mahmoudalyosify/BA' },
        { label: { en: 'Model · Hugging Face', ar: 'النموذج · Hugging Face' }, url: 'https://huggingface.co/mahmoudalyosify/BA' },
        { label: { en: 'Paper · arXiv', ar: 'الورقة · arXiv' }, url: 'https://arxiv.org/abs/2612.01343' }
      ]
    },
    {
      featured: true,
      period: { en: 'Jun 2026 — Oct 2026', ar: 'يونيو 2026 — أكتوبر 2026' },
      kind: { en: 'MSc Thesis', ar: 'رسالة الماجستير' },
      title: 'Verbosity-Aware Decoding',
      subtitle: { en: 'Token-Efficient Language Model Inference', ar: 'استدلال موفّر للتوكنات في النماذج اللغوية' },
      desc: {
        en: 'A training-free decoding method that makes an unchanged language model generate fewer tokens and still give a complete answer: a guardrail instruction, an entropy-gated stop-token LogitsProcessor, a completeness gate that lets it stop only at the end of a sentence, and a final check. On Mistral-7B, Llama-3.1-8B and Qwen2.5-3B and 330 questions from MT-Bench, AlpacaEval and Arena-Hard-Auto it generates 47.6% fewer tokens and answers 19–68% faster with no answer cut off (LLM-judge score 8.04/10 against 8.42), and saves 45.6% in six other languages. Fewer generated tokens are a real saving only when the answer is still complete — MinimalLM gives both, without training.',
        ar: 'طريقة لفك التشفير بلا تدريب تجعل نموذجًا لغويًا دون أي تعديل يولّد توكنات أقل ويظل يقدّم إجابة كاملة: تعليمة حارسة، ومعالِج Logits يرفع درجة رمز التوقف وفق الإنتروبيا، وبوابة اكتمال لا تسمح بالتوقف إلا عند نهاية جملة، وفحص نهائي. على Mistral-7B وLlama-3.1-8B وQwen2.5-3B وعلى 330 سؤالًا من MT-Bench وAlpacaEval وArena-Hard-Auto ولّدت توكنات أقل بنسبة 47.6% وأجابت أسرع بنسبة 19–68% دون أي إجابة مقطوعة (درجة المحكِّم 8.04/10 مقابل 8.42)، ووفّرت 45.6% في ست لغات أخرى. التوكنات الأقل لا تكون توفيرًا حقيقيًا إلا إذا بقيت الإجابة كاملة — وMinimalLM يحقق الاثنين بلا تدريب.'
      },
      tags: ['LLM Inference', 'PyTorch', 'Hugging Face', 'Benchmarking', 'NVIDIA A40'],
      repo: 'https://github.com/MahmoudAlyosify/minimal-lm',
      cover: 'minimallm',
      image: 'img/portfolio 1.png',
      supervisor: 'Dr. Rahatara Ferdousi',
      honour: {
        kicker: { en: 'Industry mentorship · June — October 2026', ar: 'إشراف صناعي · يونيو — أكتوبر 2026' },
        text: {
          en: 'Mentored throughout the project by Deloitte\'s AI team',
          ar: 'بإشراف فريق الذكاء الاصطناعي في Deloitte طوال فترة المشروع'
        },
        links: []
      },
      links: [
        { label: { en: 'Paper · arXiv', ar: 'الورقة · arXiv' }, url: 'https://arxiv.org/abs/2611.04107' }
      ]
    },
    {
      featured: true,
      period: { en: 'May 2026 — Jul 2026', ar: 'مايو 2026 — يوليو 2026' },
      kind: { en: 'Multi-Agent System', ar: 'نظام متعدد الوكلاء' },
      title: 'HORUS Sentinel',
      subtitle: { en: 'Autonomous OSINT & Threat-Intelligence Platform', ar: 'منصة استخبارات مفتوحة المصدر ذاتية التشغيل' },
      desc: {
        en: 'An autonomous intelligence analyst: a swarm of specialised passive agents continuously collects open-source intelligence and correlates every finding into a living Intelligence Knowledge Graph. A self-hosted, fine-tuned language model reasons over the graph to deliver prioritised, evidence-backed reports — compressing hours of manual analyst work into minutes.',
        ar: 'محلل استخبارات ذاتي: سرب من الوكلاء السلبيين المتخصصين يجمع الاستخبارات مفتوحة المصدر باستمرار ويربط كل نتيجة في رسم بياني معرفي حي. ونموذج لغوي مُضبَّط ذاتي الاستضافة يستدل فوق الرسم ليقدّم تقارير مرتبة الأولوية ومدعومة بالأدلة — يضغط ساعات من عمل المحلل اليدوي إلى دقائق.'
      },
      tags: ['Multi-Agent', 'Knowledge Graphs', 'Fine-Tuned LLM', 'Self-Hosted Inference', 'Python'],
      repo: 'https://github.com/MahmoudAlyosify/horus-sentinel',
      cover: 'horus-sentinel',
      image: 'img/portfolio 2.png',
      links: [
        { label: { en: 'Video walkthrough', ar: 'فيديو شرح' }, url: 'https://youtu.be/e6hyo1l7Dmc?si=d_bldKi4R6PeGWG3' },
        { label: { en: 'LinkedIn post', ar: 'منشور LinkedIn' }, url: 'https://www.linkedin.com/posts/mahmoudalyosify_deterrence-activity-7492312452143947776-0uRD?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAC6DERAB9RglLdnCVHT7aMUMGVXn5TYEdYE' }
      ]
    },
    {
      period: { en: 'May 2026 — Jun 2026', ar: 'مايو 2026 — يونيو 2026' },
      kind: { en: 'Deep Reinforcement Learning', ar: 'تعلّم معزز عميق' },
      title: 'RL-Cloud-Autoscaler',
      subtitle: { en: 'Autonomous Cloud Resource Provisioning', ar: 'توفير موارد سحابية ذاتي' },
      desc: {
        en: 'A custom Gymnasium environment simulating cloud workload dynamics, with PPO and DQN agents trained to make real-time provisioning decisions. Optimises the cost–latency trade-off under fluctuating demand and benchmarks both algorithms against static and reactive threshold-based autoscaling baselines.',
        ar: 'بيئة Gymnasium مخصصة تحاكي ديناميكيات أحمال العمل السحابية، مع وكلاء PPO وDQN مُدرَّبين لاتخاذ قرارات التوفير في الزمن الحقيقي. تُحسّن المفاضلة بين التكلفة وزمن الاستجابة تحت طلب متذبذب وتقارن الخوارزميتين بخطوط أساس ثابتة وتفاعلية.'
      },
      tags: ['PPO', 'DQN', 'Gymnasium', 'Cost Optimisation', 'Python'],
      repo: 'https://github.com/MahmoudAlyosify/RL-Cloud-Autoscaler',
      cover: 'rl-autoscaler',
      image: 'img/portfolio 3.png',
      links: [
        { label: { en: 'LinkedIn post', ar: 'منشور LinkedIn' }, url: 'https://www.linkedin.com/posts/mahmoudalyosify_reinforcementlearning-cloudcomputing-mlops-activity-7486192517051404289-UF--?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAC6DERAB9RglLdnCVHT7aMUMGVXn5TYEdYE' }
      ]
    },
    {
      period: { en: 'Apr 2026 — Jun 2026', ar: 'أبريل 2026 — يونيو 2026' },
      kind: { en: 'Self-Supervised Learning', ar: 'تعلّم ذاتي الإشراف' },
      title: 'SimCLR-Vision-SSL',
      subtitle: { en: 'Contrastive Representation Learning', ar: 'تعلّم التمثيلات التبايني' },
      desc: {
        en: 'A self-supervised vision pipeline with a 42-experiment augmentation sweep, a semi-supervised SupCon extension and deployment-ready ONNX/FAISS retrieval — reaching 84.30% top-1 accuracy on classification and image-retrieval evaluation.',
        ar: 'سلسلة رؤية ذاتية الإشراف بمسح تعزيزات من 42 تجربة، وامتداد SupCon شبه خاضع للإشراف، واسترجاع جاهز للنشر بـ ONNX/FAISS — بدقة 84.30% في التصنيف واسترجاع الصور.'
      },
      tags: ['PyTorch', 'SimCLR', 'SupCon', 'ONNX', 'FAISS', '84.30% top-1'],
      repo: 'https://github.com/MahmoudAlyosify/SimCLR-Vision-SSL',
      cover: 'simclr',
      image: 'img/portfolio 4.png',
      links: [
        { label: { en: 'LinkedIn post', ar: 'منشور LinkedIn' }, url: 'https://www.linkedin.com/posts/mahmoudalyosify_geoffreyhinton-deeplearning-selfsupervisedlearning-ugcPost-7470463338506960896-7l9j?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAC6DERAB9RglLdnCVHT7aMUMGVXn5TYEdYE' },
        { label: { en: 'Project report', ar: 'تقرير المشروع' }, url: 'https://www.linkedin.com/posts/queenscomputing_contrastive-representation-learning-on-cifar-ugcPost-7472342825091612672-bgJs?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAC6DERAB9RglLdnCVHT7aMUMGVXn5TYEdYE' }
      ]
    },
    {
      period: { en: 'Mar 2026 — Apr 2026', ar: 'مارس 2026 — أبريل 2026' },
      kind: { en: 'LLM Fine-Tuning · Cloud', ar: 'ضبط النماذج اللغوية · سحابة' },
      title: 'Horus-OSINT',
      subtitle: { en: 'Cloud-Based Threat-Intelligence Assistant', ar: 'مساعد استخبارات تهديدات سحابي' },
      desc: {
        en: 'Fine-tuned Meta-Llama-3-8B on 159,826 GTD/GDELT records and deployed it on AWS as an interactive assistant for querying global event and terrorism intelligence.',
        ar: 'ضبطت Meta-Llama-3-8B على 159,826 سجلًا من GTD/GDELT ونشرته على AWS كمساعد تفاعلي للاستعلام عن الأحداث العالمية واستخبارات الإرهاب.'
      },
      tags: ['Meta-Llama-3-8B', 'LoRA', 'AWS', 'OSINT', 'Python'],
      repo: 'https://github.com/MahmoudAlyosify/Horus-OSINT',
      cover: 'horus-osint',
      image: 'img/portfolio 5.png',
      links: [
        { label: { en: 'LinkedIn post', ar: 'منشور LinkedIn' }, url: 'https://www.linkedin.com/posts/mahmoudalyosify_llama3-aws-qlora-ugcPost-7455881379201908736-qi2V?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAC6DERAB9RglLdnCVHT7aMUMGVXn5TYEdYE' }
      ]
    },
    {
      period: { en: '2026', ar: '2026' },
      kind: { en: 'Agentic Workflow', ar: 'سير عمل وكيلي' },
      title: 'Automated Multimodal Agent',
      subtitle: { en: 'PDF → Narrated PowerPoint', ar: 'من PDF إلى عرض تقديمي مسرود' },
      desc: {
        en: 'An autonomous agentic workflow that converts PDFs into narrated PowerPoint decks by coordinating content extraction, slide generation and audio narration end to end.',
        ar: 'سير عمل وكيلي ذاتي يحوّل ملفات PDF إلى عروض تقديمية مسرودة عبر تنسيق استخراج المحتوى وتوليد الشرائح والسرد الصوتي من البداية للنهاية.'
      },
      tags: ['Generative AI', 'Agentic AI', 'Multimodal', 'Python'],
      repo: 'https://github.com/MahmoudAlyosify/Automated-Multimodal-Agent-PDF-to-Narrated-PowerPoint',
      cover: 'multimodal-agent',
      coverUrl: 'https://mahmoudalyosifysite.github.io/Projects/Automated%20MultimodalAgent%20PDF%20to%20Narrated%20PowerPoint.html',
      image: 'img/portfolio 6.png',
      honour: {
        kicker: { en: 'Queen\'s University · 3 June 2026', ar: 'جامعة كوينز · 3 يونيو 2026' },
        text: {
          en: 'Presented at the AI in Teaching and Learning Forum 2026',
          ar: 'عُرض في منتدى AI in Teaching and Learning Forum 2026'
        },
        links: [
          { label: { en: 'The forum', ar: 'صفحة المنتدى' }, url: 'https://www.queensu.ca/ctl/programs-and-events/ai-teaching-and-learning-forum-2026' },
          { label: { en: 'Thank-you letter · PDF', ar: 'خطاب الشكر · PDF' }, url: 'Files/2026%20AI%20In%20Teaching%20and%20Learning%20Forum%20%20Thank%20You.pdf' }
        ]
      },
      links: [
        { label: { en: 'Article', ar: 'مقال' }, url: 'https://medium.com/@mahmoudalyosify/from-static-pdf-to-talking-slides-automated-multimodal-agent-9b62c9a992c3' },
        { label: { en: 'Project page', ar: 'صفحة المشروع' }, url: 'https://mahmoudalyosifysite.github.io/Projects/Automated%20MultimodalAgent%20PDF%20to%20Narrated%20PowerPoint.html' },
        { label: { en: 'Video', ar: 'فيديو' }, url: 'https://youtu.be/srhrPcwGKZo?si=TBj8aDlzoIbRp3Mr' }
      ]
    },
    {
      period: { en: '2025', ar: '2025' },
      kind: { en: 'Applied ML · Space Safety', ar: 'تعلّم آلي تطبيقي · سلامة الفضاء' },
      title: 'SCRAP',
      subtitle: { en: 'Satellite Collision Risk Assessment & Prediction', ar: 'تقييم والتنبؤ بمخاطر تصادم الأقمار الصناعية' },
      desc: {
        en: 'A supervised ML pipeline predicting satellite collision risk from conjunction data available 48+ hours before closest approach.',
        ar: 'سلسلة تعلّم آلي خاضعة للإشراف تتنبأ بمخاطر تصادم الأقمار الصناعية من بيانات الاقتران المتاحة قبل أكثر من 48 ساعة من أقرب اقتراب.'
      },
      tags: ['Scikit-learn', 'XGBoost', 'Applied ML', 'Space Safety'],
      repo: 'https://github.com/MahmoudAlyosify/SCRAP-Satellite-Collision-Risk-Assessment-and-Prediction',
      cover: 'scrap',
      demo: 'Projects/SCRAP_3D_Earth.html',
      image: 'img/Analysis 1.png',
      links: [
        { label: { en: 'LinkedIn post', ar: 'منشور LinkedIn' }, url: 'https://www.linkedin.com/posts/mahmoudalyosify_machinelearning-spacetech-ai-activity-7437550355904724992-A9OW?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAC6DERAB9RglLdnCVHT7aMUMGVXn5TYEdYE' },
        { label: { en: 'YouTube video', ar: 'فيديو YouTube' }, url: 'https://www.youtube.com/watch?v=BjmMNAzm8Uk' }
      ]
    },
    {
      period: { en: '2025', ar: '2025' },
      kind: { en: 'Empirical Software Engineering', ar: 'هندسة برمجيات تجريبية' },
      title: 'Human vs. Agentic Pull Requests',
      subtitle: { en: 'Analysing Review Effort', ar: 'تحليل جهد المراجعة' },
      desc: {
        en: 'A reproducible GitHub-mining pipeline comparing code-review effort on agent-generated versus human-authored pull requests.',
        ar: 'سلسلة تعدين بيانات GitHub قابلة لإعادة الإنتاج تقارن جهد مراجعة الكود بين طلبات السحب المولّدة بالوكلاء وتلك المكتوبة بشريًا.'
      },
      tags: ['GitHub Analytics', 'Data Mining', 'Empirical SE'],
      repo: 'https://github.com/MahmoudAlyosify/Analyzing-Review-Effort-in-Human-vs.-Agentic-Pull-Requests',
      cover: 'agentic-prs',
      image: 'img/Analysis 2.jpg',
      links: [
        { label: { en: 'LinkedIn post', ar: 'منشور LinkedIn' }, url: 'https://www.linkedin.com/posts/mahmoudalyosify_artificialintelligence-softwareengineering-activity-7473777297242877952-pAdO?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAC6DERAB9RglLdnCVHT7aMUMGVXn5TYEdYE' }
      ]
    },
    {
      period: { en: '2024', ar: '2024' },
      kind: { en: 'Audio Deep Learning', ar: 'تعلّم عميق صوتي' },
      title: 'AudioShield',
      subtitle: { en: 'Deepfake Audio Detection', ar: 'كشف التزييف الصوتي العميق' },
      desc: {
        en: 'A CNN-based deepfake audio detector served through a Streamlit application.',
        ar: 'كاشف تزييف صوتي عميق قائم على الشبكات الالتفافية يُقدَّم عبر تطبيق Streamlit.'
      },
      tags: ['CNN', 'Audio AI', 'Streamlit', 'Deepfake Detection'],
      repo: 'https://github.com/MahmoudAlyosify/AudioShield',
      cover: 'audioshield',
      image: 'img/Dev1.png'
    },
    {
      period: { en: '2023', ar: '2023' },
      kind: { en: 'Graduation Project · Grade A+', ar: 'مشروع التخرج · تقدير A+' },
      title: 'Vitalism Solution',
      subtitle: { en: 'Contactless Vital-Sign Estimation via rPPG', ar: 'تقدير العلامات الحيوية بدون تلامس عبر rPPG' },
      desc: {
        en: 'Contactless vital-sign estimation from video using remote photoplethysmography. Graded A+ at Assiut University and a semi-finalist at Microsoft Imagine Cup 2023.',
        ar: 'تقدير العلامات الحيوية بدون تلامس من الفيديو باستخدام تصوير النبض الضوئي عن بُعد. حصل على تقدير A+ في جامعة أسيوط وبلغ نصف نهائي Microsoft Imagine Cup 2023.'
      },
      tags: ['Computer Vision', 'rPPG', 'OpenCV', 'Grade A+'],
      demo: 'https://vitalismsolution.github.io/',
      cover: 'vitalism',
      image: 'img/vitalism_logo.png'
    }
  ],

  /* ── Publications ─────────────────────────────────────────
     Authors in the paper's order; `me` is his place in the list. */
  publications: [
    {
      id: 'arXiv:2611.08975',
      title: 'Beyond Truncation: When Can LLMs Safely Omit Generated Text?',
      authors: ['Mahmoud Alyosify', 'Mirna Imbabi', 'Eman Elkhamisi'],
      me: 0,
      kind: { en: 'Accepted · ACLing 2026', ar: 'مقبولة · ACLing 2026' },
      field: { en: 'cs.CL · Computation and Language', ar: 'cs.CL · الحوسبة واللغة' },
      date: { en: '6 Nov 2026', ar: '6 نوفمبر 2026' },
      extent: { en: '8 pages · 3 figures · 2 tables', ar: '8 صفحات · 3 أشكال · جدولان' },
      venue: { en: 'Accepted at ACLing 2026, the 8th International Conference on AI in Computational Linguistics · Procedia Computer Science (Elsevier) · arXiv preprint arXiv:2611.08975', ar: 'مقبولة في مؤتمر ACLing 2026، المؤتمر الدولي الثامن للذكاء الاصطناعي في اللسانيات الحاسوبية · Procedia Computer Science (Elsevier) · نسخة أولية arXiv:2611.08975' },
      summary: {
        en: 'Can a training-free controller in the decoding loop remove the surplus in an answer better than cutting the answer to the same length? The paper proves that an entropy-gated logits processor, which removes 19.9–34.2% of the tokens on a sealed MT-Bench test split within pre-registered BERTScore margins, always outputs a prefix of the unmodified answer: its saving is truncation. It then introduces ELIDE, which withholds a span from the reader only when a natural-language inference model judges it entailed by the text already shown. ELIDE beats matched-length truncation on three model families, yet reading 936 of its elisions shows that 59% harm the answer, a failure no automatic measure detects; scoping the licence brings that down to about one in ten on two fresh tests.',
        ar: 'هل يستطيع متحكّم بلا تدريب داخل حلقة فك التشفير أن يحذف الزائد من الإجابة أفضل من قصّها عند الطول نفسه؟ تُثبت الورقة أن معالِج Logits القائم على الإنتروبيا، الذي يحذف 19.9–34.2% من التوكنات على قسم اختبار مغلق من MT-Bench ضمن هوامش BERTScore المسجّلة مسبقًا، يُخرج دائمًا بداية الإجابة الأصلية نفسها: أي أن توفيره قصّ. ثم تقدّم طريقة ELIDE التي تحجب مقطعًا عن القارئ فقط إذا حكم نموذج استدلال لغوي طبيعي بأن النص المعروض قبله يستلزمه. تتفوق ELIDE على القص عند الطول نفسه في ثلاث عائلات من النماذج، لكن قراءة 936 من حذوفاتها أظهرت أن 59% منها تضرّ بالإجابة، وهو فشل لا يكشفه أي مقياس آلي؛ وتقييد الترخيص بوحدته الخطابية خفّض ذلك إلى نحو حذف واحد من كل عشرة في اختبارين جديدين.'
      },
      cover: 'beyond-truncation',
      url: 'https://arxiv.org/abs/2611.08975',
      links: [
        { label: { en: 'arXiv', ar: 'arXiv' }, url: 'https://arxiv.org/abs/2611.08975' },
        { label: { en: 'PDF', ar: 'PDF' }, url: 'https://arxiv.org/pdf/2611.08975' }
      ],
      bibtex: '@misc{alyosify2026beyond,\n  title         = {Beyond Truncation: When Can {LLMs} Safely Omit Generated Text?},\n  author        = {Alyosify, Mahmoud and Imbabi, Mirna and Elkhamisi, Eman},\n  year          = {2026},\n  eprint        = {2611.08975},\n  archivePrefix = {arXiv},\n  primaryClass  = {cs.CL},\n  url           = {https://arxiv.org/abs/2611.08975},\n  note          = {Accepted at ACLing 2026; to appear in Procedia Computer Science}\n}'
    },
    {
      id: 'arXiv:2612.02929',
      title: 'Where Do Scarce Labels Belong? Evaluating Contrastive Pretraining under Equal Compute and Realistic Label Budgets',
      authors: ['Mahmoud Alyosify', 'Mirna Imbabi', 'Natalie Nashed', 'Hazem M. Abbas'],
      me: 0,
      kind: { en: 'Submitted · Neural Networks', ar: 'مقدَّمة · مجلة Neural Networks' },
      field: { en: 'cs.CV · cs.LG · Vision & ML', ar: 'cs.CV · cs.LG · الرؤية الحاسوبية وتعلّم الآلة' },
      date: { en: '2 Dec 2026', ar: '2 ديسمبر 2026' },
      extent: { en: '37 pages · 4 figures', ar: '37 صفحة · 4 أشكال' },
      venue: { en: 'Submitted to the Neural Networks journal (with Dr. Hazem M. Abbas) · arXiv preprint arXiv:2612.02929', ar: 'مقدَّمة للنشر في مجلة Neural Networks (مع د. حازم عباس) · نسخة أولية arXiv:2612.02929' },
      summary: {
        en: 'When labeled data are scarce and unlabeled images plentiful, should labels enter the contrastive loss during pretraining or wait until afterwards? Using a compute-matched 2×2 design across CIFAR-10, CIFAR-100, STL-10 and Tiny-ImageNet comparing SimCLR and SupCon on equal gradient steps, the paper shows that labels inside the loss buy early speed rather than a better endpoint (with 10% of CIFAR-10 labels, SupCon leads SimCLR by 13.3 points at 970 steps but trails by 6.6 points at 97,000 steps), and that evaluation protocols using unavailable labels reverse the ranking. Given enough pretraining, scarce labels are better kept out of the contrastive loss and spent afterwards in semi-supervised training.',
        ar: 'عندما تكون البيانات الموسومة شحيحة والصور غير الموسومة وفيرة، هل ينبغي إدخال التسميات داخل دالة الفقد التبايني أثناء التدريب المسبق أم تأجيلها لما بعده؟ عبر تصميم متكافئ الحوسبة (2×2) على CIFAR-10 وCIFAR-100 وSTL-10 وTiny-ImageNet لمقارنة SimCLR وSupCon بالعدد نفسه من خطوات التدرّج، تُثبت الورقة أن إدخال التسميات في التدريب التبايني يمنح سرعة مبكرة لا نقطة نهاية أفضل (فمع 10% من تسميات CIFAR-10 يتقدّم SupCon بـ 13.3 نقطة عند 970 خطوة ثم يتأخر بـ 6.6 نقاط عند 97,000 خطوة)، وأن بروتوكولات التقييم التي تعتمد على تسميات غير متاحة تعكس الترتيب الحقيقي. ومع تدريب مسبق كافٍ، يكون الأفضل إبقاء التسميات الشحيحة خارج دالة الفقد التبايني وإنفاقها لاحقًا في التعلّم شبه الخاضع للإشراف.'
      },
      cover: 'scarce-labels',
      url: 'https://arxiv.org/abs/2612.02929',
      links: [
        { label: { en: 'arXiv', ar: 'arXiv' }, url: 'https://arxiv.org/abs/2612.02929' },
        { label: { en: 'PDF', ar: 'PDF' }, url: 'https://arxiv.org/pdf/2612.02929' },
        { label: { en: 'Code', ar: 'الكود' }, url: 'https://github.com/MahmoudAlyosify1/scarce-labels-contrastive', icon: 'github' }
      ],
      bibtex: '@misc{alyosify2026scarce,\n  title         = {Where Do Scarce Labels Belong? Evaluating Contrastive Pretraining under Equal Compute and Realistic Label Budgets},\n  author        = {Alyosify, Mahmoud and Imbabi, Mirna and Nashed, Natalie and Abbas, Hazem M.},\n  year          = {2026},\n  eprint        = {2612.02929},\n  archivePrefix = {arXiv},\n  primaryClass  = {cs.CV},\n  url           = {https://arxiv.org/abs/2612.02929},\n  note          = {Submitted to Neural Networks}\n}'
    },
    {
      id: 'arXiv:2612.01343',
      title: 'BA: Right Words, Wrong Dialect. Standard Metrics Pick the Wrong Model for Egyptian Arabic Voice Cloning',
      authors: ['Mahmoud Alyosify'],
      me: 0,
      kind: { en: 'Submitted · VarDial 2027', ar: 'مقدَّمة · VarDial 2027' },
      field: { en: 'cs.SD · cs.CL · eess.AS · Speech & NLP', ar: 'cs.SD · cs.CL · eess.AS · الكلام واللغة' },
      date: { en: '1 Dec 2026', ar: '1 ديسمبر 2026' },
      extent: { en: '21 pages · 1 figure · 11 tables', ar: '21 صفحة · شكل واحد · 11 جدولًا' },
      venue: { en: 'Submitted to VarDial 2027 (Workshop on NLP for Similar Languages, Varieties and Dialects) · arXiv preprint arXiv:2612.01343', ar: 'مقدَّمة للنشر في ورشة VarDial 2027 (معالجة اللغات المتقاربة واللهجات) · نسخة أولية arXiv:2612.01343' },
      summary: {
        en: 'Standard zero-shot voice-cloning metrics — ASR character error rate (CER), speaker similarity and predicted quality — miss what listeners notice first in a dialect. Evaluating seven open models across nine configurations on colloquial Egyptian Arabic, choosing by lowest CER or highest similarity picks a Chatterbox model that fails the Egyptian dialect bar in 93–99% of bootstrap resamples; across two independent dialect classifiers and a blind test with 18 native listeners (3.83 vs. 1.96 on a five-point Egyptian scale), VoxCPM2 preserves the dialect (85% vs. 26% Egyptian). Built on unmodified VoxCPM2 weights, BA adds Egyptian number normalisation, a loanword policy, automatic Whisper reference transcription, reference screening and checked chunked generation with AudioSeal watermarking — cutting CER from 0.060 to 0.029 and raising speaker similarity from 0.710 to 0.768 while keeping the Egyptian dialect.',
        ar: 'المقاييس القياسية لاستنساخ الصوت (معدل خطأ الحروف CER، وتشابه المتحدث، والجودة المتوقعة) تغفل ما يلاحظه المستمع أولًا في اللهجة. عند تقييم سبعة نماذج مفتوحة بتسعة إعدادات على العامية المصرية، يختار المعيار التقليدي نموذج Chatterbox رغم إخفاقه في اختبار اللهجة المصرية في 93–99% من العينات؛ بينما يثبت مصنّفا لهجات مستقلان واختبار أعمى شارك فيه 18 متحدثًا مصريًا أصليًا (3.83 مقابل 1.96 من 5) تفوّق VoxCPM2 في الحفاظ على اللهجة (85% مقابل 26%). وباعتماده على أوزان VoxCPM2 دون تعديل، يضيف محرّك BA تطبيع الأرقام المصرية وسياسة الكلمات الدخيلة والتفريغ التلقائي للمرجع وفحصه والتوليد المقطعي المفحوص مع علامة AudioSeal المائية — ليخفض CER من 0.060 إلى 0.029 ويرفع تشابه المتحدث من 0.710 إلى 0.768 مع الحفاظ على اللهجة المصرية.'
      },
      cover: 'ba-paper',
      url: 'https://arxiv.org/abs/2612.01343',
      links: [
        { label: { en: 'arXiv', ar: 'arXiv' }, url: 'https://arxiv.org/abs/2612.01343' },
        { label: { en: 'PDF', ar: 'PDF' }, url: 'https://arxiv.org/pdf/2612.01343' },
        { label: { en: 'Demo · Space', ar: 'جرّبه · Space' }, url: 'https://huggingface.co/spaces/mahmoudalyosify/BA' }
      ],
      bibtex: '@misc{alyosify2026ba,\n  title         = {{BA}: Right Words, Wrong Dialect. Standard Metrics Pick the Wrong Model for Egyptian Arabic Voice Cloning},\n  author        = {Alyosify, Mahmoud},\n  year          = {2026},\n  eprint        = {2612.01343},\n  archivePrefix = {arXiv},\n  primaryClass  = {cs.SD},\n  url           = {https://arxiv.org/abs/2612.01343},\n  note          = {Submitted to VarDial 2027}\n}'
    },
    {
      id: 'arXiv:2611.04107',
      title: 'Say Less, Mean Better: Training-Free Verbosity Control for Language Models',
      authors: ['Mahmoud Alyosify', 'Mirna Imbabi', 'Eman Elkhamisi', 'Rahatara Ferdousi'],
      me: 0,
      kind: { en: 'Preprint · arXiv', ar: 'نسخة أولية · arXiv' },
      field: { en: 'cs.CL · Computation and Language', ar: 'cs.CL · الحوسبة واللغة' },
      date: { en: '3 Nov 2026', ar: '3 نوفمبر 2026' },
      extent: { en: '16 pages · 11 figures', ar: '16 صفحة · 11 شكلًا' },
      venue: { en: 'arXiv preprint arXiv:2611.04107', ar: 'نسخة أولية على arXiv برقم arXiv:2611.04107' },
      summary: {
        en: 'Language models often answer at greater length than a question needs. MinimalLM, the framework the paper introduces, controls verbosity without any training: it raises the stop token according to the model\'s uncertainty and the length of the answer, and lets the model stop only when the answer is structurally complete. Across three open models and 330 questions it generates 47.6% fewer tokens and answers 19–68% faster with no answer cut off, scoring 8.04/10 for quality against 8.42 for the unmodified models and 6.46 for answers cut to the same length.',
        ar: 'كثيرًا ما تُجيب النماذج اللغوية بأطول مما يحتاجه السؤال. يتحكم MinimalLM، الإطار الذي تقدّمه الورقة، في الإطالة دون أي تدريب: يرفع درجة رمز التوقف وفق عدم يقين النموذج وطول الإجابة، ولا يسمح له بالتوقف إلا حين تكتمل الإجابة بنيويًا. وعلى ثلاثة نماذج مفتوحة و330 سؤالًا ولّد توكنات أقل بنسبة 47.6% وأجاب أسرع بنسبة 19–68% دون أي إجابة مقطوعة، وحقق 8.04/10 في الجودة مقابل 8.42 للنماذج دون تعديل و6.46 للإجابات المقطوعة عند الطول نفسه.'
      },
      cover: 'paper',
      url: 'https://arxiv.org/abs/2611.04107',
      links: [
        { label: { en: 'arXiv', ar: 'arXiv' }, url: 'https://arxiv.org/abs/2611.04107' },
        { label: { en: 'PDF', ar: 'PDF' }, url: 'https://arxiv.org/pdf/2611.04107' },
        { label: { en: 'Code', ar: 'الكود' }, url: 'https://github.com/MahmoudAlyosify/minimal-lm', icon: 'github' }
      ],
      bibtex: '@misc{alyosify2026sayless,\n  title         = {Say Less, Mean Better: Training-Free Verbosity Control for Language Models},\n  author        = {Alyosify, Mahmoud and Imbabi, Mirna and Elkhamisi, Eman and Ferdousi, Rahatara},\n  year          = {2026},\n  eprint        = {2611.04107},\n  archivePrefix = {arXiv},\n  primaryClass  = {cs.CL},\n  url           = {https://arxiv.org/abs/2611.04107}\n}'
    }
  ],

  /* ── Skills pipeline (horizontal rail) ──────────────────── */
  skills: [
    {
      stage: '01',
      name: { en: 'LLM & Agent Systems', ar: 'أنظمة النماذج اللغوية والوكلاء' },
      note: { en: 'Where most of my research and production work lives.', ar: 'حيث يتركز معظم بحثي وعملي الإنتاجي.' },
      items: ['Large Language Models', 'Fine-Tuning (LoRA · QLoRA · PEFT)', 'RAG', 'Transformers', 'Hugging Face', 'LangChain', 'Multi-Agent Systems', 'Agentic Workflows', 'Prompt Engineering', 'Custom Decoding', 'Knowledge Graphs']
    },
    {
      stage: '02',
      name: { en: 'ML & Deep Learning', ar: 'تعلّم الآلة والتعلّم العميق' },
      note: { en: 'From classical baselines to self-supervised and RL.', ar: 'من الخطوط الأساسية الكلاسيكية إلى التعلّم الذاتي والمعزز.' },
      items: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'XGBoost', 'LightGBM', 'CNNs', 'Computer Vision', 'NLP', 'Self-Supervised & Contrastive Learning', 'Reinforcement Learning (PPO · DQN)', 'Optuna', 'SHAP']
    },
    {
      stage: '03',
      name: { en: 'Data & MLOps', ar: 'البيانات وعمليات تعلّم الآلة' },
      note: { en: 'Getting models out of notebooks and into production.', ar: 'إخراج النماذج من الدفاتر إلى الإنتاج.' },
      items: ['Pandas', 'NumPy', 'PySpark', 'ETL Pipelines', 'Feature Engineering', 'AWS', 'Docker', 'CI/CD', 'ONNX', 'FastAPI', 'Streamlit', 'FAISS', 'ChromaDB', 'MySQL', 'MongoDB', 'Git/GitHub', 'Linux']
    },
    {
      stage: '04',
      name: { en: 'Evaluation & Research', ar: 'التقييم والبحث' },
      note: { en: 'Claims are worth what their evaluation protocol is worth.', ar: 'قيمة أي ادعاء من قيمة بروتوكول تقييمه.' },
      items: ['MT-Bench', 'AlpacaEval', 'Arena-Hard-Auto', 'BERTScore', 'ROUGE', 'LLM-as-Judge', 'Statistical Testing', 'Ablation Studies', 'Reproducible Experiment Design']
    },
    {
      stage: '05',
      name: { en: 'Programming', ar: 'لغات البرمجة' },
      note: { en: 'Systems background from the bioinformatics degree onward.', ar: 'خلفية أنظمة منذ دراسة المعلوماتية الحيوية.' },
      items: ['Python', 'C++', 'C', 'C#', 'Go', 'JavaScript', 'SQL', 'MATLAB', 'Bash']
    }
  ],

  /* ── Teaching ───────────────────────────────────────────── */
  teaching: {
    platforms: [
      {
        name: { en: 'Einstein Misr — أينشتاين مصر', ar: 'أينشتاين مصر — Einstein Misr' },
        desc: {
          en: 'An Arabic technical channel covering algorithms, data structures, discrete mathematics, probability and statistics, and machine learning.',
          ar: 'قناة تقنية بالعربية تغطي الخوارزميات وهياكل البيانات والرياضيات المتقطعة والاحتمالات والإحصاء وتعلّم الآلة.'
        },
        stat: '700K+',
        statLabel: { en: 'Total views', ar: 'إجمالي المشاهدات' },
        url: 'https://www.youtube.com/@EinshtenMisr',
        cta: { en: 'Visit the channel', ar: 'زيارة القناة' },
        icon: 'youtube'
      },
      {
        name: { en: 'Udemy Instructor', ar: 'مدرّب على Udemy' },
        desc: {
          en: 'Arabic courses on core computer-science and AI topics, built to help Arabic-speaking students compete in a global field.',
          ar: 'دورات عربية في أساسيات علوم الحاسب والذكاء الاصطناعي، مبنية لمساعدة الطلاب العرب على المنافسة عالميًا.'
        },
        stat: '10,000+',
        statLabel: { en: 'Total learners', ar: 'إجمالي المتعلمين' },
        url: 'https://www.udemy.com/user/mahmoud-sayed-youssef-kotb-2/',
        cta: { en: 'Browse the courses', ar: 'تصفّح الدورات' },
        icon: 'udemy'
      }
    ],
    courses: [
      {
        title: { en: 'Grokking Algorithms & Data Structures — in Arabic', ar: 'Grokking Algorithms وهياكل البيانات — بالعربية' },
        image: 'img/Grokking Algorithms.png',
        udemy: 'https://www.udemy.com/share/10cybn3@99MXW9FVSQWtoPtROfmphkpK79p43lDur_zSEG3Po5_zOR_BSSePpmqzD027ExXfSg==/',
        youtube: 'https://www.youtube.com/playlist?list=PLtqeb2-_b-2ADG_DEXKec9rFPlJHPqc4i'
      },
      {
        title: { en: 'Discrete Mathematics for CS — in Arabic', ar: 'الرياضيات المتقطعة لعلوم الحاسب — بالعربية' },
        image: 'img/Discrete Mathematics.png',
        udemy: 'https://www.udemy.com/course/discrete-mathematics-for-computer-science-in-arabic/',
        youtube: 'https://www.youtube.com/playlist?list=PLtqeb2-_b-2BkG8-inm5ho_W7fZTZHrVt'
      },
      {
        title: { en: 'Probability and Statistics — in Arabic', ar: 'الاحتمالات والإحصاء — بالعربية' },
        image: 'img/Probability and Statistics.png',
        udemy: 'https://www.udemy.com/course/mahmoud-alyosify-probability-and-statistics-in-arabic/',
        youtube: 'https://www.youtube.com/playlist?list=PLtqeb2-_b-2DedcRYs7BCKOsokCLdJo65'
      }
    ]
  },

  /* ── Achievements ───────────────────────────────────────── */
  achievements: [
    {
      icon: '🔬',
      title: { en: 'Submitted Paper to Neural Networks Journal (with Dr. Hazem M. Abbas)', ar: 'تقديم ورقة بحثية إلى مجلة Neural Networks (مع د. حازم عباس)' },
      meta:  { en: 'Dec 2026 · Journal Submission · arXiv:2612.02929', ar: 'ديسمبر 2026 · تقديم لمجلة علمية · arXiv:2612.02929' },
      desc: {
        en: 'Submitted a new research paper — "Where Do Scarce Labels Belong? Evaluating Contrastive Pretraining under Equal Compute and Realistic Label Budgets" — with Dr. Hazem M. Abbas, Mirna Imbabi and Natalie Nashed to the Neural Networks journal.',
        ar: 'تقديم ورقة بحثية جديدة بعنوان «Where Do Scarce Labels Belong? Evaluating Contrastive Pretraining under Equal Compute and Realistic Label Budgets» مع د. حازم عباس وميرنا إمبابي وناتالي ناشد للنشر في مجلة Neural Networks.'
      },
      links: [
        { label: { en: 'Paper · arXiv:2612.02929', ar: 'الورقة · arXiv:2612.02929' }, url: 'https://arxiv.org/abs/2612.02929' },
        { label: { en: 'Code · GitHub', ar: 'الكود · GitHub' }, url: 'https://github.com/MahmoudAlyosify1/scarce-labels-contrastive' }
      ]
    },
    {
      icon: '🎙️',
      title: { en: 'BA Paper Submitted to VarDial 2027', ar: 'تقديم ورقة BA البحثية إلى ورشة VarDial 2027' },
      meta:  { en: 'Dec 2026 · Workshop Submission · arXiv:2612.01343', ar: 'ديسمبر 2026 · تقديم لورشة علمية · arXiv:2612.01343' },
      desc: {
        en: 'Submitted the BA research paper — "BA: Right Words, Wrong Dialect. Standard Metrics Pick the Wrong Model for Egyptian Arabic Voice Cloning" — to VarDial 2027.',
        ar: 'تقديم الورقة البحثية الخاصة بنموذج BA بعنوان «BA: Right Words, Wrong Dialect. Standard Metrics Pick the Wrong Model for Egyptian Arabic Voice Cloning» إلى ورشة VarDial 2027.'
      },
      links: [
        { label: { en: 'Paper · arXiv:2612.01343', ar: 'الورقة · arXiv:2612.01343' }, url: 'https://arxiv.org/abs/2612.01343' },
        { label: { en: 'Demo · Space', ar: 'التجربة · Space' }, url: 'https://huggingface.co/spaces/mahmoudalyosify/BA' }
      ]
    },
    {
      icon: '📄',
      title: { en: '4 Research Papers Published on arXiv', ar: '4 أوراق بحثية منشورة على arXiv' },
      meta:  { en: 'Nov – Dec 2026 · arXiv (cs.CL · cs.CV · cs.LG · cs.SD · eess.AS)', ar: 'نوفمبر – ديسمبر 2026 · arXiv' },
      desc: {
        en: 'Four preprints published on arXiv covering LLM inference efficiency (MinimalLM and Beyond Truncation, accepted at ACLing 2026), contrastive representation learning under scarce labels (submitted to Neural Networks), and Egyptian Arabic voice cloning (BA, submitted to VarDial 2027).',
        ar: 'نشر 4 أوراق بحثية على arXiv تغطي كفاءة استدلال النماذج اللغوية (MinimalLM وBeyond Truncation المقبولة في ACLing 2026)، والتعلّم التبايني مع ندرة التسميات (مقدَّمة لمجلة Neural Networks)، واستنساخ الصوت بالعامية المصرية (BA المقدَّمة في VarDial 2027).'
      },
      links: [
        { label: { en: 'All 4 papers on arXiv', ar: 'جميع الأوراق على arXiv' }, url: 'https://arxiv.org/search/cs?searchtype=author&query=Alyosify,+M' }
      ]
    },
    {
      icon: '🥇',
      title: { en: '1st Place — Smart Cities Hackathon 2022', ar: 'المركز الأول — Smart Cities Hackathon 2022' },
      meta:  { en: 'Jan – Mar 2022 · Benha University', ar: 'يناير – مارس 2022 · جامعة بنها' },
      desc: {
        en: 'First place nationally among 77 teams from Egyptian public, private and national universities. Organised in partnership with AWS, Elsewedy Digital, Orange Egypt and NBE.',
        ar: 'المركز الأول وطنيًا بين 77 فريقًا من جامعات مصرية حكومية وخاصة وأهلية، بالشراكة مع AWS وElsewedy Digital وOrange Egypt والبنك الأهلي.'
      },
      links: [
        { label: { en: 'Official page', ar: 'الصفحة الرسمية' }, url: 'https://bu.edu.eg/en/competitions/hackathon.php' },
        { label: { en: 'The winning moment', ar: 'لحظة الفوز' }, url: 'https://www.youtube.com/embed/9k4APPPgDyQ' }
      ],
      // Local newspapers that reported the win.
      press: [
        { label: { en: 'El Balad', ar: 'صدى البلد' }, url: 'https://www.elbalad.news/5218702' },
        { label: { en: 'Dar Al Maaref', ar: 'دار المعارف' }, url: 'https://daralmaref.com/News/1006626.aspx' },
        { label: { en: 'El Balad — follow-up', ar: 'صدى البلد — متابعة' }, url: 'https://www.elbalad.news/5237635' }
      ]
    },
    {
      icon: '🌟',
      title: { en: 'Semi-Finalist — Microsoft Imagine Cup 2023', ar: 'نصف نهائي — Microsoft Imagine Cup 2023' },
      meta:  { en: 'Global competition · Vitalism Solution', ar: 'مسابقة عالمية · مشروع Vitalism Solution' },
      desc: {
        en: 'Reached the global semi-finals with Vitalism Solution — an AI system for contactless vital-sign estimation via rPPG. Graded A+ at Assiut University.',
        ar: 'بلغت نصف النهائي العالمي بمشروع Vitalism Solution — نظام ذكاء اصطناعي لتقدير العلامات الحيوية بدون تلامس عبر rPPG. بتقدير A+ في جامعة أسيوط.'
      },
      links: [{ label: { en: 'Project site', ar: 'موقع المشروع' }, url: 'https://vitalismsolution.github.io/' }]
    },
    {
      icon: '📜',
      title: { en: 'Ideal Student Award 2022–2023', ar: 'جائزة الطالب المثالي 2022–2023' },
      meta:  { en: 'Faculty of Computers & Information, Assiut University', ar: 'كلية الحاسبات والمعلومات، جامعة أسيوط' },
      desc: {
        en: 'Awarded for academic excellence and distinguished contribution to academic life and the university community.',
        ar: 'مُنحت تقديرًا للتفوق الأكاديمي والمساهمة المتميزة في الحياة الأكاديمية والمجتمع الجامعي.'
      },
      links: []
    },
    {
      icon: '🎬',
      title: { en: '1st Place — Science & Technology Content Competition', ar: 'المركز الأول — مسابقة المحتوى العلمي والتقني' },
      meta:  { en: '2021–2022 · University level · White Hackers team', ar: '2021–2022 · على مستوى الجامعة · فريق White Hackers' },
      desc: {
        en: 'First place for producing distinguished scientific and technical educational content at university level.',
        ar: 'المركز الأول في إنتاج محتوى تعليمي علمي وتقني متميز على مستوى الجامعة.'
      },
      links: []
    },
    {
      icon: '🏛️',
      title: { en: 'Secretary — Higher Scientific & Technological Committee', ar: 'أمين — اللجنة العلمية والتكنولوجية العليا' },
      meta:  { en: 'Assiut University Student Union · 2021–2022', ar: 'اتحاد طلاب جامعة أسيوط · 2021–2022' },
      desc: {
        en: 'Led the higher scientific committee of the Assiut University Student Union for 2022.',
        ar: 'قدت اللجنة العلمية العليا في اتحاد طلاب جامعة أسيوط لعام 2022.'
      },
      links: [{ label: { en: 'University page', ar: 'صفحة الجامعة' }, url: 'https://www.aun.edu.eg/fci/ar/thnyt-lltalb-mhmwd-syd-ywsf' }]
    }
  ],

  /* ── Recommendations ────────────────────────────────────── */
  recommendations: [
    {
      name: 'Prof. Mona Farouk',
      avatar: 'img/_web/avatars/dr-mona.webp',
      linkedin: 'https://www.linkedin.com/in/mona-farouk/',
      role: { en: 'Professor of Computer Engineering, Cairo University | Queen\'s Program Director at DEBI & Digilians · Mahmoud\'s mentor', ar: 'أستاذة هندسة الحاسبات، جامعة القاهرة | مديرة برنامج Queen\'s في DEBI وDigilians · مرشدة محمود' },
      text: {
        en: 'Mahmoud is a skilled AI/GenAI Engineer with strong hands-on experience. He combines research depth with engineering discipline and consistently pursues goals independently and reliably',
        ar: 'محمود مهندس ذكاء اصطناعي وذكاء اصطناعي توليدي ماهر، يتمتع بخبرة عملية قوية. يجمع بين العمق البحثي والانضباط الهندسي، ويسعى باستمرار إلى تحقيق أهدافه باستقلالية وموثوقية.'
      }
    },
    {
      name: 'Rahatara Ferdousi, PhD',
      avatar: 'img/_web/avatars/rahatara.webp',
      linkedin: 'https://www.linkedin.com/in/rahatara-ferdousi-phd-764405118/',
      role: { en: 'Applied AI · Mahmoud\'s Generative AI professor', ar: 'دكتوراه ذكاء اصطناعي تطبيقي · أستاذ الذكاء الاصطناعي التوليدي لمحمود' },
      text: {
        en: 'I had the pleasure of teaching Mahmoud in my Generative AI course, and I highly recommend him for any opportunity in the AI and technology space. Mahmoud was an exceptionally active and engaged student who consistently demonstrated strong curiosity and initiative. He not only kept up with rapidly evolving concepts in generative AI but also applied them thoughtfully in discussions and hands-on activities. His ability to connect theoretical ideas with practical implementation stood out throughout the course. What impressed me most was his willingness to explore beyond the basics. He actively contributed to discussions, asked insightful questions, and showed a clear passion for learning and innovation. Mahmoud is a dedicated learner with a growth mindset, and I am confident he will continue to excel in any academic or professional setting. I wish him all the best in his future endeavors.',
        ar: 'كان لي شرف تدريس محمود في مساق الذكاء الاصطناعي التوليدي الذي أدرّسه، وأوصي به بشدة لأي فرصة في مجال الذكاء الاصطناعي والتقنية. كان محمود طالبًا نشطًا ومشاركًا بدرجة استثنائية، وأظهر باستمرار فضولًا ومبادرة قويين. لم يكتفِ بمواكبة المفاهيم المتسارعة التطور في الذكاء الاصطناعي التوليدي، بل طبّقها بعناية في النقاشات والأنشطة العملية. وتميّزت قدرته على ربط الأفكار النظرية بالتنفيذ العملي طوال المساق. وكان أكثر ما أثار إعجابي رغبته في استكشاف ما هو أبعد من الأساسيات؛ فقد أسهم بفاعلية في النقاشات، وطرح أسئلة ثاقبة، وأظهر شغفًا واضحًا بالتعلّم والابتكار. محمود متعلّم مجتهد يتحلّى بعقلية النمو، وأنا واثقة بأنه سيواصل التفوق في أي بيئة أكاديمية أو مهنية. أتمنى له كل التوفيق في مساعيه المستقبلية.'
      }
    },
    {
      name: 'Ahmed Magdy El-Gohary',
      avatar: 'img/_web/avatars/ahmed-el-gohary.webp',
      linkedin: 'https://www.linkedin.com/in/ahmed-magdy-el-gohary/',
      role: { en: 'Deputy Chief Executive Officer at NEXUS Training Solutions · Mahmoud\'s trainer in the Digilians program', ar: 'نائب الرئيس التنفيذي في NEXUS Training Solutions · مدرّب محمود في برنامج Digilians' },
      text: {
        en: 'I had the pleasure of being the trainer for Mahmoud during the Digiliance program. Throughout the program, he consistently demonstrated strong discipline and commitment to deadlines and deliverables. He has an excellent ability to present ideas clearly and confidently, with well-structured thinking and strong audience awareness. Mahmoud communicates effectively, listens attentively, and contributes positively in team settings. He also shows a solid ability to plan, prioritize, and manage time—often making task lists seem more organized simply by being involved. In addition, he has clear intellectual curiosity and a particular interest in Albert Einstein\'s philosophy and quotations, which is reflected in his analytical and learning approach.',
        ar: 'كان من دواعي سروري أن أكون مدرّب محمود خلال برنامج Digilians. وطوال البرنامج أظهر باستمرار انضباطًا قويًا والتزامًا بالمواعيد النهائية والمخرجات المطلوبة. يتمتع بقدرة ممتازة على عرض الأفكار بوضوح وثقة، بتفكير منظّم ووعي قوي بالجمهور. يتواصل محمود بفاعلية، ويُصغي باهتمام، ويسهم إسهامًا إيجابيًا في العمل الجماعي. كما يُظهر قدرة متينة على التخطيط وترتيب الأولويات وإدارة الوقت، حتى إن قوائم المهام كثيرًا ما تبدو أكثر تنظيمًا لمجرد مشاركته فيها. وإضافةً إلى ذلك، يتمتع بفضول فكري واضح واهتمام خاص بفلسفة ألبرت أينشتاين وأقواله، وهو ما ينعكس في منهجه التحليلي وأسلوبه في التعلّم.'
      }
    },
    {
      name: 'Mena Yousef',
      avatar: 'img/_web/avatars/mina-yousef.webp',
      linkedin: 'https://www.linkedin.com/in/mena-yousef-phd-candidate-m-sc-mba-642831132/',
      role: { en: 'Regional Program Director, Hope for MENA | Senior Project Manager, AUC · Mahmoud\'s direct manager', ar: 'المدير الإقليمي للبرامج في Hope for MENA | مدير مشروعات أول في الجامعة الأمريكية بالقاهرة · المدير المباشر لمحمود' },
      text: {
        en: 'Mahmoud Alyosify, is a wonderful person who consistently exemplifies commitment and professionalism. He has an impressive ability to develop himself, lead teams, and deliver results. He combines practical intelligence with a kind spirit. I highly recommend working with him.',
        ar: 'محمود اليوسفي شخص رائع يجسّد باستمرار الالتزام والاحترافية. يمتلك قدرة لافتة على تطوير نفسه وقيادة الفرق وتحقيق النتائج. ويجمع بين الذكاء العملي وروح طيبة. أوصي بشدة بالعمل معه.'
      }
    },
    {
      name: 'Dr. Ibrahim Elsemman',
      avatar: 'img/_web/avatars/dr-ibrahim.webp',
      linkedin: 'https://www.linkedin.com/in/ibrahim-elsemman-62018a3a/',
      role: { en: 'Assistant Professor, Information Systems — Assiut University', ar: 'أستاذ مساعد، نظم المعلومات — جامعة أسيوط' },
      text: {
        en: 'I know Mahmoud from many points of view; he was one of ideal College of Computers and Information students. During his undergraduate studies, he was a distinguished student and committed to attending all lectures on time and asking many important questions and is characterized by innovation in his own projects and has excellent presentation skills.\n\nAdditionally, he exhibited a remarkable ability to quickly grasp new techniques and concepts, which she expertly applied to his research projects. Moreover, he demonstrated impeccable time management skills and worked seamlessly with his team members.',
        ar: 'أعرف محمود من زوايا عديدة؛ فقد كان من الطلاب النموذجيين في كلية الحاسبات والمعلومات. وخلال دراسته الجامعية كان طالبًا متميزًا، حريصًا على حضور جميع المحاضرات في مواعيدها وعلى طرح أسئلة مهمة كثيرة، ويتميّز بالابتكار في مشاريعه الخاصة، ويمتلك مهارات عرض ممتازة.\n\nكما أظهر قدرة لافتة على استيعاب التقنيات والمفاهيم الجديدة بسرعة، وقد طبّقها ببراعة في مشاريعه البحثية. وإضافةً إلى ذلك، أبدى مهارات إدارة وقت لا تشوبها شائبة، وعمل بسلاسة مع أعضاء فريقه.'
      }
    },
    {
      name: 'Dr. Islam Taj-Eddin',
      avatar: 'img/_web/avatars/dr-islam.webp',
      linkedin: 'https://www.linkedin.com/in/islam-taj-eddin-64b07623/',
      role: { en: 'Assistant Professor, Information Technology — Assiut University', ar: 'أستاذ مساعد، تقنية المعلومات — جامعة أسيوط' },
      text: {
        en: 'Mahmoud showed a tremendous technical knowledge and systematic way of approaching problems.',
        ar: 'أظهر محمود معرفة تقنية هائلة وأسلوبًا منهجيًا في التعامل مع المشكلات.'
      }
    },
    {
      name: 'Natalie Monged',
      avatar: 'img/_web/avatars/natalie-monged.webp',
      linkedin: 'https://www.linkedin.com/in/nataliemonged',
      role: { en: 'AI Engineer | M.Sc. in Computing, Queen\'s University · Mahmoud\'s teammate on the SimCLR project', ar: 'مهندسة ذكاء اصطناعي | ماجستير الحوسبة، جامعة Queen\'s · زميلة محمود في فريق مشروع SimCLR' },
      text: {
        en: 'I had the pleasure of working alongside Mahmoud on our SimCLR project, and he proved to be an exceptional teammate and a sharp AI/Machine Learning practitioner. Working with contrastive self-supervised learning especially optimizing feature representations on smaller datasets comes with plenty of technical challenges, and Mahmoud consistently approached them with a strong analytical mindset and solid problem-solving skills. Beyond his technical contributions to the model pipeline, data augmentation strategies, and experimentation, he was always collaborative, reliable, and open to sharing insights that helped keep the team moving forward. I highly recommend Mahmoud to any team looking for a dedicated and skilled professional in deep learning and computer vision.',
        ar: 'كان من دواعي سروري أن أعمل جنبًا إلى جنب مع محمود في مشروعنا SimCLR، وقد أثبت أنه زميل فريق استثنائي وممارس بارع في الذكاء الاصطناعي وتعلّم الآلة. فالعمل على التعلّم التبايني ذاتي الإشراف، ولا سيما تحسين تمثيلات الخصائص على مجموعات بيانات صغيرة، ينطوي على كثير من التحديات التقنية، وقد تعامل معها محمود باستمرار بعقلية تحليلية قوية ومهارات راسخة في حل المشكلات. وإلى جانب إسهاماته التقنية في مسار بناء النموذج واستراتيجيات زيادة البيانات والتجارب، كان دائمًا متعاونًا وموثوقًا ومنفتحًا على مشاركة الأفكار التي ساعدت الفريق على المضي قدمًا. أوصي بشدة بمحمود لأي فريق يبحث عن مهني متفانٍ وماهر في التعلّم العميق والرؤية الحاسوبية.'
      }
    },
    {
      name: 'Mirna Imbabi',
      avatar: 'img/_web/avatars/mirna.webp',
      linkedin: 'https://www.linkedin.com/in/mirna-embaby/',
      role: { en: 'AI Engineer | Generative AI | LLMs | AWS Certified Machine Learning Engineer & Cloud Practitioner | MSc, Queen\'s University · Mahmoud\'s teammate on several projects', ar: 'مهندسة ذكاء اصطناعي | الذكاء الاصطناعي التوليدي | النماذج اللغوية الكبيرة | حاصلة على شهادتي AWS Certified Machine Learning Engineer وCloud Practitioner | ماجستير، جامعة Queen\'s · زميلة محمود في عدة مشروعات' },
      text: {
        en: 'I\u2019ve had the pleasure of working with Mahmoud on several projects, and throughout our collaboration, he has consistently impressed me with his ambition, dedication, and drive to deliver outstanding results.\n\nWhat truly sets Mahmoud apart is his ability to go beyond expectations. He doesn\u2019t just complete what\u2019s required; he always finds a way to add his own creative touch, bring new ideas to the table, and make every project better.\n\nHe is someone who constantly pushes boundaries, takes initiative, and strives for excellence. I genuinely enjoyed working with him and would highly recommend him to anyone looking for a talented, ambitious, and driven professional.',
        ar: 'كان من دواعي سروري العمل مع محمود في عدة مشروعات، وطوال تعاوننا أبهرني باستمرار بطموحه وتفانيه وحرصه على تحقيق نتائج متميزة.\n\nوما يميّز محمود حقًا قدرته على تجاوز التوقعات؛ فهو لا يكتفي بإنجاز المطلوب، بل يجد دائمًا طريقة ليضيف لمسته الإبداعية الخاصة، ويطرح أفكارًا جديدة، ويجعل كل مشروع أفضل.\n\nإنه شخص يتخطى الحدود باستمرار، ويبادر، ويسعى إلى التميّز. استمتعت حقًا بالعمل معه، وأوصي به بشدة لأي جهة تبحث عن مهني موهوب وطموح ومثابر.'
      }
    },
    {
      name: 'Nada Essam',
      avatar: 'img/_web/avatars/nada.webp',
      linkedin: 'https://www.linkedin.com/in/nada-essam-7018211b7/',
      role: { en: 'Teaching Assistant at E-JUST', ar: 'معيدة تدريس في E-JUST' },
      text: {
        en: 'I wholeheartedly recommend Mahmoud for any future leadership positions or professional endeavors. Having had the privilege of working under his guidance as our team leader at Graduation Project Vitalism, throughout our time together, he consistently exhibited strong leadership qualities that inspired our entire team. He possesses a remarkable ability to effectively communicate his vision, sets clear goals, and motivates team members to achieve outstanding results. he isn\'t only knowledgeable in his field but also adepts at fostering a collaborative and positive work environment, one of the aspects I admire most about him is his remarkable problem-solving skills. In the face of challenges, he always seeking innovative solutions. His ability to think critically and make sound decisions has been instrumental in overcoming obstacles and achieving project success. Overall, I am confident that he will continue to excel in any leadership position he undertakes. His exceptional skills, dedication, and positive attitude makes him a true asset to any team or organization. I highly recommend him without hesitation and believe he will undoubtedly achieve great success in his future endeavors.',
        ar: 'أوصي بمحمود من كل قلبي لأي منصب قيادي مستقبلي أو مسار مهني. فقد حظيت بشرف العمل تحت إرشاده بصفته قائد فريقنا في مشروع التخرج Vitalism، وطوال فترة عملنا معًا أظهر باستمرار صفات قيادية قوية ألهمت فريقنا بأكمله. يمتلك قدرة لافتة على إيصال رؤيته بفاعلية، ويضع أهدافًا واضحة، ويحفّز أعضاء الفريق على تحقيق نتائج متميزة. وهو لا يكتفي بأن يكون واسع المعرفة في مجاله، بل يجيد كذلك تهيئة بيئة عمل تعاونية وإيجابية؛ ومن أكثر ما أُعجب به فيه مهاراته اللافتة في حل المشكلات. ففي مواجهة التحديات كان يسعى دائمًا إلى حلول مبتكرة. وكانت قدرته على التفكير النقدي واتخاذ قرارات سليمة عاملًا حاسمًا في تجاوز العقبات وتحقيق نجاح المشروع. وإجمالًا، أنا واثقة بأنه سيواصل التفوق في أي منصب قيادي يتولاه. فمهاراته الاستثنائية وتفانيه وموقفه الإيجابي تجعله ثروة حقيقية لأي فريق أو مؤسسة. أوصي به دون تردد، وأعتقد أنه سيحقق بلا شك نجاحًا كبيرًا في مساعيه المستقبلية.'
      }
    },
    {
      name: 'Rahma Yasser',
      avatar: 'img/_web/avatars/rahma.webp',
      linkedin: 'https://www.linkedin.com/in/rahma-yaser/',
      role: { en: 'Teaching Assistant, Faculty of Computers and Information — Assiut University', ar: 'معيدة في كلية الحاسبات والمعلومات — جامعة أسيوط' },
      text: {
        en: 'Mahmoud is very intelligent student and helpful person. he likes to learn new things and to work with a cooperative team. he is a good leader and a good instructor. he has the ability to help you to understand ambiguous lessons in the college material. I worked with him in 3 projects and it was a valuable experience to work with him.',
        ar: 'محمود طالب ذكي جدًا وشخص متعاون. يحب تعلّم أشياء جديدة والعمل مع فريق متعاون. وهو قائد جيد ومُعلّم جيد، ويستطيع مساعدتك على فهم الدروس الغامضة في مواد الكلية. عملتُ معه في ثلاثة مشاريع، وكانت تجربة قيّمة أن أعمل معه.'
      }
    },
    {
      name: 'Al_Hassan Mohammed Kamel',
      avatar: 'img/_web/avatars/al-hassan-m-kamel.webp',
      linkedin: 'https://www.linkedin.com/in/al-hassan-abdelhalim-161476217/',
      role: { en: 'MSc Bioinformatics, Assiut University | Teaching Assistant, Faculty of Computers and Information', ar: 'ماجستير المعلوماتية الحيوية — جامعة أسيوط | معيد في كلية الحاسبات والمعلومات' },
      text: {
        en: 'Mahmoud is a hard worker person who try to address some regions that have less focus. He had participated in a lot of activities related to our field to enrich his knowledge more and more.',
        ar: 'محمود شخص مجتهد يحاول تناول بعض المجالات التي تحظى باهتمام أقل. وقد شارك في كثير من الأنشطة المتعلقة بمجالنا ليثري معرفته أكثر فأكثر.'
      }
    },
    {
      name: 'Nourhan Ahmed',
      avatar: 'img/_web/avatars/nourhan-ahmed.webp',
      linkedin: 'https://www.linkedin.com/in/nourhan-ahmed-54aba0218/',
      role: { en: 'Teaching Assistant at GIU | Backend Developer', ar: 'معيدة تدريس في GIU | مطوّرة الواجهة الخلفية' },
      text: {
        en: 'Mahmoud is a distinguished person in teamwork. He adds new and unique ideas to any team he participates in. The work was and he does not like to be limited to a certain field, as he likes to participate in all activities and put his mark on it. We participated in the Smart Cities Hackathon and got first place and this is due to his situation The understanding that characterizes the team. We decided to repeat this achievement again. We are now in the same graduation team, hoping to repeat a greater achievement this time. I wish him success in the future.',
        ar: 'محمود شخص متميز في العمل الجماعي. يضيف أفكارًا جديدة وفريدة إلى أي فريق يشارك فيه. وهو لا يحب أن يكون محصورًا في مجال بعينه، إذ يحب المشاركة في جميع الأنشطة وترك بصمته فيها. شاركنا معًا في Smart Cities Hackathon وحصلنا على المركز الأول، وهذا يعود إلى قيادته وإلى الفهم الذي يميّز الفريق. وقد قررنا تكرار هذا الإنجاز مرة أخرى؛ ونحن الآن في فريق التخرج نفسه، ونأمل أن نحقق إنجازًا أكبر هذه المرة. أتمنى له النجاح في المستقبل.'
      }
    },
    {
      name: 'Mohammed Nasser',
      avatar: 'img/_web/avatars/m-nasser.webp',
      linkedin: 'https://www.linkedin.com/in/mohammed970/',
      role: { en: 'Backend Developer', ar: 'مطوّر الواجهة الخلفية' },
      text: {
        en: 'Mahmoud is a very energetic person with creative thinking and the ability to find innovative solutions to many problems. He is also excellent at programming. Mahmoud is also one of the few who explains the lessons to his colleagues on his YouTube channel. He explains the lessons in a very nice way that does not make you bored while listening to the explanation as he explains in a very simplified manner and Mahmoud is also an excellent leader who has the ability to lead a team on very cool projects. efficiency and tries to guide them in every way so that the final product is in the most wonderful way.\n\nI am grateful and happy to know Mahmoud Sayed Youssef',
        ar: 'محمود شخص نشيط جدًا يتمتع بتفكير إبداعي وقدرة على إيجاد حلول مبتكرة لكثير من المشكلات. كما أنه متميز في البرمجة. ومحمود أيضًا من القلائل الذين يشرحون الدروس لزملائهم على قناته في يوتيوب؛ فهو يشرحها بطريقة لطيفة جدًا لا تجعلك تشعر بالملل أثناء الاستماع، إذ يبسّط الشرح إلى حد كبير. وهو أيضًا قائد ممتاز لديه القدرة على قيادة فريق في مشاريع رائعة جدًا، بكفاءة، ويحاول توجيههم بكل السبل ليخرج المنتج النهائي على أروع صورة ممكنة.\n\nأنا ممتن وسعيد لمعرفتي بمحمود سيد يوسف.'
      }
    },
    {
      name: 'Doaa Sayed Ibrahim',
      avatar: 'img/_web/avatars/doaa.webp',
      linkedin: 'https://www.linkedin.com/in/doaa-sayed-08a77a209/',
      role: { en: 'Teaching Assistant at New Assiut Technological University | Software Engineer | .NET Backend Developer', ar: 'معيدة في New Assiut Technological University | مهندسة برمجيات | مطوّرة الواجهة الخلفية بـ \u200e.NET' },
      text: {
        en: 'Mahmoud is a good person in teamwork and a very helpful person and he always had new and beautiful ideas. Working with him was of great value. It was adding moral value to each project.',
        ar: 'محمود شخص جيد في العمل الجماعي ومتعاون جدًا، وكانت لديه دائمًا أفكار جديدة وجميلة. وكان العمل معه ذا قيمة كبيرة، إذ كان يضيف قيمة معنوية إلى كل مشروع.'
      }
    },
    {
      name: 'Mina Nashat',
      avatar: 'img/_web/avatars/mina.webp',
      linkedin: 'https://www.linkedin.com/in/mina-nashat/',
      role: { en: 'Data & Analytics Engineer at Ejada | Python & Django Developer | BI', ar: 'مهندس بيانات وتحليلات في Ejada | مطوّر Python وDjango | ذكاء الأعمال' },
      text: {
        en: 'I am pleased to provide a heartfelt recommendation for Mahmoud. Throughout our four years of close collaboration at the Faculty of Computers and Information, Assiut University, I have observed his unwavering diligence in his work and his consistent efforts to develop his skills and creative problem-solving methods. As a leader, Mahmoud\'s exceptional qualities shine through in his effective management and inspiration of his team, recognizing individual strengths and fostering a positive work environment. His unique perspective and analytical mindset enable him to swiftly address challenges and devise simple yet effective solutions to complex technical problems. Mahmoud\'s dedication to personal and professional growth is evident as he actively seeks opportunities to enhance his knowledge and embrace new technologies. Moreover, his positive and supportive demeanor creates an enjoyable work atmosphere where everyone feels valued and motivated to excel. I have learned significantly from Mahmoud\'s leadership and problem-solving approach, and I highly recommend him for any leadership position, particularly within the software industry. During our collaboration on the graduation project, Vitalism, of which he was the leader, Mahmoud demonstrated his relentless commitment to producing the project with utmost accuracy and creativity. His diligence and determination in finding innovative solutions to the challenges we encountered made him a truly outstanding leader.',
        ar: 'يسعدني أن أقدّم توصية صادقة بمحمود. خلال أربع سنوات من التعاون الوثيق في كلية الحاسبات والمعلومات بجامعة أسيوط، لاحظتُ اجتهاده الدؤوب في عمله وسعيه المستمر إلى تطوير مهاراته وأساليبه الإبداعية في حل المشكلات. وبصفته قائدًا، تتجلّى صفات محمود الاستثنائية في إدارته الفعّالة لفريقه وإلهامه له، وفي إدراكه لنقاط القوة الفردية وتعزيزه بيئة عمل إيجابية. ويمكّنه منظوره الفريد وعقليته التحليلية من مواجهة التحديات بسرعة وابتكار حلول بسيطة وفعّالة للمشكلات التقنية المعقدة. ويتضح تفانيه في النمو الشخصي والمهني من خلال سعيه الفاعل إلى فرص تعزز معرفته وتبنّيه للتقنيات الجديدة. وعلاوة على ذلك، فإن أسلوبه الإيجابي الداعم يخلق أجواء عمل ممتعة يشعر فيها الجميع بالتقدير والدافعية للتفوق. لقد تعلمتُ الكثير من قيادة محمود ومنهجه في حل المشكلات، وأوصي به بشدة لأي منصب قيادي، ولا سيما في قطاع البرمجيات. وخلال تعاوننا في مشروع التخرج Vitalism الذي كان قائده، أظهر محمود التزامًا لا يلين بإنجاز المشروع بأعلى قدر من الدقة والإبداع. وقد جعله اجتهاده وعزيمته في إيجاد حلول مبتكرة للتحديات التي واجهناها قائدًا متميزًا حقًا.'
      }
    },
    {
      name: 'Moataz Noaman',
      avatar: 'img/_web/avatars/moataz.webp',
      role: { en: 'Freelancer | Native Android Developer | Open Source at iTi', ar: 'مطوّر مستقل | مطوّر Android (Native) | المصدر المفتوح في iTi' },
      text: {
        en: 'I know Mahmoud very well as we are colleagues in the same college, he was a helpful student and a wonderful colleague throughout our college days as he did many courses on his YouTube channel explaining a lot of scientific topics to us, in addition he was an excellent leader in all college projects where he was Manages team tasks, monitors team progress and checks end results.',
        ar: 'أعرف محمود جيدًا فنحن زملاء في الكلية نفسها؛ كان طالبًا متعاونًا وزميلًا رائعًا طوال أيام دراستنا، إذ قدّم كثيرًا من الدورات على قناته في يوتيوب يشرح لنا فيها الكثير من الموضوعات العلمية. كما كان قائدًا ممتازًا في جميع مشاريع الكلية، حيث كان يدير مهام الفريق، ويتابع تقدمه، ويراجع النتائج النهائية.'
      }
    }
  ],

  /* ── Certificates (Certificates/ folder) ────────────────── */
  certificates: [
    { file: 'IMG_4014.JPG', issuer: 'Amazon Web Services', year: '2026', name: { en: 'AWS Academy — Data Engineering', ar: 'AWS Academy — هندسة البيانات' } },
    { file: 'IMG_0340.JPG', issuer: 'Amazon Web Services', year: '2025', name: { en: 'AWS Academy — Machine Learning for NLP', ar: 'AWS Academy — تعلّم الآلة للغة الطبيعية' } },
    { file: 'IMG_4832.JPG', issuer: 'Amazon Web Services', year: '2025', name: { en: 'AWS Academy — ML Foundations', ar: 'AWS Academy — أساسيات تعلّم الآلة' } },
    { file: 'Annotation 2020-07-04 231855.jpg', issuer: 'Coursera / DeepLearning.AI', year: '2020', name: { en: 'Machine Learning Specialization', ar: 'تخصص تعلّم الآلة' } },
    { file: 'IMG_0600.JPG', issuer: 'Huawei', year: '', name: { en: 'HCIP — AI (Huawei Certified ICT Professional)', ar: 'HCIP — الذكاء الاصطناعي (Huawei Certified ICT Professional)' } },
    { file: 'IMG_1602.JPG', issuer: 'Microsoft / Power BI', year: '', name: { en: 'Microsoft Certified: Data Analyst Associate', ar: 'Microsoft Certified: Data Analyst Associate' } },
    { file: 'IMG_2648.jpg', issuer: 'IBM / Coursera', year: '', name: { en: 'Generative AI & Prompt Engineering', ar: 'الذكاء الاصطناعي التوليدي وهندسة التوجيه' } },
    { file: 'IMG_3992.JPG', issuer: 'IBM', year: '', name: { en: 'Generative AI: Boost Your Cybersecurity Career', ar: 'الذكاء الاصطناعي التوليدي: تعزيز مسارك في الأمن السيبراني' } },
    { file: 'AI in Cybersecurity.png', issuer: 'NTI', year: '2025', name: { en: 'AI in Cybersecurity (420 hrs)', ar: 'الذكاء الاصطناعي في الأمن السيبراني (420 ساعة)' } },
    { file: 'IMG_3993.JPG', issuer: 'ITIDA / Egypt Makes Electronics', year: '2023', name: { en: 'Machine Learning Internship (200 hrs)', ar: 'تدريب تعلّم الآلة (200 ساعة)' } },
    { file: 'IMG_3994.JPG', issuer: 'Route Academy', year: '', name: { en: 'Full Stack Development (.NET & Angular)', ar: 'تطوير ويب متكامل (.NET و Angular)' } },
    { file: 'IMG_6131.JPG', issuer: "Children's Cancer Hospital 57357", year: '2021', name: { en: 'Data analysis using R (36 hrs)', ar: 'تحليل البيانات باستخدام R (36 ساعة)' } },
    { file: 'IMG_7887.JPG', issuer: 'Air Defense College (ISEIC)', year: '2023', name: { en: 'Certificate of Excellence — Vitalism', ar: 'شهادة تميّز — Vitalism' } },
    { file: 'IMG_9390.JPG', issuer: 'Assiut University', year: '2023', name: { en: 'First Place — Ideal Student Competition', ar: 'المركز الأول — مسابقة الطالب المثالي' } },
    { file: 'Screenshot 2025-02-13 023245.png', issuer: 'Fortinet', year: '2025', name: { en: 'Fortinet Certified Associate in Cybersecurity', ar: 'Fortinet Certified Associate in Cybersecurity' } },
    { file: 'iti 1.JPG', issuer: 'ITI', year: '2023', name: { en: 'Intro to UI/UX (60 hrs)', ar: 'مقدمة في UI/UX (60 ساعة)' } },
    { file: 'iti 2.JPG', issuer: 'ITI', year: '2022', name: { en: 'Intro to SQL Server & C# (90 hrs)', ar: 'مقدمة في SQL Server و C# (90 ساعة)' } },
    { file: 'iti 3.JPG', issuer: 'ITI', year: '2022', name: { en: 'Intro to MEARN Stack Development (60 hrs)', ar: 'مقدمة في تطوير MEARN Stack (60 ساعة)' } },
    { file: 'iti 4.JPG', issuer: 'ITI', year: '2022', name: { en: '.NET Web Development (120 hrs)', ar: 'تطوير الويب بـ .NET (120 ساعة)' } },
    { file: 'iti 5.JPG', issuer: 'ITI', year: '2022', name: { en: 'Android Mobile Development (30 hrs)', ar: 'تطوير تطبيقات أندرويد (30 ساعة)' } }
  ]
};

window.SITE = SITE;
