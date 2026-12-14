export const READING_PASSAGES = [
  {
    id: 'r1',
    unit: 1,
    unitLabel: 'Unit 1 & 7 • Culture & Traditions',
    title: 'Cultural Etiquette in the Global Workplace',
    level: 'B1 (supplemental)',
    topic: 'Travel & culture',
    sourceType: 'supplemental',
    vocabulary: [
      { word: 'etiquette', meaningVi: 'phép xã giao', pos: 'noun', ipa: '/ˈetɪkət/', example: 'Good etiquette helps visitors make a positive impression.', collocations: ['business etiquette', 'social etiquette'] },
      { word: 'prolonged', meaningVi: 'kéo dài', pos: 'adjective', ipa: '/prəˈlɔːŋd/', example: 'Prolonged eye contact can feel uncomfortable.', collocations: ['prolonged delay', 'prolonged eye contact'] },
      { word: 'punctuality', meaningVi: 'sự đúng giờ', pos: 'noun', ipa: '/ˌpʌŋktʃuˈæləti/', example: 'Punctuality is important at a formal appointment.', collocations: ['value punctuality', 'punctuality matters'] }
    ],
    recommendedMinutes: 7,
    paragraphs: [
      {
        id: 'p1',
        text: 'As companies collaborate across borders more frequently, cultural literacy has become just as valuable as technical expertise. An action that signals politeness in one society may accidentally seem offensive in another. For instance, maintaining direct eye contact during a meeting is often seen as a sign of confidence and honesty in North America. However, in several East Asian contexts, prolonged eye contact with a senior manager can be interpreted as disrespectful or overly confrontational.'
      },
      {
        id: 'p2',
        text: 'Gift-giving customs also require careful attention. In Japan, the presentation of a gift matters almost as much as the item itself, and gifts are typically received with both hands. Meanwhile, bringing flowers to a host in Europe is customary, yet certain colors or even numbers of flowers may carry sad associations in specific countries. Even punctuality carries different meanings: arriving five minutes late to a business appointment in Germany may damage trust, whereas a fifteen-minute delay in casual social gatherings in parts of Latin America is widely accepted.'
      },
      {
        id: 'p3',
        text: 'Fortunately, travelers do not need to memorize every rule in advance. Observing local colleagues, asking polite questions, and staying open-minded are usually enough to prevent serious misunderstandings. Most hosts appreciate genuine effort and forgive small mistakes when they see that a visitor respects their traditions.'
      }
    ],
    questions: [
      {
        id: 'r1-q1',
        type: 'Specific Information',
        question: 'According to paragraph 1, how is prolonged eye contact with a senior manager sometimes viewed in East Asian contexts?',
        options: [
          'As a clear sign of honesty',
          'As disrespectful or confrontational',
          'As a requirement for international meetings',
          'As a harmless technical habit'
        ],
        correctIndex: 1,
        evidenceParagraph: 'p1',
        evidenceQuote: 'prolonged eye contact with a senior manager can be interpreted as disrespectful or overly confrontational',
        explanation: 'Đoạn 1 nêu rõ việc nhìn thẳng quá lâu vào cấp trên ở một số bối cảnh Đông Á có thể bị hiểu là thiếu tôn trọng hoặc đối đầu.'
      },
      {
        id: 'r1-q2',
        type: 'True / False / Not Given',
        question: 'True / False / Not Given: In Germany, arriving five minutes late to a business meeting is considered completely acceptable.',
        options: ['True', 'False', 'Not Given'],
        correctIndex: 1,
        evidenceParagraph: 'p2',
        evidenceQuote: 'arriving five minutes late to a business appointment in Germany may damage trust',
        explanation: 'False vì đoạn 2 ghi rõ đến muộn 5 phút trong cuộc hẹn công việc ở Đức có thể làm tổn hại lòng tin.'
      },
      {
        id: 'r1-q3',
        type: 'True / False / Not Given',
        question: 'True / False / Not Given: Employees must take a written cultural exam before traveling for business in Europe.',
        options: ['True', 'False', 'Not Given'],
        correctIndex: 2,
        evidenceParagraph: 'p3',
        evidenceQuote: 'travelers do not need to memorize every rule in advance',
        explanation: 'Not Given: Bài đọc không hề nhắc đến kỳ thi viết nào trước khi đi công tác châu Âu.'
      },
      {
        id: 'r1-q4',
        type: 'Main Idea',
        question: 'What is the main purpose of paragraph 3?',
        options: [
          'To warn tourists against visiting foreign countries',
          'To reassure readers that curiosity and respect matter more than perfection',
          'To explain why gift-giving should be banned at work',
          'To compare European and Latin American food customs'
        ],
        correctIndex: 1,
        evidenceParagraph: 'p3',
        evidenceQuote: 'Most hosts appreciate genuine effort and forgive small mistakes when they see that a visitor respects their traditions.',
        explanation: 'Đoạn 3 nhấn mạnh người bản địa đánh giá cao sự chân thành và sẵn sàng bỏ qua lỗi nhỏ nếu bạn tôn trọng truyền thống của họ.'
      }
    ]
  },
  {
    id: 'r2',
    unit: 3,
    unitLabel: 'Unit 3 & 8 • Reading Habits & Innovations',
    title: 'Print Books vs. Digital Reading: How Our Habits Are Changing',
    level: 'B1 (supplemental)',
    topic: 'Education & technology',
    sourceType: 'supplemental',
    vocabulary: [
      { word: 'commuter', meaningVi: 'người đi làm/đi học hằng ngày', pos: 'noun', ipa: '/kəˈmjuːtər/', example: 'A commuter may read on a train.', collocations: ['daily commuter', 'commuter train'] },
      { word: 'spatial cue', meaningVi: 'dấu mốc không gian', pos: 'noun', ipa: '/ˈspeɪʃəl kjuː/', example: 'A page number can act as a spatial cue.', collocations: ['visual cue', 'spatial memory'] },
      { word: 'format', meaningVi: 'định dạng', pos: 'noun', ipa: '/ˈfɔːrmæt/', example: 'Readers can choose a format that suits them.', collocations: ['digital format', 'file format'] }
    ],
    recommendedMinutes: 7,
    paragraphs: [
      {
        id: 'p1',
        text: 'Over the past decade, e-readers and audiobooks have transformed how people consume literature. Commuters who once carried heavy hardcovers in their backpacks can now store an entire personal library inside a lightweight tablet. Digital formats also allow readers to adjust font sizes, look up unfamiliar vocabulary instantly, and listen to narrated chapters while exercising or doing household chores.'
      },
      {
        id: 'p2',
        text: 'Nevertheless, printed books have not disappeared as many experts had predicted. Surveys among university students reveal that a majority still prefer paperbacks when studying complex material. Researchers explain that physical pages provide spatial cues—remembering whether a key fact appeared near the top left or bottom right of a page helps readers recall information more accurately. In addition, paper books eliminate pop-up notifications and eye strain caused by glowing screens.'
      },
      {
        id: 'p3',
        text: 'Rather than replacing one another, print and digital formats now serve different situations. Many avid readers use audiobooks for fast-paced thrillers during daily travel, while saving printed editions for deep academic study or quiet weekend relaxation.'
      }
    ],
    questions: [
      {
        id: 'r2-q1',
        type: 'Specific Information',
        question: 'Which advantage of digital formats is mentioned in paragraph 1?',
        options: [
          'They are always cheaper than paperbacks at bookstores.',
          'Readers can check new words immediately and customize text size.',
          'They improve memory of where facts appear on a page.',
          'They completely prevent eye fatigue.'
        ],
        correctIndex: 1,
        evidenceParagraph: 'p1',
        evidenceQuote: 'adjust font sizes, look up unfamiliar vocabulary instantly',
        explanation: 'Đoạn 1 liệt kê ưu điểm: chỉnh cỡ chữ, tra từ vựng mới ngay lập tức và nghe sách nói khi di chuyển/làm việc nhà.'
      },
      {
        id: 'r2-q2',
        type: 'Inference',
        question: 'Why do university students often prefer printed books for difficult subjects?',
        options: [
          'Because digital tablets are forbidden in all libraries.',
          'Because spatial cues on physical pages support better memory recall.',
          'Because printed books always include audio narration.',
          'Because paperbacks weigh less than a single smartphone.'
        ],
        correctIndex: 1,
        evidenceParagraph: 'p2',
        evidenceQuote: 'physical pages provide spatial cues—remembering whether a key fact appeared near the top left or bottom right of a page helps readers recall information more accurately',
        explanation: 'Đoạn 2 chỉ ra trang giấy vật lý tạo dấu mốc không gian (vị trí trên/dưới trang) giúp ghi nhớ kiến thức chính xác hơn.'
      },
      {
        id: 'r2-q3',
        type: 'True / False / Not Given',
        question: 'True / False / Not Given: Many experts correctly predicted that printed books would completely vanish.',
        options: ['True', 'False', 'Not Given'],
        correctIndex: 1,
        evidenceParagraph: 'p2',
        evidenceQuote: 'printed books have not disappeared as many experts had predicted',
        explanation: 'False: Sách in KHÔNG hề biến mất như nhiều chuyên gia từng dự đoán.'
      },
      {
        id: 'r2-q4',
        type: 'Inference',
        question: 'True / False / Not Given: Many readers combine both formats depending on the occasion.',
        options: ['True', 'False', 'Not Given'],
        correctIndex: 0,
        evidenceParagraph: 'p3',
        evidenceQuote: 'Many avid readers use audiobooks for fast-paced thrillers during daily travel, while saving printed editions for deep academic study',
        explanation: 'True: Người đọc kết hợp sách nói khi đi lại và sách in khi học chuyên sâu hoặc thư giãn cuối tuần.'
      }
    ]
  },
  {
    id: 'r3',
    unit: 4,
    unitLabel: 'Unit 4 & 5 • Health & Emergency Preparedness',
    title: 'Preventive Care and Community Preparedness',
    level: 'B1 (supplemental)',
    topic: 'Health & lifestyle',
    sourceType: 'supplemental',
    vocabulary: [
      { word: 'preventive', meaningVi: 'mang tính phòng ngừa', pos: 'adjective', ipa: '/prɪˈventɪv/', example: 'Preventive care can find health problems early.', collocations: ['preventive care', 'preventive measure'] },
      { word: 'screening', meaningVi: 'việc sàng lọc/kiểm tra', pos: 'noun', ipa: '/ˈskriːnɪŋ/', example: 'A health screening checks for common conditions.', collocations: ['health screening', 'screening test'] },
      { word: 'essential', meaningVi: 'thiết yếu', pos: 'adjective', ipa: '/ɪˈsenʃəl/', example: 'Clean water is essential during an emergency.', collocations: ['essential supplies', 'essential medication'] }
    ],
    recommendedMinutes: 7,
    paragraphs: [
      {
        id: 'p1',
        text: 'Taking care of personal health is far more effective before an illness becomes severe. Doctors consistently recommend scheduling an annual medical checkup, even when you feel completely energetic. Routine blood tests and blood pressure screenings can detect hidden conditions early, saving patients from expensive treatments or emergency surgery later on.'
      },
      {
        id: 'p2',
        text: 'Health awareness also connects closely with disaster preparedness. During severe storms or prolonged power outages, pharmacies and clinics may close temporarily. Therefore, emergency agencies advise families to keep a well-stocked first-aid kit at home. Basic items such as sterile bandages, antiseptic cream, a digital thermometer, and a two-week supply of essential prescription medications can make a critical difference while waiting for professional help.'
      },
      {
        id: 'p3',
        text: 'In short, both regular preventive checkups and practical emergency planning reduce panic and protect lives. Investing a small amount of time today prevents much larger regrets tomorrow.'
      }
    ],
    questions: [
      {
        id: 'r3-q1',
        type: 'Specific Information',
        question: 'Why should healthy-feeling people still get an annual checkup?',
        options: [
          'To obtain antibiotics without a prescription',
          'To spot hidden medical issues early and avoid costly treatments',
          'To replace regular exercise and sleep',
          'To prepare for power outages at pharmacies'
        ],
        correctIndex: 1,
        evidenceParagraph: 'p1',
        evidenceQuote: 'Routine blood tests and blood pressure screenings can detect hidden conditions early, saving patients from expensive treatments',
        explanation: 'Đoạn 1 giải thích xét nghiệm định kỳ giúp phát hiện sớm bệnh tiềm ẩn, tránh tốn kém điều trị hoặc phẫu thuật khẩn cấp sau này.'
      },
      {
        id: 'r3-q2',
        type: 'Specific Information',
        question: 'According to paragraph 2, what should families include in a home emergency kit?',
        options: [
          'Only bottled water and flashlights',
          'Sterile bandages, antiseptic cream, a thermometer, and needed prescriptions',
          'Surgical tools for major operations',
          'Sports equipment and vitamins for two months'
        ],
        correctIndex: 1,
        evidenceParagraph: 'p2',
        evidenceQuote: 'sterile bandages, antiseptic cream, a digital thermometer, and a two-week supply of essential prescription medications',
        explanation: 'Đoạn 2 liệt kê băng vô trùng, kem sát trùng, nhiệt kế điện tử và thuốc kê đơn thiết yếu đủ dùng trong 2 tuần.'
      },
      {
        id: 'r3-q3',
        type: 'True / False / Not Given',
        question: 'True / False / Not Given: All clinics remain open 24 hours a day during prolonged power outages.',
        options: ['True', 'False', 'Not Given'],
        correctIndex: 1,
        evidenceParagraph: 'p2',
        evidenceQuote: 'During severe storms or prolonged power outages, pharmacies and clinics may close temporarily.',
        explanation: 'False: Trong bão lớn hoặc mất điện kéo dài, nhà thuốc và phòng khám có thể đóng cửa tạm thời.'
      }
    ]
  },
  {
    id: 'r4',
    unit: 9,
    unitLabel: 'Unit 9 & 10 • Global Issues & The Natural World',
    title: 'Ecotourism: Protecting Nature While Supporting Local Communities',
    level: 'B1+ (supplemental)',
    topic: 'Environment & travel',
    sourceType: 'supplemental',
    vocabulary: [
      { word: 'ecotourism', meaningVi: 'du lịch sinh thái', pos: 'noun', ipa: '/ˈiːkoʊtʊrɪzəm/', example: 'Ecotourism can support local guides.', collocations: ['responsible ecotourism', 'ecotourism industry'] },
      { word: 'incentive', meaningVi: 'động lực', pos: 'noun', ipa: '/ɪnˈsentɪv/', example: 'Local jobs give residents an incentive to protect forests.', collocations: ['strong incentive', 'financial incentive'] },
      { word: 'erosion', meaningVi: 'sự xói mòn', pos: 'noun', ipa: '/ɪˈroʊʒən/', example: 'Walking off the path can increase soil erosion.', collocations: ['soil erosion', 'coastal erosion'] }
    ],
    recommendedMinutes: 7,
    paragraphs: [
      {
        id: 'p1',
        text: 'Ecotourism—responsible travel to natural areas that conserves the environment and supports local people—has grown rapidly in recent years. Instead of building massive concrete resorts that damage fragile ecosystems, eco-lodges use solar power, recycle water, and hire local guides. When residents earn steady income from protecting forests and coral reefs, they have a stronger incentive to stop illegal logging and overfishing.'
      },
      {
        id: 'p2',
        text: 'However, poorly managed ecotourism can backfire. If too many visitors enter a sensitive wildlife reserve at once, animals may abandon their habitats due to noise and litter. Moreover, hiking on steep, unmarked terrain without proper precautions can cause soil erosion and put inexperienced travelers at risk. Experts warn that park authorities had better limit daily visitor numbers and enforce strict trail rules so that scenic landscapes remain unspoiled for future generations.'
      }
    ],
    questions: [
      {
        id: 'r4-q1',
        type: 'Inference',
        question: 'How does well-managed ecotourism help prevent illegal logging and overfishing?',
        options: [
          'By replacing all local workers with foreign managers',
          'By giving local residents steady income tied to preserving nature',
          'By building large concrete hotels near coral reefs',
          'By closing national parks to all visitors permanently'
        ],
        correctIndex: 1,
        evidenceParagraph: 'p1',
        evidenceQuote: 'When residents earn steady income from protecting forests and coral reefs, they have a stronger incentive to stop illegal logging and overfishing.',
        explanation: 'Khi người dân có thu nhập ổn định từ việc bảo vệ rừng/san hô, họ có động lực ngăn chặn khai thác trái phép.'
      },
      {
        id: 'r4-q2',
        type: 'Specific Information',
        question: 'What problem occurs when too many tourists visit a sensitive reserve simultaneously?',
        options: [
          'Solar panels stop producing electricity.',
          'Noise and litter may drive wildlife away from their habitats.',
          'Local guides earn too much money.',
          'Soil becomes stronger and prevents erosion.'
        ],
        correctIndex: 1,
        evidenceParagraph: 'p2',
        evidenceQuote: 'animals may abandon their habitats due to noise and litter',
        explanation: 'Đoạn 2 chỉ ra tiếng ồn và rác thải do quá đông khách có thể khiến động vật bỏ đi khỏi môi trường sống.'
      },
      {
        id: 'r4-q3',
        type: 'True / False / Not Given',
        question: 'True / False / Not Given: Experts believe authorities should limit daily visitor numbers in fragile parks.',
        options: ['True', 'False', 'Not Given'],
        correctIndex: 0,
        evidenceParagraph: 'p2',
        evidenceQuote: 'Experts warn that park authorities had better limit daily visitor numbers and enforce strict trail rules',
        explanation: 'True: Chuyên gia khuyến nghị ban quản lý nên giới hạn số khách mỗi ngày và siết chặt quy định đường mòn.'
      }
    ]
  }
];
