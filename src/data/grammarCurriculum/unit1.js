export const UNIT_1_TOPICS = [
  {
    id: 'u1-t1',
    unitId: 1,
    order: 1,
    title: 'Modals: Must, May, and Might',
    viSubtitle: 'Động từ khiếm khuyết suy đoán mức độ chắc chắn',
    explanation:
      'Trong tiếng Anh (Unit 1 – Connectivity 3), "must", "may" và "might" không chỉ nói về nghĩa vụ mà còn dùng để suy đoán (draw conclusions) về một tình huống ở hiện tại dựa trên dấu hiệu quan sát được. Dùng "must" khi bạn gần như chắc chắn (khoảng 90–95%) điều gì đó đúng; dùng "must not" hoặc "can\'t" khi chắc chắn điều gì đó không đúng; và dùng "may" hoặc "might" khi chỉ đoán có khả năng xảy ra (khoảng 30–50%), chưa dám khẳng định.',
    formulas: {
      affirmative: 'S + must / may / might + V(bare) (hoặc be + V-ing / adj / noun)',
      negative: "S + must not (hoặc can't / couldn't) / may not / might not + V(bare)",
      question: 'Could / Might + S + V(bare)? (Thường không dùng "Must" để hỏi về suy đoán; hay dùng "Do you think...?")'
    },
    examples: [
      {
        en: 'He has lived in Kyoto for ten years, so he must know Japanese dining etiquette well.',
        vi: 'Anh ấy đã sống ở Kyoto 10 năm rồi, nên chắc hẳn anh ấy rất rành phép lịch sự trên bàn ăn của Nhật.',
        note: '"must + know" thể hiện suy luận logic có độ chắc chắn cao từ bằng chứng sống 10 năm.'
      },
      {
        en: 'She is bowing instead of shaking hands; she might be from a traditional East Asian family.',
        vi: 'Cô ấy đang cúi chào thay vì bắt tay; có lẽ cô ấy xuất thân từ một gia đình Đông Á truyền thống.',
        note: '"might + be" diễn tả phỏng đoán dè dặt vì chưa chắc chắn.'
      },
      {
        en: 'They may not realize that tipping is optional in this restaurant.',
        vi: 'Có thể họ không nhận ra rằng tiền boa là không bắt buộc ở nhà hàng này.',
        note: '"may not + realize" dùng khi phỏng đoán phủ định ở mức 50/50.'
      },
      {
        en: "Look at the empty lobby—the cultural orientation must not start until 9:00 a.m.",
        vi: 'Nhìn sảnh vắng tanh kìa — chắc hẳn buổi định hướng văn hóa chưa bắt đầu trước 9 giờ sáng đâu.',
        note: 'Trong Connectivity 3 (tiếng Anh Mỹ), "must not" có thể dùng để suy luận phủ định mang nghĩa "chắc hẳn là không".'
      },
      {
        en: "Wait, he just arrived from the airport. He can't be ready for a three-hour meeting already!",
        vi: 'Khoan đã, anh ấy vừa mới từ sân bay tới. Chắc chắn anh ấy không thể sẵn sàng cho cuộc họp 3 tiếng ngay được!',
        note: '"can\'t + be" diễn tả sự phủ định mạnh khi điều gì đó gần như bất khả thi.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'He musts understand the local customs because he grew up here.',
        correct: 'He must understand the local customs because he grew up here.',
        explanationVi: 'Động từ khiếm khuyết (must, may, might) không bao giờ thêm "-s" ở ngôi thứ ba số ít.'
      },
      {
        wrong: 'She might to feel offended by that informal joke.',
        correct: 'She might feel offended by that informal joke.',
        explanationVi: 'Sau "must / may / might" luôn dùng động từ nguyên mẫu KHÔNG "to".'
      },
      {
        wrong: 'He might nots come to the welcome dinner tonight.',
        correct: 'He might not come to the welcome dinner tonight.',
        explanationVi: 'Không thêm "-s" và không rút gọn "mightn\'t" phổ biến trong văn viết Mỹ; dùng "might not + V".'
      }
    ],
    comparison: {
      title: 'So sánh mức độ chắc chắn của Must, May, Might và Can’t',
      headers: ['Động từ', 'Mức độ chắc chắn', 'Ý nghĩa tiếng Việt', 'Ví dụ'],
      rows: [
        ['must', 'Rất cao (~95%)', 'Chắc hẳn là', 'She must be tired after a 12-hour flight.'],
        ['may / might', 'Trung bình (~30–50%)', 'Có lẽ, có thể là', 'They might prefer formal greetings.'],
        ['may not / might not', 'Trung bình (phủ định)', 'Có lẽ không', 'He may not know our office rules.'],
        ["can't / must not", 'Rất cao (phủ định)', 'Chắc chắn không thể', "That can't be customary here."]
      ]
    },
    summary: [
      'Dùng "must + V(bare)" để kết luận chắc chắn dựa trên bằng chứng.',
      'Dùng "may / might + V(bare)" để đoán khả năng xảy ra khi chưa chắc chắn.',
      'Không chia "-s", không dùng "to" sau must/may/might.'
    ],
    exercises: [
      {
        id: 'u1-t1-q1',
        type: 'mcq',
        question: 'Kenji never calls his professors by their first names. In his culture, doing that ______ be considered disrespectful.',
        options: ['must', 'must to', 'mights', 'can'],
        correctIndex: 0,
        explanationVi: '"must" diễn tả suy luận chắc chắn hợp lý nhất và đi với V nguyên mẫu "be".',
        optionExplanations: [
          'Đúng: "must" + V(bare) diễn tả suy luận logic gần như chắc chắn.',
          'Sai: sau modal verb "must" không dùng "to".',
          'Sai: "might" không bao giờ thêm "-s".',
          'Sai: "can" thường nói về khả năng chung hoặc năng lực, không mạnh bằng suy luận "must" trong ngữ cảnh văn hóa này.'
        ]
      },
      {
        id: 'u1-t1-q2',
        type: 'mcq',
        question: 'Why didn\'t Elena shake hands when we met? I\'m not sure, but she ______ have a cold and want to avoid spreading germs.',
        options: ['must', 'might', 'should', 'did'],
        correctIndex: 1,
        explanationVi: 'Cụm "I\'m not sure" cho thấy mức độ không chắc chắn -> dùng "might".',
        optionExplanations: [
          'Sai: "must" mang nghĩa chắc chắn cao, mâu thuẫn với "I\'m not sure".',
          'Đúng: "might" diễn tả khả năng không chắc chắn (~30–50%).',
          'Sai: "should" mang nghĩa khuyên bảo, không phải suy đoán.',
          'Sai: "did" là trợ động từ quá khứ, không phù hợp nghĩa suy đoán hiện tại.'
        ]
      },
      {
        id: 'u1-t1-q3',
        type: 'mcq',
        question: 'The office lights are completely off and the door is locked. Everyone ______ gone home already.',
        options: ['may be', 'must have', 'might to have', 'must be'],
        correctIndex: 1,
        explanationVi: 'Sau chỗ trống là phân từ II "gone" nên cần "must have + gone" (hoặc xét về cấu trúc đúng nhất là "must have").',
        optionExplanations: [
          'Sai: "may be" không đi trực tiếp với V3 "gone" ở dạng chủ động.',
          'Đúng: "must have gone" là suy đoán chắc chắn về hành động đã xảy ra.',
          'Sai: không dùng "to" sau "might".',
          'Sai: "must be gone" ít tự nhiên bằng "must have gone" cho hành động đã về.'
        ]
      },
      {
        id: 'u1-t1-q4',
        type: 'fill',
        question: 'Fill in the blank with a modal of high certainty: "Look at how smoothly Minh bows to the elders. He ______ (must) know Japanese etiquette very well."',
        correctAnswer: 'must',
        acceptableAnswers: ['must'],
        explanationVi: 'Có dấu hiệu rõ ràng ("Look at how smoothly...") -> dùng "must" để suy luận chắc chắn.',
        commonTrapVi: 'Tránh viết "musts" hoặc "must to".'
      },
      {
        id: 'u1-t1-q5',
        type: 'fill',
        question: 'Fill in the blank with a modal of weak possibility (negative): "Don\'t assume she is rude; she ______ (may / not) understand our local custom yet."',
        correctAnswer: 'may not',
        acceptableAnswers: ['may not', 'might not'],
        explanationVi: 'Diễn tả khả năng phủ định chưa chắc chắn -> dùng "may not" (hoặc "might not").',
        commonTrapVi: 'Không viết tắt thành "mayn\'t" và không thêm "doesn\'t".'
      },
      {
        id: 'u1-t1-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "David (A) mights (B) arrive late (C) because the airport shuttle (D) is stuck in traffic."',
        options: ['(A) mights', '(B) arrive late', '(C) because the airport shuttle', '(D) is stuck in traffic'],
        correctIndex: 0,
        explanationVi: '"might" là động từ khiếm khuyết, không thêm "-s" -> sửa thành "might".',
        optionExplanations: [
          'Đúng (đây là phần sai): động từ khiếm khuyết không chia "-s" ở ngôi 3 số ít.',
          'Sai (phần này đúng ngữ pháp): sau modal verb dùng "arrive" nguyên mẫu.',
          'Sai (phần này đúng ngữ pháp): mệnh đề nguyên nhân "because + S + V" chuẩn.',
          'Sai (phần này đúng ngữ pháp): "is stuck in traffic" chia đúng thì và bị động trạng thái.'
        ]
      },
      {
        id: 'u1-t1-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "Our foreign guest (A) must to feel (B) tired after (C) flying across (D) twelve time zones."',
        options: ['(A) must to feel', '(B) tired after', '(C) flying across', '(D) twelve time zones'],
        correctIndex: 0,
        explanationVi: 'Sau "must" phải là động từ nguyên mẫu không "to" -> sửa thành "must feel".',
        optionExplanations: [
          'Đúng (đây là phần sai): thừa "to" sau động từ khiếm khuyết "must".',
          'Sai (phần này đúng): tính từ "tired" đi sau động từ nối "feel".',
          'Sai (phần này đúng): sau giới từ "after" dùng V-ing "flying".',
          'Sai (phần này đúng): danh từ số nhiều "twelve time zones" chuẩn.'
        ]
      },
      {
        id: 'u1-t1-q8',
        type: 'transform',
        question: 'Rewrite using "might": "Perhaps the new manager prefers formal email greetings." -> The new manager ______ formal email greetings.',
        correctAnswer: 'might prefer',
        acceptableAnswers: ['might prefer', 'may prefer'],
        explanationVi: '"Perhaps" (có lẽ) chuyển thành suy đoán không chắc chắn với "might + V(bare)" -> "might prefer".',
        commonTrapVi: 'Nhớ giữ "prefer" ở dạng nguyên mẫu, không thêm "-s".'
      },
      {
        id: 'u1-t1-q9',
        type: 'transform',
        question: 'Rewrite using "must": "I am almost certain that this dish contains peanuts." -> This dish ______ peanuts.',
        correctAnswer: 'must contain',
        acceptableAnswers: ['must contain'],
        explanationVi: '"almost certain" (gần như chắc chắn) được diễn đạt bằng "must + V(bare)" -> "must contain".',
        commonTrapVi: 'Không viết "must contains".'
      },
      {
        id: 'u1-t1-q10',
        type: 'completion',
        question: 'Complete the sentence logically: "Tom has been smiling and chatting comfortably with everyone at the reception, so ______."',
        options: [
          'he must feel right at home',
          'he might to enjoy the culture',
          'he must not likes small talk',
          'he can\'t be friendly at all'
        ],
        correctIndex: 0,
        explanationVi: 'Dấu hiệu tích cực ("smiling and chatting comfortably") dẫn đến suy luận chắc chắn "he must feel right at home".',
        optionExplanations: [
          'Đúng: "must feel" hợp nghĩa và đúng ngữ pháp.',
          'Sai: thừa "to" sau "might".',
          'Sai: sai ngữ pháp ("likes" chia "-s" sau "must not") và ngược nghĩa.',
          'Sai: mâu thuẫn hoàn toàn với dữ kiện đang cười nói thoải mái.'
        ]
      }
    ]
  },
  {
    id: 'u1-t2',
    unitId: 1,
    order: 2,
    title: 'Tag Questions: Use and Form',
    viSubtitle: 'Câu hỏi đuôi: Cách dùng & cấu tạo',
    explanation:
      'Tag questions (câu hỏi đuôi) là câu hỏi ngắn gắn ở cuối câu trần thuật để xác nhận lại thông tin mình nghĩ là đúng hoặc mở lời trò chuyện xã giao (small talk). Nguyên tắc vàng: vế trước khẳng định → đuôi phủ định; vế trước phủ định → đuôi khẳng định. Trợ động từ ở phần đuôi phải khớp với thì và động từ ở vế chính.',
    formulas: {
      affirmative: 'Positive statement, + auxiliary (negative) + pronoun? (VD: You live here, don\'t you?)',
      negative: 'Negative statement, + auxiliary (positive) + pronoun? (VD: She doesn\'t eat meat, does she?)',
      question: 'Lưu ý đặc biệt: I am ..., aren\'t I? | Let\'s ..., shall we? | Imperative ..., will you? | Nobody/Everyone ..., ... they?'
    },
    examples: [
      {
        en: "You're visiting Seoul for the first time, aren't you?",
        vi: 'Đây là lần đầu bạn đến thăm Seoul đúng không?',
        note: 'Vế chính dùng "are" khẳng định -> đuôi dùng "aren\'t you?".'
      },
      {
        en: "He doesn't mind informal greetings, does he?",
        vi: 'Anh ấy không phiền kiểu chào hỏi thân mật đâu nhỉ?',
        note: 'Vế chính phủ định hiện tại đơn ("doesn\'t") -> đuôi khẳng định "does he?".'
      },
      {
        en: "The orientation started at 8:00 a.m., didn't it?",
        vi: 'Buổi định hướng đã bắt đầu lúc 8 giờ sáng phải không?',
        note: 'Động từ thường quá khứ đơn ("started") -> mượn trợ động từ "didn\'t it?".'
      },
      {
        en: "I'm expected to bring a small gift, aren't I?",
        vi: 'Tôi cần mang theo một món quà nhỏ đúng không?',
        note: 'Trường hợp đặc biệt: "I am ..." ở vế khẳng định luôn dùng đuôi "aren\'t I?".'
      },
      {
        en: "Nobody interrupted the speaker during the ceremony, did they?",
        vi: 'Không ai ngắt lời diễn giả trong suốt buổi lễ đúng không?',
        note: '"Nobody / No one" mang nghĩa phủ định -> đuôi khẳng định dùng đại từ "they": "did they?".'
      }
    ],
    commonMistakes: [
      {
        wrong: "You like spicy Korean food, isn't it?",
        correct: "You like spicy Korean food, don't you?",
        explanationVi: 'Vế chính dùng động từ thường "like" (chủ ngữ "You"), không dùng "to be", nên phần đuôi phải mượn "don\'t you?", không dùng "isn\'t it?".'
      },
      {
        wrong: "I'm on time for the meeting, amn't I?",
        correct: "I'm on time for the meeting, aren't I?",
        explanationVi: 'Trong tiếng Anh chuẩn không có dạng "amn\'t I"; với "I am", đuôi phủ định luôn là "aren\'t I?".'
      },
      {
        wrong: "She has never traveled abroad, hasn't she?",
        correct: "She has never traveled abroad, has she?",
        explanationVi: 'Từ "never" (hoặc "hardly, seldom, nobody") đã làm vế chính mang nghĩa phủ định -> phần đuôi phải ở dạng khẳng định "has she?".'
      }
    ],
    comparison: {
      title: 'Bảng đối chiếu nhanh Tag Questions theo thì & trường hợp đặc biệt',
      headers: ['Vế chính', 'Loại vế chính', 'Phần đuôi chuẩn', 'Ghi chú'],
      rows: [
        ['She works here', 'Hiện tại đơn (+)', "doesn't she?", 'Mượn does/do cho động từ thường'],
        ['They went home', 'Quá khứ đơn (+)', "didn't they?", 'Dùng did cho mọi ngôi ở QKĐ'],
        ["You've met Ana", 'Hiện tại hoàn thành (+)', "haven't you?", 'Lặp lại trợ động từ have/has'],
        ['I am late', 'Đặc biệt (I am)', "aren't I?", 'Không dùng amn\'t I'],
        ["Let's go", 'Câu rủ (Let\'s)', 'shall we?', 'Luôn dùng shall we'],
        ['Nobody called', 'Chủ ngữ phủ định', 'did they?', 'Nobody/Everyone -> đại từ they']
      ]
    },
    summary: [
      'Khẳng định -> đuôi phủ định; Phủ định (kể cả có never/hardly/nobody) -> đuôi khẳng định.',
      'Phần đuôi luôn dùng ĐẠI TỪ (he, she, it, they, we, you, I), không lặp lại danh từ.',
      'Nhớ các đuôi đặc biệt: I am -> aren\'t I; Let\'s -> shall we; Nobody -> ... they.'
    ],
    exercises: [
      {
        id: 'u1-t2-q1',
        type: 'mcq',
        question: 'Minh has already learned how to use chopsticks properly, ______?',
        options: ["doesn't he", "hasn't he", "didn't he", "isn't he"],
        correctIndex: 1,
        explanationVi: 'Vế chính dùng thì Hiện tại hoàn thành ("has learned") -> đuôi dùng "hasn\'t he?".',
        optionExplanations: [
          'Sai: "has" ở đây là trợ động từ của Hiện tại hoàn thành, không phải động từ thường "have".',
          'Đúng: lặp lại trợ động từ "has" ở dạng phủ định + "he".',
          'Sai: không dùng trợ động từ quá khứ đơn khi vế chính là Hiện tại hoàn thành.',
          'Sai: không có động từ "to be" trong vế chính.'
        ]
      },
      {
        id: 'u1-t2-q2',
        type: 'mcq',
        question: 'Your parents rarely talk about politics at the dinner table, ______?',
        options: ["don't they", 'do they', 'are they', "aren't they"],
        correctIndex: 1,
        explanationVi: '"rarely" mang nghĩa phủ định ("hiếm khi") -> đuôi phải ở dạng khẳng định "do they?".',
        optionExplanations: [
          'Sai: "rarely" mang nghĩa phủ định nên không dùng đuôi phủ định "don\'t".',
          'Đúng: "rarely" = phủ định, động từ thường hiện tại đơn ("talk") -> "do they?".',
          'Sai: vế chính dùng động từ thường "talk", không dùng "are".',
          'Sai: vừa sai trợ động từ vừa sai cực khẳng định/phủ định.'
        ]
      },
      {
        id: 'u1-t2-q3',
        type: 'mcq',
        question: 'Everyone in the exchange program respects local customs, ______?',
        options: ["doesn't he", "don't they", "isn't it", "didn't they"],
        correctIndex: 1,
        explanationVi: 'Chủ ngữ "Everyone" khi chuyển sang đại từ ở phần đuôi luôn là "they" -> động từ đi với "they" ở HTĐ là "don\'t they?".',
        optionExplanations: [
          'Sai: đại từ cho "everyone/everybody" trong tag question chuẩn là "they".',
          'Đúng: "they" đi với trợ động từ phủ định hiện tại đơn "don\'t".',
          'Sai: sai cả đại từ và động từ.',
          'Sai: vế chính ở thì Hiện tại đơn ("respects"), không phải Quá khứ đơn.'
        ]
      },
      {
        id: 'u1-t2-q4',
        type: 'fill',
        question: 'Complete the tag question: "Let\'s practice bowing politely before visiting the temple, ______?"',
        correctAnswer: 'shall we',
        acceptableAnswers: ['shall we'],
        explanationVi: 'Câu đề nghị bắt đầu bằng "Let\'s" luôn dùng đuôi "shall we?".',
        commonTrapVi: 'Không dùng "will we" hoặc "don\'t we".'
      },
      {
        id: 'u1-t2-q5',
        type: 'fill',
        question: 'Complete the tag question: "I\'m sitting in the right seat for the guest of honor, ______?"',
        correctAnswer: "aren't I",
        acceptableAnswers: ["aren't I", 'are I not'],
        explanationVi: 'Với chủ ngữ "I am..." khẳng định, đuôi chuẩn là "aren\'t I?".',
        commonTrapVi: 'Không viết "amn\'t I".'
      },
      {
        id: 'u1-t2-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "Sophia (A) speaks three languages (B) fluently, (C) isn\'t she (D)?"',
        options: ['(A) speaks', '(B) fluently', "(C) isn't she", '(D) ?'],
        correctIndex: 2,
        explanationVi: 'Vế chính dùng động từ thường "speaks" ở hiện tại đơn -> đuôi phải là "doesn\'t she?".',
        optionExplanations: [
          'Sai (phần này đúng): "Sophia speaks" chia đúng ngôi thứ 3 số ít.',
          'Sai (phần này đúng): trạng từ "fluently" bổ nghĩa cho động từ "speaks".',
          'Đúng (đây là phần sai): phải dùng trợ động từ "doesn\'t she", không dùng "isn\'t she".',
          'Sai (phần này đúng): câu hỏi đuôi kết thúc bằng dấu chấm hỏi.'
        ]
      },
      {
        id: 'u1-t2-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "Nothing (A) went wrong (B) during the traditional tea ceremony, (C) didn\'t (D) it?"',
        options: ['(A) went wrong', '(B) during the traditional tea ceremony', "(C) didn't", '(D) it'],
        correctIndex: 2,
        explanationVi: 'Chủ ngữ "Nothing" mang nghĩa phủ định -> phần đuôi phải ở dạng khẳng định "did it?".',
        optionExplanations: [
          'Sai (phần này đúng): "went wrong" chia quá khứ đơn chính xác.',
          'Sai (phần này đúng): cụm giới từ chỉ thời gian chuẩn.',
          'Đúng (đây là phần sai): vế chính có "Nothing" phủ định nên không dùng "didn\'t", sửa thành "did".',
          'Sai (phần này đúng): đại từ thay cho "Nothing" là "it".'
        ]
      },
      {
        id: 'u1-t2-q8',
        type: 'transform',
        question: 'Turn this into a tag question to confirm information: "You took off your shoes at the door." -> You took off your shoes at the door, ______?',
        correctAnswer: "didn't you",
        acceptableAnswers: ["didn't you", 'did you not'],
        explanationVi: '"took" là động từ ở thì Quá khứ đơn khẳng định -> đuôi phủ định "didn\'t you?".',
        commonTrapVi: 'Không dùng "weren\'t you" hoặc "don\'t you".'
      },
      {
        id: 'u1-t2-q9',
        type: 'transform',
        question: 'Add the correct tag question: "Nam won\'t forget to send a thank-you card." -> Nam won\'t forget to send a thank-you card, ______?',
        correctAnswer: 'will he',
        acceptableAnswers: ['will he'],
        explanationVi: '"won\'t" = will not (phủ định) và Nam = he -> đuôi khẳng định "will he?".',
        commonTrapVi: 'Phải đổi tên riêng "Nam" sang đại từ "he".'
      },
      {
        id: 'u1-t2-q10',
        type: 'completion',
        question: 'Complete the conversation naturally: "A: You\'ve never tried Vietnamese pho before, ______?  B: Actually, I haven\'t!"',
        options: ['have you', "haven't you", 'did you', 'do you'],
        correctIndex: 0,
        explanationVi: 'Vế trước có "never" (nghĩa phủ định) và thì Hiện tại hoàn thành ("You\'ve...") -> đuôi khẳng định "have you?".',
        optionExplanations: [
          'Đúng: thì HTHT + nghĩa phủ định từ "never" -> "have you?".',
          'Sai: không dùng đuôi phủ định khi vế chính đã có "never".',
          'Sai: sai thì (QKĐ thay vì HTHT).',
          'Sai: sai thì (HTĐ thay vì HTHT).'
        ]
      }
    ]
  },
  {
    id: 'u1-t3',
    unitId: 1,
    order: 3,
    title: 'Expressing Possibility with Maybe',
    viSubtitle: 'Diễn đạt khả năng với Maybe (và so sánh May be)',
    explanation:
      'Trong tiếng Anh giao tiếp hàng ngày (Connectivity 3), trạng từ "maybe" (có lẽ, có thể) đứng ở ĐẦU câu (trước chủ ngữ) để diễn tả điều gì đó có khả năng xảy ra hoặc một gợi ý lịch sự. Cần phân biệt rõ: "maybe" (1 từ, là trạng từ = perhaps) KHÁC với "may be" (2 từ, là động từ khiếm khuyết "may" + động từ "be").',
    formulas: {
      affirmative: 'Maybe + S + V ... (VD: Maybe she is stuck in traffic.)',
      negative: "Maybe + S + don't / doesn't / isn't / won't + V ...",
      question: 'Thường không dùng "Maybe" trong câu hỏi đảo; để hỏi lịch sự, dùng "Do you think maybe + S + V?"'
    },
    examples: [
      {
        en: 'Maybe he forgot that shoes are not allowed inside the house.',
        vi: 'Có lẽ anh ấy quên mất rằng không được mang giày vào trong nhà.',
        note: '"Maybe" đứng đầu câu, theo sau bởi mệnh đề đầy đủ S + V ("he forgot...").'
      },
      {
        en: 'Maybe they prefer addressing managers by their title and last name.',
        vi: 'Có lẽ họ thích xưng hô với quản lý bằng chức danh và họ hơn.',
        note: '"Maybe" mang tính suy đoán nhẹ nhàng tương đương "They may prefer...".'
      },
      {
        en: "Maybe she isn't comfortable with hugs from strangers.",
        vi: 'Có thể cô ấy không thấy thoải mái khi được người lạ ôm.',
        note: 'Thể phủ định dùng trực tiếp trên động từ của mệnh đề sau "Maybe".'
      },
      {
        en: "Maybe we should arrive ten minutes early to be polite.",
        vi: 'Có lẽ chúng ta nên đến sớm 10 phút để giữ phép lịch sự.',
        note: '"Maybe" còn dùng để đưa ra gợi ý nhẹ nhàng khi đi với "should / could".'
      },
      {
        en: 'That custom may be unfamiliar to visitors, so maybe you can explain it first.',
        vi: 'Phong tục đó có thể xa lạ với du khách, nên có lẽ bạn có thể giải thích trước.',
        note: 'Phân biệt trong cùng một câu: "may be" đứng sau chủ ngữ ("That custom"), còn "maybe" đứng đầu mệnh đề.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'He maybe late for the cultural workshop.',
        correct: 'Maybe he is late for the cultural workshop. (hoặc: He may be late...)',
        explanationVi: '"Maybe" (1 từ) là trạng từ đứng đầu câu và KHÔNG thay thế được động từ "to be". Sau chủ ngữ "He" phải dùng "may be" (2 từ).'
      },
      {
        wrong: 'Maybe he might be offended by that gesture.',
        correct: 'Maybe he is offended by that gesture. (hoặc: He might be offended...)',
        explanationVi: 'Tránh lặp 2 từ chỉ khả năng ("Maybe" + "might") trong cùng 1 mệnh đề vì bị thừa nghĩa.'
      },
      {
        wrong: 'She maybe doesn\'t know the rule.',
        correct: 'Maybe she doesn\'t know the rule.',
        explanationVi: 'Trong văn chuẩn, đặt "Maybe" ở đầu câu trước chủ ngữ thay vì kẹp giữa chủ ngữ và trợ động từ.'
      }
    ],
    comparison: {
      title: 'Phân biệt Maybe (1 từ) và May be (2 từ)',
      headers: ['Tiêu chí', 'Maybe (1 từ)', 'May be (2 từ)'],
      rows: [
        ['Từ loại', 'Trạng từ (= perhaps)', 'Modal verb "may" + động từ "be"'],
        ['Vị trí', 'Thường đứng ĐẦU câu/mệnh đề', 'Đứng SAU chủ ngữ'],
        ['Động từ theo sau', 'Mệnh đề sau vẫn cần động từ chia thì', 'Bản thân "may be" đã là cụm động từ chính'],
        ['Ví dụ chuẩn', 'Maybe the host is busy.', 'The host may be busy.']
      ]
    },
    summary: [
      '"Maybe" (1 từ) = trạng từ "có lẽ", đứng đầu câu + S + V.',
      '"May be" (2 từ) = "có thể là", đứng sau chủ ngữ.',
      'Không viết "He maybe tired" (thiếu động từ) và không ghép đôi "Maybe... might...".'
    ],
    exercises: [
      {
        id: 'u1-t3-q1',
        type: 'mcq',
        question: '______ our guests are waiting in the wrong building entrance.',
        options: ['May be', 'Maybe', 'May', 'Might be'],
        correctIndex: 1,
        explanationVi: 'Đứng đầu câu trước chủ ngữ "our guests" và động từ "are waiting" -> dùng trạng từ "Maybe".',
        optionExplanations: [
          'Sai: "May be" là cụm động từ, không đứng đầu câu trước chủ ngữ.',
          'Đúng: trạng từ "Maybe" đứng đầu câu bổ nghĩa cho cả mệnh đề.',
          'Sai: "May" không đứng đầu câu trần thuật trước chủ ngữ.',
          'Sai: "Might be" là cụm động từ đứng sau chủ ngữ.'
        ]
      },
      {
        id: 'u1-t3-q2',
        type: 'mcq',
        question: 'Asking about someone\'s age ______ considered impolite in this office.',
        options: ['maybe', 'may be', 'maybe is', 'may'],
        correctIndex: 1,
        explanationVi: 'Sau chủ ngữ "Asking about someone\'s age" cần cụm động từ "may be" trước phân từ "considered".',
        optionExplanations: [
          'Sai: nếu dùng "maybe" ở đây thì thiếu động từ "be" cho bị động "considered".',
          'Đúng: "may be" (2 từ) làm cụm động từ chính.',
          'Sai: không đặt trạng từ "maybe" chen vào trước "is" kiểu này trong văn chuẩn.',
          'Sai: thiếu động từ "be" trước "considered".'
        ]
      },
      {
        id: 'u1-t3-q3',
        type: 'mcq',
        question: 'Which sentence is grammatically CORRECT?',
        options: [
          'Maybe the speaker might arrive in ten minutes.',
          'The speaker maybe late because of the rain.',
          'Maybe the speaker is stuck in heavy traffic.',
          'May be the speaker forgot our address.'
        ],
        correctIndex: 2,
        explanationVi: '"Maybe + S + V" (Maybe the speaker is stuck...) dùng đúng vị trí và có đủ động từ.',
        optionExplanations: [
          'Sai: thừa nghĩa khi ghép cả "Maybe" và "might".',
          'Sai: thiếu động từ "is" (hoặc phải dùng "may be").',
          'Đúng: "Maybe" đứng đầu câu + S ("the speaker") + V ("is stuck").',
          'Sai: "May be" không đứng đầu câu trần thuật.'
        ]
      },
      {
        id: 'u1-t3-q4',
        type: 'fill',
        question: 'Fill in the blank with "Maybe" or "may be": "______ she prefers communicating by email rather than by phone."',
        correctAnswer: 'Maybe',
        acceptableAnswers: ['Maybe', 'maybe'],
        explanationVi: 'Đầu câu trước mệnh đề "she prefers..." -> dùng "Maybe".',
        commonTrapVi: 'Không viết tách "May be" ở đầu câu.'
      },
      {
        id: 'u1-t3-q5',
        type: 'fill',
        question: 'Fill in the blank with "maybe" or "may be": "That hand gesture ______ offensive in some Mediterranean countries."',
        correctAnswer: 'may be',
        acceptableAnswers: ['may be'],
        explanationVi: 'Đứng ngay sau chủ ngữ "That hand gesture" và trước tính từ "offensive" -> cần cụm động từ "may be".',
        commonTrapVi: 'Không viết dính thành "maybe" vì câu sẽ bị thiếu động từ.'
      },
      {
        id: 'u1-t3-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "The manager (A) maybe (B) busy right now, so (C) let\'s wait (D) in the reception area."',
        options: ['(A) maybe', '(B) busy right now', "(C) let's wait", '(D) in the reception area'],
        correctIndex: 0,
        explanationVi: 'Sau chủ ngữ "The manager" phải dùng cụm động từ 2 từ "may be", không dùng trạng từ "maybe".',
        optionExplanations: [
          'Đúng (đây là phần sai): thiếu động từ; phải tách thành "may be".',
          'Sai (phần này đúng): cụm tính từ + trạng từ thời gian chuẩn.',
          'Sai (phần này đúng): cấu trúc đề nghị "let\'s + V" đúng.',
          'Sai (phần này đúng): cụm giới từ chỉ nơi chốn đúng.'
        ]
      },
      {
        id: 'u1-t3-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "(A) May be (B) they didn\'t hear (C) the announcement about (D) the dress code."',
        options: ['(A) May be', "(B) they didn't hear", '(C) the announcement about', '(D) the dress code'],
        correctIndex: 0,
        explanationVi: 'Đầu câu trước chủ ngữ "they" phải viết liền là trạng từ "Maybe".',
        optionExplanations: [
          'Đúng (đây là phần sai): đầu câu phải dùng "Maybe" (1 từ).',
          'Sai (phần này đúng): chia quá khứ đơn phủ định chính xác.',
          'Sai (phần này đúng): danh từ + giới từ "about" chuẩn.',
          'Sai (phần này đúng): cụm danh từ "the dress code" đúng.'
        ]
      },
      {
        id: 'u1-t3-q8',
        type: 'transform',
        question: 'Rewrite using "Maybe" at the beginning: "He may know a good topic for small talk." -> ______, he knows a good topic for small talk.',
        correctAnswer: 'Maybe',
        acceptableAnswers: ['Maybe'],
        explanationVi: 'Thay "may" bằng trạng từ "Maybe" đứng đầu câu (động từ sau đó chia lại theo ngôi: "knows").',
        commonTrapVi: 'Viết liền 1 từ "Maybe", không viết "May be".'
      },
      {
        id: 'u1-t3-q9',
        type: 'transform',
        question: 'Rewrite using "may be": "Maybe the dinner invitation is for Saturday evening." -> The dinner invitation ______ for Saturday evening.',
        correctAnswer: 'may be',
        acceptableAnswers: ['may be'],
        explanationVi: 'Chuyển trạng từ đầu câu "Maybe" thành động từ "may be" đứng sau chủ ngữ.',
        commonTrapVi: 'Nhớ tách thành 2 từ "may be".'
      },
      {
        id: 'u1-t3-q10',
        type: 'completion',
        question: 'Complete the sentence: "No one answered the front door when we knocked; ______."',
        options: [
          'maybe everyone is in the backyard',
          'everyone maybe in the backyard',
          'may be everyone is in the backyard',
          'maybe everyone might in the backyard'
        ],
        correctIndex: 0,
        explanationVi: '"maybe everyone is in the backyard" đặt "maybe" đầu mệnh đề và chia đủ động từ "is".',
        optionExplanations: [
          'Đúng: đúng cấu trúc "maybe + S + is + ...".',
          'Sai: thiếu động từ "is" (hoặc phải dùng "may be").',
          'Sai: viết tách "may be" ở đầu mệnh đề.',
          'Sai: vừa thừa "might" vừa thiếu động từ "be".'
        ]
      }
    ]
  },
  {
    id: 'u1-t4',
    unitId: 1,
    order: 4,
    title: 'Drawing Conclusions with Probably and Most Likely',
    viSubtitle: 'Rút ra kết luận với Probably và Most Likely',
    explanation:
      'Ngoài "must / may / might", bạn có thể dùng các trạng từ chỉ mức độ chắc chắn cao là "probably" và "most likely" (rất có thể, hầu như chắc chắn) để đưa ra kết luận. Điểm dễ mất điểm nhất trong bài thi là VỊ TRÍ của chúng: đứng giữa chủ ngữ và động từ thường, đứng SAU động từ "to be" / trợ động từ đầu tiên, và đứng TRƯỚC trợ động từ phủ định (won\'t, doesn\'t, isn\'t).',
    formulas: {
      affirmative: 'S + probably / most likely + V | S + be / modal + probably / most likely + ... | Most likely, S + V',
      negative: "S + probably / most likely + don't / doesn't / isn't / won't + V",
      question: 'Thường dùng câu hỏi thường: "Will they probably...?" hoặc "Is it most likely that...?"'
    },
    examples: [
      {
        en: 'She speaks Japanese without an accent, so she probably grew up in Tokyo.',
        vi: 'Cô ấy nói tiếng Nhật không hề có giọng địa phương, nên rất có thể cô ấy lớn lên ở Tokyo.',
        note: '"probably" đứng trước động từ thường "grew up".'
      },
      {
        en: 'He is most likely familiar with local business etiquette.',
        vi: 'Anh ấy rất có thể đã quen với phép xã giao công sở địa phương.',
        note: '"most likely" đứng ngay SAU động từ "to be" ("is").'
      },
      {
        en: "They probably won't appreciate loud laughter inside the museum.",
        vi: 'Có lẽ họ sẽ không thích tiếng cười nói lớn trong bảo tàng đâu.',
        note: 'Trong câu phủ định, "probably" đứng TRƯỚC trợ động từ phủ định ("won\'t").'
      },
      {
        en: 'Most likely, the host expects guests to dress formally for the banquet.',
        vi: 'Rất có thể chủ nhà mong đợi khách mặc trang phục trang trọng cho bữa tiệc.',
        note: '"Most likely" có thể đứng đầu câu (có dấu phẩy) để nhấn mạnh kết luận.'
      },
      {
        en: 'You will probably need a small gift when visiting his family.',
        vi: 'Chắc hẳn bạn sẽ cần một món quà nhỏ khi đến thăm gia đình anh ấy.',
        note: 'Với thì tương lai "will + V", đặt "probably" giữa "will" và động từ chính "need".'
      }
    ],
    commonMistakes: [
      {
        wrong: "She won't probably accept an expensive gift from a stranger.",
        correct: "She probably won't accept an expensive gift from a stranger.",
        explanationVi: 'Với trợ động từ phủ định ("won\'t, doesn\'t, didn\'t, isn\'t"), đặt "probably" TRƯỚC chứ không đặt sau.'
      },
      {
        wrong: 'He most likely is from Canada.',
        correct: 'He is most likely from Canada. (hoặc: Most likely, he is from Canada.)',
        explanationVi: 'Khi đứng trong câu với động từ "to be", "most likely" đặt SAU "is/are/am".'
      },
      {
        wrong: 'They are probably know the greeting custom.',
        correct: 'They probably know the greeting custom.',
        explanationVi: 'Không thêm "are" thừa trước động từ thường "know".'
      }
    ],
    comparison: {
      title: 'Vị trí của Probably / Most likely trong câu',
      headers: ['Loại động từ', 'Vị trí đúng', 'Ví dụ đúng'],
      rows: [
        ['Động từ thường (+)', 'Trước động từ thường', 'She probably prefers tea.'],
        ['Động từ to be (+)', 'Sau am / is / are / was / were', 'He is most likely tired.'],
        ['Modal / Will (+)', 'Giữa modal/will và V chính', 'They will probably arrive soon.'],
        ['Câu phủ định (-)', 'TRƯỚC trợ động từ phủ định', "He probably doesn't know."]
      ]
    },
    summary: [
      'Đặt "probably / most likely" SAU "be" / "will" / modal, và TRƯỚC động từ thường.',
      'Trong câu phủ định, đặt "probably / most likely" TRƯỚC "don\'t / isn\'t / won\'t".',
      '"Most likely" có thể đứng đầu câu theo sau bởi dấu phẩy.'
    ],
    exercises: [
      {
        id: 'u1-t4-q1',
        type: 'mcq',
        question: 'Look at how carefully he bows to every elder. He ______ raised in a very traditional home.',
        options: ['was probably', 'probably was', 'is probably be', 'probably is been'],
        correctIndex: 0,
        explanationVi: 'Với động từ "to be" khẳng định ("was"), trạng từ "probably" đặt ngay sau "was".',
        optionExplanations: [
          'Đúng: "was probably" đặt đúng sau "to be" ở thì quá khứ.',
          'Sai: thứ tự tự nhiên chuẩn trong khẳng định là "was probably".',
          'Sai: thừa động từ "be" sau "is".',
          'Sai: sai cấu trúc bị động ("is been" không tồn tại).'
        ]
      },
      {
        id: 'u1-t4-q2',
        type: 'mcq',
        question: 'Given his busy schedule, the director ______ attend the informal lunch today.',
        options: ["won't probably", "probably won't", "probably doesn't will", "not probably will"],
        correctIndex: 1,
        explanationVi: 'Trong câu phủ định với "won\'t", "probably" luôn đứng TRƯỚC "won\'t".',
        optionExplanations: [
          'Sai: không đặt "probably" sau "won\'t".',
          'Đúng: "probably" đứng trước trợ động từ phủ định "won\'t".',
          'Sai: không dùng cả "doesn\'t" và "will".',
          'Sai: sai trật tự từ hoàn toàn.'
        ]
      },
      {
        id: 'u1-t4-q3',
        type: 'mcq',
        question: 'Since nobody is wearing jeans at this gala, formal attire ______ required.',
        options: ['most likely is', 'is most likely', 'are most likely', 'most likely'],
        correctIndex: 1,
        explanationVi: '"formal attire" (số ít) + "is" + "most likely" + "required".',
        optionExplanations: [
          'Sai: đặt "most likely" trước "is" là sai vị trí thông thường với "be".',
          'Đúng: "is" + "most likely" đặt sau "to be".',
          'Sai: "attire" là danh từ không đếm được, chia số ít "is".',
          'Sai: thiếu động từ "is" để tạo thể bị động "is required".'
        ]
      },
      {
        id: 'u1-t4-q4',
        type: 'fill',
        question: 'Place "probably" in the correct order: "They ______ (not / know / probably) that tipping is offensive here."',
        correctAnswer: "probably don't know",
        acceptableAnswers: ["probably don't know", 'probably do not know'],
        explanationVi: '"probably" đứng trước trợ động từ phủ định "don\'t" -> "probably don\'t know".',
        commonTrapVi: 'Không viết "don\'t probably know".'
      },
      {
        id: 'u1-t4-q5',
        type: 'fill',
        question: 'Complete with "most likely": "Elena has lived in Madrid for years, so she ______ (be / most likely) fluent in Spanish."',
        correctAnswer: 'is most likely',
        acceptableAnswers: ['is most likely'],
        explanationVi: '"most likely" đứng sau động từ "is" -> "is most likely".',
        commonTrapVi: 'Không viết "most likely is" ở giữa câu.'
      },
      {
        id: 'u1-t4-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "Our foreign guests (A) aren\'t probably (B) used to (C) eating dinner at (D) 9:30 p.m."',
        options: ["(A) aren't probably", '(B) used to', '(C) eating dinner at', '(D) 9:30 p.m.'],
        correctIndex: 0,
        explanationVi: 'Trong câu phủ định, "probably" phải đứng trước "aren\'t" -> sửa thành "probably aren\'t".',
        optionExplanations: [
          'Đúng (đây là phần sai): "probably" phải đứng trước "aren\'t".',
          'Sai (phần này đúng): cấu trúc "be used to + V-ing" (quen với việc gì).',
          'Sai (phần này đúng): "eating" chia V-ing sau "used to".',
          'Sai (phần này đúng): giờ giấc chuẩn.'
        ]
      },
      {
        id: 'u1-t4-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "Wait—she (A) are (B) most likely waiting for us (C) at the other (D) exit."',
        options: ['(A) are', '(B) most likely waiting for us', '(C) at the other', '(D) exit'],
        correctIndex: 0,
        explanationVi: 'Chủ ngữ số ít "she" phải chia động từ "is", không dùng "are".',
        optionExplanations: [
          'Đúng (đây là phần sai): "she" đi với "is", không phải "are".',
          'Sai (phần này đúng): vị trí "most likely" đứng giữa "be" và "waiting" rất chuẩn.',
          'Sai (phần này đúng): "at the other" đúng ngữ pháp.',
          'Sai (phần này đúng): danh từ số ít "exit" sau "the other" đúng.'
        ]
      },
      {
        id: 'u1-t4-q8',
        type: 'transform',
        question: 'Rewrite using "probably": "I am almost certain she will call us back tonight." -> She ______ us back tonight.',
        correctAnswer: 'will probably call',
        acceptableAnswers: ['will probably call'],
        explanationVi: '"probably" đặt giữa "will" và động từ chính "call" -> "will probably call".',
        commonTrapVi: 'Không đặt "probably" sau "call".'
      },
      {
        id: 'u1-t4-q9',
        type: 'transform',
        question: 'Rewrite using "probably" in the negative: "He almost certainly does not realize his gesture is rude." -> He ______ his gesture is rude.',
        correctAnswer: "probably doesn't realize",
        acceptableAnswers: ["probably doesn't realize", 'probably does not realize'],
        explanationVi: 'Đặt "probably" trước "doesn\'t realize".',
        commonTrapVi: 'Tránh viết "doesn\'t probably realize".'
      },
      {
        id: 'u1-t4-q10',
        type: 'completion',
        question: 'Choose the correct conclusion: "All the seats in the conference room have name cards, so ______."',
        options: [
          'guests will probably have assigned seating',
          "guests won't probably sit anywhere",
          'guests are probably have assigned seats',
          'probably guests is assigned seats'
        ],
        correctIndex: 0,
        explanationVi: '"will probably have" đặt đúng vị trí giữa "will" và "have" và hợp nghĩa có thẻ tên.',
        optionExplanations: [
          'Đúng: đúng ngữ pháp và trật tự "will probably + V".',
          'Sai: sai vị trí phủ định ("probably won\'t").',
          'Sai: không dùng "are" trước động từ "have".',
          'Sai: "guests" số nhiều không đi với "is".'
        ]
      }
    ]
  },
  {
    id: 'u1-t5',
    unitId: 1,
    order: 5,
    title: 'Modals: Common Errors',
    viSubtitle: 'Các lỗi thường gặp với động từ khiếm khuyết',
    explanation:
      'Trong bài thi tiến độ (Progress Test) ở FPT University, bẫy về động từ khiếm khuyết (modals: can, could, may, might, must, should, will, would) xuất hiện rất nhiều. Có 4 quy tắc vàng cần nhớ: (1) Không dùng "to" sau modal (trừ "ought to" và "be able to"); (2) Không thêm "-s/-ed/-ing" vào modal; (3) Không ghép 2 modal đứng cạnh nhau (sai: "will can", "might must"); (4) Không dùng trợ động từ "do/does/did" để phủ định hoặc đặt câu hỏi cho modal.',
    formulas: {
      affirmative: 'S + modal + V(bare) (KHÔNG "to", KHÔNG "-s", KHÔNG 2 modals cạnh nhau)',
      negative: 'S + modal + not + V(bare) (KHÔNG dùng don\'t/doesn\'t/didn\'t)',
      question: 'Modal + S + V(bare)? (Đảo chính modal lên đầu câu)'
    },
    examples: [
      {
        en: 'Visitors must follow the temple dress code.',
        vi: 'Du khách phải tuân thủ quy định trang phục của ngôi đền.',
        note: 'Đúng: "must follow" (không dùng "must to follow" hay "must following").'
      },
      {
        en: 'She will be able to speak Thai fluently next year.',
        vi: 'Cô ấy sẽ có thể nói tiếng Thái lưu loát vào năm sau.',
        note: 'Không được nói "will can"; phải thay "can" bằng "be able to".'
      },
      {
        en: "You shouldn't point your finger at elders.",
        vi: 'Bạn không nên chỉ ngón tay vào người lớn tuổi.',
        note: 'Phủ định trực tiếp bằng "shouldn\'t", không dùng "don\'t should".'
      },
      {
        en: 'Could you tell me whether tipping is customary here?',
        vi: 'Bạn có thể cho tôi biết tiền boa có phải thông lệ ở đây không?',
        note: 'Câu hỏi đảo trực tiếp "Could you", không dùng "Do you could".'
      },
      {
        en: 'He might have to cancel his trip due to a family emergency.',
        vi: 'Có thể anh ấy sẽ phải hủy chuyến đi vì việc khẩn cấp gia đình.',
        note: 'Muốn ghép ý "có thể" + "phải", không viết "might must", mà viết "might have to".'
      }
    ],
    commonMistakes: [
      {
        wrong: 'Students will can join the international exchange program next semester.',
        correct: 'Students will be able to join the international exchange program next semester.',
        explanationVi: 'Không bao giờ đặt 2 modal verbs ("will" + "can") cạnh nhau; dùng "will be able to".'
      },
      {
        wrong: "You don't must remove your hat indoors here.",
        correct: "You don't have to remove your hat indoors here.",
        explanationVi: 'Không dùng "don\'t" trước "must", và lưu ý "must not" nghĩa là CẤM, còn "không cần thiết" phải dùng "don\'t have to".'
      },
      {
        wrong: 'Did she could understand the local dialect?',
        correct: 'Could she understand the local dialect? (hoặc: Was she able to understand...?)',
        explanationVi: 'Không dùng trợ động từ "Did" cho modal "could".'
      }
    ],
    comparison: {
      title: 'Sửa nhanh 4 lỗi kinh điển của Modals',
      headers: ['Lỗi thường gặp', 'Cách sửa chuẩn', 'Lý do'],
      rows: [
        ['can to speak / must to go', 'can speak / must go', 'Không dùng "to" sau modal'],
        ['will can / might must', 'will be able to / might have to', 'Không xếp 2 modals cạnh nhau'],
        ["don't should / didn't can", "shouldn't / couldn't", 'Không dùng do/does/did cho modal'],
        ['she musts / he cans', 'she must / he can', 'Modal không chia "-s"']
      ]
    },
    summary: [
      'Tuyệt đối không: modal + to V, modal + -s, 2 modals cạnh nhau, do/did + modal.',
      'Thay thế khi cần ghép thì tương lai: "will can" -> "will be able to"; "will must" -> "will have to".',
      'Phân biệt nghĩa phủ định: "mustn\'t" (cấm) vs. "don\'t have to" (không bắt buộc).'
    ],
    exercises: [
      {
        id: 'u1-t5-q1',
        type: 'mcq',
        question: 'After taking this etiquette course, interns ______ communicate much more confidently with global clients.',
        options: ['will can', 'will be able to', 'can to', 'will able to'],
        correctIndex: 1,
        explanationVi: 'Không dùng "will can" cạnh nhau; tương lai của khả năng dùng "will be able to".',
        optionExplanations: [
          'Sai: hai động từ khiếm khuyết "will" và "can" không đứng cạnh nhau.',
          'Đúng: "will be able to + V(bare)" đúng ngữ pháp.',
          'Sai: thừa "to" sau "can".',
          'Sai: thiếu động từ "be" trong "be able to".'
        ]
      },
      {
        id: 'u1-t5-q2',
        type: 'mcq',
        question: 'In casual gatherings here, guests ______ wear a suit and tie—smart casual is fine.',
        options: ["don't must", "mustn't", "don't have to", 'not have to'],
        correctIndex: 2,
        explanationVi: '"Không bắt buộc" dùng "don\'t have to"; "mustn\'t" nghĩa là bị cấm.',
        optionExplanations: [
          'Sai: không dùng trợ động từ "don\'t" trước "must".',
          'Sai: "mustn\'t" mang nghĩa CẤM mặc vest, sai ngữ cảnh "smart casual is fine".',
          'Đúng: "don\'t have to" = không cần thiết / không bắt buộc.',
          'Sai: thiếu trợ động từ "don\'t".'
        ]
      },
      {
        id: 'u1-t5-q3',
        type: 'mcq',
        question: 'Which sentence has NO grammar error?',
        options: [
          'She might has to reschedule her flight.',
          'Do you must attend the cultural briefing?',
          'He could explain the custom clearly.',
          'We should to bring some fruit for the host.'
        ],
        correctIndex: 2,
        explanationVi: '"He could explain..." dùng modal + V(bare) hoàn toàn chuẩn.',
        optionExplanations: [
          'Sai: sau "might" phải là "have to" nguyên mẫu, không chia "has".',
          'Sai: không dùng "Do" để hỏi với "must" (dùng "Do you have to...?").',
          'Đúng: "could" + V nguyên mẫu "explain".',
          'Sai: thừa "to" sau "should".'
        ]
      },
      {
        id: 'u1-t5-q4',
        type: 'fill',
        question: 'Fix the modal error: "Next month, travelers ______ (will / can) apply for the electronic visa online."',
        correctAnswer: 'will be able to',
        acceptableAnswers: ['will be able to'],
        explanationVi: 'Thay "will can" bằng "will be able to".',
        commonTrapVi: 'Không viết "will can" hoặc "will able to".'
      },
      {
        id: 'u1-t5-q5',
        type: 'fill',
        question: 'Complete the negative modal sentence: "You ______ (should / not) speak loudly inside a quiet shrine."',
        correctAnswer: "shouldn't",
        acceptableAnswers: ["shouldn't", 'should not'],
        explanationVi: 'Phủ định trực tiếp với "should not / shouldn\'t", không dùng "don\'t should".',
        commonTrapVi: 'Không thêm "to" hay "don\'t".'
      },
      {
        id: 'u1-t5-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "Tourists (A) must to remove (B) their hats before (C) entering (D) the historic memorial."',
        options: ['(A) must to remove', '(B) their hats before', '(C) entering', '(D) the historic memorial'],
        correctIndex: 0,
        explanationVi: 'Thừa "to" sau "must" -> sửa thành "must remove".',
        optionExplanations: [
          'Đúng (đây là phần sai): sau "must" không có "to".',
          'Sai (phần này đúng): cụm danh từ và giới từ chuẩn.',
          'Sai (phần này đúng): sau giới từ "before" dùng V-ing "entering".',
          'Sai (phần này đúng): cụm danh từ đúng.'
        ]
      },
      {
        id: 'u1-t5-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "If the train is delayed, (A) we (B) might must (C) take a taxi (D) to the hotel."',
        options: ['(A) we', '(B) might must', '(C) take a taxi', '(D) to the hotel'],
        correctIndex: 1,
        explanationVi: 'Không đặt 2 modal verbs "might" và "must" cạnh nhau -> sửa thành "might have to".',
        optionExplanations: [
          'Sai (phần này đúng): đại từ chủ ngữ "we" chuẩn.',
          'Đúng (đây là phần sai): hai modals không đi liền nhau; dùng "might have to".',
          'Sai (phần này đúng): cụm động từ "take a taxi" đúng.',
          'Sai (phần này đúng): giới từ "to" chỉ điểm đến đúng.'
        ]
      },
      {
        id: 'u1-t5-q8',
        type: 'transform',
        question: 'Correct the sentence: "Did he can understand the instructions?" -> ______ understand the instructions?',
        correctAnswer: 'Could he',
        acceptableAnswers: ['Could he', 'Was he able to'],
        explanationVi: 'Không dùng "Did + can"; dùng "Could he..." hoặc "Was he able to...".',
        commonTrapVi: 'Không giữ "Did" hay "can" ở quá khứ.'
      },
      {
        id: 'u1-t5-q9',
        type: 'transform',
        question: 'Correct the sentence: "She wills bring a traditional dessert." -> She ______ a traditional dessert.',
        correctAnswer: 'will bring',
        acceptableAnswers: ['will bring'],
        explanationVi: 'Modal "will" không bao giờ thêm "-s".',
        commonTrapVi: 'Không thêm "-s" vào "will" hay "bring".'
      },
      {
        id: 'u1-t5-q10',
        type: 'completion',
        question: 'Complete accurately: "Even if you arrive late, ______."',
        options: [
          "you don't have to apologize repeatedly",
          "you don't must apologize repeatedly",
          'you should to apologize once',
          'you might can join the next session'
        ],
        correctIndex: 0,
        explanationVi: '"don\'t have to apologize" là cấu trúc đúng ngữ pháp và tự nhiên.',
        optionExplanations: [
          'Đúng: "don\'t have to + V(bare)" hoàn toàn chính xác.',
          'Sai: không dùng "don\'t" trước "must".',
          'Sai: thừa "to" sau "should".',
          'Sai: không ghép 2 modals "might can".'
        ]
      }
    ]
  },
  {
    id: 'u1-t6',
    unitId: 1,
    order: 6,
    title: 'Can and Be Able to: Present and Past',
    viSubtitle: 'Diễn đạt khả năng ở Hiện tại và Quá khứ (Can vs. Be able to)',
    explanation:
      'Ở hiện tại, cả "can" và "am/is/are able to" đều diễn tả khả năng, trong đó "can" tự nhiên và phổ biến hơn khi nói; "be able to" hơi trang trọng hơn. Ở quá khứ, "could" dùng cho khả năng CHUNG trong quá khứ (ví dụ: biết bơi hồi nhỏ), còn khi nói bạn ĐÃ LÀM ĐƯỢC một việc cụ thể khó khăn trong một lần nhất định ở quá khứ, phải dùng "was / were able to" (hoặc "managed to"), KHÔNG dùng "could" ở thể khẳng định! Tuy nhiên ở thể phủ định quá khứ, cả "couldn\'t" và "wasn\'t/weren\'t able to" đều dùng được.',
    formulas: {
      affirmative: 'Hiện tại: S + can / am-is-are able to + V | Quá khứ (chung): S + could + V | Quá khứ (1 lần cụ thể): S + was/were able to + V',
      negative: "Hiện tại: S + can't / am-is-are not able to + V | Quá khứ: S + couldn't / wasn't-weren't able to + V",
      question: 'Can / Could + S + V? | Am/Is/Are/Was/Were + S + able to + V?'
    },
    examples: [
      {
        en: 'Mei can speak Mandarin, English, and Vietnamese.',
        vi: 'Mei có thể nói tiếng Quan Thoại, tiếng Anh và tiếng Việt.',
        note: 'Khả năng ở hiện tại -> dùng "can" rất tự nhiên.'
      },
      {
        en: 'All exchange students are able to use the campus library.',
        vi: 'Tất cả sinh viên trao đổi đều có thể sử dụng thư viện trường.',
        note: '"are able to" mang sắc thái trang trọng hơn một chút trong văn bản quy định.'
      },
      {
        en: 'When I was a child, I could memorize short poems easily.',
        vi: 'Khi còn nhỏ, tôi có thể học thuộc các bài thơ ngắn rất dễ dàng.',
        note: 'Khả năng chung kéo dài trong quá khứ -> dùng "could".'
      },
      {
        en: 'Our flight was delayed, but we were able to catch the last shuttle bus.',
        vi: 'Chuyến bay bị trễ, nhưng chúng tôi đã kịp bắt được chuyến xe trung chuyển cuối cùng.',
        note: 'Thành công ở một tình huống cụ thể trong quá khứ -> BẮT BUỘC dùng "were able to", không dùng "could".'
      },
      {
        en: "Because of the loud music, I couldn't hear what the host said.",
        vi: 'Vì nhạc ồn quá nên tôi không thể nghe rõ chủ nhà nói gì.',
        note: 'Ở thể phủ định quá khứ, "couldn\'t" dùng được cho cả tình huống cụ thể lẫn chung chung.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'Luckily, we could find the embassy before it closed at 4:00 p.m. yesterday.',
        correct: 'Luckily, we were able to find the embassy before it closed at 4:00 p.m. yesterday.',
        explanationVi: 'Đây là thành công ở một lần cụ thể trong quá khứ (yesterday) -> không dùng "could", phải dùng "were able to".'
      },
      {
        wrong: 'She is able speak two foreign languages.',
        correct: 'She is able to speak two foreign languages.',
        explanationVi: 'Cấu trúc "be able to" luôn cần từ "to" trước động từ chính.'
      },
      {
        wrong: 'Were you can finish the cross-cultural report on time?',
        correct: 'Were you able to finish the cross-cultural report on time?',
        explanationVi: 'Không dùng "Were ... can"; dùng "Were you able to...?" hoặc "Could you...?".'
      }
    ],
    comparison: {
      title: 'Phân biệt Could và Was/Were able to trong Quá khứ',
      headers: ['Ngữ cảnh quá khứ', 'Could', 'Was / Were able to'],
      rows: [
        ['Khả năng chung hồi xưa (+)', 'Đúng (He could swim at age 5.)', 'Đúng (ít dùng hơn)'],
        ['Làm được 1 việc cụ thể khó khăn (+)', 'SAI (tránh dùng)', 'ĐÚNG (She was able to pass.)'],
        ['Không làm được (-)', 'ĐÚNG (couldn\'t)', 'ĐÚNG (wasn\'t able to)'],
        ['Đi với giác quan (see, hear, smell)', 'ĐÚNG (I could hear him.)', 'Đúng']
      ]
    },
    summary: [
      'Hiện tại: dùng "can" (thông dụng) hoặc "be able to" (trang trọng).',
      'Quá khứ 1 lần cụ thể (khẳng định): dùng "was / were able to", KHÔNG dùng "could".',
      'Quá khứ phủ định: dùng "couldn\'t" hoặc "wasn\'t/weren\'t able to" đều đúng.'
    ],
    exercises: [
      {
        id: 'u1-t6-q1',
        type: 'mcq',
        question: 'The street signs were only in Greek, but thanks to a friendly local, we ______ find our hotel.',
        options: ['could', 'were able to', 'can', 'are able to'],
        correctIndex: 1,
        explanationVi: 'Thành công trong một sự kiện cụ thể ở quá khứ ("were only in Greek... find our hotel") -> dùng "were able to".',
        optionExplanations: [
          'Sai: không dùng "could" cho một thành công cụ thể ở quá khứ ở thể khẳng định.',
          'Đúng: "were able to" chuẩn cho thành tựu cụ thể trong quá khứ.',
          'Sai: sai thì (hiện tại thay vì quá khứ).',
          'Sai: sai thì (hiện tại).'
        ]
      },
      {
        id: 'u1-t6-q2',
        type: 'mcq',
        question: 'Even at age six, my cousin ______ speak both French and Arabic at home.',
        options: ['could', 'can', 'is able to', 'able to'],
        correctIndex: 0,
        explanationVi: 'Nói về khả năng chung kéo dài khi còn nhỏ ("at age six") -> dùng "could".',
        optionExplanations: [
          'Đúng: "could" diễn tả khả năng chung trong quá khứ.',
          'Sai: sai thì hiện tại.',
          'Sai: sai thì hiện tại.',
          'Sai: thiếu động từ "to be".'
        ]
      },
      {
        id: 'u1-t6-q3',
        type: 'mcq',
        question: 'Because the instructions were unclear, I ______ complete the registration form last night.',
        options: ["wasn't able to", "weren't able to", "can't", 'was able'],
        correctIndex: 0,
        explanationVi: 'Chủ ngữ "I" ở quá khứ phủ định -> "wasn\'t able to" (hoặc "couldn\'t").',
        optionExplanations: [
          'Đúng: "I wasn\'t able to + V" đúng thì và ngôi.',
          'Sai: "I" không đi với "weren\'t".',
          'Sai: sai thì hiện tại ("last night" là quá khứ).',
          'Sai: thiếu "to" và ngược nghĩa ("unclear" -> không thể).'
        ]
      },
      {
        id: 'u1-t6-q4',
        type: 'fill',
        question: 'Complete with "was/were able to": "Despite the heavy fog, the pilot ______ land the plane safely."',
        correctAnswer: 'was able to',
        acceptableAnswers: ['was able to'],
        explanationVi: 'Thành công cụ thể trong quá khứ với chủ ngữ số ít "the pilot" -> "was able to".',
        commonTrapVi: 'Không dùng "could" ở đây.'
      },
      {
        id: 'u1-t6-q5',
        type: 'fill',
        question: 'Complete with "be able to": "Applicants must ______ (be able to) work well in diverse teams."',
        correctAnswer: 'be able to',
        acceptableAnswers: ['be able to'],
        explanationVi: 'Sau modal "must" giữ nguyên "be able to".',
        commonTrapVi: 'Không chia "are able to" sau "must".'
      },
      {
        id: 'u1-t6-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "Although the restaurant was packed, (A) we (B) could get a table (C) within ten minutes (D) yesterday."',
        options: ['(A) we', '(B) could get a table', '(C) within ten minutes', '(D) yesterday'],
        correctIndex: 1,
        explanationVi: 'Đặt được bàn trong 10 phút hôm qua là kết quả cụ thể trong quá khứ -> phải dùng "were able to get a table".',
        optionExplanations: [
          'Sai (phần này đúng): chủ ngữ "we" đúng.',
          'Đúng (đây là phần sai): phải sửa "could get" thành "were able to get".',
          'Sai (phần này đúng): cụm thời gian "within ten minutes" đúng.',
          'Sai (phần này đúng): trạng từ quá khứ "yesterday" đúng.'
        ]
      },
      {
        id: 'u1-t6-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "Is your roommate (A) able (B) use chopsticks (C) without dropping (D) the noodles?"',
        options: ['(A) able', '(B) use chopsticks', '(C) without dropping', '(D) the noodles'],
        correctIndex: 1,
        explanationVi: 'Sau "able" phải có "to" -> sửa thành "to use chopsticks".',
        optionExplanations: [
          'Sai (phần này đúng): "Is your roommate able..." đúng trật tự.',
          'Đúng (đây là phần sai): thiếu "to" trước động từ "use".',
          'Sai (phần này đúng): sau giới từ "without" dùng V-ing.',
          'Sai (phần này đúng): danh từ đúng.'
        ]
      },
      {
        id: 'u1-t6-q8',
        type: 'transform',
        question: 'Rewrite using "able": "Can she attend the cultural orientation?" -> Is she ______ the cultural orientation?',
        correctAnswer: 'able to attend',
        acceptableAnswers: ['able to attend'],
        explanationVi: '"Can + S + V?" đổi sang "Is + S + able to + V?".',
        commonTrapVi: 'Đừng quên chữ "to" sau "able".'
      },
      {
        id: 'u1-t6-q9',
        type: 'transform',
        question: 'Rewrite using "were able to": "They managed to solve the misunderstanding politely." -> They ______ the misunderstanding politely.',
        correctAnswer: 'were able to solve',
        acceptableAnswers: ['were able to solve'],
        explanationVi: '"managed to + V" ở quá khứ tương đương với "were able to + V".',
        commonTrapVi: 'Dùng "were" vì chủ ngữ là "They".'
      },
      {
        id: 'u1-t6-q10',
        type: 'completion',
        question: 'Choose the best completion: "The line at passport control was huge, yet ______."',
        options: [
          'we were able to catch our connecting flight',
          'we could catch our connecting flight',
          'we are able catch our connecting flight',
          'we able to caught our connecting flight'
        ],
        correctIndex: 0,
        explanationVi: 'Tình huống cụ thể vượt qua khó khăn trong quá khứ -> "were able to catch".',
        optionExplanations: [
          'Đúng: đúng thì quá khứ và quy tắc "were able to" cho 1 sự kiện cụ thể.',
          'Sai: tránh dùng "could" khẳng định cho thành công cụ thể một lần trong quá khứ.',
          'Sai: sai thì hiện tại và thiếu "to".',
          'Sai: thiếu "were" và chia sai động từ "caught" sau "to".'
        ]
      }
    ]
  },
  {
    id: 'u1-t7',
    unitId: 1,
    order: 7,
    title: 'Be Able to: Present Perfect',
    viSubtitle: 'Khả năng trong thì Hiện tại hoàn thành (have/has been able to)',
    explanation:
      'Động từ khiếm khuyết "can" KHÔNG có dạng phân từ II nên không thể chia thì Hiện tại hoàn thành (không có "have canned"). Để nói ai đó "đã có thể làm gì từ trước đến nay" hoặc "vừa mới xoay xở làm được gì", tiếng Anh bắt buộc dùng "have / has been able to + V(bare)".',
    formulas: {
      affirmative: 'S + have / has + been able to + V(bare)',
      negative: "S + haven't / hasn't + been able to + V(bare)",
      question: 'Have / Has + S + been able to + V(bare)?'
    },
    examples: [
      {
        en: 'Since moving to Tokyo, Linh has been able to make many local friends.',
        vi: 'Từ khi chuyển đến Tokyo, Linh đã có thể kết nhiều bạn người bản địa.',
        note: 'Mệnh đề "Since moving..." đòi hỏi Hiện tại hoàn thành -> dùng "has been able to".'
      },
      {
        en: "I haven't been able to reach the travel agency all morning.",
        vi: 'Cả sáng nay tôi vẫn chưa thể liên lạc được với công ty du lịch.',
        note: 'Phủ định trong khoảng thời gian chưa kết thúc ("all morning") -> "haven\'t been able to".'
      },
      {
        en: 'Have you been able to adjust to the different meal times yet?',
        vi: 'Bạn đã quen được với giờ giấc ăn uống khác biệt ở đây chưa?',
        note: 'Câu hỏi với "yet" dùng "Have + S + been able to + V?".'
      },
      {
        en: 'So far, our team has been able to avoid major cultural misunderstandings.',
        vi: 'Cho đến nay, nhóm chúng tôi vẫn tránh được các hiểu lầm văn hóa nghiêm trọng.',
        note: '"So far" (cho đến nay) đi với Hiện tại hoàn thành -> "has been able to".'
      },
      {
        en: 'They have never been able to agree on a polite way to refuse invitations.',
        vi: 'Họ chưa bao giờ thống nhất được cách từ chối lời mời sao cho lịch sự.',
        note: 'Trạng từ "never" đứng giữa "have" và "been able to".'
      }
    ],
    commonMistakes: [
      {
        wrong: 'I have could speak more confidently since the workshop.',
        correct: 'I have been able to speak more confidently since the workshop.',
        explanationVi: '"can / could" không có thì Hiện tại hoàn thành -> phải dùng "have been able to".'
      },
      {
        wrong: "She hasn't be able to contact her host family yet.",
        correct: "She hasn't been able to contact her host family yet.",
        explanationVi: 'Sau "has/have" phải là phân từ II "been", không dùng "be".'
      },
      {
        wrong: 'Have you been able finding a good etiquette guide?',
        correct: 'Have you been able to find a good etiquette guide?',
        explanationVi: 'Sau "been able" luôn là "to + V(bare)", không dùng V-ing.'
      }
    ],
    comparison: {
      title: 'Can / Be able to qua 3 mốc thời gian',
      headers: ['Thì', 'Cấu trúc đúng', 'Ví dụ'],
      rows: [
        ['Hiện tại đơn', 'can / am-is-are able to + V', 'She can greet guests in Korean.'],
        ['Quá khứ (1 lần cụ thể)', 'was / were able to + V', 'Yesterday she was able to help me.'],
        ['Hiện tại hoàn thành', 'have / has been able to + V', 'Lately she has been able to help everyone.'],
        ['Tương lai', 'will be able to + V', 'Soon she will be able to lead tours.']
      ]
    },
    summary: [
      'Không có "have can" hay "have could"; luôn dùng "have/has been able to + V".',
      'Thường đi kèm dấu hiệu Hiện tại hoàn thành: since, for, so far, lately, yet, never.',
      'Chú ý chia "been" (không phải "be") và giữ "to + V(bare)".'
    ],
    exercises: [
      {
        id: 'u1-t7-q1',
        type: 'mcq',
        question: 'Since arriving in Hanoi last month, Daniel ______ practice his Vietnamese every morning.',
        options: ['has could', 'has been able to', 'have been able to', 'is able to'],
        correctIndex: 1,
        explanationVi: '"Since arriving..." yêu cầu Hiện tại hoàn thành với chủ ngữ số ít "Daniel" -> "has been able to".',
        optionExplanations: [
          'Sai: không tồn tại dạng "has could".',
          'Đúng: "has been able to" chuẩn Hiện tại hoàn thành.',
          'Sai: "Daniel" là ngôi 3 số ít, phải dùng "has", không dùng "have".',
          'Sai: sai thì (HTĐ không đi với mốc "Since arriving...").'
        ]
      },
      {
        id: 'u1-t7-q2',
        type: 'mcq',
        question: 'We ______ find any English menus in this traditional neighborhood so far.',
        options: ["haven't been able to", "hasn't been able to", "haven't could", "weren't able"],
        correctIndex: 0,
        explanationVi: '"so far" (cho đến nay) dùng HTHT phủ định với chủ ngữ "We" -> "haven\'t been able to".',
        optionExplanations: [
          'Đúng: đúng ngôi "We", đúng thì HTHT và đủ "to".',
          'Sai: "We" không đi với "hasn\'t".',
          'Sai: không có "haven\'t could".',
          'Sai: thiếu "to" và sai thì với "so far".'
        ]
      },
      {
        id: 'u1-t7-q3',
        type: 'mcq',
        question: '______ your classmates been able to finish the cultural interview project yet?',
        options: ['Did', 'Have', 'Has', 'Are'],
        correctIndex: 1,
        explanationVi: 'Câu hỏi HTHT với "been able to ... yet" và chủ ngữ số nhiều "classmates" -> mở đầu bằng "Have".',
        optionExplanations: [
          'Sai: "Did" không đi với "been able to".',
          'Đúng: "Have + S(số nhiều) + been able to...?".',
          'Sai: "classmates" là số nhiều, không dùng "Has".',
          'Sai: "Are" không đi với "been".'
        ]
      },
      {
        id: 'u1-t7-q4',
        type: 'fill',
        question: 'Complete in Present Perfect: "She ______ (never / be able to) understand why some jokes are taboo."',
        correctAnswer: 'has never been able to',
        acceptableAnswers: ['has never been able to'],
        explanationVi: 'HTHT với "never" và chủ ngữ "She" -> "has never been able to".',
        commonTrapVi: 'Nhớ đặt "never" trước "been" và giữ đủ "to".'
      },
      {
        id: 'u1-t7-q5',
        type: 'fill',
        question: 'Complete in Present Perfect negative: "I ______ (not / be able to) sleep well since the flight from London."',
        correctAnswer: "haven't been able to",
        acceptableAnswers: ["haven't been able to", 'have not been able to'],
        explanationVi: 'Mệnh đề có "since..." -> "haven\'t been able to".',
        commonTrapVi: 'Không viết "haven\'t be able to".'
      },
      {
        id: 'u1-t7-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "For the past two weeks, (A) Maria (B) has be able to (C) cook several local dishes (D) by herself."',
        options: ['(A) Maria', '(B) has be able to', '(C) cook several local dishes', '(D) by herself'],
        correctIndex: 1,
        explanationVi: 'Sau "has" phải là phân từ II "been" -> sửa thành "has been able to".',
        optionExplanations: [
          'Sai (phần này đúng): chủ ngữ riêng "Maria" đúng.',
          'Đúng (đây là phần sai): dùng sai "be" thay vì "been".',
          'Sai (phần này đúng): V(bare) "cook" sau "to" chuẩn.',
          'Sai (phần này đúng): "by herself" đúng.'
        ]
      },
      {
        id: 'u1-t7-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "(A) Have you (B) could (C) talk with the exchange coordinator (D) yet?"',
        options: ['(A) Have you', '(B) could', '(C) talk with the exchange coordinator', '(D) yet'],
        correctIndex: 1,
        explanationVi: 'Không dùng "Have ... could"; phải đổi thành "Have you been able to".',
        optionExplanations: [
          'Sai (phần này đúng): trợ động từ "Have" + "you" đúng.',
          'Đúng (đây là phần sai): "could" không dùng trong Hiện tại hoàn thành.',
          'Sai (phần này đúng): cụm động từ "talk with..." chuẩn.',
          'Sai (phần này đúng): "yet" đứng cuối câu hỏi HTHT chuẩn.'
        ]
      },
      {
        id: 'u1-t7-q8',
        type: 'transform',
        question: 'Rewrite in Present Perfect using "since": "He can\'t attend meetings." -> Since Tuesday, he ______ attend meetings.',
        correctAnswer: "hasn't been able to",
        acceptableAnswers: ["hasn't been able to", 'has not been able to'],
        explanationVi: 'Đổi "can\'t" sang HTHT phủ định với "he" -> "hasn\'t been able to".',
        commonTrapVi: 'Không dùng "couldn\'t" sau "Since Tuesday".'
      },
      {
        id: 'u1-t7-q9',
        type: 'transform',
        question: 'Rewrite in Present Perfect: "Did you manage to find a host family yet?" -> Have you ______ a host family yet?',
        correctAnswer: 'been able to find',
        acceptableAnswers: ['been able to find'],
        explanationVi: '"Have you + been able to + find...?" diễn đạt khả năng hoàn thành cho đến hiện tại.',
        commonTrapVi: 'Nhớ giữ nguyên mẫu "find" sau "to".'
      },
      {
        id: 'u1-t7-q10',
        type: 'completion',
        question: 'Complete naturally: "Thanks to the translation app, ______ since the trip began."',
        options: [
          'we have been able to order food easily',
          'we have could order food easily',
          'we has been able to order food easily',
          'we were able ordering food easily'
        ],
        correctIndex: 0,
        explanationVi: 'Mốc "since the trip began" cần HTHT "we have been able to order".',
        optionExplanations: [
          'Đúng: đúng ngôi, đúng thì HTHT và đúng mẫu "been able to + V".',
          'Sai: không có "have could".',
          'Sai: "we" không đi với "has".',
          'Sai: sai thì và sai V-ing sau "able".'
        ]
      }
    ]
  },
  {
    id: 'u1-t8',
    unitId: 1,
    order: 8,
    title: 'Tag Questions: Short Answers',
    viSubtitle: 'Cách trả lời ngắn cho Câu hỏi đuôi',
    explanation:
      'Đây là phần Grammar Expander cực kỳ hay gây nhầm lẫn cho người Việt! Trong tiếng Anh, câu trả lời ngắn "Yes / No" cho Tag Question KHÔNG dựa theo nghĩa "đúng vậy / không phải" của tiếng Việt, mà LUÔN dựa theo SỰ THẬT của hành động: Nếu sự thật là CÓ làm/đúng -> trả lời "Yes, S + auxiliary"; Nếu sự thật là KHÔNG làm/không đúng -> trả lời "No, S + auxiliary + not" (kể cả khi vế chính là câu phủ định!).',
    formulas: {
      affirmative: 'Nếu sự thật là CÓ: Yes, + pronoun + auxiliary. (VD: A: You didn\'t eat pork, did you? -> B nếu CÓ ăn: Yes, I did.)',
      negative: "Nếu sự thật là KHÔNG: No, + pronoun + auxiliary + n't. (VD: A: You didn't eat pork, did you? -> B nếu KHÔNG ăn: No, I didn't.)",
      question: 'Mẹo nhớ: Trả lời theo SỰ THẬT, KHÔNG trả lời "Yes, I didn\'t" hay "No, I did"!'
    },
    examples: [
      {
        en: "A: You don't live near campus, do you?  B: No, I don't. I take the bus.",
        vi: 'A: Bạn không sống gần trường đúng không?  B: Đúng rồi, tôi không sống gần trường. Tôi đi xe buýt.',
        note: 'Sự thật là "không sống" -> tiếng Anh trả lời "No, I don\'t" (không nói "Yes, I don\'t").'
      },
      {
        en: "A: You don't live near campus, do you?  B: Yes, I do! My apartment is two blocks away.",
        vi: 'A: Bạn không sống gần trường đúng không?  B: Có chứ! Căn hộ của tôi cách có 2 dãy nhà thôi.',
        note: 'Sự thật là "có sống" -> trả lời "Yes, I do".'
      },
      {
        en: "A: He's been to Japan before, hasn't he?  B: Yes, he has.",
        vi: 'A: Anh ấy từng đến Nhật rồi phải không?  B: Đúng vậy, anh ấy đi rồi.',
        note: 'Khớp trợ động từ "has" của vế chính.'
      },
      {
        en: "A: She can't speak Thai, can she?  B: No, she can't.",
        vi: 'A: Cô ấy không nói được tiếng Thái nhỉ?  B: Ừ, cô ấy không nói được.',
        note: 'Không bao giờ trộn "Yes" với "can\'t" hay "No" với "can".'
      },
      {
        en: "A: They arrived on time, didn't they?  B: No, they didn't. The traffic was terrible.",
        vi: 'A: Họ đến đúng giờ phải không?  B: Không, họ không đến đúng giờ. Kẹt xe kinh khủng.',
        note: 'Khớp trợ động từ quá khứ "did/didn\'t".'
      }
    ],
    commonMistakes: [
      {
        wrong: "A: You didn't bring a gift, did you?  B: Yes, I didn't.",
        correct: "A: You didn't bring a gift, did you?  B: No, I didn't.",
        explanationVi: 'Người Việt hay dịch "Vâng, tôi không mang" thành "Yes, I didn\'t" — ĐÂY LÀ LỖI SAI! "Yes" chỉ đi với khẳng định, "No" chỉ đi với phủ định.'
      },
      {
        wrong: "A: She isn't coming tonight, is she?  B: No, she is.",
        correct: "A: She isn't coming tonight, is she?  B: Yes, she is.",
        explanationVi: 'Nếu thực tế cô ấy CÓ đến, phải trả lời "Yes, she is", không bao giờ ghép "No" với "is".'
      },
      {
        wrong: "A: You like formal events, don't you?  B: Yes, I like.",
        correct: "A: You like formal events, don't you?  B: Yes, I do.",
        explanationVi: 'Trả lời ngắn dùng trợ động từ ("do"), không lặp lại động từ thường ("like").'
      }
    ],
    comparison: {
      title: 'Cách trả lời đúng khi gặp Tag Question phủ định: "You don\'t eat spicy food, do you?"',
      headers: ['Thực tế của bạn', 'Tiếng Việt nghĩ', 'Tiếng Anh ĐÚNG', 'Tiếng Anh SAI'],
      rows: [
        ['Bạn KHÔNG ăn cay', '"Đúng rồi, tôi không ăn"', "No, I don't.", "Yes, I don't."],
        ['Bạn CÓ ăn cay', '"Không, tôi có ăn mà"', 'Yes, I do.', 'No, I do.']
      ]
    },
    summary: [
      'Quy tắc bất di bất dịch: "Yes" luôn đi với khẳng định; "No" luôn đi với phủ định.',
      'Trả lời theo SỰ THẬT, bất kể câu hỏi đuôi phía trước là khẳng định hay phủ định.',
      'Dùng đúng trợ động từ (do/did/is/has/can/will), không lặp lại động từ thường.'
    ],
    exercises: [
      {
        id: 'u1-t8-q1',
        type: 'mcq',
        question: 'A: "You haven\'t met our exchange student from Peru, have you?"  B (who has NOT met him): "______"',
        options: ["Yes, I haven't.", "No, I haven't.", 'Yes, I have.', 'No, I did.'],
        correctIndex: 1,
        explanationVi: 'Sự thật là B CHƯA gặp -> bắt buộc dùng "No, I haven\'t.".',
        optionExplanations: [
          'Sai: không bao giờ ghép "Yes" với phủ định "haven\'t".',
          'Đúng: sự thật phủ định dùng "No + S + haven\'t".',
          'Sai: ngược với dữ kiện "has NOT met him".',
          'Sai: sai trợ động từ ("have", không phải "did").'
        ]
      },
      {
        id: 'u1-t8-q2',
        type: 'mcq',
        question: 'A: "He doesn\'t work on Saturdays, does he?"  B (who knows he ACTUALLY works on Saturdays): "______ He has a morning shift."',
        options: ["Yes, he doesn't.", 'No, he does.', 'Yes, he does.', "No, he doesn't."],
        correctIndex: 2,
        explanationVi: 'Thực tế anh ấy CÓ làm việc vào thứ Bảy -> trả lời khẳng định "Yes, he does.".',
        optionExplanations: [
          'Sai: không ghép "Yes" với "doesn\'t".',
          'Sai: không ghép "No" với "does".',
          'Đúng: thực tế CÓ làm việc -> "Yes, he does.".',
          'Sai: trái với thông tin "He has a morning shift".'
        ]
      },
      {
        id: 'u1-t8-q3',
        type: 'mcq',
        question: 'A: "They arrived at the airport on time, didn\'t they?"  B: "______. Their flight landed early."',
        options: ['Yes, they did.', 'Yes, they arrived.', 'No, they did.', "No, they didn't."],
        correctIndex: 0,
        explanationVi: 'Chuyến bay hạ cánh sớm tức là họ CÓ đến đúng giờ -> "Yes, they did.".',
        optionExplanations: [
          'Đúng: dùng trợ động từ "did" khớp thì quá khứ đơn.',
          'Sai: câu trả lời ngắn không dùng động từ thường "arrived".',
          'Sai: không ghép "No" với "did".',
          'Sai: mâu thuẫn với "landed early".'
        ]
      },
      {
        id: 'u1-t8-q4',
        type: 'fill',
        question: 'Complete the short answer (meaning she IS NOT offended): A: "She isn\'t offended, is she?"  B: "______, she isn\'t."',
        correctAnswer: 'No',
        acceptableAnswers: ['No', 'no'],
        explanationVi: 'Đi với "she isn\'t" phải là "No".',
        commonTrapVi: 'Đừng dịch theo tiếng Việt mà điền "Yes".'
      },
      {
        id: 'u1-t8-q5',
        type: 'fill',
        question: 'Complete the short answer: A: "You can attend the dinner tonight, can\'t you?"  B: "Yes, ______."',
        correctAnswer: 'I can',
        acceptableAnswers: ['I can'],
        explanationVi: 'Khớp đại từ "I" và modal "can" -> "Yes, I can.".',
        commonTrapVi: 'Không viết "Yes, I do".'
      },
      {
        id: 'u1-t8-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "A: You (A) didn\'t forget the host\'s gift, (B) did you?  B: (C) Yes, (D) I didn\'t."',
        options: ["(A) didn't forget", '(B) did you', '(C) Yes', "(D) I didn't"],
        correctIndex: 2,
        explanationVi: 'Không bao giờ ghép "Yes" với "I didn\'t" -> sửa "Yes" thành "No".',
        optionExplanations: [
          'Sai (phần này đúng): quá khứ đơn phủ định chuẩn.',
          'Sai (phần này đúng): đuôi khẳng định "did you" chuẩn.',
          'Đúng (đây là phần sai): phải là "No, I didn\'t".',
          'Sai (phần này đúng nếu đứng sau No): trợ động từ quá khứ phủ định.'
        ]
      },
      {
        id: 'u1-t8-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "A: Minh speaks English well, (A) doesn\'t he?  B: (B) Yes, (C) he (D) speaks."',
        options: ["(A) doesn't he", '(B) Yes', '(C) he', '(D) speaks'],
        correctIndex: 3,
        explanationVi: 'Câu trả lời ngắn phải dùng trợ động từ "does", không dùng "speaks".',
        optionExplanations: [
          'Sai (phần này đúng): tag question đúng.',
          'Sai (phần này đúng): "Yes" đúng.',
          'Sai (phần này đúng): đại từ "he" đúng.',
          'Đúng (đây là phần sai): phải sửa thành "does".'
        ]
      },
      {
        id: 'u1-t8-q8',
        type: 'transform',
        question: 'Give a short negative answer: A: "You\'ve never been to Bangkok, have you?" -> B (never been): ______, I haven\'t.',
        correctAnswer: 'No',
        acceptableAnswers: ['No', 'no'],
        explanationVi: 'Thực tế chưa từng đi -> "No, I haven\'t.".',
        commonTrapVi: 'Không viết "Yes, I haven\'t".'
      },
      {
        id: 'u1-t8-q9',
        type: 'transform',
        question: 'Give a short positive answer: A: "She doesn\'t mind waiting, does she?" -> B (she actually doesn\'t mind -> wait: she DOES mind): ______, she does!',
        correctAnswer: 'Yes',
        acceptableAnswers: ['Yes', 'yes'],
        explanationVi: 'Thực tế là CÓ phiền ("she does") -> bắt buộc dùng "Yes, she does!".',
        commonTrapVi: 'Không ghép "No" với "she does".'
      },
      {
        id: 'u1-t8-q10',
        type: 'completion',
        question: 'Complete the dialogue: "A: That isn\'t considered rude in your country, is it?  B: Actually, ______—you shouldn\'t do it!"',
        options: ['yes, it is', 'no, it is', "yes, it isn't", "no, it doesn't"],
        correctIndex: 0,
        explanationVi: '"you shouldn\'t do it!" nghĩa là thực tế CÓ bị coi là bất lịch sự -> "yes, it is".',
        optionExplanations: [
          'Đúng: "yes, it is" khẳng định thực tế đúng là bất lịch sự.',
          'Sai: không ghép "no" với "it is".',
          'Sai: không ghép "yes" với "it isn\'t".',
          'Sai: sai trợ động từ ("is", không phải "does").'
        ]
      }
    ]
  }
];
