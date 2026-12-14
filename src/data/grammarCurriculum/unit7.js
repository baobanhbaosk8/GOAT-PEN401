export const UNIT_7_TOPICS = [
  {
    id: 'u7-t1',
    unitId: 7,
    order: 1,
    title: 'Adjective Clauses: Who and That',
    viSubtitle: 'Mệnh đề tính ngữ (Mệnh đề quan hệ) với Who và That',
    explanation:
      'Trong Unit 7 (Holidays and Traditions), Adjective Clause (mệnh đề tính ngữ / mệnh đề quan hệ) đứng ngay sau một danh từ để bổ nghĩa và xác định rõ người hay vật/lễ hội đang nói tới. Ta dùng đại từ quan hệ "who" hoặc "that" cho NGƯỜI (who tự nhiên và trang trọng hơn một chút), và dùng "that" (hoặc "which") cho VẬT, SỰ KIỆN hoặc PHONG TỤC. Mệnh đề tính ngữ luôn đứng ngay sát danh từ nó bổ nghĩa.',
    formulas: {
      affirmative: 'Noun (người) + who / that + V ...  |  Noun (vật/lễ hội) + that / which + V ...',
      negative: 'Noun + who / that + don\'t / doesn\'t / didn\'t + V ...',
      question: 'Do you know a holiday + that + ...?  |  Who is the person + who / that + ...?'
    },
    examples: [
      {
        en: 'Tet is a traditional holiday that brings extended families together.',
        vi: 'Tết là một ngày lễ truyền thống gắn kết đại gia đình lại với nhau.',
        note: '"that" thay cho danh từ chỉ sự kiện "holiday" và làm chủ ngữ cho "brings".'
      },
      {
        en: 'People who march in the New Year parade wear colorful traditional costumes.',
        vi: 'Những người diễu hành trong lễ đón năm mới mặc trang phục truyền thống sặc sỡ.',
        note: '"who" thay cho "People" (số nhiều) nên động từ "march" chia số nhiều.'
      },
      {
        en: 'The bride and groom are the couple who exchange wedding vows at the ceremony.',
        vi: 'Cô dâu và chú rể là cặp đôi trao lời thề hôn lễ tại buổi lễ.',
        note: '"who" bổ nghĩa cho "the couple".'
      },
      {
        en: 'They served a sweet rice cake that symbolizes good luck and prosperity.',
        vi: 'Họ phục vụ món bánh gạo ngọt tượng trưng cho may mắn và thịnh vượng.',
        note: '"that" bổ nghĩa cho "a sweet rice cake" (số ít) -> động từ "symbolizes" thêm "-s".'
      },
      {
        en: 'Guests who attend a formal wedding reception usually bring an invitation.',
        vi: 'Khách tham dự tiệc cưới trang trọng thường mang theo thiệp mời.',
        note: 'Mệnh đề "who attend..." xác định rõ nhóm khách nào.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'The relatives which traveled from Hue brought traditional gifts.',
        correct: 'The relatives who (hoặc that) traveled from Hue brought traditional gifts.',
        explanationVi: '"relatives" là danh từ chỉ NGƯỜI -> dùng "who" hoặc "that", KHÔNG dùng "which".'
      },
      {
        wrong: 'Thanksgiving is a harvest celebration who honors gratitude and family.',
        correct: 'Thanksgiving is a harvest celebration that (hoặc which) honors gratitude and family.',
        explanationVi: '"celebration" là sự kiện/vật -> dùng "that" hoặc "which", KHÔNG dùng "who".'
      },
      {
        wrong: 'A festival that last three days requires lots of preparation.',
        correct: 'A festival that lasts three days requires lots of preparation.',
        explanationVi: 'Động từ trong mệnh đề quan hệ ("lasts") phải chia hòa hợp số ít theo danh từ đứng trước ("A festival").'
      }
    ],
    comparison: {
      title: 'Chọn Who, That hay Which?',
      headers: ['Danh từ đứng trước', 'Who', 'That', 'Which'],
      rows: [
        ['Người (bride, guest, ancestor)', 'ĐÚNG (ưu tiên)', 'ĐÚNG (thân mật)', 'SAI'],
        ['Vật / Lễ hội / Phong tục (holiday, gift)', 'SAI', 'ĐÚNG', 'ĐÚNG']
      ]
    },
    summary: [
      'Người -> dùng "who" hoặc "that" (KHÔNG dùng "which").',
      'Vật / Lễ hội / Truyền thống -> dùng "that" hoặc "which" (KHÔNG dùng "who").',
      'Động từ sau "who/that" chia số ít hay số nhiều tùy theo danh từ đứng ngay trước nó.'
    ],
    exercises: [
      {
        id: 'u7-t1-q1',
        type: 'mcq',
        question: 'A newlywed couple ______ receives warm wishes from relatives feels deeply supported.',
        options: ['which', 'who', 'what', 'whom'],
        correctIndex: 1,
        explanationVi: '"couple" chỉ người làm chủ ngữ cho động từ "receives" -> dùng "who" (hoặc "that").',
        optionExplanations: [
          'Sai: "which" không dùng cho người.',
          'Đúng: "who" thay cho danh từ chỉ người làm chủ ngữ.',
          'Sai: "what" không dùng trong mệnh đề tính ngữ.',
          'Sai: "whom" chỉ làm tân ngữ, không làm chủ ngữ cho "receives".'
        ]
      },
      {
        id: 'u7-t1-q2',
        type: 'mcq',
        question: 'The Mid-Autumn Festival is an Asian tradition ______ celebrates the autumn harvest and family reunions.',
        options: ['who', 'whom', 'that', 'where'],
        correctIndex: 2,
        explanationVi: '"tradition" chỉ sự vật/phong tục làm chủ ngữ cho "celebrates" -> dùng "that" (hoặc "which").',
        optionExplanations: [
          'Sai: "who" chỉ dùng cho người.',
          'Sai: "whom" chỉ dùng cho người.',
          'Đúng: "that" thay cho "tradition".',
          'Sai: "where" chỉ nơi chốn và không làm chủ ngữ cho động từ "celebrates".'
        ]
      },
      {
        id: 'u7-t1-q3',
        type: 'mcq',
        question: 'People who ______ elderly ancestors often prepare special dishes on the anniversary.',
        options: ['honors', 'honor', 'honoring', 'to honor'],
        correctIndex: 1,
        explanationVi: 'Danh từ đứng trước là "People" (số nhiều) -> động từ chia số nhiều "honor".',
        optionExplanations: [
          'Sai: "People" là số nhiều, không thêm "-s".',
          'Đúng: "honor" chia số nhiều khớp với "People".',
          'Sai: thiếu động từ "are" nếu dùng V-ing.',
          'Sai: không dùng "to V" làm động từ chính sau "who".'
        ]
      },
      {
        id: 'u7-t1-q4',
        type: 'fill',
        question: 'Fill in "who" or "that": "Every town has a memorial ceremony ______ remembers local heroes."',
        correctAnswer: 'that',
        acceptableAnswers: ['that', 'which'],
        explanationVi: '"ceremony" là sự kiện -> dùng "that" (hoặc "which").',
        commonTrapVi: 'Không điền "who" cho sự kiện.'
      },
      {
        id: 'u7-t1-q5',
        type: 'fill',
        question: 'Complete with the correct verb form: "A holiday that ______ (include) colorful fireworks always delights children."',
        correctAnswer: 'includes',
        acceptableAnswers: ['includes'],
        explanationVi: '"A holiday" là số ít -> động từ trong mệnh đề quan hệ chia "includes".',
        commonTrapVi: 'Nhớ thêm "-s" ở hiện tại đơn.'
      },
      {
        id: 'u7-t1-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "The artisan (A) which (B) designed those elaborate masks (C) has preserved the craft (D) for decades."',
        options: ['(A) which', '(B) designed those elaborate masks', '(C) has preserved the craft', '(D) for decades'],
        correctIndex: 0,
        explanationVi: '"The artisan" (nghệ nhân) là người -> phải sửa "which" thành "who" hoặc "that".',
        optionExplanations: [
          'Đúng (đây là phần sai): không dùng "which" cho người.',
          'Sai (phần này đúng): động từ quá khứ "designed" đúng.',
          'Sai (phần này đúng): "has preserved" chia số ít khớp "The artisan".',
          'Sai (phần này đúng): "for decades" đúng với HTHT.'
        ]
      },
      {
        id: 'u7-t1-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "Visitors (A) who attends (B) the lantern festival (C) often exchange (D) warm holiday greetings."',
        options: ['(A) who attends', '(B) the lantern festival', '(C) often exchange', '(D) warm holiday greetings'],
        correctIndex: 0,
        explanationVi: '"Visitors" là danh từ số nhiều -> sửa "attends" thành "attend".',
        optionExplanations: [
          'Đúng (đây là phần sai): "Visitors" số nhiều nên động từ không thêm "-s".',
          'Sai (phần này đúng): cụm danh từ đúng.',
          'Sai (phần này đúng): "often exchange" chia số nhiều chuẩn.',
          'Sai (phần này đúng): cụm danh từ đúng.'
        ]
      },
      {
        id: 'u7-t1-q8',
        type: 'transform',
        question: 'Combine using "who": "The bride looked radiant. She wore a red traditional dress." -> The bride ______ looked radiant.',
        correctAnswer: 'who wore a red traditional dress',
        acceptableAnswers: ['who wore a red traditional dress', 'that wore a red traditional dress'],
        explanationVi: 'Đặt mệnh đề tính ngữ ngay sau danh từ "The bride".',
        commonTrapVi: 'Không giữ từ "she" sau "who".'
      },
      {
        id: 'u7-t1-q9',
        type: 'transform',
        question: 'Combine using "that": "We watched a parade. It featured traditional drummers." -> We watched a parade ______.',
        correctAnswer: 'that featured traditional drummers',
        acceptableAnswers: ['that featured traditional drummers', 'which featured traditional drummers'],
        explanationVi: 'Thay "It" bằng "that" nối ngay sau "a parade".',
        commonTrapVi: 'Không giữ lại đại từ "it".'
      },
      {
        id: 'u7-t1-q10',
        type: 'completion',
        question: 'Complete accurately: "Songkran is a famous Thai festival ______."',
        options: [
          'that marks the start of the traditional New Year',
          'who marks the start of the traditional New Year',
          'that it marks the start of the traditional New Year',
          'which marking the start of the traditional New Year'
        ],
        correctIndex: 0,
        explanationVi: '"that marks..." thay cho "festival" (số ít) và không lặp đại từ "it".',
        optionExplanations: [
          'Đúng: chuẩn mệnh đề tính ngữ "that + marks".',
          'Sai: "who" không dùng cho lễ hội.',
          'Sai: thừa đại từ "it" sau "that".',
          'Sai: thiếu trợ động từ nếu dùng "marking".'
        ]
      }
    ]
  },
  {
    id: 'u7-t2',
    unitId: 7,
    order: 2,
    title: 'Subject and Object Relative Pronouns',
    viSubtitle: 'Đại từ quan hệ làm Chủ ngữ vs. Tân ngữ (Khi nào được lược bỏ?)',
    explanation:
      'Trong Unit 7, đại từ quan hệ ("who, that, which") có 2 vai trò: (1) LÀM CHỦ NGỮ (Subject Relative Pronoun): ngay sau đại từ quan hệ là ĐỘNG TỪ ("a custom that brings people together") -> KHÔNG BAO GIỜ được lược bỏ đại từ quan hệ! (2) LÀM TÂN NGỮ (Object Relative Pronoun): ngay sau đại từ quan hệ là một CHỦ NGỮ + ĐỘNG TỪ khác ("the costume [that] she wore") -> CÓ THỂ LƯỢC BỎ đại từ quan hệ trong văn nói và viết thông thường!',
    formulas: {
      affirmative: 'Chủ ngữ (Bắt buộc giữ): N + who/that/which + V  |  Tân ngữ (Có thể bỏ): N + (who/whom/that/which) + S + V',
      negative: 'N + who/that + doesn\'t/didn\'t + V  |  N + (that) + S + didn\'t + V',
      question: 'Did you like the wedding gift + (that) + they gave us?'
    },
    examples: [
      {
        en: 'The guests who arrived early helped put up decorations.',
        vi: 'Những vị khách đến sớm đã giúp treo đồ trang trí.',
        note: '"who" làm CHỦ NGỮ (đứng ngay trước động từ "arrived") -> KHÔNG ĐƯỢC BỎ "who".'
      },
      {
        en: 'The guests (who / whom / that) we invited last week sent thank-you cards.',
        vi: 'Những vị khách mà chúng tôi đã mời tuần trước đã gửi thiệp cảm ơn.',
        note: '"who/that" làm TÂN NGỮ (ngay sau là chủ ngữ "we" + động từ "invited") -> CÓ THỂ BỎ.'
      },
      {
        en: 'The fireworks that lit up the river were unforgettable.',
        vi: 'Màn pháo hoa thắp sáng dòng sông thật khó quên.',
        note: '"that" làm CHỦ NGỮ cho "lit up" -> BẮT BUỘC GIỮ.'
      },
      {
        en: 'The homemade pie (that) my grandmother baked smelled wonderful.',
        vi: 'Chiếc bánh nướng nhà làm mà bà tôi nướng thơm nức mũi.',
        note: '"that" làm TÂN NGỮ của "baked" -> có thể nói gọn: "The homemade pie my grandmother baked...".'
      },
      {
        en: 'I still keep the wedding invitation (which) you mailed me in May.',
        vi: 'Tôi vẫn giữ thiệp mời đám cưới mà bạn đã gửi cho tôi hồi tháng Năm.',
        note: '"which" làm TÂN NGỮ -> có thể bỏ mà câu vẫn hoàn toàn đúng.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'A tradition celebrates family values is worth preserving.',
        correct: 'A tradition that (hoặc which) celebrates family values is worth preserving.',
        explanationVi: 'Ở đây đại từ quan hệ làm CHỦ NGỮ cho "celebrates", tuyệt đối KHÔNG được lược bỏ!'
      },
      {
        wrong: 'The wedding vows that the groom wrote them touched everyone.',
        correct: 'The wedding vows (that) the groom wrote touched everyone.',
        explanationVi: 'Khi đã dùng "that" thay cho "the wedding vows" ở đầu mệnh đề, KHÔNG lặp lại tân ngữ "them" ở cuối ("wrote them").'
      },
      {
        wrong: 'The parade whom we watched downtown was spectacular.',
        correct: 'The parade (that / which) we watched downtown was spectacular.',
        explanationVi: '"The parade" là vật -> không bao giờ dùng "whom" (whom chỉ dành cho tân ngữ người).'
      }
    ],
    comparison: {
      title: 'Phân biệt nhanh: Có được lược bỏ Đại từ quan hệ không?',
      headers: ['Dấu hiệu ngay sau vị trí đại từ quan hệ', 'Vai trò', 'Lược bỏ được không?', 'Ví dụ'],
      rows: [
        ['Đứng ngay trước ĐỘNG TỪ (V)', 'Subject (Chủ ngữ)', 'KHÔNG (bắt buộc giữ)', 'The man who sang was great.'],
        ['Đứng ngay trước CHỦ NGỮ KHÁC (S + V)', 'Object (Tân ngữ)', 'CÓ (có thể bỏ gọn)', 'The man (who) we met was great.']
      ]
    },
    summary: [
      'Nhìn ngay sau đại từ quan hệ: thấy ĐỘNG TỪ -> làm Chủ ngữ (KHÔNG bỏ); thấy CHỦ NGỮ + ĐỘNG TỪ -> làm Tân ngữ (CÓ THỂ bỏ).',
      'Khi đại từ quan hệ làm tân ngữ, KHÔNG lặp lại "it / him / her / them" ở cuối mệnh đề quan hệ.'
    ],
    exercises: [
      {
        id: 'u7-t2-q1',
        type: 'mcq',
        question: 'In which sentence can the relative pronoun ("who / that") be OMITTED?',
        options: [
          'The relative who lives in Da Nang visits us every Tet.',
          'The fireworks that lit up the night sky lasted twenty minutes.',
          'The traditional costume that Mei wore at the festival was handmade.',
          'People that celebrate Thanksgiving often gather for a big dinner.'
        ],
        correctIndex: 2,
        explanationVi: 'Trong câu C, ngay sau "that" là chủ ngữ "Mei" + động từ "wore" -> "that" làm tân ngữ nên CÓ THỂ bỏ.',
        optionExplanations: [
          'Sai: "who" đứng trước động từ "lives" -> làm chủ ngữ, không được bỏ.',
          'Sai: "that" đứng trước động từ "lit up" -> làm chủ ngữ, không được bỏ.',
          'Đúng: "that" làm tân ngữ của "wore" ("Mei wore [that]") -> bỏ được.',
          'Sai: "that" đứng trước động từ "celebrate" -> làm chủ ngữ, không được bỏ.'
        ]
      },
      {
        id: 'u7-t2-q2',
        type: 'mcq',
        question: 'The wedding reception ______ the newlyweds hosted last Sunday was warm and joyful.',
        options: ['who', 'that', 'whom', 'that it'],
        correctIndex: 1,
        explanationVi: '"reception" là sự kiện -> dùng "that" (hoặc bỏ trống), không lặp lại "it".',
        optionExplanations: [
          'Sai: "who" chỉ dùng cho người.',
          'Đúng: "that" thay cho "The wedding reception" làm tân ngữ cho "hosted".',
          'Sai: "whom" chỉ dùng cho người.',
          'Sai: thừa đại từ "it".'
        ]
      },
      {
        id: 'u7-t2-q3',
        type: 'mcq',
        question: 'In which sentence is the relative pronoun REQUIRED (cannot be omitted)?',
        options: [
          'The flowers (that) we bought for the altar are fresh.',
          'The uncle (who) I hadn\'t seen in years arrived early.',
          'The holiday that honors teachers is celebrated in November.',
          'The greeting card (which) she wrote made me smile.'
        ],
        correctIndex: 2,
        explanationVi: '"that honors teachers" — "that" làm chủ ngữ trực tiếp của "honors", nên bắt buộc phải giữ.',
        optionExplanations: [
          'Sai: "that" làm tân ngữ của "we bought" -> bỏ được.',
          'Sai: "who" làm tân ngữ của "I hadn\'t seen" -> bỏ được.',
          'Đúng: "that" đứng ngay trước động từ "honors" -> bắt buộc giữ.',
          'Sai: "which" làm tân ngữ của "she wrote" -> bỏ được.'
        ]
      },
      {
        id: 'u7-t2-q4',
        type: 'fill',
        question: 'Decide if a pronoun is REQUIRED or OPTIONAL. Complete where REQUIRED: "Any guest ______ brings a traditional dish gets a big thank-you."',
        correctAnswer: 'who',
        acceptableAnswers: ['who', 'that'],
        explanationVi: 'Làm chủ ngữ cho "brings" -> bắt buộc phải điền "who" hoặc "that".',
        commonTrapVi: 'Không được để trống khi nó làm chủ ngữ.'
      },
      {
        id: 'u7-t2-q5',
        type: 'fill',
        question: 'Complete cleanly (avoid duplicate object pronouns): "The anniversary gift that my parents gave ______ (me / me it) is a framed photo."',
        correctAnswer: 'me',
        acceptableAnswers: ['me'],
        explanationVi: '"that" đã thay cho "the anniversary gift" nên chỉ cần "me", KHÔNG thêm "it".',
        commonTrapVi: 'Không viết "me it".'
      },
      {
        id: 'u7-t2-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "The commemorative song (A) that (B) the choir sang (C) it at the ceremony (D) moved everyone."',
        options: ['(A) that', '(B) the choir sang', '(C) it at the ceremony', '(D) moved everyone'],
        correctIndex: 2,
        explanationVi: 'Thừa đại từ tân ngữ "it" vì "that" đã đại diện cho "The commemorative song" -> bỏ "it".',
        optionExplanations: [
          'Sai (phần này đúng): "that" thay cho "song" đúng.',
          'Sai (phần này đúng): chủ ngữ + động từ "the choir sang" đúng.',
          'Đúng (đây là phần sai): thừa "it" sau "sang".',
          'Sai (phần này đúng): động từ chính "moved everyone" đúng.'
        ]
      },
      {
        id: 'u7-t2-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "A family celebration (A) brings relatives (B) together every spring (C) helps preserve (D) precious traditions."',
        options: ['(A) brings relatives', '(B) together every spring', '(C) helps preserve', '(D) precious traditions'],
        correctIndex: 0,
        explanationVi: 'Thiếu đại từ quan hệ chủ ngữ "that / which" trước "brings relatives" -> sửa thành "that brings relatives".',
        optionExplanations: [
          'Đúng (đây là phần sai): thiếu "that/which" làm chủ ngữ mệnh đề tính ngữ.',
          'Sai (phần này đúng): "together every spring" đúng.',
          'Sai (phần này đúng): động từ chính "helps preserve" chia số ít khớp "A family celebration".',
          'Sai (phần này đúng): cụm danh từ đúng.'
        ]
      },
      {
        id: 'u7-t2-q8',
        type: 'transform',
        question: 'Combine and OMIT the relative pronoun (object): "The decorations looked lovely. We put them up yesterday." -> The decorations ______ looked lovely.',
        correctAnswer: 'we put up yesterday',
        acceptableAnswers: ['we put up yesterday'],
        explanationVi: 'Lược bỏ "that" và đại từ "them" -> "The decorations we put up yesterday looked lovely.".',
        commonTrapVi: 'Không giữ lại "them" sau "put up".'
      },
      {
        id: 'u7-t2-q9',
        type: 'transform',
        question: 'Combine keeping the required subject relative pronoun: "The bride greeted every guest. She wore a white ao dai." -> The bride ______ greeted every guest.',
        correctAnswer: 'who wore a white ao dai',
        acceptableAnswers: ['who wore a white ao dai', 'that wore a white ao dai'],
        explanationVi: 'Làm chủ ngữ cho "wore" nên giữ "who / that".',
        commonTrapVi: 'Không giữ từ "she".'
      },
      {
        id: 'u7-t2-q10',
        type: 'completion',
        question: 'Complete accurately: "I still remember the stories ______."',
        options: [
          'our grandfather used to tell during Lunar New Year',
          'our grandfather used to tell them during Lunar New Year',
          'who our grandfather used to tell during Lunar New Year',
          'our grandfather used to tell it during Lunar New Year'
        ],
        correctIndex: 0,
        explanationVi: 'Lược bỏ đại từ quan hệ tân ngữ và không lặp lại "them/it" ở cuối.',
        optionExplanations: [
          'Đúng: mệnh đề quan hệ rút gọn đại từ tân ngữ hoàn chỉnh.',
          'Sai: thừa đại từ "them" sau "tell".',
          'Sai: "stories" là vật, không dùng "who".',
          'Sai: thừa "it" và sai số ít với "stories".'
        ]
      }
    ]
  },
  {
    id: 'u7-t3',
    unitId: 7,
    order: 3,
    title: 'Adjective Clauses: Common Errors',
    viSubtitle: 'Các lỗi thường gặp với Mệnh đề tính ngữ',
    explanation:
      'Trong Grammar Expander Unit 7, có 4 lỗi kinh điển khi viết Adjective Clauses mà sinh viên rất hay mắc trong Progress Test: (1) Lặp lại đại từ chủ ngữ hoặc tân ngữ đã được "who/that/which" thay thế (sai: "The festival that it is...", "The gift that I bought it..."); (2) Đặt mệnh đề tính ngữ SAI VỊ TRÍ — nó phải đứng NGAY SAU danh từ mà nó bổ nghĩa; (3) Chia sai số ít / số nhiều động từ trong mệnh đề tính ngữ (quên hòa hợp với danh từ đứng trước "who/that"); (4) Dùng sai "what" thay vì "that/which" sau một danh từ.',
    formulas: {
      affirmative: 'ĐÚNG: The custom [that] people observe is old. | The friend who called me lives nearby.',
      negative: 'SAI: The custom that people observe IT is old. | The friend who HE called me...',
      question: 'Mẹo: Che phần mệnh đề quan hệ đi, câu còn lại vẫn phải đầy đủ S + V chính!'
    },
    examples: [
      {
        en: 'The holiday that everyone loves best is the Lunar New Year.',
        vi: 'Ngày lễ mà mọi người yêu thích nhất là Tết Nguyên Đán.',
        note: 'Không thêm "it" sau "loves best".'
      },
      {
        en: 'We sent invitations to all the relatives who live in other provinces.',
        vi: 'Chúng tôi đã gửi thiệp mời tới tất cả họ hàng sống ở các tỉnh khác.',
        note: 'Đặt "who live..." ngay sát danh từ "relatives" để tránh hiểu nhầm bổ nghĩa cho "invitations".'
      },
      {
        en: 'People who celebrate this harvest festival often wear bright costumes.',
        vi: 'Những người ăn mừng lễ hội mùa màng này thường mặc trang phục rực rỡ.',
        note: '"People" số nhiều -> động từ "celebrate" và "wear" đều chia số nhiều.'
      },
      {
        en: 'She showed us the wedding photos that her sister had taken.',
        vi: 'Cô ấy cho chúng tôi xem những bức ảnh cưới mà chị gái cô ấy đã chụp.',
        note: 'Dùng "that" (không dùng "what") sau danh từ "photos", và không thêm "them" sau "had taken".'
      },
      {
        en: 'A person who respects traditions understands the value of history.',
        vi: 'Người tôn trọng truyền thống sẽ hiểu được giá trị của lịch sử.',
        note: 'Mệnh đề quan hệ bổ nghĩa cho "A person" (số ít) -> cả "respects" và "understands" đều chia số ít.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'The bride who she carried white lilies walked down the aisle.',
        correct: 'The bride who carried white lilies walked down the aisle.',
        explanationVi: 'Lỗi lặp chủ ngữ: "who" đã thay cho "she" rồi, không được viết cả "who she".'
      },
      {
        wrong: 'Everyone enjoyed the picnic that we organized it by the lake.',
        correct: 'Everyone enjoyed the picnic that we organized by the lake.',
        explanationVi: 'Lỗi lặp tân ngữ: bỏ "it" sau "organized".'
      },
      {
        wrong: 'That is the memorial service what honors fallen soldiers.',
        correct: 'That is the memorial service that (hoặc which) honors fallen soldiers.',
        explanationVi: 'Sau danh từ ("the memorial service") dùng "that/which", KHÔNG dùng "what".'
      }
    ],
    comparison: {
      title: 'Kiểm tra nhanh 4 lỗi hay gặp trong Adjective Clauses',
      headers: ['Loại lỗi', 'Câu SAI', 'Câu ĐÚNG'],
      rows: [
        ['Lặp chủ ngữ', 'The guest who he arrived early...', 'The guest who arrived early...'],
        ['Lặp tân ngữ', 'The gift that she gave me it...', 'The gift that she gave me...'],
        ['Dùng nhầm "what"', 'The dish what we ate...', 'The dish that we ate...'],
        ['Sai vị trí mệnh đề', 'I wore a suit to the wedding that I bought.', 'I wore a suit that I bought to the wedding.']
      ]
    },
    summary: [
      'Không bao giờ lặp lại đại từ (he, she, it, they, him, her, them) cho danh từ đã được đại từ quan hệ thay thế.',
      'Không dùng "what" sau danh từ (dùng "that/which/who").',
      'Đặt mệnh đề tính ngữ ngay sát danh từ nó bổ nghĩa và chia đúng số ít/số nhiều.'
    ],
    exercises: [
      {
        id: 'u7-t3-q1',
        type: 'mcq',
        question: 'Choose the sentence that has NO adjective clause error:',
        options: [
          'The fireworks what we watched last night were spectacular.',
          'The guests who they arrived late missed the wedding vows.',
          'The lantern that my cousin made won first prize.',
          'We visited the village which my grandparents live there.'
        ],
        correctIndex: 2,
        explanationVi: '"The lantern that my cousin made won first prize." không lặp tân ngữ và dùng đúng "that".',
        optionExplanations: [
          'Sai: không dùng "what" sau danh từ "fireworks".',
          'Sai: lặp chủ ngữ "who they".',
          'Đúng: hoàn toàn sạch lỗi.',
          'Sai: khi dùng "which" phải bỏ "there" (hoặc dùng "where", hoặc "in which").'
        ]
      },
      {
        id: 'u7-t3-q2',
        type: 'mcq',
        question: 'The couple invited everyone ______ helped them organize the wedding reception.',
        options: ['who they', 'what', 'who', 'which'],
        correctIndex: 2,
        explanationVi: '"everyone" chỉ người -> dùng "who" (không lặp "they").',
        optionExplanations: [
          'Sai: lặp thừa chủ ngữ "they".',
          'Sai: không dùng "what" sau "everyone".',
          'Đúng: "who" thay cho "everyone" làm chủ ngữ.',
          'Sai: không dùng "which" cho người.'
        ]
      },
      {
        id: 'u7-t3-q3',
        type: 'mcq',
        question: 'One of the traditions that ______ carefully preserved in this town is the spring boat race.',
        options: ['is', 'are', 'was', 'being'],
        correctIndex: 1,
        explanationVi: 'Cụm "One of the [plural nouns] that + V": mệnh đề "that..." bổ nghĩa cho "traditions" (số nhiều) -> động từ sau "that" chia số nhiều "are"!',
        optionExplanations: [
          'Sai: động từ bên trong mệnh đề quan hệ đi theo "traditions" (số nhiều), còn "is" ở cuối mới đi theo "One".',
          'Đúng: "traditions that are carefully preserved..." chia số nhiều chính xác.',
          'Sai: số ít và sai thì.',
          'Sai: thiếu động từ to be chia thì.'
        ]
      },
      {
        id: 'u7-t3-q4',
        type: 'fill',
        question: 'Fix the incorrect pronoun: "Look at the wedding dress ______ (what) the bride is wearing."',
        correctAnswer: 'that',
        acceptableAnswers: ['that', 'which'],
        explanationVi: 'Sau danh từ "wedding dress" dùng "that" hoặc "which", không dùng "what".',
        commonTrapVi: 'Không viết "what".'
      },
      {
        id: 'u7-t3-q5',
        type: 'fill',
        question: 'Complete cleanly (do NOT repeat "it"): "The holiday card that Lan sent ______ (me / me it) arrived right before New Year\'s Eve."',
        correctAnswer: 'me',
        acceptableAnswers: ['me'],
        explanationVi: 'Bỏ "it" vì "that" đã thay cho "The holiday card".',
        commonTrapVi: 'Không thêm "it".'
      },
      {
        id: 'u7-t3-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "The relative (A) who he (B) always tells funny stories (C) at family reunions (D) lives in Hue."',
        options: ['(A) who he', '(B) always tells funny stories', '(C) at family reunions', '(D) lives in Hue'],
        correctIndex: 0,
        explanationVi: 'Lỗi lặp chủ ngữ "who he" -> bỏ "he", chỉ giữ "who".',
        optionExplanations: [
          'Đúng (đây là phần sai): "who" đã là chủ ngữ, không thêm "he".',
          'Sai (phần này đúng): chia "tells" đúng.',
          'Sai (phần này đúng): cụm giới từ đúng.',
          'Sai (phần này đúng): động từ chính "lives" khớp "The relative".'
        ]
      },
      {
        id: 'u7-t3-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "Visitors (A) shouldn\'t forget (B) the local customs (C) what (D) our guide explained earlier."',
        options: ["(A) shouldn't forget", '(B) the local customs', '(C) what', '(D) our guide explained earlier'],
        correctIndex: 2,
        explanationVi: 'Sau danh từ "the local customs" không dùng "what" -> sửa thành "that" hoặc "which".',
        optionExplanations: [
          'Sai (phần này đúng): modal phủ định chuẩn.',
          'Sai (phần này đúng): cụm danh từ đúng.',
          'Đúng (đây là phần sai): không dùng "what" trong mệnh đề tính ngữ bổ nghĩa danh từ.',
          'Sai (phần này đúng): "our guide explained earlier" đúng.'
        ]
      },
      {
        id: 'u7-t3-q8',
        type: 'transform',
        question: 'Fix the pronoun repetition: "The parade that we watched it was colorful." -> The parade ______ was colorful.',
        correctAnswer: 'that we watched',
        acceptableAnswers: ['that we watched', 'we watched', 'which we watched'],
        explanationVi: 'Bỏ đại từ tân ngữ thừa "it" sau "watched".',
        commonTrapVi: 'Không giữ "it".'
      },
      {
        id: 'u7-t3-q9',
        type: 'transform',
        question: 'Fix the relative pronoun: "The ancestors what we honor are remembered every year." -> The ancestors ______ are remembered every year.',
        correctAnswer: 'that we honor',
        acceptableAnswers: ['that we honor', 'who we honor', 'whom we honor', 'we honor'],
        explanationVi: 'Thay "what" bằng "who / whom / that" (hoặc bỏ đi vì làm tân ngữ).',
        commonTrapVi: 'Không dùng "what" hay "which" cho "ancestors" (người).'
      },
      {
        id: 'u7-t3-q10',
        type: 'completion',
        question: 'Choose the sentence with ZERO errors:',
        options: [
          'The traditional dishes that my aunt cooks for Tet take hours to prepare.',
          'The traditional dishes what my aunt cooks for Tet take hours to prepare.',
          'The traditional dishes that my aunt cooks them for Tet take hours to prepare.',
          'The traditional dishes that my aunt cook for Tet takes hours to prepare.'
        ],
        correctIndex: 0,
        explanationVi: 'Dùng "that", không lặp "them", chia "cooks" theo "my aunt" và chia "take" theo "The traditional dishes".',
        optionExplanations: [
          'Đúng: chính xác cả đại từ quan hệ lẫn hòa hợp chủ vị.',
          'Sai: dùng nhầm "what".',
          'Sai: lặp tân ngữ "them".',
          'Sai: sai chia động từ ("my aunt cook" và "dishes ... takes").'
        ]
      }
    ]
  },
  {
    id: 'u7-t4',
    unitId: 7,
    order: 4,
    title: 'Reflexive Pronouns',
    viSubtitle: 'Đại từ phản thân (myself, yourself, themselves...)',
    explanation:
      'Đại từ phản thân (Reflexive Pronouns: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves) dùng khi CHỦ NGỮ và TÂN NGỮ là CÙNG MỘT NGƯỜI hoặc CÙNG MỘT NHÓM NGƯỜI (tự mình tác động lên chính mình, ví dụ: "I cut myself", "Enjoy yourself!", "Believe in yourself"). Ngoài ra, cụm "by + reflexive pronoun" mang nghĩa "tự mình làm một mình, không có ai giúp" (= alone). Chú ý phân biệt số ít "yourself" (1 người) vs. số nhiều "yourselves" (nhiều người), và KHÔNG tồn tại từ "hisself" hay "theirselves"!',
    formulas: {
      affirmative: 'S + V + reflexive pronoun (myself, yourself, himself, herself, itself, ourselves, yourselves, themselves)',
      negative: "S + don't/didn't + V + reflexive pronoun  (VD: Don't blame yourself!)",
      question: 'Did + S + enjoy / hurt / teach + reflexive pronoun?  |  Did you make it by yourself?'
    },
    examples: [
      {
        en: 'Guests really enjoyed themselves at the wedding reception last night.',
        vi: 'Khách mời thực sự đã có khoảng thời gian vui vẻ tại tiệc cưới tối qua.',
        note: '"enjoy oneself" là cụm cố định với đại từ phản thân ("themselves" khớp "Guests").'
      },
      {
        en: 'Please help yourselves to some traditional mooncakes, everyone!',
        vi: 'Mọi người cứ tự nhiên ăn bánh trung thu truyền thống nhé!',
        note: 'Nói với nhiều người ("everyone") -> dùng số nhiều "yourselves".'
      },
      {
        en: 'The bride designed and sewed her wedding dress by herself.',
        vi: 'Cô dâu tự mình thiết kế và may váy cưới không cần ai giúp.',
        note: '"by herself" = tự mình làm lấy / một mình.'
      },
      {
        en: 'He burned himself while lighting the holiday fireworks.',
        vi: 'Anh ấy tự làm mình bị bỏng khi đốt pháo hoa ngày lễ.',
        note: 'Chủ ngữ "He" và tân ngữ "himself" là cùng 1 người.'
      },
      {
        en: 'If you believe in yourself, you will speak confidently at the ceremony.',
        vi: 'Nếu bạn tin vào bản thân mình, bạn sẽ nói tự tin tại buổi lễ.',
        note: 'Sau giới từ ("in, at, by, for") vẫn dùng đại từ phản thân nếu chỉ chính chủ ngữ.'
      }
    ],
    commonMistakes: [
      {
        wrong: 'The newlyweds decorated the entire hall by theirselves.',
        correct: 'The newlyweds decorated the entire hall by themselves.',
        explanationVi: 'KHÔNG có từ "theirselves" hay "hisself"; phải viết là "themselves" và "himself".'
      },
      {
        wrong: 'I hope you all enjoy yourself at the spring festival!',
        correct: 'I hope you all enjoy yourselves at the spring festival!',
        explanationVi: 'Vì có "you all" (số nhiều) nên đại từ phản thân phải là "yourselves".'
      },
      {
        wrong: 'She bought a nice anniversary gift for myself.',
        correct: 'She bought a nice anniversary gift for me.',
        explanationVi: 'Chủ ngữ ("She") và người nhận ("me") là HAI NGƯỜI KHÁC NHAU -> KHÔNG được dùng "myself", phải dùng "me".'
      }
    ],
    comparison: {
      title: 'Bảng 8 Đại từ phản thân chuẩn (Chú ý số ít vs. số nhiều)',
      headers: ['Chủ ngữ', 'Đại từ phản thân', 'Dạng SAI hay gặp'],
      rows: [
        ['I / you (1 người)', 'myself / yourself', 'meself'],
        ['he / she / it', 'himself / herself / itself', 'hisself (SAI)'],
        ['we / you (nhiều người) / they', 'ourselves / yourselves / themselves', 'ourself / theirselves (SAI)']
      ]
    },
    summary: [
      'Dùng đại từ phản thân khi chủ ngữ và tân ngữ là CÙNG MỘT NGƯỜI/NHÓM.',
      '"by + đại từ phản thân" = tự làm một mình.',
      'Chính tả chuẩn: "himself" (không phải hisself), "themselves" (không phải theirselves), "yourselves" (cho số nhiều).'
    ],
    exercises: [
      {
        id: 'u7-t4-q1',
        type: 'mcq',
        question: 'My aunt prepared all ten traditional dishes for the family reunion by ______.',
        options: ['her', 'herself', 'himself', 'themselves'],
        correctIndex: 1,
        explanationVi: 'Chủ ngữ "My aunt" (nữ, số ít) + "by..." chỉ tự làm một mình -> "by herself".',
        optionExplanations: [
          'Sai: "by her" nghĩa là ở cạnh bà ấy, không có nghĩa tự làm.',
          'Đúng: "by herself" = tự mình làm.',
          'Sai: sai giới tính ("aunt" là nữ).',
          'Sai: sai số ("My aunt" là số ít).'
        ]
      },
      {
        id: 'u7-t4-q2',
        type: 'mcq',
        question: 'Welcome to the party, students! Please make ______ comfortable and grab some snacks.',
        options: ['yourself', 'yourselves', 'themselves', 'ourselves'],
        correctIndex: 1,
        explanationVi: 'Nói với nhiều học sinh ("students") -> dùng số nhiều "yourselves".',
        optionExplanations: [
          'Sai: "yourself" chỉ dùng khi nói với 1 người.',
          'Đúng: "yourselves" khớp với số nhiều "students".',
          'Sai: ngôi thứ 2 đang trò chuyện trực tiếp dùng "you/yourselves".',
          'Sai: sai ngôi.'
        ]
      },
      {
        id: 'u7-t4-q3',
        type: 'mcq',
        question: 'The groom looked in the mirror and adjusted his tie before the ceremony so ______ looked sharp.',
        options: ['himself', 'he', 'hisself', 'themselves'],
        correctIndex: 1,
        explanationVi: 'Ở đây vị trí sau "so" là CHỦ NGỮ cho động từ "looked", không phải tân ngữ -> dùng đại từ chủ ngữ "he"!',
        optionExplanations: [
          'Sai: đại từ phản thân "himself" không đứng làm chủ ngữ thay cho "he".',
          'Đúng: sau liên từ "so" cần chủ ngữ "he".',
          'Sai: "hisself" không tồn tại.',
          'Sai: sai ngôi và số.'
        ]
      },
      {
        id: 'u7-t4-q4',
        type: 'fill',
        question: 'Complete with a reflexive pronoun: "Be careful with those fireworks—don\'t burn ______ (one person)!"',
        correctAnswer: 'yourself',
        acceptableAnswers: ['yourself'],
        explanationVi: 'Gợi ý "(one person)" -> dùng số ít "yourself".',
        commonTrapVi: 'Không viết "yourselves" khi nói với 1 người.'
      },
      {
        id: 'u7-t4-q5',
        type: 'fill',
        question: 'Complete with a reflexive pronoun: "We really enjoyed ______ at the lantern parade."',
        correctAnswer: 'ourselves',
        acceptableAnswers: ['ourselves'],
        explanationVi: 'Chủ ngữ "We" -> đại từ phản thân "ourselves".',
        commonTrapVi: 'Viết đuôi "-selves", không viết "ourself".'
      },
      {
        id: 'u7-t4-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "The children (A) made all the paper lanterns (B) for the school festival (C) by (D) theirselves."',
        options: ['(A) made all the paper lanterns', '(B) for the school festival', '(C) by', '(D) theirselves'],
        correctIndex: 3,
        explanationVi: 'Không có từ "theirselves" -> sửa thành "themselves".',
        optionExplanations: [
          'Sai (phần này đúng): cụm động từ đúng.',
          'Sai (phần này đúng): cụm giới từ đúng.',
          'Sai (phần này đúng): giới từ "by" đúng.',
          'Đúng (đây là phần sai): lỗi chính tả kinh điển; phải dùng "themselves".'
        ]
      },
      {
        id: 'u7-t4-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "Nam (A) reminded (B) himself not to forget (C) his anniversary, and he bought flowers for (D) myself too."',
        options: ['(A) reminded', '(B) himself not to forget', '(C) his anniversary', '(D) myself too'],
        correctIndex: 3,
        explanationVi: 'Chủ ngữ là "he", khác người với "me" -> phải dùng "me", không dùng "myself".',
        optionExplanations: [
          'Sai (phần này đúng): "Nam reminded" đúng.',
          'Sai (phần này đúng): "himself" khớp với Nam -> đúng.',
          'Sai (phần này đúng): "his anniversary" đúng.',
          'Đúng (đây là phần sai): chủ ngữ "he" khác người với tôi -> sửa "myself" thành "me".'
        ]
      },
      {
        id: 'u7-t4-q8',
        type: 'transform',
        question: 'Rewrite using "by + reflexive pronoun": "She organized the memorial service alone, without help." -> She organized the memorial service ______.',
        correctAnswer: 'by herself',
        acceptableAnswers: ['by herself'],
        explanationVi: '"alone, without help" với chủ ngữ "She" -> "by herself".',
        commonTrapVi: 'Không viết "by her".'
      },
      {
        id: 'u7-t4-q9',
        type: 'transform',
        question: 'Rewrite using "enjoy": "We had a great time at the wedding." -> We ______ at the wedding.',
        correctAnswer: 'enjoyed ourselves',
        acceptableAnswers: ['enjoyed ourselves'],
        explanationVi: '"had a great time" -> "enjoyed ourselves".',
        commonTrapVi: 'Không viết "enjoyed" thiếu "ourselves".'
      },
      {
        id: 'u7-t4-q10',
        type: 'completion',
        question: 'Complete naturally: "Don\'t worry if you feel nervous before giving your wedding speech—just ______."',
        options: [
          'believe in yourself',
          'believe in youself',
          'believe in himself',
          'believe in themselves'
        ],
        correctIndex: 0,
        explanationVi: '"believe in yourself" đúng chính tả và khớp chủ ngữ ẩn "you" của câu mệnh lệnh.',
        optionExplanations: [
          'Đúng: "believe in yourself" chuẩn xác.',
          'Sai: thiếu chữ "r" trong "yourself".',
          'Sai: sai ngôi.',
          'Sai: sai ngôi.'
        ]
      }
    ]
  },
  {
    id: 'u7-t5',
    unitId: 7,
    order: 5,
    title: 'Reciprocal Pronouns: Each Other and One Another',
    viSubtitle: 'Đại từ tương hỗ: Each other và One another (Lẫn nhau)',
    explanation:
      'Reciprocal Pronouns ("each other" và "one another" — nghĩa là "lẫn nhau, cho nhau") dùng khi CÓ TỪ 2 NGƯỜI TRỞ LÊN thực hiện hành động QUA LẠI với nhau (A làm cho B và B làm lại cho A). Theo truyền thống: "each other" thường dùng cho 2 người/vật, còn "one another" dùng cho 3 người trở lên (tuy nhiên trong tiếng Anh Mỹ hiện đại, cả hai thường dùng thay thế được cho nhau). ĐIỂM CỰC QUAN TRỌNG: Phải phân biệt với Đại từ phản thân ("themselves"): "They gave themselves gifts" (tự mua cho chính mình) KHÁC HOÀN TOÀN với "They gave each other gifts" (người này tặng cho người kia)!',
    formulas: {
      affirmative: 'Plural Subject (They / We / The bride and groom) + V + each other / one another',
      negative: "Plural Subject + don't/didn't + V + each other / one another",
      question: 'Do / Did + Plural Subject + V + each other / one another?'
    },
    examples: [
      {
        en: 'At Tet, friends and relatives wish each other good health and success.',
        vi: 'Vào dịp Tết, bạn bè và họ hàng chúc nhau sức khỏe và thành công.',
        note: 'Hành động chúc qua lại giữa mọi người -> dùng "each other" (hoặc "one another").'
      },
      {
        en: 'The bride and groom smiled at each other while exchanging wedding vows.',
        vi: 'Cô dâu và chú rể mỉm cười nhìn nhau khi trao lời thề hôn lễ.',
        note: 'Có 2 người ("bride and groom") -> "each other" rất tự nhiên.'
      },
      {
        en: 'Community members support one another during traditional harvest festivals.',
        vi: 'Các thành viên trong cộng đồng hỗ trợ lẫn nhau trong các lễ hội mùa màng truyền thống.',
        note: 'Nhóm đông người ("Community members") -> "one another" rất trang trọng, chuẩn mực.'
      },
      {
        en: 'They always exchange greeting cards with each other in December.',
        vi: 'Họ luôn trao thiệp chúc mừng cho nhau vào tháng Mười Hai.',
        note: 'Dạng sở hữu của đại từ tương hỗ có dấu nháy ở ĐẦU: "each other\'s" / "one another\'s" (vd: "visited each other\'s homes").'
      },
      {
        en: "Before the ceremony, the two families didn't know each other very well.",
        vi: 'Trước buổi lễ, hai gia đình chưa biết nhau rõ lắm.',
        note: 'Thể phủ định: "didn\'t know each other".'
      }
    ],
    commonMistakes: [
      {
        wrong: 'The newlyweds promised to love themselves forever. (khi ý là yêu nhau)',
        correct: 'The newlyweds promised to love each other forever.',
        explanationVi: '"love themselves" nghĩa là mỗi người tự yêu chính bản thân mình; muốn nói "yêu nhau" phải dùng "each other / one another".'
      },
      {
        wrong: 'Neighbors visited each others\' houses during the holiday.',
        correct: "Neighbors visited each other's houses during the holiday.",
        explanationVi: 'Dạng sở hữu cách của "each other" luôn là "each other\'s" (nháy trước "s"), KHÔNG có "each others\'".'
      },
      {
        wrong: 'We exchanged gifts between each other.',
        correct: 'We gave gifts to each other. (hoặc: We exchanged gifts.)',
        explanationVi: 'Động từ "exchange" tự nó đã mang nghĩa trao đổi qua lại nên không cần ghép "between each other"; dùng "give... to each other" hoặc chỉ "exchange gifts".'
      }
    ],
    comparison: {
      title: 'Phân biệt Themselves (Phản thân) vs. Each other (Tương hỗ)',
      headers: ['Câu tiếng Anh', 'Ý nghĩa thực tế', 'Minh họa'],
      rows: [
        ['Minh and Lan looked at themselves in the mirror.', 'Tự nhìn mình trong gương', 'Minh -> nhìn Minh; Lan -> nhìn Lan'],
        ['Minh and Lan looked at each other and smiled.', 'Nhìn nhau và mỉm cười', 'Minh -> nhìn Lan; Lan -> nhìn Minh']
      ]
    },
    summary: [
      'Hành động QUA LẠI giữa 2 người hoặc nhiều người -> dùng "each other / one another".',
      'Không nhầm với "themselves" (tự làm cho chính mình).',
      'Sở hữu cách chuẩn: "each other\'s" và "one another\'s" (không thêm -s số nhiều trước dấu nháy).'
    ],
    exercises: [
      {
        id: 'u7-t5-q1',
        type: 'mcq',
        question: 'During the Lunar New Year, neighbors visit ______ homes to exchange warm greetings.',
        options: ['themselves', "each other's", "each others'", 'themselves\''],
        correctIndex: 1,
        explanationVi: 'Nhà của nhau (qua lại giữa các hàng xóm) -> sở hữu cách "each other\'s".',
        optionExplanations: [
          'Sai: "themselves" không có dạng sở hữu đi trước "homes" và sai nghĩa.',
          'Đúng: "each other\'s" (dấu nháy trước s) chuẩn ngữ pháp.',
          'Sai: không thêm "s" rồi mới đánh dấu nháy.',
          'Sai: không tồn tại dạng sở hữu "themselves\'".'
        ]
      },
      {
        id: 'u7-t5-q2',
        type: 'mcq',
        question: 'At the wedding reception, the bride and groom fed ______ a piece of wedding cake.',
        options: ['themselves', 'each other', 'yourself', 'by themselves'],
        correctIndex: 1,
        explanationVi: 'Nghi thức cô dâu và chú rể đút bánh cho nhau -> "each other".',
        optionExplanations: [
          'Sai: "fed themselves" nghĩa là mỗi người tự ăn phần mình.',
          'Đúng: hành động tương hỗ 2 chiều dùng "each other".',
          'Sai: sai ngôi.',
          'Sai: nghĩa là tự ăn một mình.'
        ]
      },
      {
        id: 'u7-t5-q3',
        type: 'mcq',
        question: 'Which sentence clearly means that Tuan helped Nam AND Nam helped Tuan?',
        options: [
          'Tuan and Nam helped themselves.',
          'Tuan and Nam helped each other.',
          'Tuan and Nam helped by themselves.',
          'Tuan and Nam helped himself.'
        ],
        correctIndex: 1,
        explanationVi: '"helped each other" diễn tả sự giúp đỡ qua lại giữa hai người.',
        optionExplanations: [
          'Sai: nghĩa là mỗi người tự xoay xở cho riêng mình.',
          'Đúng: "each other" = lẫn nhau.',
          'Sai: sai cấu trúc và nghĩa.',
          'Sai: sai số ("Tuan and Nam" là 2 người).'
        ]
      },
      {
        id: 'u7-t5-q4',
        type: 'fill',
        question: 'Choose "themselves" or "each other": "All members of the large community respect ______ deeply."',
        correctAnswer: 'each other',
        acceptableAnswers: ['each other', 'one another'],
        explanationVi: 'Tôn trọng lẫn nhau giữa các thành viên -> "each other / one another".',
        commonTrapVi: 'Không viết "themselves" nếu muốn nói tôn trọng lẫn nhau.'
      },
      {
        id: 'u7-t5-q5',
        type: 'fill',
        question: 'Choose "themselves" or "each other": "The children dressed ______ in bright festival costumes without any help."',
        correctAnswer: 'themselves',
        acceptableAnswers: ['themselves'],
        explanationVi: 'Tự mặc trang phục cho chính mình -> đại từ phản thân "themselves".',
        commonTrapVi: 'Không viết "each other" vì tụi nhỏ tự mặc đồ cho bản thân.'
      },
      {
        id: 'u7-t5-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "During the picnic, (A) the old classmates (B) shared funny memories (C) and took photos of (D) each others\'."',
        options: ['(A) the old classmates', '(B) shared funny memories', '(C) and took photos of', "(D) each others'"],
        correctIndex: 3,
        explanationVi: 'Không cần sở hữu và càng không có dạng "each others\'" -> sửa thành "each other".',
        optionExplanations: [
          'Sai (phần này đúng): chủ ngữ đúng.',
          'Sai (phần này đúng): động từ + tân ngữ đúng.',
          'Sai (phần này đúng): "took photos of" đúng.',
          'Đúng (đây là phần sai): phải viết là "each other" (không có "s" hay dấu nháy ở đây).'
        ]
      },
      {
        id: 'u7-t5-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "At midnight on New Year\'s Eve, (A) everyone (B) hugged (C) themselves (D) and wished a happy new year."',
        options: ['(A) everyone', '(B) hugged', '(C) themselves', '(D) and wished a happy new year'],
        correctIndex: 2,
        explanationVi: 'Khoảnh khắc giao thừa mọi người ôm NHAU -> phải dùng "each other" hoặc "one another", không dùng "themselves" (tự ôm chính mình).',
        optionExplanations: [
          'Sai (phần này đúng): đại từ "everyone" đúng.',
          'Sai (phần này đúng): quá khứ "hugged" đúng.',
          'Đúng (đây là phần sai): nghĩa đúng là ôm lẫn nhau -> sửa thành "one another / each other".',
          'Sai (phần này đúng): cụm lời chúc đúng.'
        ]
      },
      {
        id: 'u7-t5-q8',
        type: 'transform',
        question: 'Rewrite using "each other": "Mai sent a holiday card to Linh, and Linh sent one to Mai." -> Mai and Linh sent holiday cards to ______.',
        correctAnswer: 'each other',
        acceptableAnswers: ['each other', 'one another'],
        explanationVi: 'Hành động gửi qua lại giữa Mai và Linh -> "to each other".',
        commonTrapVi: 'Không viết "to themselves".'
      },
      {
        id: 'u7-t5-q9',
        type: 'transform',
        question: 'Rewrite using possessive "one another\'s": "The two families respect the traditions of the other family." -> The two families respect ______ traditions.',
        correctAnswer: "each other's",
        acceptableAnswers: ["each other's", "one another's"],
        explanationVi: 'Sở hữu cách tương hỗ -> "each other\'s" / "one another\'s".',
        commonTrapVi: 'Đặt dấu nháy TRƯỚC chữ "s".'
      },
      {
        id: 'u7-t5-q10',
        type: 'completion',
        question: 'Complete naturally: "Even though they live in different cities, the cousins ______."',
        options: [
          'call one another every holiday',
          'call themself every holiday',
          'call each others every holiday',
          'talk themselves on the phone every holiday'
        ],
        correctIndex: 0,
        explanationVi: '"call one another every holiday" đúng ngữ pháp và diễn tả việc gọi hỏi thăm lẫn nhau.',
        optionExplanations: [
          'Đúng: chuẩn đại từ tương hỗ "one another".',
          'Sai: không có từ "themself" và sai nghĩa tự gọi mình.',
          'Sai: "each other" không bao giờ thêm "-s" số nhiều.',
          'Sai: thiếu "to" và sai nghĩa tự nói một mình.'
        ]
      }
    ]
  },
  {
    id: 'u7-t6',
    unitId: 7,
    order: 6,
    title: 'Whom in Formal English',
    viSubtitle: 'Cách dùng Whom trong tiếng Anh trang trọng',
    explanation:
      'Trong Grammar Expander Unit 7, "whom" là dạng TÂN NGỮ của "who", thường xuất hiện trong văn viết trang trọng (formal English) hoặc bài thi ngữ pháp. Ta dùng "whom" khi nó thay thế cho danh từ chỉ NGƯỜI làm TÂN NGỮ (tức đứng trước một Chủ ngữ + Động từ khác, hoặc đứng ngay sau GIỚI TỪ như "to whom, for whom, with whom, about whom"). Lưu ý quan trọng: TUYỆT ĐỐI KHÔNG dùng "whom" để làm CHỦ NGỮ (đứng ngay trước động từ chia thì), và nếu đặt giới từ trước đại từ quan hệ ("to ___"), thì CHỈ ĐƯỢC dùng "whom", KHÔNG được dùng "who" hay "that"!',
    formulas: {
      affirmative: 'Formal Object: Person + whom + S + V  |  Preposition + whom: Person + to/with/for/from + whom + S + V',
      negative: 'The guest whom we didn\'t recognize...  |  The person with whom he spoke...',
      question: 'Formal: Whom did you invite? / To whom did you send the invitation?'
    },
    examples: [
      {
        en: 'The elder whom we honored at the commemoration was ninety years old.',
        vi: 'Bậc cao niên mà chúng tôi tôn vinh tại lễ tưởng niệm đã 90 tuổi.',
        note: '"whom" thay cho "the elder" làm tân ngữ của động từ "honored" (sau nó là chủ ngữ "we").'
      },
      {
        en: 'The relatives with whom we celebrated Tet brought homemade banh chung.',
        vi: 'Những người họ hàng mà chúng tôi đón Tết cùng đã mang theo bánh chưng nhà làm.',
        note: 'Sau giới từ "with" chỉ người -> BẮT BUỘC dùng "whom" ("with whom"), không dùng "with who".'
      },
      {
        en: 'To whom should we address the formal wedding invitation?',
        vi: 'Chúng ta nên đề tên ai trên thiệp mời đám cưới trang trọng này?',
        note: 'Đặt giới từ "To" trước -> dùng "To whom".'
      },
      {
        en: 'The mentor whom she admires most attended her engagement party.',
        vi: 'Người cố vấn mà cô ấy ngưỡng mộ nhất đã đến dự lễ đính hôn của cô.',
        note: 'Trong giao tiếp thân mật có thể dùng "who/that" hoặc bỏ đi, nhưng trong văn trang trọng dùng "whom".'
      },
      {
        en: 'Do you know the guest for whom these vegetarian dishes were prepared?',
        vi: 'Bạn có biết vị khách mà những món chay này được chuẩn bị cho không?',
        note: 'Sau giới từ "for" chỉ người -> dùng "whom".'
      }
    ],
    commonMistakes: [
      {
        wrong: 'The bride whom walked down the aisle looked very happy.',
        correct: 'The bride who (hoặc that) walked down the aisle looked very happy.',
        explanationVi: 'Ở đây đại từ quan hệ đứng ngay trước động từ "walked" (làm CHỦ NGỮ) -> PHẢI dùng "who/that", tuyệt đối KHÔNG dùng "whom".'
      },
      {
        wrong: 'The cousin with who I traveled to Hue loves traditional music.',
        correct: 'The cousin with whom I traveled to Hue loves traditional music. (hoặc thân mật: The cousin who I traveled with...)',
        explanationVi: 'Khi giới từ ("with, to, for, about") đứng NGAY TRƯỚC đại từ quan hệ chỉ người, bắt buộc dùng "whom", không dùng "who" hay "that".'
      },
      {
        wrong: 'The host whom we stayed at his house was hospitable.',
        correct: 'The host at whose house we stayed was hospitable. (hoặc: The host whose house we stayed at...)',
        explanationVi: 'Chỉ sự sở hữu ("his house") phải dùng "whose", không dùng "whom ... his".'
      }
    ],
    comparison: {
      title: 'Phân biệt nhanh Who, Whom và Whose',
      headers: ['Đại từ', 'Vai trò', 'Dấu hiệu nhận biết ngay sau nó', 'Ví dụ'],
      rows: [
        ['who', 'Chủ ngữ (hoặc tân ngữ thân mật)', 'Đứng trước ĐỘNG TỪ (V)', 'The guest who arrived early...'],
        ['whom', 'Tân ngữ (trang trọng) / Sau giới từ', 'Đứng trước S + V, hoặc sau to/with/for/from', 'The guest with whom I spoke...'],
        ['whose', 'Sở hữu (= his/her/their)', 'Đứng ngay trước DANH TỪ', 'The guest whose gift we opened...']
      ]
    },
    summary: [
      'CHỈ dùng "whom" khi nó làm TÂN NGỮ (đứng trước S + V) hoặc đứng ngay SAU GIỚI TỪ chỉ người.',
      'KHÔNG BAO GIỜ dùng "whom" làm chủ ngữ (trước động từ chia thì).',
      'Sau giới từ + người ("to / with / for / from / about ___") -> LUÔN chọn "whom".'
    ],
    exercises: [
      {
        id: 'u7-t6-q1',
        type: 'mcq',
        question: 'The elderly veteran ______ the town honored at the memorial service gave a moving speech.',
        options: ['whom', 'which', 'whose', 'what'],
        correctIndex: 0,
        explanationVi: '"veteran" là người làm tân ngữ của động từ "honored" (sau chỗ trống là chủ ngữ "the town") -> dùng "whom".',
        optionExplanations: [
          'Đúng: "whom" làm tân ngữ chỉ người trong câu trang trọng.',
          'Sai: "which" không dùng cho người.',
          'Sai: "whose" chỉ sở hữu đứng trước danh từ, ở đây là mệnh đề "the town honored".',
          'Sai: không dùng "what" sau danh từ.'
        ]
      },
      {
        id: 'u7-t6-q2',
        type: 'mcq',
        question: 'The neighbor to ______ we sent the wedding invitation has already RSVP\'d.',
        options: ['who', 'whom', 'that', 'whose'],
        correctIndex: 1,
        explanationVi: 'Ngay sau giới từ "to" chỉ người -> BẮT BUỘC dùng "whom".',
        optionExplanations: [
          'Sai: không dùng "who" ngay sau giới từ "to".',
          'Đúng: "to whom" chuẩn ngữ pháp trang trọng.',
          'Sai: không dùng "that" ngay sau giới từ.',
          'Sai: thiếu danh từ đi kèm sau "whose".'
        ]
      },
      {
        id: 'u7-t6-q3',
        type: 'mcq',
        question: 'In which sentence is "whom" used INCORRECTLY?',
        options: [
          'The colleague with whom I attended the parade is from Da Nang.',
          'The musician whom we invited to the reception arrived early.',
          'The dancer whom performed the traditional fan dance was brilliant.',
          'For whom did you buy those commemorative flowers?'
        ],
        correctIndex: 2,
        explanationVi: 'Trong câu C, "performed" là động từ ngay sau -> vị trí này cần CHỦ NGỮ "who", không được dùng "whom".',
        optionExplanations: [
          'Sai (câu này đúng): "with whom" sau giới từ chuẩn.',
          'Sai (câu này đúng): "whom we invited" làm tân ngữ chuẩn.',
          'Đúng (câu này SAI): dùng sai "whom" làm chủ ngữ cho "performed".',
          'Sai (câu này đúng): "For whom" sau giới từ chuẩn.'
        ]
      },
      {
        id: 'u7-t6-q4',
        type: 'fill',
        question: 'Choose "who" or "whom": "The historian with ______ I discussed ancient festivals wrote three books."',
        correctAnswer: 'whom',
        acceptableAnswers: ['whom'],
        explanationVi: 'Đứng ngay sau giới từ "with" -> bắt buộc điền "whom".',
        commonTrapVi: 'Không điền "who" sau giới từ "with".'
      },
      {
        id: 'u7-t6-q5',
        type: 'fill',
        question: 'Choose "who" or "whom": "The volunteer ______ organized the picnic did a wonderful job."',
        correctAnswer: 'who',
        acceptableAnswers: ['who', 'that'],
        explanationVi: 'Đứng ngay trước động từ "organized" (làm chủ ngữ) -> dùng "who".',
        commonTrapVi: 'Không điền "whom" ở vị trí chủ ngữ.'
      },
      {
        id: 'u7-t6-q6',
        type: 'error',
        question: 'Choose the INCORRECT part: "The bride\'s uncle, (A) whom (B) traveled all the way from Can Tho, (C) gave a toast (D) at the wedding."',
        options: ['(A) whom', '(B) traveled all the way from Can Tho', '(C) gave a toast', '(D) at the wedding'],
        correctIndex: 0,
        explanationVi: 'Làm chủ ngữ cho động từ "traveled" phải dùng "who", không dùng "whom".',
        optionExplanations: [
          'Đúng (đây là phần sai): không dùng "whom" làm chủ ngữ trước "traveled"; sửa thành "who".',
          'Sai (phần này đúng): cụm động từ đúng.',
          'Sai (phần này đúng): "gave a toast" đúng.',
          'Sai (phần này đúng): cụm nơi chốn đúng.'
        ]
      },
      {
        id: 'u7-t6-q7',
        type: 'error',
        question: 'Choose the INCORRECT part: "That is the elder (A) about who (B) everyone speaks so respectfully (C) during our annual (D) village commemoration."',
        options: ['(A) about who', '(B) everyone speaks so respectfully', '(C) during our annual', '(D) village commemoration'],
        correctIndex: 0,
        explanationVi: 'Sau giới từ "about" chỉ người phải dùng "whom" -> sửa thành "about whom".',
        optionExplanations: [
          'Đúng (đây là phần sai): không dùng "who" sau giới từ "about"; dùng "about whom".',
          'Sai (phần này đúng): S + V + adv chuẩn.',
          'Sai (phần này đúng): cụm giới từ đúng.',
          'Sai (phần này đúng): cụm danh từ đúng.'
        ]
      },
      {
        id: 'u7-t6-q8',
        type: 'transform',
        question: 'Make formal by moving the preposition before "whom": "The friend who I celebrated New Year with is my roommate." -> The friend ______ I celebrated New Year is my roommate.',
        correctAnswer: 'with whom',
        acceptableAnswers: ['with whom'],
        explanationVi: 'Đưa "with" lên trước và đổi "who" -> "whom" = "with whom".',
        commonTrapVi: 'Không viết "with who".'
      },
      {
        id: 'u7-t6-q9',
        type: 'transform',
        question: 'Make formal using "To whom": "Who did you give the red envelope to?" -> ______ did you give the red envelope?',
        correctAnswer: 'To whom',
        acceptableAnswers: ['To whom'],
        explanationVi: 'Đưa giới từ "To" lên đầu câu hỏi trang trọng -> "To whom".',
        commonTrapVi: 'Không viết "To who".'
      },
      {
        id: 'u7-t6-q10',
        type: 'completion',
        question: 'Complete in formal English: "The newlyweds thanked every guest ______."',
        options: [
          'from whom they had received a wedding card',
          'from who they had received a wedding card',
          'from that they had received a wedding card',
          'whom had sent them a wedding card'
        ],
        correctIndex: 0,
        explanationVi: '"from whom they had received..." đặt giới từ "from" trước "whom" chuẩn xác.',
        optionExplanations: [
          'Đúng: "from whom + S + V" chuẩn trang trọng.',
          'Sai: không dùng "who" sau "from".',
          'Sai: không dùng "that" sau giới từ.',
          'Sai: dùng sai "whom" làm chủ ngữ của "had sent".'
        ]
      }
    ]
  }
];
