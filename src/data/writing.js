export const WRITING_PROMPTS = [
  {
    id: 'w1',
    unit: 'Unit 1',
    topic: 'Adopting Foreign Customs & Etiquette in a Multicultural Society',
    prompt:
      'As cities become more diverse, people increasingly interact with neighbors and colleagues from different cultural backgrounds. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of adopting foreign customs and etiquette in daily life.',
    targetWordsPerPara: '100–130 từ/đoạn (Tổng 200–260 từ)',
    ideas: {
      advantages: [
        'Builds mutual respect and prevents offensive misunderstandings',
        'Helps travelers and employees make small talk smoothly abroad',
        'Enriches society with diverse traditions and perspectives'
      ],
      disadvantages: [
        'Young people may slowly neglect their own traditional customs',
        'Remembering complex etiquette rules across cultures can feel stressful',
        'Superficial imitation without understanding can seem unnatural'
      ]
    },
    model: {
      overall: 'Overall, although imported customs can slowly weaken local traditions, they still help people understand and respect each other better.',
      p1: [
        { role: 'topic', text: 'Adopting foreign customs brings clear benefits in a multicultural society.' },
        { role: 'idea', text: 'First, cultural knowledge helps people show respect and avoid small misunderstandings.' },
        { role: 'explain', text: 'This is because every country has its own rules for greeting, eating, and personal space.' },
        { role: 'effect', text: 'As a result, people from different backgrounds feel safe and welcome with each other.' },
        { role: 'example', text: 'For instance, a guest who knows whether to bow, shake hands, or take off shoes will seem polite and kind.' },
        { role: 'idea', text: 'Furthermore, knowing foreign etiquette makes daily communication much easier abroad.' },
        { role: 'explain', text: 'When people understand local habits, they do not worry about doing the wrong thing.' },
        { role: 'effect', text: 'Consequently, they make friends faster and work better in international teams.' },
        { role: 'example', text: 'For example, a student who can make small talk about local food usually gets help from new classmates.' }
      ],
      p2: [
        { role: 'topic', text: 'On the other hand, following foreign customs without balance has some disadvantages.' },
        { role: 'idea', text: 'One problem is that young people may slowly forget their own traditions.' },
        { role: 'explain', text: 'They copy imported lifestyles every day, so local habits receive much less attention.' },
        { role: 'effect', text: 'As a result, a country can lose part of its culture in one generation.' },
        { role: 'example', text: 'For example, some teenagers celebrate foreign holidays but know almost nothing about their own festivals.' },
        { role: 'idea', text: 'In addition, remembering many different etiquette rules can be stressful.' },
        { role: 'explain', text: 'Travelers often worry too much about small cultural taboos.' },
        { role: 'effect', text: 'Consequently, they feel nervous and cannot enjoy natural conversations.' },
        { role: 'example', text: 'For instance, a shy visitor may say nothing all evening because he fears using the wrong greeting.' }
      ]
    }
  },
  {
    id: 'w2',
    unit: 'Unit 2',
    topic: 'Hiring Delivery & Convenience Services vs. Doing Chores Yourself',
    prompt:
      'Nowadays, busy people frequently use delivery apps and professional services instead of cooking, cleaning, or running errands themselves. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of relying on convenience services.',
    targetWordsPerPara: '100–130 từ/đoạn (Tổng 200–260 từ)',
    ideas: {
      advantages: [
        'Saves valuable time and energy for work, study, or family',
        'Delivers reliable quality for specialized tasks (tailoring, repairs, catering)',
        'Supports local service providers and creates flexible jobs'
      ],
      disadvantages: [
        'Costs significantly more money over the long term',
        'Generates extra plastic packaging waste from frequent deliveries',
        'Reduces practical life skills and daily physical movement'
      ]
    },
    model: {
      overall: 'Overall, although convenience services cost more money, they save time that busy people really need.',
      p1: [
        { role: 'topic', text: 'Using delivery apps and professional services gives clear benefits to busy people.' },
        { role: 'idea', text: 'One big advantage is that hiring help saves many hours of hard work.' },
        { role: 'explain', text: 'Cooking, cleaning, and repairs take time that workers could spend on study or family.' },
        { role: 'effect', text: 'As a result, people feel less tired and can focus on their most important tasks.' },
        { role: 'example', text: 'For example, a student can order dinner and a laundry service on Sunday and then prepare for Monday\'s exam.' },
        { role: 'idea', text: 'Moreover, professionals usually finish special tasks better than beginners can.' },
        { role: 'explain', text: 'Tailors, plumbers, and cooks have tools and training that ordinary people do not have.' },
        { role: 'effect', text: 'Consequently, customers get safer and higher-quality results in less time.' },
        { role: 'example', text: 'For instance, a party organized by a small catering team usually runs more smoothly than one planned at home.' }
      ],
      p2: [
        { role: 'topic', text: 'However, depending too much on convenience services also has drawbacks.' },
        { role: 'idea', text: 'The main disadvantage is the high cost over a long period.' },
        { role: 'explain', text: 'Delivery fees, service charges, and tips add up to a large monthly bill.' },
        { role: 'effect', text: 'As a result, families may spend money that they planned to save.' },
        { role: 'example', text: 'For example, ordering every evening can cost a worker twice as much as simple home cooking.' },
        { role: 'idea', text: 'In addition, frequent deliveries create a lot of plastic waste.' },
        { role: 'explain', text: 'Each meal usually arrives in boxes, bags, and cups that people throw away at once.' },
        { role: 'effect', text: 'Consequently, this rubbish pollutes streets and oceans and harms wildlife.' },
        { role: 'example', text: 'For instance, a student who orders lunch daily may produce more than twenty containers each week.' }
      ]
    }
  },
  {
    id: 'w3',
    unit: 'Unit 3',
    topic: 'Digital Textbooks & Audiobooks vs. Printed Books',
    prompt:
      'Many university students now prefer using digital textbooks and audiobooks instead of printed editions. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of digital reading formats.',
    targetWordsPerPara: '100–130 từ/đoạn (Tổng 200–260 từ)',
    ideas: {
      advantages: [
        'Portable and lightweight (store dozens of books on one tablet)',
        'Instant keyword search and built-in dictionary for unfamiliar terms',
        'Audiobooks allow multitasking while commuting or exercising'
      ],
      disadvantages: [
        'Digital eye strain and fatigue from prolonged screen exposure',
        'Constant pop-up notifications interrupt deep reading concentration',
        'Battery dependence and weaker memory recall than paper pages'
      ]
    },
    model: {
      overall: 'Overall, although digital books cause eye strain and distraction, their speed and portability are still very useful.',
      p1: [
        { role: 'topic', text: 'Digital textbooks and audiobooks offer several practical advantages for students.' },
        { role: 'idea', text: 'First, electronic books are very easy to carry.' },
        { role: 'explain', text: 'Learners can keep a whole library inside one small tablet or phone.' },
        { role: 'effect', text: 'As a result, they read much more often, even on crowded buses.' },
        { role: 'example', text: 'For instance, a commuter can listen to a course audiobook on the way to school instead of carrying heavy books.' },
        { role: 'idea', text: 'Furthermore, digital books make study faster with search tools and dictionaries.' },
        { role: 'explain', text: 'A student can find a key word or check a new term in one second.' },
        { role: 'effect', text: 'Consequently, reading becomes quicker and much less frustrating.' },
        { role: 'example', text: 'For example, one click in an e-book shows the meaning of difficult academic words during revision.' }
      ],
      p2: [
        { role: 'topic', text: 'On the other hand, studying only on screens also brings disadvantages.' },
        { role: 'idea', text: 'One clear drawback is that screens hurt our eyes.' },
        { role: 'explain', text: 'Bright screens for many hours make eyes dry, tired, and sore.' },
        { role: 'effect', text: 'As a result, readers get headaches and sleep badly at night.' },
        { role: 'example', text: 'For example, students who revise online until midnight often wake up with red, painful eyes.' },
        { role: 'idea', text: 'Another problem is that phones and tablets are full of distractions.' },
        { role: 'explain', text: 'Each message, game, or notice pulls attention away from the page.' },
        { role: 'effect', text: 'Consequently, readers understand less and forget the ideas quickly.' },
        { role: 'example', text: 'For instance, one short chat message can break a student\'s focus for ten minutes or more.' }
      ]
    }
  },
  {
    id: 'w4',
    unit: 'Unit 4',
    topic: 'Self-Care & Alternative Medicine vs. Conventional Medical Care',
    prompt:
      'When dealing with minor symptoms, some people prefer herbal remedies and alternative medicine rather than visiting a clinic for conventional treatment. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of using alternative medicine.',
    targetWordsPerPara: '100–130 từ/đoạn (Tổng 200–260 từ)',
    ideas: {
      advantages: [
        'Gentle natural ingredients with fewer harsh chemical side effects',
        'Focuses on preventive care, relaxation, and holistic lifestyle habits',
        'Often affordable and culturally familiar for minor colds or stress'
      ],
      disadvantages: [
        'Lacks rigorous scientific testing for serious infections or conditions',
        'Delaying professional diagnosis can worsen symptoms dangerously',
        'Unclear dosage or unregulated herbal products may cause allergies'
      ]
    },
    model: {
      overall: 'Overall, although natural remedies are gentle and cheap, serious illnesses still need a doctor\'s care.',
      p1: [
        { role: 'topic', text: 'Using natural and alternative medicine can help people with small health problems.' },
        { role: 'idea', text: 'One benefit is that herbal remedies are usually gentle on the body.' },
        { role: 'explain', text: 'They often cause fewer side effects than strong chemical drugs.' },
        { role: 'effect', text: 'As a result, patients feel more comfortable during treatment.' },
        { role: 'example', text: 'For instance, warm ginger tea with honey can calm a sore throat without making people sleepy.' },
        { role: 'idea', text: 'In addition, alternative medicine often focuses on prevention and relaxation.' },
        { role: 'explain', text: 'Practice such as yoga or massage teaches people to rest and to care for themselves every day.' },
        { role: 'effect', text: 'Consequently, they become healthier and less stressed before an illness starts.' },
        { role: 'example', text: 'For example, a person who does light stretching each morning may catch fewer colds in winter.' }
      ],
      p2: [
        { role: 'topic', text: 'Nevertheless, using only alternative medicine can be dangerous.' },
        { role: 'idea', text: 'The main problem is that many remedies are not tested by scientists.' },
        { role: 'explain', text: 'Without proper tests, nobody knows the real strength or risk of a herbal product.' },
        { role: 'effect', text: 'As a result, a serious illness may get worse while a patient waits.' },
        { role: 'example', text: 'For example, a person with a high fever who drinks only herbal tea may miss the right time to visit a doctor.' },
        { role: 'idea', text: 'Another risk is that unregulated products can cause allergies.' },
        { role: 'explain', text: 'Bottles often do not show clear doses or ingredients.' },
        { role: 'effect', text: 'Consequently, patients may take too much or mix unsafe herbs.' },
        { role: 'example', text: 'For instance, some cheap online pills cause skin rashes because their contents are never checked.' }
      ]
    }
  },
  {
    id: 'w5',
    unit: 'Unit 5',
    topic: 'Relying on Social Media During Disasters and Emergencies',
    prompt:
      'During natural disasters and power outages, many citizens turn to social media platforms for emergency updates instead of official radio broadcasts. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of relying on social media during emergencies.',
    targetWordsPerPara: '100–130 từ/đoạn (Tổng 200–260 từ)',
    ideas: {
      advantages: [
        'Instant real-time warnings and local street-level updates (floods, landslides)',
        'Helps separated family members confirm they are safe quickly',
        'Allows communities to coordinate emergency supplies and shelter'
      ],
      disadvantages: [
        'Rumors and false evacuation news can cause dangerous panic',
        'Smartphones become useless during prolonged power outages or lost signal',
        'Information overload makes it harder to notice official safety orders'
      ]
    },
    model: {
      overall: 'Overall, although false news is dangerous, social media remains a fast and useful warning system during disasters.',
      p1: [
        { role: 'topic', text: 'Social media brings important benefits during natural disasters and emergencies.' },
        { role: 'idea', text: 'First, online posts share warnings much faster than radio or newspapers.' },
        { role: 'explain', text: 'Anyone with a phone can report a flooded road within seconds.' },
        { role: 'effect', text: 'As a result, readers can change their plans and stay out of danger.' },
        { role: 'example', text: 'For instance, drivers use local groups to learn about fallen trees and closed streets during a storm.' },
        { role: 'idea', text: 'Furthermore, families can check on each other and organize help quickly.' },
        { role: 'explain', text: 'One short message tells relatives that a person is safe.' },
        { role: 'effect', text: 'Consequently, rescue teams and neighbours can send water and blankets to the right place.' },
        { role: 'example', text: 'For example, after a flood, a small town collected food and clothes through a single community post.' }
      ],
      p2: [
        { role: 'topic', text: 'On the other hand, depending only on social media in a disaster has serious disadvantages.' },
        { role: 'idea', text: 'One major risk is the fast spread of false news.' },
        { role: 'explain', text: 'Unverified posts can tell people to run to the wrong place.' },
        { role: 'effect', text: 'As a result, whole crowds may panic or follow a dangerous route.' },
        { role: 'example', text: 'For instance, a rumour about a broken dam once made many families leave their homes at night.' },
        { role: 'idea', text: 'In addition, phones often stop working during a strong storm.' },
        { role: 'explain', text: 'Power cuts and damaged towers mean no internet and no battery.' },
        { role: 'effect', text: 'Consequently, people who have no radio may receive no official warning at all.' },
        { role: 'example', text: 'For example, during a long blackout, families with empty phones must guess what to do next.' }
      ]
    }
  },
  {
    id: 'w6',
    unit: 'Unit 6',
    topic: 'Working Part-Time or Doing an Internship While Studying at University',
    prompt:
      'Many university students choose to take part-time jobs or internships while completing their degrees. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of working while studying.',
    targetWordsPerPara: '100–130 từ/đoạn (Tổng 200–260 từ)',
    ideas: {
      advantages: [
        'Builds practical work experience and professional qualifications before graduation',
        'Provides extra income to cover living expenses and tuition',
        'Improves time-management, teamwork, and interview confidence'
      ],
      disadvantages: [
        'Less time for studying, leading to lower grades or exam stress',
        'Exhaustion and insufficient sleep hurt physical and mental health',
        'Students may miss campus clubs, networking, or rest time'
      ]
    },
    model: {
      overall: 'Overall, although working while studying is tiring, the experience and income it brings are still worthwhile.',
      p1: [
        { role: 'topic', text: 'Working part-time or doing an internship brings real benefits for students.' },
        { role: 'idea', text: 'One main benefit is the work experience students gain before they graduate.' },
        { role: 'explain', text: 'Employers often prefer people who already know how to use office tools and talk to customers.' },
        { role: 'effect', text: 'As a result, these students find a good job faster after university.' },
        { role: 'example', text: 'For instance, a graduate who spent one summer in a hotel internship often speaks well in job interviews.' },
        { role: 'idea', text: 'In addition, a small salary teaches young people to manage money.' },
        { role: 'explain', text: 'They pay for books, travel, and food with their own income.' },
        { role: 'effect', text: 'Consequently, they depend less on their parents and learn to save.' },
        { role: 'example', text: 'For example, a student who earns a little each weekend can buy her own laptop after a few months.' }
      ],
      p2: [
        { role: 'topic', text: 'However, combining a job with study also creates notable disadvantages.' },
        { role: 'idea', text: 'The biggest problem is that working hours reduce study time.' },
        { role: 'explain', text: 'A long shift leaves little energy for homework and revision.' },
        { role: 'effect', text: 'As a result, grades can fall and exam stress can grow.' },
        { role: 'example', text: 'For example, a learner who works until eleven at night often sleeps in class and misses important notes.' },
        { role: 'idea', text: 'Another drawback is the effect on health and rest.' },
        { role: 'explain', text: 'Too little sleep makes students tired, worried, and easily ill.' },
        { role: 'effect', text: 'Consequently, they may also miss club activities and time with friends.' },
        { role: 'example', text: 'For instance, some working students skip exercise and sports days because they feel exhausted.' }
      ]
    }
  },
  {
    id: 'w7',
    unit: 'Unit 7',
    topic: 'Commercializing Traditional Holidays and Festivals',
    prompt:
      'In recent years, traditional holidays have become increasingly commercialized with heavy advertising, expensive gifts, and tourist events. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of commercializing traditional holidays.',
    targetWordsPerPara: '100–130 từ/đoạn (Tổng 200–260 từ)',
    ideas: {
      advantages: [
        'Boosts local economy, tourism, and small artisan businesses',
        'Funds elaborate parades, decorations, and public fireworks displays',
        'Keeps traditional festivals visible and attractive to younger generations'
      ],
      disadvantages: [
        'Shifts focus away from family reunions, gratitude, and cultural meaning',
        'Creates financial pressure on families to buy costly gifts and decorations',
        'Turns authentic ceremonies into crowded tourist performances'
      ]
    },
    model: {
      overall: 'Overall, although business brings money and attention, the true meaning of a festival should not be forgotten.',
      p1: [
        { role: 'topic', text: 'The growing business side of traditional holidays has some clear advantages.' },
        { role: 'idea', text: 'First, holiday spending helps local shops and small businesses.' },
        { role: 'explain', text: 'Tourists buy food, gifts, and hotel rooms, so money stays in the area.' },
        { role: 'effect', text: 'As a result, people find more jobs and the town develops.' },
        { role: 'example', text: 'For instance, craft families near an old festival can sell lanterns and clothes for a whole month.' },
        { role: 'idea', text: 'In addition, advertising makes old celebrations exciting for young people.' },
        { role: 'explain', text: 'Big parades, lights, and music attract attention on social media.' },
        { role: 'effect', text: 'Consequently, teenagers learn and enjoy traditions that they might otherwise ignore.' },
        { role: 'example', text: 'For example, a short video about a dragon dance can make thousands of students want to join the event.' }
      ],
      p2: [
        { role: 'topic', text: 'On the other hand, turning festivals into big business also has disadvantages.' },
        { role: 'idea', text: 'One drawback is that people forget the real meaning of the day.' },
        { role: 'explain', text: 'Shops talk about discounts instead of family, respect, and gratitude.' },
        { role: 'effect', text: 'As a result, the holiday becomes a shopping event rather than a cultural one.' },
        { role: 'example', text: 'For example, many families now spend the holiday in busy malls instead of eating together at home.' },
        { role: 'idea', text: 'In addition, expensive gifts create financial pressure.' },
        { role: 'explain', text: 'Parents feel that they must buy costly presents and new clothes.' },
        { role: 'effect', text: 'Consequently, poorer families borrow money and worry during a happy season.' },
        { role: 'example', text: 'For instance, some workers save for months only to pay for one expensive holiday meal.' }
      ]
    }
  },
  {
    id: 'w8',
    unit: 'Unit 8',
    topic: 'Using Artificial Intelligence (AI) & Smart Gadgets in Education',
    prompt:
      'Artificial intelligence tools and cutting-edge learning apps are widely used by students to practice languages and prepare for exams. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of using AI innovations in education.',
    targetWordsPerPara: '100–130 từ/đoạn (Tổng 200–260 từ)',
    ideas: {
      advantages: [
        'Provides instant 24/7 feedback on grammar errors and essay structure',
        'Personalizes practice exercises to each student’s weak areas',
        'Makes high-quality study support accessible at zero or low cost'
      ],
      disadvantages: [
        'Risk of over-reliance, weakening independent critical thinking and writing skills',
        'AI responses may occasionally contain inaccurate facts or unnatural phrasing',
        'Encourages academic dishonesty if students copy answers without learning'
      ]
    },
    model: {
      overall: 'Overall, although AI tools can make students lazy, they are still very helpful when used with care.',
      p1: [
        { role: 'topic', text: 'AI tools and smart apps bring remarkable benefits to students.' },
        { role: 'idea', text: 'First, AI study helpers give feedback at any time of day.' },
        { role: 'explain', text: 'A learner can ask for corrections at midnight and receive a clear answer in a second.' },
        { role: 'effect', text: 'As a result, mistakes are fixed immediately and progress is faster.' },
        { role: 'example', text: 'For instance, a student who writes two paragraphs can check linking words before sending them to the teacher.' },
        { role: 'idea', text: 'Moreover, such apps make good support cheap or even free.' },
        { role: 'explain', text: 'Private teachers are expensive, but an online tool costs little or nothing.' },
        { role: 'effect', text: 'Consequently, learners in small towns receive help that money used to buy.' },
        { role: 'example', text: 'For example, a village student can practise English speaking daily with a free app on a cheap phone.' }
      ],
      p2: [
        { role: 'topic', text: 'However, relying too much on AI in schoolwork also has serious disadvantages.' },
        { role: 'idea', text: 'One major problem is that students stop thinking for themselves.' },
        { role: 'explain', text: 'When a machine writes every answer, learners never practise planning or solving problems.' },
        { role: 'effect', text: 'As a result, their writing and reasoning skills become weaker each term.' },
        { role: 'example', text: 'For example, a student who copies AI essays every week often cannot write one page in a real exam room.' },
        { role: 'idea', text: 'In addition, AI answers are not always correct.' },
        { role: 'explain', text: 'Some facts and sentences are wrong or sound strange.' },
        { role: 'effect', text: 'Consequently, students may learn mistakes and lose marks.' },
        { role: 'example', text: 'For instance, a copied paragraph with a false date can make a whole report look careless.' }
      ]
    }
  },
  {
    id: 'w9',
    unit: 'Unit 9',
    topic: 'Lowering the Voting Age to 16 in Local and National Elections',
    prompt:
      'Lowering the voting age from 18 to 16 is a controversial issue in many countries. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of allowing 16-year-olds to vote.',
    targetWordsPerPara: '100–130 từ/đoạn (Tổng 200–260 từ)',
    ideas: {
      advantages: [
        'Encourages early civic engagement and political literacy among youth',
        'Gives young citizens a voice on issues affecting them (education, environment)',
        'Forms lifelong voting habits while teenagers are still in school'
      ],
      disadvantages: [
        'Many 16-year-olds may lack sufficient life experience or political information',
        'Teenagers could easily be influenced by parents, peers, or biased social media',
        'Low voter turnout might occur if young voters feel uninterested in politics'
      ]
    },
    model: {
      overall: 'Overall, although young voters need more guidance, early voting can still make democracy stronger.',
      p1: [
        { role: 'topic', text: 'Lowering the voting age to sixteen offers some clear advantages.' },
        { role: 'idea', text: 'First, early voting teaches young people about politics.' },
        { role: 'explain', text: 'They read about parties and discuss real issues with teachers and friends.' },
        { role: 'effect', text: 'As a result, they become active citizens instead of staying at home.' },
        { role: 'example', text: 'For instance, a school that holds a small election before the real one helps students understand how voting works.' },
        { role: 'idea', text: 'In addition, teenagers can vote on issues that affect them.' },
        { role: 'explain', text: 'Money for schools, parks, and the environment belongs to their future.' },
        { role: 'effect', text: 'Consequently, leaders pay more attention to the needs of young people.' },
        { role: 'example', text: 'For example, a young voter may support a plan to build a new sports centre near her school.' }
      ],
      p2: [
        { role: 'topic', text: 'On the other hand, giving the vote to sixteen-year-olds also has disadvantages.' },
        { role: 'idea', text: 'One problem is that many teenagers still lack life experience.' },
        { role: 'explain', text: 'Most have not paid tax, rented a flat, or worked long hours.' },
        { role: 'effect', text: 'As a result, they may choose a leader for the wrong reasons.' },
        { role: 'example', text: 'For example, a student who has never seen money problems may believe a party\'s impossible promises.' },
        { role: 'idea', text: 'Another concern is that young voters are easily influenced.' },
        { role: 'explain', text: 'Friends, parents, or social media stars can push them to copy one opinion.' },
        { role: 'effect', text: 'Consequently, elections may repeat family habits rather than test real ideas.' },
        { role: 'example', text: 'For instance, a teenager may simply mark the same box as his older brother without reading the programme.' }
      ]
    }
  },
  {
    id: 'w10',
    unit: 'Unit 10',
    topic: 'Developing Ecotourism in Scenic Natural Areas',
    prompt:
      'Tourism in scenic natural wonders such as national parks, canyons, and coastal islands is expanding rapidly. Write TWO paragraphs discussing the advantages (Paragraph 1) and disadvantages (Paragraph 2) of tourism in natural environments.',
    targetWordsPerPara: '100–130 từ/đoạn (Tổng 200–260 từ)',
    ideas: {
      advantages: [
        'Creates steady income and jobs for local guides and residents',
        'Generates funding and public awareness for protecting biodiversity',
        'Improves safety trails, warning signs, and local infrastructure'
      ],
      disadvantages: [
        'Litter, noise, and overcrowding disturb fragile wildlife habitats',
        'Off-trail hiking on steep terrain causes soil erosion and safety risks',
        'Resort construction can spoil unspoiled landscapes'
      ]
    },
    model: {
      overall: 'Overall, although careless tourism harms nature, well-managed ecotourism can protect both the land and its people.',
      p1: [
        { role: 'topic', text: 'Responsible tourism in natural areas brings strong benefits for local people and for nature.' },
        { role: 'idea', text: 'First, tourism in natural areas gives local people steady jobs.' },
        { role: 'explain', text: 'Farmers and young people can work as guides, drivers, or staff in small hotels.' },
        { role: 'effect', text: 'As a result, they earn money without cutting trees or hunting wild animals.' },
        { role: 'example', text: 'For instance, a family near a famous cave can live from guiding trips instead of selling illegal wood.' },
        { role: 'idea', text: 'In addition, visitors\' fees help protect plants and animals.' },
        { role: 'explain', text: 'Park managers use this money for clean paths, warning signs, and forest guards.' },
        { role: 'effect', text: 'Consequently, fragile places stay safe and open for everyone.' },
        { role: 'example', text: 'For example, money from waterfall tickets often pays for new bridges and clean toilets.' }
      ],
      p2: [
        { role: 'topic', text: 'Nevertheless, careless tourism in beautiful places can cause serious harm.' },
        { role: 'idea', text: 'One drawback is that loud crowds damage the environment.' },
        { role: 'explain', text: 'Litter, noise, and too many feet disturb animals and small plants.' },
        { role: 'effect', text: 'As a result, birds and fish leave their homes and the forest slowly changes.' },
        { role: 'example', text: 'For instance, popular beaches in summer are often full of plastic bottles and empty food boxes.' },
        { role: 'idea', text: 'In addition, walking off the path is dangerous.' },
        { role: 'explain', text: 'People step on young plants and loosen the soil on steep hills.' },
        { role: 'effect', text: 'Consequently, heavy rain carries the soil away, and paths need costly repairs.' },
        { role: 'example', text: 'For example, some mountain areas now close one morning a week so that plants can recover.' }
      ]
    }
  }
];

export const PHRASE_BANK = {
  advantages: [
    { label: 'Topic (Mở đoạn 1)', text: 'There are several clear advantages to [topic].' },
    { label: 'Ý 1 (Lợi ích chính)', text: 'First, one major benefit is that ' },
    { label: 'Giải thích (why)', text: 'This is because ' },
    { label: 'Kết quả (effect)', text: 'As a result, ' },
    { label: 'Ví dụ', text: 'For instance, ' },
    { label: 'Ý 2 (Bổ sung)', text: 'In addition, another benefit is that ' },
    { label: 'Giải thích ý 2', text: 'This means that ' },
    { label: 'Kết quả ý 2', text: 'Consequently, ' }
  ],
  disadvantages: [
    { label: 'Topic (Mở đoạn 2)', text: 'On the other hand, [topic] also has several disadvantages.' },
    { label: 'Ý 1 (Hạn chế chính)', text: 'One main drawback is that ' },
    { label: 'Giải thích (why)', text: 'This happens because ' },
    { label: 'Hệ quả (effect)', text: 'As a result, ' },
    { label: 'Ví dụ', text: 'For example, ' },
    { label: 'Ý 2 (Bổ sung)', text: 'In addition, another problem is that ' },
    { label: 'Giải thích ý 2', text: 'This means that ' },
    { label: 'Hệ quả ý 2', text: 'Consequently, ' },
    { label: 'Overall (final sentence)', text: 'Overall, although there are some drawbacks, the benefits of this option are still significant.' }
  ]
};
