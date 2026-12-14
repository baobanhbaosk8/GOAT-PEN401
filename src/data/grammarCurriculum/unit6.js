export const UNIT_6_TOPICS = [
  {
    id: 'u6-t1',
    unitId: 6,
    order: 1,
    title: 'Future as Seen from the Past: Was/Were Going to and Would',
    viSubtitle: 'Tương lai nhìn từ quá khứ (was/were going to & would)',
    explanation:
      'Trong Unit 6 (Plans and Choices), khi kể về một KẾ HOẠCH, DỰ ĐỊNH hoặc LỜI HỨA trong quá khứ (thường sau đó đã thay đổi hoặc không xảy ra), ta dùng "was / were going to + V(bare)" và "would + V(bare)". Cụ thể: (1) Dùng "was / were going to + V" để nói về ý định/kế hoạch trong quá khứ (thường theo sau bởi "but..." khi kế hoạch bị hủy); (2) Dùng "would + V" trong mệnh đề danh từ đứng sau các động từ quá khứ như "thought, believed, promised, knew, said" để nói về điều ai đó tin/hứa sẽ xảy ra ở thời điểm sau đó.',
    formulas: {
      affirmative: 'S + was / were going to + V(bare)  |  S + thought / promised / knew (that) + S + would + V(bare)',
      negative: "S + wasn't / weren't going to + V(bare)  |  S + thought + S + wouldn't + V(bare)",
      question: 'Were / Was + S + going to + V(bare)?  |  Did + S + think + S + would + V(bare)?'
    },
    examples: [
      {
        en: 'I was going to apply to law school, but I decided to go into social work instead.',
        vi: 'Tôi từng định nộp đơn vào trường luật, nhưng cuối cùng lại quyết định theo ngành công tác xã hội.',
        note: '"was going to apply" diễn tả dự định trong quá khứ đã thay đổi.'
      },
      {
        en: 'They were going to launch a new startup, yet they ran out of funding.',
        vi: 'Họ từng định mở một công ty khởi nghiệp mới, nhưng lại hết vốn.',
        note: 'Chủ ngữ số nhiều "They" -> "were going to launch".'
      },
      {
        en: 'She promised she would give the job offer some serious thought.',
        vi: 'Cô ấy đã hứa sẽ suy nghĩ nghiêm túc về lời mời làm việc đó.',
        note: 'Sau động từ quá khứ "promised", tương lai "will" chuyển thành "would".'
      },
      {
        en: 'We knew that our career advisor would help us prepare for the interview.',
        vi: 'Chúng tôi biết rằng cố vấn nghề nghiệp sẽ giúp chúng tôi chuẩn bị cho buổi phỏng vấn.',
        note: 'Niềm tin trong quá khứ hướng về tương lai: "knew ... would help".'
      },
      {
        en: "He thought his parents wouldn't talk him out of changing majors.",
        vi: 'Anh ấy nghĩ rằng bố mẹ sẽ không thuyết phục anh từ bỏ việc đổi ngành.',
        note: 'Phủ định với "wouldn\'t + V(bare)".'
      }
    ],
    commonMistakes: [
      {
        wrong: 'I was going to accepted the part-time job, but the salary was too low.',
        correct: 'I was going to accept the part-time job, but the salary was too low.',
        explanationVi: 'Sau "was/were going to" luôn là động từ nguyên mẫu ("accept"), không chia quá khứ.'
      },
      {
        wrong: 'She promised me yesterday that she will send her application soon.',
        correct: 'She promised me yesterday that she would send her application soon.',
        explanationVi: 'Vì "promised" ở quá khứ, phải dùng "would send" (tương lai từ quá khứ), không dùng "will".'
      },
      {
        wrong: 'We were go to study together, but I got sick.',
        correct: 'We were going to study together, but I got sick.',
        explanationVi: 'Thiếu "-ing" ở "going"; công thức cố định là "was/were going to + V".'
      }
    ],
    comparison: {
      title: 'Phân biệt "was/were going to" và "would" (Future in the Past)',
      headers: ['Cấu trúc', 'Vị trí & Chức năng chính', 'Ví dụ'],
      rows: [
        ['was / were going to + V', 'Nêu ý định/kế hoạch trong quá khứ (thường không thành, hay đi với "but")', 'I was going to quit, but my boss raised my salary.'],
        ['would + V', 'Sau động từ quá khứ (thought, promised, knew, said) chỉ dự đoán/lời hứa tương lai lúc đó', 'He said he would keep trying.']
      ]
    },
    summary: [
      'Kế hoạch quá khứ chưa thực hiện -> "was / were going to + V(bare)".',
      'Lời hứa/suy nghĩ quá khứ hướng tới tương lai -> "promised / thought / knew + S + would + V(bare)".',
      'Sau cả hai cấu trúc đều là động từ nguyên mẫu.'
    ],
    exercises: [
      {
        id: 'u6-t1-q1',
        type: 'mcq',
        question: 'Nam ______ major in finance, but after volunteering at a clinic, he chose nursing instead.',
        options: ['is going to', 'was going to', 'will', 'would going to'],
        correctIndex: 1,
        explanationVi: 'Dự định trong quá khứ đã đổi ý -> dùng "was going to".',
        optionExplanations: [
          'Sai: sai thì hiện tại/tương lai.',
          'Đúng: "was going to + V(bare)" diễn tả kế hoạch quá khứ bị thay đổi.',
          'Sai: không dùng "will" trong bối cảnh quá khứ ("chose").',
          'Sai: không tồn tại cụm "would going to".'
        ]
      },
      {
        id: 'u6-t1-q2',
        type: 'mcq',
        question: 'My mentor told me that perseverance ______ eventually lead to better career prospects.',
        options: ['will', 'would', 'was going', 'is going to'],
        correctIndex: 1,
        explanationVi: 'Sau động từ quá khứ "told" dùng "would + V(bare)".',
        optionExplanations: [
          'Sai: không dùng "will" sau động từ tường thuật quá khứ "told".',
          'Đúng: "would lead" chuẩn Future in the Past.',
          'Sai: thiếu "to" nếu dùng "was going to".',
          'Sai: sai thì hiện tại.'
        ]
      },
      {
        id: 'u6-t1-q3',
        type: 'mcq',
        question: 'We ______ buy tickets for the career workshop, but it sold out an hour before we checked.',
        options: ['were going to', 'was going to', 'are going to', 'would to'],
        correctIndex: 0,
        explanationVi: 'Chủ ngữ số nhiều "We" + kế hoạch quá khứ bị lỡ -> "were going to".',
        optionExplanations: [
          'Đúng: "We were going to + V(bare)".',
          'Sai: "We" không đi với "was".',
          'Sai: sai thì.',
          'Sai: không có "would to".'
        ]
      },
      {
        id: 'u6-t1-q4',
        type: 'fill',
        question: 'Complete using "was/were going to": "I ______ (call) the recruiter back, but my phone battery died."',
        correctAnswer: 'was going to call',
        acceptableAnswers: ['was going to call'],
        explanationVi: 'Kế hoạch bị gián đoạn trong quá khứ với chủ ngữ "I" -> "was going to call".',
        commonTrapVi: 'Không viết "was going to called".'
      },
      {
        id: 'u6-t1-q5',
        type: 'fill',
        question: 'Complete using "would": "She knew that changing careers ______ (not / be) easy, yet she stayed confident."',
        correctAnswer: "wouldn't be",
        acceptableAnswers: ["wouldn't be", 'would not be'],
        explanationVi: 'Sau động từ quá khứ "knew", dùng "wouldn\'t be".',
        commonTrapVi: 'Không dùng "won\'t be".'
      },
      {
        id: 'u6-t1-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "Last semester, (A) my roommate (B) was going to dropped out of (C) engineering school, (D) but I talked him out of it."',
        options: ['(A) my roommate', '(B) was going to dropped out of', '(C) engineering school', '(D) but I talked him out of it'],
        correctIndex: 1,
        explanationVi: 'Sau "was going to" phải là V(bare) "drop" -> sửa thành "was going to drop out of".',
        optionExplanations: [
          'Sai (phần này đúng): chủ ngữ đúng.',
          'Đúng (đây là phần sai): không chia "-ed" trên "drop" sau "was going to".',
          'Sai (phần này đúng): cụm danh từ đúng.',
          'Sai (phần này đúng): "talked him out of it" chuẩn.'
        ]
      },
      {
        id: 'u6-t1-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "When I applied (A) for the internship, (B) I thought (C) the interview will be (D) much harder."',
        options: ['(A) for the internship', '(B) I thought', '(C) the interview will be', '(D) much harder'],
        correctIndex: 2,
        explanationVi: 'Sau "I thought" (quá khứ), phải dùng "would be", không dùng "will be".',
        optionExplanations: [
          'Sai (phần này đúng): cụm giới từ đúng.',
          'Sai (phần này đúng): quá khứ "I thought" đúng.',
          'Đúng (đây là phần sai): phải sửa "will be" thành "would be".',
          'Sai (phần này đúng): so sánh hơn "much harder" đúng.'
        ]
      },
      {
        id: 'u6-t1-q8',
        type: 'transform',
        question: 'Rewrite using "was going to": "I planned to spend less money this month, but my laptop broke." -> I ______ less money this month, but my laptop broke.',
        correctAnswer: 'was going to spend',
        acceptableAnswers: ['was going to spend'],
        explanationVi: '"planned to spend" -> "was going to spend".',
        commonTrapVi: 'Giữ nguyên mẫu "spend".'
      },
      {
        id: 'u6-t1-q9',
        type: 'transform',
        question: 'Rewrite in the past: "He promises he will exercise regularly." -> Yesterday, he promised he ______ regularly.',
        correctAnswer: 'would exercise',
        acceptableAnswers: ['would exercise'],
        explanationVi: 'Đổi "will exercise" sang tương lai trong quá khứ "would exercise".',
        commonTrapVi: 'Không viết "will exercise".'
      },
      {
        id: 'u6-t1-q10',
        type: 'completion',
        question: 'Complete naturally: "I was going to turn down the job offer, ______."',
        options: [
          'but my advisor convinced me that it would give me great experience',
          'so I will take it tomorrow',
          'but my advisor convinced me that it will give me great experience',
          'because I am going to graduate next year'
        ],
        correctIndex: 0,
        explanationVi: 'Vế sau nêu lý do đổi ý và dùng đúng "would give" sau động từ quá khứ "convinced".',
        optionExplanations: [
          'Đúng: khớp ngữ cảnh đổi ý và đúng thì "would give".',
          'Sai: sai logic kết hợp "so ... will".',
          'Sai: dùng sai "will" sau "convinced".',
          'Sai: không hợp nghĩa giải thích lý do quá khứ.'
        ]
      }
    ]
  },
  {
    id: 'u6-t2',
    unitId: 6,
    order: 2,
    title: 'Perfect Modals',
    viSubtitle: 'Động từ khiếm khuyết hoàn thành (may/might/must/could/would have + V3)',
    explanation:
      'Perfect Modals (Modal + have + V3/ed) dùng để suy đoán, đánh giá hoặc nói về khả năng của một hành động ĐÃ XẢY RA TRONG QUÁ KHỨ: (1) "must have + V3" = chắc hẳn đã (suy luận gần như chắc chắn dựa trên bằng chứng hiện tại); (2) "may / might / could have + V3" = có lẽ đã (chưa chắc chắn); (3) "could have + V3" (nghĩa khác) = đáng lẽ đã có khả năng làm nhưng thực tế KHÔNG làm; (4) "couldn\'t / can\'t have + V3" = chắc chắn không thể đã làm; (5) "would have + V3" = đáng lẽ đã làm (nếu có điều kiện khác).',
    formulas: {
      affirmative: 'S + must / may / might / could / would + have + V3/ed',
      negative: "S + must not / may not / might not / couldn't / wouldn't + have + V3/ed",
      question: 'Could / Might / Would + S + have + V3/ed?'
    },
    examples: [
      {
        en: 'Lan got the competitive internship on her first try; she must have prepared very well.',
        vi: 'Lan trúng tuyển kỳ thực tập cạnh tranh ngay lần đầu; chắc hẳn cô ấy đã chuẩn bị rất kỹ.',
        note: '"must have prepared" = suy luận chắc chắn về nguyên nhân trong quá khứ.'
      },
      {
        en: "Why didn't Nam answer the recruiter's call? He might have been in an exam.",
        vi: 'Sao Nam không nghe máy của nhà tuyển dụng nhỉ? Có lẽ lúc đó cậu ấy đang ở trong phòng thi.',
        note: '"might have been" = suy đoán chưa chắc chắn về quá khứ.'
      },
      {
        en: 'She could have gone to law school, but she chose graphic design instead.',
        vi: 'Cô ấy đáng lẽ đã có thể vào trường luật, nhưng lại chọn thiết kế đồ họa.',
        note: '"could have + V3" diễn tả một cơ hội có thật trong quá khứ nhưng người đó không chọn.'
      },
      {
        en: "Minh couldn't have dropped out of school—I just saw him registering for next semester!",
        vi: 'Chắc chắn Minh không thể bỏ học được — tôi vừa thấy cậu ấy đăng ký học kỳ sau mà!',
        note: '"couldn\'t have + V3" phủ định mạnh mẽ một suy đoán quá khứ.'
      },
      {
        en: 'I would have called you sooner, but I lost your phone number.',
        vi: 'Tôi đáng lẽ đã gọi cho bạn sớm hơn, nhưng tôi làm mất số của bạn.',
        note: '"would have + V3" nói về hành động lẽ ra đã làm trong quá khứ nếu không có trở ngại.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'She must had studied hard to pass every interview.',
        correct: 'She must have studied hard to pass every interview.',
        explanationVi: 'Sau động từ khiếm khuyết (must, might, could, would), LUÔN dùng "have" nguyên mẫu, KHÔNG bao giờ dùng "had" hay "has".'
      },
      {
        wrong: 'He might have forgot to attach his resume.',
        correct: 'He might have forgotten to attach his resume.',
        explanationVi: 'Sau "have" phải dùng phân từ II (V3: forgotten), không dùng V2 (forgot).'
      },
      {
        wrong: 'He must of missed the morning bus.',
        correct: 'He must have missed the morning bus.',
        explanationVi: 'Lỗi chính tả do nghe phát âm: phải viết là "have", tuyệt đối KHÔNG viết "of" ("must of").'
      }
    ],
    comparison: {
      title: 'Ý nghĩa các Perfect Modals thông dụng (Unit 6)',
      headers: ['Cấu trúc', 'Nghĩa quá khứ', 'Ví dụ'],
      rows: [
        ['must have + V3', 'Chắc hẳn đã (suy luận logic)', 'He looks thrilled; he must have passed.'],
        ['may / might have + V3', 'Có lẽ đã (chưa chắc)', 'She may have changed her mind.'],
        ['could have + V3', 'Có lẽ đã / Đáng lẽ có thể làm (nhưng không)', 'I could have taken that job, but I declined.'],
        ["couldn't have + V3", 'Chắc chắn không thể đã', "He couldn't have failed—he got 95%!"]
      ]
    },
    summary: [
      'Công thức chung: "Modal + have + V3/ed" (KHÔNG dùng "had", KHÔNG viết "of").',
      'Suy đoán chắc chắn quá khứ -> "must have + V3"; phủ định chắc chắn -> "couldn\'t have + V3".',
      'Cơ hội trong quá khứ nhưng không làm -> "could have + V3".'
    ],
    exercises: [
      {
        id: 'u6-t2-q1',
        type: 'mcq',
        question: 'Look at the huge smile on Linh\'s face after leaving the HR office—she ______ gotten the job!',
        options: ['must have', 'must had', 'must of', 'should have'],
        correctIndex: 0,
        explanationVi: 'Có bằng chứng rõ ("huge smile") để suy luận chắc chắn việc đã xảy ra -> "must have".',
        optionExplanations: [
          'Đúng: "must have + V3 (gotten)" chuẩn Perfect Modal.',
          'Sai: sau "must" phải dùng "have", không dùng "had".',
          'Sai: lỗi viết sai chính tả từ âm đọc "of" thay vì "have".',
          'Sai: "should have" mang nghĩa khuyên/trách, không phải suy luận từ nụ cười.'
        ]
      },
      {
        id: 'u6-t2-q2',
        type: 'mcq',
        question: 'David ______ worked at a bank for a high salary, yet he preferred teaching at a rural school.',
        options: ['must have', 'could have', 'should have', "couldn't have"],
        correctIndex: 1,
        explanationVi: 'Có khả năng/cơ hội làm việc ở ngân hàng trong quá khứ nhưng chọn không làm -> "could have".',
        optionExplanations: [
          'Sai: không phải suy đoán, vì câu nêu rõ anh ta chọn nghề khác.',
          'Đúng: "could have + V3" diễn tả lựa chọn từng khả thi trong quá khứ nhưng không làm.',
          'Sai: "should have" mang nghĩa trách móc "lẽ ra nên làm", không hợp giọng văn tôn trọng lựa chọn ở đây.',
          'Sai: ngược nghĩa.'
        ]
      },
      {
        id: 'u6-t2-q3',
        type: 'mcq',
        question: 'He ______ written this sloppy application; he is always super careful with every detail.',
        options: ['must have', "couldn't have", 'may have', 'would have'],
        correctIndex: 1,
        explanationVi: 'Dựa vào tính cách cẩn thận để khẳng định chắc chắn không thể làm -> "couldn\'t have".',
        optionExplanations: [
          'Sai: mâu thuẫn với "always super careful".',
          'Đúng: "couldn\'t have + V3" phủ định mạnh mẽ suy luận quá khứ.',
          'Sai: yếu và không khớp sự phản bác mạnh.',
          'Sai: không phải câu điều kiện quá khứ.'
        ]
      },
      {
        id: 'u6-t2-q4',
        type: 'fill',
        question: 'Complete the deduction: "No one answered the office phone. The team ______ (might / go) out for lunch."',
        correctAnswer: 'might have gone',
        acceptableAnswers: ['might have gone'],
        explanationVi: 'Suy đoán không chắc chắn về quá khứ -> "might have gone" (V3 của go là gone).',
        commonTrapVi: 'Không viết "might have went" hay "might had gone".'
      },
      {
        id: 'u6-t2-q5',
        type: 'fill',
        question: 'Complete: "I ______ (would / apply) for that scholarship too, but I missed the deadline by one day."',
        correctAnswer: 'would have applied',
        acceptableAnswers: ['would have applied'],
        explanationVi: 'Hành động lẽ ra đã làm trong quá khứ nếu không lỡ hạn -> "would have applied".',
        commonTrapVi: 'Đừng quên "have" giữa "would" và "applied".'
      },
      {
        id: 'u6-t2-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "She (A) must (B) had forgotten (C) our morning meeting because (D) she never misses appointments."',
        options: ['(A) must', '(B) had forgotten', '(C) our morning meeting because', '(D) she never misses appointments'],
        correctIndex: 1,
        explanationVi: 'Sau "must" phải dùng "have", không dùng "had" -> sửa thành "have forgotten".',
        optionExplanations: [
          'Sai (phần này đúng): modal "must" đúng.',
          'Đúng (đây là phần sai): không dùng "had" sau modal verb.',
          'Sai (phần này đúng): cụm danh từ + liên từ đúng.',
          'Sai (phần này đúng): hiện tại đơn chỉ thói quen chuẩn.'
        ]
      },
      {
        id: 'u6-t2-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "If he had asked for advice, (A) his career counselor (B) could have (C) gave him (D) better interview tips."',
        options: ['(A) his career counselor', '(B) could have', '(C) gave him', '(D) better interview tips'],
        correctIndex: 2,
        explanationVi: 'Sau "could have" phải là V3 "given", không dùng V2 "gave".',
        optionExplanations: [
          'Sai (phần này đúng): chủ ngữ đúng.',
          'Sai (phần này đúng): "could have" đúng.',
          'Đúng (đây là phần sai): phải là phân từ II "given him".',
          'Sai (phần này đúng): cụm danh từ đúng.'
        ]
      },
      {
        id: 'u6-t2-q8',
        type: 'transform',
        question: 'Rewrite using "must have": "I\'m sure he worked overtime all week." -> He ______ overtime all week.',
        correctAnswer: 'must have worked',
        acceptableAnswers: ['must have worked'],
        explanationVi: '"I\'m sure + quá khứ" chuyển thành "must have + V3/ed" -> "must have worked".',
        commonTrapVi: 'Nhớ giữ "have" nguyên mẫu.'
      },
      {
        id: 'u6-t2-q9',
        type: 'transform',
        question: 'Rewrite using "might have": "Perhaps she changed her mind about the job." -> She ______ her mind about the job.',
        correctAnswer: 'might have changed',
        acceptableAnswers: ['might have changed', 'may have changed'],
        explanationVi: '"Perhaps + quá khứ" -> "might/may have changed".',
        commonTrapVi: 'Không viết "might changed" thiếu "have".'
      },
      {
        id: 'u6-t2-q10',
        type: 'completion',
        question: 'Complete logically: "Every single seat in the job fair hall is taken, so ______."',
        options: [
          'many candidates must have arrived very early',
          'many candidates must arrived very early',
          'many candidates must had arrived early',
          'many candidates couldn\'t have come today'
        ],
        correctIndex: 0,
        explanationVi: '"must have arrived" đúng cấu trúc Perfect Modal và hợp bằng chứng phòng kín chỗ.',
        optionExplanations: [
          'Đúng: chuẩn "must have + V3/ed".',
          'Sai: thiếu "have".',
          'Sai: dùng sai "had" sau "must".',
          'Sai: trái nghĩa với thực tế hội trường kín chỗ.'
        ]
      }
    ]
  },
  {
    id: 'u6-t3',
    unitId: 6,
    order: 3,
    title: 'Expressing the Future: Review',
    viSubtitle: 'Tổng hợp các cách diễn đạt Tương lai (will, be going to, Hiện tại tiếp diễn, Hiện tại đơn)',
    explanation:
      'Trong Grammar Expander của Unit 6, bạn cần phân biệt 4 cách nói về tương lai trong tiếng Anh: (1) "Present Continuous (am/is/are + V-ing)" cho kế hoạch ĐÃ CHỐT LỊCH CỤ THỂ (thường có thời gian/địa điểm rõ như "at 9:00 a.m. tomorrow"); (2) "be going to + V" cho dự định cá nhân hoặc dự đoán có DẤU HIỆU HIỆN TẠI; (3) "will + V" cho quyết định tức thì ngay lúc nói, lời hứa, hoặc dự đoán chung; (4) "Simple Present" cho LỊCH TRÌNH CỐ ĐỊNH công cộng (giờ tàu, máy bay, lịch khai giảng).',
    formulas: {
      affirmative: 'am/is/are + V-ing (chốt lịch) | am/is/are going to + V (dự định) | will + V (tức thì/hứa) | V(s/es) (thời khóa biểu)',
      negative: "am/is/are not + V-ing | am/is/are not going to + V | won't + V | don't/doesn't + V",
      question: 'Are + S + V-ing? | Are + S + going to + V? | Will + S + V? | Does + S + V?'
    },
    examples: [
      {
        en: 'I\'m meeting the HR manager at 10:00 a.m. tomorrow for my second interview.',
        vi: 'Sáng mai lúc 10 giờ tôi sẽ gặp trưởng phòng nhân sự cho vòng phỏng vấn thứ hai.',
        note: 'Cuộc hẹn đã lên lịch cụ thể ("at 10:00 a.m. tomorrow") -> dùng Present Continuous ("am meeting").'
      },
      {
        en: 'The career fair starts at 8:30 a.m. and ends at 4:00 p.m. this Saturday.',
        vi: 'Ngày hội việc làm bắt đầu lúc 8:30 sáng và kết thúc lúc 4:00 chiều thứ Bảy này.',
        note: 'Giờ mở/đóng cửa sự kiện theo lịch trình cố định -> dùng Simple Present ("starts / ends").'
      },
      {
        en: 'This semester, I\'m going to limit screen time and get more sleep.',
        vi: 'Học kỳ này, tôi dự định sẽ hạn chế thời gian nhìn màn hình và ngủ nhiều hơn.',
        note: 'Mục tiêu/quyết tâm cá nhân -> dùng "be going to".'
      },
      {
        en: "Oh, you dropped your folder! Wait a second—I'll pick those papers up for you.",
        vi: 'Ồ, bạn làm rơi tập hồ sơ rồi! Đợi chút — tôi sẽ nhặt giúp bạn.',
        note: 'Quyết định giúp đỡ ngay tại thời điểm nói -> dùng "will".'
      },
      {
        en: "In ten years, many repetitive office jobs will require stronger digital skills.",
        vi: 'Trong 10 năm tới, nhiều công việc văn phòng lặp đi lặp lại sẽ đòi hỏi kỹ năng số tốt hơn.',
        note: 'Dự đoán chung về tương lai xa -> dùng "will".'
      }
    ],
    commonMistakes: [
      {
        wrong: 'The last train to campus is leaving at 10:15 p.m. every night.',
        correct: 'The last train to campus leaves at 10:15 p.m. every night.',
        explanationVi: 'Lịch trình tàu xe cố định dùng Hiện tại đơn ("leaves"), không dùng Hiện tại tiếp diễn.'
      },
      {
        wrong: 'A: The phone is ringing!  B: I am going to answer it.',
        correct: 'A: The phone is ringing!  B: I\'ll answer it.',
        explanationVi: 'Phản ứng bộc phát ngay lúc nói ("Tôi nghe máy cho!") dùng "will" (\'ll), không dùng "be going to".'
      },
      {
        wrong: 'Next Monday I fly to Singapore—I already bought the ticket and booked the hotel.',
        correct: 'Next Monday I\'m flying to Singapore—I already bought the ticket and booked the hotel.',
        explanationVi: 'Kế hoạch cá nhân đã đặt vé, chốt lịch xong xuôi dùng Hiện tại tiếp diễn ("I\'m flying"), tự nhiên hơn Hiện tại đơn.'
      }
    ],
    comparison: {
      title: 'Chọn thì Tương lai chuẩn theo 4 ngữ cảnh',
      headers: ['Ngữ cảnh', 'Dạng tương lai chuẩn', 'Ví dụ'],
      rows: [
        ['Thời khóa biểu / giờ tàu / lịch thi', 'Simple Present', 'The progress test begins at 8:00 a.m.'],
        ['Cuộc hẹn cá nhân đã chốt giờ/vé', 'Present Continuous', "I'm having lunch with my mentor at noon."],
        ['Dự định / mục tiêu / dấu hiệu rõ', 'be going to', "I'm going to save money this year."],
        ['Quyết định tức thì / Lời hứa', 'will', "Don't worry, I'll send the file right now."]
      ]
    },
    summary: [
      'Lịch trình cố định (tàu, máy bay, giờ thi) -> Simple Present.',
      'Kế hoạch cá nhân đã chốt lịch cụ thể -> Present Continuous.',
      'Quyết định bộc phát ngay lúc nói / lời hứa -> "will".'
    ],
    exercises: [
      {
        id: 'u6-t3-q1',
        type: 'mcq',
        question: 'According to the official timetable, the job interview seminar ______ at 9:00 a.m. sharp tomorrow.',
        options: ['begins', 'will beginning', 'is begin', 'going to begin'],
        correctIndex: 0,
        explanationVi: 'Lịch trình chính thức theo thời khóa biểu ("official timetable... at 9:00 a.m. sharp") dùng Simple Present ("begins").',
        optionExplanations: [
          'Đúng: Simple Present dùng cho lịch trình cố định tương lai.',
          'Sai: sau "will" không dùng V-ing.',
          'Sai: sai cấu trúc "is begin".',
          'Sai: thiếu động từ "is".'
        ]
      },
      {
        id: 'u6-t3-q2',
        type: 'mcq',
        question: 'A: "Oh no, I spilled coffee on my application form!"  B: "Hold on, I ______ get you a clean copy."',
        options: ["'ll", 'am going to', 'am getting', 'get'],
        correctIndex: 0,
        explanationVi: 'Phản ứng giúp đỡ tức thì ngay lúc nói -> dùng "will" (\'ll).',
        optionExplanations: [
          'Đúng: "\'ll" cho quyết định ngay thời điểm nói.',
          'Sai: "am going to" chỉ ý định có từ trước khi nói.',
          'Sai: không phải lịch hẹn đã sắp xếp trước.',
          'Sai: Hiện tại đơn không dùng cho quyết định tức thì.'
        ]
      },
      {
        id: 'u6-t3-q3',
        type: 'mcq',
        question: 'I already confirmed the time on my calendar: I ______ my career coach at 3:00 p.m. on Thursday.',
        options: ['am meeting', 'meet', 'will be meet', 'was meeting'],
        correctIndex: 0,
        explanationVi: 'Lịch hẹn cá nhân đã xác nhận giờ rõ ràng ("confirmed the time on my calendar") -> Hiện tại tiếp diễn "am meeting".',
        optionExplanations: [
          'Đúng: Present Continuous cho cuộc hẹn tương lai đã chốt.',
          'Sai: ít tự nhiên cho lịch hẹn cá nhân hơn "am meeting".',
          'Sai: sai cấu trúc bị động/tiếp diễn.',
          'Sai: sai thì quá khứ.'
        ]
      },
      {
        id: 'u6-t3-q4',
        type: 'fill',
        question: 'Use Simple Present for the schedule: "The morning express train to the industrial park ______ (depart) at 6:45 a.m."',
        correctAnswer: 'departs',
        acceptableAnswers: ['departs'],
        explanationVi: 'Giờ tàu chạy cố định dùng Hiện tại đơn "departs".',
        commonTrapVi: 'Nhớ thêm "-s" cho chủ ngữ số ít "train".'
      },
      {
        id: 'u6-t3-q5',
        type: 'fill',
        question: 'Use Present Continuous for an arrangement: "We ______ (fly) to Ho Chi Minh City tomorrow morning; here are our boarding passes."',
        correctAnswer: 'are flying',
        acceptableAnswers: ['are flying', "'re flying"],
        explanationVi: 'Đã có vé lên máy bay (sắp xếp xong) -> "are flying".',
        commonTrapVi: 'Không viết "fly".'
      },
      {
        id: 'u6-t3-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "A: Someone is knocking on the office door.  B: (A) Don\'t get up—I (B) am going to (C) open it (D) right now."',
        options: ["(A) Don't get up", '(B) am going to', '(C) open it', '(D) right now'],
        correctIndex: 1,
        explanationVi: 'Hành động tự nguyện đứng ra mở cửa ngay lúc nghe tiếng gõ phải dùng "will" (\'ll), không dùng "am going to".',
        optionExplanations: [
          'Sai (phần này đúng): câu mệnh lệnh phủ định chuẩn.',
          'Đúng (đây là phần sai): quyết định tức thì phải dùng "will / \'ll", không dùng "am going to".',
          'Sai (phần này đúng): "open it" đúng.',
          'Sai (phần này đúng): "right now" đúng.'
        ]
      },
      {
        id: 'u6-t3-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "Wait for me! (A) According to the schedule, (B) the final briefing (C) will starts (D) at 2:15 p.m."',
        options: ['(A) According to the schedule', '(B) the final briefing', '(C) will starts', '(D) at 2:15 p.m.'],
        correctIndex: 2,
        explanationVi: 'Sau "will" không bao giờ chia "-s", và với lịch trình chính thức nên dùng "starts" (hoặc "will start").',
        optionExplanations: [
          'Sai (phần này đúng): cụm giới từ đúng.',
          'Sai (phần này đúng): chủ ngữ đúng.',
          'Đúng (đây là phần sai): không viết "will starts"; sửa thành "starts" (hoặc "will start").',
          'Sai (phần này đúng): giờ giấc chuẩn.'
        ]
      },
      {
        id: 'u6-t3-q8',
        type: 'transform',
        question: 'Express this fixed arrangement using Present Continuous: "She has an appointment with her advisor at 10:00 a.m. tomorrow." -> She ______ her advisor at 10:00 a.m. tomorrow.',
        correctAnswer: 'is meeting',
        acceptableAnswers: ['is meeting', 'is seeing'],
        explanationVi: 'Cuộc hẹn đã đặt lịch -> "is meeting / is seeing".',
        commonTrapVi: 'Chia tiếp diễn "is + V-ing".'
      },
      {
        id: 'u6-t3-q9',
        type: 'transform',
        question: 'Express this spontaneous promise using "will": "I promise to call you after the interview." -> I promise I ______ after the interview.',
        correctAnswer: 'will call you',
        acceptableAnswers: ['will call you', "'ll call you"],
        explanationVi: 'Lời hứa dùng "will + V(bare)" -> "will call you".',
        commonTrapVi: 'Không dùng "am calling".'
      },
      {
        id: 'u6-t3-q10',
        type: 'completion',
        question: 'Choose the most natural continuation: "A: Have you decided how to celebrate graduation?  B: Yes! ______"',
        options: [
          "We're going to take a road trip next Friday.",
          "We take a road trip next Friday.",
          "We'll probably take a road trip, I just decided this second.",
          "Our road trip is starting every Friday."
        ],
        correctIndex: 0,
        explanationVi: 'Đã quyết định trước đó ("Yes!") nên dùng "be going to" là tự nhiên nhất.',
        optionExplanations: [
          'Đúng: kế hoạch đã quyết định sẵn dùng "We\'re going to...".',
          'Sai: không dùng Hiện tại đơn cho chuyến đi cá nhân một lần.',
          'Sai: mâu thuẫn với câu hỏi "Have you decided...?" -> "Yes!".',
          'Sai: sai nghĩa và sai thì.'
        ]
      }
    ]
  },
  {
    id: 'u6-t4',
    unitId: 6,
    order: 4,
    title: 'Future with Will and Be Going to: Review',
    viSubtitle: 'Ôn tập sâu sự khác biệt giữa Will và Be Going to',
    explanation:
      'Trong Grammar Expander Unit 6, bài thi hay xoáy sâu vào sự khác biệt giữa "will" và "be going to" ở 2 khía cạnh: (1) Kế hoạch & Quyết định: "be going to" nói về kế hoạch/quyết tâm ĐÃ CÓ TỪ TRƯỚC lúc nói; còn "will" nói về quyết định MỚI NẢY RA ngay lúc nói, lời hứa, hoặc đề nghị giúp đỡ; (2) Dự đoán (Predictions): khi có BẰNG CHỨNG RÕ RÀNG ngay trước mắt (ví dụ: nhìn thấy mây đen, thấy xe lao nhanh), ưu tiên dùng "be going to"; còn dự đoán dựa trên ý kiến/niềm tin cá nhân ("I think, I believe, probably") dùng được cả hai, nhưng "will" rất phổ biến. Lưu ý: sau "when / before / after / if" trong mệnh đề thời gian tương lai, dùng HIỆN TẠI ĐƠN, không dùng "will"!',
    formulas: {
      affirmative: 'S + will + V(bare)  |  S + am/is/are + going to + V(bare)',
      negative: "S + won't + V(bare)  |  S + am/is/are not + going to + V(bare)",
      question: 'Will + S + V(bare)?  |  Am/Is/Are + S + going to + V(bare)?'
    },
    examples: [
      {
        en: 'I\'m going to eat a healthier diet starting next week—I already bought fresh vegetables.',
        vi: 'Từ tuần sau tôi sẽ ăn uống lành mạnh hơn — tôi đã mua sẵn rau tươi rồi.',
        note: 'Có kế hoạch chuẩn bị trước ("already bought") -> dùng "am going to".'
      },
      {
        en: "Watch out! That stack of resumes is going to fall off the desk!",
        vi: 'Coi chừng! Chồng hồ sơ đó sắp rơi khỏi bàn rồi kìa!',
        note: 'Dấu hiệu trực quan ngay trước mắt -> dùng "is going to fall".'
      },
      {
        en: "I'm sure you'll make a great impression at tomorrow's interview.",
        vi: 'Tôi chắc chắn bạn sẽ tạo được ấn tượng tuyệt vời ở buổi phỏng vấn ngày mai.',
        note: 'Dự đoán dựa trên niềm tin ("I\'m sure") -> dùng "will".'
      },
      {
        en: "Don't worry about the presentation slides—I'll proofread them for you tonight.",
        vi: 'Đừng lo về slide thuyết trình — tối nay tôi sẽ soát lỗi giúp bạn.',
        note: 'Lời đề nghị giúp đỡ / lời hứa -> dùng "will" (\'ll).'
      },
      {
        en: 'When I finish my internship, I will apply for a full-time role.',
        vi: 'Khi tôi hoàn thành kỳ thực tập, tôi sẽ nộp đơn vào vị trí toàn thời gian.',
        note: 'Mệnh đề thời gian sau "When" chia Hiện tại đơn ("finish"), KHÔNG chia "will finish".'
      }
    ],
    commonMistakes: [
      {
        wrong: 'When I will graduate next June, I am going to look for a job in marketing.',
        correct: 'When I graduate next June, I am going to look for a job in marketing.',
        explanationVi: 'Trong mệnh đề thời gian bắt đầu bằng "when / before / after / as soon as", KHÔNG dùng "will"; chia Hiện tại đơn ("graduate").'
      },
      {
        wrong: 'Look at those dark clouds! It will rain in five minutes.',
        correct: 'Look at those dark clouds! It is going to rain in five minutes.',
        explanationVi: 'Có bằng chứng rõ ràng đang nhìn thấy ("Look at those dark clouds!") -> dùng "is going to".'
      },
      {
        wrong: 'A: We are out of printer paper.  B: Really? I am going to buy some right now.',
        correct: 'A: We are out of printer paper.  B: Really? I\'ll buy some right now.',
        explanationVi: '"Really?" chứng tỏ người B vừa mới biết tin và quyết định ngay lúc nói -> dùng "\'ll".'
      }
    ],
    comparison: {
      title: 'Will vs. Be Going to trong 4 tình huống hay ra thi',
      headers: ['Tình huống', 'Will', 'Be going to'],
      rows: [
        ['Quyết định ngay lúc nói', 'ĐÚNG', 'Không tự nhiên'],
        ['Kế hoạch đã định sẵn trước', 'Không tự nhiên', 'ĐÚNG'],
        ['Dự đoán có dấu hiệu ngay trước mắt', 'Không ưu tiên', 'ĐÚNG'],
        ['Mệnh đề sau When / Before / After', 'SAI (dùng Hiện tại đơn)', 'SAI (dùng Hiện tại đơn)']
      ]
    },
    summary: [
      'Quyết định tức thì / lời hứa / lời đề nghị -> "will".',
      'Kế hoạch có sẵn / dự đoán có bằng chứng trực quan -> "be going to".',
      'Sau "when, before, after, until, as soon as" nói về tương lai -> dùng HIỆN TẠI ĐƠN.'
    ],
    exercises: [
      {
        id: 'u6-t4-q1',
        type: 'mcq',
        question: 'Look at how fast that cyclist is riding toward the wet curve—he ______ slip!',
        options: ['will', 'is going to', 'slips', 'would'],
        correctIndex: 1,
        explanationVi: 'Có bằng chứng rõ ràng ngay trước mắt ("Look at how fast... wet curve") -> "is going to".',
        optionExplanations: [
          'Sai: dự đoán từ dấu hiệu nhãn tiền dùng "is going to", không dùng "will".',
          'Đúng: "is going to + V(bare)" chuẩn cho dấu hiệu trực quan.',
          'Sai: sai thì.',
          'Sai: sai nghĩa giả định.'
        ]
      },
      {
        id: 'u6-t4-q2',
        type: 'mcq',
        question: 'A: "Did you know the deadline for the scholarship was moved up to 5:00 p.m.?"  B: "No! Thanks for telling me—I ______ submit my essay right away!"',
        options: ['am going to', "'ll", 'submit', 'would'],
        correctIndex: 1,
        explanationVi: 'B vừa mới biết tin ("No! Thanks for telling me") và quyết định làm ngay -> dùng "\'ll".',
        optionExplanations: [
          'Sai: B chưa có kế hoạch từ trước vì vừa mới biết thông tin.',
          'Đúng: quyết định tức thì ngay lúc nói dùng "will / \'ll".',
          'Sai: không dùng Hiện tại đơn cho hành động sẽ làm ngay.',
          'Sai: sai thì.'
        ]
      },
      {
        id: 'u6-t4-q3',
        type: 'mcq',
        question: 'As soon as Nam ______ his final exam next Thursday, he is going to take a short vacation.',
        options: ['will finish', 'finishes', 'is going to finish', 'finished'],
        correctIndex: 1,
        explanationVi: 'Mệnh đề thời gian tương lai sau "As soon as" dùng Hiện tại đơn ("finishes"), không dùng "will".',
        optionExplanations: [
          'Sai: không dùng "will" sau liên từ thời gian "as soon as".',
          'Đúng: Hiện tại đơn "finishes" chuẩn cho mệnh đề thời gian tương lai.',
          'Sai: không dùng "be going to" trong mệnh đề "as soon as".',
          'Sai: sai thì quá khứ với "next Thursday".'
        ]
      },
      {
        id: 'u6-t4-q4',
        type: 'fill',
        question: 'Choose "will" or "am going to": "I\'ve made a New Year\'s resolution: I ______ stop procrastinating and start studying earlier."',
        correctAnswer: 'am going to',
        acceptableAnswers: ['am going to', "'m going to"],
        explanationVi: 'Quyết tâm đã đặt ra trước lúc nói -> "am going to".',
        commonTrapVi: 'Không viết "will" cho resolution đã lên kế hoạch.'
      },
      {
        id: 'u6-t4-q5',
        type: 'fill',
        question: 'Complete the time clause: "Before she ______ (choose) a career path, she will talk to several experienced mentors."',
        correctAnswer: 'chooses',
        acceptableAnswers: ['chooses'],
        explanationVi: 'Mệnh đề thời gian sau "Before" dùng Hiện tại đơn ("chooses"), dù vế chính là tương lai "will talk".',
        commonTrapVi: 'Không viết "will choose".'
      },
      {
        id: 'u6-t4-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "After (A) he will graduate (B) from university next summer, (C) he is going to apply (D) for a management trainee program."',
        options: ['(A) he will graduate', '(B) from university next summer', '(C) he is going to apply', '(D) for a management trainee program'],
        correctIndex: 0,
        explanationVi: 'Không dùng "will" sau "After" -> sửa thành "he graduates".',
        optionExplanations: [
          'Đúng (đây là phần sai): bỏ "will" trong mệnh đề thời gian; chia "graduates".',
          'Sai (phần này đúng): cụm thời gian đúng.',
          'Sai (phần này đúng): "is going to apply" cho dự định tương lai chuẩn.',
          'Sai (phần này đúng): cụm danh từ đúng.'
        ]
      },
      {
        id: 'u6-t4-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "A: My suitcase is way too heavy!  B: (A) Wait here—I (B) am going to carry (C) it upstairs (D) for you."',
        options: ['(A) Wait here', '(B) am going to carry', '(C) it upstairs', '(D) for you'],
        correctIndex: 1,
        explanationVi: 'Lời đề nghị giúp đỡ bộc phát ngay lúc nghe than phiền -> dùng "will carry" (\'ll carry).',
        optionExplanations: [
          'Sai (phần này đúng): câu mệnh lệnh đúng.',
          'Đúng (đây là phần sai): đề nghị giúp đỡ tức thì phải dùng "will / \'ll carry".',
          'Sai (phần này đúng): "it upstairs" đúng.',
          'Sai (phần này đúng): "for you" đúng.'
        ]
      },
      {
        id: 'u6-t4-q8',
        type: 'transform',
        question: 'Fix the time clause error: "When I will get my first salary, I\'ll take my parents to dinner." -> When I ______ my first salary, I\'ll take my parents to dinner.',
        correctAnswer: 'get',
        acceptableAnswers: ['get'],
        explanationVi: 'Bỏ "will" sau "When", giữ Hiện tại đơn "get".',
        commonTrapVi: 'Không viết "will get".'
      },
      {
        id: 'u6-t4-q9',
        type: 'transform',
        question: 'Express a planned intention with "going to": "She has decided to spend more time with family this year." -> She ______ more time with family this year.',
        correctAnswer: 'is going to spend',
        acceptableAnswers: ['is going to spend'],
        explanationVi: 'Ý định đã quyết -> "is going to spend".',
        commonTrapVi: 'Đừng quên động từ "is".'
      },
      {
        id: 'u6-t4-q10',
        type: 'completion',
        question: 'Complete accurately: "I need to review my resume tonight; ______."',
        options: [
          'when I finish checking the spelling, I will email it to the employer',
          'when I will finish checking the spelling, I will email it to the employer',
          'Look! I just spilled ink—I am going to print another page right this second',
          'I am going to probably get the job if I believe'
        ],
        correctIndex: 0,
        explanationVi: 'Dùng Hiện tại đơn "finish" sau "when" và "will email" ở mệnh đề chính là chuẩn xác.',
        optionExplanations: [
          'Đúng: chuẩn quy tắc mệnh đề thời gian tương lai.',
          'Sai: thừa "will" sau "when".',
          'Sai: phản ứng tức thì phải dùng "\'ll print".',
          'Sai: sai vị trí trạng từ "probably" và thiếu tân ngữ sau "believe".'
        ]
      }
    ]
  },
  {
    id: 'u6-t5',
    unitId: 6,
    order: 5,
    title: 'Should Have and Ought to Have',
    viSubtitle: 'Phê bình, hối tiếc về quá khứ với Should have và Ought to have',
    explanation:
      'Trong Grammar Expander Unit 6, "should (not) have + V3/ed" và "ought (not) to have + V3/ed" dùng để nói về một việc ĐÁNG LẼ NÊN LÀM hoặc ĐÁNG LẼ KHÔNG NÊN LÀM trong quá khứ (nhưng thực tế đã làm ngược lại). Hai cấu trúc này mang nghĩa giống hệt nhau ("lẽ ra nên / không nên"), nhưng "should have" phổ biến hơn nhiều — đặc biệt ở thể phủ định ("shouldn\'t have + V3") và câu hỏi ("Should I have + V3?"), còn "ought to have" ít dùng ở dạng phủ định hay nghi vấn.',
    formulas: {
      affirmative: 'S + should have / ought to have + V3/ed',
      negative: "S + shouldn't (should not) have + V3/ed  (hiếm dùng: ought not to have + V3/ed)",
      question: 'Should + S + have + V3/ed?'
    },
    examples: [
      {
        en: 'I should have practiced my interview answers more thoroughly yesterday.',
        vi: 'Lẽ ra hôm qua tôi nên luyện tập câu trả lời phỏng vấn kỹ càng hơn.',
        note: 'Thực tế hôm qua đã không luyện kỹ -> tự trách mình bằng "should have practiced".'
      },
      {
        en: "You shouldn't have dropped out of school without consulting your parents first.",
        vi: 'Bạn lẽ ra không nên bỏ học mà không hỏi ý kiến bố mẹ trước.',
        note: '"shouldn\'t have + V3" dùng để khuyên/phê bình việc đã lỡ làm trong quá khứ.'
      },
      {
        en: 'She ought to have given the job offer more thought before turning it down.',
        vi: 'Cô ấy lẽ ra nên suy nghĩ kỹ hơn về lời mời làm việc trước khi từ chối.',
        note: '"ought to have + V3" có nghĩa tương đương "should have + V3".'
      },
      {
        en: 'Should I have included my volunteer experience on my resume?',
        vi: 'Lẽ ra tôi có nên đưa kinh nghiệm tình nguyện vào CV không nhỉ?',
        note: 'Câu hỏi dùng "Should + S + have + V3?", không dùng "Ought...".'
      },
      {
        en: 'They should have saved more money instead of spending it all on gadgets.',
        vi: 'Lẽ ra họ nên tiết kiệm nhiều tiền hơn thay vì tiêu hết vào đồ điện tử.',
        note: 'Thực tế họ đã không tiết kiệm.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'You should had checked the application deadline earlier.',
        correct: 'You should have checked the application deadline earlier.',
        explanationVi: 'Sau "should" luôn dùng "have", KHÔNG bao giờ dùng "had".'
      },
      {
        wrong: 'He ought have apologized to the interviewer for arriving late.',
        correct: 'He ought to have apologized to the interviewer for arriving late.',
        explanationVi: '"ought" BẮT BUỘC phải có "to" trước "have" ("ought to have + V3").'
      },
      {
        wrong: "She shouldn't have went to the meeting without her notes.",
        correct: "She shouldn't have gone to the meeting without her notes.",
        explanationVi: 'Sau "have" dùng V3 ("gone"), không dùng V2 ("went").'
      }
    ],
    comparison: {
      title: 'Phân biệt Should have + V3 vs. Must have + V3',
      headers: ['Cấu trúc', 'Chức năng', 'Ví dụ & Ý nghĩa'],
      rows: [
        ['should (not) have + V3', 'Lời khuyên muộn / Tiếc nuối / Trách móc (việc đã không xảy ra như mong muốn)', 'I should have studied harder. (Thực tế: đã lười học)'],
        ['ought to have + V3', 'Giống "should have" (trang trọng hơn, có "to")', 'You ought to have backed up your files.'],
        ['must have + V3', 'Suy luận logic chắc chắn việc đã xảy ra', 'He got 100%; he must have studied hard. (Thực tế: đã học rất chăm)']
      ]
    },
    summary: [
      '"should (not) have + V3/ed" = "ought to have + V3/ed" = lẽ ra (không) nên làm gì trong quá khứ.',
      '"ought" luôn đi với "to" ("ought to have"), còn "should" KHÔNG đi với "to".',
      'Phân biệt rõ "should have + V3" (tiếc nuối) với "must have + V3" (suy đoán chắc chắn).'
    ],
    exercises: [
      {
        id: 'u6-t5-q1',
        type: 'mcq',
        question: 'Minh failed the driving test because he didn\'t practice parallel parking. He ______ practiced more.',
        options: ['should have', 'must have', 'ought have', 'should had'],
        correctIndex: 0,
        explanationVi: 'Lời khuyên muộn/tiếc nuối về việc đáng lẽ nên làm (nhưng đã không làm) -> "should have".',
        optionExplanations: [
          'Đúng: "should have + V3" diễn tả điều lẽ ra nên làm.',
          'Sai: "must have" nghĩa là chắc hẳn đã luyện nhiều (mâu thuẫn với "didn\'t practice").',
          'Sai: "ought" thiếu "to".',
          'Sai: sau "should" không dùng "had".'
        ]
      },
      {
        id: 'u6-t5-q2',
        type: 'mcq',
        question: 'I made a careless mistake on my resume. I ______ proofread it carefully before clicking send.',
        options: ['ought to have', 'ought have', 'should to have', 'must to have'],
        correctIndex: 0,
        explanationVi: '"ought to have + V3 (proofread)" chuẩn cấu trúc và khớp nghĩa tiếc nuối.',
        optionExplanations: [
          'Đúng: "ought to have" có đủ "to".',
          'Sai: thiếu "to" sau "ought".',
          'Sai: không dùng "to" sau "should".',
          'Sai: không dùng "to" sau "must" và sai nghĩa.'
        ]
      },
      {
        id: 'u6-t5-q3',
        type: 'mcq',
        question: 'You ______ spent all your savings on that luxury phone; now you can\'t pay your tuition!',
        options: ['should have', "shouldn't have", "mustn't have", "couldn't have"],
        correctIndex: 1,
        explanationVi: 'Phê bình việc đáng lẽ KHÔNG nên làm trong quá khứ -> "shouldn\'t have".',
        optionExplanations: [
          'Sai: ngược nghĩa (không lẽ khuyên nên tiêu hết tiền!).',
          'Đúng: "shouldn\'t have + V3" = lẽ ra không nên làm.',
          'Sai: không dùng "mustn\'t have" để trách móc.',
          'Sai: "couldn\'t have" nghĩa là chắc chắn không thể đã tiêu (trái thực tế câu sau).'
        ]
      },
      {
        id: 'u6-t5-q4',
        type: 'fill',
        question: 'Complete the regret: "We arrived too late for the interview. We ______ (should / leave) home thirty minutes earlier."',
        correctAnswer: 'should have left',
        acceptableAnswers: ['should have left'],
        explanationVi: '"should have + V3 (left)".',
        commonTrapVi: 'Không viết "should had left" hoặc "should leave".'
      },
      {
        id: 'u6-t5-q5',
        type: 'fill',
        question: 'Complete using "ought": "Lan ______ (ought / ask) her advisor before changing her major."',
        correctAnswer: 'ought to have asked',
        acceptableAnswers: ['ought to have asked'],
        explanationVi: '"ought to have + V3 (asked)".',
        commonTrapVi: 'Đừng quên "to" trước "have".'
      },
      {
        id: 'u6-t5-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "He (A) shouldn\'t (B) have broke (C) the news to his parents (D) by text message."',
        options: ["(A) shouldn't", '(B) have broke', '(C) the news to his parents', '(D) by text message'],
        correctIndex: 1,
        explanationVi: 'V3 của "break" là "broken" (broke là V2) -> sửa thành "have broken".',
        optionExplanations: [
          'Sai (phần này đúng): "shouldn\'t" đúng.',
          'Đúng (đây là phần sai): dùng sai V2 "broke"; phải là "have broken".',
          'Sai (phần này đúng): thành ngữ "break the news to someone" chuẩn.',
          'Sai (phần này đúng): cụm giới từ đúng.'
        ]
      },
      {
        id: 'u6-t5-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "They (A) ought have (B) researched the company\'s qualifications (C) before attending (D) the job interview."',
        options: ['(A) ought have', "(B) researched the company's qualifications", '(C) before attending', '(D) the job interview'],
        correctIndex: 0,
        explanationVi: '"ought" luôn phải đi với "to" -> sửa thành "ought to have".',
        optionExplanations: [
          'Đúng (đây là phần sai): thiếu "to" giữa "ought" và "have".',
          'Sai (phần này đúng): phân từ II "researched" chuẩn.',
          'Sai (phần này đúng): "before + V-ing" đúng.',
          'Sai (phần này đúng): cụm danh từ đúng.'
        ]
      },
      {
        id: 'u6-t5-q8',
        type: 'transform',
        question: 'Rewrite using "should have": "It was a mistake for me not to get more sleep last night." -> I ______ more sleep last night.',
        correctAnswer: 'should have gotten',
        acceptableAnswers: ['should have gotten', 'should have got'],
        explanationVi: 'Lẽ ra nên ngủ nhiều hơn -> "should have gotten" (chuẩn Anh Mỹ).',
        commonTrapVi: 'Không viết "should get".'
      },
      {
        id: 'u6-t5-q9',
        type: 'transform',
        question: 'Rewrite using "shouldn\'t have": "It was a bad idea for him to lose heart after one setback." -> He ______ after one setback.',
        correctAnswer: "shouldn't have lost heart",
        acceptableAnswers: ["shouldn't have lost heart", 'should not have lost heart'],
        explanationVi: 'V3 của "lose" là "lost" -> "shouldn\'t have lost heart".',
        commonTrapVi: 'Giữ nguyên cụm thành ngữ "lost heart".'
      },
      {
        id: 'u6-t5-q10',
        type: 'completion',
        question: 'Complete accurately: "I missed the morning train to the internship fair; ______."',
        options: [
          'I ought to have set two alarms last night',
          'I ought have set two alarms last night',
          'I should had set two alarms last night',
          'I mustn\'t have set two alarms last night'
        ],
        correctIndex: 0,
        explanationVi: '"ought to have set" chuẩn cấu trúc và diễn đạt đúng sự tự trách.',
        optionExplanations: [
          'Đúng: đủ "ought to have + V3 (set)".',
          'Sai: thiếu "to" sau "ought".',
          'Sai: dùng sai "had" sau "should".',
          'Sai: sai cấu trúc và nghĩa.'
        ]
      }
    ]
  },
  {
    id: 'u6-t6',
    unitId: 6,
    order: 6,
    title: 'Wish + Past Perfect',
    viSubtitle: 'Câu điều ước với Quá khứ hoàn thành (tiếc nuối lựa chọn trong quá khứ)',
    explanation:
      'Trong Grammar Expander Unit 6 (Plans and Choices), "wish + Past Perfect (had / hadn\'t + V3/ed)" tập trung vào việc bày tỏ SỰ HỐI TIẾC SÂU SẮC về những quyết định nghề nghiệp, học tập hoặc thói quen ĐÃ QUA KHÔNG THỂ SỬA LẠI ĐƯỢC (ví dụ: ước gì mình đã học chăm hơn, ước gì mình đã không bỏ việc). Quy tắc ngược chiều thực tế: Nếu trong quá khứ bạn KHÔNG làm (tiếc) -> dùng "wish + S + had + V3"; Nếu trong quá khứ bạn ĐÃ LỠ LÀM (hối hận) -> dùng "wish + S + hadn\'t + V3".',
    formulas: {
      affirmative: 'S + wish(es) + (that) + S + had + V3/ed (Thực tế quá khứ là KHÔNG làm)',
      negative: "S + wish(es) + (that) + S + hadn't + V3/ed (Thực tế quá khứ là ĐÃ lỡ làm)",
      question: 'Do you ever wish + (that) + S + had (not) + V3/ed?'
    },
    examples: [
      {
        en: 'I wish I had mulled the job offer over for a few more days before saying no.',
        vi: 'Ước gì tôi đã cân nhắc kỹ lời mời làm việc thêm vài ngày trước khi từ chối.',
        note: 'Thực tế: đã từ chối vội (không cân nhắc kỹ) -> dùng khẳng định "had mulled".'
      },
      {
        en: "He wishes he hadn't listened to the friends who talked him out of studying medicine.",
        vi: 'Anh ấy ước gì mình đã không nghe những người bạn đã khuyên anh từ bỏ ngành y.',
        note: 'Thực tế: đã lỡ nghe theo -> dùng phủ định "hadn\'t listened".'
      },
      {
        en: 'Do you ever wish you had gained more practical experience during college?',
        vi: 'Bạn có bao giờ ước rằng hồi đại học mình đã tích lũy nhiều kinh nghiệm thực tế hơn không?',
        note: 'Câu hỏi về trải nghiệm đã qua dùng "wish + had + V3".'
      },
      {
        en: "She wishes she hadn't procrastinated on her internship application.",
        vi: 'Cô ấy ước mình đã không chần chừ với đơn xin thực tập.',
        note: 'Chủ ngữ "She" chia "wishes" ở hiện tại; vế sau lùi về Quá khứ hoàn thành "hadn\'t procrastinated".'
      },
      {
        en: 'Looking back, they wish they had saved half of their first year\'s income.',
        vi: 'Nhìn lại thì họ ước gì mình đã tiết kiệm một nửa thu nhập năm đầu tiên.',
        note: 'Nhấn mạnh việc nhìn lại lựa chọn quá khứ ("Looking back...").'
      }
    ],
    commonMistakes: [
      {
        wrong: 'I wish I studied harder for last month\'s qualification exam.',
        correct: 'I wish I had studied harder for last month\'s qualification exam.',
        explanationVi: 'Sự kiện "last month" đã kết thúc trong quá khứ -> BẮT BUỘC dùng Past Perfect ("had studied"), không dùng Quá khứ đơn ("studied").'
      },
      {
        wrong: "She wishes she wouldn't have quit her first job so quickly.",
        correct: "She wishes she hadn't quit her first job so quickly.",
        explanationVi: 'Không dùng "would(n\'t) have" trong mệnh đề ngay sau "wish"; phải dùng "hadn\'t + V3".'
      },
      {
        wrong: 'He wish he had chosen a different career path ten years ago.',
        correct: 'He wishes he had chosen a different career path ten years ago.',
        explanationVi: 'Đừng quên chia động từ chính "wishes" theo chủ ngữ số ít "He".'
      }
    ],
    comparison: {
      title: 'Hai cách diễn đạt cùng một sự hối tiếc quá khứ (Unit 6)',
      headers: ['Cách 1: Wish + Past Perfect', 'Cách 2: Should (not) have + V3', 'Thực tế quá khứ'],
      rows: [
        ['I wish I had kept trying.', 'I should have kept trying.', 'Tôi đã bỏ cuộc (không cố gắng tiếp).'],
        ["I wish I hadn't quit.", "I shouldn't have quit.", 'Tôi đã lỡ nghỉ việc.']
      ]
    },
    summary: [
      'Tiếc việc KHÔNG làm trong quá khứ -> "wish + S + had + V3/ed".',
      'Hối hận việc ĐÃ LỠ làm trong quá khứ -> "wish + S + hadn\'t + V3/ed".',
      'Không dùng Quá khứ đơn và không dùng "would have" sau "wish" cho sự việc đã qua.'
    ],
    exercises: [
      {
        id: 'u6-t6-q1',
        type: 'mcq',
        question: 'Minh feels stuck in his current job and wishes he ______ into social work after graduating.',
        options: ['went', 'had gone', 'would have gone', 'goes'],
        correctIndex: 1,
        explanationVi: 'Hối tiếc quyết định sau tốt nghiệp trong quá khứ -> dùng Past Perfect "had gone".',
        optionExplanations: [
          'Sai: Quá khứ đơn chỉ dùng cho ước hiện tại, không dùng cho lựa chọn quá khứ.',
          'Đúng: "had gone" chuẩn Wish + Past Perfect.',
          'Sai: không dùng "would have" sau "wish".',
          'Sai: không dùng Hiện tại đơn sau "wish".'
        ]
      },
      {
        id: 'u6-t6-q2',
        type: 'mcq',
        question: 'I ______ I hadn\'t spent so much money on unnecessary subscriptions last year.',
        options: ['hope', 'wish', 'should', 'am wishing'],
        correctIndex: 1,
        explanationVi: 'Tiếc nuối quá khứ đi với "hadn\'t spent" -> dùng "wish".',
        optionExplanations: [
          'Sai: "hope" không đi với Past Perfect để hối tiếc chuyện đã qua.',
          'Đúng: "I wish I hadn\'t spent..." chuẩn.',
          'Sai: sai cấu trúc.',
          'Sai: "wish" ở đây dùng Hiện tại đơn, không chia tiếp diễn.'
        ]
      },
      {
        id: 'u6-t6-q3',
        type: 'mcq',
        question: 'Now that the deadline has passed, she wishes she ______ her mentor\'s advice earlier.',
        options: ['had taken', 'has taken', 'took', 'would take'],
        correctIndex: 0,
        explanationVi: 'Hạn đã qua ("deadline has passed") -> tiếc chuyện quá khứ dùng "had taken".',
        optionExplanations: [
          'Đúng: Past Perfect "had taken".',
          'Sai: không dùng Hiện tại hoàn thành sau "wish".',
          'Sai: không dùng Quá khứ đơn cho việc đã qua hẳn.',
          'Sai: không dùng "would take" cho việc đã qua.'
        ]
      },
      {
        id: 'u6-t6-q4',
        type: 'fill',
        question: 'Complete the past regret: "He didn\'t prepare for the interview. He wishes he ______ (prepare) better."',
        correctAnswer: 'had prepared',
        acceptableAnswers: ['had prepared'],
        explanationVi: 'Thực tế không chuẩn bị -> ước khẳng định dùng "had prepared".',
        commonTrapVi: 'Không viết mỗi "prepared".'
      },
      {
        id: 'u6-t6-q5',
        type: 'fill',
        question: 'Complete the past regret: "They gave up too soon. Now they wish they ______ (not / give up)."',
        correctAnswer: "hadn't given up",
        acceptableAnswers: ["hadn't given up", 'had not given up'],
        explanationVi: 'Thực tế đã bỏ cuộc -> ước phủ định dùng "hadn\'t given up" (V3 của give là given).',
        commonTrapVi: 'Không viết "hadn\'t gave up".'
      },
      {
        id: 'u6-t6-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "Looking back on her twenties, (A) she (B) wishes she (C) would have traveled (D) more before starting a full-time career."',
        options: ['(A) she', '(B) wishes she', '(C) would have traveled', '(D) more before starting a full-time career'],
        correctIndex: 2,
        explanationVi: 'Không dùng "would have" ngay sau "wish" -> sửa thành "had traveled".',
        optionExplanations: [
          'Sai (phần này đúng): chủ ngữ đúng.',
          'Sai (phần này đúng): chia "wishes" đúng.',
          'Đúng (đây là phần sai): sau "wish" phải dùng Past Perfect "had traveled", không dùng "would have".',
          'Sai (phần này đúng): "before + V-ing" đúng.'
        ]
      },
      {
        id: 'u6-t6-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "I really (A) wish I (B) didn\'t change (C) my mind about that job offer (D) two months ago."',
        options: ['(A) wish I', "(B) didn't change", '(C) my mind about that job offer', '(D) two months ago'],
        correctIndex: 1,
        explanationVi: 'Có mốc "two months ago" -> phải lùi xuống Past Perfect "hadn\'t changed".',
        optionExplanations: [
          'Sai (phần này đúng): "wish I" đúng.',
          'Đúng (đây là phần sai): phải dùng "hadn\'t changed".',
          'Sai (phần này đúng): cụm danh từ đúng.',
          'Sai (phần này đúng): mốc quá khứ đúng.'
        ]
      },
      {
        id: 'u6-t6-q8',
        type: 'transform',
        question: 'Rewrite using "wish": "I didn\'t stick to my resolution." -> I wish I ______ to my resolution.',
        correctAnswer: 'had stuck',
        acceptableAnswers: ['had stuck'],
        explanationVi: 'V3 của "stick" là "stuck" -> "had stuck".',
        commonTrapVi: 'Không viết "had sticked".'
      },
      {
        id: 'u6-t6-q9',
        type: 'transform',
        question: 'Rewrite using "wish": "You shouldn\'t have dropped out of law school." -> I bet you wish you ______ out of law school.',
        correctAnswer: "hadn't dropped",
        acceptableAnswers: ["hadn't dropped", 'had not dropped'],
        explanationVi: 'Đổi "shouldn\'t have dropped" sang "wish + hadn\'t dropped".',
        commonTrapVi: 'Nhớ gấp đôi "p" ở "dropped".'
      },
      {
        id: 'u6-t6-q10',
        type: 'completion',
        question: 'Complete logically: "After failing the interview due to poor preparation, ______."',
        options: [
          'Nam wished he had practiced answering common questions',
          'Nam wished he practiced answering common questions',
          'Nam wishes he will practice answering common questions',
          'Nam wished he would have practiced answering common questions'
        ],
        correctIndex: 0,
        explanationVi: 'Hối tiếc việc không làm trước phỏng vấn -> "had practiced".',
        optionExplanations: [
          'Đúng: chuẩn Wish + Past Perfect.',
          'Sai: dùng Quá khứ đơn cho việc đã qua hẳn.',
          'Sai: không dùng "will" sau "wish".',
          'Sai: không dùng "would have" sau "wish".'
        ]
      }
    ]
  }
];
