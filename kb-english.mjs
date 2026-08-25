// K9 英语知识图谱 知识库
// 依据：《义务教育英语课程标准（2022年版）》知识体系（语音/词汇/语法/功能/话题/策略/文化）
// 教材结构参照：人教版 PEP（三起）3A-6B + 人教新目标 Go for it! 7A-9B
// 说明：单元/课时结构为骨架级梳理（供图谱可视化），非逐字教材复制。

// ============================================================
// 一、概念组（Concepts）：高阶知识概念，带前置依赖链
// 格式: [key, label, domain, [prereqKeys]]
// ============================================================
export const CONCEPTS = [
  // ---- 语音 ----
  ["alphabet_recognition", "26个字母的认读写", "语音", []],
  ["letter_sound_basis", "辅音字母基础发音", "语音", ["alphabet_recognition"]],
  ["short_vowels", "短元音与CVC拼读", "语音", ["letter_sound_basis"]],
  ["long_vowels_magic_e", "开音节与 magic-e 长元音", "语音", ["short_vowels"]],
  ["vowel_teams", "元音字母组合发音", "语音", ["short_vowels", "long_vowels_magic_e"]],
  ["consonant_clusters", "辅音字母组合发音", "语音", ["letter_sound_basis"]],
  ["word_stress", "单词重音", "语音", ["vowel_teams"]],
  ["sentence_stress", "句子重音与节奏", "语音", ["word_stress"]],
  ["intonation", "升调与降调", "语音", ["sentence_stress"]],
  ["liaison", "连读与失去爆破", "语音", ["sentence_stress"]],
  ["ed_pronunciation", "过去式 -ed 的发音", "语音", ["letter_sound_basis"]],

  // ---- 语法 ----
  ["personal_pronouns", "人称代词（I/you/he/she…）", "语法", []],
  ["be_verbs", "be动词（am/is/are）", "语法", ["personal_pronouns"]],
  ["yes_no_questions_be", "be动词一般疑问句", "语法", ["be_verbs"]],
  ["possessive_adjectives", "形容词性物主代词", "语法", ["personal_pronouns"]],
  ["possessive_pronouns", "名词性物主代词", "语法", ["possessive_adjectives"]],
  ["noun_plural", "可数名词复数", "语法", []],
  ["demonstratives", "指示代词（this/that/these/those）", "语法", []],
  ["prepositions_place", "方位介词（in/on/under…）", "语法", []],
  ["there_be", "There be 句型", "语法", ["be_verbs", "noun_plural", "prepositions_place"]],
  ["imperative", "祈使句", "语法", []],
  ["can_modal", "情态动词 can", "语法", ["yes_no_questions_be"]],
  ["present_simple", "一般现在时（实义动词）", "语法", ["be_verbs"]],
  ["third_person_s", "第三人称单数变化", "语法", ["present_simple"]],
  ["wh_questions", "特殊疑问句（what/where/when/who）", "语法", ["yes_no_questions_be"]],
  ["like_ving", "like + doing 表达爱好", "语法", ["present_simple"]],
  ["would_like", "would like 句型", "语法", ["present_simple"]],
  ["countable_uncountable", "可数与不可数名词", "语法", ["noun_plural"]],
  ["how_much_questions", "How much 问价格与数量", "语法", ["wh_questions"]],
  ["ordinal_numbers", "序数词与日期表达", "语法", ["wh_questions"]],
  ["present_continuous", "现在进行时", "语法", ["present_simple", "yes_no_questions_be"]],
  ["past_simple_be", "was/were 过去式", "语法", ["be_verbs"]],
  ["past_simple_regular", "规则动词过去式", "语法", ["present_simple"]],
  ["past_simple_irregular", "不规则动词过去式", "语法", ["past_simple_regular"]],
  ["past_continuous", "过去进行时", "语法", ["past_simple_irregular", "present_continuous"]],
  ["future_be_going_to", "be going to 将来时", "语法", ["present_simple", "wh_questions"]],
  ["future_will", "will 将来时", "语法", ["present_simple"]],
  ["adverbs_of_frequency", "频度副词与 how often", "语法", ["present_simple", "wh_questions"]],
  ["comparatives", "形容词比较级", "语法", ["present_simple"]],
  ["superlatives", "形容词最高级", "语法", ["comparatives"]],
  ["modal_should", "should 表建议", "语法", ["can_modal"]],
  ["polite_could", "could 礼貌请求", "语法", ["can_modal"]],
  ["infinitives", "动词不定式（want/plan to do）", "语法", ["present_simple"]],
  ["gerunds", "动名词（doing 作主语/宾语）", "语法", ["like_ving"]],
  ["adverbial_if", "if 引导条件状语从句", "语法", ["future_will", "present_simple"]],
  ["adverbial_when_while", "when/while 时间状语从句", "语法", ["past_continuous"]],
  ["object_clauses", "宾语从句", "语法", ["wh_questions", "past_simple_irregular"]],
  ["attributive_clauses", "定语从句（that/who）", "语法", ["object_clauses"]],
  ["passive_voice", "被动语态", "语法", ["past_simple_irregular"]],
  ["present_perfect", "现在完成时", "语法", ["past_simple_irregular"]],
  ["past_perfect", "过去完成时", "语法", ["present_perfect"]],
  ["used_to", "used to 表过去习惯", "语法", ["past_simple_irregular"]],
  ["modal_must_infer", "must/might/can't 推测", "语法", ["modal_should"]],
  ["causative_make", "make sb do 句型", "语法", ["imperative"]],
  ["supposed_to", "be supposed to 表应该", "语法", ["modal_should", "passive_voice"]],

  // ---- 功能 ----
  ["greetings", "打招呼与道别", "功能", []],
  ["self_introduction", "自我介绍", "功能", ["greetings"]],
  ["introducing_others", "介绍他人", "功能", ["self_introduction"]],
  ["expressing_reactions", "表达赞美与祝福", "功能", ["greetings"]],
  ["thanking", "致谢与招待用语", "功能", ["greetings"]],
  ["asking_origin", "询问来自哪里", "功能", []],
  ["asking_identity", "询问身份", "功能", []],
  ["asking_age", "询问年龄", "功能", []],
  ["asking_quantity", "询问数量", "功能", ["numbers_1_10"]],
  ["asking_ownership", "询问归属", "功能", ["yes_no_questions_be", "possessive_adjectives"]],
  ["identifying_objects", "询问与识别物品", "功能", ["demonstratives"]],
  ["asking_ability", "询问能力", "功能", ["can_modal"]],
  ["asking_location", "询问位置", "功能", ["prepositions_place"]],
  ["asking_directions", "问路求助", "功能", ["asking_location"]],
  ["giving_directions", "指路与带路", "功能", ["asking_location", "imperative"]],
  ["telling_time", "询问与表达时间", "功能", ["wh_questions"]],
  ["talking_dates", "谈论日期与月份", "功能", ["wh_questions"]],
  ["describing_weather", "谈论天气", "功能", []],
  ["describing_appearance", "描述外貌与性格", "功能", []],
  ["shopping_dialogue", "购物对话", "功能", ["how_much_questions"]],
  ["ordering_food", "点餐", "功能", []],
  ["making_invitations", "提议与邀请", "功能", ["imperative"]],
  ["polite_requests", "礼貌请求与委婉拒绝", "功能", []],
  ["making_suggestions", "提出建议", "功能", []],
  ["expressing_likes", "表达喜好", "功能", []],
  ["expressing_preferences", "表达偏爱及理由", "功能", ["expressing_likes", "wh_questions"]],
  ["giving_reasons", "说明理由", "功能", ["wh_questions"]],
  ["expressing_feelings", "表达情绪与关怀", "功能", []],
  ["narrating_past", "讲述过去经历", "功能", ["past_simple_irregular"]],
  ["making_plans", "谈论计划", "功能", ["future_be_going_to"]],
  ["talking_jobs", "谈论职业", "功能", []],
  ["talking_transport", "谈论交通方式", "功能", ["wh_questions"]],
  ["talking_routine", "谈论日常作息", "功能", ["present_simple"]],
  ["talking_changes", "谈论今昔变化", "功能", ["past_simple_be"]],

  // ---- 话题（主题词汇群）----
  ["colors", "颜色主题词汇", "话题", []],
  ["numbers_1_10", "数字1-10", "话题", []],
  ["numbers_11_20", "数字11-20", "话题", ["numbers_1_10"]],
  ["body_parts", "身体部位词汇", "话题", []],
  ["animals_wild", "野生动物词汇", "话题", []],
  ["animals_farm", "农场动物与蔬菜词汇", "话题", ["animals_wild"]],
  ["food_drinks", "食物与饮品词汇", "话题", []],
  ["fruits", "水果词汇", "话题", ["food_drinks"]],
  ["family_members", "家庭成员词汇", "话题", []],
  ["school_things", "学习用品词汇", "话题", []],
  ["classroom_objects", "教室物品词汇", "话题", []],
  ["countries_places", "国家与地名词汇", "话题", []],
  ["home_rooms", "居室与家具词汇", "话题", []],
  ["school_places", "学校场所词汇", "话题", ["home_rooms"]],
  ["clothes_themes", "服装词汇", "话题", []],
  ["weather_words", "天气词汇", "话题", []],
  ["seasons_themes", "季节与活动词汇", "话题", ["weather_words"]],
  ["calendar_words", "月份与节日词汇", "话题", []],
  ["subjects", "学科词汇", "话题", []],
  ["week_subjects", "星期与课程词汇", "话题", []],
  ["daily_activities", "日常活动词汇", "话题", []],
  ["jobs_occupations", "职业词汇", "话题", []],
  ["nature_parks", "自然景观词汇", "话题", []],
  ["feelings_words", "情绪形容词词汇", "话题", []],
  ["hobbies_words", "爱好活动词汇", "话题", ["daily_activities"]],
  ["city_places", "城市地点词汇", "话题", ["school_places"]],
  ["transportation_words", "交通方式词汇", "话题", []],
  ["festivals_words", "传统节日词汇", "话题", ["calendar_words"]],
  ["sports_words", "球类与运动词汇", "话题", []],
  ["health_words", "健康与身体不适词汇", "话题", ["body_parts"]],
  ["chores_housework", "家务劳动词汇", "话题", ["daily_activities"]],
  ["travel_words", "旅行与假期词汇", "话题", ["daily_activities"]],
  ["literature_words", "文学作品词汇", "话题", []],
  ["museum_words", "博物馆与展览词汇", "话题", ["city_places"]],
  ["geography_words", "自然地理词汇", "话题", ["nature_parks"]],
  ["inventions_words", "发明与科技词汇", "话题", []],
  ["environment_words", "环境保护词汇", "话题", ["nature_parks"]],
  ["graduation_words", "毕业与成长词汇", "话题", ["daily_activities"]],
  ["people_friends", "人物与朋友档案词汇", "话题", []],
  ["appearance_words", "外貌与性格形容词词汇", "话题", []],
  ["entertainment_words", "影视与音乐词汇", "话题", []],
  ["neighbourhood_places", "街区与场所词汇", "话题", ["city_places"]],
  ["learning_methods_words", "学习方法词汇", "话题", []],
  ["communication_words", "人际沟通词汇", "话题", ["feelings_words"]],
  ["story_words", "经典故事词汇", "话题", []],
  ["club_activities", "社团活动词汇", "话题", ["sports_words"]],

  // ---- 策略 ----
  ["phonics_decoding", "拼读记词策略", "策略", ["short_vowels"]],
  ["listening_keywords", "听关键词策略", "策略", []],
  ["guessing_context", "根据上下文猜词", "策略", []],
  ["word_categories", "分类记忆词汇", "策略", []],
  ["signal_words", "时态信号词识别", "策略", ["past_simple_regular"]],
  ["timeline_sort", "时间线梳理策略", "策略", ["signal_words"]],
  ["mind_map", "思维导图笔记", "策略", ["word_categories"]],
  ["retelling", "复述策略", "策略", []],
  ["reading_main_idea", "抓文章主旨", "策略", ["guessing_context"]],
  ["inference_reading", "推断式阅读", "策略", ["reading_main_idea"]],
  ["compare_contrast", "对比阅读策略", "策略", ["reading_main_idea"]],
  ["extensive_reading", "分级泛读策略", "策略", ["reading_main_idea"]],
  ["writing_opinion", "观点写作策略", "策略", ["mind_map"]],

  // ---- 文化 ----
  ["family_titles", "中西方家庭称谓差异", "文化", []],
  ["sports_culture", "中外体育运动文化", "文化", []],
  ["currency_culture", "货币与价格文化", "文化", []],
  ["table_manners", "中西餐桌礼仪", "文化", []],
  ["school_rules_culture", "中外校规对比", "文化", []],
  ["small_talk", "英语闲聊文化", "文化", ["describing_weather"]],
  ["festival_culture", "中外传统节日文化", "文化", []],
  ["chinese_crafts", "中国传统工艺", "文化", []],
  ["world_etiquette", "各国礼仪习俗", "文化", []],
  ["graduation_culture", "毕业与感恩文化", "文化", ["festival_culture"]],
];

// ============================================================
// 二、单元结构（Units）：参照人教 PEP（三起）+ 新目标
// 格式: [book, grade, semester, stage, unit, title, lessons]
// lesson: [lessonTitle, [ [topicName, type, conceptKey], … ]]
// type: CONCEPTUAL | PROCEDURAL | REPRESENTATIONAL | META | LANGUAGE
// ============================================================
export const UNITS = [
  // ============ 三年级上 3A ============
  ["3A", 3, "上册", "小学", 1, "Hello!", [
    ["Let's talk · 打招呼与自我介绍", [
      ["用 Hello / Hi / Goodbye 打招呼与道别", "PROCEDURAL", "greetings"],
      ["用 I'm… / My name's… 自我介绍", "PROCEDURAL", "self_introduction"],
    ]],
    ["Let's learn · 问候词汇与字母", [
      ["认识 I / you / he / she / it 等人称代词", "CONCEPTUAL", "personal_pronouns"],
      ["初步认识 be 动词 am / is / are 与人称的搭配", "CONCEPTUAL", "be_verbs"],
      ["认读问候主题词汇（hello, hi, name, goodbye）", "LANGUAGE", "greetings"],
      ["认读并书写 26 个字母 Aa–Zz 的大小写", "REPRESENTATIONAL", "alphabet_recognition"],
    ]],
  ]],
  ["3A", 3, "上册", "小学", 2, "Colours", [
    ["Let's talk · 问候与介绍", [
      ["用 Good morning / afternoon / evening 分时段问候", "PROCEDURAL", "greetings"],
      ["用 This is… 介绍他人和物品", "PROCEDURAL", "introducing_others"],
    ]],
    ["Let's learn · 颜色词汇与字母发音", [
      ["认读颜色主题词汇（red, green, blue, yellow…）", "LANGUAGE", "colors"],
      ["辨别元音字母与辅音字母的类别", "REPRESENTATIONAL", "alphabet_recognition"],
    ]],
  ]],
  ["3A", 3, "上册", "小学", 3, "Look at me", [
    ["Let's talk · 介绍身体部位", [
      ["用 Look at me! / Look at my… 介绍身体部位", "PROCEDURAL", "body_parts"],
      ["听懂 Touch your… 类 TPR 指令并做出动作", "PROCEDURAL", "imperative"],
    ]],
    ["Let's learn · 身体词汇与辅音发音", [
      ["认读身体部位词汇（head, face, nose, mouth…）", "LANGUAGE", "body_parts"],
      ["掌握辅音字母 b / p / d / t 在词首的发音", "REPRESENTATIONAL", "letter_sound_basis"],
    ]],
  ]],
  ["3A", 3, "上册", "小学", 4, "We love animals", [
    ["Let's talk · 询问动物名称", [
      ["认识 this / that 指近处与远处事物", "CONCEPTUAL", "demonstratives"],
      ["用 What's this? It's a… 询问并回答动物名称", "PROCEDURAL", "identifying_objects"],
      ["用 Cool! / Super! / Wow! 表达赞叹与回应", "PROCEDURAL", "expressing_reactions"],
    ]],
    ["Let's learn · 动物词汇与辅音发音", [
      ["认读动物词汇（cat, dog, duck, panda…）", "LANGUAGE", "animals_wild"],
      ["掌握辅音字母 m / n / l / f 的常见发音", "REPRESENTATIONAL", "letter_sound_basis"],
    ]],
  ]],
  ["3A", 3, "上册", "小学", 5, "Let's eat", [
    ["Let's talk · 表达想吃的食物", [
      ["用 I'd like some… 表达想吃的食物", "PROCEDURAL", "ordering_food"],
      ["用 Thank you / You're welcome 表达感谢与回应", "PROCEDURAL", "thanking"],
    ]],
    ["Let's learn · 食物词汇与辅音发音", [
      ["认读食物词汇（bread, juice, egg, milk…）", "LANGUAGE", "food_drinks"],
      ["掌握辅音字母 g / k / h / j 的常见发音", "REPRESENTATIONAL", "letter_sound_basis"],
    ]],
  ]],
  ["3A", 3, "上册", "小学", 6, "Happy birthday", [
    ["Let's talk · 询问年龄与祝福", [
      ["用 How old are you? I'm… 询问与回答年龄", "PROCEDURAL", "asking_age"],
      ["用 Happy birthday! 表达生日祝福", "PROCEDURAL", "expressing_reactions"],
    ]],
    ["Let's learn · 数字词汇与字母表", [
      ["认读数字词汇 one 到 ten 并数数", "LANGUAGE", "numbers_1_10"],
      ["按顺序背诵字母表并做字母接龙", "PROCEDURAL", "alphabet_recognition"],
    ]],
  ]],

  // ============ 三年级下 3B ============
  ["3B", 3, "下册", "小学", 1, "Welcome back to school", [
    ["Let's talk · 欢迎与国别", [
      ["用 Welcome back! / Nice to see you 表达欢迎与重逢问候", "PROCEDURAL", "greetings"],
      ["用 Where are you from? I'm from… 询问来自哪里", "PROCEDURAL", "asking_origin"],
    ]],
    ["Let's learn · 国家词汇与短元音 a", [
      ["认读国家词汇（China, USA, UK, Canada…）", "LANGUAGE", "countries_places"],
      ["拼读短元音 a 的 CVC 词（cat, bag, dad）", "REPRESENTATIONAL", "short_vowels"],
    ]],
  ]],
  ["3B", 3, "下册", "小学", 2, "My family", [
    ["Let's talk · 询问家庭成员", [
      ["用 Who's that man / woman? He's / She's… 询问家庭成员", "PROCEDURAL", "asking_identity"],
      ["用 Is she your…? Yes, she is. 确认人物身份", "PROCEDURAL", "yes_no_questions_be"],
    ]],
    ["Let's learn · 家庭词汇与短元音 e", [
      ["认读家庭成员词汇（father, mother, sister…）", "LANGUAGE", "family_members"],
      ["拼读短元音 e 的 CVC 词（pen, ten, red）", "REPRESENTATIONAL", "short_vowels"],
    ]],
  ]],
  ["3B", 3, "下册", "小学", 3, "At the zoo", [
    ["Let's talk · 描述动物特征", [
      ["用 It's so tall / big! 描述动物外形特征", "PROCEDURAL", "describing_appearance"],
      ["用 Look at that… 吸引注意并展开描述", "PROCEDURAL", "imperative"],
    ]],
    ["Let's learn · 动物词汇与短元音 i", [
      ["认读动物园动物与形容词（giraffe, tall, big…）", "LANGUAGE", "animals_wild"],
      ["拼读短元音 i 的 CVC 词（pig, big, six）", "REPRESENTATIONAL", "short_vowels"],
    ]],
  ]],
  ["3B", 3, "下册", "小学", 4, "Where is my car?", [
    ["Let's talk · 询问物品位置", [
      ["认识方位介词 in / on / under 表示的位置关系", "CONCEPTUAL", "prepositions_place"],
      ["用 Where is…? It's in / on / under… 询问并回答位置", "PROCEDURAL", "asking_location"],
      ["用 Is it in / on…? 猜测物品位置", "PROCEDURAL", "yes_no_questions_be"],
    ]],
    ["Let's learn · 方位词汇与短元音 o", [
      ["掌握方位介词 in / on / under 与玩具词汇", "LANGUAGE", "prepositions_place"],
      ["拼读短元音 o 的 CVC 词（dog, box, hot）", "REPRESENTATIONAL", "short_vowels"],
    ]],
  ]],
  ["3B", 3, "下册", "小学", 5, "Do you like pears?", [
    ["Let's talk · 询问与表达喜好", [
      ["用 Do you like…? Yes, I do. / No, I don't. 询问与表达喜好", "PROCEDURAL", "expressing_likes"],
      ["用 Have some more? 礼貌招待并回应", "PROCEDURAL", "thanking"],
    ]],
    ["Let's learn · 水果词汇与短元音 u", [
      ["认读水果词汇（pear, apple, orange, banana…）", "LANGUAGE", "fruits"],
      ["拼读短元音 u 的 CVC 词（fun, run, duck）", "REPRESENTATIONAL", "short_vowels"],
    ]],
  ]],
  ["3B", 3, "下册", "小学", 6, "How many?", [
    ["Let's talk · 数量问答", [
      ["用 How many… can you see? / …do you have? 询问数量", "PROCEDURAL", "asking_quantity"],
      ["认读数字 eleven 到 twenty 并连贯数数", "LANGUAGE", "numbers_11_20"],
    ]],
    ["Let's learn · 数字词汇与CVC综合", [
      ["运用 CVC 拼读规律拼读拼写简单三字母单词", "PROCEDURAL", "short_vowels"],
      ["用拼读规律记忆新单词的拼写", "META", "phonics_decoding"],
    ]],
  ]],

  // ============ 四年级上 4A ============
  ["4A", 4, "上册", "小学", 1, "My classroom", [
    ["Let's talk · 谈论教室", [
      ["用 What's in the classroom? 询问并列举教室物品", "PROCEDURAL", "identifying_objects"],
      ["用 Let's… / Let me… 提议一起做某事", "PROCEDURAL", "making_invitations"],
    ]],
    ["Let's learn · 教室词汇与开音节", [
      ["认读教室物品词汇（window, light, picture…）", "LANGUAGE", "classroom_objects"],
      ["拼读 a-e 开音节词（cake, face, name）", "REPRESENTATIONAL", "long_vowels_magic_e"],
    ]],
  ]],
  ["4A", 4, "上册", "小学", 2, "My schoolbag", [
    ["Let's talk · 谈论书包物品", [
      ["认识 what / how many 等疑问词引导的问答结构", "CONCEPTUAL", "wh_questions"],
      ["认识可数名词的单复数形式（book → books）", "CONCEPTUAL", "noun_plural"],
      ["用 What's in your schoolbag? An English book… 询问书包物品", "PROCEDURAL", "identifying_objects"],
      ["用 How many books do you have? 询问物品数量", "PROCEDURAL", "asking_quantity"],
    ]],
    ["Let's learn · 书本词汇与开音节", [
      ["认读书本与学科词汇（storybook, notebook, candy…）", "LANGUAGE", "school_things"],
      ["拼读 i-e 开音节词（like, kite, five）", "REPRESENTATIONAL", "long_vowels_magic_e"],
    ]],
  ]],
  ["4A", 4, "上册", "小学", 3, "My friends", [
    ["Let's talk · 描述朋友", [
      ["用 What's his / her name? His / Her name is… 询问姓名", "PROCEDURAL", "asking_identity"],
      ["用 He / She is… He / She has… 描述朋友外貌特征", "PROCEDURAL", "describing_appearance"],
    ]],
    ["Let's learn · 外貌词汇与开音节", [
      ["认读外貌与性格形容词（friendly, quiet, strong…）", "LANGUAGE", "appearance_words"],
      ["拼读 o-e 开音节词（nose, note, home）", "REPRESENTATIONAL", "long_vowels_magic_e"],
    ]],
  ]],
  ["4A", 4, "上册", "小学", 4, "My home", [
    ["Let's talk · 询问物品归属", [
      ["认识 my / your / his / her 等形容词性物主代词", "CONCEPTUAL", "possessive_adjectives"],
      ["用 Is this your…? Yes, it is. / No, it isn't. 询问物品归属", "PROCEDURAL", "asking_ownership"],
      ["用 Where are…? They are… 询问复数物品位置", "PROCEDURAL", "asking_location"],
    ]],
    ["Let's learn · 居室词汇与开音节", [
      ["认读居室词汇（bedroom, living room, kitchen…）", "LANGUAGE", "home_rooms"],
      ["拼读 u-e 开音节词（cute, use, tube）", "REPRESENTATIONAL", "long_vowels_magic_e"],
    ]],
  ]],
  ["4A", 4, "上册", "小学", 5, "Dinner's ready", [
    ["Let's talk · 点餐与招待", [
      ["用 What would you like for dinner? I'd like… 表达用餐意愿", "PROCEDURAL", "ordering_food"],
      ["用 Help yourself. / Thanks. 招待客人并致谢", "PROCEDURAL", "thanking"],
    ]],
    ["Let's learn · 餐具词汇与词族拼读", [
      ["认读餐具与食物词汇（chopsticks, bowl, beef…）", "LANGUAGE", "food_drinks"],
      ["拼读 -ice / -ike 词族（rice, nice, like, bike）", "REPRESENTATIONAL", "long_vowels_magic_e"],
    ]],
  ]],
  ["4A", 4, "上册", "小学", 6, "Meet my family", [
    ["Let's talk · 谈论家庭与职业", [
      ["用 How many people are there in your family? There are… 谈论家庭人数", "PROCEDURAL", "there_be"],
      ["用 What's your father's job? He's a… 谈论家人职业", "PROCEDURAL", "talking_jobs"],
    ]],
    ["Let's learn · 职业词汇与字母组合", [
      ["认读家庭成员与职业词汇（doctor, driver, farmer…）", "LANGUAGE", "jobs_occupations"],
      ["拼读 ar / or 字母组合（car, farm, fork…）", "REPRESENTATIONAL", "vowel_teams"],
    ]],
  ]],

  // ============ 四年级下 4B ============
  ["4B", 4, "下册", "小学", 1, "My school", [
    ["Let's talk · 引路与楼层", [
      ["用 This way, please. 为他人引路", "PROCEDURAL", "giving_directions"],
      ["用 Where is the…? It's on the first floor. 表达楼层位置", "PROCEDURAL", "asking_location"],
    ]],
    ["Let's learn · 学校词汇与字母组合", [
      ["认读学校场所词汇（playground, library, art room…）", "LANGUAGE", "school_places"],
      ["拼读 er / ir / ur 字母组合（sister, bird, nurse）", "REPRESENTATIONAL", "vowel_teams"],
    ]],
  ]],
  ["4B", 4, "下册", "小学", 2, "What time is it?", [
    ["Let's talk · 询问时间", [
      ["用 What time is it? It's… o'clock. 询问与回答时间", "PROCEDURAL", "telling_time"],
      ["用 It's time for… / time to… 表达到点该做某事", "PROCEDURAL", "telling_time"],
    ]],
    ["Let's learn · 时间词汇与辅音组合", [
      ["认读时间与日常活动词汇（breakfast, English class…）", "LANGUAGE", "daily_activities"],
      ["拼读 bl / cl / fl 辅音组合（black, clean, fly）", "REPRESENTATIONAL", "consonant_clusters"],
    ]],
  ]],
  ["4B", 4, "下册", "小学", 3, "Weather", [
    ["Let's talk · 谈论天气", [
      ["用 What's the weather like? It's sunny / rainy. 谈论天气", "PROCEDURAL", "describing_weather"],
      ["用 It's cool / warm… 表达气温与体感", "PROCEDURAL", "describing_weather"],
    ]],
    ["Let's learn · 天气词汇与辅音组合", [
      ["认读天气词汇（sunny, windy, snowy, cloudy…）", "LANGUAGE", "weather_words"],
      ["拼读 br / gr / pr 辅音组合（brown, green, pretty）", "REPRESENTATIONAL", "consonant_clusters"],
    ]],
  ]],
  ["4B", 4, "下册", "小学", 4, "At the farm", [
    ["Let's talk · 复数物品问答", [
      ["用 What are these / those? They are… 询问复数物品", "PROCEDURAL", "demonstratives"],
      ["用 Are these / those…? 复数形式的一般疑问句", "PROCEDURAL", "yes_no_questions_be"],
    ]],
    ["Let's learn · 农场词汇与辅音组合", [
      ["认读农场动物与蔬菜词汇（sheep, hen, carrot…）", "LANGUAGE", "animals_farm"],
      ["掌握 th 组合的清浊两种发音（three / this）", "REPRESENTATIONAL", "consonant_clusters"],
    ]],
  ]],
  ["4B", 4, "下册", "小学", 5, "My clothes", [
    ["Let's talk · 询问衣物归属", [
      ["用 Whose coat is this? It's mine. 询问衣物归属", "PROCEDURAL", "asking_ownership"],
      ["用 These are my / his / her… 描述衣物", "PROCEDURAL", "possessive_adjectives"],
    ]],
    ["Let's learn · 服装词汇与元音组合", [
      ["认读服装词汇（coat, sweater, shorts, socks…）", "LANGUAGE", "clothes_themes"],
      ["拼读 ai / ay 元音组合（rain, wait, play）", "REPRESENTATIONAL", "vowel_teams"],
    ]],
  ]],
  ["4B", 4, "下册", "小学", 6, "Shopping", [
    ["Let's talk · 购物对话", [
      ["用 How much is it? It's… yuan. 询问价格", "PROCEDURAL", "how_much_questions"],
      ["用 Can I help you? I'll take it. 完成购物对话", "PROCEDURAL", "shopping_dialogue"],
    ]],
    ["Let's learn · 购物词汇与元音组合", [
      ["认读服饰与数字价格词汇（pretty, expensive, cheap）", "LANGUAGE", "clothes_themes"],
      ["拼读 ee / ea 元音组合（sheep, meet, sea）", "REPRESENTATIONAL", "vowel_teams"],
    ]],
  ]],

  // ============ 五年级上 5A ============
  ["5A", 5, "上册", "小学", 1, "What's he like?", [
    ["Let's talk · 描述老师性格", [
      ["用 What's he like? He's tall and kind. 描述人物性格外貌", "PROCEDURAL", "describing_appearance"],
      ["用 Is he strict? Yes / No… 人物性格问答", "PROCEDURAL", "yes_no_questions_be"],
    ]],
    ["Let's learn · 性格词汇与元音组合", [
      ["认读性格形容词（kind, funny, polite, hard-working…）", "LANGUAGE", "appearance_words"],
      ["辨析 ea / ee 元音组合的发音（tea / tree）", "REPRESENTATIONAL", "vowel_teams"],
    ]],
  ]],
  ["5A", 5, "上册", "小学", 2, "My week", [
    ["Let's talk · 谈课程与日常", [
      ["用 What do you have on Mondays? 谈论课程安排", "PROCEDURAL", "present_simple"],
      ["用 What do you do on Saturdays? 谈论周末日常", "PROCEDURAL", "talking_routine"],
    ]],
    ["Let's learn · 星期词汇与元音组合", [
      ["认读星期与学科词汇（Monday, science, art…）", "LANGUAGE", "week_subjects"],
      ["拼读 ow 组合的两种发音（snow / how）", "REPRESENTATIONAL", "vowel_teams"],
    ]],
  ]],
  ["5A", 5, "上册", "小学", 3, "What would you like?", [
    ["Let's talk · 点餐与最爱", [
      ["用 What would you like to eat / drink? 点餐表达", "PROCEDURAL", "ordering_food"],
      ["用 What's your favourite food? It's… 表达最爱", "PROCEDURAL", "expressing_preferences"],
    ]],
    ["Let's learn · 食物词汇与元音组合", [
      ["认读食物与饮品词汇（sandwich, salad, tea…）", "LANGUAGE", "food_drinks"],
      ["掌握 oo 组合的长短两种发音（food / book）", "REPRESENTATIONAL", "vowel_teams"],
    ]],
  ]],
  ["5A", 5, "上册", "小学", 4, "What can you do?", [
    ["Let's talk · 询问能力", [
      ["掌握情态动词 can 表能力的肯定与否定", "CONCEPTUAL", "can_modal"],
      ["用 What can you do? I can sing… 询问与表达能力", "PROCEDURAL", "asking_ability"],
      ["用 Can you…? Yes, I can. / No, I can't. 能力问答", "PROCEDURAL", "can_modal"],
    ]],
    ["Let's learn · 活动词汇与元音组合", [
      ["认读文体活动词汇（kung fu, dance, pipa…）", "LANGUAGE", "hobbies_words"],
      ["拼读 ay / ai 元音组合（say, way, rain）", "REPRESENTATIONAL", "vowel_teams"],
    ]],
  ]],
  ["5A", 5, "上册", "小学", 5, "There is a big bed", [
    ["Let's talk · 描述房间陈设", [
      ["用 There is / There are… 描述房间陈设", "PROCEDURAL", "there_be"],
      ["用 Where is the…? It's beside / behind… 精细方位问答", "PROCEDURAL", "asking_location"],
    ]],
    ["Let's learn · 家具词汇与元音组合", [
      ["认读居室物品词汇（clock, plant, photo, curtain…）", "LANGUAGE", "home_rooms"],
      ["拼读 ou / ow 元音组合（house, mouse, cow）", "REPRESENTATIONAL", "vowel_teams"],
    ]],
  ]],
  ["5A", 5, "上册", "小学", 6, "In a nature park", [
    ["Let's talk · 自然景观问答", [
      ["用 Is there a…? Are there any…? 自然景观问答", "PROCEDURAL", "there_be"],
      ["用 How many… are there? 数量问答", "PROCEDURAL", "asking_quantity"],
    ]],
    ["Let's learn · 景观词汇与辅音组合", [
      ["认读自然景观词汇（forest, river, mountain…）", "LANGUAGE", "nature_parks"],
      ["拼读 sh / ch 辅音组合（sheep, fish, chair）", "REPRESENTATIONAL", "consonant_clusters"],
    ]],
  ]],

  // ============ 五年级下 5B ============
  ["5B", 5, "下册", "小学", 1, "My day", [
    ["Let's talk · 谈作息时间", [
      ["用 When do you get up? I get up at 7. 谈日常作息", "PROCEDURAL", "telling_time"],
      ["用 usually / often / always 表达做事频率", "PROCEDURAL", "adverbs_of_frequency"],
    ]],
    ["Let's learn · 作息词汇与辅音组合", [
      ["认读日常活动词汇（do morning exercises, eat dinner…）", "LANGUAGE", "daily_activities"],
      ["拼读 cl / pl / fl 辅音组合复习（class, plane, flower）", "REPRESENTATIONAL", "consonant_clusters"],
    ]],
  ]],
  ["5B", 5, "下册", "小学", 2, "My favourite season", [
    ["Let's talk · 谈季节与理由", [
      ["用 Which season do you like best? 谈季节偏爱", "PROCEDURAL", "expressing_preferences"],
      ["用 Why do you like…? Because… 询问并说明理由", "PROCEDURAL", "giving_reasons"],
    ]],
    ["Let's learn · 季节词汇与辅音组合", [
      ["认读季节与活动词汇（spring, summer, pick apples…）", "LANGUAGE", "seasons_themes"],
      ["拼读 br / gr / pr 辅音组合复习（grass, grape, spring）", "REPRESENTATIONAL", "consonant_clusters"],
    ]],
  ]],
  ["5B", 5, "下册", "小学", 3, "My school calendar", [
    ["Let's talk · 谈月份与校历", [
      ["用 When is the sports meet? It's in April. 谈校历活动月份", "PROCEDURAL", "talking_dates"],
      ["用 Is it in May? Yes / No… 月份问答", "PROCEDURAL", "yes_no_questions_be"],
    ]],
    ["Let's learn · 月份词汇与辅音组合", [
      ["认读月份与校历活动词汇（January, contest, trip…）", "LANGUAGE", "calendar_words"],
      ["巩固 th 组合两种发音（birthday / mother）", "REPRESENTATIONAL", "consonant_clusters"],
    ]],
  ]],
  ["5B", 5, "下册", "小学", 4, "When is Easter?", [
    ["Let's talk · 表达具体日期", [
      ["用 When is Easter? It's on April 5th. 表达具体日期", "PROCEDURAL", "talking_dates"],
      ["用 What will you do? I'll… 简单谈论将来", "PROCEDURAL", "future_will"],
    ]],
    ["Let's learn · 节日词汇与字母组合", [
      ["认读节日与日期词汇（Easter, birthday, special day…）", "LANGUAGE", "festivals_words"],
      ["掌握 wh 组合的两种发音（what / who）", "REPRESENTATIONAL", "consonant_clusters"],
    ]],
  ]],
  ["5B", 5, "下册", "小学", 5, "Whose dog is it?", [
    ["Let's talk · 询问物主", [
      ["用 Whose dog is it? It's Mike's. 询问物主", "PROCEDURAL", "asking_ownership"],
      ["用 The dog is theirs. 使用名词性物主代词", "PROCEDURAL", "possessive_pronouns"],
    ]],
    ["Let's learn · 活动词汇与字母组合", [
      ["认读现在分词类活动词汇（climbing, drinking, eating…）", "LANGUAGE", "hobbies_words"],
      ["拼读 qu / igh 组合（queen, night, light）", "REPRESENTATIONAL", "consonant_clusters"],
    ]],
  ]],
  ["5B", 5, "下册", "小学", 6, "Work quietly!", [
    ["Let's talk · 谈正在做的事与规则", [
      ["用 What is he doing? He's eating. 现在进行时问答", "PROCEDURAL", "present_continuous"],
      ["用 Talk quietly! / Work quietly! 表达行为规范", "PROCEDURAL", "imperative"],
    ]],
    ["Let's learn · 行为词汇与单词重音", [
      ["认读公共行为词汇（turn, order, keep to the right…）", "LANGUAGE", "daily_activities"],
      ["初步掌握双音节词的单词重音（'window, to'morrow）", "REPRESENTATIONAL", "word_stress"],
    ]],
  ]],

  // ============ 六年级上 6A ============
  ["6A", 6, "上册", "小学", 1, "How can I get there?", [
    ["Let's talk · 问路与指路", [
      ["用 Where is the…? How can I get there? 询问路线", "PROCEDURAL", "asking_directions"],
      ["用 Turn left / right at… 为他人指路", "PROCEDURAL", "giving_directions"],
    ]],
    ["Let's learn · 地点词汇与单词重音", [
      ["认读城市地点词汇（museum, bookstore, cinema…）", "LANGUAGE", "city_places"],
      ["掌握多音节词的单词重音（mu'seum, 'hospital）", "REPRESENTATIONAL", "word_stress"],
    ]],
  ]],
  ["6A", 6, "上册", "小学", 2, "Ways to go to school", [
    ["Let's talk · 谈交通方式", [
      ["用 How do you come to school? 谈论交通方式", "PROCEDURAL", "talking_transport"],
      ["用 Don't… / You must… 表达交通规则", "PROCEDURAL", "imperative"],
    ]],
    ["Let's learn · 交通词汇与句子重音", [
      ["认读交通方式词汇（subway, ship, sled, ferry…）", "LANGUAGE", "transportation_words"],
      ["识别句子重音并感受英语节奏", "REPRESENTATIONAL", "sentence_stress"],
    ]],
  ]],
  ["6A", 6, "上册", "小学", 3, "My weekend plan", [
    ["Let's talk · 谈周末计划", [
      ["掌握 be going to 表打算的结构", "CONCEPTUAL", "future_be_going_to"],
      ["用 What are you going to do tomorrow? 谈论计划", "PROCEDURAL", "making_plans"],
      ["用 Where / When are you going? 计划细节问答", "PROCEDURAL", "future_be_going_to"],
    ]],
    ["Let's learn · 计划词汇与连读", [
      ["认读活动计划词汇（visit, see a film, take a trip…）", "LANGUAGE", "daily_activities"],
      ["初步掌握辅音+元音的连读（an apple, turn on）", "REPRESENTATIONAL", "liaison"],
    ]],
  ]],
  ["6A", 6, "上册", "小学", 4, "I have a pen pal", [
    ["Let's talk · 谈爱好与笔友", [
      ["用 What are his hobbies? He likes doing… 谈论爱好", "PROCEDURAL", "like_ving"],
      ["用 Does he live in…? Yes, he does. 三单形式问答", "PROCEDURAL", "third_person_s"],
    ]],
    ["Let's learn · 爱好词汇与升降调", [
      ["认读爱好动词 ing 词汇（reading stories, dancing…）", "LANGUAGE", "hobbies_words"],
      ["掌握一般疑问句升调与特殊疑问句降调", "REPRESENTATIONAL", "intonation"],
    ]],
  ]],
  ["6A", 6, "上册", "小学", 5, "What does he do?", [
    ["Let's talk · 谈职业", [
      ["用 What does he do? He's a… 询问职业", "PROCEDURAL", "talking_jobs"],
      ["用 Where does he work? He works at… 谈工作地点", "PROCEDURAL", "third_person_s"],
    ]],
    ["Let's learn · 职业词汇与意群停顿", [
      ["认读职业词汇（postman, businessman, scientist…）", "LANGUAGE", "jobs_occupations"],
      ["朗读长句时按意群停顿", "REPRESENTATIONAL", "sentence_stress"],
    ]],
  ]],
  ["6A", 6, "上册", "小学", 6, "How do you feel?", [
    ["Let's talk · 表达情绪与关怀", [
      ["用 How do you feel? I'm… 表达情绪", "PROCEDURAL", "expressing_feelings"],
      ["用 What's wrong? 关怀他人并给安慰", "PROCEDURAL", "expressing_feelings"],
    ]],
    ["Let's learn · 情绪词汇与语调综合", [
      ["认读情绪形容词（angry, afraid, worried, sad…）", "LANGUAGE", "feelings_words"],
      ["综合运用升降调朗读情绪对话", "REPRESENTATIONAL", "intonation"],
    ]],
  ]],

  // ============ 六年级下 6B ============
  ["6B", 6, "下册", "小学", 1, "How tall are you?", [
    ["Let's talk · 比较级问答", [
      ["用 How tall / heavy are you? I'm 1.61 metres. 比较级问答", "PROCEDURAL", "comparatives"],
      ["用 … than… 对两者进行比较", "PROCEDURAL", "comparatives"],
    ]],
    ["Let's learn · 比较级词汇与失去爆破", [
      ["认读比较级形容词（taller, stronger, older…）", "LANGUAGE", "appearance_words"],
      ["掌握失去爆破的发音（sit down, good boy）", "REPRESENTATIONAL", "liaison"],
    ]],
  ]],
  ["6B", 6, "下册", "小学", 2, "Last weekend", [
    ["Let's talk · 谈过去的周末", [
      ["用 What did you do last weekend? 谈论过去的活动", "PROCEDURAL", "past_simple_regular"],
      ["用 Did you…? Yes, I did. 过去时一般疑问句", "PROCEDURAL", "past_simple_regular"],
    ]],
    ["Let's learn · 过去活动词汇与 -ed 发音", [
      ["认读过类活动动词词组（watched TV, washed clothes…）", "LANGUAGE", "daily_activities"],
      ["掌握规则动词 -ed 的三种发音（/t/ /d/ /ɪd/）", "REPRESENTATIONAL", "ed_pronunciation"],
    ]],
  ]],
  ["6B", 6, "下册", "小学", 3, "Where did you go?", [
    ["Let's talk · 谈过去的旅行", [
      ["认读不规则动词过去式（went, took, bought, ate…）", "LANGUAGE", "past_simple_irregular"],
      ["用 Where did you go? What did you do? 谈过去经历", "PROCEDURAL", "narrating_past"],
      ["用 How was your trip? It was great! 谈论过去感受", "PROCEDURAL", "past_simple_be"],
    ]],
    ["Let's learn · 旅行词汇与 -ed 发音", [
      ["认读旅行活动词汇（take pictures, buy gifts, go camping…）", "LANGUAGE", "travel_words"],
      ["掌握规则动词 -ed 的三种发音（/t/ /d/ /ɪd/）", "REPRESENTATIONAL", "ed_pronunciation"],
    ]],
  ]],
  ["6B", 6, "下册", "小学", 4, "Then and now", [
    ["Let's talk · 谈今昔变化", [
      ["用 There was / were… 描述过去的存在", "PROCEDURAL", "past_simple_be"],
      ["用 Before… / Now… 对比今昔变化", "PROCEDURAL", "talking_changes"],
    ]],
    ["Let's learn · 今昔词汇与朗读流畅度", [
      ["认读今昔对比词汇（grass, gym, dining hall…）", "LANGUAGE", "daily_activities"],
      ["以正确重音和语调流畅朗读短文", "PROCEDURAL", "sentence_stress"],
    ]],
  ]],

  // ============ 七年级上 7A（人教新目标）============
  ["7A", 7, "上册", "初中", 1, "My name's Gina", [
    ["Section A · be动词与自我介绍", [
      ["掌握 be 动词 am / is / are 的陈述句与一般疑问句", "CONCEPTUAL", "be_verbs"],
      ["运用 What's your name? I'm Gina. 完成自我介绍", "PROCEDURAL", "self_introduction"],
    ]],
    ["Section B · 人物词汇与拼读策略", [
      ["认读人物与档案词汇（name, phone number, first name…）", "LANGUAGE", "people_friends"],
      ["运用拼读规则记忆新单词", "META", "phonics_decoding"],
    ]],
  ]],
  ["7A", 7, "上册", "初中", 2, "Is this your pencil?", [
    ["Section A · 指示代词与物主", [
      ["掌握指示代词 this / that / these / those 的用法", "CONCEPTUAL", "demonstratives"],
      ["用 Is this your…? Yes, it is. 询问并确认物品归属", "PROCEDURAL", "identifying_objects"],
    ]],
    ["Section B · 学习用品与词汇分类", [
      ["认读学习用品词汇（pencil, eraser, dictionary…）", "LANGUAGE", "school_things"],
      ["按类别归纳记忆词汇", "META", "word_categories"],
    ]],
  ]],
  ["7A", 7, "上册", "初中", 3, "This is my sister", [
    ["Section A · 名词复数与家庭介绍", [
      ["掌握可数名词复数的规则变化", "CONCEPTUAL", "noun_plural"],
      ["用 This is… / These are… 介绍家庭成员", "PROCEDURAL", "introducing_others"],
    ]],
    ["Section B · 家庭词汇与称谓文化", [
      ["认读家庭成员词汇（parents, grandparents, cousin…）", "LANGUAGE", "family_members"],
      ["了解中西方家庭称谓的差异", "META", "family_titles"],
    ]],
  ]],
  ["7A", 7, "上册", "初中", 4, "Where's my schoolbag?", [
    ["Section A · 方位介词与位置问答", [
      ["掌握方位介词 in / on / under / near 的用法", "CONCEPTUAL", "prepositions_place"],
      ["用 Where's…? / Where are…? 询问物品位置", "PROCEDURAL", "asking_location"],
    ]],
    ["Section B · 居室词汇与听关键词", [
      ["认读居室与物品词汇（sofa, bookcase, desk…）", "LANGUAGE", "home_rooms"],
      ["听录音时捕捉方位关键词", "META", "listening_keywords"],
    ]],
  ]],
  ["7A", 7, "上册", "初中", 5, "Do you have a soccer ball?", [
    ["Section A · have/has 与拥有", [
      ["掌握 have / has 的一般现在时用法", "CONCEPTUAL", "present_simple"],
      ["用 Do you have…? 谈论是否拥有某物", "PROCEDURAL", "expressing_likes"],
    ]],
    ["Section B · 运动词汇与体育文化", [
      ["认读球类与运动词汇（soccer, volleyball, ping-pong…）", "LANGUAGE", "sports_words"],
      ["了解中外流行的体育运动", "META", "sports_culture"],
    ]],
  ]],
  ["7A", 7, "上册", "初中", 6, "Do you like bananas?", [
    ["Section A · 可数与不可数名词", [
      ["区分可数名词与不可数名词及用量表达", "CONCEPTUAL", "countable_uncountable"],
      ["用 Do you like…? / Does he like…? 询问并表达喜好", "PROCEDURAL", "expressing_likes"],
    ]],
    ["Section B · 食物词汇与均衡饮食", [
      ["认读食物词汇（banana, hamburger, broccoli…）", "LANGUAGE", "food_drinks"],
      ["用思维导图归纳健康饮食词汇", "META", "mind_map"],
    ]],
  ]],
  ["7A", 7, "上册", "初中", 7, "How much are these socks?", [
    ["Section A · How much 问价格", [
      ["掌握 How much is / are…? 的价格问答结构", "CONCEPTUAL", "how_much_questions"],
      ["运用 Can I help you? 等句式完成购物对话", "PROCEDURAL", "shopping_dialogue"],
    ]],
    ["Section B · 服装词汇与货币文化", [
      ["认读服装与数字词汇（socks, sweater, thirteen…）", "LANGUAGE", "clothes_themes"],
      ["了解中西方货币与价格表达习惯", "META", "currency_culture"],
    ]],
  ]],
  ["7A", 7, "上册", "初中", 8, "When is your birthday?", [
    ["Section A · 序数词与日期", [
      ["掌握序数词的构成与日期表达法", "CONCEPTUAL", "ordinal_numbers"],
      ["用 When is your birthday? My birthday is… 谈生日", "PROCEDURAL", "talking_dates"],
    ]],
    ["Section B · 月份词汇与数字听记", [
      ["认读月份与序数词词汇（January, second, twentieth…）", "LANGUAGE", "calendar_words"],
      ["听写月份、日期等数字信息的技巧", "META", "listening_keywords"],
    ]],
  ]],
  ["7A", 7, "上册", "初中", 9, "My favorite subject is science", [
    ["Section A · 特殊疑问句", [
      ["掌握 what / why / who 引导的特殊疑问句", "CONCEPTUAL", "wh_questions"],
      ["用 What's your favorite subject? Why…? 谈学科偏好", "PROCEDURAL", "expressing_preferences"],
    ]],
    ["Section B · 学科词汇与理由表达", [
      ["认读学科词汇（science, math, history…）", "LANGUAGE", "subjects"],
      ["用 because 组织理由进行表达", "PROCEDURAL", "giving_reasons"],
    ]],
  ]],

  // ============ 七年级下 7B ============
  ["7B", 7, "下册", "初中", 1, "Can you play the guitar?", [
    ["Section A · 情态动词 can", [
      ["掌握情态动词 can 表能力的肯定/否定/疑问", "CONCEPTUAL", "can_modal"],
      ["用 What can you do? 谈能力并申请加入社团", "PROCEDURAL", "asking_ability"],
    ]],
    ["Section B · 社团词汇与语音语调", [
      ["认读社团活动词汇（guitar, chess, swim, dance…）", "LANGUAGE", "club_activities"],
      ["模仿对话录音的语音语调", "REPRESENTATIONAL", "intonation"],
    ]],
  ]],
  ["7B", 7, "下册", "初中", 2, "What time do you go to school?", [
    ["Section A · 频度副词与作息", [
      ["掌握 usually / always / never 等频度副词的位置", "CONCEPTUAL", "adverbs_of_frequency"],
      ["用 What time do you…? 谈论日常作息时间", "PROCEDURAL", "telling_time"],
    ]],
    ["Section B · 作息词汇与中外差异", [
      ["认读作息活动词汇（get dressed, brush teeth…）", "LANGUAGE", "daily_activities"],
      ["了解中外学生作息差异", "META", "small_talk"],
    ]],
  ]],
  ["7B", 7, "下册", "初中", 3, "How do you get to school?", [
    ["Section A · 交通方式问答", [
      ["掌握 How / How long / How far 的问答结构", "CONCEPTUAL", "wh_questions"],
      ["用 How do you get to school? 谈论交通方式与时长", "PROCEDURAL", "talking_transport"],
    ]],
    ["Section B · 交通词汇与数字信息", [
      ["认读交通词汇（subway, train, kilometer…）", "LANGUAGE", "transportation_words"],
      ["听力中捕捉时间与数字信息", "META", "listening_keywords"],
    ]],
  ]],
  ["7B", 7, "下册", "初中", 4, "Don't eat in class", [
    ["Section A · 祈使句与规则", [
      ["掌握祈使句肯定与否定形式表规则", "CONCEPTUAL", "imperative"],
      ["用 Don't… / We can't… 谈论校规", "PROCEDURAL", "making_suggestions"],
    ]],
    ["Section B · 规则词汇与校规对比", [
      ["认读规章制度词汇（rule, arrive, uniform…）", "LANGUAGE", "daily_activities"],
      ["比较中外学校校规的异同", "META", "school_rules_culture"],
    ]],
  ]],
  ["7B", 7, "下册", "初中", 5, "Why do you like pandas?", [
    ["Section A · why/because 与动物描述", [
      ["掌握 why 引导的疑问句与 because 的回答", "CONCEPTUAL", "giving_reasons"],
      ["用 Why do you like…? Because they're… 谈动物", "PROCEDURAL", "describing_appearance"],
    ]],
    ["Section B · 动物词汇与猜词策略", [
      ["认读动物与形容词词汇（panda, lion, scary, cute…）", "LANGUAGE", "animals_wild"],
      ["根据构词法和上下文猜测词义", "META", "guessing_context"],
    ]],
  ]],
  ["7B", 7, "下册", "初中", 6, "I'm watching TV", [
    ["Section A · 现在进行时", [
      ["掌握现在进行时的构成与现在分词变化", "CONCEPTUAL", "present_continuous"],
      ["用 What are you doing? I'm… 谈正在做的事", "PROCEDURAL", "present_continuous"],
    ]],
    ["Section B · 活动词汇与信号词", [
      ["认读日常活动动词 ing 词汇（watching, cleaning…）", "LANGUAGE", "daily_activities"],
      ["识别 now / look / listen 等进行时信号词", "META", "signal_words"],
    ]],
  ]],
  ["7B", 7, "下册", "初中", 7, "It's raining!", [
    ["Section A · 进行时与天气", [
      ["运用进行时态描述天气状况", "CONCEPTUAL", "present_continuous"],
      ["用 How's the weather? It's raining. 谈天气", "PROCEDURAL", "describing_weather"],
    ]],
    ["Section B · 天气词汇与闲聊文化", [
      ["认读天气词汇（raining, windy, snowy, dry…）", "LANGUAGE", "weather_words"],
      ["了解英语国家的天气闲聊文化", "META", "small_talk"],
    ]],
  ]],
  ["7B", 7, "下册", "初中", 8, "Is there a post office near here?", [
    ["Section A · There be 句型与方位", [
      ["掌握 There be 句型的肯定/否定/疑问与就近原则", "CONCEPTUAL", "there_be"],
      ["用 Is there…? / Where is…? 礼貌询问地点方位", "PROCEDURAL", "asking_directions"],
    ]],
    ["Section B · 街区词汇与方位听力", [
      ["认读街区场所词汇（post office, bank, hotel…）", "LANGUAGE", "neighbourhood_places"],
      ["借助地图听力理解方位信息", "META", "listening_keywords"],
    ]],
  ]],
  ["7B", 7, "下册", "初中", 9, "What does he look like?", [
    ["Section A · 外貌描述", [
      ["掌握描述外貌的句型 He is… / He has…", "CONCEPTUAL", "describing_appearance"],
      ["用 What does he look like? 询问并描述外貌", "PROCEDURAL", "describing_appearance"],
    ]],
    ["Section B · 外貌词汇与阅读描述", [
      ["认读外貌与性格形容词（tall, thin, curly, shy…）", "LANGUAGE", "appearance_words"],
      ["阅读中抓住人物描写的关键信息", "META", "reading_main_idea"],
    ]],
  ]],
  ["7B", 7, "下册", "初中", 10, "I'd like some noodles", [
    ["Section A · would like 点餐", [
      ["掌握 would like 的肯定/否定/疑问用法", "CONCEPTUAL", "would_like"],
      ["用 What would you like? 完成点餐对话", "PROCEDURAL", "ordering_food"],
    ]],
    ["Section B · 点餐词汇与餐桌礼仪", [
      ["认读点餐词汇（noodles, beef, dumplings, size…）", "LANGUAGE", "food_drinks"],
      ["了解中西餐桌礼仪差异", "META", "table_manners"],
    ]],
  ]],
  ["7B", 7, "下册", "初中", 11, "How was your school trip?", [
    ["Section A · was/were 过去式", [
      ["掌握 be 动词过去式 was / were 的用法", "CONCEPTUAL", "past_simple_be"],
      ["用 How was your trip? It was great! 谈过去经历", "PROCEDURAL", "narrating_past"],
    ]],
    ["Section B · 旅行词汇与时间线", [
      ["认读学校旅行活动词汇（milked a cow, rode a horse…）", "LANGUAGE", "travel_words"],
      ["用时间线梳理过去的事件顺序", "META", "timeline_sort"],
    ]],
  ]],
  ["7B", 7, "下册", "初中", 12, "What did you do last weekend?", [
    ["Section A · 一般过去时", [
      ["掌握规则动词过去式的变化与用法", "CONCEPTUAL", "past_simple_regular"],
      ["用 What did you do last weekend? 谈过去活动", "PROCEDURAL", "narrating_past"],
    ]],
    ["Section B · 过去活动词汇与分类记忆", [
      ["认读过类活动词组（did homework, went to the cinema…）", "LANGUAGE", "daily_activities"],
      ["按规则/不规则分类记忆动词过去式", "META", "signal_words"],
    ]],
  ]],

  // ============ 八年级上 8A ============
  ["8A", 8, "上册", "初中", 1, "Where did you go on vacation?", [
    ["Section A · 不定代词与过去时", [
      ["掌握 something / anything / nothing 等不定代词", "CONCEPTUAL", "countable_uncountable"],
      ["用 Where did you go…? 谈论假期经历", "PROCEDURAL", "narrating_past"],
    ]],
    ["Section B · 假期词汇与抓主旨", [
      ["认读假期活动词汇（beach, museum, delicious…）", "LANGUAGE", "travel_words"],
      ["阅读时快速抓住文章主旨大意", "META", "reading_main_idea"],
    ]],
  ]],
  ["8A", 8, "上册", "初中", 2, "How often do you exercise?", [
    ["Section A · how often 与频率", [
      ["掌握 how often 问频率的问答结构", "CONCEPTUAL", "adverbs_of_frequency"],
      ["用 How often…? 谈论课外活动的频率", "PROCEDURAL", "talking_routine"],
    ]],
    ["Section B · 活动词汇与统计表达", [
      ["认读课余活动词汇（exercise, housework, Internet…）", "LANGUAGE", "daily_activities"],
      ["用百分比等数据描述活动频率", "META", "mind_map"],
    ]],
  ]],
  ["8A", 8, "上册", "初中", 3, "I'm more outgoing than my sister", [
    ["Section A · 形容词比较级", [
      ["掌握形容词比较级的构成与 than 结构", "CONCEPTUAL", "comparatives"],
      ["用 …比较级+than… 比较自己与朋友", "PROCEDURAL", "describing_appearance"],
    ]],
    ["Section B · 性格词汇与构词归纳", [
      ["认读性格形容词（outgoing, hard-working, serious…）", "LANGUAGE", "appearance_words"],
      ["归纳比较级构词规律", "META", "word_categories"],
    ]],
  ]],
  ["8A", 8, "上册", "初中", 4, "What's the best movie theater?", [
    ["Section A · 形容词最高级", [
      ["掌握形容词最高级的构成与 the 结构", "CONCEPTUAL", "superlatives"],
      ["用 What's the best…? 比较并推荐场所", "PROCEDURAL", "expressing_preferences"],
    ]],
    ["Section B · 场所词汇与表格阅读", [
      ["认读城市场所词汇（theater, screen, comfortable…）", "LANGUAGE", "city_places"],
      ["阅读比较类表格提取信息", "META", "compare_contrast"],
    ]],
  ]],
  ["8A", 8, "上册", "初中", 5, "Do you want to watch a game show?", [
    ["Section A · 动词不定式", [
      ["掌握 want to do / plan to do 等不定式结构", "CONCEPTUAL", "infinitives"],
      ["用 What do you think of…? 谈论影视喜好", "PROCEDURAL", "expressing_likes"],
    ]],
    ["Section B · 节目词汇与观点表达", [
      ["认读影视节目词汇（sitcom, news, cartoon…）", "LANGUAGE", "entertainment_words"],
      ["了解中外电视节目与观影文化", "META", "sports_culture"],
    ]],
  ]],
  ["8A", 8, "上册", "初中", 6, "I'm going to study computer science", [
    ["Section A · be going to 将来时", [
      ["掌握 be going to 表打算的结构", "CONCEPTUAL", "future_be_going_to"],
      ["用 What are you going to be? 谈职业理想与决心", "PROCEDURAL", "making_plans"],
    ]],
    ["Section B · 职业词汇与决心表达", [
      ["认读职业理想词汇（pilot, engineer, programmer…）", "LANGUAGE", "jobs_occupations"],
      ["表达确定与不确定的计划", "META", "making_plans"],
    ]],
  ]],
  ["8A", 8, "上册", "初中", 7, "Will people have robots?", [
    ["Section A · will 将来时", [
      ["掌握 will 表预测的肯定/否定/疑问", "CONCEPTUAL", "future_will"],
      ["用 Will there be…? 预测未来生活", "PROCEDURAL", "making_plans"],
    ]],
    ["Section B · 未来词汇与预测验证", [
      ["认读未来生活词汇（robot, pollution, astronaut…）", "LANGUAGE", "inventions_words"],
      ["阅读预测类文章并验证猜想", "META", "inference_reading"],
    ]],
  ]],
  ["8A", 8, "上册", "初中", 8, "How do you make a banana milk shake?", [
    ["Section A · 祈使句与流程", [
      ["掌握祈使句描述制作步骤", "CONCEPTUAL", "imperative"],
      ["用 first / next / then / finally 描述制作过程", "PROCEDURAL", "ordering_food"],
    ]],
    ["Section B · 烹饪词汇与流程笔记", [
      ["认读烹饪词汇（peel, pour, blender, yogurt…）", "LANGUAGE", "food_drinks"],
      ["用流程图记录操作步骤", "META", "timeline_sort"],
    ]],
  ]],
  ["8A", 8, "上册", "初中", 9, "Can you come to my party?", [
    ["Section A · 情态动词表邀请", [
      ["掌握 can 表邀请与拒绝的应答结构", "CONCEPTUAL", "making_invitations"],
      ["用 Can you come to…? 发出并回应邀请", "PROCEDURAL", "making_invitations"],
    ]],
    ["Section B · 日程词汇与委婉拒绝", [
      ["认读日程活动词汇（exam, lesson, concert…）", "LANGUAGE", "daily_activities"],
      ["委婉拒绝并说明理由", "META", "polite_requests"],
    ]],
  ]],
  ["8A", 8, "上册", "初中", 10, "If you go to the party, you'll have a great time!", [
    ["Section A · if 条件状语从句", [
      ["掌握 if 引导条件从句的主从句时态搭配", "CONCEPTUAL", "adverbial_if"],
      ["用 If…, …will… 谈论决定的可能结果", "PROCEDURAL", "making_suggestions"],
    ]],
    ["Section B · 决策词汇与因果推断", [
      ["认读决策建议词汇（advice, solve, experience…）", "LANGUAGE", "communication_words"],
      ["阅读中推断行为与结果的因果关系", "META", "inference_reading"],
    ]],
  ]],

  // ============ 八年级下 8B ============
  ["8B", 8, "下册", "初中", 1, "What's the matter?", [
    ["Section A · should 表建议", [
      ["掌握 should / shouldn't 表建议的用法", "CONCEPTUAL", "modal_should"],
      ["用 What's the matter? 谈健康问题并给建议", "PROCEDURAL", "expressing_feelings"],
    ]],
    ["Section B · 健康词汇与对话补全", [
      ["认读健康词汇（fever, headache, toothache…）", "LANGUAGE", "health_words"],
      ["根据上下文补全对话", "META", "guessing_context"],
    ]],
  ]],
  ["8B", 8, "下册", "初中", 2, "I'll help to clean up the city parks", [
    ["Section A · 不定式表目的", [
      ["掌握动词不定式作目的状语的用法", "CONCEPTUAL", "infinitives"],
      ["用 I'd like to… / I'll help to… 谈志愿服务", "PROCEDURAL", "making_suggestions"],
    ]],
    ["Section B · 志愿词汇与公益文化", [
      ["认读志愿服务词汇（volunteer, raise money, cheer up…）", "LANGUAGE", "chores_housework"],
      ["了解中西方公益志愿文化", "META", "school_rules_culture"],
    ]],
  ]],
  ["8B", 8, "下册", "初中", 3, "Could you please clean your room?", [
    ["Section A · could 礼貌请求", [
      ["掌握 could 表礼貌请求的问答", "CONCEPTUAL", "polite_could"],
      ["用 Could you please…? 请求他人做家务", "PROCEDURAL", "polite_requests"],
    ]],
    ["Section B · 家务词汇与家务观念", [
      ["认读家务词汇（chores, sweep, fold, borrow…）", "LANGUAGE", "chores_housework"],
      ["比较中西方家庭的家务观念", "META", "family_titles"],
    ]],
  ]],
  ["8B", 8, "下册", "初中", 4, "Why don't you talk to your parents?", [
    ["Section A · why don't you 建议", [
      ["掌握 Why don't you…? / What about…? 提建议句式", "CONCEPTUAL", "making_suggestions"],
      ["用 Why don't you…? 帮助他人解决烦恼", "PROCEDURAL", "making_suggestions"],
    ]],
    ["Section B · 沟通词汇与情感理解", [
      ["认读人际沟通词汇（communicate, argue, nervous…）", "LANGUAGE", "communication_words"],
      ["理解阅读材料中的情感线索", "META", "inference_reading"],
    ]],
  ]],
  ["8B", 8, "下册", "初中", 5, "What were you doing when the rainstorm came?", [
    ["Section A · 过去进行时", [
      ["掌握过去进行时的构成与用法", "CONCEPTUAL", "past_continuous"],
      ["用 What were you doing when…? 谈过去某时刻", "PROCEDURAL", "narrating_past"],
    ]],
    ["Section B · 事件词汇与 when/while", [
      ["认读突发事件词汇（rainstorm, alarm, realize…）", "LANGUAGE", "daily_activities"],
      ["区分 when 与 while 引导的时间从句", "CONCEPTUAL", "adverbial_when_while"],
    ]],
  ]],
  ["8B", 8, "下册", "初中", 6, "An old man tried to move the mountains", [
    ["Section A · 过去时讲故事", [
      ["运用一般过去时讲述故事情节", "CONCEPTUAL", "past_simple_irregular"],
      ["用 Once upon a time… 复述经典故事", "PROCEDURAL", "retelling"],
    ]],
    ["Section B · 故事词汇与经典文化", [
      ["认读经典故事词汇（emperor, silk, gold, cheat…）", "LANGUAGE", "story_words"],
      ["了解中外经典故事与寓言", "META", "festival_culture"],
    ]],
  ]],
  ["8B", 8, "下册", "初中", 7, "What's the highest mountain in the world?", [
    ["Section A · 大数字与最高级", [
      ["掌握大数字的表达与最高级比较结构", "CONCEPTUAL", "superlatives"],
      ["用 What's the highest…? 谈世界之最", "PROCEDURAL", "expressing_preferences"],
    ]],
    ["Section B · 地理词汇与数字阅读", [
      ["认读自然地理词汇（desert, population, achieve…）", "LANGUAGE", "geography_words"],
      ["阅读说明文提取数字与比较信息", "META", "compare_contrast"],
    ]],
  ]],
  ["8B", 8, "下册", "初中", 8, "Have you read Treasure Island yet?", [
    ["Section A · 现在完成时初步", [
      ["掌握现在完成时的构成与基本用法", "CONCEPTUAL", "present_perfect"],
      ["用 Have you read… yet? 谈读书经历", "PROCEDURAL", "present_perfect"],
    ]],
    ["Section B · 文学词汇与信号词", [
      ["认读文学作品词汇（treasure, island, classic…）", "LANGUAGE", "literature_words"],
      ["识别 already / yet / just 完成时信号词", "META", "signal_words"],
    ]],
  ]],
  ["8B", 8, "下册", "初中", 9, "Have you ever been to a museum?", [
    ["Section A · 完成时与经历", [
      ["掌握 have been to 表经历的用法", "CONCEPTUAL", "present_perfect"],
      ["用 Have you ever been to…? 谈论去过的地方", "PROCEDURAL", "narrating_past"],
    ]],
    ["Section B · 博物馆词汇与 been/gone", [
      ["认读博物馆词汇（museum, amusement, unusual…）", "LANGUAGE", "museum_words"],
      ["区分 have been to 与 have gone to", "META", "signal_words"],
    ]],
  ]],
  ["8B", 8, "下册", "初中", 10, "I've had this bike for three years", [
    ["Section A · 完成时的持续性", [
      ["掌握 for / since 与完成时连用表持续", "CONCEPTUAL", "present_perfect"],
      ["用 How long have you had…? 谈拥有时长", "PROCEDURAL", "talking_changes"],
    ]],
    ["Section B · 旧物词汇与 for/since 辨析", [
      ["认读旧物与回忆词汇（sweet, soft, certain, memory…）", "LANGUAGE", "daily_activities"],
      ["辨析 for 与 since 的时间用法", "META", "signal_words"],
    ]],
  ]],

  // ============ 九年级 9A（全一册 U1-7）============
  ["9A", 9, "上册", "初中", 1, "How can we become good learners?", [
    ["Section A · by doing 方式表达", [
      ["掌握 by + doing 表方式方法的结构", "CONCEPTUAL", "gerunds"],
      ["用 How do you study…? I study by… 谈学习方法", "PROCEDURAL", "talking_routine"],
    ]],
    ["Section B · 学习方法词汇与学习策略", [
      ["认读学习方法词汇（pronounce, repeat, note, patience…）", "LANGUAGE", "learning_methods_words"],
      ["反思并规划自己的英语学习策略", "META", "extensive_reading"],
    ]],
  ]],
  ["9A", 9, "上册", "初中", 2, "I think that mooncakes are delicious!", [
    ["Section A · 宾语从句初步", [
      ["掌握 that 引导宾语从句的陈述语序", "CONCEPTUAL", "object_clauses"],
      ["用 I think / I believe… 表达对节日的看法", "PROCEDURAL", "expressing_preferences"],
    ]],
    ["Section B · 节日词汇与节日文化", [
      ["认读节日词汇（mooncake, lantern, admire, dessert…）", "LANGUAGE", "festivals_words"],
      ["比较中外传统节日文化", "META", "festival_culture"],
    ]],
  ]],
  ["9A", 9, "上册", "初中", 3, "Could you please tell me where the restrooms are?", [
    ["Section A · 宾语从句问路", [
      ["掌握特殊疑问词引导宾语从句的语序", "CONCEPTUAL", "object_clauses"],
      ["用 Could you please tell me…? 礼貌问路", "PROCEDURAL", "polite_requests"],
    ]],
    ["Section B · 场所词汇与间接问句", [
      ["认读公共场所词汇（restroom, stamp, postcard…）", "LANGUAGE", "neighbourhood_places"],
      ["直接问句与间接问句的转换策略", "META", "word_categories"],
    ]],
  ]],
  ["9A", 9, "上册", "初中", 4, "I used to be afraid of the dark", [
    ["Section A · used to 表过去", [
      ["掌握 used to 表过去习惯的用法", "CONCEPTUAL", "used_to"],
      ["用 I used to… 谈自己的成长变化", "PROCEDURAL", "talking_changes"],
    ]],
    ["Section B · 成长词汇与对比阅读", [
      ["认读个人成长词汇（humorous, silent, influence…）", "LANGUAGE", "appearance_words"],
      ["用对比法阅读今昔变化类文章", "META", "compare_contrast"],
    ]],
  ]],
  ["9A", 9, "上册", "初中", 5, "What are the shirts made of?", [
    ["Section A · 一般现在时被动语态", [
      ["掌握一般现在时被动语态的构成", "CONCEPTUAL", "passive_voice"],
      ["用 What's it made of? It's made of… 谈材料产地", "PROCEDURAL", "passive_voice"],
    ]],
    ["Section B · 工艺词汇与中国制造", [
      ["认读传统工艺词汇（silk, cotton, process, produce…）", "LANGUAGE", "environment_words"],
      ["了解中国传统工艺走向世界", "META", "chinese_crafts"],
    ]],
  ]],
  ["9A", 9, "上册", "初中", 6, "When was it invented?", [
    ["Section A · 一般过去时被动", [
      ["掌握一般过去时被动语态的用法", "CONCEPTUAL", "passive_voice"],
      ["用 When was it invented? 谈发明史", "PROCEDURAL", "narrating_past"],
    ]],
    ["Section B · 发明词汇与时间排序", [
      ["认读科技发明词汇（invent, list, mention, accidental…）", "LANGUAGE", "inventions_words"],
      ["按时间顺序梳理发明史信息", "META", "timeline_sort"],
    ]],
  ]],
  ["9A", 9, "上册", "初中", 7, "Teenagers should be allowed to choose their own clothes", [
    ["Section A · 情态动词被动", [
      ["掌握 should be allowed to 的被动结构", "CONCEPTUAL", "supposed_to"],
      ["用 I think teenagers should… 表达对规则的观点", "PROCEDURAL", "making_suggestions"],
    ]],
    ["Section B · 观点词汇与议论写作", [
      ["认读家规校规词汇（society, choice, obey, achieve…）", "LANGUAGE", "communication_words"],
      ["用观点+理由+例证结构写议论文", "META", "writing_opinion"],
    ]],
  ]],

  // ============ 九年级 9B（全一册 U8-14）============
  ["9B", 9, "下册", "初中", 8, "It must belong to Carla", [
    ["Section A · must/might 推测", [
      ["掌握 must / might / can't 表推测的语气强弱", "CONCEPTUAL", "modal_must_infer"],
      ["用 It must be… / It can't be… 推断物品归属", "PROCEDURAL", "modal_must_infer"],
    ]],
    ["Section B · 推断词汇与情境推断", [
      ["认读推断类词汇（belong, author, laboratory…）", "LANGUAGE", "story_words"],
      ["依据情境线索进行阅读推断", "META", "inference_reading"],
    ]],
  ]],
  ["9B", 9, "下册", "初中", 9, "I like music that I can dance to", [
    ["Section A · 定语从句", [
      ["掌握 that / who 引导的定语从句", "CONCEPTUAL", "attributive_clauses"],
      ["用 I like music that… 谈音乐与电影偏好", "PROCEDURAL", "expressing_preferences"],
    ]],
    ["Section B · 音乐词汇与先行词识别", [
      ["认读音乐影视词汇（lyric, melody, director, down…）", "LANGUAGE", "entertainment_words"],
      ["识别定语从句的先行词与关系词", "META", "word_categories"],
    ]],
  ]],
  ["9B", 9, "下册", "初中", 10, "You're supposed to shake hands", [
    ["Section A · be supposed to", [
      ["掌握 be supposed to 表应该的用法", "CONCEPTUAL", "supposed_to"],
      ["用 You're supposed to… 谈社交礼仪", "PROCEDURAL", "polite_requests"],
    ]],
    ["Section B · 礼仪词汇与各国习俗", [
      ["认读礼仪习俗词汇（greet, kiss, wipe, stick out…）", "LANGUAGE", "communication_words"],
      ["了解各国见面礼仪与禁忌", "META", "world_etiquette"],
    ]],
  ]],
  ["9B", 9, "下册", "初中", 11, "Sad movies make me cry", [
    ["Section A · make sb do 句型", [
      ["掌握 make sb + do / adj 的使役结构", "CONCEPTUAL", "causative_make"],
      ["用 …make me… 表达事物带来的情绪", "PROCEDURAL", "expressing_feelings"],
    ]],
    ["Section B · 情感词汇与心理描写", [
      ["认读情感类词汇（rather, drive, lately, friendship…）", "LANGUAGE", "feelings_words"],
      ["阅读中理解人物心理描写", "META", "inference_reading"],
    ]],
  ]],
  ["9B", 9, "下册", "初中", 12, "Life is full of the unexpected", [
    ["Section A · 过去完成时", [
      ["掌握过去完成时的构成与时间参照", "CONCEPTUAL", "past_perfect"],
      ["用 By the time…, … had done… 谈意外经历", "PROCEDURAL", "narrating_past"],
    ]],
    ["Section B · 意外词汇与时间轴", [
      ["认读意外事件词汇（unexpected, block, stare, disbelief…）", "LANGUAGE", "daily_activities"],
      ["用双时间轴梳理过去完成时事件", "META", "timeline_sort"],
    ]],
  ]],
  ["9B", 9, "下册", "初中", 13, "We're trying to save the elephants!", [
    ["Section A · 综合时态复习", [
      ["综合运用进行时/完成时/被动语态表环保", "CONCEPTUAL", "passive_voice"],
      ["用 We should… / We're trying to… 谈环保行动", "PROCEDURAL", "making_suggestions"],
    ]],
    ["Section B · 环保词汇与说明文阅读", [
      ["认读环保词汇（endanger, recycle, ecosystem, reusable…）", "LANGUAGE", "environment_words"],
      ["阅读说明文并归纳环保措施", "META", "reading_main_idea"],
    ]],
  ]],
  ["9B", 9, "下册", "初中", 14, "I remember meeting all of you in Grade 7", [
    ["Section A · 回顾与展望", [
      ["综合运用多种时态回顾初中生活", "CONCEPTUAL", "present_perfect"],
      ["用 I remember doing… 表达难忘回忆", "PROCEDURAL", "retelling"],
    ]],
    ["Section B · 毕业词汇与感恩表达", [
      ["认读毕业成长词汇（graduate, overcome, caring, senior…）", "LANGUAGE", "graduation_words"],
      ["了解毕业致辞与感恩表达的校园文化", "META", "graduation_culture"],
      ["写毕业致辞并表达感恩", "META", "writing_opinion"],
    ]],
  ]],
];
