export const UNIT_3_TOPICS = [
  {
    id: 'u3-t1',
    unitId: 3,
    order: 1,
    title: 'Noun Clauses as Direct Objects',
    viSubtitle: 'Mệnh đề danh từ làm tân ngữ trực tiếp',
    explanation:
      'Mệnh đề danh từ (Noun Clause) là một mệnh đề có đủ chủ ngữ và động từ (S + V) nhưng đóng vai trò như một danh từ. Trong Unit 3 (What We Read), mệnh đề danh từ thường đứng ngay sau các động từ chỉ suy nghĩ, niềm tin hoặc cảm xúc (think, believe, hope, know, guess, suppose, hear, forget, remember) để làm TÂN NGỮ TRỰC TIẾP. Từ "that" mở đầu mệnh đề danh từ có thể giữ lại (trang trọng hơn) hoặc lược bỏ (tự nhiên khi nói).',
    formulas: {
      affirmative: 'S + V (think, believe, know, hope, guess...) + (that) + S + V',
      negative: "S + don't/doesn't + V + (that) + S + V  |  hoặc: S + V + (that) + S + don't/doesn't + V",
      question: 'Do/Does/Did + S + think / believe / know + (that) + S + V?'
    },
    examples: [
      {
        en: 'I think (that) this historical novel is a real page-turner.',
        vi: 'Tôi nghĩ rằng cuốn tiểu thuyết lịch sử này thực sự rất lôi cuốn.',
        note: 'Mệnh đề "(that) this historical novel is a real page-turner" làm tân ngữ cho "think".'
      },
      {
        en: 'Many readers believe that printed books help them remember details better.',
        vi: 'Nhiều độc giả tin rằng sách in giúp họ nhớ chi tiết tốt hơn.',
        note: 'Giữ "that" làm câu rõ ràng, mạch lạc hơn trong văn viết học thuật.'
      },
      {
        en: 'Did you hear that the author is publishing a sequel next spring?',
        vi: 'Bạn có nghe tin tác giả sẽ xuất bản phần tiếp theo vào mùa xuân tới không?',
        note: 'Câu hỏi với "Did you hear (that)..." có mệnh đề danh từ theo sau.'
      },
      {
        en: "She hopes she'll finish reading the biography before Friday's book club.",
        vi: 'Cô ấy hy vọng mình sẽ đọc xong cuốn tiểu sử trước buổi câu lạc bộ sách thứ Sáu.',
        note: 'Lược bỏ "that" giúp câu hội thoại tự nhiên hơn.'
      },
      {
        en: "I don't suppose that sci-fi thriller will appeal to everyone.",
        vi: 'Tôi không cho rằng cuốn truyện khoa học viễn tưởng ly kỳ đó sẽ hợp gu tất cả mọi người.',
        note: 'Thường đặt phủ định ở động từ chính ("I don\'t suppose / think") trong tiếng Anh tự nhiên.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'I think that is a very informative article.',
        correct: 'I think that it is a very informative article. (hoặc: I think it is...)',
        explanationVi: 'Mệnh đề danh từ sau "that" BẮT BUỘC phải có chủ ngữ ("it"), không dùng "that" làm chủ ngữ trừ khi "that" là đại từ chỉ định ("I think that\'s...").'
      },
      {
        wrong: 'She believes what digital textbooks are cheaper.',
        correct: 'She believes that digital textbooks are cheaper.',
        explanationVi: 'Khi nối một lời khẳng định bình thường sau "believe/think", dùng "that", KHÔNG dùng "what".'
      },
      {
        wrong: 'Do you think does he read the newspaper every morning?',
        correct: 'Do you think (that) he reads the newspaper every morning?',
        explanationVi: 'Trong mệnh đề danh từ đứng sau "Do you think", không đảo trợ động từ "does" lên trước "he".'
      }
    ],
    comparison: {
      title: 'Phân biệt "that" trong Mệnh đề danh từ và "what"',
      headers: ['Liên từ', 'Chức năng trong mệnh đề', 'Ví dụ đúng'],
      rows: [
        ['that', 'Chỉ nối câu trần thuật đầy đủ (có thể bỏ)', 'I know (that) she loves mysteries.'],
        ['what', 'Bản thân mang nghĩa "cái gì / điều gì" (thiếu tân/chủ ngữ)', 'I know what she loves. (= cái mà cô ấy thích)']
      ]
    },
    summary: [
      'Mệnh đề danh từ làm tân ngữ theo công thức: S + Verb + (that) + S + V.',
      'Luôn phải có đủ Chủ ngữ + Động từ trong mệnh đề sau "that".',
      'Không đảo trợ động từ (do/does/did) trong mệnh đề danh từ.'
    ],
    exercises: [
      {
        id: 'u3-t1-q1',
        type: 'mcq',
        question: 'Most students in our class feel ______ audiobooks are great for long bus rides.',
        options: ['what', 'that', 'which', 'whom'],
        correctIndex: 1,
        explanationVi: 'Giới thiệu mệnh đề trần thuật đầy đủ sau "feel" -> dùng "that".',
        optionExplanations: [
          'Sai: sau "what" không thể là một mệnh đề đã đủ cả chủ ngữ lẫn tân ngữ.',
          'Đúng: "that" mở đầu mệnh đề danh từ làm tân ngữ trực tiếp cho "feel".',
          'Sai: "which" dùng trong mệnh đề quan hệ hoặc lựa chọn, không thay cho "that" ở đây.',
          'Sai: "whom" chỉ người.'
        ]
      },
      {
        id: 'u3-t1-q2',
        type: 'mcq',
        question: 'I heard ______ our favorite travel writer will visit the campus bookstore next week.',
        options: ['that', 'what', 'did', 'is'],
        correctIndex: 0,
        explanationVi: 'Mệnh đề sau "heard" đã đầy đủ ("our favorite travel writer will visit...") -> dùng "that".',
        optionExplanations: [
          'Đúng: "that" nối mệnh đề trần thuật làm tân ngữ cho "heard".',
          'Sai: không dùng "what" khi mệnh đề sau đã đầy đủ thành phần.',
          'Sai: không đảo trợ động từ "did".',
          'Sai: thừa động từ "is".'
        ]
      },
      {
        id: 'u3-t1-q3',
        type: 'mcq',
        question: 'Which sentence is grammatically CORRECT?',
        options: [
          'Do you think does this mystery novel have a cliff-hanger?',
          'I hope that this self-help book helps you manage stress.',
          'She believes what reading fiction improves empathy.',
          'We know that is an entertaining biography.'
        ],
        correctIndex: 1,
        explanationVi: '"I hope that this self-help book helps you..." có đủ liên từ "that" + S + V chuẩn xác.',
        optionExplanations: [
          'Sai: đảo thừa trợ động từ "does" trong mệnh đề danh từ.',
          'Đúng: chuẩn mẫu S + V + that + S + V.',
          'Sai: dùng nhầm "what" thay vì "that".',
          'Sai: thiếu chủ ngữ "it" sau "that".'
        ]
      },
      {
        id: 'u3-t1-q4',
        type: 'fill',
        question: 'Fill in the connector for a direct-object noun clause: "Many experts believe ______ regular reading reduces stress."',
        correctAnswer: 'that',
        acceptableAnswers: ['that'],
        explanationVi: 'Dùng "that" để giới thiệu mệnh đề danh từ sau "believe".',
        commonTrapVi: 'Không dùng "what" hay "which".'
      },
      {
        id: 'u3-t1-q5',
        type: 'fill',
        question: 'Complete the noun clause with the correct verb form: "I know that this magazine ______ (publish) great science articles every month."',
        correctAnswer: 'publishes',
        acceptableAnswers: ['publishes'],
        explanationVi: 'Chủ ngữ số ít "this magazine" ở hiện tại đơn ("every month") -> "publishes".',
        commonTrapVi: 'Chú ý chia "-es" cho chủ ngữ số ít.'
      },
      {
        id: 'u3-t1-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "Our professor (A) thinks (B) what (C) printed textbooks help students (D) focus better."',
        options: ['(A) thinks', '(B) what', '(C) printed textbooks help students', '(D) focus better'],
        correctIndex: 1,
        explanationVi: 'Sau "thinks" dùng "that" (hoặc bỏ trống), không dùng "what" -> sửa thành "that".',
        optionExplanations: [
          'Sai (phần này đúng): chia hiện tại đơn "thinks" đúng.',
          'Đúng (đây là phần sai): không dùng "what" để nối mệnh đề trần thuật đầy đủ.',
          'Sai (phần này đúng): "printed textbooks help students" đúng.',
          'Sai (phần này đúng): "help O + V(bare)" đúng.'
        ]
      },
      {
        id: 'u3-t1-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "I guess (A) that (B) are many digital natives (C) reading news (D) on blogs today."',
        options: ['(A) that', '(B) are many digital natives', '(C) reading news', '(D) on blogs today'],
        correctIndex: 1,
        explanationVi: 'Thiếu chủ ngữ giả "there" trước "are" -> sửa thành "there are many digital natives".',
        optionExplanations: [
          'Sai (phần này đúng): "that" dùng đúng.',
          'Đúng (đây là phần sai): mệnh đề sau "that" thiếu chủ ngữ "there" trước "are".',
          'Sai (phần này đúng): cụm phân từ "reading news" đúng.',
          'Sai (phần này đúng): cụm giới từ "on blogs today" đúng.'
        ]
      },
      {
        id: 'u3-t1-q8',
        type: 'transform',
        question: 'Combine using a noun clause: "The library closed early. I forgot." -> I forgot ______ early.',
        correctAnswer: 'that the library closed',
        acceptableAnswers: ['that the library closed', 'the library closed'],
        explanationVi: 'Đưa "the library closed" làm tân ngữ cho "forgot" -> "I forgot (that) the library closed early.".',
        commonTrapVi: 'Giữ nguyên thì quá khứ "closed".'
      },
      {
        id: 'u3-t1-q9',
        type: 'transform',
        question: 'Combine using "believe that": "Nonfiction books teach practical skills. Readers believe this." -> Readers ______ practical skills.',
        correctAnswer: 'believe that nonfiction books teach',
        acceptableAnswers: ['believe that nonfiction books teach', 'believe nonfiction books teach'],
        explanationVi: 'Nối 2 câu thành mệnh đề danh từ tân ngữ trực tiếp: "Readers believe that nonfiction books teach practical skills.".',
        commonTrapVi: 'Không giữ từ "this" thừa ở cuối.'
      },
      {
        id: 'u3-t1-q10',
        type: 'completion',
        question: 'Complete the sentence: "Read the review first; I\'m sure you\'ll agree ______."',
        options: [
          'that this biography is worth reading',
          'what this biography is worth reading',
          'that is this biography worth reading',
          'which this biography is worth reading'
        ],
        correctIndex: 0,
        explanationVi: '"that this biography is worth reading" có đúng liên từ "that" và trật tự S + V.',
        optionExplanations: [
          'Đúng: mệnh đề danh từ hoàn chỉnh sau "agree".',
          'Sai: dùng nhầm "what".',
          'Sai: đảo động từ "is" lên trước chủ ngữ.',
          'Sai: dùng nhầm "which".'
        ]
      }
    ]
  },
  {
    id: 'u3-t2',
    unitId: 3,
    order: 2,
    title: 'Embedded Questions',
    viSubtitle: 'Câu hỏi lồng (Embedded Questions)',
    explanation:
      'Embedded Question là một câu hỏi được "lồng" bên trong một câu trần thuật khác (như "I don\'t know...", "I wonder...") hoặc bên trong một câu hỏi lịch sự khác (như "Could you tell me...?", "Do you know...?"). QUY TẮC SỐ 1: Trong phần câu hỏi lồng phía sau, TUYỆT ĐỐI KHÔNG ĐẢO NGỮ và KHÔNG DÙNG TRỢ ĐỘNG TỪ "do / does / did" — phải viết theo trật tự câu trần thuật bình thường: "Wh-word + S + V"!',
    formulas: {
      affirmative: 'I know / I wonder / She asked + Wh-word + S + V (trật tự trần thuật)',
      negative: "I don't know / I'm not sure + Wh-word + S + V",
      question: 'Could you tell me / Do you know + Wh-word + S + V?'
    },
    examples: [
      {
        en: 'Could you tell me where the biography section is?',
        vi: 'Bạn có thể cho tôi biết khu vực sách tiểu sử ở đâu không?',
        note: 'Câu hỏi gốc là "Where is the biography section?" -> khi lồng vào "Could you tell me", đưa "is" xuống sau chủ ngữ: "...where the biography section is?".'
      },
      {
        en: "I don't know why the author ended the thriller on a cliff-hanger.",
        vi: 'Tôi không biết tại sao tác giả lại kết thúc cuốn truyện ly kỳ đó bằng một cái kết lửng.',
        note: 'Bỏ trợ động từ "did" của câu gốc ("Why did the author end...") và chia động từ "ended" trực tiếp theo chủ ngữ.'
      },
      {
        en: 'Do you know how much this paperback edition costs?',
        vi: 'Bạn có biết cuốn sách bìa mềm này giá bao nhiêu không?',
        note: 'Bỏ "does" của câu gốc ("How much does... cost?") và chia "costs" cho chủ ngữ số ít.'
      },
      {
        en: 'She wondered what time the bookstore opens on Sundays.',
        vi: 'Cô ấy tự hỏi hiệu sách mở cửa lúc mấy giờ vào Chủ nhật.',
        note: 'Câu trần thuật chứa embedded question kết thúc bằng dấu CHẤM (.), không phải dấu hỏi.'
      },
      {
        en: 'Can you tell me who wrote this science fiction classic?',
        vi: 'Bạn có thể nói cho tôi biết ai đã viết tác phẩm khoa học viễn tưởng kinh điển này không?',
        note: 'Khi "who / what" làm CHỦ NGỮ câu hỏi gốc, trật tự câu gốc đã là "Who + V" nên giữ nguyên.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'Could you tell me where is the reading room?',
        correct: 'Could you tell me where the reading room is?',
        explanationVi: 'Không được đảo "is" lên trước "the reading room" trong embedded question.'
      },
      {
        wrong: 'Do you know when does the book fair start?',
        correct: 'Do you know when the book fair starts?',
        explanationVi: 'Phải bỏ trợ động từ "does" và chia "-s" vào động từ "starts".'
      },
      {
        wrong: "I don't remember what did the reviewer say.",
        correct: "I don't remember what the reviewer said.",
        explanationVi: 'Phải bỏ "did" và đưa động từ "say" về quá khứ đơn "said".'
      }
    ],
    comparison: {
      title: 'Chuyển đổi từ Câu hỏi trực tiếp sang Embedded Question',
      headers: ['Câu hỏi trực tiếp (Direct)', 'Câu hỏi lồng (Embedded)', 'Quy tắc áp dụng'],
      rows: [
        ['Where is the library?', 'Do you know where the library is?', 'Đưa "is" ra sau chủ ngữ'],
        ['What does this word mean?', 'Could you tell me what this word means?', 'Bỏ "does", thêm "-s" vào "mean"'],
        ['When did she publish it?', "I wonder when she published it.", 'Bỏ "did", đổi "publish" -> "published"'],
        ['Who wrote this novel?', 'Do you know who wrote this novel?', 'Who là chủ ngữ -> giữ nguyên trật tự']
      ]
    },
    summary: [
      'Luôn dùng trật tự câu trần thuật: "Wh-word + Subject + Verb".',
      'BỎ trợ động từ "do / does / did" trong phần embedded question và chia thì trực tiếp lên động từ chính.',
      'Nếu "who / what" làm chủ ngữ, giữ nguyên trật tự.'
    ],
    exercises: [
      {
        id: 'u3-t2-q1',
        type: 'mcq',
        question: 'Excuse me, do you know where ______ find audio versions of classic novels?',
        options: ['can I', 'I can', 'do I can', 'am I'],
        correctIndex: 1,
        explanationVi: 'Embedded question giữ trật tự S + Modal + V ("where I can find").',
        optionExplanations: [
          'Sai: không đảo modal "can" lên trước chủ ngữ "I".',
          'Đúng: trật tự trần thuật "I can".',
          'Sai: không bao giờ ghép "do" với "can".',
          'Sai: không đi với động từ nguyên mẫu "find".'
        ]
      },
      {
        id: 'u3-t2-q2',
        type: 'mcq',
        question: 'Could you please tell me how much ______?',
        options: ['does this digital textbook cost', 'costs this digital textbook', 'this digital textbook costs', 'is this digital textbook cost'],
        correctIndex: 2,
        explanationVi: 'Bỏ "does", giữ chủ ngữ "this digital textbook" trước động từ chia số ít "costs".',
        optionExplanations: [
          'Sai: còn giữ trợ động từ "does" đảo ngữ.',
          'Sai: đảo động từ "costs" lên trước chủ ngữ.',
          'Đúng: S ("this digital textbook") + V ("costs").',
          'Sai: thừa động từ "is".'
        ]
      },
      {
        id: 'u3-t2-q3',
        type: 'mcq',
        question: "I'm not quite sure why ______ the book review from the blog yesterday.",
        options: ['did the editor delete', 'the editor deleted', 'deleted the editor', 'was the editor delete'],
        correctIndex: 1,
        explanationVi: 'Bỏ "did", đưa "delete" về quá khứ đơn "deleted" sau chủ ngữ "the editor".',
        optionExplanations: [
          'Sai: không đảo "did" trong embedded question.',
          'Đúng: S ("the editor") + V2 ("deleted").',
          'Sai: đảo động từ lên trước chủ ngữ.',
          'Sai: sai cấu trúc "was ... delete".'
        ]
      },
      {
        id: 'u3-t2-q4',
        type: 'fill',
        question: 'Complete the embedded question: "Can you tell me what time ______ (the bookstore / close) tonight?"',
        correctAnswer: 'the bookstore closes',
        acceptableAnswers: ['the bookstore closes'],
        explanationVi: 'Chủ ngữ số ít "the bookstore" + động từ chia hiện tại đơn "closes" (không dùng "does").',
        commonTrapVi: 'Nhớ thêm "-s" vào "close" khi đã bỏ "does".'
      },
      {
        id: 'u3-t2-q5',
        type: 'fill',
        question: 'Complete the embedded question: "I wonder where ______ (she / buy) that rare travel book last week."',
        correctAnswer: 'she bought',
        acceptableAnswers: ['she bought'],
        explanationVi: 'Bỏ "did", chia quá khứ của "buy" là "bought" -> "she bought".',
        commonTrapVi: 'Không viết "did she buy" hoặc "she buyed".'
      },
      {
        id: 'u3-t2-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "Do you happen to know (A) what genre (B) does your roommate (C) prefer to read (D) before bed?"',
        options: ['(A) what genre', '(B) does your roommate', '(C) prefer to read', '(D) before bed'],
        correctIndex: 1,
        explanationVi: 'Trong embedded question phải bỏ "does" và chia "prefers" sau "your roommate".',
        optionExplanations: [
          'Sai (phần này đúng): cụm từ để hỏi "what genre" chuẩn.',
          'Đúng (đây là phần sai): không đảo "does" trước "your roommate"; sửa thành "your roommate prefers".',
          'Sai (phần này đúng nếu đứng sau "prefers"): "to read" chuẩn.',
          'Sai (phần này đúng): trạng ngữ thời gian đúng.'
        ]
      },
      {
        id: 'u3-t2-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "Please ask the librarian (A) when (B) will the new issues (C) of the science magazine (D) arrive."',
        options: ['(A) when', '(B) will the new issues', '(C) of the science magazine', '(D) arrive'],
        correctIndex: 1,
        explanationVi: 'Phải đặt "will" SAU chủ ngữ "the new issues of the science magazine" -> "...when the new issues of the science magazine will arrive.".',
        optionExplanations: [
          'Sai (phần này đúng): từ nối "when" đúng.',
          'Đúng (đây là phần sai): đảo "will" lên trước chủ ngữ trong câu hỏi lồng.',
          'Sai (phần này đúng): cụm giới từ bổ nghĩa đúng.',
          'Sai (phần này đúng): động từ nguyên mẫu "arrive" sau "will" đúng.'
        ]
      },
      {
        id: 'u3-t2-q8',
        type: 'transform',
        question: 'Embed this question: "How many pages does this novel have?" -> Do you know ______?',
        correctAnswer: 'how many pages this novel has',
        acceptableAnswers: ['how many pages this novel has'],
        explanationVi: 'Bỏ "does", giữ "how many pages" rồi đến S ("this novel") + V ("has").',
        commonTrapVi: 'Nhớ đổi "have" thành "has" theo chủ ngữ số ít "this novel".'
      },
      {
        id: 'u3-t2-q9',
        type: 'transform',
        question: 'Embed this question: "Where are the crime fiction books?" -> Could you tell me ______?',
        correctAnswer: 'where the crime fiction books are',
        acceptableAnswers: ['where the crime fiction books are'],
        explanationVi: 'Đưa động từ "are" ra cuối sau chủ ngữ "the crime fiction books".',
        commonTrapVi: 'Không để "are" đứng ngay sau "where".'
      },
      {
        id: 'u3-t2-q10',
        type: 'completion',
        question: 'Complete naturally: "I haven\'t read the review yet, so I have no idea ______."',
        options: [
          'what the critic thought of the ending',
          'what did the critic think of the ending',
          'what thought the critic of the ending',
          'that what the critic thought of the ending'
        ],
        correctIndex: 0,
        explanationVi: '"what the critic thought of the ending" đúng trật tự trần thuật S + V.',
        optionExplanations: [
          'Đúng: không có "did", chủ ngữ "the critic" đứng trước "thought".',
          'Sai: đảo trợ động từ "did".',
          'Sai: đảo động từ "thought" lên trước chủ ngữ.',
          'Sai: thừa liên từ "that" trước "what".'
        ]
      }
    ]
  },
  {
    id: 'u3-t3',
    unitId: 3,
    order: 3,
    title: 'Verbs Followed by Noun Clauses',
    viSubtitle: 'Các động từ thường đi kèm Mệnh đề danh từ',
    explanation:
      'Trong giáo trình Connectivity 3 (Grammar Expander Unit 3), không phải động từ nào cũng dùng được với Noun Clause. Các nhóm động từ hay đi kèm mệnh đề danh từ nhất gồm: (1) Động từ nhận thức/suy nghĩ: think, believe, assume, guess, suppose, realize, notice, understand, know, forget, remember; (2) Động từ tường thuật/diễn đạt: say, tell (+ object), mention, explain, admit, complain, agree, promise; (3) Động từ hỏi/băn khoăn (đi với embedded questions): wonder, ask (+ object), find out, figure out.',
    formulas: {
      affirmative: 'S + mental/reporting verb + (that) + S + V  |  S + ask/tell + O + (that / wh-) + S + V',
      negative: "S + don't/didn't + verb + (that) + S + V",
      question: 'Did + S + mention / explain / realize + (that) + S + V?'
    },
    examples: [
      {
        en: 'The reviewer mentioned that the autobiography was surprisingly funny.',
        vi: 'Người đánh giá đã đề cập rằng cuốn tự truyện hài hước đến bất ngờ.',
        note: '"mention" đi trực tiếp với "(that) + S + V" (không có tân ngữ người ngay sau mention).'
      },
      {
        en: 'She told me that she prefers nonfiction over fantasy.',
        vi: 'Cô ấy nói với tôi rằng cô ấy thích sách phi hư cấu hơn thể loại kỳ ảo.',
        note: '"tell" BẮT BUỘC có tân ngữ người ("me") trước mệnh đề danh từ.'
      },
      {
        en: "I didn't realize how informative this daily blog was until today.",
        vi: 'Tôi đã không nhận ra trang blog hằng ngày này cung cấp nhiều thông tin đến thế cho đến hôm nay.',
        note: '"realize" có thể đi với "that..." hoặc mệnh đề "how + adj + S + V".'
      },
      {
        en: 'Readers often complain that digital textbooks cause eye strain.',
        vi: 'Độc giả thường phàn nàn rằng sách giáo khoa điện tử gây mỏi mắt.',
        note: '"complain + (that) + S + V" diễn đạt ý kiến phê bình.'
      },
      {
        en: "We are trying to figure out whether the library carries that magazine.",
        vi: 'Chúng tôi đang cố tìm hiểu xem thư viện có cuốn tạp chí đó không.',
        note: '"figure out" / "find out" thường đi với "whether / if / wh-word".'
      }
    ],
    commonMistakes: [
      {
        wrong: 'He explained me that the novel was out of print.',
        correct: 'He explained to me that the novel was out of print. (hoặc: He told me that...)',
        explanationVi: 'Động từ "explain" (và "say, mention") KHÔNG đặt tân ngữ người trực tiếp ngay sau nó; phải dùng "explain to someone that..." hoặc đổi sang "tell someone that...".'
      },
      {
        wrong: 'She said me that she loved mystery books.',
        correct: 'She told me that she loved mystery books. (hoặc: She said that she loved...)',
        explanationVi: '"say" không có tân ngữ người trực tiếp ("said me" là sai); dùng "told me" hoặc "said to me".'
      },
      {
        wrong: 'I wonder that the author will write another novel.',
        correct: 'I wonder whether / if the author will write another novel.',
        explanationVi: 'Động từ "wonder" (tự hỏi/băn khoăn) đi với "if / whether / wh-word", KHÔNG đi với "that".'
      }
    ],
    comparison: {
      title: 'Phân loại động từ đi với Mệnh đề danh từ',
      headers: ['Nhóm động từ', 'Tân ngữ người trực tiếp?', 'Liên từ đi kèm', 'Ví dụ'],
      rows: [
        ['tell, remind, inform, convince', 'BẮT BUỘC có tân ngữ', 'that / wh- / whether', 'She reminded us that the test is Friday.'],
        ['say, explain, mention, admit', 'KHÔNG có tân ngữ trực tiếp (dùng "to + O")', 'that', 'He mentioned (to me) that he reads blogs.'],
        ['wonder, ask (với if/wh-)', 'ask có thể có O; wonder KHÔNG có O', 'if / whether / wh-word (KHÔNG dùng that)', 'I wonder if the store is open.']
      ]
    },
    summary: [
      'Nhớ cặp hay sai nhất: "tell someone that..." vs. "say / explain / mention (to someone) that...".',
      '"wonder" KHÔNG bao giờ đi với "that" — luôn đi với "if / whether / wh-word".',
      '"realize, notice, complain, admit, agree" đều nhận mệnh đề "that..." làm tân ngữ.'
    ],
    exercises: [
      {
        id: 'u3-t3-q1',
        type: 'mcq',
        question: 'The bookstore clerk ______ us that the hardcover edition had already sold out.',
        options: ['said', 'explained', 'told', 'mentioned'],
        correctIndex: 2,
        explanationVi: 'Ngay sau động từ là tân ngữ người "us" -> chỉ có "told" nhận tân ngữ người trực tiếp trước "that".',
        optionExplanations: [
          'Sai: không nói "said us" (phải là "said to us").',
          'Sai: không nói "explained us" (phải là "explained to us").',
          'Đúng: "told + someone + that..." hoàn toàn chuẩn.',
          'Sai: không nói "mentioned us" (phải là "mentioned to us").'
        ]
      },
      {
        id: 'u3-t3-q2',
        type: 'mcq',
        question: 'I ______ whether this crime fiction novel is suitable for younger teenagers.',
        options: ['think', 'wonder', 'believe', 'agree'],
        correctIndex: 1,
        explanationVi: 'Liên từ "whether" thể hiện sự băn khoăn chưa rõ -> khớp tự nhiên nhất với "wonder".',
        optionExplanations: [
          'Sai: "think" thường đi với "that", không tự nhiên khi khẳng định bằng "I think whether".',
          'Đúng: "wonder + whether/if..." = tự hỏi liệu rằng...',
          'Sai: "believe" dùng với "that".',
          'Sai: "agree" dùng với "that".'
        ]
      },
      {
        id: 'u3-t3-q3',
        type: 'mcq',
        question: 'The journalist explained ______ the article had been updated with new facts.',
        options: ['to the readers that', 'the readers that', 'the readers what', 'to the readers whether that'],
        correctIndex: 0,
        explanationVi: '"explain" cần giới từ "to" trước người nghe ("to the readers") rồi mới đến "that".',
        optionExplanations: [
          'Đúng: "explained to the readers that..." chuẩn ngữ pháp.',
          'Sai: thiếu "to" trước tân ngữ người "the readers".',
          'Sai: vừa thiếu "to" vừa dùng sai "what".',
          'Sai: thừa từ "whether that".'
        ]
      },
      {
        id: 'u3-t3-q4',
        type: 'fill',
        question: 'Choose between "said" and "told": "My professor ______ me that reading current events improves vocabulary."',
        correctAnswer: 'told',
        acceptableAnswers: ['told'],
        explanationVi: 'Có tân ngữ "me" ngay sau động từ -> dùng "told".',
        commonTrapVi: 'Không điền "said" khi có "me" đứng ngay sau.'
      },
      {
        id: 'u3-t3-q5',
        type: 'fill',
        question: 'Complete with "that" or "whether": "Did you find out ______ the library bought the new audiobook?"',
        correctAnswer: 'whether',
        acceptableAnswers: ['whether', 'if'],
        explanationVi: '"find out" hỏi xem có hay không -> dùng "whether" (hoặc "if").',
        commonTrapVi: 'Câu hỏi Yes/No tìm hiểu thông tin dùng "whether/if".'
      },
      {
        id: 'u3-t3-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "Yesterday (A) the editor (B) mentioned me (C) that the review (D) needed one more paragraph."',
        options: ['(A) the editor', '(B) mentioned me', '(C) that the review', '(D) needed one more paragraph'],
        correctIndex: 1,
        explanationVi: '"mention" không nhận tân ngữ người trực tiếp -> sửa thành "mentioned to me" hoặc "told me".',
        optionExplanations: [
          'Sai (phần này đúng): chủ ngữ đúng.',
          'Đúng (đây là phần sai): thiếu "to" sau "mentioned" khi có "me".',
          'Sai (phần này đúng): liên từ "that" + chủ ngữ đúng.',
          'Sai (phần này đúng): chia quá khứ "needed" khớp với "Yesterday".'
        ]
      },
      {
        id: 'u3-t3-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "I (A) wonder (B) that (C) printed books will remain popular (D) twenty years from now."',
        options: ['(A) wonder', '(B) that', '(C) printed books will remain popular', '(D) twenty years from now'],
        correctIndex: 1,
        explanationVi: 'Động từ "wonder" không đi với "that" -> sửa thành "whether" hoặc "if".',
        optionExplanations: [
          'Sai (phần này đúng): động từ "wonder" đúng.',
          'Đúng (đây là phần sai): phải thay "that" bằng "whether" hoặc "if".',
          'Sai (phần này đúng): mệnh đề tương lai chuẩn.',
          'Sai (phần này đúng): cụm thời gian đúng.'
        ]
      },
      {
        id: 'u3-t3-q8',
        type: 'transform',
        question: 'Correct the sentence using "to": "He explained me that the novel was a translation." -> He ______ that the novel was a translation.',
        correctAnswer: 'explained to me',
        acceptableAnswers: ['explained to me'],
        explanationVi: 'Thêm "to" giữa "explained" và "me" -> "explained to me".',
        commonTrapVi: 'Không viết "explained me".'
      },
      {
        id: 'u3-t3-q9',
        type: 'transform',
        question: 'Rewrite using "wonder": "I want to know if the author is signing books today." -> I ______ the author is signing books today.',
        correctAnswer: 'wonder if',
        acceptableAnswers: ['wonder if', 'wonder whether'],
        explanationVi: '"want to know if" -> "wonder if / whether".',
        commonTrapVi: 'Không viết "wonder that".'
      },
      {
        id: 'u3-t3-q10',
        type: 'completion',
        question: 'Complete accurately: "Before writing a negative review, the critic admitted ______."',
        options: [
          'that she had only read the first chapter',
          'to her readers what she had only read the first chapter',
          'us that she had only read the first chapter',
          'whether that the book was too long'
        ],
        correctIndex: 0,
        explanationVi: '"admitted that she had only read..." dùng đúng "admit + that + S + V".',
        optionExplanations: [
          'Đúng: "admit + that + mệnh đề đầy đủ" chuẩn xác.',
          'Sai: dùng sai "what" cho mệnh đề đã đầy đủ.',
          'Sai: "admit" không nhận tân ngữ người trực tiếp "us" ("admitted to us that...").',
          'Sai: ghép sai "whether that".'
        ]
      }
    ]
  },
  {
    id: 'u3-t4',
    unitId: 3,
    order: 4,
    title: 'Adjective Complements',
    viSubtitle: 'Mệnh đề danh từ làm bổ ngữ cho Tính từ (Be + adj + that...)',
    explanation:
      'Trong tiếng Anh (Unit 3 – Connectivity 3), mệnh đề danh từ (that-clause) không chỉ đi sau động từ, mà còn thường đứng ngay sau các TÍNH TỪ diễn tả cảm xúc, sự chắc chắn hoặc thái độ như: be sure, be certain, be glad, be happy, be pleased, be disappointed, be surprised, be sorry, be worried, be afraid, hoặc cấu trúc giả định "It is + adj + that...". Từ "that" có thể giữ hoặc bỏ khi đi sau các tính từ chỉ cảm xúc/chắc chắn.',
    formulas: {
      affirmative: 'S + be + adjective + (that) + S + V  |  It is + adjective + (that) + S + V',
      negative: "S + be not + adjective + (that) + S + V  (VD: I'm not sure that...)",
      question: 'Are / Were + S + sure / surprised / glad + (that) + S + V?'
    },
    examples: [
      {
        en: "I'm glad (that) you recommended that informative travel book.",
        vi: 'Tôi rất vui vì bạn đã giới thiệu cuốn sách du lịch nhiều thông tin đó.',
        note: 'Mệnh đề "(that) you recommended..." bổ nghĩa cho tính từ "glad".'
      },
      {
        en: 'Are you sure that the newspaper article was published yesterday?',
        vi: 'Bạn có chắc chắn là bài báo đó được đăng hôm qua không?',
        note: 'Tính từ "sure" rất hay đi với mệnh đề "that..." để xác nhận thông tin.'
      },
      {
        en: 'Many readers were disappointed that the thriller ended without clear answers.',
        vi: 'Nhiều độc giả đã thất vọng vì cuốn truyện ly kỳ kết thúc không có lời giải rõ ràng.',
        note: '"were disappointed + that + S + V" nêu nguyên nhân cảm xúc.'
      },
      {
        en: "It's surprising that so many digital natives still prefer printed novels.",
        vi: 'Thật đáng ngạc nhiên là rất nhiều người trẻ thời đại số vẫn thích tiểu thuyết in.',
        note: 'Cấu trúc chủ ngữ giả "It is + adj + that + S + V".'
      },
      {
        en: "I'm sorry that I didn't finish reading your blog post before class.",
        vi: 'Tôi xin lỗi vì tôi chưa đọc xong bài blog của bạn trước giờ học.',
        note: '"be sorry (that) + S + V" dùng để xin lỗi hoặc lấy làm tiếc.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'I am glad for you liked the biography I lent you.',
        correct: 'I am glad (that) you liked the biography I lent you.',
        explanationVi: 'Trước một mệnh đề đầy đủ (S + V), KHÔNG dùng giới từ "for" hay "about" sau "glad/happy/sorry"; dùng "that" (hoặc bỏ).'
      },
      {
        wrong: "She's not sure that is the bookstore open on holidays.",
        correct: "She's not sure whether the bookstore is open on holidays. (hoặc: ...sure that the bookstore is open...)",
        explanationVi: 'Không đảo động từ "is" lên trước chủ ngữ "the bookstore" trong mệnh đề bổ ngữ.'
      },
      {
        wrong: 'I am surprising that the novel became a bestseller.',
        correct: 'I am surprised that the novel became a bestseller.',
        explanationVi: 'Nói về cảm xúc của con người ("I"), phải dùng tính từ đuôi "-ed" ("surprised, disappointed, pleased"), KHÔNG dùng "-ing".'
      }
    ],
    comparison: {
      title: 'Phân biệt Tính từ + that-clause vs. Tính từ + giới từ + danh từ/V-ing',
      headers: ['Theo sau bởi gì?', 'Cấu trúc đúng', 'Ví dụ'],
      rows: [
        ['Mệnh đề (S + V)', 'be + adj + (that) + S + V (KHÔNG giới từ)', 'I am happy (that) you read it.'],
        ['Danh từ / V-ing', 'be + adj + preposition (about/of/with) + N/V-ing', 'I am happy about your progress.']
      ]
    },
    summary: [
      'Sau các tính từ cảm xúc/chắc chắn (glad, sure, surprised, sorry, worried...), dùng "(that) + S + V", KHÔNG chèn "about / for / of" trước mệnh đề.',
      'Chủ ngữ là người cảm nhận -> dùng tính từ "-ed" (surprised, disappointed, pleased).',
      'Với "It is + adj + that...", dùng tính từ "-ing" hoặc tính từ đánh giá (surprising, clear, important).'
    ],
    exercises: [
      {
        id: 'u3-t4-q1',
        type: 'mcq',
        question: 'My classmates were really ______ that the famous author answered every question politely.',
        options: ['pleasing', 'pleased', 'pleased about that', 'please'],
        correctIndex: 1,
        explanationVi: 'Diễn tả cảm xúc của người ("My classmates") trước mệnh đề "that..." -> dùng "-ed" ("pleased"), không chèn "about".',
        optionExplanations: [
          'Sai: "-ing" mô tả tính chất sự vật, không dùng cho cảm xúc con người.',
          'Đúng: "were pleased that + S + V" chuẩn xác.',
          'Sai: không đặt giới từ "about" trước mệnh đề "that".',
          'Sai: "please" là động từ, cần tính từ sau "were".'
        ]
      },
      {
        id: 'u3-t4-q2',
        type: 'mcq',
        question: 'It is ______ that daily reading can expand vocabulary faster than rote memorization.',
        options: ['clear', 'clearly', 'surely', 'convinced'],
        correctIndex: 0,
        explanationVi: 'Cấu trúc "It is + adjective + that..." -> cần tính từ "clear".',
        optionExplanations: [
          'Đúng: tính từ "clear" đi sau "It is".',
          'Sai: "clearly" là trạng từ, không làm bổ ngữ sau "It is".',
          'Sai: "surely" là trạng từ.',
          'Sai: "convinced" là cảm giác của con người, không dùng với chủ ngữ giả "It".'
        ]
      },
      {
        id: 'u3-t4-q3',
        type: 'mcq',
        question: "We're worried ______ too much screen time on blogs may hurt students' sleep.",
        options: ['about that', 'for that', 'that', 'what'],
        correctIndex: 2,
        explanationVi: 'Trước mệnh đề đầy đủ "too much screen time... may hurt..." dùng trực tiếp "that", bỏ giới từ "about/for".',
        optionExplanations: [
          'Sai: không giữ "about" trước mệnh đề "that".',
          'Sai: không dùng "for" trước mệnh đề "that".',
          'Đúng: "worried that + S + V" chuẩn.',
          'Sai: không dùng "what".'
        ]
      },
      {
        id: 'u3-t4-q4',
        type: 'fill',
        question: 'Complete with "that" or "about": "I\'m sorry ______ you didn\'t enjoy the ending of that mystery."',
        correctAnswer: 'that',
        acceptableAnswers: ['that'],
        explanationVi: 'Theo sau là cả một mệnh đề ("you didn\'t enjoy...") -> dùng "that", không dùng "about".',
        commonTrapVi: 'Không điền "about" hay "for" trước S + V.'
      },
      {
        id: 'u3-t4-q5',
        type: 'fill',
        question: 'Fill in the correct adjective form of "surprise": "Everyone was ______ that the small local blog won a national award."',
        correctAnswer: 'surprised',
        acceptableAnswers: ['surprised'],
        explanationVi: 'Cảm xúc của con người ("Everyone") -> "surprised".',
        commonTrapVi: 'Không viết "surprising".'
      },
      {
        id: 'u3-t4-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "I\'m (A) really happy (B) about that (C) our university library now offers (D) free audiobooks."',
        options: ['(A) really happy', '(B) about that', '(C) our university library now offers', '(D) free audiobooks'],
        correctIndex: 1,
        explanationVi: 'Bỏ giới từ "about" trước mệnh đề "that..." -> sửa thành "that".',
        optionExplanations: [
          'Sai (phần này đúng): cụm tính từ đúng.',
          'Đúng (đây là phần sai): không dùng "about" ngay trước "that + S + V".',
          'Sai (phần này đúng): mệnh đề S + V chuẩn.',
          'Sai (phần này đúng): tân ngữ số nhiều đúng.'
        ]
      },
      {
        id: 'u3-t4-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "The teacher (A) was (B) disappointing (C) that few students had read (D) the assigned article."',
        options: ['(A) was', '(B) disappointing', '(C) that few students had read', '(D) the assigned article'],
        correctIndex: 1,
        explanationVi: 'Chủ ngữ chỉ người ("The teacher") cảm thấy thất vọng -> sửa thành "disappointed".',
        optionExplanations: [
          'Sai (phần này đúng): "was" chia số ít đúng.',
          'Đúng (đây là phần sai): dùng nhầm "-ing" cho cảm xúc của người; phải là "disappointed".',
          'Sai (phần này đúng): dùng "that" + Quá khứ hoàn thành chuẩn.',
          'Sai (phần này đúng): cụm danh từ đúng.'
        ]
      },
      {
        id: 'u3-t4-q8',
        type: 'transform',
        question: 'Combine using "glad that": "You passed the reading test. I am glad." -> I ______ the reading test.',
        correctAnswer: 'am glad that you passed',
        acceptableAnswers: ['am glad that you passed', 'am glad you passed'],
        explanationVi: 'Nối bằng tính từ + mệnh đề bổ ngữ: "I am glad (that) you passed the reading test.".',
        commonTrapVi: 'Không thêm giới từ "about" hay "for".'
      },
      {
        id: 'u3-t4-q9',
        type: 'transform',
        question: 'Rewrite starting with "It is": "That digital books save paper is obvious." -> It is ______ save paper.',
        correctAnswer: 'obvious that digital books',
        acceptableAnswers: ['obvious that digital books'],
        explanationVi: 'Chủ ngữ giả "It is obvious that digital books save paper.".',
        commonTrapVi: 'Không viết "obviously".'
      },
      {
        id: 'u3-t4-q10',
        type: 'completion',
        question: 'Complete naturally: "Since the reviews were mixed, I wasn\'t certain ______."',
        options: [
          'that the novel would be a good read',
          'for that the novel would be a good read',
          'that would the novel be a good read',
          'what the novel would be a good read'
        ],
        correctIndex: 0,
        explanationVi: '"that the novel would be a good read" đúng trật tự S + V và không thừa giới từ.',
        optionExplanations: [
          'Đúng: mệnh đề bổ ngữ chuẩn sau "wasn\'t certain".',
          'Sai: thừa giới từ "for".',
          'Sai: đảo trợ động từ "would" lên trước chủ ngữ.',
          'Sai: dùng sai "what".'
        ]
      }
    ]
  },
  {
    id: 'u3-t5',
    unitId: 3,
    order: 5,
    title: 'Embedded Questions with Whether',
    viSubtitle: 'Câu hỏi Yes/No lồng ghép với Whether (và If)',
    explanation:
      'Khi câu hỏi gốc là câu hỏi Yes/No (không có từ để hỏi Wh-), muốn lồng nó vào trong câu khác, ta dùng "whether" hoặc "if" (nghĩa: liệu rằng... có hay không), theo sau vẫn là trật tự trần thuật S + V. Điểm cần nhớ theo Connectivity 3: "whether" trang trọng hơn "if", dùng được trong mọi văn cảnh, và BẮT BUỘC dùng "whether" (không dùng "if") khi: (1) đi kèm "or not" đứng ngay cạnh ("whether or not"), (2) đứng làm chủ ngữ đầu câu, hoặc (3) đứng sau giới từ.',
    formulas: {
      affirmative: 'S + wonder / ask / know + whether (or not) / if + S + V',
      negative: "I'm not sure / I don't know + whether (or not) / if + S + V",
      question: 'Do you know / Could you tell me + whether / if + S + V?'
    },
    examples: [
      {
        en: 'Do you know whether the bookstore sells secondhand textbooks?',
        vi: 'Bạn có biết hiệu sách có bán sách giáo khoa cũ không?',
        note: 'Câu hỏi gốc: "Does the bookstore sell...?" -> bỏ "does", dùng "whether + S + sells".'
      },
      {
        en: "I'm not sure whether or not she enjoys science fiction.",
        vi: 'Tôi không chắc liệu cô ấy có thích truyện khoa học viễn tưởng hay không.',
        note: 'Khi "or not" đứng ngay sau từ nối, BẮT BUỘC dùng "whether or not" (KHÔNG nói "if or not").'
      },
      {
        en: 'We wondered if the biography was available as an audiobook.',
        vi: 'Chúng tôi tự hỏi không biết cuốn tiểu sử đó có bản sách nói không.',
        note: 'Trong văn nói thân mật, có thể dùng "if" thay cho "whether" khi không có "or not" đứng sát.'
      },
      {
        en: 'Whether the newspaper prints this review depends on the editor.',
        vi: 'Việc tờ báo có đăng bài đánh giá này hay không còn tùy thuộc vào biên tập viên.',
        note: 'Khi mệnh đề lồng đứng làm CHỦ NGỮ đầu câu -> bắt buộc dùng "Whether", không dùng "If".'
      },
      {
        en: "Let's check whether the library stays open late during finals week.",
        vi: 'Hãy kiểm tra xem thư viện có mở cửa muộn vào tuần thi cuối kỳ không.',
        note: 'Sau "check" + "whether" + trật tự S + V ("the library stays").'
      }
    ],
    commonMistakes: [
      {
        wrong: "I don't know if or not he finished the novel.",
        correct: "I don't know whether or not he finished the novel. (hoặc: ...if he finished the novel or not.)",
        explanationVi: 'Không bao giờ viết "if or not" dính liền nhau; phải dùng "whether or not" hoặc đẩy "or not" xuống cuối câu.'
      },
      {
        wrong: 'Could you tell me whether is this article reliable?',
        correct: 'Could you tell me whether this article is reliable?',
        explanationVi: 'Sau "whether" luôn là trật tự trần thuật S + V ("this article is"), không đảo "is".'
      },
      {
        wrong: 'If he recommends the book doesn\'t matter to me.',
        correct: 'Whether he recommends the book doesn\'t matter to me.',
        explanationVi: 'Đứng đầu câu làm chủ ngữ, không dùng "If" (vì dễ nhầm với câu điều kiện); phải dùng "Whether".'
      }
    ],
    comparison: {
      title: 'Khi nào dùng Whether, khi nào dùng được If?',
      headers: ['Vị trí / Ngữ cảnh', 'Whether', 'If'],
      rows: [
        ['Sau động từ/tính từ thông thường', 'Dùng được (trang trọng hơn)', 'Dùng được (thân mật hơn)'],
        ['Đi liền với "or not" (... or not)', 'ĐÚNG (whether or not)', 'SAI (không viết "if or not")'],
        ['Làm chủ ngữ đầu câu', 'ĐÚNG', 'SAI'],
        ['Sau giới từ (about, on...)', 'ĐÚNG', 'SAI']
      ]
    },
    summary: [
      'Câu hỏi Yes/No lồng ghép dùng "whether" hoặc "if" + S + V (không đảo ngữ, không do/does/did).',
      'Thấy "or not" đứng ngay sau, hoặc đứng đầu câu làm chủ ngữ -> BẮT BUỘC chọn "whether".',
      'Đừng dùng "that" cho câu hỏi Yes/No chưa biết câu trả lời ("I wonder whether...", không phải "I wonder that...").'
    ],
    exercises: [
      {
        id: 'u3-t5-q1',
        type: 'mcq',
        question: 'I can\'t decide ______ or not to buy the hardcover edition.',
        options: ['if', 'whether', 'that', 'what'],
        correctIndex: 1,
        explanationVi: 'Cụm "... or not" đứng ngay cạnh từ nối -> bắt buộc dùng "whether".',
        optionExplanations: [
          'Sai: không bao giờ viết "if or not".',
          'Đúng: "whether or not" chuẩn ngữ pháp.',
          'Sai: không dùng "that or not".',
          'Sai: không dùng "what or not".'
        ]
      },
      {
        id: 'u3-t5-q2',
        type: 'mcq',
        question: '______ this thriller becomes a bestseller depends largely on word-of-mouth reviews.',
        options: ['If', 'Whether', 'That is', 'What'],
        correctIndex: 1,
        explanationVi: 'Mệnh đề Yes/No đứng đầu câu làm chủ ngữ -> bắt buộc dùng "Whether".',
        optionExplanations: [
          'Sai: không dùng "If" làm chủ ngữ đầu câu.',
          'Đúng: "Whether + S + V" làm chủ ngữ mang nghĩa "Việc liệu rằng... hay không".',
          'Sai: sai cấu trúc.',
          'Sai: không phù hợp nghĩa câu hỏi Yes/No.'
        ]
      },
      {
        id: 'u3-t5-q3',
        type: 'mcq',
        question: 'Could you ask the librarian whether ______?',
        options: [
          'does the library lend e-readers',
          'the library lends e-readers',
          'lends the library e-readers',
          'is the library lend e-readers'
        ],
        correctIndex: 1,
        explanationVi: 'Sau "whether" dùng trật tự trần thuật S + V ("the library lends").',
        optionExplanations: [
          'Sai: không dùng trợ động từ "does" trong embedded question.',
          'Đúng: bỏ "does" và chia "-s" vào "lends".',
          'Sai: không đảo động từ lên trước chủ ngữ.',
          'Sai: không ghép "is" với động từ nguyên mẫu "lend".'
        ]
      },
      {
        id: 'u3-t5-q4',
        type: 'fill',
        question: 'Fill in "whether" or "if": "They are debating ______ or not digital textbooks should replace paper ones."',
        correctAnswer: 'whether',
        acceptableAnswers: ['whether'],
        explanationVi: 'Có "or not" ngay sau -> chỉ được dùng "whether".',
        commonTrapVi: 'Không điền "if" trước "or not".'
      },
      {
        id: 'u3-t5-q5',
        type: 'fill',
        question: 'Complete the embedded question: "I wonder whether ______ (the author / plan) to write a biography next year."',
        correctAnswer: 'the author plans',
        acceptableAnswers: ['the author plans', 'the author is planning'],
        explanationVi: 'Sau "whether" dùng trật tự S + V: "the author plans" (hoặc "is planning").',
        commonTrapVi: 'Không viết "does the author plan".'
      },
      {
        id: 'u3-t5-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "She asked me (A) if or not (B) I had already read (C) the latest article (D) about climate change."',
        options: ['(A) if or not', '(B) I had already read', '(C) the latest article', '(D) about climate change'],
        correctIndex: 0,
        explanationVi: 'Không dùng "if or not" đứng liền nhau -> sửa thành "whether or not" (hoặc "if ... or not" ở cuối).',
        optionExplanations: [
          'Đúng (đây là phần sai): không viết "if or not"; phải dùng "whether or not".',
          'Sai (phần này đúng): thì Quá khứ hoàn thành "had already read" chuẩn.',
          'Sai (phần này đúng): cụm danh từ đúng.',
          'Sai (phần này đúng): cụm giới từ đúng.'
        ]
      },
      {
        id: 'u3-t5-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "We don\'t know (A) whether (B) did our professor (C) post the reading list (D) on the class blog."',
        options: ['(A) whether', '(B) did our professor', '(C) post the reading list', '(D) on the class blog'],
        correctIndex: 1,
        explanationVi: 'Phải bỏ trợ động từ "did" và chia "posted" sau chủ ngữ "our professor".',
        optionExplanations: [
          'Sai (phần này đúng): "whether" đúng.',
          'Đúng (đây là phần sai): đảo "did" sai quy tắc embedded question; sửa thành "our professor posted".',
          'Sai (phần này đúng nếu theo sau "did"): cần đổi thành "posted" khi bỏ "did".',
          'Sai (phần này đúng): cụm nơi chốn đúng.'
        ]
      },
      {
        id: 'u3-t5-q8',
        type: 'transform',
        question: 'Embed this yes/no question using "whether": "Is the self-help book helpful?" -> I\'m not sure ______.',
        correctAnswer: 'whether the self-help book is helpful',
        acceptableAnswers: ['whether the self-help book is helpful', 'whether or not the self-help book is helpful'],
        explanationVi: 'Đưa "is" xuống cuối sau chủ ngữ "the self-help book".',
        commonTrapVi: 'Không giữ "is" ngay sau "whether".'
      },
      {
        id: 'u3-t5-q9',
        type: 'transform',
        question: 'Embed using "whether": "Did she enjoy the romance novel?" -> Do you know ______?',
        correctAnswer: 'whether she enjoyed the romance novel',
        acceptableAnswers: ['whether she enjoyed the romance novel'],
        explanationVi: 'Bỏ "Did", chia quá khứ "enjoyed" -> "whether she enjoyed the romance novel".',
        commonTrapVi: 'Không viết "whether did she enjoy".'
      },
      {
        id: 'u3-t5-q10',
        type: 'completion',
        question: 'Complete accurately: "Before subscribing to that online newspaper, let\'s check ______."',
        options: [
          'whether students receive a discount',
          'whether do students receive a discount',
          'if or not students receive a discount',
          'that students receive a discount or not'
        ],
        correctIndex: 0,
        explanationVi: '"whether students receive a discount" đúng trật tự S + V và đúng từ nối.',
        optionExplanations: [
          'Đúng: chuẩn "whether + S + V".',
          'Sai: thừa trợ động từ "do" đảo ngữ.',
          'Sai: không viết "if or not".',
          'Sai: không dùng "that ... or not" cho câu hỏi chưa rõ.'
        ]
      }
    ]
  },
  {
    id: 'u3-t6',
    unitId: 3,
    order: 6,
    title: 'Embedded Questions: Usage and Common Errors',
    viSubtitle: 'Cách dùng lịch sự & Các lỗi thường gặp của Câu hỏi lồng',
    explanation:
      'Trong giao tiếp thực tế và đề thi FPT, Embedded Questions được dùng vì 2 mục đích chính: (1) Hỏi thông tin MỘT CÁCH LỊCH SỰ HƠN với người lạ hoặc cấp trên ("Could you tell me...", "Would you mind telling me..."); (2) Diễn đạt điều bạn KHÔNG BIẾT hoặc BĂN KHOĂN ("I don\'t know...", "I have no idea...", "I wonder..."). Các lỗi hay bị trừ điểm nhất gồm: dùng nhầm trật tự đảo ngữ, lặp "that" trước từ để hỏi ("I don\'t know that where..."), thiếu chủ ngữ/động từ, hoặc dùng nhầm "what" thay vì "which/that".',
    formulas: {
      affirmative: 'Lịch sự: Would you mind telling me + wh- / if + S + V? | Do you happen to know + wh- / if + S + V?',
      negative: "I have no idea / I can't remember + wh- / whether + S + V",
      question: 'Lưu ý: KHÔNG thêm "that" trước wh-word / whether! (Sai: I don\'t know that where she went.)'
    },
    examples: [
      {
        en: 'Would you mind telling me how I can improve my reading speed?',
        vi: 'Bạn có phiền cho tôi biết làm thế nào tôi có thể cải thiện tốc độ đọc không?',
        note: '"Would you mind + V-ing (telling me)" là cách hỏi cực kỳ lịch sự, sau đó vẫn dùng trật tự S + V ("how I can improve").'
      },
      {
        en: 'Do you happen to know who the author of this thriller is?',
        vi: 'Bạn có tình cờ biết tác giả của cuốn truyện ly kỳ này là ai không?',
        note: 'Khi câu gốc là "Who is the author?", chủ ngữ là "the author", nên trong câu hỏi lồng "is" phải lùi xuống cuối: "...who the author of this thriller is?".'
      },
      {
        en: "I have no idea why the editor rejected such an informative article.",
        vi: 'Tôi không hiểu tại sao biên tập viên lại từ chối một bài báo nhiều thông tin như vậy.',
        note: 'Bỏ "did", chia quá khứ "rejected" trực tiếp sau chủ ngữ "the editor".'
      },
      {
        en: "Can you remember how long it took you to read that biography?",
        vi: 'Bạn có nhớ bạn mất bao lâu để đọc xong cuốn tiểu sử đó không?',
        note: 'Bỏ "did", đổi "take" thành "took" sau chủ ngữ giả "it".'
      },
      {
        en: "I'm not sure what happened at the end of the crime novel.",
        vi: 'Tôi không chắc chuyện gì đã xảy ra ở phần kết của cuốn tiểu thuyết hình sự.',
        note: '"what" làm chủ ngữ -> giữ nguyên "what happened".'
      }
    ],
    commonMistakes: [
      {
        wrong: "I don't know that where the nearest bookstore is.",
        correct: "I don't know where the nearest bookstore is.",
        explanationVi: 'TUYỆT ĐỐI không đặt "that" đứng ngay trước từ để hỏi ("that where", "that what", "that whether").'
      },
      {
        wrong: 'Could you tell me who is that famous novelist?',
        correct: 'Could you tell me who that famous novelist is?',
        explanationVi: 'Với "Who is + [danh từ]?", [danh từ] chính là chủ ngữ nên phải đẩy "is" ra sau cùng ("who that famous novelist is").'
      },
      {
        wrong: 'Do you know what does "cliff-hanger" mean?',
        correct: 'Do you know what "cliff-hanger" means?',
        explanationVi: 'Bỏ "does" và chia "-s" vào "means".'
      }
    ],
    comparison: {
      title: '4 lỗi sai phổ biến cần tránh khi làm bài thi Embedded Questions',
      headers: ['Lỗi sai', 'Ví dụ sai', 'Sửa chuẩn'],
      rows: [
        ['1. Đảo ngữ sau Wh-', 'Tell me where is the desk.', 'Tell me where the desk is.'],
        ['2. Giữ trợ động từ do/does/did', 'Know what did he write?', 'Know what he wrote?'],
        ['3. Thừa "that" trước Wh-/if', "I ask that if it's open.", "I ask if it's open."],
        ['4. Đảo "is" với "Who is + N"', 'Know who is the author.', 'Know who the author is.']
      ]
    },
    summary: [
      'Không bao giờ dùng "that" trước "wh-word / if / whether".',
      'Với câu hỏi "Who/What + be + Noun Phrase?", khi lồng vào câu phải đưa "be" ra sau Noun Phrase.',
      'Dùng "Would you mind telling me..." hoặc "Do you happen to know..." để hỏi trang trọng, lịch sự.'
    ],
    exercises: [
      {
        id: 'u3-t6-q1',
        type: 'mcq',
        question: 'Excuse me, would you mind telling me ______?',
        options: [
          'who is the author of this travel book',
          'who the author of this travel book is',
          'that who the author of this travel book is',
          'who does the author of this travel book be'
        ],
        correctIndex: 1,
        explanationVi: 'Chủ ngữ là "the author of this travel book" -> "is" phải đặt ở cuối.',
        optionExplanations: [
          'Sai: vẫn đang đảo "is" lên trước chủ ngữ.',
          'Đúng: "who + [subject] + is" chuẩn hoàn toàn.',
          'Sai: thừa "that" trước "who".',
          'Sai: dùng sai trợ động từ "does" với "be".'
        ]
      },
      {
        id: 'u3-t6-q2',
        type: 'mcq',
        question: 'I honestly have no idea ______ this confusing paragraph means.',
        options: ['that what', 'what', 'what does', 'which does'],
        correctIndex: 1,
        explanationVi: 'Không dùng "that" trước "what" và không dùng trợ động từ "does" -> chỉ cần "what".',
        optionExplanations: [
          'Sai: thừa "that" trước "what".',
          'Đúng: "what this confusing paragraph means" chuẩn.',
          'Sai: thừa "does" đảo ngữ.',
          'Sai: vừa sai từ nối vừa thừa "does".'
        ]
      },
      {
        id: 'u3-t6-q3',
        type: 'mcq',
        question: 'Which embedded question is completely FREE of errors?',
        options: [
          'Can you tell me how long did the audiobook last?',
          'I wonder that whether the blog post is accurate.',
          'Do you happen to know what the main theme of the novel is?',
          'She asked me where did I buy my e-reader.'
        ],
        correctIndex: 2,
        explanationVi: '"Do you happen to know what the main theme of the novel is?" giữ đúng trật tự S + is ở cuối.',
        optionExplanations: [
          'Sai: còn giữ trợ động từ "did".',
          'Sai: thừa "that" trước "whether".',
          'Đúng: trật tự S + V hoàn chỉnh, lịch sự.',
          'Sai: còn giữ "did" đảo ngữ.'
        ]
      },
      {
        id: 'u3-t6-q4',
        type: 'fill',
        question: 'Fix the word order: "Do you know who ______ (that new columnist / be)?"',
        correctAnswer: 'that new columnist is',
        acceptableAnswers: ['that new columnist is'],
        explanationVi: 'Đưa "is" xuống sau chủ ngữ "that new columnist".',
        commonTrapVi: 'Không viết "is that new columnist".'
      },
      {
        id: 'u3-t6-q5',
        type: 'fill',
        question: 'Complete cleanly (no extra words): "I don\'t remember ______ (which / that which) chapter covered cultural literacy."',
        correctAnswer: 'which',
        acceptableAnswers: ['which'],
        explanationVi: 'Không thêm "that" trước từ để hỏi "which".',
        commonTrapVi: 'Không viết "that which".'
      },
      {
        id: 'u3-t6-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "Could you (A) explain to me (B) that why (C) printed books are still preferred (D) by many students?"',
        options: ['(A) explain to me', '(B) that why', '(C) printed books are still preferred', '(D) by many students'],
        correctIndex: 1,
        explanationVi: 'Không đặt "that" trước "why" -> bỏ "that", chỉ dùng "why".',
        optionExplanations: [
          'Sai (phần này đúng): "explain to me" chuẩn ngữ pháp.',
          'Đúng (đây là phần sai): thừa "that" trước từ để hỏi "why".',
          'Sai (phần này đúng): trật tự S + bị động chuẩn.',
          'Sai (phần này đúng): cụm tác nhân "by..." đúng.'
        ]
      },
      {
        id: 'u3-t6-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "Would you mind (A) telling me (B) what (C) is the deadline (D) for submitting the book review?"',
        options: ['(A) telling me', '(B) what', '(C) is the deadline', '(D) for submitting the book review'],
        correctIndex: 2,
        explanationVi: 'Phải đẩy "is" ra sau "the deadline for submitting the book review" (hoặc sau "the deadline") -> "...what the deadline for submitting the book review is?".',
        optionExplanations: [
          'Sai (phần này đúng): sau "Would you mind" dùng V-ing "telling me".',
          'Sai (phần này đúng): từ để hỏi "what" đúng.',
          'Đúng (đây là phần sai): đảo "is" lên trước chủ ngữ "the deadline".',
          'Sai (phần này đúng): giới từ + V-ing chuẩn.'
        ]
      },
      {
        id: 'u3-t6-q8',
        type: 'transform',
        question: 'Make this polite using "Would you mind telling me": "Where can I find the current events section?" -> Would you mind telling me ______?',
        correctAnswer: 'where I can find the current events section',
        acceptableAnswers: ['where I can find the current events section'],
        explanationVi: 'Đổi "can I" thành "I can" sau "where".',
        commonTrapVi: 'Không giữ "can I".'
      },
      {
        id: 'u3-t6-q9',
        type: 'transform',
        question: 'Fix the error: "I have no idea that who wrote this poem." -> I have no idea ______.',
        correctAnswer: 'who wrote this poem',
        acceptableAnswers: ['who wrote this poem'],
        explanationVi: 'Bỏ từ "that" thừa trước "who".',
        commonTrapVi: 'Không viết "that who".'
      },
      {
        id: 'u3-t6-q10',
        type: 'completion',
        question: 'Choose the polite, grammatically correct question: "Excuse me, ______"',
        options: [
          'do you happen to know what time the library closes?',
          'do you happen to know what time does the library close?',
          'can you tell me that what time the library closes?',
          'could you tell me what is the closing time of the library?'
        ],
        correctIndex: 0,
        explanationVi: '"what time the library closes?" dùng đúng trật tự S + V và không có "does" hay "that".',
        optionExplanations: [
          'Đúng: chuẩn embedded question lịch sự.',
          'Sai: thừa trợ động từ "does".',
          'Sai: thừa "that" trước "what time".',
          'Sai: đảo "is" lên trước "the closing time".'
        ]
      }
    ]
  },
  {
    id: 'u3-t7',
    unitId: 3,
    order: 7,
    title: 'Embedded Questions: Punctuation',
    viSubtitle: 'Quy tắc dấu câu cho Câu hỏi lồng (Dấu chấm vs. Dấu hỏi)',
    explanation:
      'Một điểm thi cực kỳ tinh tế trong Connectivity 3 Unit 3 là DẤU CÂU (Punctuation) ở cuối câu chứa Embedded Question! Quy tắc rất logic: bạn CHỈ dựa vào MỆNH ĐỀ CHÍNH (phần đứng đầu câu), KHÔNG dựa vào phần câu hỏi lồng bên trong. Nếu mệnh đề chính là câu hỏi ("Do you know...?", "Could you tell me...?", "Can you explain...?") -> kết thúc bằng DẤU CHẤM HỎI (?). Nếu mệnh đề chính là câu trần thuật hoặc câu mệnh lệnh ("I wonder...", "I don\'t know...", "Tell me...", "Please explain...") -> kết thúc bằng DẤU CHẤM (.).',
    formulas: {
      affirmative: 'Statement / Imperative + embedded question + . (DẤU CHẤM) — VD: I wonder where she went.',
      negative: "I don't know / I'm not sure + embedded question + . (DẤU CHẤM) — VD: I don't know what he reads.",
      question: 'Question opener (Do you know / Could you tell me / Would you mind...) + embedded question + ? (DẤU HỎI)'
    },
    examples: [
      {
        en: 'I wonder why that science fiction novel became so popular.',
        vi: 'Tôi tự hỏi tại sao cuốn tiểu thuyết khoa học viễn tưởng đó lại nổi tiếng đến thế.',
        note: 'Mệnh đề chính "I wonder..." là câu trần thuật -> kết thúc bằng DẤU CHẤM (.).'
      },
      {
        en: 'Could you tell me where I can buy the paperback edition?',
        vi: 'Bạn có thể cho tôi biết tôi có thể mua bản bìa mềm ở đâu không?',
        note: 'Mệnh đề chính "Could you tell me..." là câu hỏi -> kết thúc bằng DẤU CHẤM HỎI (?).'
      },
      {
        en: "She doesn't remember when the magazine article was published.",
        vi: 'Cô ấy không nhớ bài tạp chí đó được đăng khi nào.',
        note: '"She doesn\'t remember..." là câu trần thuật phủ định -> dùng DẤU CHẤM (.).'
      },
      {
        en: 'Please tell me how much this hardcover costs.',
        vi: 'Làm ơn cho tôi biết cuốn sách bìa cứng này giá bao nhiêu.',
        note: '"Please tell me..." là câu mệnh lệnh lịch sự (KHÔNG phải câu hỏi đảo ngữ) -> dùng DẤU CHẤM (.).'
      },
      {
        en: 'Would you mind telling me whether the reading room is open?',
        vi: 'Bạn có phiền cho tôi biết phòng đọc có đang mở cửa không?',
        note: '"Would you mind..." là câu hỏi -> kết thúc bằng DẤU CHẤM HỎI (?).'
      }
    ],
    commonMistakes: [
      {
        wrong: 'I don\'t know who wrote this biography?',
        correct: 'I don\'t know who wrote this biography.',
        explanationVi: 'Thấy "who" ở giữa câu không có nghĩa cả câu là câu hỏi! "I don\'t know..." là câu kể nên phải dùng dấu chấm (.).'
      },
      {
        wrong: 'Tell me what time the book club starts?',
        correct: 'Tell me what time the book club starts.',
        explanationVi: 'Câu mệnh lệnh "Tell me..." kết thúc bằng dấu chấm (.), không dùng dấu chấm hỏi (?).'
      },
      {
        wrong: 'Do you know if she finished the thriller.',
        correct: 'Do you know if she finished the thriller?',
        explanationVi: '"Do you know..." là câu hỏi trực tiếp nên bắt buộc phải có dấu chấm hỏi (?) ở cuối.'
      }
    ],
    comparison: {
      title: 'Chọn Dấu chấm (.) hay Dấu hỏi (?) ở cuối Embedded Question',
      headers: ['Phần mở đầu (Main Clause)', 'Loại câu chính', 'Dấu câu cuối', 'Ví dụ'],
      rows: [
        ['I wonder / I know / I forgot...', 'Trần thuật', '. (Dấu chấm)', 'I wonder if it is on sale.'],
        ['Tell me / Please explain...', 'Mệnh lệnh', '. (Dấu chấm)', 'Tell me what you think.'],
        ['Do you know / Can you tell me...?', 'Câu hỏi', '? (Dấu chấm hỏi)', 'Do you know if it is on sale?'],
        ['Would you mind telling me...?', 'Câu hỏi', '? (Dấu chấm hỏi)', 'Would you mind telling me who he is?']
      ]
    },
    summary: [
      'Luôn nhìn vào ĐẦU CÂU để quyết định dấu câu cuối: Câu kể/Mệnh lệnh -> (.); Câu hỏi -> (?).',
      '"I wonder..." và "Tell me..." KHÔNG BAO GIỜ kết thúc bằng dấu chấm hỏi.'
    ],
    exercises: [
      {
        id: 'u3-t7-q1',
        type: 'mcq',
        question: 'Which sentence uses the CORRECT end punctuation?',
        options: [
          'I wonder where the author got her inspiration?',
          'Please tell me how long this audiobook is?',
          "We aren't sure whether the store is open today.",
          'Could you tell me why the ending was changed.'
        ],
        correctIndex: 2,
        explanationVi: '"We aren\'t sure..." là câu trần thuật nên kết thúc bằng dấu chấm (.) là hoàn toàn chính xác.',
        optionExplanations: [
          'Sai: "I wonder..." không dùng dấu chấm hỏi.',
          'Sai: câu mệnh lệnh "Please tell me..." không dùng dấu chấm hỏi.',
          'Đúng: câu trần thuật phủ định kết thúc bằng dấu chấm (.).',
          'Sai: "Could you tell me..." là câu hỏi nên thiếu dấu chấm hỏi (?).'
        ]
      },
      {
        id: 'u3-t7-q2',
        type: 'mcq',
        question: 'Choose the sentence with BOTH correct grammar and correct punctuation:',
        options: [
          'Do you know what time does the bookstore open?',
          'Do you know what time the bookstore opens.',
          'Do you know what time the bookstore opens?',
          'I know what time does the bookstore open.'
        ],
        correctIndex: 2,
        explanationVi: '"Do you know..." cần trật tự trần thuật ("the bookstore opens") và dấu chấm hỏi (?) ở cuối.',
        optionExplanations: [
          'Sai: đảo trợ động từ "does" trong embedded question.',
          'Sai: thiếu dấu chấm hỏi cho "Do you know...".',
          'Đúng: đúng cả ngữ pháp S + V lẫn dấu chấm hỏi.',
          'Sai: thừa "does" đảo ngữ trong câu trần thuật.'
        ]
      },
      {
        id: 'u3-t7-q3',
        type: 'mcq',
        question: 'Select the sentence that MUST end with a period (.), NOT a question mark (?):',
        options: [
          'Can you tell me who wrote this novel',
          'Would you mind telling me where the biography is',
          'Tell me which genre you enjoy the most',
          'Do you happen to know if she read the review'
        ],
        correctIndex: 2,
        explanationVi: '"Tell me..." là câu mệnh lệnh, không phải câu hỏi, nên kết thúc bằng dấu chấm (.).',
        optionExplanations: [
          'Sai: "Can you tell me..." là câu hỏi -> dùng (?).',
          'Sai: "Would you mind..." là câu hỏi -> dùng (?).',
          'Đúng: "Tell me..." là câu mệnh lệnh -> dùng (.).',
          'Sai: "Do you happen to know..." là câu hỏi -> dùng (?).'
        ]
      },
      {
        id: 'u3-t7-q4',
        type: 'fill',
        question: 'Type "." or "?" to end this sentence correctly: "I\'m not sure why the critic gave that thriller a bad review___"',
        correctAnswer: '.',
        acceptableAnswers: ['.'],
        strictPunctuation: true,
        explanationVi: 'Mệnh đề chính "I\'m not sure..." là câu trần thuật -> kết thúc bằng dấu chấm ".".',
        commonTrapVi: 'Đừng thấy chữ "why" mà điền "?".'
      },
      {
        id: 'u3-t7-q5',
        type: 'fill',
        question: 'Type "." or "?" to end this sentence correctly: "Could you explain how digital textbooks work on a tablet___"',
        correctAnswer: '?',
        acceptableAnswers: ['?'],
        strictPunctuation: true,
        explanationVi: '"Could you explain..." là câu hỏi lịch sự -> kết thúc bằng dấu chấm hỏi "?".',
        commonTrapVi: 'Câu mở đầu bằng "Could you..." luôn kết thúc bằng "?".'
      },
      {
        id: 'u3-t7-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "(A) I\'d like to know (B) whether (C) the campus library is open (D) on Sunday?"',
        options: ["(A) I'd like to know", '(B) whether', '(C) the campus library is open', '(D) on Sunday?'],
        correctIndex: 3,
        explanationVi: '"I\'d like to know..." là câu trần thuật (kể mong muốn) -> phải kết thúc bằng dấu chấm ".", không phải "?".',
        optionExplanations: [
          'Sai (phần này đúng): cụm "I\'d like to know" chuẩn.',
          'Sai (phần này đúng): liên từ "whether" đúng.',
          'Sai (phần này đúng): trật tự S + V chuẩn.',
          'Đúng (đây là phần sai): sai dấu chấm hỏi (?); phải sửa thành "on Sunday.".'
        ]
      },
      {
        id: 'u3-t7-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "(A) Did you find out (B) who (C) published that autobiography (D) last year."',
        options: ['(A) Did you find out', '(B) who', '(C) published that autobiography', '(D) last year.'],
        correctIndex: 3,
        explanationVi: '"Did you find out..." là câu hỏi trực tiếp -> phải kết thúc bằng dấu chấm hỏi "?", không phải dấu chấm ".".',
        optionExplanations: [
          'Sai (phần này đúng): cấu trúc hỏi "Did you find out" đúng.',
          'Sai (phần này đúng): "who" làm chủ ngữ đúng.',
          'Sai (phần này đúng): động từ quá khứ "published" chuẩn.',
          'Đúng (đây là phần sai): thiếu dấu chấm hỏi; phải sửa thành "last year?".'
        ]
      },
      {
        id: 'u3-t7-q8',
        type: 'transform',
        question: 'Rewrite the full sentence with correct punctuation: "I wonder why he stopped reading." (check punctuation) -> I wonder why he stopped reading.',
        correctAnswer: 'I wonder why he stopped reading.',
        acceptableAnswers: ['I wonder why he stopped reading.'],
        strictPunctuation: true,
        explanationVi: '"I wonder..." là câu trần thuật -> kết thúc bằng dấu chấm (.).',
        commonTrapVi: 'Đừng kết thúc câu "I wonder..." bằng dấu chấm hỏi.'
      },
      {
        id: 'u3-t7-q9',
        type: 'transform',
        question: 'Turn into a polite question with correct punctuation using "Do you know": "Why is the magazine delayed?" -> Do you know why the magazine is delayed?',
        correctAnswer: 'Do you know why the magazine is delayed?',
        acceptableAnswers: ['Do you know why the magazine is delayed?'],
        strictPunctuation: true,
        explanationVi: 'Vì bắt đầu bằng "Do you know", phải đảo "is" ra sau "the magazine" và kết thúc bằng dấu chấm hỏi (?).',
        commonTrapVi: 'Phải có "?" ở cuối câu.'
      },
      {
        id: 'u3-t7-q10',
        type: 'completion',
        question: 'Choose the correctly punctuated ending for: "Please let me know ______"',
        options: [
          'if you enjoyed that crime novel.',
          'if you enjoyed that crime novel?',
          'did you enjoy that crime novel.',
          'whether did you enjoy that crime novel?'
        ],
        correctIndex: 0,
        explanationVi: '"Please let me know..." là câu cầu khiến lịch sự -> kết thúc bằng dấu chấm (.) và giữ trật tự S + V.',
        optionExplanations: [
          'Đúng: đúng trật tự S + V và đúng dấu chấm (.).',
          'Sai: "Please let me know" là câu mệnh lệnh, không dùng dấu hỏi (?).',
          'Sai: đảo trợ động từ "did" sai ngữ pháp.',
          'Sai: vừa thừa "did" đảo ngữ vừa sai dấu hỏi (?).'
        ]
      }
    ]
  }
];
