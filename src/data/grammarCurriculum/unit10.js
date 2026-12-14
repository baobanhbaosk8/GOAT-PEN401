export const UNIT_10_TOPICS = [
  {
    id: 'u10-t1',
    unitId: 10,
    order: 1,
    title: 'Prepositions of Geographical Place: On, In, Of, To',
    viSubtitle: 'Giới từ chỉ vị trí địa lý: on, in, of, to',
    explanation:
      'Với địa lý, "in" dùng cho khu vực nằm BÊN TRONG một ranh giới lớn: in Vietnam, in Hanoi, in Europe, in the north of Vietnam (bên trong miền bắc). "to" dùng cho điểm đến hoặc vị trí TÁCH Rời ngoài ranh giới: to the north of Vietnam (ở phía bắc, ngoài phạm vi Việt Nam), go to the north of the city. "on" dùng cho bề mặt/dải địa lý: on the coast, on the border, on an island, on the top of the hill. "of" dùng để chỉ quan hệ/sở hữu hoặc thành phần: the south of France (phần nam của Pháp), the mouth of the river. Cần phân biệt "in the north of" (nằm trong) và "to the north of" (nằm bên ngoài về hướng đó).',
    formulas: {
      affirmative: 'S + be/lie/extend + in/to/on/of + the + direction/place',
      negative: 'S + is not + in/to/on + ...',
      question: 'Where is + S + ? / Is + S + in/to/on + ...?'
    },
    examples: [
      {
        en: 'Hanoi is in the north of Vietnam and sits on the west bank of the Red River.',
        vi: 'Hà Nội nằm ở miền bắc Việt Nam và bờ vào bên phải sông Hồng.',
        note: 'in the north of = trong miền bắc; on the bank = bên bờ.'
      },
      {
        en: 'Japan lies to the east of Korea, across the sea.',
        vi: 'Nhật nằm ở phía đông Hàn Quốc, bên bờ biển.',
        note: 'to the east of = ở phía đông, tách ra ngoài.'
      },
      {
        en: 'The resort stretches along the coast, on a narrow strip of land between the sea and the mountains.',
        vi: 'Khu resort kéo dài dọc bờ biển, trên dải đất hẹp giữa biển và núi.',
        note: 'along the coast = dọc bờ biển; on = trên/bề mặt.'
      },
      {
        en: 'The village lies in the south of the valley, near the confluence of two streams.',
        vi: 'Ngôi làng nằm ở miền nam thung lũng, gần nơi hai con sông hợp lưu.',
        note: 'in the south of = trong miền nam; of = quan hệ/thành phần.'
      },
      {
        en: 'The museum is at the top of the hill, on a quiet street in the old town.',
        vi: 'Bảo tàng nằm ở đỉnh đồi, trên một con đường yên tĩnh trong phố cổ.',
        note: 'at the top of = ở đỉnh; on a street = trên con đường.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'Japan is in the east of Korea across the sea.',
        correct: 'Japan is to the east of Korea, across the sea.',
        explanationVi: 'Khi Nhật nằm tách rời ngoài ranh giới Hàn Quốc, dùng "to the east of", không phải "in".'
      },
      {
        wrong: 'The city is in the south of the country to the coast.',
        correct: 'The city is in the south of the country, near the coast.',
        explanationVi: '"in the south of" đã cho vị trí trong; "to the coast" không tự nhiên; dùng "near/on the coast".'
      },
      {
        wrong: 'The hotel is on the center of the city.',
        correct: 'The hotel is in the center of the city.',
        explanationVi: '"center" là khu vực trong, dùng "in the center of", không "on".'
      }
    ],
    comparison: {
      title: 'in the north of vs. to the north of',
      headers: ['Cấu trúc', 'Vị trí', 'Ví dụ', 'Ghi chú'],
      rows: [
        ['in the north of X', 'Bên trong X, phía bắc', 'in the north of Vietnam', 'Nằm trong phạm vi X.'],
        ['to the north of X', 'Bên ngoài X, phía bắc', 'to the north of Vietnam', 'Nằm tách ra về hướng bắc.'],
        ['on the coast', 'Dọc bờ biển', 'on the coast of Libya', 'Dài/bề mặt liên tiếp.'],
        ['at the airport / at the top', 'Điểm cụ thể', 'at the airport, at the top of the hill', 'Điểm rời rạc, không phải khu vực.']
      ]
    },
    summary: [
      'in the north/east/south/west of X = bên trong X.',
      'to the north/east/south/west of X = bên ngoài X về hướng đó.',
      'on the coast / on an island / on the border; at the airport / at the top.',
      'of chỉ quan hệ/thành phần: the south of France, the mouth of the river.'
    ],
    exercises: [
      {
        id: 'u10-t1-q1',
        type: 'mcq',
        question: 'Myanmar is ______ the north of Thailand, but it is not part of Thailand.',
        options: ['in', 'to', 'on', 'at'],
        correctIndex: 1,
        explanationVi: 'Myanmar nằm ngoài và phía bắc Thái Lan -> "to the north of".',
        optionExplanations: [
          'Sai: "in the north of" nghĩa là nằm trong Thái Lan.',
          'Đúng: "to the north of" nghĩa là bên ngoài về phía bắc.',
          'Sai: "on" không dùng cho quốc gia.',
          'Sai: "at" không dùng cho khu vực địa lý rộng.'
        ]
      },
      {
        id: 'u10-t1-q2',
        type: 'mcq',
        question: 'The town is ______ the coast, about twenty minutes from the airport.',
        options: ['in', 'to', 'on', 'of'],
        correctIndex: 2,
        explanationVi: 'Nằm dọc/bên bờ biển -> "on the coast".',
        optionExplanations: [
          'Sai: "in the coast" không tự nhiên.',
          'Sai: "to the coast" nghĩa là hướng về bờ, không phải bên bờ.',
          'Đúng: "on the coast" = ở bên bờ biển.',
          'Sai: "of the coast" không đúng cấu trúc.'
        ]
      },
      {
        id: 'u10-t1-q3',
        type: 'mcq',
        question: 'The summit is ______ the top of the mountain.',
        options: ['in', 'to', 'at', 'of'],
        correctIndex: 2,
        explanationVi: 'Đỉnh đồi là điểm cụ thể -> "at the top of".',
        optionExplanations: [
          'Sai: "in the top" không dùng.',
          'Sai: "to the top" dùng cho di chuyển, không cho vị trí.',
          'Đúng: "at the top of" = ở đỉnh.',
          'Sai: "of the top" không đúng.'
        ]
      },
      {
        id: 'u10-t1-q4',
        type: 'fill',
        question: 'Fill in the preposition: The island is ______ the south of the bay.',
        correctAnswer: 'in',
        acceptableAnswers: ['in'],
        explanationVi: 'Nằm trong miền nam của vịnh -> "in the south of".',
        commonTrapVi: 'Không dùng "to" nếu nằm trong.'
      },
      {
        id: 'u10-t1-q5',
        type: 'fill',
        question: 'Complete with "to": "My country is ______ the north of Vietnam, across the border."',
        correctAnswer: 'to',
        acceptableAnswers: ['to'],
        explanationVi: 'Nằm bên ngoài phía bắc -> "to the north of".',
        commonTrapVi: 'Đừng dùng "in".'
      },
      {
        id: 'u10-t1-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "The factory is (A) in (B) the north (C) of (D) the city to the river."',
        options: ['(A) in', '(B) north', '(C) of', '(D) to the river'],
        correctIndex: 3,
        explanationVi: '"in the north of the city" đã cho vị trí; "to the river" không tự nhiên ở đây -> "near the river".',
        optionExplanations: [
          'Sai (phần này đúng): "in" dùng cho khu vực trong.',
          'Sai (phần này đúng): "the north" đúng.',
          'Sai (phần này đúng): "of" nối "the north" với "the city".',
          'Đúng (phần này sai): nên dùng "near the river" hoặc "by the river".'
        ]
      },
      {
        id: 'u10-t1-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "The ship sailed (A) to (B) the north (C) of (D) the island."',
        options: ['(A) to', '(B) north', '(C) of', '(D) the island'],
        correctIndex: 0,
        explanationVi: 'Nếu tàu nằm ở phía bắc đảo thì dùng "in the north of"; "to" cho hướng đi, không cho vị trí.',
        optionExplanations: [
          'Đúng (phần này sai): vị trí dùng "in", không "to".',
          'Sai (phần này đúng): "the north" đúng.',
          'Sai (phần này đúng): "of" đúng.',
          'Sai (phần này đúng): "the island" đúng.'
        ]
      },
      {
        id: 'u10-t1-q8',
        type: 'transform',
        question: 'Rewrite with "to the north of": "The city is north of the border and outside the country. -> The city is ______ the border."',
        correctAnswer: 'to the north of',
        acceptableAnswers: ['to the north of'],
        explanationVi: 'Bên ngoài phía bắc -> "to the north of".',
        commonTrapVi: 'Không dùng "in".'
      },
      {
        id: 'u10-t1-q9',
        type: 'transform',
        question: 'Rewrite with "in the south of": "The village lies south of the lake, inside the lake area. -> The village is ______ the lake."',
        correctAnswer: 'in the south of',
        acceptableAnswers: ['in the south of'],
        explanationVi: 'Nằm trong phía nam -> "in the south of".',
        commonTrapVi: 'Không dùng "to".'
      },
      {
        id: 'u10-t1-q10',
        type: 'completion',
        question: 'Complete the sentence: "The lighthouse stands ______ the edge of the cliff."',
        options: ['at', 'in', 'to', 'on'],
        correctIndex: 0,
        explanationVi: 'Điểm cụ thể ở mép vách -> "at the edge of".',
        optionExplanations: [
          'Đúng: at the edge of = ở mép.',
          'Sai: in the edge không tự nhiên.',
          'Sai: to the edge dùng cho hướng.',
          'Sai: on the edge cũng có thể nhưng "at" tự nhiên hơn với điểm cụ thể; đề chọn "at".'
        ]
      }
    ]
  },
  {
    id: 'u10-t2',
    unitId: 10,
    order: 2,
    title: 'Warnings with Had Better',
    viSubtitle: 'Cảnh báo với "had better"',
    explanation:
      '"had better + V(bare)" dùng để cảnh báo hoặc khuyên mạnh: nếu không làm gì sẽ xảy ra hậu quả xấu. Phủ định là "had better not + V(bare)" (không dùng “hadn’t better” hay “had better to”). Có thể rút gọn "you’d better", "we’d better". "had better" không có dạng quá khứ riêng; để nói hối tiếc về hành động đã lỡ, dùng "should have + V3". Cấu trúc này mạnh hơn "should" nhưng ít trang trọng hơn "must"; thường dùng trong lời khuyên thực tế, cảnh báo sức khỏe/an toàn.',
    formulas: {
      affirmative: 'S + had better + V(bare)',
      negative: 'S + had better not + V(bare)',
      question: 'Had + S + better + V(bare)? (ít gặp; thường dùng câu khẳng định/phủ định)'
    },
    examples: [
      {
        en: 'You had better leave now, or you will miss the last train.',
        vi: 'Bạn nên đi ngay bây giờ, nếu không bạn sẽ lỡ chuyến tàu cuối.',
        note: 'had better + V(bare) + cảnh báo hậu quả.'
      },
      {
        en: 'We had better not swim here; the currents are very strong.',
        vi: 'Chúng ta nên không bơi ở đây; dòng nước rất mạnh.',
        note: 'had better not + V(bare).'
      },
      {
        en: 'The hikers had better stay on the marked trail before dark.',
        vi: 'Người leo núi nên ở trên đường đã đánh dấu trước khi trời tối.',
        note: 'had better + V(bare) trong cảnh báo ngoài trời.'
      },
      {
        en: 'I had better take an umbrella; the forecast says rain later.',
        vi: 'Mình nên lấy ô; dự báo nói trời sẽ mưa.',
        note: 'động từ "had" ở dạng quá khứ vì "had better" là cố định, không chia theo chủ ngữ.'
      },
      {
        en: 'You had better not lend him your car again.',
        vi: 'Bạn đừng cho anh ta dùng xe lại nữa.',
        note: 'phủ định "had better not + V(bare)".'
      }
    ],
    commonMistakes: [
      {
        wrong: 'You had better to leave now.',
        correct: 'You had better leave now.',
        explanationVi: 'had better + V(bare), không có "to".'
      },
      {
        wrong: 'You hadn\'t better go out alone.',
        correct: 'You had better not go out alone.',
        explanationVi: 'Phủ định đúng là "had better not + V", không dùng "hadn\'t better".'
      },
      {
        wrong: 'She should to stay home if she feels sick.',
        correct: 'She should stay home if she feels sick.',
        explanationVi: 'should + V(bare), không có "to"; đây là so sánh với had better.'
      }
    ],
    comparison: {
      title: 'had better vs. should vs. must',
      headers: ['Cấu trúc', 'Mức độ/cảnh báo', 'Ví dụ'],
      rows: [
        ['had better + V', 'Cảnh báo mạnh, có hậu quả nếu không', 'You had better wear a coat.'],
        ['should + V', 'Khuyên nhẹ, phù hợp', 'You should wear a coat.'],
        ['must + V', 'Quy định/khẳng định mạnh', 'You must wear a coat.']
      ]
    },
    summary: [
      'had better + V(bare); phủ định had better not + V(bare).',
      'Không dùng "had better to" hay "hadn\'t better".',
      'Dùng cho cảnh báo có hậu quả rõ ràng.',
      'Hối tiếc về quá khứ: should have + V3 (không phải had better).'
    ],
    exercises: [
      {
        id: 'u10-t2-q1',
        type: 'mcq',
        question: 'The trail is icy; you ______ wear boots with good grip.',
        options: ['had better', 'had better to', 'would better', 'should to'],
        correctIndex: 0,
        explanationVi: 'had better + V(bare): "had better wear".',
        optionExplanations: [
          'Đúng: had better + V(bare).',
          'Sai: không có "to" sau had better.',
          'Sai: không dùng "would better".',
          'Sai: "should to" sai.'
        ]
      },
      {
        id: 'u10-t2-q2',
        type: 'mcq',
        question: 'We ______ swim in this river; there are strong currents.',
        options: ['had better not', 'had better not to', 'don\'t better', 'had not better'],
        correctIndex: 0,
        explanationVi: 'Phủ định: had better not + V(bare).',
        optionExplanations: [
          'Đúng: had better not + V.',
          'Sai: không có "to" sau not.',
          'Sai: "don\'t better" không tồn tại.',
          'Sai: "had not better" sai.'
        ]
      },
      {
        id: 'u10-t2-q3',
        type: 'mcq',
        question: 'You look tired; you ______ go to bed early tonight.',
        options: ['had better', 'had better to', 'am better', 'are better'],
        correctIndex: 0,
        explanationVi: 'had better + V(bare): "had better go".',
        optionExplanations: [
          'Đúng: had better + V(bare).',
          'Sai: không có "to".',
          'Sai: "am better" không đúng cấu trúc.',
          'Sai: "are better" không đúng.'
        ]
      },
      {
        id: 'u10-t2-q4',
        type: 'fill',
        question: 'Fill in the correct form: You ______ not ______ (touch) the wire.',
        correctAnswer: 'had better touch',
        acceptableAnswers: ['had better touch'],
        explanationVi: 'had better not + V(bare): "had better not touch".',
        commonTrapVi: 'Không viết "to touch".'
      },
      {
        id: 'u10-t2-q5',
        type: 'fill',
        question: 'Rewrite with "had better not": "You should not lend him your car again. -> You ______ lend him your car again."',
        correctAnswer: 'had better not',
        acceptableAnswers: ['had better not'],
        explanationVi: 'Đổi lời khuyên thành cảnh báo: "had better not lend".',
        commonTrapVi: 'Không dùng "had better not to".'
      },
      {
        id: 'u10-t2-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "You (A) had better (B) to (C) leave (D) now."',
        options: ['(A) had better', '(B) to', '(C) leave', '(D) now'],
        correctIndex: 1,
        explanationVi: 'had better + V(bare); bỏ "to".',
        optionExplanations: [
          'Sai (phần này đúng): "had better" đúng.',
          'Đúng (phần này sai): bỏ "to", dùng "leave".',
          'Sai (phần này đúng): "leave" là V(bare) đúng.',
          'Sai (phần này đúng): "now" là trạng ngữ thời gian.'
        ]
      },
      {
        id: 'u10-t2-q7',
        type: 'error',
        question: "Choose the INCORRECT part: 'You hadn't (A) better (B) go (C) out (D) alone.'",
        options: ['(A) hadn\'t', '(B) better', '(C) go', '(D) out'],
        correctIndex: 0,
        explanationVi: 'Phủ định đúng là "had better not go"; không dùng "hadn\'t better".',
        optionExplanations: [
          'Đúng (phần này sai): thay bằng "had better not".',
          'Sai (phần này đúng): "better" là phần cố định.',
          'Sai (phần này đúng): "go" là V(bare) sau better.',
          'Sai (phần này đúng): "out" là trạng ngữ trạng thái.'
        ]
      },
      {
        id: 'u10-t2-q8',
        type: 'transform',
        question: 'Rewrite with "had better not": "You must not touch the wire. -> You ______ touch the wire."',
        correctAnswer: 'had better not',
        acceptableAnswers: ['had better not'],
        explanationVi: 'Cảnh báo mạnh: "had better not touch".',
        commonTrapVi: 'Không thêm "to".'
      },
      {
        id: 'u10-t2-q9',
        type: 'transform',
        question: 'Rewrite with "should have": "You stayed out in the rain and got sick. (regret) -> You ______ stay in the rain."',
        correctAnswer: 'should not have',
        acceptableAnswers: ['should not have'],
        explanationVi: 'Hối tiếc về quá khứ: "should not have stayed".',
        commonTrapVi: 'had better không dùng cho quá khứ; dùng should have + V3.'
      },
      {
        id: 'u10-t2-q10',
        type: 'completion',
        question: 'Complete the sentence: "The bridge is closed; drivers ______ take another route."',
        options: ['had better', 'had better to', 'would better', 'have better'],
        correctIndex: 0,
        explanationVi: 'had better + V(bare): "had better take".',
        optionExplanations: [
          'Đúng: had better + V(bare).',
          'Sai: không có "to".',
          'Sai: không dùng "would better".',
          'Sai: "have better" không đúng.'
        ]
      }
    ]
  },
  {
    id: 'u10-t3',
    unitId: 10,
    order: 3,
    title: 'Suggestions and Advice with Could, Should, Ought to, and Had Better',
    viSubtitle: 'Đề nghị và lời khuyên với could, should, ought to, had better',
    explanation:
      'Đây là các mức lời khuyên/đề nghị khác nhau. "should/ought to + V(bare)" là lời khuyên chung, phù hợp ở mức trung bình (ought to trang trọng hơn). "could + V(bare)" đưa ra gợi ý nhẹ nhàng/lịch sự, thường trong câu hỏi hoặc gợi ý: "You could try..." . "had better + V(bare)" cảnh báo mạnh, hàm ý hậu quả nếu không làm. Phủ định: "should not/shouldn\'t", "ought not to", "had better not". Câu hỏi: "Should I...?", "Could you...?"; "Ought I...?" ít gặp. Có thể thêm "why don\'t we..." và "how about..." để đề nghị.',
    formulas: {
      affirmative: 'S + should/ought to/could/had better + V(bare)',
      negative: 'S + should not / ought not to / had better not + V(bare)',
      question: 'Should + S + V? / Could + S + V? / Had + S + better + V?'
    },
    examples: [
      {
        en: 'You should drink more water when you have a fever.',
        vi: 'Bạn nên uống nhiều nước hơn khi sốt.',
        note: 'should + V(bare): lời khuyên chung.'
      },
      {
        en: 'You ought to apply for the scholarship before the deadline.',
        vi: 'Bạn nên nộp hồ sơ học bổng trước hạn chót.',
        note: 'ought to + V(bare): lời khuyên trang trọng.'
      },
      {
        en: 'You could take the bus if the traffic is too heavy.',
        vi: 'Bạn có thể đi xe buýt nếu giao thông quá nặng.',
        note: 'could + V(bare): gợi ý nhẹ nhàng.'
      },
      {
        en: 'You had better leave a message if the office is closed.',
        vi: 'Bạn nên để lại lời nhắn nếu văn phòng đóng cửa.',
        note: 'had better + V(bare): cảnh báo thực tế.'
      },
      {
        en: 'Should I call the doctor, or could you come to pick me up?',
        vi: 'Tôi nên gọi bác sĩ hay bạn có thể đến đón tôi?',
        note: 'câu hỏi lời khuyên/đề nghị; should + S + V, could + S + V.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'You should to drink more water.',
        correct: 'You should drink more water.',
        explanationVi: 'should + V(bare), không có "to".'
      },
      {
        wrong: 'You had better to leave early.',
        correct: 'You had better leave early.',
        explanationVi: 'had better + V(bare), không có "to".'
      },
      {
        wrong: 'You ought drinking more water.',
        correct: 'You ought to drink more water.',
        explanationVi: 'ought to + V(bare); phải có "to".'
      }
    ],
    comparison: {
      title: 'Mức độ lời khuyên: could / should / ought to / had better',
      headers: ['Cấu trúc', 'Mức độ', 'Hình thức', 'Ví dụ'],
      rows: [
        ['could', 'Gợi ý nhẹ, lịch sự', 'could + V', 'You could try this route.'],
        ['should', 'Lời khuyên chung', 'should + V', 'You should rest.'],
        ['ought to', 'Lời khuyên trang trọng', 'ought to + V', 'You ought to rest.'],
        ['had better', 'Cảnh báo mạnh', 'had better + V', 'You had better rest.']
      ]
    },
    summary: [
      'should/ought to + V(bare); ought to có "to".',
      'could + V(bare) để gợi ý nhẹ nhàng.',
      'had better + V(bare) để cảnh báo mạnh; phủ định had better not.',
      'Câu hỏi: Should I...? Could you...?',
      'Phủ định: should not, ought not to, had better not.'
    ],
    exercises: [
      {
        id: 'u10-t3-q1',
        type: 'mcq',
        question: 'You ______ see a doctor if the pain lasts more than a week.',
        options: ['should', 'should to', 'could to', 'had better to'],
        correctIndex: 0,
        explanationVi: 'should + V(bare): "should see".',
        optionExplanations: [
          'Đúng: should + V(bare).',
          'Sai: không có "to" sau should.',
          'Sai: "could to" sai.',
          'Sai: "had better to" sai.'
        ]
      },
      {
        id: 'u10-t3-q2',
        type: 'mcq',
        question: 'You ______ try the subway; it may be faster during rush hour.',
        options: ['could', 'could to', 'should to', 'had better to'],
        correctIndex: 0,
        explanationVi: 'could + V(bare) để gợi ý nhẹ nhàng.',
        optionExplanations: [
          'Đúng: could + V(bare).',
          'Sai: không có "to" sau could.',
          'Sai: "should to" sai.',
          'Sai: "had better to" sai.'
        ]
      },
      {
        id: 'u10-t3-q3',
        type: 'mcq',
        question: 'You ______ not sign that contract before you read it carefully.',
        options: ['ought', 'ought to', 'ought not to', 'ought not'],
        correctIndex: 2,
        explanationVi: 'Phủ định của ought to là "ought not to + V".',
        optionExplanations: [
          'Sai: "ought" không đứng một mình trong câu này.',
          'Sai: thiếu "not".',
          'Đúng: ought not to + V(bare).',
          'Sai: "ought not" thiếu "to".'
        ]
      },
      {
        id: 'u10-t3-q4',
        type: 'fill',
        question: 'Fill in the correct form: You ______ (leave) now or you will miss the bus.',
        correctAnswer: 'had better leave',
        acceptableAnswers: ['had better leave'],
        explanationVi: 'had better + V(bare): "had better leave".',
        commonTrapVi: 'Không viết "to leave".'
      },
      {
        id: 'u10-t3-q5',
        type: 'fill',
        question: 'Complete the question: ______ I use your phone for a minute?',
        correctAnswer: 'Could',
        acceptableAnswers: ['Could', 'Could you?'],
        explanationVi: 'Could I use...? Câu hỏi lịch sự.',
        commonTrapVi: 'Không viết "Do I could".'
      },
      {
        id: 'u10-t3-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "You (A) should (B) to (C) rest (D) today."',
        options: ['(A) should', '(B) to', '(C) rest', '(D) today'],
        correctIndex: 1,
        explanationVi: 'should + V(bare); bỏ "to".',
        optionExplanations: [
          'Sai (phần này đúng): "should" đúng.',
          'Đúng (phần này sai): bỏ "to", dùng "rest".',
          'Sai (phần này đúng): "rest" là V(bare) đúng.',
          'Sai (phần này đúng): "today" là trạng ngữ thời gian.'
        ]
      },
      {
        id: 'u10-t3-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "You (A) had (B) better to (C) leave (D) early."',
        options: ['(A) had', '(B) better to', '(C) leave', '(D) early'],
        correctIndex: 1,
        explanationVi: 'had better + V(bare); bỏ "to" sau better.',
        optionExplanations: [
          'Sai (phần này đúng): "had" là phần cố định.',
          'Đúng (phần này sai): bỏ "to", giữ "leave".',
          'Sai (phần này đúng): "leave" là V(bare) đúng.',
          'Sai (phần này đúng): "early" là trạng ngữ.'
        ]
      },
      {
        id: 'u10-t3-q8',
        type: 'transform',
        question: 'Rewrite with "ought to": "You should apply early. -> You ______ apply early."',
        correctAnswer: 'ought to',
        acceptableAnswers: ['ought to'],
        explanationVi: 'ought to + V(bare): "ought to apply".',
        commonTrapVi: 'Không dùng "ought apply".'
      },
      {
        id: 'u10-t3-q9',
        type: 'transform',
        question: 'Rewrite with "could": "You can try this method. (softer suggestion) -> You ______ try this method."',
        correctAnswer: 'could',
        acceptableAnswers: ['could'],
        explanationVi: 'could + V(bare) là gợi ý nhẹ nhàng: "could try".',
        commonTrapVi: 'Không viết "could to try".'
      },
      {
        id: 'u10-t3-q10',
        type: 'completion',
        question: 'Complete the sentence: "It is raining heavily; we ______ cancel the picnic."',
        options: ['had better', 'had better to', 'should to', 'could to'],
        correctIndex: 0,
        explanationVi: 'had better + V(bare): "had better cancel".',
        optionExplanations: [
          'Đúng: had better + V(bare).',
          'Sai: không có "to".',
          'Sai: "should to" sai.',
          'Sai: "could to" sai.'
        ]
      }
    ]
  }
];
