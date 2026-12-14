export const GRAMMAR_QUESTIONS = [
  // Unit 1 (5 questions)
  {
    id: 'g1-1',
    unit: 1,
    type: 'mcq',
    question: 'Nobody arrived late to the cultural orientation workshop, ______?',
    options: ["didn't they", 'did they', "wasn't it", 'did he'],
    correctIndex: 1,
    explanation: 'Chủ ngữ "Nobody" mang nghĩa phủ định và khi làm câu hỏi đuôi dùng đại từ "they" -> "did they?".'
  },
  {
    id: 'g1-2',
    unit: 1,
    type: 'mcq',
    question: "That guest didn't touch the pork dish at all. He ______ follow a vegetarian or religious diet.",
    options: ['must', 'must not', 'could not', 'should'],
    correctIndex: 0,
    explanation: 'Dùng "must + V" để đưa ra suy luận logic gần như chắc chắn ở hiện tại dựa trên dấu hiệu rõ ràng.'
  },
  {
    id: 'g1-3',
    unit: 1,
    type: 'error',
    question: 'Identify the INCORRECT part: "I am expected to bring a small gift to the host\'s house, don\'t I?"',
    options: ['expected to bring', 'a small gift', "host's house", "don't I"],
    correctIndex: 3,
    explanation: 'Câu hỏi đuôi phải dùng động từ to be: sau "I am expected" dùng "aren’t I?", không dùng "don’t I?".'
  },
  {
    id: 'g1-4',
    unit: 1,
    type: 'mcq',
    question: "Let's learn a few polite greetings before our trip to Seoul, ______?",
    options: ['will we', 'shall we', "don't we", 'are we'],
    correctIndex: 1,
    explanation: 'Câu rủ bắt đầu bằng "Let’s..." luôn có câu hỏi đuôi là "shall we?".'
  },
  {
    id: 'g1-5',
    unit: 1,
    type: 'mcq',
    question: 'She looks completely confused by the menu. She ______ speak the local language.',
    options: ["mustn't", "can't", 'might', 'should'],
    correctIndex: 1,
    explanation: 'Suy luận phủ định chắc chắn ở hiện tại dùng "can’t + V" (không dùng "mustn’t").'
  },

  // Unit 2 (5 questions)
  {
    id: 'g2-1',
    unit: 2,
    type: 'mcq',
    question: 'My laptop screen cracked yesterday, so I need to ______ as soon as possible.',
    options: ['get it repaired', 'get it repair', 'have repaired it', 'get someone repaired it'],
    correctIndex: 0,
    explanation: 'Cấu trúc bị động nhờ vả (Passive Causative): "have / get + something + V3/ed".'
  },
  {
    id: 'g2-2',
    unit: 2,
    type: 'mcq',
    question: 'Because the visa application was urgent, she got a professional translator ______ the documents.',
    options: ['translate', 'to translate', 'translated', 'translating'],
    correctIndex: 1,
    explanation: 'Active Causative với "get": "get + someone + to V" (khác với "have + someone + V nguyên mẫu").'
  },
  {
    id: 'g2-3',
    unit: 2,
    type: 'error',
    question: 'Identify the INCORRECT part: "We had the catering company to deliver lunch for twenty guests."',
    options: ['had', 'catering company', 'to deliver', 'for twenty guests'],
    correctIndex: 2,
    explanation: 'Với động từ "have + someone/organization", động từ theo sau ở dạng nguyên mẫu không "to" ("deliver").'
  },
  {
    id: 'g2-4',
    unit: 2,
    type: 'mcq',
    question: 'The manager made all new delivery drivers ______ a safety checklist every morning.',
    options: ['to sign', 'sign', 'signing', 'signed'],
    correctIndex: 1,
    explanation: 'Grammar Expander (Unit 2): "make + someone + V(bare)" (bắt buộc ai làm gì, không có "to").'
  },
  {
    id: 'g2-5',
    unit: 2,
    type: 'mcq',
    question: 'Our reliable neighbor always lets us ______ his driveway when guests visit.',
    options: ['to use', 'using', 'use', 'used'],
    correctIndex: 2,
    explanation: 'Grammar Expander (Unit 2): "let + someone + V(bare)" (cho phép ai làm gì, không có "to").'
  },

  // Unit 3 (5 questions)
  {
    id: 'g3-1',
    unit: 3,
    type: 'mcq',
    question: 'Excuse me, could you tell me ______ the audiobook collection?',
    options: ['where can I find', 'where I can find', 'where did I find', 'can I find where'],
    correctIndex: 1,
    explanation: 'Câu hỏi lồng (Embedded Question) dùng trật tự câu trần thuật: "wh-word + S + V" (where I can find).'
  },
  {
    id: 'g3-2',
    unit: 3,
    type: 'mcq',
    question: "I'm not sure ______ this thriller will appeal to readers who dislike violence.",
    options: ['what', 'whether', 'that', 'which'],
    correctIndex: 1,
    explanation: 'Sau "not sure" cho câu hỏi Yes/No lồng ghép, dùng "if" hoặc "whether".'
  },
  {
    id: 'g3-3',
    unit: 3,
    type: 'error',
    question: 'Identify the INCORRECT part: "Do you happen to know how long has this biography been on the bestseller list?"',
    options: ['happen to know', 'how long', 'has this biography been', 'bestseller list'],
    correctIndex: 2,
    explanation: 'Trong mệnh đề danh từ (embedded question), không đảo trợ động từ lên trước chủ ngữ -> sửa thành "this biography has been".'
  },
  {
    id: 'g3-4',
    unit: 3,
    type: 'mcq',
    question: 'Many university students believe ______ digital textbooks make note-taking more convenient.',
    options: ['that', 'what', 'which', 'whether'],
    correctIndex: 0,
    explanation: 'Mệnh đề danh từ làm tân ngữ cho động từ tường thuật/nhận thức ("believe") dùng liên từ "that".'
  },
  {
    id: 'g3-5',
    unit: 3,
    type: 'mcq',
    question: 'Do you know who ______ this informative science fiction novel?',
    options: ['did write', 'wrote', 'was write', 'does write'],
    correctIndex: 1,
    explanation: 'Khi "who" đóng vai trò chủ ngữ của mệnh đề danh từ, giữ nguyên "who + V (chia thì)", không dùng trợ động từ "did".'
  },

  // Unit 4 (5 questions)
  {
    id: 'g4-1',
    unit: 4,
    type: 'mcq',
    question: 'By the time the ambulance reached the stadium, the paramedics ______ first aid to the runner.',
    options: ['already gave', 'had already given', 'have already given', 'were already giving'],
    correctIndex: 1,
    explanation: 'Hành động xảy ra hoàn tất trước một mốc quá khứ khác ("By the time + V2") dùng Quá khứ hoàn thành: "had + V3/ed".'
  },
  {
    id: 'g4-2',
    unit: 4,
    type: 'mcq',
    question: 'My eyes are exhausted after reading in the dark. I really wish I ______ my desk lamp on.',
    options: ['turned', 'have turned', 'had turned', 'would turn'],
    correctIndex: 2,
    explanation: 'Diễn tả sự hối tiếc về một việc đã làm/không làm trong quá khứ: "wish + S + had (not) + V3/ed".'
  },
  {
    id: 'g4-3',
    unit: 4,
    type: 'mcq',
    question: 'You ______ ignored that persistent toothache; now you need a root canal.',
    options: ["shouldn't have", "mustn't have", "couldn't have", "wouldn't have"],
    correctIndex: 0,
    explanation: '"Shouldn’t have + V3/ed" dùng để phê bình/tiếc nuối một hành động sai lầm trong quá khứ.'
  },
  {
    id: 'g4-4',
    unit: 4,
    type: 'mcq',
    question: 'I have a terrible sore throat today. I wish I ______ stay home and rest instead of attending the seminar.',
    options: ['can', 'could', 'had', 'will'],
    correctIndex: 1,
    explanation: 'Ước muốn trái với thực tế ở hiện tại dùng "wish + S + V2/could + V".'
  },
  {
    id: 'g4-5',
    unit: 4,
    type: 'error',
    question: 'Identify the INCORRECT part: "By the time she returned to work, she has finished the full course of antibiotics."',
    options: ['By the time she returned to work, she', 'has finished', 'the full course', 'of antibiotics'],
    correctIndex: 1,
    explanation: 'Cụm "By the time she returned to work" đặt câu trong một mốc quá khứ; hành động hoàn tất trước mốc đó dùng quá khứ hoàn thành: "had finished".'
  },

  // Unit 5 (5 questions)
  {
    id: 'g5-1',
    unit: 5,
    type: 'mcq',
    question: 'During the flood alert, police officers warned drivers ______ through flooded underpasses.',
    options: ["don't drive", 'not driving', 'not to drive', 'to not drove'],
    correctIndex: 2,
    explanation: 'Câu mệnh lệnh gián tiếp phủ định: "warn / tell / advise + O + not to + V".'
  },
  {
    id: 'g5-2',
    unit: 5,
    type: 'mcq',
    question: 'The weather bureau announced that the typhoon ______ the northern coast the following morning.',
    options: ['will hit', 'would hit', 'hits', 'has hit'],
    correctIndex: 1,
    explanation: 'Khi tường thuật với động từ chính ở quá khứ ("announced"), "will" lùi thành "would" và "tomorrow" đổi thành "the following morning".'
  },
  {
    id: 'g5-3',
    unit: 5,
    type: 'error',
    question: 'Identify the INCORRECT part: "The safety instructor asked us did we pack enough bottled water in our kits."',
    options: ['asked us', 'did we pack', 'enough bottled water', 'in our kits'],
    correctIndex: 1,
    explanation: 'Câu hỏi Yes/No gián tiếp phải dùng "if/whether + S + V (lùi thì)", không đảo "did" -> sửa thành "if/whether we had packed".'
  },
  {
    id: 'g5-4',
    unit: 5,
    type: 'mcq',
    question: 'The rescue coordinator ______ residents that emergency shelters were already open.',
    options: ['said', 'told', 'spoke', 'asked'],
    correctIndex: 1,
    explanation: 'Sau động từ tường thuật có tân ngữ trực tiếp ("residents") -> dùng "told", không dùng "said".'
  },
  {
    id: 'g5-5',
    unit: 5,
    type: 'mcq',
    question: 'The firefighter told everyone ______ calm and move toward the nearest exit.',
    options: ['stay', 'staying', 'to stay', 'stayed'],
    correctIndex: 2,
    explanation: 'Tường thuật mệnh lệnh khẳng định: "tell + O + to V".'
  },

  // Unit 6 (5 questions)
  {
    id: 'g6-1',
    unit: 6,
    type: 'mcq',
    question: 'I ______ accept the part-time job offer, but the working hours clashed with my final exams.',
    options: ['am going to', 'was going to', 'will', 'have been going to'],
    correctIndex: 1,
    explanation: 'Diễn tả dự định trong quá khứ nhưng cuối cùng không thực hiện được: "was/were going to + V".'
  },
  {
    id: 'g6-2',
    unit: 6,
    type: 'mcq',
    question: 'Lan got promoted within six months. She ______ made a strong impression on the management team.',
    options: ['must have', 'should have', 'could have', 'would have'],
    correctIndex: 0,
    explanation: 'Suy luận chắc chắn về một sự việc đã xảy ra trong quá khứ: "must have + V3/ed".'
  },
  {
    id: 'g6-3',
    unit: 6,
    type: 'mcq',
    question: 'He ______ won the scholarship if he had submitted his essay before Friday, but he forgot.',
    options: ['must have', 'could have', 'can have', 'shall have'],
    correctIndex: 1,
    explanation: '"Could have + V3/ed" diễn tả khả năng đã có thể đạt được trong quá khứ nhưng thực tế không xảy ra.'
  },
  {
    id: 'g6-4',
    unit: 6,
    type: 'mcq',
    question: 'She promised she ______ mull the job offer over and call the recruiter on Monday.',
    options: ['will', 'would', 'is going to', 'can'],
    correctIndex: 1,
    explanation: 'Tương lai nhìn từ quá khứ sau động từ quá khứ ("promised"): dùng "would + V".'
  },
  {
    id: 'g6-5',
    unit: 6,
    type: 'error',
    question: 'Identify the INCORRECT part: "I think I wasn\'t cut out for law school, so I am going to switching to social work."',
    options: ["wasn't cut out for", 'law school', 'to switching', 'social work'],
    correctIndex: 2,
    explanation: 'Cấu trúc "be going to + V(bare)" -> sửa "to switching" thành "to switch".'
  },

  // Unit 7 (5 questions)
  {
    id: 'g7-1',
    unit: 7,
    type: 'mcq',
    question: 'The lantern festival is an annual celebration ______ attracts thousands of tourists to the old town.',
    options: ['who', 'whom', 'that', 'whose'],
    correctIndex: 2,
    explanation: 'Thay thế cho danh từ chỉ vật/sự kiện ("celebration") làm chủ ngữ mệnh đề quan hệ -> dùng "that" hoặc "which".'
  },
  {
    id: 'g7-2',
    unit: 7,
    type: 'mcq',
    question: 'At traditional weddings, guests often exchange warm wishes with ______.',
    options: ['themselves', 'each other', 'ourselves', 'themself'],
    correctIndex: 1,
    explanation: 'Hành động qua lại giữa nhiều người (trao lời chúc cho nhau) dùng đại từ tương hỗ "each other / one another".'
  },
  {
    id: 'g7-3',
    unit: 7,
    type: 'error',
    question: 'Identify the INCORRECT part: "The artisan which carved these wooden masks has worked in this village for forty years."',
    options: ['The artisan', 'which', 'has worked', 'for forty years'],
    correctIndex: 1,
    explanation: '"Artisan" (nghệ nhân) là danh từ chỉ người -> phải dùng "who" hoặc "that", không dùng "which".'
  },
  {
    id: 'g7-4',
    unit: 7,
    type: 'mcq',
    question: 'The newlyweds planned the entire wedding reception by ______ without hiring a coordinator.',
    options: ['each other', 'themselves', 'them', 'one another'],
    correctIndex: 1,
    explanation: '"By + đại từ phản thân (themselves)" nghĩa là tự mình làm, không nhờ ai khác.'
  },
  {
    id: 'g7-5',
    unit: 7,
    type: 'mcq',
    question: 'That is the elderly neighbor ______ family always shares homemade mooncakes with us.',
    options: ['who', 'whom', 'whose', 'that'],
    correctIndex: 2,
    explanation: 'Chỉ sự sở hữu ("gia đình của bác hàng xóm đó") đứng trước danh từ "family" -> dùng "whose".'
  },

  // Unit 8 (5 questions)
  {
    id: 'g8-1',
    unit: 8,
    type: 'mcq',
    question: 'If electric scooters ______ more durable batteries, commuters would use them more often.',
    options: ['have', 'had', 'had had', 'would have'],
    correctIndex: 1,
    explanation: 'Câu điều kiện không có thật ở hiện tại (Loại 2): "If + S + V2/ed, S + would + V".'
  },
  {
    id: 'g8-2',
    unit: 8,
    type: 'mcq',
    question: 'If engineers ______ the software bug earlier, the product launch wouldn’t have been delayed.',
    options: ['detected', 'would detect', 'had detected', 'have detected'],
    correctIndex: 2,
    explanation: 'Câu điều kiện không có thật trong quá khứ (Loại 3): "If + S + had + V3/ed, S + wouldn’t have + V3/ed".'
  },
  {
    id: 'g8-3',
    unit: 8,
    type: 'error',
    question: 'Identify the INCORRECT part: "If the internet hadn’t been invented, remote collaboration would not became so widespread today."',
    options: ['hadn’t been invented', 'remote collaboration', 'would not became', 'so widespread'],
    correctIndex: 2,
    explanation: 'Sau "would not" phải là động từ nguyên mẫu ("become") trong điều kiện hỗn hợp (3 -> 2) hoặc "have become" trong loại 3.'
  },
  {
    id: 'g8-4',
    unit: 8,
    type: 'mcq',
    question: 'If I ______ an archaeologist, I would search for prehistoric artifacts in ancient caves.',
    options: ['am', 'were', 'had been', 'would be'],
    correctIndex: 1,
    explanation: 'Câu điều kiện loại 2 giả định hiện tại: động từ "to be" chia là "were" cho tất cả các ngôi.'
  },
  {
    id: 'g8-5',
    unit: 8,
    type: 'mcq',
    question: 'Early humans wouldn’t have survived freezing winters if they ______ how to control fire.',
    options: ["didn't learn", "hadn't learned", "wouldn't learn", "haven't learned"],
    correctIndex: 1,
    explanation: 'Câu điều kiện loại 3 (giả định quá khứ): vế If dùng "hadn’t + V3/ed".'
  },

  // Unit 9 (6 questions — covering Verbs + O + Infinitive & Abstract Non-count Nouns)
  {
    id: 'g9-1',
    unit: 9,
    type: 'mcq',
    question: 'There is still ______ reliable information needed before voters decide on the new proposal.',
    options: ['many', 'a great deal of', 'several', 'few'],
    correctIndex: 1,
    explanation: '"Information" là danh từ trừu tượng không đếm được -> dùng "a great deal of / much", không dùng "many/several/few".'
  },
  {
    id: 'g9-2',
    unit: 9,
    type: 'mcq',
    question: 'Community leaders encouraged young citizens ______ in the local election.',
    options: ['participate', 'participating', 'to participate', 'participated'],
    correctIndex: 2,
    explanation: 'Unit 9 Grammar: Động từ theo sau bởi tân ngữ + động từ nguyên mẫu có "to": "encourage + O + to V".'
  },
  {
    id: 'g9-3',
    unit: 9,
    type: 'mcq',
    question: '______ working from home saves commuting time, it can make team communication slower.',
    options: ['Despite', 'Because', 'While', 'However'],
    correctIndex: 2,
    explanation: 'Dùng liên từ "While + mệnh đề (S + V)" để nêu sự tương phản giữa lợi ích và hạn chế.'
  },
  {
    id: 'g9-4',
    unit: 9,
    type: 'error',
    question: 'Identify the INCORRECT part: "Access to quality educations and honest informations can reduce poverty over time."',
    options: ['Access to', 'educations and honest informations', 'can reduce', 'over time'],
    correctIndex: 1,
    explanation: 'Unit 9 Abstract Non-count Nouns: "education" và "information" là danh từ không đếm được -> KHÔNG thêm "-s".'
  },
  {
    id: 'g9-5',
    unit: 9,
    type: 'mcq',
    question: 'The debate moderator reminded both candidates ______ interrupt each other during the broadcast.',
    options: ['to not', 'not to', 'not', "don't"],
    correctIndex: 1,
    explanation: 'Phủ định của cấu trúc Verb + Object + Infinitive: "remind + someone + not to + V".'
  },
  {
    id: 'g9-6',
    unit: 9,
    type: 'mcq',
    question: 'Patience and consistent effort ______ essential for achieving lasting peace in a diverse society.',
    options: ['is', 'are', 'was', 'has been'],
    correctIndex: 1,
    explanation: 'Hai danh từ trừu tượng nối với nhau bằng "and" tạo thành chủ ngữ số nhiều -> chia "are".'
  },

  // Unit 10 (5 questions — covering had better, warnings & geographical prepositions)
  {
    id: 'g10-1',
    unit: 10,
    type: 'mcq',
    question: 'Dark storm clouds are gathering fast; we ______ head back to the base camp immediately.',
    options: ['had better', 'would better', 'had better to', 'ought'],
    correctIndex: 0,
    explanation: 'Cảnh báo khẩn cấp dùng "had better + V(bare)" (không có "to").'
  },
  {
    id: 'g10-2',
    unit: 10,
    type: 'mcq',
    question: 'Ha Long Bay is located ______ the northeast of Vietnam and is famous for its limestone islands.',
    options: ['at', 'in', 'to', 'on'],
    correctIndex: 1,
    explanation: 'Nằm bên trong phạm vi lãnh thổ của một quốc gia/vùng dùng "in the northeast of..." ("to the northeast of" dùng khi nằm ở ngoài ranh giới).'
  },
  {
    id: 'g10-3',
    unit: 10,
    type: 'error',
    question: 'Identify the INCORRECT part: "You had better not to leave the marked trail when hiking through the dense jungle."',
    options: ['had better', 'not to leave', 'marked trail', 'dense jungle'],
    correctIndex: 1,
    explanation: 'Phủ định của "had better" là "had better not + V(bare)" -> bỏ "to" ("not leave").'
  },
  {
    id: 'g10-4',
    unit: 10,
    type: 'mcq',
    question: 'Park rangers warned campers to watch out ______ thorny plants and hidden snakes along the river.',
    options: ['of', 'for', 'at', 'with'],
    correctIndex: 1,
    explanation: 'Cụm động từ cảnh báo trong Unit 10: "watch out for" / "keep an eye out for" (coi chừng cái gì).'
  },
  {
    id: 'g10-5',
    unit: 10,
    type: 'mcq',
    question: 'Japan lies ______ the east of Korea across the sea.',
    options: ['in', 'to', 'inside', 'between'],
    correctIndex: 1,
    explanation: 'Khi một địa điểm nằm tách rời bên ngoài ranh giới của địa điểm kia, dùng "to the east of...".'
  }
];
