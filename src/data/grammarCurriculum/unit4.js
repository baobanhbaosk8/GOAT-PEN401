export const UNIT_4_TOPICS = [
  {
    id: 'u4-t1',
    unitId: 4,
    order: 1,
    title: 'Past Perfect',
    viSubtitle: 'Thì Quá khứ hoàn thành (had + V3/ed)',
    explanation:
      'Thì Quá khứ hoàn thành (Past Perfect) diễn tả một hành động ĐÃ XẢY RA VÀ HOÀN TẤT TRƯỚC một hành động khác hoặc một mốc thời gian khác trong quá khứ. Trong Unit 4 (Taking Care of Yourself), ta thường dùng Past Perfect để kể trình tự các triệu chứng, việc đi khám bệnh hay uống thuốc: hành động xảy ra TRƯỚC dùng Past Perfect ("had + V3/ed"), hành động xảy ra SAU dùng Quá khứ đơn ("V2/ed"). Các từ nối quen thuộc là: by the time, before, after, already, yet, until.',
    formulas: {
      affirmative: 'S + had + V3/ed (rút gọn: \'d + V3/ed)',
      negative: "S + hadn't (had not) + V3/ed",
      question: 'Had + S + V3/ed?'
    },
    examples: [
      {
        en: 'By the time I arrived at the clinic, the doctor had already left for surgery.',
        vi: 'Vào lúc tôi đến phòng khám, bác sĩ đã rời đi làm ca phẫu thuật rồi.',
        note: 'Bác sĩ rời đi trước (had already left), tôi đến sau (arrived).'
      },
      {
        en: 'She had never experienced a food allergy until she tried shellfish last summer.',
        vi: 'Cô ấy chưa bao giờ bị dị ứng thực phẩm cho đến khi ăn thử hải sản vào mùa hè năm ngoái.',
        note: 'Quá khứ hoàn thành với "never ... until" nhấn mạnh trải nghiệm trước mốc quá khứ.'
      },
      {
        en: "He hadn't taken his painkiller yet, so his headache got worse during the exam.",
        vi: 'Anh ấy vẫn chưa uống thuốc giảm đau nên cơn đau đầu nặng hơn trong lúc thi.',
        note: 'Thể phủ định với "yet" trong quá khứ.'
      },
      {
        en: 'After the nurse had checked my temperature, she asked about my symptoms.',
        vi: 'Sau khi y tá đo nhiệt độ cho tôi xong, cô ấy hỏi về các triệu chứng.',
        note: 'Mệnh đề sau "After" xảy ra trước -> dùng "had checked".'
      },
      {
        en: 'Had you had a medical checkup before you started the marathon training?',
        vi: 'Bạn đã đi khám sức khỏe tổng quát trước khi bắt đầu tập chạy marathon chưa?',
        note: 'Câu hỏi Yes/No với động từ chính "have": "Had you had...?".'
      }
    ],
    commonMistakes: [
      {
        wrong: 'By the time the ambulance arrived, the patient already recovered.',
        correct: 'By the time the ambulance arrived, the patient had already recovered.',
        explanationVi: 'Cụm "By the time + V2" chỉ hành động xảy ra sau; hành động đã hoàn tất trước đó phải chia "had + V3/ed".'
      },
      {
        wrong: 'She had went to two pharmacies before finding the antibiotic.',
        correct: 'She had gone to two pharmacies before finding the antibiotic.',
        explanationVi: 'Sau "had" phải dùng phân từ II (V3: gone), KHÔNG dùng quá khứ đơn (V2: went).'
      },
      {
        wrong: 'Before he took the cough syrup, he had read the dosage twice.',
        correct: 'Before he took the cough syrup, he had read the dosage twice. (Đúng! Lỗi hay gặp là viết ngược: Before he had taken..., he read...)',
        explanationVi: 'Chú ý: Hành động xảy ra trước ("đọc liều lượng") chia Quá khứ hoàn thành; hành động sau ("uống thuốc") chia Quá khứ đơn.'
      }
    ],
    comparison: {
      title: 'Phân biệt Simple Past và Past Perfect khi kể chuyện quá khứ',
      headers: ['Thì', 'Khi nào dùng', 'Ví dụ'],
      rows: [
        ['Simple Past (V2/ed)', 'Các sự kiện xảy ra lần lượt hoặc hành động đến SAU', 'I took the medicine and went to bed.'],
        ['Past Perfect (had + V3/ed)', 'Hành động xảy ra TRƯỚC một hành động/mốc quá khứ khác', 'When I woke up, my fever had already dropped.']
      ]
    },
    summary: [
      'Hành động xảy ra TRƯỚC trong quá khứ -> Past Perfect (had + V3/ed).',
      'Hành động xảy ra SAU trong quá khứ -> Simple Past (V2/ed).',
      'Nhớ dùng V3 (gone, taken, seen, written), không dùng V2 (went, took, saw, wrote) sau "had".'
    ],
    exercises: [
      {
        id: 'u4-t1-q1',
        type: 'mcq',
        question: 'By the time Minh reached the emergency room, his sore throat ______ much worse.',
        options: ['became', 'had become', 'has become', 'was becoming'],
        correctIndex: 1,
        explanationVi: '"By the time + reached (V2)" yêu cầu hành động hoàn tất trước đó chia Quá khứ hoàn thành: "had become".',
        optionExplanations: [
          'Sai: Quá khứ đơn không làm rõ được trình tự xảy ra trước mốc "reached".',
          'Đúng: "had + V3 (become)" chuẩn Past Perfect.',
          'Sai: "has become" là Hiện tại hoàn thành, không khớp với mốc quá khứ "reached".',
          'Sai: Quá khứ tiếp diễn chỉ hành động đang diễn ra, không hợp nghĩa hoàn tất.'
        ]
      },
      {
        id: 'u4-t1-q2',
        type: 'mcq',
        question: 'She felt much better after she ______ the full course of antibiotics.',
        options: ['had taken', 'had took', 'has taken', 'takes'],
        correctIndex: 0,
        explanationVi: 'Uống hết liều kháng sinh xảy ra trước khi thấy đỡ hơn -> dùng "had + V3 (taken)".',
        optionExplanations: [
          'Đúng: "had taken" dùng đúng V3 của "take".',
          'Sai: "took" là V2, không đi sau "had".',
          'Sai: sai thì hiện tại hoàn thành.',
          'Sai: sai thì hiện tại đơn.'
        ]
      },
      {
        id: 'u4-t1-q3',
        type: 'mcq',
        question: 'When the nurse checked the patient\'s chart, she noticed he ______ his morning medication yet.',
        options: ["didn't take", "hadn't taken", "hasn't taken", "wasn't taking"],
        correctIndex: 1,
        explanationVi: 'Trước thời điểm y tá kiểm tra ("noticed"), bệnh nhân vẫn chưa uống thuốc -> "hadn\'t taken".',
        optionExplanations: [
          'Sai: với "yet" trong quá khứ trước một mốc V2 khác, dùng Past Perfect.',
          'Đúng: "hadn\'t taken" đúng ngữ pháp và trình tự thời gian.',
          'Sai: Hiện tại hoàn thành không đi với động từ chính quá khứ "noticed".',
          'Sai: Quá khứ tiếp diễn không đi với "yet".'
        ]
      },
      {
        id: 'u4-t1-q4',
        type: 'fill',
        question: 'Complete in Past Perfect: "Before Dr. Tran moved to Hanoi, he ______ (work) at a community hospital for eight years."',
        correctAnswer: 'had worked',
        acceptableAnswers: ['had worked'],
        explanationVi: 'Làm việc 8 năm xảy ra trước khi chuyển đến Hà Nội ("moved") -> "had worked".',
        commonTrapVi: 'Không viết "has worked".'
      },
      {
        id: 'u4-t1-q5',
        type: 'fill',
        question: 'Complete in Past Perfect negative: "I ______ (never / try) alternative medicine until my aunt suggested acupuncture."',
        correctAnswer: 'had never tried',
        acceptableAnswers: ['had never tried'],
        explanationVi: '"never ... until + V2" -> "had never tried".',
        commonTrapVi: 'Đặt "never" giữa "had" và "tried".'
      },
      {
        id: 'u4-t1-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "By the time (A) the pharmacy opened, (B) Nam (C) had waited outside (D) for twenty minutes and had caught a chill." -> Wait: check verb forms in: "Before she went to sleep, (A) she (B) had drank (C) warm ginger tea (D) for her cough."',
        options: ['(A) she', '(B) had drank', '(C) warm ginger tea', '(D) for her cough'],
        correctIndex: 1,
        explanationVi: 'V3 của "drink" là "drunk" (drank là V2) -> sửa thành "had drunk".',
        optionExplanations: [
          'Sai (phần này đúng): chủ ngữ "she" đúng.',
          'Đúng (đây là phần sai): dùng sai V2 "drank" sau "had"; phải là "had drunk".',
          'Sai (phần này đúng): cụm danh từ đúng.',
          'Sai (phần này đúng): cụm giới từ đúng.'
        ]
      },
      {
        id: 'u4-t1-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "After (A) the surgeon has finished (B) the operation, (C) he spoke to (D) the patient\'s family."',
        options: ['(A) the surgeon has finished', '(B) the operation', '(C) he spoke to', '(D) the patient\'s family'],
        correctIndex: 0,
        explanationVi: 'Vế sau là quá khứ "spoke", nên vế xảy ra trước phải dùng Quá khứ hoàn thành "had finished", không dùng "has finished".',
        optionExplanations: [
          'Đúng (đây là phần sai): sai thì; phải sửa "has finished" thành "had finished".',
          'Sai (phần này đúng): tân ngữ "the operation" đúng.',
          'Sai (phần này đúng): động từ quá khứ "spoke" đúng.',
          'Sai (phần này đúng): sở hữu cách chuẩn.'
        ]
      },
      {
        id: 'u4-t1-q8',
        type: 'transform',
        question: 'Combine using Past Perfect: "First, my fever dropped. Then, I fell asleep." -> By the time I fell asleep, my fever ______.',
        correctAnswer: 'had already dropped',
        acceptableAnswers: ['had already dropped', 'had dropped'],
        explanationVi: 'Cơn sốt hạ trước khi ngủ -> "had (already) dropped".',
        commonTrapVi: 'Nhớ gấp đôi chữ "p" ở "dropped".'
      },
      {
        id: 'u4-t1-q9',
        type: 'transform',
        question: 'Combine using "before": "First, he filled the prescription. Then, he left the clinic." -> He ______ the clinic after he had filled the prescription (rewrite starting: Before he left the clinic, he ______).',
        correctAnswer: 'had filled the prescription',
        acceptableAnswers: ['had filled the prescription'],
        explanationVi: 'Hành động trước "Before he left..." là "had filled the prescription".',
        commonTrapVi: 'Không viết "filled" mà thiếu "had".'
      },
      {
        id: 'u4-t1-q10',
        type: 'completion',
        question: 'Complete logically: "I didn\'t recognize the symptoms of flu at first because ______."',
        options: [
          'I had never caught the flu before',
          'I have never caught the flu before',
          'I never catch the flu before',
          'I was never catching the flu before'
        ],
        correctIndex: 0,
        explanationVi: 'Trước thời điểm quá khứ "didn\'t recognize" chưa từng bị cúm -> "I had never caught the flu before".',
        optionExplanations: [
          'Đúng: chuẩn thì Past Perfect cho trải nghiệm trước một mốc quá khứ.',
          'Sai: Hiện tại hoàn thành không khớp với "didn\'t recognize".',
          'Sai: Hiện tại đơn không đi với ngữ cảnh quá khứ.',
          'Sai: sai thì.'
        ]
      }
    ]
  },
  {
    id: 'u4-t2',
    unitId: 4,
    order: 2,
    title: 'Wish to Express Regrets and Desires',
    viSubtitle: 'Câu điều ước Wish diễn đạt mong muốn hiện tại và nuối tiếc quá khứ',
    explanation:
      'Trong Unit 4, động từ "wish" dùng để nói về điều KHÔNG CÓ THẬT so với thực tế (trái ngược thực tế hiện tại hoặc hối tiếc về quá khứ). Quy tắc lùi thì cực kỳ quan trọng: (1) Ước một điều khác đi ở HIỆN TẠI (Desires) -> dùng Quá khứ đơn ("wish + S + V2/ed", riêng "to be" ưu tiên dùng "were" cho mọi ngôi, hoặc "could + V"); (2) Tiếc nuối một việc ở QUÁ KHỨ (Regrets) -> dùng Quá khứ hoàn thành ("wish + S + had (not) + V3/ed").',
    formulas: {
      affirmative: 'Ước hiện tại: S + wish + S + V2/ed (were / could V)  |  Tiếc quá khứ: S + wish + S + had + V3/ed',
      negative: "Ước hiện tại: S + wish + S + didn't + V / weren't  |  Tiếc quá khứ: S + wish + S + hadn't + V3/ed",
      question: 'Do you ever wish + S + V2/ed / had + V3/ed?'
    },
    examples: [
      {
        en: "I have a terrible headache today. I wish I didn't have to take this exam.",
        vi: 'Hôm nay tôi đau đầu kinh khủng. Giá mà tôi không phải làm bài thi này.',
        note: 'Thực tế hiện tại là "have to take" -> ước trái thực tế hiện tại lùi về Quá khứ đơn "didn\'t have to".'
      },
      {
        en: 'She wishes her clinic were closer to the university dorm.',
        vi: 'Cô ấy ước gì phòng khám của mình ở gần ký túc xá đại học hơn.',
        note: 'Trong câu ước trang trọng ở hiện tại, dùng "were" cho cả "I, he, she, it, clinic".'
      },
      {
        en: 'I wish I had gotten a flu vaccine before the winter semester started.',
        vi: 'Ước gì tôi đã tiêm vắc-xin cúm trước khi học kỳ mùa đông bắt đầu.',
        note: 'Tiếc nuối một việc ĐÃ KHÔNG LÀM trong quá khứ -> dùng "had gotten" (Past Perfect).'
      },
      {
        en: "He wishes he hadn't ignored the mild stomachache last week.",
        vi: 'Anh ấy ước gì mình đã không phớt lờ cơn đau bụng nhẹ tuần trước.',
        note: 'Tiếc nuối việc ĐÃ LỠ LÀM trong quá khứ -> "hadn\'t ignored".'
      },
      {
        en: 'Do you wish you could sleep eight hours every night?',
        vi: 'Bạn có ước mình có thể ngủ 8 tiếng mỗi đêm không?',
        note: 'Dùng "could + V" sau "wish" để ước có khả năng làm gì ở hiện tại/tương lai.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'I wish I have enough time for an annual medical checkup.',
        correct: 'I wish I had enough time for an annual medical checkup.',
        explanationVi: 'Không dùng thì hiện tại ("have") sau "wish"; phải lùi về Quá khứ đơn ("had").'
      },
      {
        wrong: "She wishes she didn't eat so much spicy food last night.",
        correct: "She wishes she hadn't eaten so much spicy food last night.",
        explanationVi: 'Có mốc quá khứ "last night" -> đây là sự hối tiếc quá khứ, phải lùi xuống Quá khứ hoàn thành ("hadn\'t eaten").'
      },
      {
        wrong: 'I wish I will recover from the flu soon.',
        correct: 'I hope I will recover from the flu soon. (hoặc: I wish I could recover soon.)',
        explanationVi: 'Không dùng "will" sau "wish" cho việc hoàn toàn có thể xảy ra ở tương lai (hãy dùng "hope" hoặc "could/would").'
      }
    ],
    comparison: {
      title: 'Bảng chia thì sau WISH (Hiện tại vs. Quá khứ)',
      headers: ['Thời điểm của sự tiếc nuối', 'Thực tế', 'Thì sau WISH', 'Ví dụ'],
      rows: [
        ['Hiện tại (Desires)', 'I have a cough now.', 'Quá khứ đơn (V2 / were / could)', "I wish I didn't have a cough."],
        ['Quá khứ (Regrets)', "I didn't rest yesterday.", 'Quá khứ hoàn thành (had + V3)', 'I wish I had rested yesterday.']
      ]
    },
    summary: [
      'Sau "wish" LUÔN lùi 1 thì so với thực tế (Không dùng Hiện tại đơn hay "will").',
      'Trái với HIỆN TẠI -> V2/ed / were / could + V.',
      'Hối tiếc về QUÁ KHỨ -> had (not) + V3/ed.'
    ],
    exercises: [
      {
        id: 'u4-t2-q1',
        type: 'mcq',
        question: 'My throat hurts so much right now. I wish I ______ speak normally for my presentation.',
        options: ['can', 'could', 'will', 'have'],
        correctIndex: 1,
        explanationVi: 'Ước muốn khả năng ở hiện tại ("right now") -> lùi "can" thành "could".',
        optionExplanations: [
          'Sai: không dùng thì hiện tại "can" sau "wish".',
          'Đúng: "wish + S + could + V" diễn tả mong muốn ở hiện tại.',
          'Sai: không dùng "will" sau "wish".',
          'Sai: "have" sai nghĩa và sai thì.'
        ]
      },
      {
        id: 'u4-t2-q2',
        type: 'mcq',
        question: 'Linh has a bad rash today because she ate seafood yesterday. She wishes she ______ it.',
        options: ["didn't eat", "hadn't eaten", "wouldn't eat", "doesn't eat"],
        correctIndex: 1,
        explanationVi: 'Tiếc nuối hành động đã xảy ra ngày hôm qua ("yesterday") -> dùng Quá khứ hoàn thành "hadn\'t eaten".',
        optionExplanations: [
          'Sai: "didn\'t eat" dùng cho ước hiện tại, không dùng cho sự việc đã qua "yesterday".',
          'Đúng: "hadn\'t eaten" là Past Perfect diễn tả hối tiếc quá khứ.',
          'Sai: "wouldn\'t eat" dùng cho phàn nàn thói quen, không dùng cho sự việc đã lỡ làm hôm qua.',
          'Sai: không dùng thì hiện tại sau "wish".'
        ]
      },
      {
        id: 'u4-t2-q3',
        type: 'mcq',
        question: 'Nam works two jobs and feels exhausted. He wishes his schedule ______ less stressful.',
        options: ['is', 'was be', 'were', 'has been'],
        correctIndex: 2,
        explanationVi: 'Ước điều trái thực tế hiện tại với động từ "be" -> dùng "were" (dạng giả định chuẩn).',
        optionExplanations: [
          'Sai: không dùng "is" sau "wish".',
          'Sai: không tồn tại cụm "was be".',
          'Đúng: "were" chuẩn mực cho mọi ngôi trong câu ước hiện tại.',
          'Sai: không dùng Hiện tại hoàn thành sau "wish".'
        ]
      },
      {
        id: 'u4-t2-q4',
        type: 'fill',
        question: 'Complete the present wish: "I\'m allergic to pollen. I wish I ______ (not / have) seasonal allergies."',
        correctAnswer: "didn't have",
        acceptableAnswers: ["didn't have", 'did not have'],
        explanationVi: 'Ước trái thực tế hiện tại ("I\'m allergic") -> lùi về Quá khứ đơn phủ định "didn\'t have".',
        commonTrapVi: 'Không viết "don\'t have" hoặc "hadn\'t had".'
      },
      {
        id: 'u4-t2-q5',
        type: 'fill',
        question: 'Complete the past regret: "He didn\'t follow the doctor\'s treatment. Now he wishes he ______ (follow) it."',
        correctAnswer: 'had followed',
        acceptableAnswers: ['had followed'],
        explanationVi: 'Hối tiếc về việc không làm trong quá khứ -> "had followed".',
        commonTrapVi: 'Không viết mỗi "followed".'
      },
      {
        id: 'u4-t2-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "I (A) wish I (B) don\'t have to (C) get a painful dental filling (D) this afternoon."',
        options: ['(A) wish I', "(B) don't have to", '(C) get a painful dental filling', '(D) this afternoon'],
        correctIndex: 1,
        explanationVi: 'Sau "wish" phải lùi về Quá khứ đơn -> sửa "don\'t have to" thành "didn\'t have to".',
        optionExplanations: [
          'Sai (phần này đúng): "I wish I..." đúng.',
          'Đúng (đây là phần sai): không được dùng hiện tại "don\'t have to" sau "wish".',
          'Sai (phần này đúng): cụm danh từ đúng.',
          'Sai (phần này đúng): trạng từ thời gian "this afternoon" đúng.'
        ]
      },
      {
        id: 'u4-t2-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "She (A) wishes she (B) didn\'t forget (C) to take her antihistamine (D) before going to the park earlier."',
        options: ['(A) wishes she', "(B) didn't forget", '(C) to take her antihistamine', '(D) before going to the park earlier'],
        correctIndex: 1,
        explanationVi: '"earlier" cho thấy việc quên thuốc đã xảy ra trong quá khứ -> phải dùng Past Perfect "hadn\'t forgotten".',
        optionExplanations: [
          'Sai (phần này đúng): "She wishes she..." đúng.',
          'Đúng (đây là phần sai): tiếc nuối quá khứ phải dùng "hadn\'t forgotten".',
          'Sai (phần này đúng): "forget to take" chuẩn.',
          'Sai (phần này đúng): cụm thời gian quá khứ đúng.'
        ]
      },
      {
        id: 'u4-t2-q8',
        type: 'transform',
        question: 'Rewrite with "wish": "I don\'t know much about traditional medicine." -> I wish I ______ about traditional medicine.',
        correctAnswer: 'knew more',
        acceptableAnswers: ['knew more', 'knew a lot'],
        explanationVi: 'Thực tế hiện tại "don\'t know much" -> ước khẳng định lùi về quá khứ đơn: "knew more".',
        commonTrapVi: 'Dùng V2 của "know" là "knew".'
      },
      {
        id: 'u4-t2-q9',
        type: 'transform',
        question: 'Rewrite with "wish": "I stayed up tossing and turning until 2:00 a.m." -> I wish I ______ until 2:00 a.m.',
        correctAnswer: "hadn't stayed up",
        acceptableAnswers: ["hadn't stayed up", 'had not stayed up'],
        explanationVi: 'Hối tiếc hành động quá khứ "stayed up" -> "hadn\'t stayed up".',
        commonTrapVi: 'Không viết "didn\'t stay up".'
      },
      {
        id: 'u4-t2-q10',
        type: 'completion',
        question: 'Complete accurately: "Mai caught a bad cold after walking in the rain without an umbrella; now ______."',
        options: [
          'she wishes she had taken an umbrella',
          'she wishes she took an umbrella',
          'she wishes she takes an umbrella',
          'she wishes she would take an umbrella yesterday'
        ],
        correctIndex: 0,
        explanationVi: 'Tiếc nuối việc không mang ô lúc đi mưa -> "she wishes she had taken an umbrella".',
        optionExplanations: [
          'Đúng: chuẩn Past Perfect cho hối tiếc quá khứ.',
          'Sai: Quá khứ đơn chỉ dùng cho ước hiện tại.',
          'Sai: không dùng thì hiện tại sau "wish".',
          'Sai: "would take" không dùng với việc đã qua.'
        ]
      }
    ]
  },
  {
    id: 'u4-t3',
    unitId: 4,
    order: 3,
    title: 'Verb Usage: Present and Past',
    viSubtitle: 'Cách chia động từ trong bối cảnh Hiện tại & Quá khứ (và Stative Verbs)',
    explanation:
      'Trong Grammar Expander của Unit 4, Connectivity 3 nhấn mạnh cách chọn đúng thì Hiện tại vs. Quá khứ khi nói về sức khỏe và triệu chứng: (1) Dùng Simple Present cho thói quen phòng bệnh hoặc tình trạng mãn tính, và Present Continuous cho triệu chứng đang diễn ra lúc nói ("I\'m feeling dizzy", "My cough is getting better"); (2) Lưu ý các động từ trạng thái (stative verbs: have, feel [theo nghĩa có vẻ], need, want, seem, hurt) — đặc biệt "have" nghĩa là "bị bệnh" (have a headache, have a fever) KHÔNG chia tiếp diễn ("I have a fever", không nói "I\'m having a fever"); (3) Dùng Simple Past cho triệu chứng đã kết thúc và Past Continuous cho hành động đang diễn ra khi có sự việc khác xen vào.',
    formulas: {
      affirmative: 'Thói quen/Stative: S + V(s/es)  |  Đang diễn ra: S + am/is/are + V-ing  |  Quá khứ: S + V2/ed hoặc was/were + V-ing',
      negative: "S + don't/doesn't + V  |  S + am/is/are not + V-ing  |  S + didn't + V",
      question: 'Do/Does/Did + S + V?  |  Are/Were + S + V-ing?'
    },
    examples: [
      {
        en: 'I have a terrible stomachache right now, so I need to lie down.',
        vi: 'Ngay lúc này tôi bị đau bụng dữ dội nên tôi cần nằm xuống.',
        note: 'Dù có "right now", "have" (chỉ bệnh/sở hữu) và "need" là stative verbs -> chia Hiện tại đơn, KHÔNG dùng "am having / am needing".'
      },
      {
        en: 'Thanks to the new medication, my fever is finally going down.',
        vi: 'Nhờ loại thuốc mới, cơn sốt của tôi cuối cùng cũng đang hạ dần.',
        note: 'Sự thay đổi/tiến triển dần ("getting better, going down") dùng Hiện tại tiếp diễn.'
      },
      {
        en: 'She gets an annual medical checkup every October.',
        vi: 'Cô ấy đi khám sức khỏe định kỳ vào mỗi tháng Mười.',
        note: 'Thói quen lặp lại hằng năm -> dùng Hiện tại đơn.'
      },
      {
        en: 'I was jogging in the park when I suddenly felt dizzy and passed out.',
        vi: 'Tôi đang chạy bộ trong công viên thì đột nhiên thấy chóng mặt và ngất đi.',
        note: 'Hành động nền đang diễn ra ("was jogging") bị hành động ngắn xen vào ("felt / passed out").'
      },
      {
        en: 'He came down with the flu last weekend, but he made a full recovery by Thursday.',
        vi: 'Anh ấy bị cúm cuối tuần trước, nhưng đã bình phục hoàn toàn vào thứ Năm.',
        note: 'Chuỗi sự kiện đã kết thúc hoàn toàn trong quá khứ -> dùng Quá khứ đơn.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'Look at his face—he is having a high fever right now.',
        correct: 'Look at his face—he has a high fever right now.',
        explanationVi: '"have" mang nghĩa bị bệnh / sở hữu là động từ trạng thái (stative), không chia tiếp diễn "is having" (chỉ dùng "having" khi ăn/uống/tắm: "having lunch").'
      },
      {
        wrong: 'Yesterday, while I tossed and turned all night, I hear a strange noise.',
        correct: 'Yesterday, while I was tossing and turning all night, I heard a strange noise.',
        explanationVi: 'Trong quá khứ, hành động kéo dài sau "while" dùng "was tossing and turning", hành động xen vào chia Quá khứ đơn "heard".'
      },
      {
        wrong: 'Right now the doctor is needing to check your X-ray.',
        correct: 'Right now the doctor needs to check your X-ray.',
        explanationVi: '"need" (và "want, know, believe") là stative verb -> không chia tiếp diễn "-ing".'
      }
    ],
    comparison: {
      title: 'Phân biệt Stative Verbs vs. Action Verbs khi nói về sức khỏe',
      headers: ['Động từ', 'Khi là Stative (KHÔNG -ing)', 'Khi là Action (ĐƯỢC dùng -ing)'],
      rows: [
        ['have', 'I have a sore throat. (bị bệnh)', 'I am having lunch / having a checkup. (đang ăn / đang đi khám)'],
        ['feel', 'This ointment feels cool. (cảm giác khi chạm)', 'I am feeling much better today. (tình trạng sức khỏe bản thân)'],
        ['look', 'You look pale today. (trông có vẻ)', 'The doctor is looking at my X-ray. (đang nhìn/xem)']
      ]
    },
    summary: [
      '"have + bệnh" (have a headache/fever/cough), "need", "want" KHÔNG dùng dạng tiếp diễn "-ing".',
      'Xu hướng đang thay đổi (getting better, going down) -> Present Continuous.',
      'Quá khứ có hành động đang diễn ra bị xen ngang -> "was/were + V-ing" + "when + V2/ed".'
    ],
    exercises: [
      {
        id: 'u4-t3-q1',
        type: 'mcq',
        question: 'Please call the nurse; the patient in Room 4 ______ a high fever right now.',
        options: ['is having', 'has', 'had been having', 'having'],
        correctIndex: 1,
        explanationVi: '"have a fever" chỉ trạng thái bệnh lý (stative) -> dùng Hiện tại đơn "has", không dùng "is having".',
        optionExplanations: [
          'Sai: "have" chỉ bệnh tật không chia tiếp diễn.',
          'Đúng: "has" chia đúng ngôi thứ 3 số ít và đúng quy tắc stative verb.',
          'Sai: sai thì.',
          'Sai: thiếu trợ động từ.'
        ]
      },
      {
        id: 'u4-t3-q2',
        type: 'mcq',
        question: 'While I ______ dinner last night, I suddenly felt a sharp stomachache.',
        options: ['cooked', 'was cooking', 'am cooking', 'have cooked'],
        correctIndex: 1,
        explanationVi: 'Hành động đang diễn ra tại thời điểm quá khứ ("While...") bị cơn đau xen vào ("felt") -> dùng "was cooking".',
        optionExplanations: [
          'Sai: sau "While" diễn tả hành động kéo dài đang xảy ra cần dùng tiếp diễn.',
          'Đúng: Quá khứ tiếp diễn "was cooking" khớp với "felt".',
          'Sai: sai thì hiện tại với "last night".',
          'Sai: không dùng Hiện tại hoàn thành với "last night".'
        ]
      },
      {
        id: 'u4-t3-q3',
        type: 'mcq',
        question: 'After resting for three days, Minh\'s cold symptoms ______ noticeably better today.',
        options: ['are getting', 'got', 'are having', 'getted'],
        correctIndex: 0,
        explanationVi: 'Sự chuyển biến đang diễn ra ở hiện tại ("today") -> "are getting".',
        optionExplanations: [
          'Đúng: "are getting better" diễn tả sự tiến triển hiện tại.',
          'Sai: "today" và mạch câu nói về hiện tại đang cải thiện.',
          'Sai: không dùng "are having better".',
          'Sai: không có từ "getted".'
        ]
      },
      {
        id: 'u4-t3-q4',
        type: 'fill',
        question: 'Choose Present Simple or Continuous: "Right now, Dr. Lam ______ (need) your signed consent form before the procedure."',
        correctAnswer: 'needs',
        acceptableAnswers: ['needs'],
        explanationVi: '"need" là stative verb -> luôn chia Hiện tại đơn "needs" dù có "Right now".',
        commonTrapVi: 'Không viết "is needing".'
      },
      {
        id: 'u4-t3-q5',
        type: 'fill',
        question: 'Complete in the correct past tense: "She ______ (toss and turn) in bed when the alarm finally rang."',
        correctAnswer: 'was tossing and turning',
        acceptableAnswers: ['was tossing and turning'],
        explanationVi: 'Hành động đang kéo dài trong quá khứ khi chuông reo -> "was tossing and turning".',
        commonTrapVi: 'Chia tiếp diễn cả hai động từ nếu dùng "was ...ing and ...ing", hoặc "was tossing and turning".'
      },
      {
        id: 'u4-t3-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "My brother (A) is having (B) a terrible cough today, so he (C) is staying home (D) from work."',
        options: ['(A) is having', '(B) a terrible cough today', '(C) is staying home', '(D) from work'],
        correctIndex: 0,
        explanationVi: '"have a cough" là trạng thái bệnh -> phải dùng Hiện tại đơn "has", không dùng "is having".',
        optionExplanations: [
          'Đúng (đây là phần sai): stative verb "have" chỉ bệnh không dùng "-ing".',
          'Sai (phần này đúng): cụm danh từ đúng.',
          'Sai (phần này đúng): hành động tạm thời "is staying home" chia tiếp diễn đúng.',
          'Sai (phần này đúng): cụm giới từ đúng.'
        ]
      },
      {
        id: 'u4-t3-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "Last Tuesday, (A) she (B) comes down with (C) the flu and missed (D) two lectures."',
        options: ['(A) she', '(B) comes down with', '(C) the flu and missed', '(D) two lectures'],
        correctIndex: 1,
        explanationVi: '"Last Tuesday" và "missed" đều ở quá khứ -> "comes down with" phải chia quá khứ đơn "came down with".',
        optionExplanations: [
          'Sai (phần này đúng): chủ ngữ đúng.',
          'Đúng (đây là phần sai): sai thì hiện tại; sửa thành "came down with".',
          'Sai (phần này đúng): "the flu and missed" chuẩn.',
          'Sai (phần này đúng): danh từ số nhiều đúng.'
        ]
      },
      {
        id: 'u4-t3-q8',
        type: 'transform',
        question: 'Fix the stative verb error: "She is wanting a second medical opinion right now." -> She ______ a second medical opinion right now.',
        correctAnswer: 'wants',
        acceptableAnswers: ['wants'],
        explanationVi: '"want" là stative verb -> chia Hiện tại đơn "wants".',
        commonTrapVi: 'Không viết "is wanting".'
      },
      {
        id: 'u4-t3-q9',
        type: 'transform',
        question: 'Combine into one past sentence using "when": "He was cycling home. He twisted his ankle." -> He ______ when he twisted his ankle.',
        correctAnswer: 'was cycling home',
        acceptableAnswers: ['was cycling home'],
        explanationVi: 'Hành động nền đang diễn ra chia Quá khứ tiếp diễn "was cycling home".',
        commonTrapVi: 'Không viết "cycled home".'
      },
      {
        id: 'u4-t3-q10',
        type: 'completion',
        question: 'Choose the most accurate sentence:',
        options: [
          'I usually take vitamins in the morning, but today I am drinking herbal tea instead.',
          'I am usually taking vitamins in the morning, and I have a headache right now.',
          'I am having an earache now, so I am needing painkillers.',
          'Yesterday I was having a fever when I am going to the clinic.'
        ],
        correctIndex: 0,
        explanationVi: 'Thói quen dùng Hiện tại đơn ("usually take"), hành động tạm thời hôm nay dùng Hiện tại tiếp diễn ("am drinking").',
        optionExplanations: [
          'Đúng: phân biệt chính xác thói quen và hành động tạm thời.',
          'Sai: "usually" không đi với "am taking".',
          'Sai: sai cả 2 stative verbs "am having (an earache)" và "am needing".',
          'Sai: dùng sai "was having" và lẫn lộn thì quá khứ–hiện tại.'
        ]
      }
    ]
  },
  {
    id: 'u4-t4',
    unitId: 4,
    order: 4,
    title: 'Wish versus Hope',
    viSubtitle: 'Phân biệt Wish (Điều ước không có thật) và Hope (Hy vọng có thể xảy ra)',
    explanation:
      'Người học tiếng Anh rất hay nhầm lẫn giữa "wish" và "hope" vì tiếng Việt hay dịch chung là "ước / mong". Tuy nhiên trong ngữ pháp tiếng Anh: (1) Dùng "HOPE" cho điều hoàn toàn CÓ THỂ XẢY RA ở hiện tại hoặc tương lai — động từ sau "hope" KHÔNG lùi thì, dùng Hiện tại đơn hoặc Tương lai ("will / can"); (2) Dùng "WISH" cho điều KHÔNG CÓ THẬT / trái thực tế ở hiện tại hoặc tiếc nuối trong quá khứ — động từ sau "wish" BẮT BUỘC LÙI THÌ ("V2/were/could" hoặc "had + V3").',
    formulas: {
      affirmative: 'HOPE (có thể xảy ra): S + hope + (that) + S + V(hiện tại) / will + V  |  WISH (trái thực tế): S + wish + S + V2/were / had V3',
      negative: "S + hope + (that) + S + don't/won't + V  |  S + wish + S + didn't + V / hadn't + V3",
      question: 'Do you hope + (that) + S + will + V?  |  Do you wish + S + V2/were?'
    },
    examples: [
      {
        en: 'I hope you feel better soon and make a full recovery!',
        vi: 'Tôi hy vọng bạn sẽ sớm khỏe lại và bình phục hoàn toàn!',
        note: 'Lời chúc thực tế có thể xảy ra -> dùng "hope" + thì hiện tại "feel" (hoặc "will feel").'
      },
      {
        en: "I wish I felt better today, but I still have a fever.",
        vi: 'Giá mà hôm nay tôi thấy khỏe hơn, nhưng tôi vẫn còn sốt.',
        note: 'Thực tế đang bị sốt (trái sự thật ngay lúc này) -> dùng "wish" + quá khứ đơn "felt".'
      },
      {
        en: 'We hope the lab results will arrive before noon.',
        vi: 'Chúng tôi hy vọng kết quả xét nghiệm sẽ có trước buổi trưa.',
        note: 'Mong đợi tương lai có thật -> dùng "hope + will arrive" (KHÔNG dùng "wish + will").'
      },
      {
        en: "She hopes she doesn't come down with the flu before final exams.",
        vi: 'Cô ấy hy vọng mình sẽ không bị lây cúm trước kỳ thi cuối kỳ.',
        note: 'Sau "hope", phủ định dùng thì hiện tại "doesn\'t come down" (hoặc "won\'t come down").'
      },
      {
        en: 'He wishes he had followed the conventional treatment earlier.',
        vi: 'Anh ấy ước gì mình đã làm theo phác đồ điều trị thông thường sớm hơn.',
        note: 'Hối tiếc quá khứ -> bắt buộc dùng "wish + had followed" (KHÔNG dùng "hope" để tiếc chuyện đã qua theo kiểu giả định).'
      }
    ],
    commonMistakes: [
      {
        wrong: 'I wish you get well soon!',
        correct: 'I hope you get well soon!',
        explanationVi: 'Lời chúc ai đó mau khỏe là mong muốn có thật trong tương lai -> PHẢI dùng "hope", không dùng "wish + V(hiện tại)".'
      },
      {
        wrong: 'I hope I were taller and stronger.',
        correct: 'I wish I were taller and stronger.',
        explanationVi: 'Điều trái với thực tế hiển nhiên ở hiện tại (không thể thay đổi ngay) dùng "wish + were", không dùng "hope".'
      },
      {
        wrong: 'We wish that our grandfather will recover quickly.',
        correct: 'We hope that our grandfather will recover quickly.',
        explanationVi: 'Không dùng "wish + will" cho hy vọng tương lai; hãy dùng "hope + will".'
      }
    ],
    comparison: {
      title: 'So sánh trực diện HOPE vs. WISH',
      headers: ['Tiêu chí', 'HOPE', 'WISH'],
      rows: [
        ['Tính khả thi', 'Có thể xảy ra (thực tế)', 'Không có thật / trái thực tế / đã qua rồi'],
        ['Thì theo sau', 'Không lùi thì (Present / will / can)', 'Lùi thì (V2/were/could hoặc had + V3)'],
        ['Chúc ai mau khỏe', 'I hope you feel better! (ĐÚNG)', 'I wish you feel better! (SAI)'],
        ['Tiếc chuyện hôm qua', 'Không dùng kiểu giả định', 'I wish I had rested yesterday. (ĐÚNG)']
      ]
    },
    summary: [
      'Có khả năng xảy ra ở tương lai (chúc sức khỏe, mong kết quả tốt) -> dùng "HOPE + present / will".',
      'Trái thực tế hiện tại hoặc tiếc nuối quá khứ -> dùng "WISH + V2/were hoặc had + V3".',
      'Không viết "wish + present" và không viết "hope + were".'
    ],
    exercises: [
      {
        id: 'u4-t4-q1',
        type: 'mcq',
        question: 'Get plenty of rest tonight! I ______ your sore throat is gone by tomorrow morning.',
        options: ['wish', 'hope', 'wishes', 'hoping'],
        correctIndex: 1,
        explanationVi: 'Sau chỗ trống là động từ hiện tại "is" chỉ hy vọng có thật vào sáng mai -> dùng "hope".',
        optionExplanations: [
          'Sai: không dùng "wish" với động từ hiện tại "is".',
          'Đúng: "hope + (that) + S + V(hiện tại)" diễn tả mong đợi khả thi.',
          'Sai: chủ ngữ "I" không chia "wishes".',
          'Sai: thiếu động từ "am".'
        ]
      },
      {
        id: 'u4-t4-q2',
        type: 'mcq',
        question: 'I ______ I didn\'t have this allergy to cats—my roommate just adopted a kitten!',
        options: ['hope', 'wish', 'hopes', 'will wish'],
        correctIndex: 1,
        explanationVi: 'Thực tế là ĐANG bị dị ứng ("didn\'t have" trái thực tế hiện tại) -> dùng "wish".',
        optionExplanations: [
          'Sai: "hope" không đi với "didn\'t have" (lùi thì trái thực tế hiện tại).',
          'Đúng: "wish + S + didn\'t have" diễn tả điều ước trái hiện tại.',
          'Sai: sai ngôi "I".',
          'Sai: sai thì.'
        ]
      },
      {
        id: 'u4-t4-q3',
        type: 'mcq',
        question: 'The doctor ______ the new ointment will clear up the skin rash within a week.',
        options: ['wishes', 'hopes', 'regrets', 'is wishing'],
        correctIndex: 1,
        explanationVi: 'Mong đợi thực tế trong tương lai ("will clear up") -> dùng "hopes".',
        optionExplanations: [
          'Sai: không dùng "wish" đi với "will".',
          'Đúng: "hopes + S + will + V" chuẩn xác.',
          'Sai: "regrets" sai nghĩa hoàn toàn.',
          'Sai: "wish" không chia tiếp diễn ở đây và không đi với "will".'
        ]
      },
      {
        id: 'u4-t4-q4',
        type: 'fill',
        question: 'Choose "wish" or "hope": "I ______ you have a safe recovery after the surgery!"',
        correctAnswer: 'hope',
        acceptableAnswers: ['hope'],
        explanationVi: 'Lời chúc thực tế ("you have") không lùi thì -> dùng "hope".',
        commonTrapVi: 'Không viết "wish" trước thì hiện tại "have".'
      },
      {
        id: 'u4-t4-q5',
        type: 'fill',
        question: 'Choose "wish" or "hope": "I ______ I had taken the preventive vaccine last month."',
        correctAnswer: 'wish',
        acceptableAnswers: ['wish'],
        explanationVi: 'Tiếc nuối điều không làm trong quá khứ ("had taken") -> dùng "wish".',
        commonTrapVi: 'Không dùng "hope" với "had taken".'
      },
      {
        id: 'u4-t4-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "My parents (A) wish that (B) my little brother (C) will eat (D) healthier food next year."',
        options: ['(A) wish that', '(B) my little brother', '(C) will eat', '(D) healthier food next year'],
        correctIndex: 0,
        explanationVi: 'Hy vọng có thật trong tương lai ("will eat ... next year") phải dùng "hope that", không dùng "wish that".',
        optionExplanations: [
          'Đúng (đây là phần sai): phải sửa "wish that" thành "hope that".',
          'Sai (phần này đúng): chủ ngữ đúng.',
          'Sai (phần này đúng khi đi với hope): "will eat" đúng.',
          'Sai (phần này đúng): cụm danh từ và thời gian đúng.'
        ]
      },
      {
        id: 'u4-t4-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "I (A) hope (B) that the clinic (C) were open (D) 24 hours a day, but it closes at 6:00 p.m."',
        options: ['(A) hope', '(B) that the clinic', '(C) were open', '(D) 24 hours a day'],
        correctIndex: 0,
        explanationVi: 'Thực tế phòng khám đóng lúc 6h ("but it closes at 6:00 p.m.") nên đây là điều trái thực tế ("were open") -> sửa "hope" thành "wish".',
        optionExplanations: [
          'Đúng (đây là phần sai): thấy "were" trái thực tế -> phải dùng "wish".',
          'Sai (phần này đúng): "that the clinic" đúng.',
          'Sai (phần này đúng khi dùng với wish): "were open" chuẩn.',
          'Sai (phần này đúng): cụm thời gian đúng.'
        ]
      },
      {
        id: 'u4-t4-q8',
        type: 'transform',
        question: 'Fix the sentence using "hope": "I wish our team passes the progress test next week." -> I ______ the progress test next week.',
        correctAnswer: 'hope our team passes',
        acceptableAnswers: ['hope our team passes', 'hope that our team passes', 'hope our team will pass', 'hope that our team will pass'],
        explanationVi: 'Mong muốn khả thi ở tương lai phải đổi "wish" sang "hope".',
        commonTrapVi: 'Không giữ "wish" trước "passes".'
      },
      {
        id: 'u4-t4-q9',
        type: 'transform',
        question: 'Choose the right verb: "It\'s raining and I don\'t have an umbrella." -> I ______ I had an umbrella right now.',
        correctAnswer: 'wish',
        acceptableAnswers: ['wish'],
        explanationVi: 'Trái thực tế ngay lúc này ("had" lùi thì) -> "wish".',
        commonTrapVi: 'Không điền "hope".'
      },
      {
        id: 'u4-t4-q10',
        type: 'completion',
        question: 'Choose the completely natural and grammatical sentence:',
        options: [
          'I hope the pharmacy still has some burn cream in stock.',
          'I wish the pharmacy still has some burn cream in stock.',
          'I hope I didn\'t throw up after eating that bad fish yesterday.',
          'I wish you will get over your cold before Friday.'
        ],
        correctIndex: 0,
        explanationVi: '"I hope the pharmacy still has..." dùng đúng "hope" + thì hiện tại cho khả năng có thật.',
        optionExplanations: [
          'Đúng: "hope" đi với động từ hiện tại "has".',
          'Sai: không dùng "wish" với động từ hiện tại "has".',
          'Sai: hối tiếc quá khứ phải dùng "wish I hadn\'t thrown up".',
          'Sai: không dùng "wish + will"; phải dùng "hope".'
        ]
      }
    ]
  }
];
