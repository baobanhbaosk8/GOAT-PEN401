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
  },
  {
    id: 'r5',
    unit: 5,
    unitLabel: 'Unit 5 • Disasters & Emergencies',
    title: 'When the Storm Arrives: Preparing a Community',
    level: 'B1 (supplemental)',
    topic: 'Disasters & emergencies',
    sourceType: 'supplemental',
    vocabulary: [
      { word: 'preparedness', meaningVi: 'sự chuẩn bị', pos: 'noun', ipa: '/prɪˈpeərɪdnəs/', example: 'Emergency preparedness saves lives during a flood.', collocations: ['emergency preparedness', 'disaster preparedness'] },
      { word: 'non-perishable', meaningVi: 'không dễ hỏng', pos: 'adjective', ipa: '/ˌnɒn ˈperɪʃəbl/', example: 'Keep non-perishable food in your emergency kit.', collocations: ['non-perishable food'] },
      { word: 'evacuation', meaningVi: 'sự sơ tán', pos: 'noun', ipa: '/ɪˌvækjuˈeɪʃn/', example: 'Leaving early is safer than a late evacuation.', collocations: ['order an evacuation', 'evacuation route'] }
    ],
    recommendedMinutes: 8,
    paragraphs: [
      {
        id: 'p1',
        text: 'Emergency preparedness is not only a job for governments. In coastal towns where typhoons and floods are seasonal dangers, families who keep an emergency kit and a written plan usually recover far faster than families who do not. A basic kit holds bottled water, non-perishable food, a flashlight, spare batteries, a first-aid kit, candles, matches and a battery-powered radio. Nothing on the list is expensive, yet each item solves a specific problem when shops are closed and the power is out.'
      },
      {
        id: 'p2',
        text: 'The plan matters as much as the kit. Families should agree on a meeting point, learn where the nearest shelter is, and decide who will help elderly relatives or neighbours who live alone. When the storm arrives, people should take shelter, stay away from windows and listen to official warnings on the radio. If the authorities order an evacuation, leaving early is safer than waiting until the roads flood. After the storm, power lines may be down and tap water may be unsafe, so boiling water and avoiding loose cables can prevent serious injuries.'
      },
      {
        id: 'p3',
        text: 'Schools and workplaces can support this preparation by holding practice drills once a year. A drill teaches children how to leave a building calmly and shows adults which doors or roads may be blocked. Preparedness does not remove the danger of a natural disaster, but it reduces panic and saves lives.'
      }
    ],
    questions: [
      {
        id: 'r5-q1',
        type: 'Specific Information',
        question: 'According to paragraph 1, which item belongs in a basic emergency kit?',
        options: [
          'A battery-powered radio',
          'A washing machine',
          'A new laptop',
          'A mountain bike'
        ],
        correctIndex: 0,
        evidenceParagraph: 'p1',
        evidenceQuote: 'a flashlight, spare batteries, a first-aid kit, candles, matches and a battery-powered radio',
        explanation: 'Đoạn 1 liệt kê đài radio dùng pin trong bộ đồ khẩn cấp cơ bản.'
      },
      {
        id: 'r5-q2',
        type: 'Specific Information',
        question: 'According to paragraph 2, what should people do when the authorities order an evacuation?',
        options: [
          'Wait at home until the roads are clear',
          'Leave early instead of waiting for the roads to flood',
          'Drive to the beach to watch the storm',
          'Telephone the radio station for permission'
        ],
        correctIndex: 1,
        evidenceParagraph: 'p2',
        evidenceQuote: 'If the authorities order an evacuation, leaving early is safer than waiting until the roads flood.',
        explanation: 'Đoạn 2 khuyên nên rời đi sớm thay vì chờ đến khi đường bị ngập.'
      },
      {
        id: 'r5-q3',
        type: 'True / False / Not Given',
        question: 'True / False / Not Given: After a storm, tap water is always safe to drink.',
        options: ['True', 'False', 'Not Given'],
        correctIndex: 1,
        evidenceParagraph: 'p2',
        evidenceQuote: 'tap water may be unsafe, so boiling water and avoiding loose cables can prevent serious injuries',
        explanation: 'False: bài đọc nói nước máy có thể không an toàn và cần đun sôi.'
      },
      {
        id: 'r5-q4',
        type: 'Main Idea',
        question: 'What is the main purpose of paragraph 3?',
        options: [
          'To explain how schools and workplaces help people prepare through drills',
          'To prove that storms are impossible to survive',
          'To describe the price of emergency radios in shops',
          'To compare typhoons with earthquakes'
        ],
        correctIndex: 0,
        evidenceParagraph: 'p3',
        evidenceQuote: 'Schools and workplaces can support this preparation by holding practice drills once a year.',
        explanation: 'Đoạn 3 tập trung vào vai trò của trường học và nơi làm việc trong việc luyện tập ứng phó.'
      }
    ]
  },
  {
    id: 'r6',
    unit: 10,
    unitLabel: 'Unit 10 • The Natural World',
    title: 'Walking the Highlands Safely',
    level: 'B1 (supplemental)',
    topic: 'Nature & travel',
    sourceType: 'supplemental',
    vocabulary: [
      { word: 'slippery', meaningVi: 'trơn trượt', pos: 'adjective', ipa: '/ˈslɪpəri/', example: 'The rocks are slippery after the rain.', collocations: ['slippery rocks', 'slippery path'] },
      { word: 'breathtaking', meaningVi: 'đẹp ngoạn mục', pos: 'adjective', ipa: '/ˈbreθteɪkɪŋ/', example: 'From the top you can see a breathtaking view.', collocations: ['breathtaking view', 'breathtaking scenery'] },
      { word: 'coverage', meaningVi: 'vùng phủ sóng', pos: 'noun', ipa: '/ˈkʌvərɪdʒ/', example: 'Mobile phone coverage disappears in many valleys.', collocations: ['phone coverage', 'network coverage'] }
    ],
    recommendedMinutes: 8,
    paragraphs: [
      {
        id: 'p1',
        text: 'The highlands of northern Vietnam attract hikers with steep trails, thick fog and views that are spectacular when the clouds finally open. The same landscape, however, punishes visitors who forget basic safety. Weather changes quickly: a warm, sunny morning can turn foggy and cold by early afternoon, and slippery rocks cause most of the injuries reported on the main routes.'
      },
      {
        id: 'p2',
        text: 'Local guides advise hikers to start early, follow a marked trail and tell someone at the guesthouse which route they plan to take. A small backpack should hold water, a light rain jacket, a torch, snacks and a basic first-aid kit. Hikers should keep away from snakes, watch out for loose stones on steep sections and never swim in rough water near the waterfalls. Mobile phone coverage disappears in many valleys, so a paper map is still useful.'
      },
      {
        id: 'p3',
        text: 'The rewards are real. Hikers who respect the mountain usually describe the walk as exhausting but unforgettable, and many return the following year. The rule is simple: enjoy the breathtaking view, but keep an eye out for dangers and leave before the light fades.'
      }
    ],
    questions: [
      {
        id: 'r6-q1',
        type: 'Specific Information',
        question: 'What does the writer say about the weather in the highlands?',
        options: [
          'It stays warm and sunny for the whole day.',
          'It can change quickly during the day.',
          'It never becomes foggy in the afternoon.',
          'It is exactly the same every month of the year.'
        ],
        correctIndex: 1,
        evidenceParagraph: 'p1',
        evidenceQuote: 'a warm, sunny morning can turn foggy and cold by early afternoon',
        explanation: 'Đoạn 1 cho biết thời tiết thay đổi nhanh: sáng nắng ấm, chiều có thể sương mù và lạnh.'
      },
      {
        id: 'r6-q2',
        type: 'Specific Information',
        question: 'According to paragraph 2, why is a paper map still useful?',
        options: [
          'Because maps are cheaper than water',
          'Because mobile phone coverage disappears in many valleys',
          'Because guides are not allowed to use phones',
          'Because paper maps show the weather forecast'
        ],
        correctIndex: 1,
        evidenceParagraph: 'p2',
        evidenceQuote: 'Mobile phone coverage disappears in many valleys, so a paper map is still useful.',
        explanation: 'Đoạn 2 nêu rõ sóng điện thoại mất trong nhiều thung lũng nên bản đồ giấy vẫn hữu ích.'
      },
      {
        id: 'r6-q3',
        type: 'True / False / Not Given',
        question: 'True / False / Not Given: All the main hiking routes have reliable mobile phone coverage.',
        options: ['True', 'False', 'Not Given'],
        correctIndex: 1,
        evidenceParagraph: 'p2',
        evidenceQuote: 'Mobile phone coverage disappears in many valleys',
        explanation: 'False: bài đọc nói sóng điện thoại mất ở nhiều thung lũng, không phải luôn ổn định.'
      },
      {
        id: 'r6-q4',
        type: 'Main Idea',
        question: 'What is the main idea of paragraph 3?',
        options: [
          'Hiking is too dangerous for most visitors.',
          'The walk is worth the effort when hikers follow safety rules.',
          'Tourists should never return to the same mountain.',
          'Guides should carry all the luggage for tourists.'
        ],
        correctIndex: 1,
        evidenceParagraph: 'p3',
        evidenceQuote: 'Hikers who respect the mountain usually describe the walk as exhausting but unforgettable',
        explanation: 'Đoạn 3 khẳng định chuyến đi đáng giá nếu người đi tôn trọng núi và giữ an toàn.'
      }
    ]
  }
];
