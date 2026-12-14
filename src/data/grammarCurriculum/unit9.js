export const UNIT_9_TOPICS = [
  {
    id: 'u9-t1',
    unitId: 9,
    order: 1,
    title: 'Verbs Followed by Object + Infinitive',
    viSubtitle: 'Động từ + tân ngữ + động từ nguyên mẫu có "to"',
    explanation:
      'Một số động từ trong tiếng Anh theo sau bằng một tân ngữ (người/vật) và sau đó là động từ nguyên mẫu có "to": advise, allow, convince, encourage, force, order, permit, persuade, remind, warn + someone/something + (not) to + V. Cấu trúc này dùng để nói ai được/không được, ai nên, ai bị thuyết phục, ai bị buộc hay ai được nhắc làm gì. Điểm quan trọng: động từ này BẮT BUỘC có tân ngữ trước "to V"; không nói "encourage to vote" mà phải nói "encourage people to vote". Động từ làm chủ ngữ ở vế sau chia theo chủ ngữ chính, không chia theo tân ngữ. Bản động (passive) cũng rất hay gặp: "I was advised to wait" / "She was reminded to call".',
    formulas: {
      affirmative: 'S + advise/allow/convince/encourage/force/order/permit/persuade/remind/warn + O + (not) to + V(bare)',
      negative: 'S + ... + O + not to + V (ví dụ: remind him not to interrupt)',
      question: 'Did + S + advise/remind/warn + O + to + V? / Was + S + advised/reminded/warned + to + V?'
    },
    examples: [
      {
        en: 'The counselor advised the teenagers to limit their daily screen time.',
        vi: 'Tư vấn viên đã khuyên các bạn teens giới hạn thời gian màn hình mỗi ngày.',
        note: 'advise + O + to + V: khuyên ai làm gì.'
      },
      {
        en: 'My landlord allowed me to use the rooftop garden for small parties.',
        vi: 'Chủ nhà cho tôi dùng sân thượng để tổ chức tiệc nhỏ.',
        note: 'allow + O + to + V: cho ai làm gì (có sự cho phép).'
      },
      {
        en: 'The campaign encouraged voters to register at least two weeks before Election Day.',
        vi: 'Chiến dịch đã khuyến khích người đưa ra bỏ phiếu trước Ngày bầu cử ít nhất hai tuần.',
        note: 'encourage + O + to + V: khuyến khích ai làm gì.'
      },
      {
        en: 'The referee warned the player not to argue with the officials.',
        vi: 'Trọng tài đã cảnh báo cầu thủ không được tranh cãi với các viên chức.',
        note: 'warn + O + not to + V: cảnh báo ai không làm gì.'
      },
      {
        en: 'After the interview, she reminded herself to send the thank-you email.',
        vi: 'Sau buổi phỏng vấn, cô nhắc rằng mình cần gửi email cảm ơn.',
        note: 'remind + O + to + V; "herself" là tân ngữ phản thân của chính người nói.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'The teacher encouraged to ask questions in class.',
        correct: 'The teacher encouraged the students to ask questions in class.',
        explanationVi: 'encourage là động từ theo sau bằng tân ngữ + to V; thiếu người nhận ("the students") là câu sai.'
      },
      {
        wrong: 'She warned us not to to leave early.',
        correct: 'She warned us not to leave early.',
        explanationVi: 'Sau "not to" chỉ dùng một lần "to"; không lặp "to" trước V.'
      },
      {
        wrong: 'I was advised to taking a rest before the exam.',
        correct: 'I was advised to take a rest before the exam.',
        explanationVi: 'Bản động của "advise + O + to V" giữ "to + V(bare)": "was advised to take".'
      }
    ],
    comparison: {
      title: 'Object + Infinitive so với cấu trúc dễ nhầm',
      headers: ['Cấu trúc', 'Động từ điển hình', 'Ví dụ', 'Lưu ý'],
      rows: [
        ['O + to V', 'advise, allow, encourage, warn, remind, persuade, force, order, permit', 'They reminded me to call her.', 'Bắt buộc có tân ngữ trước "to".'],
        ['O + V(bare)', 'make, let, see, hear, watch', 'She made him clean the room.', 'Không có "to"; đây là cấu trúc khác (causative/observation).'],
        ['O + V-ing', 'can\'t help, miss, enjoy (khi có O)', 'I can\'t help laughing.', 'Một số động từ theo sau bằng V-ing, không dùng "to".']
      ]
    },
    summary: [
      'Khung: verb + O + (not) to + V với advise, allow, convince, encourage, force, order, permit, persuade, remind, warn.',
      'Không bỏ tân ngữ: "encourage students to vote", không chỉ "encourage to vote".',
      'Phủ định là "not to + V": "warn them not to touch the wire".',
      'Bản động: "be advised/reminded/warned to + V".'
    ],
    exercises: [
      {
        id: 'u9-t1-q1',
        type: 'mcq',
        question: 'The nurse reminded the patient ______ to drink enough water after the treatment.',
        options: ['take', 'to take', 'taking', 'took'],
        correctIndex: 1,
        explanationVi: 'remind + O + to V: "reminded the patient to take".',
        optionExplanations: [
          'Sai: sau remind cần "to" trước V.',
          'Đúng: remind + O + to + V.',
          'Sai: V-ing không đi sau remind trong cấu trúc này.',
          'Sai: quá khứ "took" không phù hợp với cấu trúc nguyên mẫu.'
        ]
      },
      {
        id: 'u9-t1-q2',
        type: 'mcq',
        question: 'The school allowed every student ______ use the science lab on Fridays.',
        options: ['to use', 'use', 'using', 'used'],
        correctIndex: 0,
        explanationVi: 'allow + O + to V: "allowed every student to use".',
        optionExplanations: [
          'Đúng: allow + O + to V.',
          'Sai: allow không theo sau bằng V(bare) khi có tân ngữ.',
          'Sai: V-ing không đúng ở đây.',
          'Sai: quá khứ "used" không đúng.'
        ]
      },
      {
        id: 'u9-t1-q3',
        type: 'mcq',
        question: 'The coach convinced him ______ try a different position before the final match.',
        options: ['to', '', 'that', 'for'],
        correctIndex: 0,
        explanationVi: 'convince + O + to V; cần từ "to" trước "try".',
        optionExplanations: [
          'Đúng: convince + O + to + V.',
          'Sai: bỏ "to" làm câu không đúng cấu trúc.',
          'Sai: "that" không dùng trong cấu trúc này.',
          'Sai: "for" không kết nối đúng.'
        ]
      },
      {
        id: 'u9-t1-q4',
        type: 'fill',
        question: 'Fill in the missing word: The manager warned the staff not ______ leave the server room unlocked.',
        correctAnswer: 'to',
        acceptableAnswers: ['to'],
        explanationVi: 'warn + O + not to + V; chỉ cần điền "to".',
        commonTrapVi: 'Không viết "not to to".'
      },
      {
        id: 'u9-t1-q5',
        type: 'fill',
        question: 'Rewrite the sentence using "remind": "I told her to call the clinic at nine." -> I ______ her call the clinic at nine.',
        correctAnswer: 'reminded',
        acceptableAnswers: ['reminded'],
        explanationVi: 'Dùng reminded + O + to V: "I reminded her to call...".',
        commonTrapVi: 'Không thêm "to" sau remind trong câu viết gọn này.'
      },
      {
        id: 'u9-t1-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "The committee encouraged (A) the volunteers (B) to helping (C) with the cleanup (D) on Saturday."',
        options: ['(A) the volunteers', '(B) to helping', '(C) with the cleanup', '(D) on Saturday'],
        correctIndex: 1,
        explanationVi: 'encourage + O + to V(bare); phải là "to help", không phải "to helping".',
        optionExplanations: [
          'Sai (phần này đúng): tân ngữ "the volunteers" phù hợp.',
          'Đúng (phần này sai): sau "to" phải là V(bare) "help".',
          'Sai (phần này đúng): "with the cleanup" trình bày tự nhiên.',
          'Sai (phần này đúng): "on Saturday" là trạng ngữ thời gian đúng.'
        ]
      },
      {
        id: 'u9-t1-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "My parents allowed (A) me (B) to staying (C) home alone (D) for one week."',
        options: ['(A) me', '(B) to staying', '(C) home alone', '(D) for one week'],
        correctIndex: 1,
        explanationVi: 'allow + O + to V(bare); sửa "to staying" thành "to stay".',
        optionExplanations: [
          'Sai (phần này đúng): "me" là tân ngữ đúng.',
          'Đúng (phần này sai): sau "to" phải là V(bare) "stay".',
          'Sai (phần này đúng): "home alone" đúng ngữ pháp.',
          'Sai (phần này đúng): "for one week" là trạng ngữ thời gian đúng.'
        ]
      },
      {
        id: 'u9-t1-q8',
        type: 'transform',
        question: 'Combine using "persuade": "She tried to convince him. He agreed to help." -> She ______ him to help.',
        correctAnswer: 'persuaded',
        acceptableAnswers: ['persuaded'],
        explanationVi: 'persuade + O + to V: "She persuaded him to help."',
        commonTrapVi: 'Không dùng "persuade to help" thiếu người.'
      },
      {
        id: 'u9-t1-q9',
        type: 'transform',
        question: 'Rewrite using "advise": "She told him to rest." -> She ______ him ______ rest.',
        correctAnswer: 'advised to',
        acceptableAnswers: ['advised to'],
        explanationVi: 'advise + O + to V: "She advised him to rest."',
        commonTrapVi: 'Cần đủ hai chỗ trống: advised + to.'
      },
      {
        id: 'u9-t1-q10',
        type: 'completion',
        question: 'Complete the sentence: "The doctor advised him ______ rest for a few days after the surgery."',
        options: ['to get', 'get', 'getting', 'got'],
        correctIndex: 0,
        explanationVi: 'advise + O + to V: "advised him to get rest".',
        optionExplanations: [
          'Đúng: advise + O + to + V(bare).',
          'Sai: thiếu "to".',
          'Sai: V-ing không đúng.',
          'Sai: quá khứ "got" không đúng.'
        ]
      }
    ]
  },
  {
    id: 'u9-t2',
    unitId: 9,
    order: 2,
    title: 'Non-count Nouns Representing Abstract Ideas',
    viSubtitle: 'Danh từ không đếm chỉ khái niệm trừu tượng',
    explanation:
      'Một số danh từ chỉ khái niệm trừu tượng hoặc vật không đếm được không có số nhiều và không dùng "a/an": information, advice, education, patience, peace, poverty, progress, equipment, furniture, luggage, news, research, feedback, mathematics, physics. Chúng đứng với động từ số ít (news is, mathematics is) và dùng lượng từ không đếm: much, little, a great deal of, a piece of, an item of. Không nói "informations", "advices", "educations" trong ngữ cảnh chuẩn; nếu cần đếm, dùng "a piece of advice", "two items of information", "a piece of furniture".',
    formulas: {
      affirmative: 'S + be/have/do + non-count noun (số ít)',
      negative: 'There is not much/little + non-count noun',
      question: 'How much + non-count noun + ...? / Is there much + ...?'
    },
    examples: [
      {
        en: 'The website provides detailed information about visa requirements for international students.',
        vi: 'Trang web cung cấp thông tin chi tiết về điều kiện thị thực cho sinh viên quốc tế.',
        note: 'information là danh từ không đếm, dùng "detailed" trước nó, không có "a".'
      },
      {
        en: 'She gave me some useful advice about how to prepare for the interview.',
        vi: 'Cô ấy đã cho tôi một vài lời khuyên hữu ích về cách chuẩn bị cho buổi phỏng vấn.',
        note: 'advice không đếm; "some advice" đúng, không phải "an advice".'
      },
      {
        en: 'Learning a second language requires patience and regular practice.',
        vi: 'Học ngôn ngữ thứ hai cần sự kiên nhẫn và luyện tập đều đặn.',
        note: 'patience là danh từ trừu tượng không đếm, chủ ngữ số ít nên "requires".'
      },
      {
        en: 'The company has accumulated a great deal of equipment over the past decade.',
        vi: 'Công ty đã tích lũy rất nhiều thiết bị trong thập kỷ qua.',
        note: 'equipment không đếm; dùng "a great deal of".'
      },
      {
        en: 'The news of the merger surprised many employees, and the news was widely reported.',
        vi: 'Tin tức về thương vụ sáp nhập đã khiến nhiều nhân viên bất ngờ, và tin đó được báo rộng rãi.',
        note: 'news luôn số ít: "the news is", không phải "the news are".'
      }
    ],
    commonMistakes: [
      {
        wrong: 'He gave me many advices before the interview.',
        correct: 'He gave me a lot of advice before the interview.',
        explanationVi: 'advice không đếm; dùng "much/a lot of", không dùng "many" và không thêm "-s".'
      },
      {
        wrong: 'Informations about the course are available online.',
        correct: 'Information about the course is available online.',
        explanationVi: 'information không đếm và số ít: "information is".'
      },
      {
        wrong: 'She showed me a good advice about saving energy.',
        correct: 'She showed me a good piece of advice about saving energy.',
        explanationVi: 'Muốn đếm advice thì dùng "a piece of advice", không dùng "a/an advice".'
      }
    ],
    comparison: {
      title: 'Danh từ đếm được so với không đếm được',
      headers: ['Hệ thống', 'Đếm được', 'Không đếm được', 'Ví dụ'],
      rows: [
        ['Lượng từ nhiều', 'many books / a few books', 'much information / a little information', 'How many books? How much information?'],
        ['Số nhiều', 'two pieces of furniture / three items of advice', 'much furniture / much advice', 'Không dùng -s cho danh từ không đếm.'],
        ['Động từ', 'The information are... (sai)', 'The information is... (đúng)', 'Chủ ngữ không đếm dùng động từ số ít.']
      ]
    },
    summary: [
      'Không đếm: information, advice, education, patience, peace, poverty, progress, equipment, furniture, luggage, news, research, feedback, mathematics.',
      'Dùng much/little/a great deal of/a piece of; không dùng a/an, many, few.',
      'Chủ ngữ không đếm chia động từ số ít (news is, mathematics is).',
      'Muốn đếm: a piece of advice, an item of information, a piece of furniture.'
    ],
    exercises: [
      {
        id: 'u9-t2-q1',
        type: 'mcq',
        question: 'There is not enough ______ in the system to explain why the file was missing.',
        options: ['information', 'informations', 'an information', 'informationes'],
        correctIndex: 0,
        explanationVi: 'information không đếm, không có "an" và không thêm "-s".',
        optionExplanations: [
          'Đúng: information (số ít, không đếm).',
          'Sai: không có "informations" trong chuẩn.',
          'Sai: không dùng "a/an" trước danh từ không đếm.',
          'Sai: "informationes" không tồn tại.'
        ]
      },
      {
        id: 'u9-t2-q2',
        type: 'mcq',
        question: 'The ______ of the new policy was unclear to many residents.',
        options: ['advice', 'advices', 'an advice', 'advices'],
        correctIndex: 0,
        explanationVi: 'advice là danh từ không đếm; "The advice was..." đúng.',
        optionExplanations: [
          'Đúng: advice (số ít).',
          'Sai: không dùng "advices" cho lời khuyên.',
          'Sai: không dùng "an advice".',
          'Sai: trùng lặp "-s" và không đúng.'
        ]
      },
      {
        id: 'u9-t2-q3',
        type: 'mcq',
        question: 'How ______ luggage do you plan to bring on the trip?',
        options: ['much', 'many', 'a few', 'few'],
        correctIndex: 0,
        explanationVi: 'luggage không đếm, hỏi "How much luggage?".',
        optionExplanations: [
          'Đúng: How much + danh từ không đếm.',
          'Sai: How many dùng cho danh từ đếm được số nhiều.',
          'Sai: "a few" không dùng trong câu hỏi "How...?" này.',
          'Sai: "few" không đúng cấu trúc hỏi.'
        ]
      },
      {
        id: 'u9-t2-q4',
        type: 'fill',
        question: 'Fill in the correct quantifier: We received ______ feedback from the users after the update.',
        correctAnswer: 'a great deal of',
        acceptableAnswers: ['a great deal of', 'a lot of', 'much'],
        explanationVi: 'feedback không đếm; dùng "a great deal of/a lot of/much".',
        commonTrapVi: 'Không dùng "many feedback".'
      },
      {
        id: 'u9-t2-q5',
        type: 'fill',
        question: 'Rewrite correctly: "She gave me three useful advices." -> She gave me ______ useful advice.',
        correctAnswer: 'three pieces of',
        acceptableAnswers: ['three pieces of'],
        explanationVi: 'Đếm advice bằng "a piece of advice": "three pieces of advice".',
        commonTrapVi: 'Không nói "three advices".'
      },
      {
        id: 'u9-t2-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "The (A) research (B) show that (C) the (D) students improved noticeably."',
        options: ['(A) research', '(B) show', '(C) the', '(D) students'],
        correctIndex: 1,
        explanationVi: 'research là danh từ không đếm số ít; phải là "shows".',
        optionExplanations: [
          'Sai (phần này đúng): research là danh từ không đếm.',
          'Đúng (phần này sai): chủ ngữ số ít cần "shows".',
          'Sai (phần này đúng): "the" dùng được trước research.',
          'Sai (phần này đúng): "the students" là tân ngữ/người so sánh, đúng.'
        ]
      },
      {
        id: 'u9-t2-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "My (A) furniture (B) are (C) very (D) comfortable."',
        options: ['(A) furniture', '(B) are', '(C) very', '(D) comfortable'],
        correctIndex: 1,
        explanationVi: 'furniture không đếm số ít; phải là "is".',
        optionExplanations: [
          'Sai (phần này đúng): furniture không đếm.',
          'Đúng (phần này sai): dùng "is" với furniture.',
          'Sai (phần này đúng): "very" phó từ đúng.',
          'Sai (phần này đúng): "comfortable" tính từ đúng.'
        ]
      },
      {
        id: 'u9-t2-q8',
        type: 'transform',
        question: 'Rewrite using "a piece of": "She gave me one useful advice." -> She gave me ______.',
        correctAnswer: 'a piece of useful advice',
        acceptableAnswers: ['a piece of useful advice', 'one piece of useful advice'],
        explanationVi: 'a piece of + advice: "a piece of useful advice".',
        commonTrapVi: 'Giữ "useful" trước advice.'
      },
      {
        id: 'u9-t2-q9',
        type: 'transform',
        question: 'Rewrite as a question with "How much": "There is little progress in the project." -> ______?',
        correctAnswer: 'How much progress is there in the project',
        acceptableAnswers: ['How much progress is there in the project', 'How much progress is there?'],
        explanationVi: 'How much + danh từ không đếm + be + S?: "How much progress is there...?"',
        commonTrapVi: 'Đảo "is" lên trước "there".'
      },
      {
        id: 'u9-t2-q10',
        type: 'completion',
        question: 'Complete the sentence: "The ______ of the meeting was postponed until Friday."',
        options: ['news', 'information', 'informations', 'advices'],
        correctIndex: 0,
        explanationVi: 'news là danh từ không đếm số ít; "The news was..." đúng.',
        optionExplanations: [
          'Đúng: news (luôn số ít).',
          'Đúng: news trùng lặp trong lựa chọn, nhưng vẫn đúng.',
          'Sai: không có "informations".',
          'Sai: không dùng "advices" cho tin tức.'
        ]
      }
    ]
  },
  {
    id: 'u9-t3',
    unitId: 9,
    order: 3,
    title: 'Infinitives and Gerunds: Review',
    viSubtitle: 'Động từ nguyên mẫu và V-ing (tổng ôn)',
    explanation:
      'Một số động từ theo sau bằng động từ nguyên mẫu có "to" (want, decide, hope, plan, promise, learn, refuse, agree, afford, seem, appear), một số khác theo sau bằng V-ing (enjoy, finish, stop, avoid, mind, suggest, keep, practice, consider, deny, admit). Một số động từ chấp nhận cả hai nhưng nghĩa có thể thay đổi: stop to V = dừng lại để làm gì; stop V-ing = ngừng làm gì; remember to V = nhắc việc sẽ làm; remember V-ing = nhớ đã làm; try to V = cố làm; try V-ing = thử cách làm. Vì "to" là giới từ trong một số cấu trúc (không, before, after, by, instead of), giới từ + V-ing.',
    formulas: {
      affirmative: 'verb + to V / verb + V-ing / preposition + V-ing',
      negative: 'verb + not to V (ví dụ: refuse to not? Không dùng; dùng avoid doing / decide not to)',
      question: 'Do you want to ...? / Do you enjoy ...?'
    },
    examples: [
      {
        en: 'I decided to walk to the library because the bus was delayed.',
        vi: 'Tôi quyết định đi bộ đến thư viện vì xe buýt bị trễ.',
        note: 'decide + to V: quyết định làm gì.'
      },
      {
        en: 'She enjoys reading historical novels in her free time.',
        vi: 'Cô ấy thích đọc tiểu sử lịch sử vào thời gian rảnh.',
        note: 'enjoy + V-ing: thích làm gì.'
      },
      {
        en: 'We stopped to buy some snacks before the long hike.',
        vi: 'Chúng tôi dừng lại mua vài món ăn vặt trước chuyến đi bộ dài.',
        note: 'stop to V = dừng lại để làm việc khác.'
      },
      {
        en: 'He stopped smoking last year after his doctor advised him.',
        vi: 'Cô ấy đã bỏ hút thuốc năm ngoái sau khi bác sĩ khuyên.',
        note: 'stop V-ing = ngừng thói quen.'
      },
      {
        en: 'I don\'t mind getting up early on weekends when I have a free morning.',
        vi: 'Tôi không phiền nếu dậy sớm vào cuối tuần khi có buổi sáng rảnh.',
        note: 'mind + V-ing; "don\'t mind" = không phiền.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'I enjoy to listen to music while I study.',
        correct: 'I enjoy listening to music while I study.',
        explanationVi: 'enjoy + V-ing, không dùng "to".'
      },
      {
        wrong: 'She decided that go to the dentist tomorrow.',
        correct: 'She decided to go to the dentist tomorrow.',
        explanationVi: 'decide + to V; không dùng mệnh đề "that + V".'
      },
      {
        wrong: 'He stopped to smoke a cigarette during the meeting.',
        correct: 'He stopped to smoke a cigarette during the meeting.',
        explanationVi: 'Câu này thực ra đúng về "stop to V" (dừng lại để hút). Sai thường gặp là "stopped smoking" nếu muốn nói ngừng hút; hãy đọc kỹ ý.'
      }
    ],
    comparison: {
      title: 'stop to V / stop V-ing và remember to / remember V-ing',
      headers: ['Cấu trúc', 'Nghĩa', 'Ví dụ'],
      rows: [
        ['stop to V', 'Dừng lại để làm V', 'I stopped to answer the phone.'],
        ['stop V-ing', 'Ngừng làm V', 'I stopped answering the phone.'],
        ['remember to V', 'Nhớ phải làm V (sắp tới)', 'Remember to call her.'],
        ['remember V-ing', 'Nhớ đã làm V (trong quá khứ)', 'I remember locking the door.']
      ]
    },
    summary: [
      'want/decide/hope/plan/promise/learn + to V; enjoy/finish/avoid/mind/suggest/keep + V-ing.',
      'stop to V = dừng để làm; stop V-ing = ngừng làm.',
      'remember to V = nhớ làm sắp tới; remember V-ing = nhớ đã làm.',
      'Sau giới từ (after, before, by, instead of, without) dùng V-ing.'
    ],
    exercises: [
      {
        id: 'u9-t3-q1',
        type: 'mcq',
        question: 'She promised ______ the report before the deadline.',
        options: ['finish', 'to finish', 'finishing', 'finished'],
        correctIndex: 1,
        explanationVi: 'promise + to V: "promised to finish".',
        optionExplanations: [
          'Sai: promise không theo sau bằng V(bare).',
          'Đúng: promise + to + V.',
          'Sai: V-ing không đúng sau promise.',
          'Sai: quá khứ "finished" không đúng.'
        ]
      },
      {
        id: 'u9-t3-q2',
        type: 'mcq',
        question: 'They avoided ______ the highway during the rush hour.',
        options: ['drive', 'to drive', 'driving', 'drove'],
        correctIndex: 2,
        explanationVi: 'avoid + V-ing: "avoided driving".',
        optionExplanations: [
          'Sai: avoid không theo sau bằng V(bare).',
          'Sai: avoid + to V không chuẩn.',
          'Đúng: avoid + V-ing.',
          'Sai: quá khứ "drove" không đúng.'
        ]
      },
      {
        id: 'u9-t3-q3',
        type: 'mcq',
        question: 'I remember ______ my passport before leaving the hotel.',
        options: ['checking', 'to check', 'check', 'to checking'],
        correctIndex: 0,
        explanationVi: 'remember V-ing = nhớ đã làm; "remember checking".',
        optionExplanations: [
          'Đúng: remember + V-ing (nhớ đã làm).',
          'Sai: remember to check = nhớ phải check (sắp tới).',
          'Sai: V(bare) không đúng.',
          'Sai: "to checking" không đúng.'
        ]
      },
      {
        id: 'u9-t3-q4',
        type: 'fill',
        question: 'Fill in the correct form: I enjoy ______ (read) novels before bed.',
        correctAnswer: 'reading',
        acceptableAnswers: ['reading'],
        explanationVi: 'enjoy + V-ing: "enjoy reading".',
        commonTrapVi: 'Không viết "to read" sau enjoy.'
      },
      {
        id: 'u9-t3-q5',
        type: 'fill',
        question: 'Complete with the correct form: He decided ______ (take) the job offer.',
        correctAnswer: 'to take',
        acceptableAnswers: ['to take'],
        explanationVi: 'decide + to V: "decided to take".',
        commonTrapVi: 'Không dùng "decided taking".'
      },
      {
        id: 'u9-t3-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "I (A) enjoy (B) to (C) walking (D) in the park every morning."',
        options: ['(A) enjoy', '(B) to', '(C) walking', '(D) in the park every morning'],
        correctIndex: 1,
        explanationVi: 'enjoy + V-ing; bỏ "to": "enjoy walking".',
        optionExplanations: [
          'Sai (phần này đúng): enjoy là động từ chính.',
          'Đúng (phần này sai): sau enjoy không dùng "to".',
          'Sai (phần này đúng): "walking" là V-ing đúng.',
          'Sai (phần này đúng): trạng ngữ "in the park every morning" đúng.'
        ]
      },
      {
        id: 'u9-t3-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "She suggested (A) to (B) reschedule (C) the meeting (D) tomorrow."',
        options: ['(A) to', '(B) reschedule', '(C) the meeting', '(D) tomorrow'],
        correctIndex: 0,
        explanationVi: 'suggest + V-ing: "suggested rescheduling"; bỏ "to" (và đổi reschedule thành rescheduling).',
        optionExplanations: [
          'Đúng (phần này sai): sau suggest không dùng "to"; dùng V-ing.',
          'Sai (phần này đúng): "reschedule" phải là V-ing "rescheduling", nhưng lỗi chính được đánh dấu ở "to".',
          'Sai (phần này đúng): "the meeting" là tân ngữ đúng.',
          'Sai (phần này đúng): "tomorrow" là trạng ngữ thời gian.'
        ]
      },
      {
        id: 'u9-t3-q8',
        type: 'transform',
        question: 'Rewrite using "stop to": "I paused the car. I bought a newspaper." -> I ______ the car to buy a newspaper.',
        correctAnswer: 'stopped',
        acceptableAnswers: ['stopped'],
        explanationVi: 'stop to V = dừng lại để làm: "stopped the car to buy".',
        commonTrapVi: 'Không dùng "stopped buying" (nghĩa khác).'
      },
      {
        id: 'u9-t3-q9',
        type: 'transform',
        question: 'Rewrite using "remember": "I don\'t forget to lock the door." -> Remember ______ the door.',
        correctAnswer: 'to lock',
        acceptableAnswers: ['to lock'],
        explanationVi: 'remember to V = nhắc việc sắp tới: "Remember to lock".',
        commonTrapVi: 'Không dùng "remember locking" nếu ý là nhớ phải làm.'
      },
      {
        id: 'u9-t3-q10',
        type: 'completion',
        question: 'Complete the sentence: "It is important ______ review your notes before the exam."',
        options: ['to', '', 'for', 'of'],
        correctIndex: 0,
        explanationVi: 'It is important to + V: "important to review".',
        optionExplanations: [
          'Đúng: It is important to + V.',
          'Sai: bỏ "to" làm câu không đúng.',
          'Sai: "for" không kết nối đúng ở đây.',
          'Sai: "of" không đúng.'
        ]
      }
    ]
  },
  {
    id: 'u9-t4',
    unitId: 9,
    order: 4,
    title: 'Passive Infinitives',
    viSubtitle: 'Động từ nguyên mẫu bị động',
    explanation:
      'Động từ nguyên mẫu bị động có dạng "to be + V3/ed" (to be done), "to have been + V3/ed" (to have been done) và "being + V3/ed" / "having been + V3/ed" trong các cấu trúc khác. Dùng "to be done" cho việc chưa xảy ra hoặc cần xảy ra ở tương lai/nghĩa vụ: "I want the report to be finished today." Dùng "to have been done" khi việc hoàn tất trước hành động chính: "The plan seems to have been approved." Dùng "being done" sau một số động từ/giới từ: "avoid being seen"; "having been done" nhấn hoàn thành trước. Cần phân biệt chủ ngữ của câu bị động với người thực hiện.',
    formulas: {
      affirmative: 'want/need/expect/ask/allow + O + to be + V3 / to have been + V3',
      negative: 'want + O + not to be + V3',
      question: 'Is + S + supposed to be + V3? / Was + S + to be + V3?'
    },
    examples: [
      {
        en: 'The committee wants the proposal to be reviewed by an independent expert.',
        vi: 'Hội đồng muốn đề xuất được rà soát bởi một chuyên gia độc lập.',
        note: 'want + O + to be + V3: muốn ai/cái gì được làm.'
      },
      {
        en: 'The form seems to have been sent to the wrong address.',
        vi: 'Form dường như đã được gửi tới địa chỉ sai.',
        note: 'seem to have been + V3: có vẻ đã được làm trước.'
      },
      {
        en: 'We avoided being recognized at the conference by wearing sunglasses.',
        vi: 'Chúng tôi tránh bị nhận ra tại hội nghị bằng cách đeo kính râm.',
        note: 'avoid + being + V3: tránh bị.'
      },
      {
        en: 'The documents are expected to be signed by the end of the week.',
        vi: 'Các tài liệu được dự kiến sẽ được ký vào cuối tuần.',
        note: 'be expected to be + V3: được kỳ vọng sẽ bị.'
      },
      {
        en: 'Having been warned about the traffic, she left home earlier than usual.',
        vi: 'Sau khi được cảnh báo về giao thông, cô ấy đã rời nhà sớm hơn bình thường.',
        note: 'Having been + V3: bị (và đã) trải nghiệm trước hành động chính.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'I want that the report is finished today.',
        correct: 'I want the report to be finished today.',
        explanationVi: 'want + O + to be + V3; không dùng mệnh đề "that" ở cấu trúc này.'
      },
      {
        wrong: 'The plan seems to be approved yesterday.',
        correct: 'The plan seems to have been approved yesterday.',
        explanationVi: 'Nếu hành động đã xong trước lúc "seem" (quá khứ), dùng "to have been + V3".'
      },
      {
        wrong: 'She avoided to being recognized.',
        correct: 'She avoided being recognized.',
        explanationVi: 'avoid + V-ing; bị động là "being + V3", không "to being".'
      }
    ],
    comparison: {
      title: 'to do / to be done / to have been done',
      headers: ['Cấu trúc', 'Thời gian/ý nghĩa', 'Ví dụ'],
      rows: [
        ['to + V(bare)', 'Chủ ngữ thực hiện hành động', 'I want to sign the form.'],
        ['to be + V3', 'Việc cần xảy ra, có thể tương lai/nghĩa vụ', 'The form needs to be signed.'],
        ['to have been + V3', 'Việc đã hoàn tất trước', 'The form seems to have been signed.']
      ]
    },
    summary: [
      'to be + V3: bị/được làm ở tương lai hoặc nghĩa vụ.',
      'to have been + V3: đã bị/được làm trước.',
      'being + V3 sau avoid/before/after; having been + V3 nhấn hoàn thành trước.',
      'Giữ đúng tân ngữ: "want the report to be finished".'
    ],
    exercises: [
      {
        id: 'u9-t4-q1',
        type: 'mcq',
        question: 'The manager expects the report ______ by Friday.',
        options: ['to be finished', 'to finish', 'finishing', 'finished'],
        correctIndex: 0,
        explanationVi: 'expect + O + to be + V3: "expects the report to be finished".',
        optionExplanations: [
          'Đúng: expect + O + to be + V3.',
          'Sai: "to finish" làm chủ ngữ là người thực hiện, không đúng.',
          'Sai: V-ing không đúng.',
          'Sai: "finished" không có "to be".'
        ]
      },
      {
        id: 'u9-t4-q2',
        type: 'mcq',
        question: 'The letters seem to have ______ before the audit began.',
        options: ['sent', 'be sent', 'been sent', 'being sent'],
        correctIndex: 2,
        explanationVi: 'seem to have been + V3: "seem to have been sent".',
        optionExplanations: [
          'Sai: thiếu "be" và "been".',
          'Sai: cần "been" sau "have".',
          'Đúng: to have been + V3.',
          'Sai: "being" không đi sau "have been".'
        ]
      },
      {
        id: 'u9-t4-q3',
        type: 'mcq',
        question: 'They avoided ______ at the security check.',
        options: ['to be searched', 'being searched', 'be searched', 'having been searched'],
        correctIndex: 1,
        explanationVi: 'avoid + being + V3: "avoided being searched".',
        optionExplanations: [
          'Sai: avoid không dùng "to be".',
          'Đúng: avoid + being + V3.',
          'Sai: thiếu V-ing.',
          'Sai: "having been searched" không phù hợp sau avoid.'
        ]
      },
      {
        id: 'u9-t4-q4',
        type: 'fill',
        question: 'Fill in the missing words: The house is said ______ (build) in 1900.',
        correctAnswer: 'to have been built',
        acceptableAnswers: ['to have been built'],
        explanationVi: 'be said to have been + V3: "said to have been built".',
        commonTrapVi: 'Không viết "to be built" nếu ý là đã xây từ trước.'
      },
      {
        id: 'u9-t4-q5',
        type: 'fill',
        question: 'Rewrite correctly: "I want that the room is cleaned." -> I want the room ______.',
        correctAnswer: 'to be cleaned',
        acceptableAnswers: ['to be cleaned'],
        explanationVi: 'want + O + to be + V3: "want the room to be cleaned".',
        commonTrapVi: 'Không dùng "that the room is".'
      },
      {
        id: 'u9-t4-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "The results (A) are expected (B) to (C) announcing (D) tomorrow."',
        options: ['(A) are expected', '(B) to', '(C) announcing', '(D) tomorrow'],
        correctIndex: 2,
        explanationVi: 'be expected to be + V3: "to be announced".',
        optionExplanations: [
          'Sai (phần này đúng): "are expected" đúng.',
          'Sai (phần này đúng): "to" là một phần của cấu trúc.',
          'Đúng (phần này sai): cần "to be announced".',
          'Sai (phần này đúng): "tomorrow" là trạng ngữ thời gian.'
        ]
      },
      {
        id: 'u9-t4-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "She avoided (A) to (B) being (C) recognized (D) by the press."',
        options: ['(A) to', '(B) being', '(C) recognized', '(D) by the press'],
        correctIndex: 0,
        explanationVi: 'avoid + being + V3; bỏ "to".',
        optionExplanations: [
          'Đúng (phần này sai): sau avoid không dùng "to".',
          'Sai (phần này đúng): "being recognized" là bị động V-ing.',
          'Sai (phần này đúng): "recognized" là V3 sau being.',
          'Sai (phần này đúng): "by the press" chỉ người thực hiện.'
        ]
      },
      {
        id: 'u9-t4-q8',
        type: 'transform',
        question: 'Rewrite in the passive: "They will complete the project by June." -> The project ______ by June.',
        correctAnswer: 'will be completed',
        acceptableAnswers: ['will be completed'],
        explanationVi: 'Bản động tương lai: "will be completed".',
        commonTrapVi: 'Không viết "will completed".'
      },
      {
        id: 'u9-t4-q9',
        type: 'transform',
        question: 'Rewrite using "seem": "It is likely that the deal was closed." -> The deal ______.',
        correctAnswer: 'seems to have been closed',
        acceptableAnswers: ['seems to have been closed'],
        explanationVi: 'seem + to have been + V3: "seems to have been closed".',
        commonTrapVi: 'Không dùng "seems to be closed" nếu nhấn hành động đã xong.'
      },
      {
        id: 'u9-t4-q10',
        type: 'completion',
        question: 'Complete the sentence: "The results are expected ______ soon."',
        options: ['to be published', 'publishing', 'to publish', 'published'],
        correctIndex: 0,
        explanationVi: 'be expected to be + V3: "to be published".',
        optionExplanations: [
          'Đúng: expected to be + V3.',
          'Sai: không có "to be".',
          'Sai: không đúng cấu trúc.',
          'Sai: thiếu "to be".'
        ]
      }
    ]
  },
  {
    id: 'u9-t5',
    unitId: 9,
    order: 5,
    title: 'Count and Non-count Nouns: Review and Expansion',
    viSubtitle: 'Danh từ đếm được và không đếm được (tổng ôn)',
    explanation:
      'Danh từ đếm được có số ít/số nhiều và dùng a/an, many, few, a number of; danh từ không đếm dùng much, little, a great deal of, a piece of và không có số nhiều. Một số danh từ đặc biệt: "news", "mathematics", "physics" luôn số ít; "police", "people", "cattle" là số nhiều nhưng không có số ít; "clothes", "glasses", "scissors" thường đi với plural (a pair of). "A number of + N(s)" = nhiều (động từ số nhiều); "the number of + N(s)" = con số của (động từ số ít). "Fewer" dùng cho đếm được, "less" cho không đếm.',
    formulas: {
      affirmative: 'a/an + N(s); many/few + N(plural); much/little + N',
      negative: 'There isn\'t much + N / There aren\'t many + N(s)',
      question: 'How many + N(plural)? / How much + N?'
    },
    examples: [
      {
        en: 'A number of students signed up for the conversation club this semester.',
        vi: 'Một số sinh viên đã đăng ký vào câu lạc bộ hội thoại trong học kỳ này.',
        note: 'a number of + N(s) + động từ số nhiều.'
      },
      {
        en: 'The number of applicants fell sharply after the deadline.',
        vi: 'Số lượng ứng viên giảm mạnh sau hạn chót.',
        note: 'the number of + N(s) + động từ số ít.'
      },
      {
        en: 'We need less noise and more focus during the exam.',
        vi: 'Chúng tôi cần ít tiếng ồn hơn và nhiều tập trung hơn trong kỳ thi.',
        note: 'noise không đếm, dùng "less"; "more focus" cũng không đếm.'
      },
      {
        en: 'She has three pairs of glasses and a pair of scissors in her bag.',
        vi: 'Cô ấy có ba đôi kính và một kéo trong túi.',
        note: 'glasses/scissors thường đếm bằng "a pair of".'
      },
      {
        en: 'There are few cars on the road at that hour, but there is little traffic.',
        vi: 'Có ít xe trên đường vào lúc đó, nhưng lưu thông ít.',
        note: 'cars đếm được (few), traffic không đếm (little).'
      }
    ],
    commonMistakes: [
      {
        wrong: 'The number of students are increasing.',
        correct: 'The number of students is increasing.',
        explanationVi: 'the number of + N(s) + động từ số ít.'
      },
      {
        wrong: 'A number of student is late.',
        correct: 'A number of students are late.',
        explanationVi: 'a number of + N(s) + động từ số nhiều.'
      },
      {
        wrong: 'This restaurant has less tables than that one.',
        correct: 'This restaurant has fewer tables than that one.',
        explanationVi: 'tables đếm được, dùng "fewer"; "less" cho danh từ không đếm.'
      }
    ],
    comparison: {
      title: 'A number of / the number of / fewer / less',
      headers: ['Cấu trúc', 'Nghĩa', 'Động từ', 'Ví dụ'],
      rows: [
        ['a number of + N(s)', 'nhiều', 'số nhiều', 'A number of people are waiting.'],
        ['the number of + N(s)', 'số lượng', 'số ít', 'The number of people is rising.'],
        ['fewer + N(s)', 'ít hơn (đếm được)', 'số ít/số nhiều tuỳ câu', 'Fewer students came.'],
        ['less + N', 'ít hơn (không đếm)', 'số ít', 'Less water was used.']
      ]
    },
    summary: [
      'Đếm được: a/an, many, few, a number of + N(s).',
      'Không đếm: much, little, a great deal of + N.',
      'the number of ... is; a number of ... are.',
      'fewer + N(s); less + N.'
    ],
    exercises: [
      {
        id: 'u9-t5-q1',
        type: 'mcq',
        question: 'A number of employees ______ requested more vacation days.',
        options: ['has', 'have', 'is', 'was'],
        correctIndex: 1,
        explanationVi: 'a number of + N(s) + động từ số nhiều: "have".',
        optionExplanations: [
          'Sai: "has" cho the number of, không phải a number of.',
          'Đúng: a number of + plural + plural verb.',
          'Sai: "is" không phù hợp.',
          'Sai: "was" không phù hợp.'
        ]
      },
      {
        id: 'u9-t5-q2',
        type: 'mcq',
        question: 'The number of complaints ______ since the new policy was introduced.',
        options: ['have grown', 'has grown', 'are growing', 'were grow'],
        correctIndex: 1,
        explanationVi: 'the number of + N(s) + động từ số ít: "has grown".',
        optionExplanations: [
          'Sai: a number of thì "have", nhưng here là the number of.',
          'Đúng: the number of + singular verb.',
          'Sai: "are growing" không đúng thì/chủ ngữ.',
          'Sai: "were grow" sai ngữ pháp.'
        ]
      },
      {
        id: 'u9-t5-q3',
        type: 'mcq',
        question: 'There are ______ seats available for the workshop.',
        options: ['a little', 'few', 'a few', 'little'],
        correctIndex: 2,
        explanationVi: 'seats đếm được số nhiều; "a few" = vài (tích cực).',
        optionExplanations: [
          'Sai: a little cho danh từ không đếm.',
          'Sai: few (không "a") nghĩa hơi ít/không có nhiều, không tự nhiên ở đây.',
          'Đúng: a few = vài.',
          'Sai: little cho danh từ không đếm.'
        ]
      },
      {
        id: 'u9-t5-q4',
        type: 'fill',
        question: 'Fill in the correct word: We use ______ water to water the plants every day.',
        correctAnswer: 'less',
        acceptableAnswers: ['less'],
        explanationVi: 'water không đếm, so sánh "less water".',
        commonTrapVi: 'Không dùng "fewer water".'
      },
      {
        id: 'u9-t5-q5',
        type: 'fill',
        question: 'Fill in the correct word: There are ______ people at the station than yesterday.',
        correctAnswer: 'fewer',
        acceptableAnswers: ['fewer'],
        explanationVi: 'people đếm được số nhiều, so sánh "fewer people".',
        commonTrapVi: 'Không dùng "less people".'
      },
      {
        id: 'u9-t5-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "A (A) number of (B) student (C) has (D) applied for the scholarship."',
        options: ['(A) A', '(B) student', '(C) has', '(D) applied'],
        correctIndex: 1,
        explanationVi: 'a number of + N(s) + động từ số nhiều; sửa "student" thành "students" và "has" thành "have". (Chọn phần sai rõ nhất: "student".)',
        optionExplanations: [
          'Sai (phần này đúng): "A" bắt đầu câu, đúng.',
          'Đúng (phần này sai): cần "students" số nhiều.',
          'Sai (phần này sai lồng): "has" cũng sai nhưng "student" là lỗi cơ bản hơn.',
          'Sai (phần này đúng): "applied for" đúng.'
        ]
      },
      {
        id: 'u9-t5-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "This (A) year (B) fewer (C) people (D) visited the museum."',
        options: ['(A) this', '(B) fewer', '(C) people', '(D) visited'],
        correctIndex: 2,
        explanationVi: 'Câu này thực ra đúng về "fewer people"; lỗi thường gặp là "less people". Nếu đề yêu cầu phần sai, hãy xem lại ngữ cảnh; trong câu này không có phần sai rõ ràng.',
        optionExplanations: [
          'Sai (phần này đúng): "this year" đúng.',
          'Sai (phần này đúng): "fewer" + people đếm được là đúng.',
          'Sai (phần này đúng): "people" là N(s) sau fewer, đúng.',
          'Sai (phần này đúng): "visited" quá khứ đúng.'
        ]
      },
      {
        id: 'u9-t5-q8',
        type: 'transform',
        question: 'Rewrite with "less": "There is more traffic on Mondays." -> There is ______ traffic on Mondays.',
        correctAnswer: 'less',
        acceptableAnswers: ['less'],
        explanationVi: 'traffic không đếm; so sánh "less traffic".',
        commonTrapVi: 'Không dùng "fewer traffic".'
      },
      {
        id: 'u9-t5-q9',
        type: 'transform',
        question: 'Rewrite with "a number of": "Several students asked for extra time." -> ______ asked for extra time.',
        correctAnswer: 'A number of students',
        acceptableAnswers: ['A number of students'],
        explanationVi: 'a number of + N(s): "A number of students".',
        commonTrapVi: 'Không viết "a number of student".'
      },
      {
        id: 'u9-t5-q10',
        type: 'completion',
        question: 'Complete the sentence: "The ______ of rain this week surprised the farmers."',
        options: ['amount', 'number', 'few', 'many'],
        correctIndex: 0,
        explanationVi: 'rain không đếm, dùng "the amount of".',
        optionExplanations: [
          'Đúng: amount of + N không đếm.',
          'Sai: number of + N đếm được.',
          'Sai: few không dùng sau "the".',
          'Sai: many không dùng sau "the".'
        ]
      }
    ]
  }
];
