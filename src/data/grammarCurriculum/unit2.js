export const UNIT_2_TOPICS = [
  {
    id: 'u2-t1',
    unitId: 2,
    order: 1,
    title: 'Causatives: Have and Get',
    viSubtitle: 'Câu nhờ vả chủ động với Have và Get',
    explanation:
      'Trong Unit 2 (Getting Help), chúng ta dùng cấu trúc nhờ vả chủ động (Active Causatives) khi nói mình nhờ, thuê hoặc thuyết phục ai đó làm việc gì cho mình. "Have" mang sắc thái trung tính, sắp xếp công việc/dịch vụ bình thường; còn "Get" mang sắc thái thuyết phục, dặn dò ai đó làm việc gì. Quy tắc cực kỳ quan trọng: "have + người + V(bare)" (KHÔNG "to"), trong khi "get + người + to V" (CÓ "to").',
    formulas: {
      affirmative: 'S + have + someone + V(bare) | S + get + someone + to V',
      negative: "S + don't/didn't + have + someone + V(bare) | S + don't/didn't + get + someone + to V",
      question: 'Did / Will / Do + S + have + someone + V(bare)? | ... + get + someone + to V?'
    },
    examples: [
      {
        en: 'I had the mechanic check my car brakes before the weekend trip.',
        vi: 'Tôi đã nhờ thợ cơ khí kiểm tra phanh xe trước chuyến đi cuối tuần.',
        note: '"had + the mechanic + check" (V nguyên mẫu không "to").'
      },
      {
        en: 'She got an experienced tailor to shorten her evening dress.',
        vi: 'Cô ấy đã nhờ một thợ may có kinh nghiệm cắt ngắn chiếc váy dạ hội.',
        note: '"got + an experienced tailor + to shorten" (có "to" sau "get + người").'
      },
      {
        en: 'We will have the courier deliver the signed contract before 5:00 p.m.',
        vi: 'Chúng tôi sẽ cho nhân viên chuyển phát giao hợp đồng đã ký trước 5 giờ chiều.',
        note: 'Thì tương lai: "will have + someone + V(bare)".'
      },
      {
        en: 'Can you get your brother to pick us up at the train station?',
        vi: 'Bạn có thể nhờ anh trai bạn đón chúng mình ở ga tàu được không?',
        note: 'Câu hỏi nhờ vả thân mật dùng "get + người + to V".'
      },
      {
        en: "The manager didn't have the assistant call the clients back until Monday.",
        vi: 'Quản lý đã không bảo trợ lý gọi lại cho khách hàng cho đến thứ Hai.',
        note: 'Thể phủ định chia trên trợ động từ "didn\'t have".'
      }
    ],
    commonMistakes: [
      {
        wrong: 'She had the electrician to repair the kitchen outlet.',
        correct: 'She had the electrician repair the kitchen outlet.',
        explanationVi: 'Với "have + người", động từ theo sau KHÔNG có "to".'
      },
      {
        wrong: 'I got my roommate help me move the heavy sofa.',
        correct: 'I got my roommate to help me move the heavy sofa.',
        explanationVi: 'Với "get + người", bắt buộc phải có "to" trước động từ chính ("to help").'
      },
      {
        wrong: 'He had the plumber fixed the leaking sink yesterday.',
        correct: 'He had the plumber fix the leaking sink yesterday.',
        explanationVi: 'Không chia thì quá khứ cho động từ thứ hai ("fixed"); nó phải ở dạng nguyên mẫu ("fix").'
      }
    ],
    comparison: {
      title: 'Phân biệt Active Causative: Have vs. Get',
      headers: ['Cấu trúc', 'Dạng động từ theo sau', 'Sắc thái nghĩa', 'Ví dụ'],
      rows: [
        ['have + someone + V', 'V nguyên mẫu (KHÔNG to)', 'Nhờ/thuê làm dịch vụ thông thường', 'I had the barber cut my hair.'],
        ['get + someone + to V', 'to + V (CÓ to)', 'Thuyết phục, nhờ vả ai làm', 'I got my friend to help me.']
      ]
    },
    summary: [
      'Nhớ cặp đối xứng: "have + người + V(bare)" vs. "get + người + to V".',
      'Thì của câu (quá khứ, hiện tại, tương lai) chia trên động từ "have/get", KHÔNG chia trên động từ phía sau.',
      'Chủ ngữ là người nhờ/thuê, tân ngữ đứng ngay sau have/get là người trực tiếp làm.'
    ],
    exercises: [
      {
        id: 'u2-t1-q1',
        type: 'mcq',
        question: 'My apartment lights flickered all evening, so I had an electrician ______ the wiring.',
        options: ['inspect', 'to inspect', 'inspected', 'inspecting'],
        correctIndex: 0,
        explanationVi: 'Active causative với "have + người": dùng động từ nguyên mẫu không "to" ("inspect").',
        optionExplanations: [
          'Đúng: "had an electrician inspect" đúng cấu trúc have + O + V(bare).',
          'Sai: "have + người" không dùng "to V".',
          'Sai: không dùng V3/ed khi tân ngữ là người trực tiếp thực hiện hành động.',
          'Sai: không dùng V-ing ở cấu trúc nhờ vả tiêu chuẩn này.'
        ]
      },
      {
        id: 'u2-t1-q2',
        type: 'mcq',
        question: 'It took some persuasion, but Linh finally got her cousin ______ her to the airport at 5:00 a.m.',
        options: ['drive', 'to drive', 'drove', 'driven'],
        correctIndex: 1,
        explanationVi: 'Active causative với "get + someone + to V" -> "to drive".',
        optionExplanations: [
          'Sai: thiếu "to" sau "get + người".',
          'Đúng: "got her cousin to drive" chuẩn công thức get + someone + to V.',
          'Sai: không chia quá khứ "drove" cho động từ theo sau.',
          'Sai: không dùng phân từ II khi tân ngữ là người làm hành động.'
        ]
      },
      {
        id: 'u2-t1-q3',
        type: 'mcq',
        question: 'Whenever our printer breaks down, we ______ the IT technician look at it right away.',
        options: ['get', 'have', 'make to', 'allow'],
        correctIndex: 1,
        explanationVi: 'Sau tân ngữ "the IT technician" là động từ nguyên mẫu "look" (không có "to") -> dùng "have".',
        optionExplanations: [
          'Sai: nếu dùng "get" thì phía sau phải là "to look".',
          'Đúng: "have + someone + V(bare)" khớp với "look".',
          'Sai: "make" không đi với "to".',
          'Sai: "allow + someone + to V", thiếu "to".'
        ]
      },
      {
        id: 'u2-t1-q4',
        type: 'fill',
        question: 'Complete using the correct form of "translate": "We had a certified agency ______ our academic transcripts."',
        correctAnswer: 'translate',
        acceptableAnswers: ['translate'],
        explanationVi: '"had + someone/agency + V(bare)" -> "translate".',
        commonTrapVi: 'Không viết "to translate" hay "translated".'
      },
      {
        id: 'u2-t1-q5',
        type: 'fill',
        question: 'Complete using the correct form of "check": "Could you get a reliable plumber ______ the bathroom pipe today?"',
        correctAnswer: 'to check',
        acceptableAnswers: ['to check'],
        explanationVi: '"get + someone + to V" -> "to check".',
        commonTrapVi: 'Đừng quên "to" khi dùng với "get + người".'
      },
      {
        id: 'u2-t1-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "Yesterday (A) I got (B) my neighbor (C) water my plants (D) while I was away."',
        options: ['(A) I got', '(B) my neighbor', '(C) water my plants', '(D) while I was away'],
        correctIndex: 2,
        explanationVi: 'Với "got + my neighbor", động từ sau phải có "to" -> sửa thành "to water my plants".',
        optionExplanations: [
          'Sai (phần này đúng): chia quá khứ đơn "got" đúng với "Yesterday".',
          'Sai (phần này đúng): tân ngữ chỉ người "my neighbor" đúng.',
          'Đúng (đây là phần sai): thiếu "to" trước "water".',
          'Sai (phần này đúng): mệnh đề thời gian "while I was away" đúng.'
        ]
      },
      {
        id: 'u2-t1-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "The host (A) had the catering team (B) to prepare (C) vegetarian meals for (D) three guests."',
        options: ['(A) had the catering team', '(B) to prepare', '(C) vegetarian meals for', '(D) three guests'],
        correctIndex: 1,
        explanationVi: 'Với "had + người/nhóm", không dùng "to" -> sửa thành "prepare".',
        optionExplanations: [
          'Sai (phần này đúng): "had the catering team" đúng.',
          'Đúng (đây là phần sai): thừa "to" sau "have + someone".',
          'Sai (phần này đúng): cụm danh từ và giới từ chuẩn.',
          'Sai (phần này đúng): số lượng "three guests" đúng.'
        ]
      },
      {
        id: 'u2-t1-q8',
        type: 'transform',
        question: 'Rewrite with "have": "I asked a tailor to alter my blazer." -> I ______ my blazer.',
        correctAnswer: 'had a tailor alter',
        acceptableAnswers: ['had a tailor alter'],
        explanationVi: '"asked someone to V" đổi sang "had someone V(bare)" -> "had a tailor alter".',
        commonTrapVi: 'Bỏ "to" trước "alter".'
      },
      {
        id: 'u2-t1-q9',
        type: 'transform',
        question: 'Rewrite with "get": "She persuaded her brother to drop her off at school." -> She ______ her off at school.',
        correctAnswer: 'got her brother to drop',
        acceptableAnswers: ['got her brother to drop'],
        explanationVi: '"persuaded someone to V" -> "got her brother to drop".',
        commonTrapVi: 'Nhớ giữ "to" trước "drop".'
      },
      {
        id: 'u2-t1-q10',
        type: 'completion',
        question: 'Complete logically: "Since Minh was too busy studying for finals, he ______."',
        options: [
          'got a laundry service to wash his clothes',
          'had a laundry service to wash his clothes',
          'got a laundry service wash his clothes',
          'had a laundry service washed his clothes'
        ],
        correctIndex: 0,
        explanationVi: '"got a laundry service to wash" tuân thủ đúng cấu trúc get + someone/service + to V.',
        optionExplanations: [
          'Đúng: "got + O + to V" chính xác.',
          'Sai: thừa "to" sau "had".',
          'Sai: thiếu "to" sau "got".',
          'Sai: chia sai "washed" khi tân ngữ là bên thực hiện dịch vụ.'
        ]
      }
    ]
  },
  {
    id: 'u2-t2',
    unitId: 2,
    order: 2,
    title: 'Passive Causatives',
    viSubtitle: 'Câu nhờ vả bị động (have / get something done)',
    explanation:
      'Khi bạn muốn nhấn mạnh vào ĐỒ VẬT hoặc CÔNG VIỆC được người khác làm hộ (mà không cần nói rõ ai làm), hãy dùng Passive Causative: "have / get + something + V3/ed". Điểm cực kỳ tiện lợi là ở dạng bị động này, CẢ "have" lẫn "get" đều dùng chung công thức "+ something + V3/ed" (không có "to" gì cả!).',
    formulas: {
      affirmative: 'S + have / get + something + V3/ed',
      negative: "S + don't/didn't/won't + have / get + something + V3/ed",
      question: 'Where can I / Did you + have / get + something + V3/ed?'
    },
    examples: [
      {
        en: 'I need to get my winter coat dry-cleaned before the trip.',
        vi: 'Tôi cần mang áo khoác mùa đông đi giặt khô trước chuyến đi.',
        note: '"get + my winter coat + dry-cleaned" (V3/ed).'
      },
      {
        en: 'Where can I have my passport renewed quickly?',
        vi: 'Tôi có thể gia hạn hộ chiếu nhanh ở đâu?',
        note: 'Đồ vật "my passport" đứng giữa "have" và phân từ II "renewed".'
      },
      {
        en: 'She had her laptop screen replaced at a repair shop downtown.',
        vi: 'Cô ấy đã mang màn hình laptop đi thay ở một tiệm sửa chữa trung tâm.',
        note: 'Chia thì quá khứ trên "had", phân từ II "replaced" giữ nguyên.'
      },
      {
        en: "We're getting the air conditioner serviced tomorrow morning.",
        vi: 'Sáng mai chúng tôi sẽ cho thợ đến bảo dưỡng máy lạnh.',
        note: 'Thì hiện tại tiếp diễn: "are getting + something + serviced".'
      },
      {
        en: "He hasn't had his graduation photos framed yet.",
        vi: 'Anh ấy vẫn chưa mang ảnh tốt nghiệp đi đóng khung.',
        note: 'Thì hiện tại hoàn thành: "hasn\'t had + something + framed".'
      }
    ],
    commonMistakes: [
      {
        wrong: 'I want to get my trousers shorten before Friday.',
        correct: 'I want to get my trousers shortened before Friday.',
        explanationVi: 'Vì "my trousers" là vật chịu tác động (được cắt ngắn), phải dùng quá khứ phân từ V3/ed ("shortened").'
      },
      {
        wrong: 'She had repaired her bicycle at the corner shop.',
        correct: 'She had her bicycle repaired at the corner shop.',
        explanationVi: 'Sai trật tự từ! "her bicycle" phải nằm GIỮA "had" và "repaired" ("had repaired" dễ bị hiểu nhầm là thì Quá khứ hoàn thành tự sửa).'
      },
      {
        wrong: 'Did you got your package delivered on time?',
        correct: 'Did you get your package delivered on time?',
        explanationVi: 'Sau trợ động từ "Did" trong câu hỏi, "get" trở về nguyên mẫu (chỉ có "delivered" giữ V3/ed).'
      }
    ],
    comparison: {
      title: 'Phân biệt Active Causative và Passive Causative',
      headers: ['Loại câu', 'Tân ngữ sau have/get', 'Động từ theo sau', 'Ví dụ'],
      rows: [
        ['Active (nhờ người)', 'Someone (người làm)', 'have -> V | get -> to V', 'I had a tailor alter my suit.'],
        ['Passive (nhấn vào vật)', 'Something (đồ vật)', 'Cả have & get -> V3/ed', 'I had my suit altered.']
      ]
    },
    summary: [
      'Công thức: "have / get + something + V3/ed".',
      'LUÔN đặt đồ vật ("something") ở GIỮA "have/get" và "V3/ed".',
      'Cả "have" và "get" dùng giống hệt nhau trong Passive Causative.'
    ],
    exercises: [
      {
        id: 'u2-t2-q1',
        type: 'mcq',
        question: 'These sleeves are way too long. I need to get them ______ before the wedding.',
        options: ['shorten', 'shortening', 'shortened', 'to shorten'],
        correctIndex: 2,
        explanationVi: '"them" (tay áo) là vật được tác động -> dùng V3/ed "shortened".',
        optionExplanations: [
          'Sai: V nguyên mẫu chỉ dùng khi tân ngữ là người với "have".',
          'Sai: không dùng V-ing trong Passive Causative.',
          'Đúng: "get + something + V3/ed" -> "shortened".',
          'Sai: "to V" dùng cho "get + someone", không dùng cho vật.'
        ]
      },
      {
        id: 'u2-t2-q2',
        type: 'mcq',
        question: 'My smartphone fell into water, so I had ______ at the service center.',
        options: ['repaired it', 'it repaired', 'it repair', 'to repair it'],
        correctIndex: 1,
        explanationVi: 'Tân ngữ "it" (chiếc điện thoại) phải đứng giữa "had" và phân từ II "repaired".',
        optionExplanations: [
          'Sai: đặt "repaired" trước "it" biến thành thì Quá khứ hoàn thành (tự sửa).',
          'Đúng: "had it repaired" = nhờ thợ sửa nó.',
          'Sai: thiếu dạng V3/ed.',
          'Sai: sai cấu trúc.'
        ]
      },
      {
        id: 'u2-t2-q3',
        type: 'mcq',
        question: 'Where do students usually ______ their application documents translated?',
        options: ['have', 'make', 'let', 'arrange'],
        correctIndex: 0,
        explanationVi: '"have + something + V3/ed" (have documents translated).',
        optionExplanations: [
          'Đúng: "have" (hoặc "get") tạo thành Passive Causative.',
          'Sai: "make" không dùng trong cấu trúc "make something V3" theo nghĩa thuê dịch vụ.',
          'Sai: "let" không dùng kiểu này.',
          'Sai: "arrange" không có cấu trúc "arrange something V3".'
        ]
      },
      {
        id: 'u2-t2-q4',
        type: 'fill',
        question: 'Complete with the past participle of "frame": "We\'re going to have our class photo ______ tomorrow."',
        correctAnswer: 'framed',
        acceptableAnswers: ['framed'],
        explanationVi: '"have + our class photo + framed" (V3/ed).',
        commonTrapVi: 'Không dùng "frame" hoặc "to frame".'
      },
      {
        id: 'u2-t2-q5',
        type: 'fill',
        question: 'Complete with the past participle of "deliver": "Did you get your groceries ______ to your dorm?"',
        correctAnswer: 'delivered',
        acceptableAnswers: ['delivered'],
        explanationVi: '"get + your groceries + delivered" (V3/ed).',
        commonTrapVi: 'Không viết "deliver".'
      },
      {
        id: 'u2-t2-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "She (A) needs to (B) have cleaned her suit (C) before Monday\'s (D) job interview."',
        options: ['(A) needs to', '(B) have cleaned her suit', "(C) before Monday's", '(D) job interview'],
        correctIndex: 1,
        explanationVi: 'Phải đặt "her suit" giữa "have" và "cleaned" -> "have her suit cleaned".',
        optionExplanations: [
          'Sai (phần này đúng): "needs to + V" đúng.',
          'Đúng (đây là phần sai): sai vị trí tân ngữ; "have cleaned her suit" nghĩa là tự cô ấy đã giặt xong.',
          'Sai (phần này đúng): sở hữu cách thời gian "Monday\'s" chuẩn.',
          'Sai (phần này đúng): cụm danh từ đúng.'
        ]
      },
      {
        id: 'u2-t2-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "They (A) got their car (B) wash (C) at the station (D) near the highway."',
        options: ['(A) got their car', '(B) wash', '(C) at the station', '(D) near the highway'],
        correctIndex: 1,
        explanationVi: 'Tân ngữ "their car" chịu tác động -> dùng V3/ed "washed".',
        optionExplanations: [
          'Sai (phần này đúng): "got their car" đúng.',
          'Đúng (đây là phần sai): thiếu "-ed", phải là "washed".',
          'Sai (phần này đúng): cụm giới từ nơi chốn đúng.',
          'Sai (phần này đúng): cụm giới từ bổ nghĩa đúng.'
        ]
      },
      {
        id: 'u2-t2-q8',
        type: 'transform',
        question: 'Rewrite in Passive Causative using "get": "Someone checked my blood pressure at the clinic." -> I ______ at the clinic.',
        correctAnswer: 'got my blood pressure checked',
        acceptableAnswers: ['got my blood pressure checked'],
        explanationVi: 'Chuyển sang bị động nhờ vả quá khứ: "got + my blood pressure + checked".',
        commonTrapVi: 'Nhớ chia "got" ở quá khứ đơn.'
      },
      {
        id: 'u2-t2-q9',
        type: 'transform',
        question: 'Rewrite in Passive Causative using "have": "A mechanic will oil my bicycle chain." -> I will ______.',
        correctAnswer: 'have my bicycle chain oiled',
        acceptableAnswers: ['have my bicycle chain oiled'],
        explanationVi: '"I will have + my bicycle chain + oiled".',
        commonTrapVi: 'Không giữ tên người làm nếu không cần, và đưa "my bicycle chain" lên trước "oiled".'
      },
      {
        id: 'u2-t2-q10',
        type: 'completion',
        question: 'Complete naturally: "My passport expires next month, so ______."',
        options: [
          'I need to get it renewed right away',
          'I need to get it renew right away',
          'I need to have renewed it right away',
          'I need to get someone renewed it'
        ],
        correctIndex: 0,
        explanationVi: '"get it renewed" đúng chuẩn Passive Causative.',
        optionExplanations: [
          'Đúng: "get + it + V3/ed (renewed)" chính xác.',
          'Sai: "renew" chưa chia phân từ II.',
          'Sai: sai trật tự từ ("have renewed it").',
          'Sai: nếu có "someone" thì phải là "to renew it".'
        ]
      }
    ]
  },
  {
    id: 'u2-t3',
    unitId: 2,
    order: 3,
    title: 'Causative Make',
    viSubtitle: 'Động từ gây khiến Make (bắt buộc ai làm gì)',
    explanation:
      'Trong phần Grammar Expander của Unit 2, "make + someone + V(bare)" diễn tả việc bắt buộc, ép buộc hoặc khiến ai đó phải làm gì (khác với "have/get" mang tính nhờ vả/thuê mướn, "make" thể hiện người kia không có lựa chọn khác). Lưu ý: Ở thể chủ động dùng "make + O + V(bare)" (KHÔNG "to"), nhưng nếu chuyển sang câu BỊ ĐỘNG ("be made"), phải thêm "to" ("was made to V").',
    formulas: {
      affirmative: 'Chủ động: S + make + someone + V(bare) | Bị động: Someone + be + made + to V',
      negative: "S + don't/didn't + make + someone + V(bare)",
      question: 'Did / Do + S + make + someone + V(bare)?'
    },
    examples: [
      {
        en: 'The service manager made the technician apologize for the delay.',
        vi: 'Quản lý dịch vụ đã bắt kỹ thuật viên phải xin lỗi vì sự chậm trễ.',
        note: '"made + the technician + apologize" (V nguyên mẫu không "to").'
      },
      {
        en: 'Strict safety rules make drivers wear seatbelts at all times.',
        vi: 'Quy định an toàn nghiêm ngặt bắt buộc tài xế phải thắt dây an toàn mọi lúc.',
        note: 'Chủ ngữ có thể là quy định/tình huống khiến ai đó phải làm gì.'
      },
      {
        en: 'Our teacher never makes us memorize long lists without context.',
        vi: 'Giáo viên của chúng tôi không bao giờ bắt chúng tôi học vẹt danh sách dài thiếu ngữ cảnh.',
        note: 'Thể phủ định: "never makes us memorize".'
      },
      {
        en: 'Did the repair shop make you pay a deposit in advance?',
        vi: 'Cửa hàng sửa chữa có bắt bạn đặt cọc trước không?',
        note: 'Câu hỏi: "Did + S + make + you + pay...?".'
      },
      {
        en: 'Customers were made to wait outside during the system outage.',
        vi: 'Khách hàng đã bị yêu cầu đứng chờ bên ngoài trong lúc hệ thống mất điện.',
        note: 'Khi "make" chia bị động ("were made"), động từ theo sau PHẢI có "to" ("to wait").'
      }
    ],
    commonMistakes: [
      {
        wrong: 'The supervisor made all employees to attend the training.',
        correct: 'The supervisor made all employees attend the training.',
        explanationVi: 'Trong câu chủ động, sau "make + someone" tuyệt đối KHÔNG dùng "to".'
      },
      {
        wrong: 'He made me waited for forty minutes at the reception desk.',
        correct: 'He made me wait for forty minutes at the reception desk.',
        explanationVi: 'Động từ sau "made me" phải ở dạng nguyên mẫu ("wait"), không chia quá khứ.'
      },
      {
        wrong: 'The interns were made sign a confidentiality agreement.',
        correct: 'The interns were made to sign a confidentiality agreement.',
        explanationVi: 'Ở thể BỊ ĐỘNG ("were made"), bắt buộc phải có "to" trước động từ chính ("to sign").'
      }
    ],
    comparison: {
      title: 'So sánh mức độ của Have, Get và Make',
      headers: ['Động từ', 'Ý nghĩa', 'Cấu trúc chủ động', 'Bị động (nếu dùng)'],
      rows: [
        ['have', 'Nhờ / giao việc (trung tính)', 'have + O + V(bare)', 'have + sth + V3/ed'],
        ['get', 'Thuyết phục ai làm', 'get + O + to V', 'get + sth + V3/ed'],
        ['make', 'Bắt buộc, ép buộc', 'make + O + V(bare)', 'O + be made + to V']
      ]
    },
    summary: [
      'Chủ động: "make + someone + V(bare)" (KHÔNG "to").',
      'Bị động: "someone + be made + to V" (CÓ "to").',
      'Diễn tả sự bắt buộc hoặc nguyên nhân dẫn đến hành động.'
    ],
    exercises: [
      {
        id: 'u2-t3-q1',
        type: 'mcq',
        question: 'The airline policy makes every passenger ______ liquids in clear plastic bags.',
        options: ['pack', 'to pack', 'packed', 'packing'],
        correctIndex: 0,
        explanationVi: 'Cấu trúc chủ động "make + O + V(bare)" -> "pack".',
        optionExplanations: [
          'Đúng: động từ nguyên mẫu không "to" sau "make + someone".',
          'Sai: câu chủ động với "make" không dùng "to".',
          'Sai: không dùng quá khứ phân từ sau "make + người".',
          'Sai: không dùng V-ing.'
        ]
      },
      {
        id: 'u2-t3-q2',
        type: 'mcq',
        question: 'Because the document lacked an official stamp, the clerk ______ me return the next day.',
        options: ['got', 'made', 'persuaded', 'asked'],
        correctIndex: 1,
        explanationVi: 'Sau "me" là động từ nguyên mẫu "return" (không có "to") -> chọn "made".',
        optionExplanations: [
          'Sai: "got + me" phải đi với "to return".',
          'Đúng: "made + me + return" (không "to").',
          'Sai: "persuaded + me" phải đi với "to return".',
          'Sai: "asked + me" phải đi với "to return".'
        ]
      },
      {
        id: 'u2-t3-q3',
        type: 'mcq',
        question: 'During the security check, visitors were made ______ their laptops from their backpacks.',
        options: ['remove', 'to remove', 'removing', 'removed'],
        correctIndex: 1,
        explanationVi: 'Câu bị động "were made" bắt buộc phải dùng "to + V" -> "to remove".',
        optionExplanations: [
          'Sai: dạng bị động "be made" không bỏ "to".',
          'Đúng: "be made + to V" là quy tắc chuẩn.',
          'Sai: không dùng V-ing.',
          'Sai: không dùng V3/ed.'
        ]
      },
      {
        id: 'u2-t3-q4',
        type: 'fill',
        question: 'Complete with the correct form of "clean": "Mom made us ______ our rooms before the guests arrived."',
        correctAnswer: 'clean',
        acceptableAnswers: ['clean'],
        explanationVi: 'Câu chủ động "made + us + V(bare)" -> "clean".',
        commonTrapVi: 'Không viết "to clean" hay "cleaned".'
      },
      {
        id: 'u2-t3-q5',
        type: 'fill',
        question: 'Complete the passive causative: "The delivery driver was made ______ (pay) for the damaged parcel."',
        correctAnswer: 'to pay',
        acceptableAnswers: ['to pay'],
        explanationVi: 'Ở bị động "was made", động từ sau phải có "to" -> "to pay".',
        commonTrapVi: 'Đừng quên "to" khi thấy "was/were made".'
      },
      {
        id: 'u2-t3-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "The strict coach (A) makes the players (B) to run three miles (C) before every (D) match."',
        options: ['(A) makes the players', '(B) to run three miles', '(C) before every', '(D) match'],
        correctIndex: 1,
        explanationVi: 'Chủ động với "makes" không có "to" -> sửa thành "run three miles".',
        optionExplanations: [
          'Sai (phần này đúng): chia hiện tại đơn "makes" với "The strict coach" đúng.',
          'Đúng (đây là phần sai): thừa "to" sau "make + someone".',
          'Sai (phần này đúng): "before every" đúng.',
          'Sai (phần này đúng): danh từ số ít "match" sau "every" đúng.'
        ]
      },
      {
        id: 'u2-t3-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "Why (A) did the receptionist (B) made us (C) fill out the same form (D) twice?"',
        options: ['(A) did the receptionist', '(B) made us', '(C) fill out the same form', '(D) twice'],
        correctIndex: 1,
        explanationVi: 'Trong câu hỏi có trợ động từ "did", "made" phải trở về nguyên mẫu "make".',
        optionExplanations: [
          'Sai (phần này đúng): "did the receptionist" đúng trật tự câu hỏi.',
          'Đúng (đây là phần sai): phải sửa "made" thành "make".',
          'Sai (phần này đúng): "fill out" ở dạng nguyên mẫu chuẩn.',
          'Sai (phần này đúng): trạng từ "twice" đúng.'
        ]
      },
      {
        id: 'u2-t3-q8',
        type: 'transform',
        question: 'Rewrite using "made": "The boss forced the staff to work overtime." -> The boss ______ overtime.',
        correctAnswer: 'made the staff work',
        acceptableAnswers: ['made the staff work'],
        explanationVi: '"forced O to V" đổi sang "made O V(bare)" -> "made the staff work".',
        commonTrapVi: 'Nhớ bỏ "to" trước "work".'
      },
      {
        id: 'u2-t3-q9',
        type: 'transform',
        question: 'Change to passive: "They made the contractor redo the wiring." -> The contractor was made ______ the wiring.',
        correctAnswer: 'to redo',
        acceptableAnswers: ['to redo'],
        explanationVi: 'Chuyển sang bị động "was made" phải thêm "to" -> "to redo".',
        commonTrapVi: 'Không viết thiếu "to".'
      },
      {
        id: 'u2-t3-q10',
        type: 'completion',
        question: 'Complete accurately: "That sad movie about a loyal dog ______."',
        options: [
          'made everyone in the theater cry',
          'made everyone in the theater to cry',
          'made everyone in the theater cried',
          'was made everyone cry'
        ],
        correctIndex: 0,
        explanationVi: '"made + everyone + cry" (V nguyên mẫu không "to") đúng ngữ pháp và tự nhiên.',
        optionExplanations: [
          'Đúng: chuẩn mẫu "make + O + V(bare)".',
          'Sai: thừa "to" ở thể chủ động.',
          'Sai: không chia quá khứ "cried".',
          'Sai: dùng sai thể bị động cho chủ ngữ chỉ nguyên nhân.'
        ]
      }
    ]
  },
  {
    id: 'u2-t4',
    unitId: 2,
    order: 4,
    title: 'Let to Indicate Permission',
    viSubtitle: 'Cấu trúc Let diễn đạt sự cho phép',
    explanation:
      'Trong Grammar Expander của Unit 2, "let + someone + V(bare)" dùng để nói ai đó CHO PHÉP ai làm việc gì (= allow someone to do something). Cũng giống như "make" và "have", sau "let + tân ngữ" luôn dùng động từ nguyên mẫu KHÔNG "to". Lưu ý quan trọng: "let" KHÔNG dùng ở thể bị động (không nói "He was let go home"); nếu cần bị động, phải chuyển sang "be allowed to V".',
    formulas: {
      affirmative: 'S + let + someone + V(bare) (Quá khứ của let vẫn là "let")',
      negative: "S + don't / doesn't / didn't / won't + let + someone + V(bare)",
      question: 'Will / Would / Do / Did + S + let + someone + V(bare)?'
    },
    examples: [
      {
        en: 'The dry cleaner let me pick up my suit after closing hours.',
        vi: 'Tiệm giặt khô đã cho phép tôi lấy bộ vest sau giờ đóng cửa.',
        note: 'Quá khứ của "let" vẫn viết là "let" (không có "letted"), theo sau bởi V nguyên mẫu "pick up".'
      },
      {
        en: 'Please let your neighbor know before you trim the shared tree.',
        vi: 'Vui lòng báo cho hàng xóm biết trước khi bạn tỉa cái cây chung.',
        note: '"let someone know" là cụm rất thông dụng nghĩa là "cho ai biết".'
      },
      {
        en: "The building guard won't let visitors enter without an ID card.",
        vi: 'Bảo vệ tòa nhà sẽ không cho khách vào nếu không có thẻ căn cước.',
        note: 'Thể phủ định tương lai: "won\'t let + visitors + enter".'
      },
      {
        en: 'My parents never let me stay out past midnight on school nights.',
        vi: 'Bố mẹ tôi không bao giờ cho phép tôi đi chơi quá nửa đêm vào các tối đi học.',
        note: '"never let me stay" (không "to").'
      },
      {
        en: 'Will the professor let us submit the group project tomorrow morning?',
        vi: 'Giáo sư có cho phép chúng ta nộp bài tập nhóm vào sáng mai không?',
        note: 'Câu hỏi: "Will + S + let + us + submit...?".'
      }
    ],
    commonMistakes: [
      {
        wrong: 'The landlord let us to keep a small cat in the apartment.',
        correct: 'The landlord let us keep a small cat in the apartment.',
        explanationVi: 'Sau "let + tân ngữ", tuyệt đối không dùng "to" ("keep", không phải "to keep").'
      },
      {
        wrong: 'She letted her colleague borrow her car.',
        correct: 'She let her colleague borrow her car.',
        explanationVi: 'Động từ bất quy tắc: let – let – let (không bao giờ thêm "-ed").'
      },
      {
        wrong: 'We were let take photos inside the museum.',
        correct: 'We were allowed to take photos inside the museum.',
        explanationVi: 'Không dùng "let" ở thể bị động ("were let"); thay bằng "were allowed to V".'
      }
    ],
    comparison: {
      title: 'So sánh Let và Allow / Permit',
      headers: ['Động từ', 'Cấu trúc chủ động', 'Có dùng Bị động?', 'Ví dụ'],
      rows: [
        ['let', 'let + O + V(bare) (KHÔNG to)', 'Không (trừ thành ngữ let go)', 'They let us park here.'],
        ['allow / permit', 'allow / permit + O + to V (CÓ to)', 'Có (be allowed to V)', 'They allow us to park here.']
      ]
    },
    summary: [
      'Chủ động: "let + someone + V(bare)" (KHÔNG "to").',
      'Quá khứ của "let" vẫn là "let" (không viết "letted").',
      'Muốn nói bị động ("được phép làm gì"), dùng "be allowed to + V".'
    ],
    exercises: [
      {
        id: 'u2-t4-q1',
        type: 'mcq',
        question: 'The tailor kindly let me ______ the dress on again before paying.',
        options: ['try', 'to try', 'tried', 'trying'],
        correctIndex: 0,
        explanationVi: '"let + me + V(bare)" -> "try".',
        optionExplanations: [
          'Đúng: sau "let + someone" dùng động từ nguyên mẫu không "to".',
          'Sai: "let" không đi với "to V" (chỉ "allow" mới đi với "to V").',
          'Sai: không chia quá khứ cho động từ theo sau.',
          'Sai: không dùng V-ing.'
        ]
      },
      {
        id: 'u2-t4-q2',
        type: 'mcq',
        question: 'Because I forgot my student card, the receptionist didn\'t ______ me enter the lab.',
        options: ['allow', 'let', 'get', 'permit'],
        correctIndex: 1,
        explanationVi: 'Sau "me" là động từ nguyên mẫu "enter" (không có "to") -> chọn "let".',
        optionExplanations: [
          'Sai: "allow + me" cần "to enter".',
          'Đúng: "let + me + enter" không cần "to".',
          'Sai: "get + me" cần "to enter".',
          'Sai: "permit + me" cần "to enter".'
        ]
      },
      {
        id: 'u2-t4-q3',
        type: 'mcq',
        question: 'Students are not ______ use dictionaries during the final grammar test.',
        options: ['let', 'let to', 'allowed to', 'allowing to'],
        correctIndex: 2,
        explanationVi: 'Thể bị động chỉ sự cho phép phải dùng "be allowed to + V", không dùng "be let".',
        optionExplanations: [
          'Sai: không dùng bị động "are not let".',
          'Sai: không tồn tại dạng bị động "are let to".',
          'Đúng: "are not allowed to + V" là bị động chuẩn.',
          'Sai: câu bị động cần phân từ II "allowed", không phải V-ing.'
        ]
      },
      {
        id: 'u2-t4-q4',
        type: 'fill',
        question: 'Complete with the correct form of "borrow": "My friend let me ______ his laptop while mine was being repaired."',
        correctAnswer: 'borrow',
        acceptableAnswers: ['borrow'],
        explanationVi: '"let + me + V(bare)" -> "borrow".',
        commonTrapVi: 'Không viết "to borrow" hay "borrowed".'
      },
      {
        id: 'u2-t4-q5',
        type: 'fill',
        question: 'Complete using past tense of "let": "Yesterday the coach ______ us leave twenty minutes early."',
        correctAnswer: 'let',
        acceptableAnswers: ['let'],
        explanationVi: 'Quá khứ của "let" vẫn là "let".',
        commonTrapVi: 'Không viết "letted".'
      },
      {
        id: 'u2-t4-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "The shop owner (A) let the regular customer (B) to pay (C) by bank transfer (D) later that evening."',
        options: ['(A) let the regular customer', '(B) to pay', '(C) by bank transfer', '(D) later that evening'],
        correctIndex: 1,
        explanationVi: 'Sau "let + someone" không dùng "to" -> sửa thành "pay".',
        optionExplanations: [
          'Sai (phần này đúng): quá khứ "let" đúng.',
          'Đúng (đây là phần sai): thừa "to" sau "let".',
          'Sai (phần này đúng): "by bank transfer" chuẩn.',
          'Sai (phần này đúng): trạng ngữ thời gian đúng.'
        ]
      },
      {
        id: 'u2-t4-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "Last week, (A) she letted (B) her younger sister (C) wear her favorite jacket (D) to the party."',
        options: ['(A) she letted', '(B) her younger sister', '(C) wear her favorite jacket', '(D) to the party'],
        correctIndex: 0,
        explanationVi: 'Động từ bất quy tắc "let" không thêm "-ed" -> sửa thành "she let".',
        optionExplanations: [
          'Đúng (đây là phần sai): không tồn tại từ "letted"; dùng "let".',
          'Sai (phần này đúng): tân ngữ đúng.',
          'Sai (phần này đúng): động từ nguyên mẫu "wear" chuẩn.',
          'Sai (phần này đúng): giới từ chỉ đích đến đúng.'
        ]
      },
      {
        id: 'u2-t4-q8',
        type: 'transform',
        question: 'Rewrite using "let": "Our teacher allowed us to work in pairs." -> Our teacher ______ in pairs.',
        correctAnswer: 'let us work',
        acceptableAnswers: ['let us work'],
        explanationVi: '"allowed us to work" đổi sang "let us work" (bỏ "to").',
        commonTrapVi: 'Nhớ bỏ "to" trước "work" và dùng quá khứ "let".'
      },
      {
        id: 'u2-t4-q9',
        type: 'transform',
        question: 'Rewrite in the passive using "allowed": "The guard didn\'t let tourists enter." -> Tourists were not ______.',
        correctAnswer: 'allowed to enter',
        acceptableAnswers: ['allowed to enter'],
        explanationVi: 'Đổi sang bị động của "let" bằng "were not allowed to enter".',
        commonTrapVi: 'Không viết "were not let enter".'
      },
      {
        id: 'u2-t4-q10',
        type: 'completion',
        question: 'Choose the best completion: "If you ask the librarian politely, ______."',
        options: [
          'she might let you renew the book online',
          'she might let you to renew the book online',
          'she might lets you renew the book online',
          'you might be let renew the book online'
        ],
        correctIndex: 0,
        explanationVi: '"might let you renew" dùng đúng modal + let + O + V(bare).',
        optionExplanations: [
          'Đúng: đúng cả modal "might" và cấu trúc "let you renew".',
          'Sai: thừa "to" sau "let you".',
          'Sai: chia "-s" trên "let" sau modal "might".',
          'Sai: dùng sai bị động "be let".'
        ]
      }
    ]
  },
  {
    id: 'u2-t5',
    unitId: 2,
    order: 5,
    title: 'Passive Causative: By Phrases',
    viSubtitle: 'Câu nhờ vả bị động có cụm tác nhân "by ..."',
    explanation:
      'Thông thường trong Passive Causative ("have/get something done"), ta không nhắc đến người làm vì không quan trọng hoặc đã quá hiển nhiên (cắt tóc đương nhiên ở thợ cắt tóc). Tuy nhiên, khi muốn nhấn mạnh hoặc làm rõ AI là người đã thực hiện dịch vụ đó (ví dụ một chuyên gia nổi tiếng, một tiệm uy tín, hoặc một người quen), ta thêm cụm "by + tác nhân" ở cuối câu.',
    formulas: {
      affirmative: 'S + have / get + something + V3/ed + by + someone / organization',
      negative: "S + don't/didn't + have / get + something + V3/ed + by + someone",
      question: 'Did / Will + S + have / get + something + V3/ed + by + someone?'
    },
    examples: [
      {
        en: 'We had our wedding invitations designed by a local graphic artist.',
        vi: 'Chúng tôi đã nhờ một họa sĩ đồ họa địa phương thiết kế thiệp cưới.',
        note: 'Dùng "by a local graphic artist" để nêu rõ người thực hiện công việc sáng tạo.'
      },
      {
        en: 'She got her car engine inspected by a certified mechanic before selling it.',
        vi: 'Cô ấy đã mang động cơ xe đi kiểm tra bởi một thợ máy có chứng chỉ trước khi bán.',
        note: 'Cụm "by a certified mechanic" tăng độ tin cậy của việc kiểm tra.'
      },
      {
        en: 'You should have your legal documents translated by an official agency.',
        vi: 'Bạn nên nhờ một đơn vị chính thức dịch các giấy tờ pháp lý của mình.',
        note: 'Không cần nhắc "by an agency" nếu nói chung chung, nhưng thêm "by..." khi nhấn mạnh tiêu chuẩn.'
      },
      {
        en: 'Our student club had lunch catered by a family-owned restaurant.',
        vi: 'Câu lạc bộ sinh viên của chúng tôi đã đặt bữa trưa từ một nhà hàng gia đình.',
        note: '"had lunch catered by..." là cách nói tự nhiên và trang trọng.'
      },
      {
        en: "I didn't get my eyes tested by an optometrist; I just bought reading glasses online.",
        vi: 'Tôi đã không đi đo mắt bởi bác sĩ nhãn khoa; tôi chỉ mua kính đọc sách trên mạng.',
        note: 'Phủ định nhấn mạnh việc không qua chuyên gia ("by an optometrist").'
      }
    ],
    commonMistakes: [
      {
        wrong: 'I had my suit altered with a famous tailor.',
        correct: 'I had my suit altered by a famous tailor.',
        explanationVi: 'Để chỉ người/đơn vị thực hiện trong Passive Causative, phải dùng giới từ "by" (không dùng "with" hay "from").'
      },
      {
        wrong: 'She got by a professional photographer her portrait taken.',
        correct: 'She got her portrait taken by a professional photographer.',
        explanationVi: 'Cụm "by + tác nhân" luôn đứng SAU phân từ II ("taken"), không chèn vào giữa "got" và tân ngữ.'
      },
      {
        wrong: 'We had our roof repair by a reliable contractor.',
        correct: 'We had our roof repaired by a reliable contractor.',
        explanationVi: 'Dù có "by + người", động từ chính vẫn phải là V3/ed ("repaired") vì đứng sau vật ("our roof").'
      }
    ],
    comparison: {
      title: 'Khi nào nên dùng và khi nào nên bỏ cụm "by ..."',
      headers: ['Tình huống', 'Nên dùng hay bỏ "by..."?', 'Ví dụ'],
      rows: [
        ['Người làm quá hiển nhiên', 'Nên BỎ "by..."', 'I got my hair cut. (không cần "by a hairdresser")'],
        ['Nhấn mạnh danh tiếng/chuyên môn', 'Nên DÙNG "by..."', 'We had the house painted by an eco-friendly crew.'],
        ['Không rõ hoặc không quan trọng', 'Nên BỎ "by..."', 'She had her package delivered this morning.']
      ]
    },
    summary: [
      'Công thức: "have / get + something + V3/ed + by + agent".',
      'Luôn dùng giới từ "by" (không dùng "with/for/from") cho người thực hiện.',
      'Chỉ thêm "by..." khi thông tin về người/đơn vị thực hiện thực sự cần thiết hoặc gây ấn tượng.'
    ],
    exercises: [
      {
        id: 'u2-t5-q1',
        type: 'mcq',
        question: 'The couple had their engagement cake baked ______ a renowned pastry chef.',
        options: ['with', 'by', 'from', 'for'],
        correctIndex: 1,
        explanationVi: 'Trong Passive Causative, cụm tác nhân thực hiện hành động luôn dùng giới từ "by".',
        optionExplanations: [
          'Sai: "with" dùng cho công cụ/nguyên liệu, không dùng cho người thực hiện bị động.',
          'Đúng: "by + agent" chỉ người thực hiện dịch vụ.',
          'Sai: "from" chỉ nguồn gốc, không dùng cho tác nhân bị động.',
          'Sai: "for" chỉ mục đích hoặc người thụ hưởng.'
        ]
      },
      {
        id: 'u2-t5-q2',
        type: 'mcq',
        question: 'To avoid mistakes on your visa form, you should get it ______ by an immigration advisor.',
        options: ['review', 'to review', 'reviewed', 'reviewing'],
        correctIndex: 2,
        explanationVi: '"get + it + V3/ed + by..." -> "reviewed".',
        optionExplanations: [
          'Sai: thiếu dạng bị động V3/ed.',
          'Sai: không dùng "to V" sau tân ngữ chỉ vật "it".',
          'Đúng: "reviewed" là quá khứ phân từ khớp Passive Causative.',
          'Sai: không dùng V-ing.'
        ]
      },
      {
        id: 'u2-t5-q3',
        type: 'mcq',
        question: 'Which sentence uses the "by" phrase CORRECTLY?',
        options: [
          'He got by his uncle his bicycle fixed.',
          'He had his bicycle fixed by his uncle.',
          'He had fixed his bicycle by his uncle.',
          'He got his bicycle fix by his uncle.'
        ],
        correctIndex: 1,
        explanationVi: '"He had his bicycle fixed by his uncle." đúng hoàn toàn cả trật tự từ lẫn V3/ed.',
        optionExplanations: [
          'Sai: đặt cụm "by his uncle" sai vị trí trước tân ngữ.',
          'Đúng: S + had + sth + V3/ed + by + agent.',
          'Sai: đặt "fixed" trước "his bicycle".',
          'Sai: thiếu "-ed" ở "fix".'
        ]
      },
      {
        id: 'u2-t5-q4',
        type: 'fill',
        question: 'Fill in the missing preposition: "Our department had the brochures printed ______ a local print shop."',
        correctAnswer: 'by',
        acceptableAnswers: ['by'],
        explanationVi: 'Tác nhân thực hiện trong câu bị động nhờ vả dùng "by".',
        commonTrapVi: 'Không điền "at" hay "with" khi ý muốn nói đơn vị đó trực tiếp thực hiện.'
      },
      {
        id: 'u2-t5-q5',
        type: 'fill',
        question: 'Complete with the past participle of "install": "They got solar panels ______ by an accredited energy company."',
        correctAnswer: 'installed',
        acceptableAnswers: ['installed'],
        explanationVi: 'Passive Causative dùng V3/ed -> "installed".',
        commonTrapVi: 'Không viết "install" hay "installing".'
      },
      {
        id: 'u2-t5-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "We (A) had our living room (B) redecorate (C) by an experienced (D) interior designer."',
        options: ['(A) had our living room', '(B) redecorate', '(C) by an experienced', '(D) interior designer'],
        correctIndex: 1,
        explanationVi: 'Động từ sau "our living room" phải chia quá khứ phân từ V3/ed -> sửa thành "redecorated".',
        optionExplanations: [
          'Sai (phần này đúng): "had our living room" đúng.',
          'Đúng (đây là phần sai): thiếu "-d", phải là "redecorated".',
          'Sai (phần này đúng): cụm "by an experienced" chuẩn.',
          'Sai (phần này đúng): danh từ nghề nghiệp đúng.'
        ]
      },
      {
        id: 'u2-t5-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "She (A) got her medical report (B) checked (C) with a specialist (D) in Hanoi."',
        options: ['(A) got her medical report', '(B) checked', '(C) with a specialist', '(D) in Hanoi'],
        correctIndex: 2,
        explanationVi: 'Người thực hiện hành động kiểm tra phải dùng giới từ "by" -> sửa thành "by a specialist".',
        optionExplanations: [
          'Sai (phần này đúng): "got her medical report" đúng.',
          'Sai (phần này đúng): phân từ II "checked" chuẩn.',
          'Đúng (đây là phần sai): sai giới từ "with", phải dùng "by".',
          'Sai (phần này đúng): địa điểm "in Hanoi" đúng.'
        ]
      },
      {
        id: 'u2-t5-q8',
        type: 'transform',
        question: 'Rewrite in Passive Causative with a "by" phrase: "An IT specialist backed up all my files." -> I had all my files ______.',
        correctAnswer: 'backed up by an IT specialist',
        acceptableAnswers: ['backed up by an IT specialist', 'backed up by an it specialist'],
        explanationVi: 'Đưa "all my files" lên sau "had", chia V3/ed "backed up", rồi thêm "by an IT specialist".',
        commonTrapVi: 'Giữ nguyên giới từ "up" của cụm động từ "back up".'
      },
      {
        id: 'u2-t5-q9',
        type: 'transform',
        question: 'Rewrite in Passive Causative with a "by" phrase: "A famous chef catered the gala dinner." -> The organizers got the gala dinner ______.',
        correctAnswer: 'catered by a famous chef',
        acceptableAnswers: ['catered by a famous chef'],
        explanationVi: '"got + the gala dinner + catered + by a famous chef".',
        commonTrapVi: 'Dùng "by", không dùng "with".'
      },
      {
        id: 'u2-t5-q10',
        type: 'completion',
        question: 'Complete naturally: "Because the vintage watch was valuable, ______."',
        options: [
          'he had it repaired by a master watchmaker',
          'he had repaired it by a master watchmaker',
          'he got a master watchmaker repaired it',
          'he had it repair with a master watchmaker'
        ],
        correctIndex: 0,
        explanationVi: '"had it repaired by a master watchmaker" chuẩn 100% cấu trúc Passive Causative có cụm "by".',
        optionExplanations: [
          'Đúng: đúng trật tự "had + it + V3 + by + agent".',
          'Sai: sai trật tự "had repaired it".',
          'Sai: nếu "a master watchmaker" đứng trước thì phải là "to repair it".',
          'Sai: thiếu "-ed" và sai giới từ "with".'
        ]
      }
    ]
  }
];
