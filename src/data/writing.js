export const WRITING_PROMPTS = [
  {
    id: 'w1',
    unit: 'Unit 1',
    topic: 'Adopting Foreign Customs & Etiquette in a Multicultural Society',
    prompt:
      'As cities become more diverse, people increasingly interact with neighbors and colleagues from different cultural backgrounds. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of adopting foreign customs and etiquette in daily life.',
    targetWordsPerPara: '80–120 từ/đoạn (Tổng 160–240 từ)',
    ideas: {
      advantages: [
        'Builds mutual respect and prevents offensive misunderstandings',
        'Helps travelers and employees make small talk smoothly abroad',
        'Enriches society with diverse traditions and perspectives'
      ],
      disadvantages: [
        'Young people may slowly neglect their own traditional customs',
        'Remembering complex etiquette rules across cultures can feel stressful',
        'Superficial imitation without understanding can seem unnatural'
      ]
    },
    model: {
      p1: [
        { role: 'topic', text: 'Learning and adopting foreign customs in a multicultural society offers several meaningful advantages.' },
        { role: 'idea', text: 'First and foremost, cultural literacy helps individuals show respect and avoid accidental misunderstandings during social interactions.' },
        { role: 'example', text: 'For instance, knowing whether to shake hands, bow, or remove shoes before entering a home makes international guests appear polite and thoughtful.' },
        { role: 'idea', text: 'Furthermore, practicing appropriate etiquette makes it easier to make small talk and build strong professional relationships across borders.' }
      ],
      p2: [
        { role: 'topic', text: 'On the other hand, adopting foreign manners without balance can also bring certain disadvantages.' },
        { role: 'idea', text: 'One notable concern is that younger generations may gradually overlook their own local traditions while focusing heavily on imported lifestyles.' },
        { role: 'idea', text: 'In addition, trying to follow unfamiliar social rules in every situation can create unnecessary anxiety.' },
        { role: 'example', text: 'For example, travelers sometimes worry so much about breaking a minor cultural taboo that they feel awkward instead of enjoying genuine conversations.' }
      ]
    }
  },
  {
    id: 'w2',
    unit: 'Unit 2',
    topic: 'Hiring Delivery & Convenience Services vs. Doing Chores Yourself',
    prompt:
      'Nowadays, busy people frequently use delivery apps and professional services instead of cooking, cleaning, or running errands themselves. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of relying on convenience services.',
    targetWordsPerPara: '80–120 từ/đoạn (Tổng 160–240 từ)',
    ideas: {
      advantages: [
        'Saves valuable time and energy for work, study, or family',
        'Delivers reliable quality for specialized tasks (tailoring, repairs, catering)',
        'Supports local service providers and creates flexible jobs'
      ],
      disadvantages: [
        'Costs significantly more money over the long term',
        'Generates extra plastic packaging waste from frequent deliveries',
        'Reduces practical life skills and daily physical movement'
      ]
    },
    model: {
      p1: [
        { role: 'topic', text: 'Using delivery apps and professional services provides clear advantages for busy students and workers.' },
        { role: 'idea', text: 'One major benefit is that hiring reliable service providers saves hours of effort on routine chores and errands.' },
        { role: 'example', text: 'For example, instead of spending an entire Sunday fixing appliances or altering clothes, people can get those tasks done professionally while focusing on exam preparation.' },
        { role: 'idea', text: 'Moreover, convenient online booking allows customers to arrange appointments quickly and support local small businesses.' }
      ],
      p2: [
        { role: 'topic', text: 'However, depending too heavily on convenience services also has notable drawbacks.' },
        { role: 'idea', text: 'The primary disadvantage is the high financial cost, since delivery fees and service charges quickly add up over time.' },
        { role: 'idea', text: 'In addition, frequent food deliveries create substantial plastic packaging waste that harms the environment.' },
        { role: 'example', text: 'For instance, ordering meals every evening rather than cooking at home not only strains a student budget but also produces dozens of disposable containers each month.' }
      ]
    }
  },
  {
    id: 'w3',
    unit: 'Unit 3',
    topic: 'Digital Textbooks & Audiobooks vs. Printed Books',
    prompt:
      'Many university students now prefer using digital textbooks and audiobooks instead of printed editions. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of digital reading formats.',
    targetWordsPerPara: '80–120 từ/đoạn (Tổng 160–240 từ)',
    ideas: {
      advantages: [
        'Portable and lightweight (store dozens of books on one tablet)',
        'Instant keyword search and built-in dictionary for unfamiliar terms',
        'Audiobooks allow multitasking while commuting or exercising'
      ],
      disadvantages: [
        'Digital eye strain and fatigue from prolonged screen exposure',
        'Constant pop-up notifications interrupt deep reading concentration',
        'Battery dependence and weaker memory recall than paper pages'
      ]
    },
    model: {
      p1: [
        { role: 'topic', text: 'Using digital textbooks and audiobooks offers several practical advantages for modern readers and students.' },
        { role: 'idea', text: 'First, electronic formats are highly portable because learners can carry an entire personal library inside one lightweight device.' },
        { role: 'example', text: 'For example, commuters can listen to an informative audiobook on the bus instead of carrying heavy hardcover volumes.' },
        { role: 'idea', text: 'Furthermore, digital textbooks improve study efficiency through instant search tools and built-in dictionaries, making academic vocabulary much more accessible.' }
      ],
      p2: [
        { role: 'topic', text: 'On the other hand, relying mainly on digital reading materials also presents clear disadvantages.' },
        { role: 'idea', text: 'One primary drawback is that staring at bright screens for hours often causes eye strain, headaches, and poor sleep.' },
        { role: 'idea', text: 'In addition, internet-connected devices expose readers to frequent distractions.' },
        { role: 'example', text: 'For instance, incoming social media messages can interrupt reading focus and prevent students from absorbing complex textbook chapters deeply.' }
      ]
    }
  },
  {
    id: 'w4',
    unit: 'Unit 4',
    topic: 'Self-Care & Alternative Medicine vs. Conventional Medical Care',
    prompt:
      'When dealing with minor symptoms, some people prefer herbal remedies and alternative medicine rather than visiting a clinic for conventional treatment. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of using alternative medicine.',
    targetWordsPerPara: '80–120 từ/đoạn (Tổng 160–240 từ)',
    ideas: {
      advantages: [
        'Gentle natural ingredients with fewer harsh chemical side effects',
        'Focuses on preventive care, relaxation, and holistic lifestyle habits',
        'Often affordable and culturally familiar for minor colds or stress'
      ],
      disadvantages: [
        'Lacks rigorous scientific testing for serious infections or conditions',
        'Delaying professional diagnosis can worsen symptoms dangerously',
        'Unclear dosage or unregulated herbal products may cause allergies'
      ]
    },
    model: {
      p1: [
        { role: 'topic', text: 'Using traditional and alternative medicine can offer several benefits for managing everyday health and mild symptoms.' },
        { role: 'idea', text: 'One significant advantage is that natural remedies and practices such as acupuncture often focus on preventive care and stress reduction with fewer side effects.' },
        { role: 'example', text: 'For instance, drinking warm ginger tea and resting can soothe a mild sore throat without causing the drowsiness linked to some cold medications.' },
        { role: 'idea', text: 'Additionally, herbal treatments are frequently affordable and easily accessible for families seeking gentle wellness habits.' }
      ],
      p2: [
        { role: 'topic', text: 'Nevertheless, relying solely on alternative treatments carries serious disadvantages, particularly for severe medical conditions.' },
        { role: 'idea', text: 'A major drawback is that many unverified remedies lack scientific evidence and cannot cure dangerous infections.' },
        { role: 'example', text: 'For example, if a patient with a high fever skips a medical checkup and avoids prescribed antibiotics, the illness may worsen rapidly.' },
        { role: 'idea', text: 'Consequently, delaying conventional diagnosis or taking unregulated herbal dosages can put a person’s recovery at unnecessary risk.' }
      ]
    }
  },
  {
    id: 'w5',
    unit: 'Unit 5',
    topic: 'Relying on Social Media During Disasters and Emergencies',
    prompt:
      'During natural disasters and power outages, many citizens turn to social media platforms for emergency updates instead of official radio broadcasts. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of relying on social media during emergencies.',
    targetWordsPerPara: '80–120 từ/đoạn (Tổng 160–240 từ)',
    ideas: {
      advantages: [
        'Instant real-time warnings and local street-level updates (floods, landslides)',
        'Helps separated family members confirm they are safe quickly',
        'Allows communities to coordinate emergency supplies and shelter'
      ],
      disadvantages: [
        'Rumors and false evacuation news can cause dangerous panic',
        'Smartphones become useless during prolonged power outages or lost signal',
        'Information overload makes it harder to notice official safety orders'
      ]
    },
    model: {
      p1: [
        { role: 'topic', text: 'Social media platforms offer important advantages when communities respond to natural disasters and sudden emergencies.' },
        { role: 'idea', text: 'First and foremost, online networks spread real-time warnings and hyper-local updates much faster than traditional newspapers.' },
        { role: 'example', text: 'For instance, drivers can warn each other within minutes about flooded roads or fallen trees, helping others stay safe and avoid traffic hazards.' },
        { role: 'idea', text: 'Furthermore, social platforms allow residents to check on relatives immediately and organize donations of bottled water and emergency supplies.' }
      ],
      p2: [
        { role: 'topic', text: 'On the other hand, depending exclusively on social media during a catastrophe has serious drawbacks.' },
        { role: 'idea', text: 'One major risk is the rapid spread of unverified rumors, which can trigger unnecessary panic or mislead residents about evacuation routes.' },
        { role: 'idea', text: 'In addition, mobile networks and smartphone batteries are vulnerable during severe storms.' },
        { role: 'example', text: 'For example, during a widespread power outage, families without a battery-powered emergency radio may lose internet access completely and miss crucial official instructions.' }
      ]
    }
  },
  {
    id: 'w6',
    unit: 'Unit 6',
    topic: 'Working Part-Time or Doing an Internship While Studying at University',
    prompt:
      'Many university students choose to take part-time jobs or internships while completing their degrees. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of working while studying.',
    targetWordsPerPara: '80–120 từ/đoạn (Tổng 160–240 từ)',
    ideas: {
      advantages: [
        'Builds practical work experience and professional qualifications before graduation',
        'Provides extra income to cover living expenses and tuition',
        'Improves time-management, teamwork, and interview confidence'
      ],
      disadvantages: [
        'Less time for studying, leading to lower grades or exam stress',
        'Exhaustion and insufficient sleep hurt physical and mental health',
        'Students may miss campus clubs, networking, or rest time'
      ]
    },
    model: {
      p1: [
        { role: 'topic', text: 'Working part-time or completing an internship during university brings valuable advantages for a student’s future career.' },
        { role: 'idea', text: 'A primary benefit is gaining hands-on workplace experience and practical skills that employers actively look for during job interviews.' },
        { role: 'example', text: 'For instance, an undergraduate who finishes a summer internship often feels far more confident and competitive than candidates with only classroom theory.' },
        { role: 'idea', text: 'In addition, earning a modest income helps students spend less of their parents’ money and learn financial responsibility.' }
      ],
      p2: [
        { role: 'topic', text: 'However, balancing employment with academic coursework also creates notable disadvantages.' },
        { role: 'idea', text: 'One serious drawback is that long working shifts leave students with limited hours for exam preparation and assignments.' },
        { role: 'example', text: 'For example, learners who work late evenings often get less sleep, feel exhausted in morning lectures, and risk falling behind in difficult courses.' },
        { role: 'idea', text: 'Consequently, poor time management between work and study can negatively affect academic grades and increase stress.' }
      ]
    }
  },
  {
    id: 'w7',
    unit: 'Unit 7',
    topic: 'Commercializing Traditional Holidays and Festivals',
    prompt:
      'In recent years, traditional holidays have become increasingly commercialized with heavy advertising, expensive gifts, and tourist events. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of commercializing traditional holidays.',
    targetWordsPerPara: '80–120 từ/đoạn (Tổng 160–240 từ)',
    ideas: {
      advantages: [
        'Boosts local economy, tourism, and small artisan businesses',
        'Funds elaborate parades, decorations, and public fireworks displays',
        'Keeps traditional festivals visible and attractive to younger generations'
      ],
      disadvantages: [
        'Shifts focus away from family reunions, gratitude, and cultural meaning',
        'Creates financial pressure on families to buy costly gifts and decorations',
        'Turns authentic ceremonies into crowded tourist performances'
      ]
    },
    model: {
      p1: [
        { role: 'topic', text: 'The commercialization of traditional holidays offers certain economic and cultural advantages for modern communities.' },
        { role: 'idea', text: 'One clear benefit is that increased holiday spending stimulates local businesses, hotels, and traditional craft makers.' },
        { role: 'example', text: 'For instance, city festivals that attract domestic and international tourists often generate enough revenue to fund vibrant parades, decorations, and public fireworks.' },
        { role: 'idea', text: 'Furthermore, creative marketing keeps ancient celebrations visible and exciting for young people who might otherwise ignore them.' }
      ],
      p2: [
        { role: 'topic', text: 'On the other hand, turning cultural traditions into commercial events also brings significant disadvantages.' },
        { role: 'idea', text: 'The biggest drawback is that aggressive advertising shifts attention away from meaningful values such as honoring ancestors and enjoying family reunions.' },
        { role: 'idea', text: 'In addition, social pressure to purchase expensive gifts and elaborate outfits can place heavy financial stress on lower-income households.' },
        { role: 'example', text: 'For example, many people spend weeks worrying about shopping bills instead of relaxing and exchanging warm greetings with loved ones.' }
      ]
    }
  },
  {
    id: 'w8',
    unit: 'Unit 8',
    topic: 'Using Artificial Intelligence (AI) & Smart Gadgets in Education',
    prompt:
      'Artificial intelligence tools and cutting-edge learning apps are widely used by students to practice languages and prepare for exams. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of using AI innovations in education.',
    targetWordsPerPara: '80–120 từ/đoạn (Tổng 160–240 từ)',
    ideas: {
      advantages: [
        'Provides instant 24/7 feedback on grammar errors and essay structure',
        'Personalizes practice exercises to each student’s weak areas',
        'Makes high-quality study support accessible at zero or low cost'
      ],
      disadvantages: [
        'Risk of over-reliance, weakening independent critical thinking and writing skills',
        'AI responses may occasionally contain inaccurate facts or unnatural phrasing',
        'Encourages academic dishonesty if students copy answers without learning'
      ]
    },
    model: {
      p1: [
        { role: 'topic', text: 'Integrating artificial intelligence and smart learning tools into education provides remarkable advantages for students.' },
        { role: 'idea', text: 'First and foremost, AI study assistants offer instant, personalized feedback at any hour, helping learners correct grammar mistakes and expand vocabulary efficiently.' },
        { role: 'example', text: 'For example, a student preparing for a final exam can practice writing paragraphs at midnight and immediately receive clear suggestions for better linking words.' },
        { role: 'idea', text: 'Moreover, free digital tools make quality language coaching accessible to learners who cannot afford private tutors.' }
      ],
      p2: [
        { role: 'topic', text: 'However, relying too heavily on AI innovations in schoolwork also poses serious disadvantages.' },
        { role: 'idea', text: 'One major concern is that students who depend on automated tools for every assignment may weaken their independent thinking and problem-solving abilities.' },
        { role: 'idea', text: 'In addition, AI-generated explanations are not always completely accurate and can encourage academic dishonesty.' },
        { role: 'example', text: 'For instance, learners who copy full essays instead of drafting ideas themselves often struggle during supervised, paper-based final exams.' }
      ]
    }
  },
  {
    id: 'w9',
    unit: 'Unit 9',
    topic: 'Lowering the Voting Age to 16 in Local and National Elections',
    prompt:
      'Lowering the voting age from 18 to 16 is a controversial issue in many countries. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of allowing 16-year-olds to vote.',
    targetWordsPerPara: '80–120 từ/đoạn (Tổng 160–240 từ)',
    ideas: {
      advantages: [
        'Encourages early civic engagement and political literacy among youth',
        'Gives young citizens a voice on issues affecting them (education, environment)',
        'Forms lifelong voting habits while teenagers are still in school'
      ],
      disadvantages: [
        'Many 16-year-olds may lack sufficient life experience or political information',
        'Teenagers could easily be influenced by parents, peers, or biased social media',
        'Low voter turnout might occur if young voters feel uninterested in politics'
      ]
    },
    model: {
      p1: [
        { role: 'topic', text: 'Lowering the voting age to 16 offers several compelling advantages for strengthening democratic participation.' },
        { role: 'idea', text: 'One key benefit is that early voting encourages teenagers to take an active interest in civic issues and develop lifelong voting habits.' },
        { role: 'example', text: 'For instance, when high schools combine civic education with real local elections, young voters learn how to evaluate candidates and support logical arguments.' },
        { role: 'idea', text: 'Furthermore, allowing 16-year-olds to vote ensures that government leaders pay closer attention to issues affecting youth, such as school funding and climate policy.' }
      ],
      p2: [
        { role: 'topic', text: 'On the other hand, granting voting rights at age 16 also raises notable disadvantages.' },
        { role: 'idea', text: 'A primary argument against this proposal is that many teenagers still lack enough real-world experience and reliable information to make informed political decisions.' },
        { role: 'idea', text: 'In addition, younger voters may be more easily swayed by emotional social media campaigns or simply mirror their parents’ opinions.' },
        { role: 'example', text: 'For example, without mature judgment on complex economic debates, a young voter might support unrealistic promises rather than sustainable long-term policies.' }
      ]
    }
  },
  {
    id: 'w10',
    unit: 'Unit 10',
    topic: 'Developing Ecotourism in Scenic Natural Areas',
    prompt:
      'Tourism in scenic natural wonders such as national parks, canyons, and coastal islands is expanding rapidly. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of tourism in natural environments.',
    targetWordsPerPara: '80–120 từ/đoạn (Tổng 160–240 từ)',
    ideas: {
      advantages: [
        'Creates steady income and jobs for local guides and residents',
        'Generates funding and public awareness for protecting biodiversity',
        'Improves safety trails, warning signs, and local infrastructure'
      ],
      disadvantages: [
        'Litter, noise, and overcrowding disturb fragile wildlife habitats',
        'Off-trail hiking on steep terrain causes soil erosion and safety risks',
        'Resort construction can spoil unspoiled landscapes'
      ]
    },
    model: {
      p1: [
        { role: 'topic', text: 'Developing responsible tourism in natural areas brings substantial advantages for both local communities and conservation efforts.' },
        { role: 'idea', text: 'First, ecotourism provides steady jobs for local residents as tour guides, lodge staff, and park rangers, reducing harmful practices like illegal logging.' },
        { role: 'example', text: 'For instance, entrance fees collected at scenic waterfalls and canyons often fund trail maintenance and wildlife protection programs.' },
        { role: 'idea', text: 'Additionally, exploring unspoiled landscapes firsthand inspires travelers to appreciate biodiversity and support environmental protection.' }
      ],
      p2: [
        { role: 'topic', text: 'Nevertheless, poorly managed tourism in natural wonders can cause serious disadvantages.' },
        { role: 'idea', text: 'One major drawback is that excessive crowds, noise, and plastic litter frequently damage delicate ecosystems and drive wildlife away from their habitats.' },
        { role: 'idea', text: 'Moreover, visitors who ignore safety warnings or leave marked trails risk harming fragile plants and facing outdoor dangers.' },
        { role: 'example', text: 'For example, heavy foot traffic on steep mountain terrain accelerates soil erosion and forces authorities to restrict access to protect the scenery.' }
      ]
    }
  }
];

export const PHRASE_BANK = {
  advantages: [
    { label: 'Topic (Mở đoạn 1)', text: 'There are several compelling advantages to [topic].' },
    { label: 'Ý 1 (Lợi ích chính)', text: 'First and foremost, one major benefit is that ' },
    { label: 'Ý 2 (Bổ sung)', text: 'Furthermore, another significant advantage is that ' },
    { label: 'Ví dụ', text: 'For instance, ' },
    { label: 'Kết quả', text: 'As a result, this helps individuals ' }
  ],
  disadvantages: [
    { label: 'Topic (Mở đoạn 2)', text: 'On the other hand, [topic] also presents several notable disadvantages.' },
    { label: 'Ý 1 (Hạn chế chính)', text: 'One primary drawback is that ' },
    { label: 'Ý 2 (Bổ sung)', text: 'In addition, another serious concern is that ' },
    { label: 'Ví dụ', text: 'For example, ' },
    { label: 'Hệ quả', text: 'Consequently, this can lead to ' },
    { label: 'Overall (final sentence)', text: 'Overall, although there are some drawbacks, the benefits of this option are still significant.' }
  ]
};
