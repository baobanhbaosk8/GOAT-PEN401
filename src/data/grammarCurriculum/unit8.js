export const UNIT_8_TOPICS = [
  {
    id: 'u8-t1',
    unitId: 8,
    order: 1,
    title: 'Unreal Conditionals: Review and Expansion',
    viSubtitle: 'Câu điều kiện không có thật ở Hiện tại / Tương lai (Loại 2)',
    explanation:
      'Trong Unit 8 (Innovations), Present/Future Unreal Conditional (Điều kiện loại 2) dùng để tưởng tượng một tình huống KHÔNG CÓ THẬT ở hiện tại hoặc rất khó xảy ra ở tương lai (ví dụ: tưởng tượng thế giới không có điện thoại thông minh, hoặc nếu sản phẩm mới rẻ hơn). Quy tắc chuẩn: Mệnh đề "If" chia QUÁ KHỨ ĐƠN ("V2/ed"; riêng động từ "to be" ưu tiên dùng "were" cho tất cả các ngôi!), mệnh đề chính dùng "would / could / might + V(bare)". Lưu ý: không dùng "would" trong mệnh đề "If"!',
    formulas: {
      affirmative: 'If + S + V2/ed (were), S + would / could / might + V(bare)',
      negative: "If + S + didn't + V / weren't, S + wouldn't / couldn't + V(bare)",
      question: 'What would + S + V(bare) + if + S + V2/ed (were)?'
    },
    examples: [
      {
        en: 'If cutting-edge tablets were more affordable, every rural school could use digital textbooks.',
        vi: 'Nếu máy tính bảng tiên tiến có giá phải chăng hơn, mọi trường học nông thôn đều có thể dùng sách giáo khoa điện tử.',
        note: 'Giả định trái thực tế hiện tại ("tablets were... could use").'
      },
      {
        en: 'If I were an inventor, I would design a battery that charges in five seconds.',
        vi: 'Nếu tôi là một nhà phát minh, tôi sẽ thiết kế một viên pin sạc đầy trong 5 giây.',
        note: 'Dùng "were" với chủ ngữ "I" trong câu điều kiện loại 2 chuẩn.'
      },
      {
        en: "Life would be much slower if we didn't have reliable internet connections.",
        vi: 'Cuộc sống sẽ chậm chạp hơn nhiều nếu chúng ta không có kết nối internet ổn định.',
        note: 'Khi mệnh đề chính đứng trước mệnh đề "If", không dùng dấu phẩy ngăn cách.'
      },
      {
        en: 'What would happen if every obsolete electronic device were recycled properly?',
        vi: 'Điều gì sẽ xảy ra nếu mọi thiết bị điện tử lỗi thời đều được tái chế đúng cách?',
        note: 'Câu hỏi kết hợp bị động giả định: "were recycled".'
      },
      {
        en: 'If engineers found a way to double solar efficiency, electricity bills might drop dramatically.',
        vi: 'Nếu các kỹ sư tìm ra cách nhân đôi hiệu suất năng lượng mặt trời, hóa đơn điện có thể giảm mạnh.',
        note: 'Dùng "might" trong vế chính để chỉ kết quả có thể xảy ra.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'If smart appliances would cost less, more families would buy them.',
        correct: 'If smart appliances cost less, more families would buy them.',
        explanationVi: 'KHÔNG BAO GIỜ dùng "would" trong mệnh đề "If" của câu điều kiện chuẩn; mệnh đề "If" phải dùng Quá khứ đơn.'
      },
      {
        wrong: 'If I have a time machine, I would visit ancient civilizations.',
        correct: 'If I had a time machine, I would visit ancient civilizations.',
        explanationVi: 'Thực tế không có cỗ máy thời gian -> không chia hiện tại "have"; phải lùi về Quá khứ đơn "had".'
      },
      {
        wrong: 'If she was the project leader, she will approve that innovative gadget.',
        correct: 'If she were the project leader, she would approve that innovative gadget.',
        explanationVi: 'Trong điều kiện loại 2, ưu tiên dùng "were" và vế chính phải dùng "would" (không dùng "will").'
      }
    ],
    comparison: {
      title: 'Phân biệt nhanh Câu điều kiện Hiện tại: Real (Loại 1) vs. Unreal (Loại 2)',
      headers: ['Loại', 'Thực tế', 'Mệnh đề If', 'Mệnh đề chính'],
      rows: [
        ['Real (Loại 1)', 'Hoàn toàn có thể xảy ra', 'Simple Present', 'will / can / may + V'],
        ['Unreal (Loại 2)', 'Không có thật / Giả tưởng hiện tại', 'Simple Past (were)', 'would / could / might + V']
      ]
    },
    summary: [
      'Công thức: "If + S + V2/ed (were), S + would/could/might + V(bare)".',
      'Không đặt "would" bên trong mệnh đề "If".',
      'Động từ "be" ưu tiên chia "were" cho tất cả các ngôi.'
    ],
    exercises: [
      {
        id: 'u8-t1-q1',
        type: 'mcq',
        question: 'If this electric scooter ______ a longer battery range, I would ride it to campus every day.',
        options: ['has', 'had', 'would have', 'had had'],
        correctIndex: 1,
        explanationVi: 'Vế chính là "would ride" (Loại 2) -> vế "If" chia Quá khứ đơn "had".',
        optionExplanations: [
          'Sai: Hiện tại đơn dùng cho Loại 1, không khớp với "would ride".',
          'Đúng: "had" chia Quá khứ đơn chuẩn Loại 2.',
          'Sai: không dùng "would" trong vế "If".',
          'Sai: "had had" là Loại 3 (quá khứ), không khớp với "would ride" (hiện tại).'
        ]
      },
      {
        id: 'u8-t1-q2',
        type: 'mcq',
        question: 'How would our daily lives change if smartphones suddenly ______ working tomorrow?',
        options: ['stopped', 'stop', 'would stop', 'had stopped'],
        correctIndex: 0,
        explanationVi: 'Tình huống giả định khó xảy ra ở hiện tại/tương lai ("would... change") -> vế "If" chia Quá khứ đơn "stopped".',
        optionExplanations: [
          'Đúng: V2 "stopped" chuẩn Loại 2.',
          'Sai: không khớp với "would change".',
          'Sai: không dùng "would" trong mệnh đề "If".',
          'Sai: Loại 3 không khớp với "tomorrow" và "would change".'
        ]
      },
      {
        id: 'u8-t1-q3',
        type: 'mcq',
        question: 'If I ______ an archaeologist, I would love to search for prehistoric artifacts in central Vietnam.',
        options: ['am', 'were', 'had been', 'would be'],
        correctIndex: 1,
        explanationVi: 'Câu điều kiện loại 2 chuẩn dùng "were" cho ngôi "I".',
        optionExplanations: [
          'Sai: không dùng thì hiện tại "am" với "would love".',
          'Đúng: "If I were..." là chuẩn mực cho Loại 2.',
          'Sai: "had been" là Loại 3.',
          'Sai: không dùng "would" trong mệnh đề "If".'
        ]
      },
      {
        id: 'u8-t1-q4',
        type: 'fill',
        question: 'Complete the unreal conditional: "If our lab ______ (have) cutting-edge 3D printers, students could test prototypes faster."',
        correctAnswer: 'had',
        acceptableAnswers: ['had'],
        explanationVi: 'Vế chính có "could test" (Loại 2) -> vế If dùng Quá khứ đơn "had".',
        commonTrapVi: 'Không viết "has" hay "would have".'
      },
      {
        id: 'u8-t1-q5',
        type: 'fill',
        question: 'Complete the unreal conditional: "Most commuters ______ (not / buy) gasoline cars if clean electric cars were cheaper."',
        correctAnswer: "wouldn't buy",
        acceptableAnswers: ["wouldn't buy", 'would not buy'],
        explanationVi: 'Vế chính của điều kiện Loại 2 phủ định -> "wouldn\'t buy".',
        commonTrapVi: 'Không viết "won\'t buy".'
      },
      {
        id: 'u8-t1-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "If the wireless charger (A) would be (B) faster, consumers (C) would definitely switch (D) to the new model."',
        options: ['(A) would be', '(B) faster, consumers', '(C) would definitely switch', '(D) to the new model'],
        correctIndex: 0,
        explanationVi: 'Không dùng "would be" trong mệnh đề "If" -> sửa thành "were".',
        optionExplanations: [
          'Đúng (đây là phần sai): không đặt "would" vào mệnh đề "If"; dùng "were".',
          'Sai (phần này đúng): tính từ + chủ ngữ đúng.',
          'Sai (phần này đúng): "would definitely switch" đúng.',
          'Sai (phần này đúng): giới từ + danh từ đúng.'
        ]
      },
      {
        id: 'u8-t1-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "If we (A) don\'t have (B) modern refrigerators today, keeping (C) food fresh for weeks (D) would be impossible."',
        options: ["(A) don't have", '(B) modern refrigerators today', '(C) food fresh for weeks', '(D) would be impossible'],
        correctIndex: 0,
        explanationVi: 'Vế chính là "would be impossible" (trái thực tế hiện tại) -> vế "If" phải dùng "didn\'t have", không dùng "don\'t have".',
        optionExplanations: [
          'Đúng (đây là phần sai): phải lùi về Quá khứ đơn "didn\'t have".',
          'Sai (phần này đúng): cụm danh từ đúng.',
          'Sai (phần này đúng): cụm từ "keeping food fresh" đúng.',
          'Sai (phần này đúng): "would be impossible" chuẩn Loại 2.'
        ]
      },
      {
        id: 'u8-t1-q8',
        type: 'transform',
        question: 'Rewrite as a present unreal conditional: "The device is too expensive, so students don\'t buy it." -> If the device ______ so expensive, students would buy it.',
        correctAnswer: "weren't",
        acceptableAnswers: ["weren't", 'were not', "wasn't", 'was not'],
        explanationVi: 'Ngược với thực tế "is too expensive" -> dùng "weren\'t" ở vế If.',
        commonTrapVi: 'Không viết "isn\'t".'
      },
      {
        id: 'u8-t1-q9',
        type: 'transform',
        question: 'Rewrite using "If": "I don\'t know how to code, so I can\'t build that app." -> If I knew how to code, I ______ that app.',
        correctAnswer: 'could build',
        acceptableAnswers: ['could build', 'would be able to build'],
        explanationVi: '"can\'t build" đổi sang kết quả điều kiện loại 2 -> "could build".',
        commonTrapVi: 'Không viết "can build".'
      },
      {
        id: 'u8-t1-q10',
        type: 'completion',
        question: 'Complete accurately: "If ancient humans hadn\'t—wait, in the present: If engineers invented a zero-waste battery tomorrow, ______."',
        options: [
          'it would revolutionize clean energy worldwide',
          'it will revolutionize clean energy worldwide',
          'it revolutionized clean energy worldwide',
          'it would have revolutionized clean energy worldwide'
        ],
        correctIndex: 0,
        explanationVi: '"If engineers invented..." (Loại 2) -> vế chính dùng "would revolutionize".',
        optionExplanations: [
          'Đúng: chuẩn "would + V(bare)" cho Loại 2.',
          'Sai: "will" dùng cho Loại 1.',
          'Sai: thiếu "would".',
          'Sai: "would have + V3" dùng cho Loại 3 (quá khứ).'
        ]
      }
    ]
  },
  {
    id: 'u8-t2',
    unitId: 8,
    order: 2,
    title: 'Past Unreal Conditionals',
    viSubtitle: 'Câu điều kiện không có thật trong Quá khứ (Loại 3)',
    explanation:
      'Past Unreal Conditional (Điều kiện loại 3) dùng để tưởng tượng một KẾT QUẢ KHÁC TRONG QUÁ KHỨ nếu một sự kiện quá khứ đã diễn ra khác đi (nhưng thực tế lịch sử đã không thể thay đổi). Trong Unit 8, cấu trúc này xuất hiện rất nhiều khi bàn về tác động của các phát minh lịch sử hoặc lỗi kỹ thuật đã qua. Công thức đối xứng: Mệnh đề "If" dùng QUÁ KHỨ HOÀN THÀNH ("had (not) + V3/ed"), mệnh đề chính dùng "would / could / might + have + V3/ed".',
    formulas: {
      affirmative: 'If + S + had + V3/ed, S + would / could / might + have + V3/ed',
      negative: "If + S + hadn't + V3/ed, S + wouldn't / couldn't / might not + have + V3/ed",
      question: 'What would + S + have + V3/ed + if + S + had (not) + V3/ed?'
    },
    examples: [
      {
        en: 'If the printing press hadn\'t been invented, literacy rates wouldn\'t have risen so quickly.',
        vi: 'Nếu máy in không được phát minh, tỷ lệ biết chữ đã không tăng nhanh đến thế.',
        note: 'Bị động quá khứ hoàn thành ("hadn\'t been invented") + kết quả quá khứ ("wouldn\'t have risen").'
      },
      {
        en: 'If engineers had detected the software bug earlier, the product launch wouldn\'t have been delayed.',
        vi: 'Nếu các kỹ sư phát hiện ra lỗi phần mềm sớm hơn, lễ ra mắt sản phẩm đã không bị hoãn.',
        note: '"had detected" -> "wouldn\'t have been delayed".'
      },
      {
        en: 'The archaeologist could have missed the fossil if she hadn\'t dug deeper into the cave floor.',
        vi: 'Nhà khảo cổ học có thể đã bỏ lỡ mẫu hóa thạch nếu bà không đào sâu hơn xuống nền hang.',
        note: 'Dùng "could have + V3" để chỉ khả năng đã có thể xảy ra trong quá khứ.'
      },
      {
        en: 'If early humans had not learned to control fire, they might not have survived harsh winters.',
        vi: 'Nếu người tiền sử không học cách kiểm soát lửa, có lẽ họ đã không sống sót qua những mùa đông khắc nghiệt.',
        note: 'Kết hợp "might not have + V3".'
      },
      {
        en: 'What would have happened if antibiotics had never been discovered?',
        vi: 'Chuyện gì đã có thể xảy ra nếu thuốc kháng sinh chưa từng được khám phá?',
        note: 'Câu hỏi giả định quá khứ với "What would have happened if...?".'
      }
    ],
    commonMistakes: [
      {
        wrong: 'If I would have backed up my laptop, I wouldn\'t have lost my research.',
        correct: 'If I had backed up my laptop, I wouldn\'t have lost my research.',
        explanationVi: 'KHÔNG dùng "would have" trong mệnh đề "If"; vế "If" phải dùng Quá khứ hoàn thành ("had backed up").'
      },
      {
        wrong: 'If Alexander Fleming hadn\'t noticed the mold, penicillin wouldn\'t been discovered.',
        correct: 'If Alexander Fleming hadn\'t noticed the mold, penicillin wouldn\'t have been discovered.',
        explanationVi: 'Thiếu chữ "have" sau "wouldn\'t" — cấu trúc chuẩn là "wouldn\'t have + V3/been V3".'
      },
      {
        wrong: 'If she studied harder last week, she would have passed the test.',
        correct: 'If she had studied harder last week, she would have passed the test.',
        explanationVi: 'Vì vế chính là "would have passed" (giả định quá khứ "last week"), vế "If" phải dùng "had studied", không dùng Quá khứ đơn.'
      }
    ],
    comparison: {
      title: 'So sánh Unreal Conditional Loại 2 (Hiện tại) vs. Loại 3 (Quá khứ)',
      headers: ['Loại', 'Mệnh đề If', 'Mệnh đề chính', 'Ví dụ'],
      rows: [
        ['Loại 2 (Hiện tại)', 'If + S + V2/were', 'S + would/could + V(bare)', 'If we had AI now, we would save time.'],
        ['Loại 3 (Quá khứ)', 'If + S + had + V3/ed', 'S + would/could + have + V3/ed', 'If we had used AI yesterday, we would have finished early.']
      ]
    },
    summary: [
      'Công thức: "If + S + had (not) + V3/ed, S + would/could/might + have + V3/ed".',
      'Tuyệt đối không viết "If ... would have ..." và không thiếu "have" ở vế chính.',
      'Chú ý chia đúng V3 cho động từ bất quy tắc (risen, written, dug, spoken, taken).'
    ],
    exercises: [
      {
        id: 'u8-t2-q1',
        type: 'mcq',
        question: 'If the team ______ the battery design before mass production, the recall wouldn\'t have occurred.',
        options: ['tested', 'had tested', 'would have tested', 'tests'],
        correctIndex: 1,
        explanationVi: 'Vế chính là "wouldn\'t have occurred" (Loại 3) -> vế "If" chia "had + V3" ("had tested").',
        optionExplanations: [
          'Sai: Quá khứ đơn thuộc Loại 2, không khớp với "wouldn\'t have occurred".',
          'Đúng: "had tested" chuẩn Past Unreal Conditional.',
          'Sai: không dùng "would have" trong mệnh đề "If".',
          'Sai: sai thì hiện tại.'
        ]
      },
      {
        id: 'u8-t2-q2',
        type: 'mcq',
        question: 'If prehistoric tribes hadn\'t discovered farming, large cities ______ developed thousands of years ago.',
        options: ["wouldn't have", "won't have", "hadn't", "wouldn't"],
        correctIndex: 0,
        explanationVi: 'Vế "If" là "hadn\'t discovered" + vế chính có "developed" (V3) -> cần "wouldn\'t have".',
        optionExplanations: [
          'Đúng: "wouldn\'t have + V3 (developed)" chuẩn Loại 3.',
          'Sai: không dùng "won\'t have" cho giả định quá khứ.',
          'Sai: vế chính không dùng "hadn\'t".',
          'Sai: thiếu "have" trước phân từ II "developed".'
        ]
      },
      {
        id: 'u8-t2-q3',
        type: 'mcq',
        question: 'She ______ won the innovation grant if she had submitted her prototype on time.',
        options: ['could have', 'can have', 'had', 'will have'],
        correctIndex: 0,
        explanationVi: '"could have + V3 (won)" diễn tả kết quả đã có thể xảy ra trong quá khứ.',
        optionExplanations: [
          'Đúng: "could have won" chuẩn Loại 3.',
          'Sai: không dùng "can have" trong vế chính khẳng định Loại 3.',
          'Sai: vế chính không dùng "had".',
          'Sai: sai thì tương lai.'
        ]
      },
      {
        id: 'u8-t2-q4',
        type: 'fill',
        question: 'Complete in Past Unreal Conditional: "If the archaeologists ______ (not / dig) near that river, they wouldn\'t have found the ancient pottery."',
        correctAnswer: "hadn't dug",
        acceptableAnswers: ["hadn't dug", 'had not dug'],
        explanationVi: 'V3 của "dig" là "dug" -> "hadn\'t dug".',
        commonTrapVi: 'Không viết "hadn\'t digged" hay "didn\'t dig".'
      },
      {
        id: 'u8-t2-q5',
        type: 'fill',
        question: 'Complete the result clause: "If he had patented his gadget earlier, he ______ (would / earn) a fortune."',
        correctAnswer: 'would have earned',
        acceptableAnswers: ['would have earned'],
        explanationVi: 'Vế chính Loại 3 -> "would have earned".',
        commonTrapVi: 'Đừng quên "have" giữa "would" và "earned".'
      },
      {
        id: 'u8-t2-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "If the power company (A) would have installed (B) backup generators earlier, the hospital (C) wouldn\'t have suffered (D) an outage."',
        options: ['(A) would have installed', '(B) backup generators earlier', "(C) wouldn't have suffered", '(D) an outage'],
        correctIndex: 0,
        explanationVi: 'Trong mệnh đề "If" phải dùng "had installed", không dùng "would have installed".',
        optionExplanations: [
          'Đúng (đây là phần sai): bỏ "would" trong vế "If", đổi thành "had installed".',
          'Sai (phần này đúng): cụm danh từ đúng.',
          'Sai (phần này đúng): vế chính Loại 3 chuẩn.',
          'Sai (phần này đúng): danh từ đúng.'
        ]
      },
      {
        id: 'u8-t2-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "If the inventor (A) hadn\'t kept (B) experimenting after ten failures, that breakthrough (C) wouldn\'t (D) occurred."',
        options: ["(A) hadn't kept", '(B) experimenting after ten failures', "(C) wouldn't", '(D) occurred'],
        correctIndex: 2,
        explanationVi: 'Thiếu chữ "have" giữa "wouldn\'t" và "occurred" -> sửa thành "wouldn\'t have".',
        optionExplanations: [
          'Sai (phần này đúng): Quá khứ hoàn thành phủ định chuẩn.',
          'Sai (phần này đúng): "keep + V-ing" đúng.',
          'Đúng (đây là phần sai): thiếu "have" trước V3 "occurred".',
          'Sai (phần này đúng): V3 "occurred" đúng.'
        ]
      },
      {
        id: 'u8-t2-q8',
        type: 'transform',
        question: 'Rewrite as a Past Unreal Conditional: "He didn\'t save his code, so he lost two hours of work." -> If he ______ his code, he wouldn\'t have lost two hours of work.',
        correctAnswer: 'had saved',
        acceptableAnswers: ['had saved'],
        explanationVi: 'Ngược lại với "didn\'t save" -> "had saved".',
        commonTrapVi: 'Không viết "saved" thiếu "had".'
      },
      {
        id: 'u8-t2-q9',
        type: 'transform',
        question: 'Rewrite as a Past Unreal Conditional: "The vaccine was developed quickly, so millions of lives were saved." -> If the vaccine hadn\'t been developed quickly, millions of lives ______.',
        correctAnswer: "wouldn't have been saved",
        acceptableAnswers: ["wouldn't have been saved", 'would not have been saved'],
        explanationVi: 'Bị động Loại 3 phủ định -> "wouldn\'t have been saved".',
        commonTrapVi: 'Đừng quên "been" trong cấu trúc bị động.'
      },
      {
        id: 'u8-t2-q10',
        type: 'completion',
        question: 'Complete logically: "Fortunately, the engineers spotted the crack on time; otherwise, ______."',
        options: [
          'the prototype would have broken during the test',
          'the prototype would break during the test yesterday',
          'the prototype had broken during the test',
          'the prototype will have broken during the test'
        ],
        correctIndex: 0,
        explanationVi: 'Ẩn điều kiện quá khứ ("otherwise" = if they hadn\'t spotted it) -> "would have broken".',
        optionExplanations: [
          'Đúng: chuẩn Loại 3 "would have + V3 (broken)".',
          'Sai: dùng sai Loại 2 cho sự kiện quá khứ "yesterday".',
          'Sai: thiếu "would".',
          'Sai: sai thì tương lai hoàn thành.'
        ]
      }
    ]
  },
  {
    id: 'u8-t3',
    unitId: 8,
    order: 3,
    title: 'Real and Unreal Conditionals: Review',
    viSubtitle: 'Tổng ôn phân biệt Điều kiện Có thật (Real) vs. Không có thật (Unreal)',
    explanation:
      'Trong Grammar Expander Unit 8, đề thi thường trộn cả 3 loại câu điều kiện để kiểm tra xem bạn có nhận ra tình huống đó là CÓ THẬT (Real) hay GIẢ TƯỞNG (Unreal) không: (1) Present Real Conditional (Sự thật chung / Thói quen — Zero Conditional): "If + Present Simple, Present Simple"; (2) Future Real Conditional (Khả năng có thật ở tương lai — Type 1): "If + Present Simple, will/can/may + V"; (3) Present Unreal (Không có thật hiện tại — Type 2): "If + Past Simple (were), would/could + V"; (4) Past Unreal (Không có thật quá khứ — Type 3): "If + Past Perfect, would/could have + V3".',
    formulas: {
      affirmative: 'Real (Thói quen): If + Present, Present  |  Real (Tương lai): If + Present, will + V  |  Unreal (HT): If + Past, would + V  |  Unreal (QK): If + had V3, would have V3',
      negative: 'Khớp phủ định đúng theo từng loại ở cả hai vế',
      question: 'Luôn kiểm tra VẾ ĐÃ CHO trước để suy ra thì của VẾ CÒN LẠI!'
    },
    examples: [
      {
        en: 'If you heat water to 100°C, it boils.',
        vi: 'Nếu bạn đun nước tới 100°C, nó sẽ sôi.',
        note: 'Quy luật khoa học luôn đúng (Present Real) -> cả 2 vế đều chia Hiện tại đơn.'
      },
      {
        en: 'If the startup releases the new app next month, I will download it immediately.',
        vi: 'Nếu công ty khởi nghiệp phát hành ứng dụng mới vào tháng tới, tôi sẽ tải về ngay.',
        note: 'Khả năng có thật ở tương lai (Future Real) -> "releases" (HTĐ) + "will download".'
      },
      {
        en: 'If everyone owned a self-driving car today, traffic accidents would drop sharply.',
        vi: 'Nếu hôm nay ai cũng sở hữu xe tự lái, tai nạn giao thông sẽ giảm mạnh.',
        note: 'Giả định không có thật ở hiện tại (Present Unreal) -> "owned" + "would drop".'
      },
      {
        en: 'If we had brought a portable charger yesterday, our phones wouldn\'t have died.',
        vi: 'Nếu hôm qua chúng ta mang theo sạc dự phòng, điện thoại đã không sập nguồn.',
        note: 'Giả định quá khứ (Past Unreal) -> "had brought" + "wouldn\'t have died".'
      },
      {
        en: 'If you press this power button for three seconds, the gadget restarts automatically.',
        vi: 'Nếu bạn nhấn nút nguồn này 3 giây, thiết bị tự động khởi động lại.',
        note: 'Hướng dẫn sử dụng thiết bị (sự thật lặp lại) -> Present Real (cả 2 vế Hiện tại đơn).'
      }
    ],
    commonMistakes: [
      {
        wrong: 'If the product launch will go well next week, investors will be thrilled.',
        correct: 'If the product launch goes well next week, investors will be thrilled.',
        explanationVi: 'Ngay cả trong câu điều kiện có thật ở tương lai (Loại 1), mệnh đề "If" vẫn chia HIỆN TẠI ĐƠN ("goes"), không dùng "will".'
      },
      {
        wrong: 'If she had more time right now, she would have helped you fix the bug.',
        correct: 'If she had more time right now, she would help you fix the bug.',
        explanationVi: 'Phải khớp loại điều kiện: vế "If" là "had ... right now" (Loại 2 hiện tại) thì vế chính là "would help", không ghép với "would have helped".'
      },
      {
        wrong: 'If you will drop glass on concrete, it breaks.',
        correct: 'If you drop glass on concrete, it breaks.',
        explanationVi: 'Quy luật tự nhiên dùng Present Real -> chia Hiện tại đơn cả 2 vế.'
      }
    ],
    comparison: {
      title: 'Bảng nhận diện 4 dạng Điều kiện trong bài thi',
      headers: ['Dạng', 'Vế If', 'Vế Chính', 'Dấu hiệu ngữ cảnh'],
      rows: [
        ['Zero (Sự thật / Hướng dẫn)', 'V(s/es)', 'V(s/es)', 'always, automatically, sự thật khoa học'],
        ['Type 1 (Tương lai có thật)', 'V(s/es)', 'will / can + V', 'tomorrow, next month, kế hoạch thật'],
        ['Type 2 (Giả định hiện tại)', 'V2/ed (were)', 'would / could + V', 'right now, today, không thể/giả tưởng'],
        ['Type 3 (Giả định quá khứ)', 'had + V3/ed', 'would / could have + V3', 'yesterday, last year, lịch sử đã qua']
      ]
    },
    summary: [
      'Không bao giờ dùng "will" hay "would" trong mệnh đề "If" chuẩn.',
      'Mẹo làm trắc nghiệm nhanh: nhìn VẾ ĐÃ CHO (will + V -> cần HTĐ; would + V -> cần QKĐ; would have V3 -> cần QKHT).'
    ],
    exercises: [
      {
        id: 'u8-t3-q1',
        type: 'mcq',
        question: 'If the software update ______ ready by Friday, our team will install it over the weekend.',
        options: ['is', 'will be', 'were', 'had been'],
        correctIndex: 0,
        explanationVi: 'Vế chính là "will install" (Future Real — Loại 1) -> vế "If" chia Hiện tại đơn "is".',
        optionExplanations: [
          'Đúng: Hiện tại đơn "is" khớp với "will install".',
          'Sai: không dùng "will" trong mệnh đề "If".',
          'Sai: "were" dùng cho Loại 2 ("would install").',
          'Sai: "had been" dùng cho Loại 3.'
        ]
      },
      {
        id: 'u8-t3-q2',
        type: 'mcq',
        question: 'When a lithium battery overheats, the smart sensor automatically ______ off the power.',
        options: ['shut', 'shuts', 'would shut', 'would have shut'],
        correctIndex: 1,
        explanationVi: 'Cơ chế hoạt động thường xuyên của thiết bị (Present Real) -> chia Hiện tại đơn "shuts".',
        optionExplanations: [
          'Sai: chủ ngữ số ít "the smart sensor" cần thêm "-s".',
          'Đúng: "shuts" chia đúng hiện tại đơn số ít.',
          'Sai: không phải giả tưởng.',
          'Sai: không phải giả định quá khứ.'
        ]
      },
      {
        id: 'u8-t3-q3',
        type: 'mcq',
        question: 'If humans ______ invented the wheel thousands of years ago, modern transportation would look very different today.',
        options: ["didn't", "hadn't", "don't", "wouldn't have"],
        correctIndex: 1,
        explanationVi: '"thousands of years ago" là sự thật lịch sử đã qua -> vế "If" dùng Quá khứ hoàn thành "hadn\'t" (kết hợp vế chính "today" tạo thành điều kiện hỗn hợp 3->2!).',
        optionExplanations: [
          'Sai: sự việc xảy ra hàng nghìn năm trước dùng Quá khứ hoàn thành.',
          'Đúng: "hadn\'t invented" cho giả định quá khứ.',
          'Sai: sai thì hiện tại.',
          'Sai: không dùng "wouldn\'t have" trong mệnh đề "If".'
        ]
      },
      {
        id: 'u8-t3-q4',
        type: 'fill',
        question: 'Match the conditional type: "If the Wi-Fi router disconnects, press and hold this button, and it ______ (reset) within ten seconds."',
        correctAnswer: 'resets',
        acceptableAnswers: ['resets', 'will reset'],
        explanationVi: 'Quy tắc vận hành lặp đi lặp lại (Real) -> "resets" (hoặc "will reset").',
        commonTrapVi: 'Không viết "would reset".'
      },
      {
        id: 'u8-t3-q5',
        type: 'fill',
        question: 'Match the conditional type: "If I ______ (know) the password right now, I would unlock the tablet for you."',
        correctAnswer: 'knew',
        acceptableAnswers: ['knew'],
        explanationVi: 'Vế chính "would unlock" (Unreal hiện tại) -> "knew".',
        commonTrapVi: 'Không viết "know" hay "had known".'
      },
      {
        id: 'u8-t3-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "If the prototype (A) will pass (B) tomorrow\'s safety test, the company (C) will launch it (D) next month."',
        options: ['(A) will pass', "(B) tomorrow's safety test", '(C) will launch it', '(D) next month'],
        correctIndex: 0,
        explanationVi: 'Mệnh đề "If" của điều kiện có thật tương lai không dùng "will" -> sửa thành "passes".',
        optionExplanations: [
          'Đúng (đây là phần sai): bỏ "will" trong vế "If", chia "passes".',
          'Sai (phần này đúng): cụm danh từ sở hữu cách đúng.',
          'Sai (phần này đúng): vế chính "will launch it" chuẩn.',
          'Sai (phần này đúng): cụm thời gian đúng.'
        ]
      },
      {
        id: 'u8-t3-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "If the inventor (A) had applied for (B) a patent in 1995, he (C) would earn (D) millions of dollars back then."',
        options: ['(A) had applied for', '(B) a patent in 1995', '(C) would earn', '(D) millions of dollars back then'],
        correctIndex: 2,
        explanationVi: '"back then" (hồi năm 1995) là kết quả trong quá khứ -> phải dùng Loại 3 "would have earned".',
        optionExplanations: [
          'Sai (phần này đúng): "had applied for" chuẩn Loại 3.',
          'Sai (phần này đúng): mốc quá khứ 1995 đúng.',
          'Đúng (đây là phần sai): phải sửa "would earn" thành "would have earned".',
          'Sai (phần này đúng): cụm "back then" chỉ quá khứ.'
        ]
      },
      {
        id: 'u8-t3-q8',
        type: 'transform',
        question: 'Complete the Future Real Conditional: "Maybe the price will drop next week. Then I will buy the gadget." -> If the price ______ next week, I will buy the gadget.',
        correctAnswer: 'drops',
        acceptableAnswers: ['drops'],
        explanationVi: 'Vế "If" loại 1 dùng Hiện tại đơn "drops".',
        commonTrapVi: 'Không viết "will drop".'
      },
      {
        id: 'u8-t3-q9',
        type: 'transform',
        question: 'Complete the Unreal Conditional: "I wasn\'t careful yesterday, so I broke the microscope." -> If I had been careful yesterday, I ______ the microscope.',
        correctAnswer: "wouldn't have broken",
        acceptableAnswers: ["wouldn't have broken", 'would not have broken'],
        explanationVi: 'Loại 3 phủ định: "wouldn\'t have broken".',
        commonTrapVi: 'Dùng V3 của break là "broken".'
      },
      {
        id: 'u8-t3-q10',
        type: 'completion',
        question: 'Choose the sentence where both clauses match correctly:',
        options: [
          'If you store lithium batteries in extreme heat, they wear out much faster.',
          'If you will store lithium batteries in extreme heat, they wear out faster.',
          'If you stored lithium batteries in extreme heat yesterday, they would wear out faster.',
          'If you had stored lithium batteries safely, they wouldn\'t wore out.'
        ],
        correctIndex: 0,
        explanationVi: 'Zero Conditional (quy luật kỹ thuật) chia Hiện tại đơn cả 2 vế ("store ... wear out").',
        optionExplanations: [
          'Đúng: hai vế Hiện tại đơn khớp quy luật chung.',
          'Sai: thừa "will" trong vế "If".',
          'Sai: có "yesterday" nên phải dùng Loại 3 ("had stored ... would have worn").',
          'Sai: dùng sai V2 "wore" sau "wouldn\'t" (và thiếu "have").'
        ]
      }
    ]
  },
  {
    id: 'u8-t4',
    unitId: 8,
    order: 4,
    title: 'Unless in Conditional Sentences',
    viSubtitle: 'Cách dùng Unless (= If ... not) trong câu điều kiện',
    explanation:
      'Trong Grammar Expander Unit 8, "unless" mang nghĩa "TRỪ KHI" hoặc "NẾU KHÔNG" (= if ... not). Ví dụ: "Unless we innovate, we will fall behind" = "If we don\'t innovate, we will fall behind". QUY TẮC QUAN TRỌNG: Bản thân "unless" ĐÃ MANG NGHĨA PHỦ ĐỊNH rồi, nên động từ bên trong mệnh đề "unless" LUÔN Ở THỂ KHẲNG ĐỊNH (tuyệt đối không viết "unless you don\'t..."). "Unless" dùng phổ biến nhất trong câu điều kiện có thật (Real Conditionals).',
    formulas: {
      affirmative: 'Unless + S + V(khẳng định), S + will / won\'t / can / can\'t + V(bare)',
      negative: 'Quy đổi: Unless + S + V(khẳng định) = If + S + don\'t / doesn\'t / didn\'t + V',
      question: 'Will + S + V + unless + S + V(khẳng định)?'
    },
    examples: [
      {
        en: "Unless we test the new app thoroughly, users will encounter bugs.",
        vi: 'Trừ khi chúng ta kiểm thử ứng dụng mới thật kỹ (Nếu không kiểm thử kỹ), người dùng sẽ gặp lỗi.',
        note: 'Tương đương: "If we don\'t test the new app thoroughly, users will encounter bugs."'
      },
      {
        en: "This smart watch won't sync unless you turn on Bluetooth.",
        vi: 'Chiếc đồng hồ thông minh này sẽ không đồng bộ trừ khi bạn bật Bluetooth.',
        note: 'Động từ sau "unless" ở khẳng định ("turn on").'
      },
      {
        en: 'Unless engineers reduce battery costs, electric vehicles will remain expensive.',
        vi: 'Nếu các kỹ sư không giảm chi phí pin, xe điện sẽ vẫn đắt đỏ.',
        note: 'Hiện tại đơn khẳng định "reduce" sau "Unless".'
      },
      {
        en: "You can't access the online archive unless you have a student ID.",
        vi: 'Bạn không thể truy cập kho lưu trữ trực tuyến trừ khi bạn có thẻ sinh viên.',
        note: 'Vế chính phủ định ("can\'t access") + "unless" + vế điều kiện khẳng định ("have").'
      },
      {
        en: "Unless the rain stops soon, the outdoor drone demonstration will be canceled.",
        vi: 'Nếu trời không tạnh mưa sớm, buổi trình diễn drone ngoài trời sẽ bị hủy.',
        note: 'Chia ngôi thứ 3 số ít "stops" sau "Unless the rain".'
      }
    ],
    commonMistakes: [
      {
        wrong: "Unless you don't save your file, you will lose your progress.",
        correct: 'Unless you save your file, you will lose your progress.',
        explanationVi: 'Lỗi phủ định kép! "Unless" đã nghĩa là "Nếu ... không" rồi nên không thêm "don\'t" vào sau nó.'
      },
      {
        wrong: "Unless the battery won't charge, don't replace it.",
        correct: "If the battery won't charge, replace it. (hoặc: Unless the battery charges, you should replace it.)",
        explanationVi: 'Không dùng "will / won\'t" bên trong mệnh đề "unless"; chia Hiện tại đơn khẳng định.'
      },
      {
        wrong: 'Unless you study hard, you will pass the exam.',
        correct: 'Unless you study hard, you will fail (hoặc won\'t pass) the exam.',
        explanationVi: 'Lỗi logic nghĩa: "Nếu bạn KHÔNG học chăm, bạn sẽ trượt (chứ không thể đỗ)".'
      }
    ],
    comparison: {
      title: 'Chuyển đổi qua lại giữa "If ... not" và "Unless"',
      headers: ['Dùng If ... not', 'Dùng Unless (Khẳng định)', 'Nghĩa tiếng Việt'],
      rows: [
        ["If you don't hurry, we'll miss the train.", "Unless you hurry, we'll miss the train.", 'Nếu bạn không nhanh lên, ta sẽ lỡ tàu.'],
        ["If it doesn't rain, we'll go hiking.", "Unless it rains, we'll go hiking.", 'Trừ khi trời mưa, chúng ta sẽ đi leo núi.']
      ]
    },
    summary: [
      '"Unless" = "If ... not" (Trừ khi / Nếu không).',
      'Động từ sau "unless" luôn ở dạng KHẲNG ĐỊNH (không dùng don\'t/doesn\'t/didn\'t) và không dùng "will".',
      'Luôn đọc lại nghĩa cả hai vế để tránh bị ngược logic.'
    ],
    exercises: [
      {
        id: 'u8-t4-q1',
        type: 'mcq',
        question: '______ you update the operating system, the new translation app won\'t run smoothly.',
        options: ['If', 'Unless', 'Unless not', 'Without'],
        correctIndex: 1,
        explanationVi: '"Trừ khi bạn cập nhật..." -> dùng "Unless" (vì vế chính là phủ định "won\'t run").',
        optionExplanations: [
          'Sai: nếu dùng "If you update..." thì phải là "will run smoothly" (ngược nghĩa).',
          'Đúng: "Unless you update..." = "If you don\'t update...".',
          'Sai: không viết "Unless not".',
          'Sai: "Without" là giới từ, không đi trước mệnh đề "you update".'
        ]
      },
      {
        id: 'u8-t4-q2',
        type: 'mcq',
        question: 'This high-tech camera shuts off automatically unless someone ______ the shutter within two minutes.',
        options: ['presses', "doesn't press", 'will press', 'pressed'],
        correctIndex: 0,
        explanationVi: 'Sau "unless" dùng Hiện tại đơn khẳng định (chủ ngữ "someone" số ít -> "presses").',
        optionExplanations: [
          'Đúng: khẳng định hiện tại đơn số ít "presses".',
          'Sai: "unless" không đi với phủ định "doesn\'t".',
          'Sai: không dùng "will" trong mệnh đề "unless".',
          'Sai: sai thì quá khứ.'
        ]
      },
      {
        id: 'u8-t4-q3',
        type: 'mcq',
        question: 'Which sentence has the EXACT SAME meaning as "If we don\'t recycle obsolete gadgets, landfills will overflow"?',
        options: [
          "Unless we don't recycle obsolete gadgets, landfills will overflow.",
          'Unless we recycle obsolete gadgets, landfills will overflow.',
          'Unless we recycle obsolete gadgets, landfills won\'t overflow.',
          'If we recycle obsolete gadgets, landfills will overflow.'
        ],
        correctIndex: 1,
        explanationVi: 'Thay "If we don\'t recycle" bằng "Unless we recycle" giữ nguyên nghĩa.',
        optionExplanations: [
          'Sai: lỗi phủ định kép "Unless ... don\'t".',
          'Đúng: chuyển đổi chính xác từ "If ... not" sang "Unless".',
          'Sai: đảo ngược nghĩa vế sau thành "won\'t overflow".',
          'Sai: ngược nghĩa hoàn toàn.'
        ]
      },
      {
        id: 'u8-t4-q4',
        type: 'fill',
        question: 'Complete with "If" or "Unless": "______ we invest in sustainable solar power, carbon emissions will keep rising."',
        correctAnswer: 'Unless',
        acceptableAnswers: ['Unless', 'unless'],
        explanationVi: '"Nếu chúng ta không đầu tư vào năng lượng mặt trời, khí thải sẽ tiếp tục tăng" -> "Unless".',
        commonTrapVi: 'Đừng nhầm dùng "If" sẽ bị ngược nghĩa.'
      },
      {
        id: 'u8-t4-q5',
        type: 'fill',
        question: 'Complete the verb inside the "unless" clause: "The smart lock won\'t open unless you ______ (enter) the six-digit PIN."',
        correctAnswer: 'enter',
        acceptableAnswers: ['enter'],
        explanationVi: 'Mệnh đề sau "unless" dùng Hiện tại đơn khẳng định -> "enter".',
        commonTrapVi: 'Không viết "don\'t enter" hay "will enter".'
      },
      {
        id: 'u8-t4-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "(A) Unless you (B) don\'t charge your laptop (C) tonight, it will turn off (D) during tomorrow\'s presentation."',
        options: ['(A) Unless you', "(B) don't charge your laptop", '(C) tonight, it will turn off', "(D) during tomorrow's presentation"],
        correctIndex: 1,
        explanationVi: 'Sau "Unless" không dùng phủ định "don\'t" -> sửa thành "charge your laptop".',
        optionExplanations: [
          'Sai (phần này đúng): "Unless you" đúng.',
          'Đúng (đây là phần sai): lỗi phủ định kép sau "Unless".',
          'Sai (phần này đúng): vế chính "it will turn off" đúng.',
          'Sai (phần này đúng): cụm thời gian đúng.'
        ]
      },
      {
        id: 'u8-t4-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "Unless the researcher (A) will find (B) new funding soon, the archaeology project (C) will be postponed (D) until next year."',
        options: ['(A) will find', '(B) new funding soon', '(C) will be postponed', '(D) until next year'],
        correctIndex: 0,
        explanationVi: 'Trong mệnh đề "Unless" không dùng "will" -> sửa thành Hiện tại đơn "finds".',
        optionExplanations: [
          'Đúng (đây là phần sai): phải chia Hiện tại đơn "finds".',
          'Sai (phần này đúng): cụm danh từ đúng.',
          'Sai (phần này đúng): bị động tương lai chuẩn.',
          'Sai (phần này đúng): cụm thời gian đúng.'
        ]
      },
      {
        id: 'u8-t4-q8',
        type: 'transform',
        question: 'Rewrite using "Unless": "If the museum doesn\'t protect those artifacts, they will decay." -> Unless the museum ______, they will decay.',
        correctAnswer: 'protects those artifacts',
        acceptableAnswers: ['protects those artifacts'],
        explanationVi: 'Bỏ "doesn\'t", chia Hiện tại đơn khẳng định "protects those artifacts".',
        commonTrapVi: 'Nhớ thêm "-s" vào "protects" cho chủ ngữ số ít "the museum".'
      },
      {
        id: 'u8-t4-q9',
        type: 'transform',
        question: 'Rewrite using "If": "Unless you back up your data, you could lose everything." -> If you ______ your data, you could lose everything.',
        correctAnswer: "don't back up",
        acceptableAnswers: ["don't back up", 'do not back up'],
        explanationVi: '"Unless you back up" = "If you don\'t back up".',
        commonTrapVi: 'Nhớ giữ giới từ "up".'
      },
      {
        id: 'u8-t4-q10',
        type: 'completion',
        question: 'Complete logically: "The robotic vacuum cleans the entire floor automatically ______."',
        options: [
          'unless an obstacle blocks its path',
          "unless an obstacle doesn't block its path",
          'unless an obstacle will block its path',
          'unless blocking an obstacle its path'
        ],
        correctIndex: 0,
        explanationVi: '"unless an obstacle blocks its path" chia Hiện tại đơn khẳng định chính xác.',
        optionExplanations: [
          'Đúng: chuẩn cấu trúc "unless + S + V(HTĐ khẳng định)".',
          'Sai: lỗi phủ định kép.',
          'Sai: không dùng "will" trong vế "unless".',
          'Sai: sai cấu trúc cụm.'
        ]
      }
    ]
  },
  {
    id: 'u8-t5',
    unitId: 8,
    order: 5,
    title: 'Variety of Forms in Unreal Conditionals',
    viSubtitle: 'Đa dạng biến thể trong Câu điều kiện không có thật (Could/Might, Mixed, Inverted)',
    explanation:
      'Trong Grammar Expander Unit 8, ngoài mẫu cơ bản "If + S + V2, S + would + V", Unreal Conditionals có thể linh hoạt kết hợp nhiều dạng nâng cao hơn: (1) Thay "would" ở vế chính bằng "could" (có thể đã/sẽ) hoặc "might" (có lẽ sẽ); (2) Dùng dạng TIẾP DIỄN ("were + V-ing" ở vế If hoặc "would be + V-ing" ở vế chính) để nhấn mạnh hành động đang diễn ra giả định; (3) Điều kiện HỖN HỢP (Mixed Conditional: loại 3 + loại 2) khi một giả định ở QUÁ KHỨ gây ra kết quả ở HIỆN TẠI: "If + S + had + V3, S + would + V(bare) + now/today".',
    formulas: {
      affirmative: 'Biến thể modal: ... S + could / might (have) + V  |  Tiếp diễn: If + S + were V-ing, S + would be V-ing  |  Hỗn hợp (3->2): If + S + had V3, S + would V (now)',
      negative: "If + S + hadn't + V3, S + wouldn't + V(bare) today",
      question: 'Would + S + be V-ing + if...?  |  Where would we be today if...?'
    },
    examples: [
      {
        en: 'If the internet hadn\'t been invented decades ago, we wouldn\'t be collaborating online today.',
        vi: 'Nếu internet không được phát minh hàng thập kỷ trước, hôm nay chúng ta đã không đang cộng tác trực tuyến thế này.',
        note: 'Điều kiện hỗn hợp (Mixed 3->2): giả định quá khứ ("hadn\'t been invented") + kết quả tiếp diễn hiện tại ("wouldn\'t be collaborating ... today").'
      },
      {
        en: 'If she were working in the robotics lab right now, she could test the sensor immediately.',
        vi: 'Nếu ngay lúc này cô ấy đang làm việc trong phòng thí nghiệm robot, cô ấy có thể kiểm tra cảm biến ngay.',
        note: 'Tiếp diễn trong vế "If" ("were working") + modal "could" ở vế chính.'
      },
      {
        en: 'If the team had received funding last year, the product might be on the market now.',
        vi: 'Nếu nhóm nhận được tài trợ năm ngoái, có lẽ sản phẩm đã có mặt trên thị trường ngay lúc này.',
        note: 'Mixed Conditional: vế If quá khứ ("last year" -> "had received"), vế chính hiện tại ("now" -> "might be").'
      },
      {
        en: 'If I weren\'t studying for finals this week, I would be traveling with my friends.',
        vi: 'Nếu tuần này tôi không đang ôn thi cuối kỳ, hẳn giờ tôi đang đi du lịch cùng bạn bè rồi.',
        note: 'Cả 2 vế đều dùng dạng tiếp diễn giả định hiện tại.'
      },
      {
        en: 'If Thomas Edison had given up too easily, our homes might not have had electric light so soon.',
        vi: 'Nếu Thomas Edison bỏ cuộc quá dễ dàng, có lẽ nhà chúng ta đã không có đèn điện sớm như vậy.',
        note: 'Dùng "might not have had" thay cho "wouldn\'t have had" để chỉ khả năng.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'If antibiotics hadn\'t been discovered, millions of people would have died today.',
        correct: 'If antibiotics hadn\'t been discovered, millions more people would die (hoặc would be at risk) today.',
        explanationVi: 'Có trạng từ hiện tại "today" ở vế chính -> dùng kết quả Loại 2 ("would + V"), không dùng "would have + V3" khi nói kết quả ngay bây giờ.'
      },
      {
        wrong: 'If he wasn\'t working tonight, he could came to the tech showcase.',
        correct: 'If he weren\'t working tonight, he could come to the tech showcase.',
        explanationVi: 'Sau "could" phải là động từ nguyên mẫu "come", không chia quá khứ "came".'
      },
      {
        wrong: 'If I had taken that coding course last year, I would know how to build apps yesterday.',
        correct: 'If I had taken that coding course last year, I would know how to build apps now.',
        explanationVi: 'Mixed Conditional (3->2) chỉ dùng khi kết quả là ở HIỆN TẠI ("now/today"), không dùng với "yesterday".'
      }
    ],
    comparison: {
      title: 'Phân biệt Loại 3 thuần túy vs. Điều kiện Hỗn hợp (Mixed 3 -> 2)',
      headers: ['Loại', 'Mệnh đề If (Nguyên nhân)', 'Mệnh đề chính (Kết quả)', 'Từ khóa nhận biết'],
      rows: [
        ['Loại 3 thuần (QK -> QK)', 'If + S + had + V3', 'S + would/could/might have + V3', 'yesterday, last year, back then'],
        ['Mixed (QK -> Hiện tại)', 'If + S + had + V3', 'S + would/could/might + V(bare) (hoặc be V-ing)', 'now, today, right now']
      ]
    },
    summary: [
      'Có thể dùng "could / might" thay cho "would" ở vế chính tùy sắc thái (khả năng / có lẽ).',
      'Có thể dùng tiếp diễn ("were V-ing" / "would be V-ing") cho hành động đang diễn ra giả định.',
      'Thấy vế If là quá khứ ("last year, ago") mà vế chính có "now / today" -> dùng Mixed Conditional: "If + had V3, ... would + V(bare)".'
    ],
    exercises: [
      {
        id: 'u8-t5-q1',
        type: 'mcq',
        question: 'If engineers hadn\'t created GPS satellites in the past, drivers ______ using paper maps right now.',
        options: ['would still be', 'would have still been', 'will still be', 'were still'],
        correctIndex: 0,
        explanationVi: 'Mixed Conditional (Quá khứ "in the past" -> Hiện tại "right now"): dùng "would still be + V-ing".',
        optionExplanations: [
          'Đúng: kết quả đang tiếp diễn ở hiện tại ("would still be using ... right now").',
          'Sai: "would have been" nói về quá khứ, không khớp "right now".',
          'Sai: "will" dùng cho câu điều kiện có thật.',
          'Sai: thiếu "would" ở vế chính.'
        ]
      },
      {
        id: 'u8-t5-q2',
        type: 'mcq',
        question: 'If she had accepted that tech internship two years ago, she ______ a senior developer at the company today.',
        options: ['would have been', 'might be', 'will be', 'had been'],
        correctIndex: 1,
        explanationVi: 'Nguyên nhân quá khứ ("two years ago" -> "had accepted"), kết quả hiện tại ("today") -> dùng "might be" (hoặc "would be").',
        optionExplanations: [
          'Sai: mâu thuẫn với trạng từ hiện tại "today".',
          'Đúng: Mixed Conditional dùng "might be + noun ... today".',
          'Sai: không dùng "will" trong câu điều kiện không có thật.',
          'Sai: vế chính không dùng "had been".'
        ]
      },
      {
        id: 'u8-t5-q3',
        type: 'mcq',
        question: 'If the technicians ______ upgrading the server right now, the website wouldn\'t be offline.',
        options: ["weren't", "didn't", "hadn't", "aren't"],
        correctIndex: 0,
        explanationVi: 'Vế "If" giả định tiếp diễn hiện tại ("upgrading ... right now") -> "weren\'t upgrading".',
        optionExplanations: [
          'Đúng: "weren\'t + V-ing (upgrading)" chuẩn Loại 2 tiếp diễn.',
          'Sai: "didn\'t" không đi với V-ing "upgrading".',
          'Sai: "hadn\'t" thiếu "been" nếu dùng tiếp diễn.',
          'Sai: sai thì hiện tại.'
        ]
      },
      {
        id: 'u8-t5-q4',
        type: 'fill',
        question: 'Complete the Mixed Conditional: "If I had saved my research files last night, I ______ (not / feel) so stressed today."',
        correctAnswer: "wouldn't feel",
        acceptableAnswers: ["wouldn't feel", 'would not feel', "wouldn't be feeling"],
        explanationVi: 'Nguyên nhân quá khứ ("last night") -> kết quả hiện tại ("today"): "wouldn\'t feel" (hoặc "wouldn\'t be feeling").',
        commonTrapVi: 'Không viết "wouldn\'t have felt" khi có chữ "today".'
      },
      {
        id: 'u8-t5-q5',
        type: 'fill',
        question: 'Use "could" in the result clause: "If they were sitting closer to the stage, they ______ (see) the robot demonstration much better."',
        correctAnswer: 'could see',
        acceptableAnswers: ['could see'],
        explanationVi: 'Thay "would" bằng "could + V(bare)" chỉ khả năng -> "could see".',
        commonTrapVi: 'Không viết "could saw".'
      },
      {
        id: 'u8-t5-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "If smartphones (A) hadn\'t become (B) so affordable over the past decade, fewer people (C) would have owned (D) one today."',
        options: ["(A) hadn't become", '(B) so affordable over the past decade', '(C) would have owned', '(D) one today'],
        correctIndex: 2,
        explanationVi: 'Có trạng từ "today" chỉ kết quả hiện tại -> sửa "would have owned" thành "would own".',
        optionExplanations: [
          'Sai (phần này đúng): vế If quá khứ hoàn thành chuẩn.',
          'Sai (phần này đúng): cụm tính từ + thời gian đúng.',
          'Đúng (đây là phần sai): kết hợp với "today" phải dùng "would own" (Mixed Conditional).',
          'Sai (phần này đúng): "one today" đúng.'
        ]
      },
      {
        id: 'u8-t5-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "If the inventor (A) were still (B) living among us, he (C) might amazed (D) by modern artificial intelligence."',
        options: ['(A) were still', '(B) living among us', '(C) might amazed', '(D) by modern artificial intelligence'],
        correctIndex: 2,
        explanationVi: 'Thiếu động từ nguyên mẫu "be" cho cấu trúc bị động sau "might" -> sửa thành "might be amazed".',
        optionExplanations: [
          'Sai (phần này đúng): "were still living" chuẩn Loại 2 tiếp diễn.',
          'Sai (phần này đúng): cụm từ đúng.',
          'Đúng (đây là phần sai): thiếu "be" trước phân từ "amazed".',
          'Sai (phần này đúng): cụm tác nhân "by..." đúng.'
        ]
      },
      {
        id: 'u8-t5-q8',
        type: 'transform',
        question: 'Combine into a Mixed Conditional: "He didn\'t learn Python in college, so he isn\'t qualified for that AI job now." -> If he had learned Python in college, he ______ for that AI job now.',
        correctAnswer: 'would be qualified',
        acceptableAnswers: ['would be qualified', 'could be qualified'],
        explanationVi: 'Kết quả hiện tại ("now") dùng "would/could be qualified".',
        commonTrapVi: 'Không viết "would have been qualified" vì có "now".'
      },
      {
        id: 'u8-t5-q9',
        type: 'transform',
        question: 'Rewrite using continuous form: "We are taking an exam right now, so we aren\'t celebrating." -> If we weren\'t taking an exam right now, we ______.',
        correctAnswer: 'would be celebrating',
        acceptableAnswers: ['would be celebrating'],
        explanationVi: 'Hành động đang diễn ra giả định -> "would be celebrating".',
        commonTrapVi: 'Nhớ giữ "be" trước "celebrating".'
      },
      {
        id: 'u8-t5-q10',
        type: 'completion',
        question: 'Complete the Mixed Conditional naturally: "If our city had built subway lines twenty years ago, ______."',
        options: [
          'commuters wouldn\'t face such heavy traffic congestion today',
          'commuters wouldn\'t have faced traffic congestion today',
          'commuters won\'t face heavy traffic congestion today',
          'commuters didn\'t face traffic congestion today'
        ],
        correctIndex: 0,
        explanationVi: 'Nguyên nhân 20 năm trước + kết quả hôm nay ("today") -> "wouldn\'t face".',
        optionExplanations: [
          'Đúng: chuẩn Mixed Conditional (Loại 3 -> Loại 2).',
          'Sai: không dùng "wouldn\'t have faced" với trạng từ "today".',
          'Sai: sai loại điều kiện.',
          'Sai: thiếu "would" ở vế chính.'
        ]
      }
    ]
  }
];
