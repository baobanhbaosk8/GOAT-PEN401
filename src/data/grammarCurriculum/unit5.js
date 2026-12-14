export const UNIT_5_TOPICS = [
  {
    id: 'u5-t1',
    unitId: 5,
    order: 1,
    title: 'Indirect Speech: Imperatives',
    viSubtitle: 'Câu tường thuật mệnh lệnh & cảnh báo (told / warned + O + to V)',
    explanation:
      'Trong Unit 5 (Coping with Disasters and Emergencies), câu mệnh lệnh hoặc lời khuyên/cảnh báo trực tiếp (ví dụ: "Evacuate immediately!", "Don\'t drive through floodwater!") khi chuyển sang lời nói gián tiếp (Indirect Speech) sẽ dùng cấu trúc: Động từ tường thuật (told, asked, warned, advised, reminded, ordered) + TÂN NGỮ NGƯỜI + (not) to + V(bare). Điểm hay bị sai: dùng "said" thay vì "told" hoặc đặt "to not" thay vì "not to".',
    formulas: {
      affirmative: 'S + told / asked / warned / advised + someone + to + V(bare)',
      negative: 'S + told / warned / advised + someone + NOT to + V(bare)',
      question: 'Did + S + tell / warn + someone + (not) to + V(bare)?'
    },
    examples: [
      {
        en: 'Direct: "Pack a flashlight and extra batteries." -> She told us to pack a flashlight and extra batteries.',
        vi: 'Cô ấy bảo chúng tôi hãy gói theo đèn pin và pin dự phòng.',
        note: 'Đổi mệnh lệnh khẳng định thành "told us to pack".'
      },
      {
        en: 'Direct: "Don\'t use candles during a gas leak!" -> Firefighters warned residents not to use candles during a gas leak.',
        vi: 'Lính cứu hỏa cảnh báo người dân không được dùng nến khi có rò rỉ khí gas.',
        note: 'Phủ định đặt "not" TRƯỚC "to": "warned residents not to use".'
      },
      {
        en: 'Emergency officials ordered everyone to evacuate the coastal zone before noon.',
        vi: 'Giới chức khẩn cấp ra lệnh cho mọi người sơ tán khỏi vùng ven biển trước trưa.',
        note: 'Động từ mạnh như "ordered" + someone + to V.'
      },
      {
        en: 'The Red Cross advised families to store non-perishable food and bottled water.',
        vi: 'Hội Chữ thập đỏ khuyên các gia đình dự trữ thực phẩm khô và nước đóng chai.',
        note: '"advised + O + to V".'
      },
      {
        en: 'Please ask the volunteers to bring sterile gauze and antiseptic solution to my tent.',
        vi: 'Vui lòng bảo các tình nguyện viên mang gạc vô trùng và dung dịch sát trùng tới lều của tôi.',
        note: 'Nhớ đổi đại từ sở hữu phù hợp ngữ cảnh ("my" -> "her/his" nếu người khác kể lại).'
      }
    ],
    commonMistakes: [
      {
        wrong: 'The police officer said us to stay away from the collapsed bridge.',
        correct: 'The police officer told us to stay away from the collapsed bridge.',
        explanationVi: 'KHÔNG dùng "said + someone + to V"; bắt buộc dùng "told / warned / asked + someone + to V".'
      },
      {
        wrong: 'They warned hikers to not drink untreated river water.',
        correct: 'They warned hikers not to drink untreated river water.',
        explanationVi: 'Vị trí chuẩn của phủ định là "not to + V", KHÔNG phải "to not + V".'
      },
      {
        wrong: 'She told me don\'t open the window during the typhoon.',
        correct: 'She told me not to open the window during the typhoon.',
        explanationVi: 'Trong câu tường thuật gián tiếp, bỏ "don\'t" và chuyển thành "not to + V".'
      }
    ],
    comparison: {
      title: 'Chuyển đổi Mệnh lệnh Trực tiếp -> Gián tiếp',
      headers: ['Câu trực tiếp', 'Câu gián tiếp chuẩn', 'Lưu ý'],
      rows: [
        ['"Take shelter indoors."', 'He told us to take shelter indoors.', 'Thay dấu ngoặc kép bằng "told + O + to V"'],
        ['"Don\'t touch fallen power lines."', 'He warned us not to touch fallen power lines.', 'Thay "Don\'t" bằng "not to"'],
        ['"Please bring me a blanket."', 'She asked me to bring her a blanket.', 'Đổi đại từ "me" -> "her/him"']
      ]
    },
    summary: [
      'Công thức vàng: "told / warned / advised / asked + O + (not) to + V(bare)".',
      'Không bao giờ dùng "said + O + to V" và không dùng "don\'t" trong mệnh lệnh gián tiếp.',
      'Đặt "not" đứng TRƯỚC "to" ("not to go").'
    ],
    exercises: [
      {
        id: 'u5-t1-q1',
        type: 'mcq',
        question: 'During the earthquake drill, the instructor told students ______ under sturdy desks.',
        options: ['take shelter', 'to take shelter', 'taking shelter', 'took shelter'],
        correctIndex: 1,
        explanationVi: 'Câu mệnh lệnh gián tiếp: "told + someone + to + V(bare)" -> "to take shelter".',
        optionExplanations: [
          'Sai: thiếu "to" sau "told students".',
          'Đúng: chuẩn mẫu "told + O + to V".',
          'Sai: không dùng V-ing.',
          'Sai: không chia quá khứ sau "told students".'
        ]
      },
      {
        id: 'u5-t1-q2',
        type: 'mcq',
        question: 'The weather announcer warned coastal residents ______ near the ocean during the tsunami alert.',
        options: ["don't go", 'to not go', 'not to go', 'not going'],
        correctIndex: 2,
        explanationVi: 'Mệnh lệnh gián tiếp phủ định: "warned + O + not to + V" -> "not to go".',
        optionExplanations: [
          'Sai: không giữ "don\'t" trong câu gián tiếp.',
          'Sai: vị trí "not" phải đứng trước "to".',
          'Đúng: "not to go" hoàn toàn chuẩn.',
          'Sai: không dùng V-ing.'
        ]
      },
      {
        id: 'u5-t1-q3',
        type: 'mcq',
        question: 'The rescue captain ______ his team to check every house for trapped residents.',
        options: ['said', 'ordered', 'spoke', 'explained'],
        correctIndex: 1,
        explanationVi: 'Chỉ có "ordered" đi với cấu trúc "+ O + to V" (ra lệnh cho ai làm gì).',
        optionExplanations: [
          'Sai: "said" không có tân ngữ người + "to V".',
          'Đúng: "ordered + his team + to check".',
          'Sai: "spoke" không nhận tân ngữ + "to V".',
          'Sai: "explained" không dùng để ra lệnh kiểu "+ O + to V".'
        ]
      },
      {
        id: 'u5-t1-q4',
        type: 'fill',
        question: 'Report this imperative: "Turn on the emergency radio!" -> She asked me ______ the emergency radio.',
        correctAnswer: 'to turn on',
        acceptableAnswers: ['to turn on'],
        explanationVi: '"asked + me + to turn on".',
        commonTrapVi: 'Đừng quên "to".'
      },
      {
        id: 'u5-t1-q5',
        type: 'fill',
        question: 'Report this negative warning: "Don\'t light matches near the generator!" -> He warned us ______ matches near the generator.',
        correctAnswer: 'not to light',
        acceptableAnswers: ['not to light'],
        explanationVi: '"Don\'t light" đổi thành "not to light".',
        commonTrapVi: 'Không viết "to not light" hay "don\'t light".'
      },
      {
        id: 'u5-t1-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "The paramedic (A) said us (B) to wear surgical gloves (C) before cleaning (D) the wound."',
        options: ['(A) said us', '(B) to wear surgical gloves', '(C) before cleaning', '(D) the wound'],
        correctIndex: 0,
        explanationVi: 'Không dùng "said us to V" -> sửa thành "told us".',
        optionExplanations: [
          'Đúng (đây là phần sai): "said" không nhận tân ngữ người trực tiếp; sửa thành "told us".',
          'Sai (phần này đúng): "to wear" chuẩn sau "told us".',
          'Sai (phần này đúng): "before + V-ing" đúng.',
          'Sai (phần này đúng): danh từ đúng.'
        ]
      },
      {
        id: 'u5-t1-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "Local authorities (A) advised tourists (B) don\'t hike (C) up the volcano (D) until further notice."',
        options: ['(A) advised tourists', "(B) don't hike", '(C) up the volcano', '(D) until further notice'],
        correctIndex: 1,
        explanationVi: 'Đổi "don\'t hike" thành "not to hike" trong câu gián tiếp.',
        optionExplanations: [
          'Sai (phần này đúng): "advised tourists" đúng.',
          'Đúng (đây là phần sai): không giữ "don\'t"; sửa thành "not to hike".',
          'Sai (phần này đúng): cụm giới từ đúng.',
          'Sai (phần này đúng): cụm thời gian đúng.'
        ]
      },
      {
        id: 'u5-t1-q8',
        type: 'transform',
        question: 'Change to indirect speech: "Pack up your essential documents now," Dad told me. -> Dad told me ______ essential documents right away.',
        correctAnswer: 'to pack up my',
        acceptableAnswers: ['to pack up my'],
        explanationVi: 'Đổi mệnh lệnh thành "to pack up" và đổi "your" thành "my" (vì Dad nói với "me").',
        commonTrapVi: 'Nhớ đổi đại từ sở hữu "your" -> "my".'
      },
      {
        id: 'u5-t1-q9',
        type: 'transform',
        question: 'Change to indirect speech: "Don\'t panic if the power goes out," the guide told the campers. -> The guide told the campers ______ if the power went out.',
        correctAnswer: 'not to panic',
        acceptableAnswers: ['not to panic'],
        explanationVi: 'Đổi "Don\'t panic" thành "not to panic".',
        commonTrapVi: 'Đặt "not" trước "to".'
      },
      {
        id: 'u5-t1-q10',
        type: 'completion',
        question: 'Complete the news report: "Because of the landslide risk, police officers ______."',
        options: [
          'warned drivers not to take the mountain highway',
          'warned drivers don\'t take the mountain highway',
          'said drivers not to take the mountain highway',
          'warned drivers to not took the mountain highway'
        ],
        correctIndex: 0,
        explanationVi: '"warned drivers not to take..." đúng hoàn toàn quy tắc mệnh lệnh gián tiếp.',
        optionExplanations: [
          'Đúng: chuẩn "warn + O + not to + V(bare)".',
          'Sai: giữ nguyên "don\'t" của lời nói trực tiếp.',
          'Sai: không dùng "said + O + to V".',
          'Sai: sai vị trí "to not" và chia quá khứ "took".'
        ]
      }
    ]
  },
  {
    id: 'u5-t2',
    unitId: 5,
    order: 2,
    title: 'Indirect Speech: Say and Tell – Tense Changes',
    viSubtitle: 'Câu trần thuật gián tiếp: Say vs. Tell & Quy tắc lùi thì',
    explanation:
      'Khi tường thuật lại lời nói trần thuật của ai đó trong quá khứ ("He said...", "She told me..."), ta cần chú ý 3 điểm: (1) Phân biệt "say" và "tell": "tell" BẮT BUỘC có tân ngữ người ngay sau ("told us/me/the reporter that..."), còn "say" KHÔNG có tân ngữ người trực tiếp ("said that..." hoặc "said to me that..."); (2) Lùi thì (Backshifting) 1 bậc: Hiện tại đơn -> Quá khứ đơn; Hiện tại tiếp diễn -> Quá khứ tiếp diễn; Hiện tại hoàn thành / Quá khứ đơn -> Quá khứ hoàn thành; will -> would; can -> could; must -> had to; (3) Đổi đại từ và từ chỉ thời gian/nơi chốn (today -> that day, tomorrow -> the next day, here -> there).',
    formulas: {
      affirmative: 'S + said (that) + S + V(lùi 1 thì)  |  S + told + someone + (that) + S + V(lùi 1 thì)',
      negative: 'S + said / told + O + (that) + S + auxiliary(lùi thì) + not + V',
      question: 'Did + S + say / tell + O + (that) + S + V(lùi thì)?'
    },
    examples: [
      {
        en: 'Direct: "The drought is getting worse." -> The farmer said (that) the drought was getting worse.',
        vi: 'Người nông dân nói rằng đợt hạn hán đang trở nên tệ hơn.',
        note: '"is getting" (HTTD) lùi thành "was getting" (QKTD); dùng "said" vì không có tân ngữ người.'
      },
      {
        en: 'Direct: "We have stocked up on bottled water." -> They told me (that) they had stocked up on bottled water.',
        vi: 'Họ nói với tôi rằng họ đã tích trữ sẵn nước đóng chai.',
        note: 'Có tân ngữ "me" -> dùng "told me"; "have stocked" (HTHT) lùi thành "had stocked" (QKHT).'
      },
      {
        en: 'Direct: "A strong typhoon will reach the coast tomorrow." -> The news anchor said the typhoon would reach the coast the next day.',
        vi: 'Phát thanh viên nói cơn bão mạnh sẽ đổ bộ bờ biển vào ngày hôm sau.',
        note: '"will" lùi thành "would", "tomorrow" đổi thành "the next day / the following day".'
      },
      {
        en: 'Direct: "I can\'t find my first-aid kit." -> Minh told his sister that he couldn\'t find his first-aid kit.',
        vi: 'Minh nói với em gái rằng cậu ấy không thể tìm thấy bộ sơ cứu của mình.',
        note: '"can\'t" -> "couldn\'t"; "I / my" -> "he / his".'
      },
      {
        en: 'Direct: "The bridge collapsed at midnight." -> Witnesses said that the bridge had collapsed at midnight.',
        vi: 'Nhân chứng kể rằng cây cầu đã sập vào nửa đêm.',
        note: 'Quá khứ đơn ("collapsed") lùi thành Quá khứ hoàn thành ("had collapsed").'
      }
    ],
    commonMistakes: [
      {
        wrong: 'The mayor said residents that the shelters were open.',
        correct: 'The mayor told residents that the shelters were open.',
        explanationVi: 'Có tân ngữ "residents" ngay sau động từ tường thuật -> PHẢI dùng "told", không dùng "said".'
      },
      {
        wrong: 'She told that the power outage lasted four hours.',
        correct: 'She said that the power outage had lasted four hours. (hoặc: She told me that...)',
        explanationVi: '"told" không được đứng một mình thiếu tân ngữ người ("told that" là SAI); hoặc thêm "me/us", hoặc đổi sang "said".'
      },
      {
        wrong: 'The reporter said that the flood will end tomorrow.',
        correct: 'The reporter said that the flood would end the next day.',
        explanationVi: 'Vì động từ tường thuật "said" ở quá khứ, phải lùi "will" thành "would" và đổi "tomorrow".'
      }
    ],
    comparison: {
      title: 'Bảng lùi thì chuẩn trong Indirect Speech (khi động từ chính ở quá khứ)',
      headers: ['Thì câu trực tiếp', 'Lùi thành thì gián tiếp', 'Ví dụ'],
      rows: [
        ['Simple Present (is / works)', 'Simple Past (was / worked)', '"I need water." -> He said he needed water.'],
        ['Present Continuous (is raining)', 'Past Continuous (was raining)', '"It is flooding." -> She said it was flooding.'],
        ['Present Perfect / Simple Past', 'Past Perfect (had + V3/ed)', '"The fire broke out." -> He said it had broken out.'],
        ['will / can / must', 'would / could / had to', '"We must leave." -> They said they had to leave.']
      ]
    },
    summary: [
      '"tell + someone + (that)..." vs. "say + (that)..." (hoặc "say to someone").',
      'Khi động từ tường thuật ở quá khứ (said / told), lùi các thì về quá khứ 1 bậc.',
      'Đổi đại từ (I -> he/she) và trạng từ thời gian (tomorrow -> the next day, now -> then).'
    ],
    exercises: [
      {
        id: 'u5-t2-q1',
        type: 'mcq',
        question: 'The rescue worker ______ the reporters that everyone in the building had escaped safely.',
        options: ['said', 'told', 'spoke', 'talked'],
        correctIndex: 1,
        explanationVi: 'Có tân ngữ người "the reporters" ngay sau động từ -> dùng "told".',
        optionExplanations: [
          'Sai: không nói "said the reporters that...".',
          'Đúng: "told + O + that..." chuẩn ngữ pháp.',
          'Sai: "spoke" không đi với cấu trúc "+ O + that...".',
          'Sai: "talked" không đi với cấu trúc "+ O + that...".'
        ]
      },
      {
        id: 'u5-t2-q2',
        type: 'mcq',
        question: 'The weather service announced that heavy rain ______ cause landslides in the northern hills.',
        options: ['will', 'would', 'can', 'is going to'],
        correctIndex: 1,
        explanationVi: 'Động từ chính "announced" ở quá khứ -> lùi "will" thành "would".',
        optionExplanations: [
          'Sai: chưa lùi thì từ "will".',
          'Đúng: "would" lùi thì chuẩn sau "announced".',
          'Sai: chưa lùi thì từ "can".',
          'Sai: chưa lùi "is" thành "was".'
        ]
      },
      {
        id: 'u5-t2-q3',
        type: 'mcq',
        question: 'Direct: "I am packing our emergency kit now." -> Mai said that she ______ their emergency kit then.',
        options: ['is packing', 'was packing', 'packs', 'had packed'],
        correctIndex: 1,
        explanationVi: 'Hiện tại tiếp diễn ("am packing") lùi thành Quá khứ tiếp diễn ("was packing").',
        optionExplanations: [
          'Sai: giữ nguyên thì hiện tại.',
          'Đúng: "was packing" lùi chuẩn từ "am packing".',
          'Sai: sai thì.',
          'Sai: Quá khứ hoàn thành là lùi từ Quá khứ đơn/HTHT, không phải Hiện tại tiếp diễn.'
        ]
      },
      {
        id: 'u5-t2-q4',
        type: 'fill',
        question: 'Fill in "said" or "told": "He ______ that the generator was finally working again."',
        correctAnswer: 'said',
        acceptableAnswers: ['said'],
        explanationVi: 'Không có tân ngữ người ngay sau động từ -> dùng "said".',
        commonTrapVi: 'Không điền "told" khi thiếu tân ngữ người.'
      },
      {
        id: 'u5-t2-q5',
        type: 'fill',
        question: 'Backshift the verb: Direct: "We must evacuate immediately." -> Officials told us that we ______ (must) evacuate immediately.',
        correctAnswer: 'had to',
        acceptableAnswers: ['had to'],
        explanationVi: '"must" (nghĩa bắt buộc) trong câu tường thuật quá khứ lùi thành "had to".',
        commonTrapVi: 'Thường lùi "must" -> "had to" khi nói về nghĩa vụ.'
      },
      {
        id: 'u5-t2-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "Yesterday (A) the radio host (B) told (C) that the tsunami warning (D) had been canceled."',
        options: ['(A) the radio host', '(B) told', '(C) that the tsunami warning', '(D) had been canceled'],
        correctIndex: 1,
        explanationVi: '"told" thiếu tân ngữ người -> sửa thành "said" (hoặc "told listeners").',
        optionExplanations: [
          'Sai (phần này đúng): chủ ngữ đúng.',
          'Đúng (đây là phần sai): không dùng "told that..." thiếu tân ngữ.',
          'Sai (phần này đúng): mệnh đề "that..." đúng.',
          'Sai (phần này đúng): bị động Quá khứ hoàn thành chuẩn.'
        ]
      },
      {
        id: 'u5-t2-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "An eyewitness (A) said the police (B) that the explosion (C) had occurred near (D) the harbor."',
        options: ['(A) said the police', '(B) that the explosion', '(C) had occurred near', '(D) the harbor'],
        correctIndex: 0,
        explanationVi: 'Có tân ngữ "the police" -> sửa "said the police" thành "told the police" (hoặc "said to the police").',
        optionExplanations: [
          'Đúng (đây là phần sai): "said" không đi trực tiếp với tân ngữ người "the police".',
          'Sai (phần này đúng): "that + S" đúng.',
          'Sai (phần này đúng): thì Quá khứ hoàn thành chuẩn.',
          'Sai (phần này đúng): cụm danh từ đúng.'
        ]
      },
      {
        id: 'u5-t2-q8',
        type: 'transform',
        question: 'Change to indirect speech: "I lost my flashlight in the dark," Nam told me. -> Nam told me that he ______ his flashlight in the dark.',
        correctAnswer: 'had lost',
        acceptableAnswers: ['had lost', 'lost'],
        explanationVi: 'Quá khứ đơn "lost" lùi 1 bậc thành Quá khứ hoàn thành "had lost" (hoặc giữ "lost" trong văn nói, chuẩn ngữ pháp là "had lost").',
        commonTrapVi: 'Ưu tiên dùng "had lost" khi lùi từ Quá khứ đơn.'
      },
      {
        id: 'u5-t2-q9',
        type: 'transform',
        question: 'Change to indirect speech: "The highway isn\'t safe right now," she said. -> She said that the highway ______ safe then.',
        correctAnswer: "wasn't",
        acceptableAnswers: ["wasn't", 'was not'],
        explanationVi: 'Hiện tại đơn phủ định "isn\'t" lùi thành "wasn\'t".',
        commonTrapVi: 'Không giữ "isn\'t".'
      },
      {
        id: 'u5-t2-q10',
        type: 'completion',
        question: 'Complete the indirect report accurately: "Before the storm hit, the announcer told viewers ______."',
        options: [
          'that emergency crews could reach every district',
          'that emergency crews can reach every district tomorrow',
          'us that emergency crews will reach every district',
          'what emergency crews had reached every district'
        ],
        correctIndex: 0,
        explanationVi: '"told viewers that emergency crews could..." dùng đúng "told + O" và lùi "can" -> "could".',
        optionExplanations: [
          'Đúng: đủ tân ngữ "viewers" và lùi thì "could" chuẩn.',
          'Sai: chưa lùi "can" và "tomorrow".',
          'Sai: lặp 2 tân ngữ "viewers us" và chưa lùi "will".',
          'Sai: dùng sai "what".'
        ]
      }
    ]
  },
  {
    id: 'u5-t3',
    unitId: 5,
    order: 3,
    title: 'Direct Speech: Punctuation Rules',
    viSubtitle: 'Quy tắc dấu câu trong Lời nói trực tiếp (Quotation Marks)',
    explanation:
      'Trong Grammar Expander của Unit 5 (chuẩn tiếng Anh Mỹ – American English trong Connectivity 3), khi trích dẫn nguyên văn lời nói trực tiếp (Direct Speech) trong dấu ngoặc kép ("..."), bạn cần tuân thủ chính xác 4 quy tắc dấu câu: (1) Đặt dấu phẩy (,) tách giữa phần dẫn ("He said,") và phần trích dẫn ("..."); (2) Chữ cái đầu tiên bên trong dấu ngoặc kép LUÔN VIẾT HOA; (3) Trong tiếng Anh Mỹ, dấu chấm (.), dấu phẩy (,), dấu hỏi (?) và dấu chấm than (!) của câu trích dẫn LUÔN nằm BÊN TRONG dấu ngoặc kép đóng; (4) Nếu phần dẫn đứng SAU lời trích dẫn mà lời trích dẫn là câu trần thuật, đổi dấu chấm cuối trích dẫn thành dấu phẩy (,) trước dấu ngoặc kép đóng ("It\'s raining," she said.).',
    formulas: {
      affirmative: 'Phần dẫn trước: He said, "The shelter is open."  |  Phần dẫn sau: "The shelter is open," he said.',
      negative: 'Câu hỏi/cảm thán trích dẫn ở đầu: "Are you safe?" she asked. (KHÔNG thêm dấu phẩy sau dấu ? hoặc !)',
      question: 'Mẹo tiếng Anh Mỹ: Dấu câu (., ? !) luôn nằm TRONG ngoặc kép đóng (.") chứ KHÔNG nằm ngoài (".).'
    },
    examples: [
      {
        en: 'The firefighter shouted, "Stay away from the fallen power lines!"',
        vi: 'Người lính cứu hỏa hét lên: "Tránh xa các đường dây điện bị rơi!"',
        note: 'Có dấu phẩy sau "shouted", viết hoa "Stay", và dấu chấm than (!) nằm BÊN TRONG dấu ngoặc kép.'
      },
      {
        en: '"We have enough bottled water for three days," Mom said.',
        vi: '"Chúng ta có đủ nước đóng chai cho ba ngày," mẹ nói.',
        note: 'Khi phần dẫn ("Mom said.") đứng sau, câu trích dẫn kết thúc bằng dấu phẩy (,) bên trong ngoặc kép.'
      },
      {
        en: '"Where is the nearest emergency exit?" the tourist asked.',
        vi: '"Lối thoát hiểm gần nhất ở đâu?" người du khách hỏi.',
        note: 'Câu hỏi trực tiếp đặt dấu (?) bên trong ngoặc kép và KHÔNG thêm dấu phẩy.'
      },
      {
        en: 'The radio announcer warned, "A severe typhoon is approaching the island."',
        vi: 'Phát thanh viên đài phát thanh cảnh báo: "Một cơn bão nhiệt đới mạnh đang tiến vào đảo."',
        note: 'Dấu chấm (.) nằm TRONG ngoặc kép đóng trong tiếng Anh Mỹ.'
      },
      {
        en: '"Pack your batteries," he reminded us, "and check the flashlight."',
        vi: '"Hãy gói pin vào," anh ấy nhắc chúng tôi, "và kiểm tra đèn pin."',
        note: 'Khi phần dẫn chèn giữa 1 câu trích dẫn, phần thứ 2 ("and...") viết thường (không viết hoa).'
      }
    ],
    commonMistakes: [
      {
        wrong: 'She said "The floodwater is rising quickly".',
        correct: 'She said, "The floodwater is rising quickly."',
        explanationVi: 'Hai lỗi cùng lúc: (1) thiếu dấu phẩy sau "said"; (2) trong tiếng Anh Mỹ, dấu chấm phải nằm BÊN TRONG ngoặc kép (.").'
      },
      {
        wrong: '"The drought has lasted two months." he reported.',
        correct: '"The drought has lasted two months," he reported.',
        explanationVi: 'Khi "he reported." đứng sau một câu trần thuật trích dẫn, phải dùng dấu PHẨY (,) chứ không dùng dấu chấm (.) trước ngoặc kép đóng.'
      },
      {
        wrong: 'He asked, "did everyone evacuate safely?"',
        correct: 'He asked, "Did everyone evacuate safely?"',
        explanationVi: 'Chữ cái đầu tiên của lời nói trực tiếp trong dấu ngoặc kép luôn phải viết hoa ("Did").'
      }
    ],
    comparison: {
      title: 'Tóm tắt vị trí dấu câu Direct Speech (Tiếng Anh Mỹ)',
      headers: ['Vị trí phần dẫn (reporting clause)', 'Mẫu dấu câu chuẩn', 'Lỗi hay gặp'],
      rows: [
        ['Phần dẫn ĐỨNG TRƯỚC', 'He said, "Take shelter."', 'Thiếu dấu phẩy sau said / đặt dấu chấm ngoài ngoặc kép'],
        ['Phần dẫn ĐỨNG SAU (câu kể)', '"Take shelter," he said.', 'Dùng dấu chấm (.) thay vì dấu phẩy (,) trước "he said"'],
        ['Phần dẫn ĐỨNG SAU (câu hỏi/cảm thán)', '"Are you okay?" she asked.', 'Thêm dấu phẩy thừa sau dấu ? hoặc !']
      ]
    },
    summary: [
      'Luôn có dấu phẩy ngăn cách phần dẫn và lời trích dẫn (trừ khi trích dẫn kết thúc bằng ? hoặc !).',
      'Luôn viết hoa chữ cái đầu tiên trong dấu ngoặc kép.',
      'Dấu chấm, phẩy, hỏi, cảm thán đặt BÊN TRONG dấu ngoặc kép.'
    ],
    exercises: [
      {
        id: 'u5-t3-q1',
        type: 'mcq',
        question: 'Which sentence follows American English direct speech punctuation rules CORRECTLY?',
        options: [
          'The official announced, "The shelter is now open."',
          'The official announced "The shelter is now open".',
          'The official announced, "the shelter is now open."',
          'The official announced "The shelter is now open."'
        ],
        correctIndex: 0,
        explanationVi: 'Có dấu phẩy sau "announced", viết hoa "The", và dấu chấm nằm bên trong ngoặc kép.',
        optionExplanations: [
          'Đúng: đủ 3 quy tắc dấu phẩy, viết hoa và dấu chấm trong ngoặc.',
          'Sai: thiếu dấu phẩy sau "announced" và đặt dấu chấm ngoài ngoặc.',
          'Sai: không viết hoa chữ "the" đầu trích dẫn.',
          'Sai: thiếu dấu phẩy sau "announced".'
        ]
      },
      {
        id: 'u5-t3-q2',
        type: 'mcq',
        question: 'Choose the CORRECT sentence when the reporting clause comes at the end:',
        options: [
          '"Put out the campfire before leaving." the ranger said.',
          '"Put out the campfire before leaving," the ranger said.',
          '"Put out the campfire before leaving", the ranger said.',
          '"put out the campfire before leaving," the ranger said.'
        ],
        correctIndex: 1,
        explanationVi: 'Lời trích dẫn ở đầu là câu trần thuật/mệnh lệnh nên dùng dấu phẩy (,) nằm BÊN TRONG ngoặc kép trước "the ranger said.".',
        optionExplanations: [
          'Sai: không dùng dấu chấm trước "the ranger said".',
          'Đúng: dấu phẩy nằm trong ngoặc kép, viết hoa "Put".',
          'Sai: đặt dấu phẩy ngoài ngoặc kép.',
          'Sai: không viết hoa "put".'
        ]
      },
      {
        id: 'u5-t3-q3',
        type: 'mcq',
        question: 'Choose the CORRECTly punctuated question in direct speech:',
        options: [
          '"Do we have extra batteries?", she asked.',
          '"Do we have extra batteries"? she asked.',
          '"Do we have extra batteries?" she asked.',
          'She asked "Do we have extra batteries?"'
        ],
        correctIndex: 2,
        explanationVi: 'Dấu chấm hỏi nằm trong ngoặc kép và KHÔNG thêm dấu phẩy sau dấu chấm hỏi.',
        optionExplanations: [
          'Sai: thừa dấu phẩy sau dấu chấm hỏi.',
          'Sai: đặt dấu chấm hỏi ngoài ngoặc kép.',
          'Đúng: dấu chấm hỏi nằm trong ngoặc kép, không thêm phẩy.',
          'Sai: thiếu dấu phẩy sau "She asked".'
        ]
      },
      {
        id: 'u5-t3-q4',
        type: 'fill',
        question: 'Punctuate correctly (include the comma and quotation marks): He warned, ___Stay indoors!___ -> Rewrite the exact ending with "Stay indoors!":',
        correctAnswer: '"Stay indoors!"',
        acceptableAnswers: ['"Stay indoors!"'],
        strictPunctuation: true,
        explanationVi: 'Viết hoa "Stay" và đặt dấu chấm than (!) bên trong dấu ngoặc kép.',
        commonTrapVi: 'Không đặt dấu (!) ra ngoài dấu ngoặc kép.'
      },
      {
        id: 'u5-t3-q5',
        type: 'fill',
        question: 'Type the missing punctuation mark inside the blank: "The power outage may last all night___" the technician explained.',
        correctAnswer: ',',
        acceptableAnswers: [','],
        strictPunctuation: true,
        explanationVi: 'Vì "the technician explained." đứng sau câu trần thuật, bên trong ngoặc kép phải dùng dấu phẩy (,) chứ không dùng dấu chấm.',
        commonTrapVi: 'Không điền dấu chấm ".".'
      },
      {
        id: 'u5-t3-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "(A) The nurse asked, (B) "did you pack (C) your prescription medication (D) in the first-aid kit?""',
        options: ['(A) The nurse asked,', '(B) "did you pack', '(C) your prescription medication', '(D) in the first-aid kit?"'],
        correctIndex: 1,
        explanationVi: 'Chữ cái đầu tiên bên trong dấu ngoặc kép phải viết hoa -> sửa thành `"Did you pack`.',
        optionExplanations: [
          'Sai (phần này đúng): có dấu phẩy sau "asked".',
          'Đúng (đây là phần sai): thiếu viết hoa chữ "Did".',
          'Sai (phần này đúng): cụm danh từ đúng.',
          'Sai (phần này đúng): dấu hỏi nằm trong ngoặc kép.'
        ]
      },
      {
        id: 'u5-t3-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "(A) "A volcanic eruption (B) blocked the airport," (C) the pilot announced (D) ,"',
        options: ['(A) "A volcanic eruption', '(B) blocked the airport,"', '(C) the pilot announced', '(D) ,"'],
        correctIndex: 3,
        explanationVi: 'Cuối cả câu trần thuật phải là dấu chấm (.), không phải dấu phẩy và ngoặc kép thừa.',
        optionExplanations: [
          'Sai (phần này đúng): mở ngoặc và viết hoa chuẩn.',
          'Sai (phần này đúng): dấu phẩy nằm trong ngoặc kép chuẩn.',
          'Sai (phần này đúng): "the pilot announced" đúng.',
          'Đúng (đây là phần sai): cuối câu phải kết thúc bằng dấu chấm (.).'
        ]
      },
      {
        id: 'u5-t3-q8',
        type: 'transform',
        question: 'Fix the punctuation (type the full sentence): She said "Take the stairs." -> ______',
        correctAnswer: 'She said, "Take the stairs."',
        acceptableAnswers: ['She said, "Take the stairs."'],
        strictPunctuation: true,
        explanationVi: 'Thêm dấu phẩy ngay sau "She said".',
        commonTrapVi: 'Đừng quên dấu phẩy sau "said" và dấu chấm trong ngoặc kép.'
      },
      {
        id: 'u5-t3-q9',
        type: 'transform',
        question: 'Fix the punctuation (type the full sentence): "Follow the signs." he told us. -> ______',
        correctAnswer: '"Follow the signs," he told us.',
        acceptableAnswers: ['"Follow the signs," he told us.'],
        strictPunctuation: true,
        explanationVi: 'Đổi dấu chấm sau "signs" thành dấu phẩy nằm trong ngoặc kép.',
        commonTrapVi: 'Dấu phẩy phải nằm TRƯỚC ngoặc kép đóng.'
      },
      {
        id: 'u5-t3-q10',
        type: 'completion',
        question: 'Which sentence is 100% correctly punctuated?',
        options: [
          '"Keep an emergency kit in your car," the instructor advised.',
          '"Keep an emergency kit in your car." the instructor advised.',
          'The instructor advised "Keep an emergency kit in your car."',
          '"Keep an emergency kit in your car", the instructor advised.'
        ],
        correctIndex: 0,
        explanationVi: 'Dấu phẩy nằm trong ngoặc kép trước "the instructor advised." là chuẩn tiếng Anh Mỹ.',
        optionExplanations: [
          'Đúng: đủ ngoặc kép, viết hoa và dấu phẩy bên trong ngoặc.',
          'Sai: dùng dấu chấm trước phần dẫn.',
          'Sai: thiếu dấu phẩy sau "advised".',
          'Sai: đặt dấu phẩy ngoài ngoặc kép.'
        ]
      }
    ]
  },
  {
    id: 'u5-t4',
    unitId: 5,
    order: 4,
    title: 'Indirect Speech: Optional Tense Changes',
    viSubtitle: 'Trường hợp KHÔNG bắt buộc lùi thì trong Câu gián tiếp',
    explanation:
      'Trong Grammar Expander của Unit 5, mặc dù quy tắc chung là lùi thì khi động từ tường thuật ở quá khứ, có 3 trường hợp bạn KHÔNG CẦN lùi thì (hoặc việc không lùi thì còn tự nhiên hơn): (1) Khi động từ tường thuật ở HIỆN TẠI hoặc HIỆN TẠI HOÀN THÀNH ("She says...", "The news reports...", "He has told us..."); (2) Khi điều được tường thuật là SỰ THẬT HIỂN NHIÊN / KHOA HỌC luôn đúng (ví dụ: nước sôi ở 100 độ, động đất xảy ra bất ngờ); (3) Khi tình huống được nói tới VẪN CÒN ĐÚNG ngay tại thời điểm bạn kể lại (ví dụ vừa mới nghe xong và điều đó vẫn đang xảy ra).',
    formulas: {
      affirmative: '1) S + says / tells + O + (that) + S + V(giữ nguyên thì)  |  2) S + said + (that) + S + V(sự thật chung / vẫn đang đúng)',
      negative: "S + says / said + (that) + S + don't/doesn't/isn't + V (nếu vẫn đúng ở hiện tại)",
      question: 'Does the report say + (that) + S + V(giữ thì)?'
    },
    examples: [
      {
        en: 'The radio announcer says that the emergency shelter is still open.',
        vi: 'Phát thanh viên nói rằng nơi trú ẩn khẩn cấp hiện vẫn đang mở cửa.',
        note: 'Động từ tường thuật "says" ở Hiện tại đơn -> KHÔNG lùi thì.'
      },
      {
        en: 'Our teacher explained that earthquakes occur along tectonic plate boundaries.',
        vi: 'Thầy giáo giải thích rằng động đất xảy ra dọc theo ranh giới các mảng kiến tạo.',
        note: 'Dù "explained" ở quá khứ, vì đây là chân lý khoa học luôn đúng nên giữ nguyên "occur".'
      },
      {
        en: 'He just called and said he is stuck in traffic right now.',
        vi: 'Anh ấy vừa gọi và nói hiện giờ anh ấy đang bị kẹt xe.',
        note: 'Tình huống vẫn đang xảy ra ngay lúc này ("right now") -> có thể giữ "is stuck" (hoặc lùi "was stuck" đều đúng).'
      },
      {
        en: 'Scientists tell us that preparedness saves lives during natural disasters.',
        vi: 'Các nhà khoa học cho chúng ta biết rằng sự chuẩn bị sẵn sàng giúp cứu sống nhiều mạng người khi thiên tai xảy ra.',
        note: 'Động từ tường thuật "tell" ở hiện tại + chân lý chung -> giữ nguyên "saves".'
      },
      {
        en: 'My doctor reminded me that antibiotics do not cure viral flu.',
        vi: 'Bác sĩ nhắc tôi rằng thuốc kháng sinh không chữa được bệnh cúm do vi-rút.',
        note: 'Sự thật y khoa luôn đúng -> không bắt buộc lùi "do not cure" thành "did not cure".'
      }
    ],
    commonMistakes: [
      {
        wrong: 'The weather website says that a storm hit the coast tomorrow.',
        correct: 'The weather website says that a storm will hit the coast tomorrow.',
        explanationVi: 'Khi động từ tường thuật là "says" (hiện tại), KHÔNG tự ý lùi thì tương lai thành quá khứ.'
      },
      {
        wrong: 'She just told me that she was hungry right now.',
        correct: 'She just told me that she is hungry right now. (hoặc bỏ "right now" nếu dùng "was")',
        explanationVi: 'Khi giữ trạng từ "right now" ngay lúc nói, việc giữ nguyên "is hungry" tự nhiên và logic hơn.'
      },
      {
        wrong: 'He says me that the flashlight needs new batteries.',
        correct: 'He tells me that the flashlight needs new batteries. (hoặc: He says that...)',
        explanationVi: 'Nhớ phân biệt "says" vs. "tells" ngay cả khi ở thì hiện tại: không nói "says me".'
      }
    ],
    comparison: {
      title: 'Khi nào BẮT BUỘC lùi thì vs. KHÔNG cần lùi thì?',
      headers: ['Tình huống', 'Lùi thì?', 'Ví dụ'],
      rows: [
        ['Động từ tường thuật ở Hiện tại (says / tells)', 'KHÔNG lùi thì', 'She says she needs water.'],
        ['Sự thật hiển nhiên / Quy luật khoa học', 'KHÔNG bắt buộc lùi', 'He taught us that heat rises.'],
        ['Sự việc vẫn đúng lúc nói (just said...)', 'Tùy chọn (có thể giữ hiện tại)', 'He just said he is on his way.'],
        ['Sự việc đã qua / kết thúc trong quá khứ', 'NÊN / BẮT BUỘC lùi thì', 'Last year she said she had lost her home.']
      ]
    },
    summary: [
      'Động từ tường thuật ở hiện tại ("says, tells, reports") -> KHÔNG lùi thì.',
      'Chân lý khoa học, sự thật luôn đúng hoặc tình huống còn đúng ngay lúc nói -> được giữ nguyên thì hiện tại dù động từ chính là "said/explained".',
      'Vẫn phải giữ đúng quy tắc "tell + O" vs. "say (no O)" ở mọi thì.'
    ],
    exercises: [
      {
        id: 'u5-t4-q1',
        type: 'mcq',
        question: 'The official disaster guide says that every household ______ an emergency kit.',
        options: ['needs', 'needed', 'had needed', 'was needing'],
        correctIndex: 0,
        explanationVi: 'Động từ tường thuật ở Hiện tại đơn ("says") -> giữ nguyên thì Hiện tại đơn "needs".',
        optionExplanations: [
          'Đúng: không lùi thì khi động từ tường thuật là "says".',
          'Sai: không lùi về quá khứ khi nói về hướng dẫn hiện hành sau "says".',
          'Sai: sai thì.',
          'Sai: "need" là stative verb và không lùi thì.'
        ]
      },
      {
        id: 'u5-t4-q2',
        type: 'mcq',
        question: 'Our geography teacher explained that tsunamis ______ caused by underwater earthquakes.',
        options: ['are', 'had been', 'will be', 'have been being'],
        correctIndex: 0,
        explanationVi: 'Sự thật khoa học luôn đúng ("tsunamis are caused by...") -> giữ nguyên "are" dù động từ dẫn là "explained".',
        optionExplanations: [
          'Đúng: chân lý tự nhiên luôn đúng được giữ ở Hiện tại đơn.',
          'Sai: "had been" khiến câu nghe như chỉ xảy ra một lần trước quá khứ.',
          'Sai: sai nghĩa tương lai.',
          'Sai: không tồn tại dạng thì này.'
        ]
      },
      {
        id: 'u5-t4-q3',
        type: 'mcq',
        question: 'Mai just texted me a minute ago and said she ______ safe at her aunt\'s house right now.',
        options: ['is', 'had been', 'will be', 'were'],
        correctIndex: 0,
        explanationVi: 'Thông tin vừa nhận ("a minute ago") và vẫn đang đúng ("right now") -> hoàn toàn tự nhiên khi giữ thì hiện tại "is".',
        optionExplanations: [
          'Đúng: tình huống vẫn đúng ngay tại thời điểm nói ("right now").',
          'Sai: Quá khứ hoàn thành không khớp với "right now".',
          'Sai: sai nghĩa tương lai.',
          'Sai: "she" không đi với "were" trong câu trần thuật.'
        ]
      },
      {
        id: 'u5-t4-q4',
        type: 'fill',
        question: 'Keep the tense natural (general truth): "The instructor reminded us that sterile gauze ______ (prevent) infection."',
        correctAnswer: 'prevents',
        acceptableAnswers: ['prevents'],
        explanationVi: 'Công dụng y khoa luôn đúng -> giữ nguyên hiện tại đơn "prevents" (chủ ngữ "sterile gauze" không đếm được).',
        commonTrapVi: 'Nhớ chia "-s" cho "sterile gauze".'
      },
      {
        id: 'u5-t4-q5',
        type: 'fill',
        question: 'Complete (present reporting verb): "The news anchor reports that the forest fire ______ (be) still spreading."',
        correctAnswer: 'is',
        acceptableAnswers: ['is'],
        explanationVi: '"reports" ở hiện tại -> giữ "is".',
        commonTrapVi: 'Không đổi thành "was".'
      },
      {
        id: 'u5-t4-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "The safety website (A) says us (B) that bottled water (C) stays fresh (D) for a long time."',
        options: ['(A) says us', '(B) that bottled water', '(C) stays fresh', '(D) for a long time'],
        correctIndex: 0,
        explanationVi: 'Không dùng "says us" -> sửa thành "tells us" (hoặc bỏ "us" thành "says").',
        optionExplanations: [
          'Đúng (đây là phần sai): lỗi ghép tân ngữ trực tiếp sau "says".',
          'Sai (phần này đúng): danh từ không đếm được "bottled water" đúng.',
          'Sai (phần này đúng): không lùi thì vì có "says" và là sự thật chung.',
          'Sai (phần này đúng): cụm thời gian đúng.'
        ]
      },
      {
        id: 'u5-t4-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "He (A) tells everyone (B) that his family (C) didn\'t have no (D) emergency supplies yet."',
        options: ['(A) tells everyone', '(B) that his family', "(C) didn't have no", '(D) emergency supplies yet'],
        correctIndex: 2,
        explanationVi: 'Lỗi phủ định kép ("didn\'t have no") và sai thì với "yet" -> sửa thành "doesn\'t have any".',
        optionExplanations: [
          'Sai (phần này đúng): "tells everyone" đúng.',
          'Sai (phần này đúng): "that his family" đúng.',
          'Đúng (đây là phần sai): lỗi double negative ("didn\'t ... no").',
          'Sai (phần này đúng): cụm danh từ đúng.'
        ]
      },
      {
        id: 'u5-t4-q8',
        type: 'transform',
        question: 'Report using present reporting verb "says": "The power outage affects three streets." -> The website says that the power outage ______ three streets.',
        correctAnswer: 'affects',
        acceptableAnswers: ['affects'],
        explanationVi: 'Vì dùng "says" ở hiện tại, giữ nguyên động từ "affects".',
        commonTrapVi: 'Không lùi thành "affected".'
      },
      {
        id: 'u5-t4-q9',
        type: 'transform',
        question: 'Report this scientific fact without backshifting: "Warm air rises." -> The teacher explained that warm air ______.',
        correctAnswer: 'rises',
        acceptableAnswers: ['rises'],
        explanationVi: 'Chân lý vật lý luôn đúng -> giữ "rises".',
        commonTrapVi: 'Nhớ thêm "-s" vì "warm air" là không đếm được.'
      },
      {
        id: 'u5-t4-q10',
        type: 'completion',
        question: 'Choose the sentence where keeping the present tense is completely natural and correct:',
        options: [
          'The doctor always tells patients that a first-aid kit saves precious minutes.',
          'Last year she told me that she is living in Tokyo in 2010.',
          'The newspaper says yesterday that the bridge collapsed.',
          'He asked me if did I know how to use a fire extinguisher.'
        ],
        correctIndex: 0,
        explanationVi: 'Động từ dẫn "always tells" ở hiện tại + sự thật chung ("saves") -> giữ Hiện tại đơn hoàn toàn chuẩn.',
        optionExplanations: [
          'Đúng: "tells" ở hiện tại + chân lý chung "saves".',
          'Sai: sự việc năm 2010 đã kết thúc không thể dùng "is living".',
          'Sai: "says" ở hiện tại không đi với "yesterday".',
          'Sai: đảo trợ động từ "did" trong câu hỏi gián tiếp.'
        ]
      }
    ]
  }
];
