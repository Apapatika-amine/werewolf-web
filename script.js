// ====================================
// WEREWOLF - Game Logic & Interactions
// ====================================
'use strict';

// ====================================
// SAFE LOCAL STORAGE
// ====================================

const storage = {
    get(key) {
        try { return localStorage.getItem(key); } catch (e) { return null; }
    },
    set(key, value) {
        try { localStorage.setItem(key, value); } catch (e) { /* ignore */ }
    },
    remove(key) {
        try { localStorage.removeItem(key); } catch (e) { /* ignore */ }
    }
};

// ====================================
// TRANSLATIONS (English / Arabic)
// ====================================

const translations = {
    en: {
        skip_to_content: 'Skip to content',
        page_title: 'Werewolf - Trust No One. Survive The Night.',
        page_description: 'Werewolf - Trust No One. Survive The Night. The ultimate social deduction game of deception, strategy and survival.',
        nav_home: 'Home',
        nav_about: 'About',
        nav_roles: 'Roles',
        nav_rules: 'Rules',
        nav_stats: 'Stats',
        hero_title: 'WEREWOLF',
        hero_tagline: 'Trust No One. Survive The Night.',
        cta_roles: 'Explore Roles',
        cta_about: 'Discover The Game',
        section_about: 'The Game',
        about_title_werewolf: 'What is Werewolf?',
        about_desc_werewolf: 'A thrilling social deduction game where villagers must identify and eliminate werewolves through night and day phases. Trust is your most valuable asset, but paranoia is your greatest enemy.',
        about_title_work: 'How Does It Work?',
        about_desc_work: 'During the day, villagers discuss and vote to eliminate suspected werewolves. At night, werewolves hunt while villagers use their special abilities. The tension builds with each elimination.',
        about_title_villagers: 'Villagers Win By',
        about_desc_villagers: 'Killing all werewolves through strategic voting, protecting your team with special abilities, and uncovering the hidden threats before they destroy you from within.',
        about_title_werewolves: 'Werewolves Win By',
        about_desc_werewolves: 'Eliminating all villagers or achieving a perfect kill at dawn. Work together in secret, coordinate your attacks, and blend in with the unsuspecting villagers.',
        section_roles: 'The Characters',
        random: 'Generate Random Role',
        faction_label: 'Faction:',
        faction_all: 'All',
        faction_villager: 'Villagers',
        faction_specialist: 'Specialists',
        faction_werewolf: 'Werewolves',
        faction_covenant: 'Covenants',
        search_label: 'Find:',
        search_placeholder: 'Find a role...',
        showing_roles: 'Showing:',
        roles_word: 'roles',
        filter_by: 'Filter by:',
        option_all: 'All Roles',
        no_results: 'No roles match your search.',
        view_details: 'View Details',
        no_abilities: 'No Abilities',
        no_abilities_desc: 'This role relies purely on deduction and voting.',
        win_condition_label: 'Win Condition:',
        difficulty_label: 'Difficulty:',
        level: 'Level',
        section_rules: 'Game Rules',
        rule_day: 'Day Phase',
        rule_day_desc: "Villagers wake up to discuss the night's events, share information, and vote on which player to eliminate. Use your abilities wisely to gather intelligence.",
        rule_night: 'Night Phase',
        rule_night_desc: 'The moon rises and werewolves emerge to hunt. Villagers activate their special abilities - Seers can investigate, Doctors save victims, Witches brew potions, and more!',
        rule_voting: 'Voting',
        rule_voting_desc: 'During the day, all players debate and vote to eliminate one player. The game ends when a team is completely eliminated or when conditions are met.',
        rule_elimination: 'Elimination',
        rule_elimination_desc: 'The voted player is eliminated. Werewolves are immediately revealed at elimination to see their true nature.',
        rule_win: 'Winning Conditions',
        rule_win_desc: '<strong>Villagers:</strong> All werewolves eliminated. <strong>Werewolves:</strong> Villagers outnumbered or perfect kill at dawn. <strong>Neutral Roles:</strong> Each has specific win conditions.',
        section_stats: 'Game Statistics',
        stat_roles: 'Unique Roles',
        stat_teams: 'Teams',
        stat_phases: 'Game Phases',
        stat_players: 'Min Players',
        stat_ideal: 'Ideal Players',
        stat_night: 'Night Actions',
        stats_info: 'Each role brings unique abilities that can turn the tide of battle. Study them carefully!',
        abilities: 'Abilities',
        footer_brand: 'WEREWOLF',
        footer_tag: 'The ultimate social deduction experience.',
        footer_nav: 'Navigation',
        footer_about: 'About Werewolf',
        footer_about_text: 'A timeless game of deception, strategy, and survival. Can you identify the impostors among your fellow players?',
        footer_copy: '© 2026 Werewolf Game. All rights reserved.',
        footer_made: 'Created with passion for fantasy gaming enthusiasts.',
        lang_toggle_aria: 'Switch language to Arabic'
    },
    ar: {
        skip_to_content: 'تخطَّ إلى المحتوى',
        page_title: 'المستذئب – لا تثق بأحد. انجُ من الليل.',
        page_description: 'المستذئب – لعبة الاستنتاج الاجتماعي المثالية من الخداع والاستراتيجية والبقاء. لا تثق بأحد، وابقَ حياً حتى الفجر.',
        nav_home: 'الرئيسية',
        nav_about: 'عن اللعبة',
        nav_roles: 'الأدوار',
        nav_rules: 'القواعد',
        nav_stats: 'الإحصائيات',
        hero_title: 'المستذئب',
        hero_tagline: 'لا تثق بأحد. انجُ من الليل.',
        cta_roles: 'استكشف الأدوار',
        cta_about: 'اكتشف اللعبة',
        section_about: 'اللعبة',
        about_title_werewolf: 'ما هي لعبة المستذئب؟',
        about_desc_werewolf: 'لعبة استنتاج اجتماعي مشوّقة يتعيّن على القرويين اكتشاف المستذئبين والقضاء عليهم خلال مرحلتي الليل والنهار. الثقة أغلى ما تملك، لكن الشك قد يكون سلاحك الأمضى.',
        about_title_work: 'كيف تُلعب؟',
        about_desc_work: 'خلال النهار يتناقش القرويون ويصوّتون لإقصاء المشتبه بهم. وفي الليل يخرج المستذئبون للصيد بينما يستخدم القرويون قدراتهم الخاصة. ويتصاعد التوتر مع كل عملية إقصاء.',
        about_title_villagers: 'كيف يفوز القرويون؟',
        about_desc_villagers: 'بالقضاء على جميع المستذئبين من خلال التصويت الاستراتيجي، وحماية الفريق بالقدرات الخاصة، وكشف التهديدات الخفية قبل أن تدمّركم من الداخل.',
        about_title_werewolves: 'كيف يفوز المستذئبون؟',
        about_desc_werewolves: 'بإقصاء جميع القرويين أو تحقيق صيد مثالي عند الفجر. تآمروا في الخفاء، ونسّقوا هجماتكم، وذوبوا بين القرويين الغافلين.',
        section_roles: 'الشخصيات',
        random: 'اختر دوراً عشوائياً',
        faction_label: 'الفئة:',
        faction_all: 'الكل',
        faction_villager: 'القرويون',
        faction_specialist: 'المتخصصون',
        faction_werewolf: 'المستذئبون',
        faction_covenant: 'المواثيق',
        search_label: 'ابحث:',
        search_placeholder: 'ابحث عن دور...',
        showing_roles: 'عرض:',
        roles_word: 'دوراً',
        filter_by: 'تصفية حسب:',
        option_all: 'جميع الأدوار',
        no_results: 'لا توجد أدوار تطابق بحثك.',
        view_details: 'عرض التفاصيل',
        no_abilities: 'بلا قدرات',
        no_abilities_desc: 'يعتمد هذا الدور على الاستنتاج والتصويت فحسب.',
        win_condition_label: 'شرط الفوز:',
        difficulty_label: 'الصعوبة:',
        level: 'المستوى',
        section_rules: 'قواعد اللعبة',
        rule_day: 'مرحلة النهار',
        rule_day_desc: 'يستيقظ القرويون لمناقشة أحداث الليل وتبادل المعلومات والتصويت على اللاعب الذي سيُقصى. استخدموا قدراتكم بحكمة لجمع الأدلة.',
        rule_night: 'مرحلة الليل',
        rule_night_desc: 'يطلع القمر ويخرج المستذئبون للصيد. يفعّل القرويون قدراتهم الخاصة: العرّاف يتحقق، والطبيب ينقذ، والساحرة تُحضّر الجرعات، وغيرهم الكثير!',
        rule_voting: 'التصويت',
        rule_voting_desc: 'خلال النهار يتحاور جميع اللاعبين ويصوّتون لإقصاء لاعب واحد. تنتهي اللعبة عند القضاء على أحد الفريقين أو تحقق شروط الفوز.',
        rule_elimination: 'الإقصاء',
        rule_elimination_desc: 'يُقصى اللاعب الذي حصل على أكبر عدد من الأصوات، وتُكشف هوية المستذئبين فور إقصائهم ليتّضح أمرهم.',
        rule_win: 'شروط الفوز',
        rule_win_desc: '<strong>القرويون:</strong> القضاء على جميع المستذئبين. <strong>المستذئبون:</strong> أن يتجاوز عددهم عدد القرويين أو تحقيق صيد مثالي عند الفجر. <strong>الأدوار المحايدة:</strong> لكل منها شروط فوز خاصة.',
        section_stats: 'إحصائيات اللعبة',
        stat_roles: 'أدوار فريدة',
        stat_teams: 'فرق',
        stat_phases: 'مراحل اللعبة',
        stat_players: 'أقل عدد لاعبين',
        stat_ideal: 'العدد المثالي للاعبين',
        stat_night: 'إجراءات ليلية',
        stats_info: 'لكل دور قدرات فريدة قد تقلب موازين المعركة. ادرسوها بعناية!',
        abilities: 'القدرات',
        footer_brand: 'المستذئب',
        footer_tag: 'التجربة الأمثل للاستنتاج الاجتماعي.',
        footer_nav: 'التنقل',
        footer_about: 'عن اللعبة',
        footer_about_text: 'لعبة خالدة من الخداع والاستراتيجية والبقاء. هل تستطيع كشف المتسللين بين رفاقك؟',
        footer_copy: '© 2026 لعبة المستذئب. جميع الحقوق محفوظة.',
        footer_made: 'صُنعت بشغف لعشّاق ألعاب الفانتازيا.',
        lang_toggle_aria: 'Switch language to English'
    }
};

let currentLang = storage.get('lang') === 'ar' ? 'ar' : 'en';

function t(key) {
    const dict = translations[currentLang] || translations.en;
    return dict[key] ?? translations.en[key] ?? key;
}

// ====================================
// ROLE DATA
// ====================================

const gameRoles = [
    // Villagers
    {
        id: 'villager',
        category: 'villager',
        team: 'villager',
        name: 'Villager',
        icon: '🌾',
        description: 'A peaceful villager who wants to build a thriving community.',
        abilities: [],
        winCondition: 'Defeat the werewolves and covenants',
        difficulty: 1,
        details: 'The foundation of the village. No special powers, but your vote and deduction skills are vital to the team.'
    },
    {
        id: 'seer',
        category: 'specialist',
        team: 'villager',
        name: 'Seer',
        icon: '👁️',
        description: 'Can inspect any player each night to see if they are a werewolf or not.',
        abilities: ['night_inspection'],
        winCondition: 'Defeat the werewolves and covenants',
        difficulty: 3,
        details: 'The Seer carries the heaviest burden of knowledge - seeing the truth while the village around them may not believe.'
    },
    {
        id: 'witch',
        category: 'specialist',
        team: 'villager',
        name: 'Witch',
        icon: '🧙',
        description: 'Can use a potion to heal any player or poison a werewolf each night.',
        abilities: ['heal', 'poison'],
        winCondition: 'Defeat the werewolves and covenants',
        difficulty: 2,
        details: 'The Witch holds the power of life and death in a single brew - healing allies or striking at wolves in the dark.'
    },
    {
        id: 'hunter',
        category: 'specialist',
        team: 'villager',
        name: 'Hunter',
        icon: '🏹',
        description: 'Can be shot by werewolves, but shoots back once they die.',
        abilities: ['revenge_shot'],
        winCondition: 'Defeat the werewolves and covenants',
        difficulty: 3,
        details: 'The Hunter never truly dies. Their final arrow strikes back at the wolf that took them down.'
    },
    {
        id: 'doctor',
        category: 'specialist',
        team: 'villager',
        name: 'Doctor',
        icon: '⚕️',
        description: 'Can heal one player per night to save them from being shot.',
        abilities: ['night_heal'],
        winCondition: 'Defeat the werewolves and covenants',
        difficulty: 2,
        details: 'The Doctor fights blind - saving the wrong player at the wrong time can doom the whole village.'
    },
    {
        id: 'madman',
        category: 'specialist',
        team: 'villager',
        name: 'Madman',
        icon: '🎭',
        description: 'Can claim a player is a villager during day to make them safe.',
        abilities: ['claim'],
        winCondition: 'Defeat the werewolves and covenants',
        difficulty: 4,
        details: 'The Madman weaponises deception itself - a wild claim that can save an innocent or frame the innocent.'
    },
    {
        id: 'bodyguard',
        category: 'specialist',
        team: 'villager',
        name: 'Bodyguard',
        icon: '🛡️',
        description: 'Can protect any player from being shot or lynched each night.',
        abilities: ['protect'],
        winCondition: 'Defeat the werewolves and covenants',
        difficulty: 3,
        details: 'The Bodyguard guards the guarded - one wrong choice and the village loses its shield.'
    },
    {
        id: 'prophet',
        category: 'specialist',
        team: 'villager',
        name: 'Prophet',
        icon: '✨',
        description: 'Can see all roles during the game, one at a time.',
        abilities: ['reveal_all'],
        winCondition: 'Defeat the werewolves and covenants',
        difficulty: 4,
        details: 'The Prophet glimpses the hidden world - though seeing one role at a time can be just enough to change fate.'
    },

    // Werewolves
    {
        id: 'werewolf',
        category: 'werewolf',
        team: 'werewolf',
        name: 'Werewolf',
        icon: '🐺',
        description: 'Secretly works with other werewolves to hunt down villagers.',
        abilities: ['night_attack'],
        winCondition: 'Kill all non-werewolf players',
        difficulty: 2,
        details: 'The Wolf leads the hunt in secret - striking when the village is weakest and the moon is high.'
    },
    {
        id: 'wolf_knight',
        category: 'werewolf',
        team: 'werewolf',
        name: 'Wolf Knight',
        icon: '🗡️',
        description: 'A werewolf with a secret weapon that can be used once per day.',
        abilities: ['secret_weapon'],
        winCondition: 'Kill all non-werewolf players',
        difficulty: 3,
        details: 'The Wolf Knight carries a blade of old magic - one swing that can turn the tide of any battle.'
    },
    {
        id: 'coven_berserker',
        category: 'werewolf',
        team: 'werewolf',
        name: 'Coven Berserker',
        icon: '🔥',
        description: 'A werewolf who gets stronger as they attack more.',
        abilities: ['berserk'],
        winCondition: 'Kill all non-werewolf players',
        difficulty: 3,
        details: 'The Berserker grows more ferocious with every kill - a spiral of fury that even the village cannot contain.'
    },

    // Covenants
    {
        id: 'covenant',
        category: 'covenant',
        team: 'covenant',
        name: 'Covenant',
        icon: '🌙',
        description: 'Can be killed to reveal its true identity.',
        abilities: ['hidden_identity'],
        winCondition: 'Kill villagers and specialists',
        difficulty: 1,
        details: 'The Covenant walks between worlds - its death reveals the truth the village hoped to hide.'
    },
    {
        id: 'coven_ambush',
        category: 'covenant',
        team: 'covenant',
        name: 'Coven Ambush',
        icon: '🎯',
        description: 'A special covenant that can be targeted by werewolves.',
        abilities: ['ambush_target'],
        winCondition: 'Kill villagers and specialists',
        difficulty: 2,
        details: 'The Ambush waits in the shadows - the perfect mark for a wolf that strikes from nowhere.'
    },
    {
        id: 'coven_witchfinder',
        category: 'covenant',
        team: 'covenant',
        name: 'Witchfinder',
        icon: '🔮',
        description: 'Can use a potion to poison any player during the day.',
        abilities: ['day_poison'],
        winCondition: 'Kill villagers and specialists',
        difficulty: 3,
        details: 'The Witchfinder walks among the village by day, slipping poison into the well of trust itself.'
    },

    // Special villagers
    {
        id: 'coven_guardian',
        category: 'villager',
        team: 'villager',
        name: 'Guardian',
        icon: '🛡️',
        description: 'A special villager who can protect one player each night.',
        abilities: ['night_protect'],
        winCondition: 'Defeat the werewolves and covenants',
        difficulty: 3,
        details: 'The Guardian stands between life and death - guarding the innocent through the darkest nights.'
    },
    {
        id: 'coven_seer_killer',
        category: 'villager',
        team: 'villager',
        name: 'Seer Killer',
        icon: '🔦',
        description: "A special villager who can reveal one's identity.",
        abilities: ['reveal_identity'],
        winCondition: 'Defeat the werewolves and covenants',
        difficulty: 4,
        details: 'The Seer Killer walks a razor edge - exposing the truth can save the village or start a hunt on the innocent.'
    },
    {
        id: 'coven_werewolf_killer',
        category: 'villager',
        team: 'villager',
        name: 'Werewolf Killer',
        icon: '⚔️',
        description: 'A special villager who can hunt one werewolf each night.',
        abilities: ['night_hunt'],
        winCondition: 'Defeat the werewolves and covenants',
        difficulty: 4,
        details: "The Werewolf Killer is the village's answer to the moon - striking at wolves when the night is darkest."
    },
    {
        id: 'coven_vampire_killer',
        category: 'villager',
        team: 'villager',
        name: 'Vampire Killer',
        icon: '🧛‍♂️',
        description: 'A special villager who can kill one vampire each night.',
        abilities: ['night_kill'],
        winCondition: 'Defeat the werewolves and covenants',
        difficulty: 4,
        details: 'The Vampire Killer keeps the shadows at bay - a hunter sworn to cleanse the night of unnatural threats.'
    },
    {
        id: 'coven_wolf_killer',
        category: 'villager',
        team: 'villager',
        name: 'Wolf Killer',
        icon: '🐾',
        description: 'A special villager who can hunt one werewolf each night.',
        abilities: ['night_hunt'],
        winCondition: 'Defeat the werewolves and covenants',
        difficulty: 4,
        details: 'The Wolf Killer carries the same ancient oath the wolves once broke - hunting the beast within the village.'
    }
];

// Ability information (English)
const abilityInfo = {
    night_inspection: {
        name: 'Night Inspection',
        description: 'Inspect any player each night to learn if they are a werewolf.'
    },
    heal: {
        name: 'Heal Potion',
        description: 'Brew a potion to heal any player during the night.'
    },
    poison: {
        name: 'Poison Potion',
        description: 'Brew a potion to poison a werewolf during the night.'
    },
    revenge_shot: {
        name: 'Revenge Shot',
        description: 'When the Hunter is eliminated, they immediately shoot back at whoever eliminated them.'
    },
    night_heal: {
        name: 'Night Healing',
        description: 'Heal one player during the night to protect them from the wolf attack.'
    },
    claim: {
        name: 'Claim Identity',
        description: 'Claim during the day that another player is a villager to make them safe.'
    },
    protect: {
        name: 'Protect Player',
        description: 'Protect a player from being shot or lynched during the night.'
    },
    reveal_all: {
        name: 'Reveal All Roles',
        description: 'See the true role of any player during the game.'
    },
    hidden_identity: {
        name: 'Hidden Identity',
        description: "The Covenant's true nature stays hidden until it is eliminated."
    },
    secret_weapon: {
        name: 'Secret Weapon',
        description: "Use the Wolf Knight's secret weapon once per day to eliminate a target."
    },
    ambush_target: {
        name: 'Ambush Target',
        description: 'Designate a target that the werewolves can hunt during the night.'
    },
    berserk: {
        name: 'Berserk Mode',
        description: 'The Berserker deals stronger attacks the more players they eliminate.'
    },
    day_poison: {
        name: 'Day Poison',
        description: 'Poison any player during the day to weaken or eliminate them.'
    },
    night_protect: {
        name: 'Night Protection',
        description: 'Protect a chosen player from night attacks.'
    },
    reveal_identity: {
        name: 'Reveal Identity',
        description: 'Reveal the true identity of any player during the night.'
    },
    night_hunt: {
        name: 'Night Hunt',
        description: 'Hunt and eliminate a werewolf during the night.'
    },
    night_kill: {
        name: 'Vampire Slaying',
        description: 'Strike down a vampire during the night.'
    },
    night_attack: {
        name: 'Night Attack',
        description: 'Join the pack each night to choose a villager to hunt.'
    }
};

const categoryLabels = {
    villager: 'Villager',
    specialist: 'Specialist',
    werewolf: 'Werewolf',
    covenant: 'Covenant'
};

const teamLabels = {
    villager: 'Villager',
    werewolf: 'Werewolf',
    covenant: 'Covenant',
    neutral: 'Neutral'
};

// Arabic display data for teams, roles (name, description, win condition, details) and abilities
const teamArabic = {
    villager: 'قروي',
    werewolf: 'مستذئب',
    covenant: 'ميثاق',
    neutral: 'محايد'
};

const categoryArabic = {
    villager: 'قروي',
    specialist: 'متخصص',
    werewolf: 'مستذئب',
    covenant: 'ميثاق'
};

const roleArabic = {
    villager: {
        name: 'القروي',
        description: 'قروي مسالم يسعى لبناء مجتمع مزدهر.',
        winCondition: 'القضاء على المستذئبين والمواثيق',
        details: 'أساس القرية. لا يملك قدرات خاصة، لكن صوته ومهارته في الاستنتاج لا غنى عنهما للفريق.'
    },
    seer: {
        name: 'العرّاف',
        description: 'يفحص أي لاعب كل ليلة ليعرف إن كان مستذئباً أم لا.',
        winCondition: 'القضاء على المستذئبين والمواثيق',
        details: 'يحمل العرّاف أثقل عبء: يرى الحقيقة بينما قد لا يصدّقه أهل القرية.'
    },
    witch: {
        name: 'الساحرة',
        description: 'تستخدم جرعة لشفاء أي لاعب أو تسميم مستذئب كل ليلة.',
        winCondition: 'القضاء على المستذئبين والمواثيق',
        details: 'بيد الساحرة سلطة الحياة والموت في جرعة واحدة: تشفي الحلفاء أو تضرب الذئاب في الظلام.'
    },
    hunter: {
        name: 'الصياد',
        description: 'قد يقتله المستذئبون، لكنه يردّ عليهم بسهم أخير عند موته.',
        winCondition: 'القضاء على المستذئبين والمواثيق',
        details: 'الصياد لا يموت عبثاً؛ فسهمه الأخير يصيب من أسقطه.'
    },
    doctor: {
        name: 'الطبيب',
        description: 'يعالج لاعباً واحداً كل ليلة ليحميه من هجوم المستذئبين.',
        winCondition: 'القضاء على المستذئبين والمواثيق',
        details: 'يقاتل الطبيب دون أن يرى؛ إنقاذ اللاعب الخطأ في الوقت الخطأ قد يحكم على القرية بالفناء.'
    },
    madman: {
        name: 'المجنون',
        description: 'يستطيع خلال النهار أن يدّعي أن لاعباً ما قروي ليجعله في مأمن.',
        winCondition: 'القضاء على المستذئبين والمواثيق',
        details: 'المجنون يوظّف الخداع نفسه سلاحاً؛ ادعاء جريء قد ينقذ بريئاً أو يورّط بريئاً.'
    },
    bodyguard: {
        name: 'الحارس الشخصي',
        description: 'يحمي أي لاعب من القتل أو الإعدام كل ليلة.',
        winCondition: 'القضاء على المستذئبين والمواثيق',
        details: 'يحرس الحارس من يحرس؛ اختيار خاطئ واحد يكفي لتفقد القرية درعها.'
    },
    prophet: {
        name: 'النبي',
        description: 'يستطيع رؤية جميع الأدوار خلال اللعبة، دوراً تلو الآخر.',
        winCondition: 'القضاء على المستذئبين والمواثيق',
        details: 'يلقي النبي نظرة على العالم الخفي؛ ورؤية دور واحد في كل مرة قد تكون كافية لتغيير القدر.'
    },
    werewolf: {
        name: 'المستذئب',
        description: 'يتعاون سراً مع بقية المستذئبين لاصطياد القرويين.',
        winCondition: 'القضاء على جميع اللاعبين من غير المستذئبين',
        details: 'يقود الذئب الصيد في الخفاء؛ يضرب حين تكون القرية في أضعف حالاتها والقمر في كبده.'
    },
    wolf_knight: {
        name: 'فارس المستذئبين',
        description: 'مستذئب يملك سلاحاً سرياً يمكن استخدامه مرة واحدة في اليوم.',
        winCondition: 'القضاء على جميع اللاعبين من غير المستذئبين',
        details: 'يحمل فارس المستذئبين نصل سحر قديم؛ ضربة واحدة قد تقلب مجرى المعركة.'
    },
    coven_berserker: {
        name: 'المستذئب الشرِس',
        description: 'مستذئب يزداد قوة كلما ازدادت هجماته.',
        winCondition: 'القضاء على جميع اللاعبين من غير المستذئبين',
        details: 'يزداد الشرِس ضراوة مع كل ضحية؛ دوامة غضب لا تستطيع القرية احتواءها.'
    },
    covenant: {
        name: 'الميثاق',
        description: 'يمكن قتله لتُكشف هويته الحقيقية.',
        winCondition: 'القضاء على القرويين والمتخصصين',
        details: 'يسير الميثاق بين عالمين؛ وموته يكشف الحقيقة التي كانت القرية تأمل إخفاءها.'
    },
    coven_ambush: {
        name: 'كمين الميثاق',
        description: 'ميثاق خاص يمكن أن يكون هدفاً لهجوم المستذئبين.',
        winCondition: 'القضاء على القرويين والمتخصصين',
        details: 'ينتظر الكمين في الظلال؛ هدف مثالي لذئب يهجم من حيث لا يُرى.'
    },
    coven_witchfinder: {
        name: 'مفتّش الساحرات',
        description: 'يستخدم جرعة لتسميم أي لاعب خلال النهار.',
        winCondition: 'القضاء على القرويين والمتخصصين',
        details: 'يجول مفتّش الساحرات بين القرويين نهاراً، ويسكب السم في بئر الثقة ذاته.'
    },
    coven_guardian: {
        name: 'الوصي',
        description: 'قروي خاص يستطيع حماية لاعب واحد كل ليلة.',
        winCondition: 'القضاء على المستذئبين والمواثيق',
        details: 'يقف الوصي بين الحياة والموت؛ يحمي الأبرياء في أحلك الليالي.'
    },
    coven_seer_killer: {
        name: 'قاتل العرّاف',
        description: 'قروي خاص يستطيع كشف هوية لاعب.',
        winCondition: 'القضاء على المستذئبين والمواثيق',
        details: 'يسير قاتل العرّاف على حافة النصل؛ فكشف الحقيقة قد ينقذ القرية أو يطلق مطاردة ضد الأبرياء.'
    },
    coven_werewolf_killer: {
        name: 'قاتل المستذئبين',
        description: 'قروي خاص يستطيع اصطياد مستذئب واحد كل ليلة.',
        winCondition: 'القضاء على المستذئبين والمواثيق',
        details: 'قاتل المستذئبين هو ردّ القرية على القمر؛ يضرب الذئاب في أحلك الليالي.'
    },
    coven_vampire_killer: {
        name: 'قاتل مصاصي الدماء',
        description: 'قروي خاص يستطيع قتل مصاص دماء واحد كل ليلة.',
        winCondition: 'القضاء على المستذئبين والمواثيق',
        details: 'يبقي قاتل مصاصي الدماء الظلال بعيدة؛ صياد أقسم على تطهير الليل من كل ما هو غريب.'
    },
    coven_wolf_killer: {
        name: 'صائد الذئاب',
        description: 'قروي خاص يستطيع اصطياد مستذئب واحد كل ليلة.',
        winCondition: 'القضاء على المستذئبين والمواثيق',
        details: 'يحمل صائد الذئاب القسم القديم ذاته الذي نكثته الذئاب يوماً؛ يطارد الوحش الكامن في القرية.'
    }
};

const abilityArabic = {
    night_inspection: { name: 'الفحص الليلي', description: 'افحص أي لاعب كل ليلة لتعرف إن كان مستذئباً.' },
    heal: { name: 'جرعة الشفاء', description: 'حضّر جرعة لشفاء أي لاعب خلال الليل.' },
    poison: { name: 'جرعة السم', description: 'حضّر جرعة لتسميم مستذئب خلال الليل.' },
    revenge_shot: { name: 'طلقة الانتقام', description: 'عند إقصاء الصياد يطلق النار فوراً على من هاجمه.' },
    night_heal: { name: 'العلاج الليلي', description: 'عالج لاعباً خلال الليل لحمايته من هجوم الذئاب.' },
    claim: { name: 'ادعاء الهوية', description: 'ادّعِ خلال النهار أن لاعباً آخر قروي ليجعله في مأمن.' },
    protect: { name: 'حماية لاعب', description: 'احمِ لاعباً من القتل أو الإعدام خلال الليل.' },
    reveal_all: { name: 'كشف الأدوار', description: 'انظر إلى الدور الحقيقي لأي لاعب خلال اللعبة.' },
    hidden_identity: { name: 'هوية خفية', description: 'تبقى حقيقة الميثاق مخفية حتى إقصائه.' },
    secret_weapon: { name: 'السلاح السري', description: 'استخدم سلاح فارس المستذئبين السري مرة واحدة يومياً للقضاء على هدف.' },
    ambush_target: { name: 'هدف الكمين', description: 'حدّد هدفاً يستطيع المستذئبون اصطياده خلال الليل.' },
    berserk: { name: 'وضع الشراسة', description: 'يزداد ضرر الشرِس مع كل لاعب يقضي عليه.' },
    day_poison: { name: 'السم النهاري', description: 'سمّم أي لاعب خلال النهار لإضعافه أو القضاء عليه.' },
    night_protect: { name: 'الحماية الليلية', description: 'احمِ لاعباً مختاراً من هجمات الليل.' },
    reveal_identity: { name: 'كشف الهوية', description: 'اكشف الهوية الحقيقية لأي لاعب خلال الليل.' },
    night_hunt: { name: 'الصيد الليلي', description: 'اصطد مستذئباً وأقصِه خلال الليل.' },
    night_kill: { name: 'قتل مصاص الدماء', description: 'اقضِ على مصاص دماء خلال الليل.' },
    night_attack: { name: 'الهجوم الليلي', description: 'انضم إلى القطيع كل ليلة لاختيار قروي لاصطياده.' }
};

// ====================================
// LOCALIZATION HELPERS
// ====================================

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function roleText(role) {
    const ar = currentLang === 'ar' ? roleArabic[role.id] : null;
    return {
        name: (ar && ar.name) || role.name,
        description: (ar && ar.description) || role.description,
        winCondition: (ar && ar.winCondition) || role.winCondition,
        details: (ar && ar.details) || role.details
    };
}

function abilityText(key) {
    const base = abilityInfo[key] || { name: key, description: 'A mysterious ability shrouded in legend.' };
    const ar = currentLang === 'ar' ? abilityArabic[key] : null;
    return {
        name: (ar && ar.name) || base.name,
        description: (ar && ar.description) || base.description
    };
}

function teamLabel(team) {
    if (currentLang === 'ar') return teamArabic[team] || teamArabic.neutral;
    return teamLabels[team] || teamLabels.neutral;
}

function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const value = t(el.getAttribute('data-i18n'));
        if (el.tagName === 'INPUT') {
            el.setAttribute('placeholder', value);
            return;
        }
        const icon = el.querySelector(':scope > .btn-icon');
        if (icon) {
            // Keep the decorative icon, replace only the label.
            el.querySelectorAll(':scope > :not(.btn-icon)').forEach(node => node.remove());
            // Remove stray text nodes as well.
            Array.from(el.childNodes).forEach(node => {
                if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) node.remove();
            });
            el.appendChild(document.createTextNode(value));
        } else if (/<(strong|em|br)\b/i.test(value)) {
            el.innerHTML = value;
        } else {
            el.textContent = value;
        }
    });
}

function updateDocumentMeta() {
    document.title = t('page_title');
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('page_description'));
}

function updateLangToggleLabel() {
    const toggleBtn = document.querySelector('#langToggle');
    if (!toggleBtn) return;
    const targetLang = currentLang === 'ar' ? 'en' : 'ar';
    toggleBtn.textContent = targetLang === 'ar' ? 'العربية' : 'English';
    toggleBtn.setAttribute('lang', targetLang);
    toggleBtn.setAttribute('aria-label', t('lang_toggle_aria'));
}

// ====================================
// ROLE ART (generated SVG data URIs, cached)
// ====================================

const artCache = new Map();

function generateRoleArt(role) {
    if (artCache.has(role.id)) return artCache.get(role.id);

    const palettes = {
        villager: ['#2C5F8A', '#4A7BA8'],
        werewolf: ['#1a1a1a', '#6B7280'],
        specialist: ['#B51F36', '#E53A52'],
        covenant: ['#3A2A4F', '#54367C']
    };
    const colors = palettes[role.category] || palettes.villager;
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'>
        <defs>
            <radialGradient id='bg' cx='50%' cy='40%' r='70%'>
                <stop offset='0%' stop-color='${colors[1]}' stop-opacity='0.9' />
                <stop offset='100%' stop-color='${colors[0]}' stop-opacity='0.95' />
            </radialGradient>
        </defs>
        <rect width='200' height='200' fill='url(#bg)' />
        <circle cx='100' cy='95' r='52' fill='none' stroke='rgba(216,220,232,0.35)' stroke-width='2' />
        <circle cx='100' cy='95' r='40' fill='none' stroke='rgba(216,220,232,0.2)' stroke-width='1.5' />
        <text x='100' y='100' font-size='90' text-anchor='middle' dominant-baseline='central'>${role.icon}</text>
    </svg>`;

    const art = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    artCache.set(role.id, art);
    return art;
}

// ====================================
// STATE & CARD RENDERING
// ====================================

const state = {
    category: 'all',
    search: '',
    flipped: new Set()
};

let cardById = new Map();
const cardSearchIndex = new Map();

function normalizeText(value) {
    return String(value)
        .toLowerCase()
        .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // Arabic diacritics & tatweel
        .replace(/[أإآ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .trim();
}

function buildSearchIndex() {
    cardSearchIndex.clear();
    gameRoles.forEach(role => {
        const ar = roleArabic[role.id] || {};
        const parts = [
            role.id, role.name, role.description, role.details, role.winCondition,
            role.category, role.team, role.difficulty, categoryLabels[role.category],
            teamLabels[role.team], ar.name, ar.description, ar.details, ar.winCondition
        ];
        role.abilities.forEach(key => {
            const base = abilityInfo[key];
            const arabic = abilityArabic[key];
            if (base) parts.push(base.name, base.description);
            if (arabic) parts.push(arabic.name, arabic.description);
        });
        cardSearchIndex.set(role.id, normalizeText(parts.filter(Boolean).join(' ')));
    });
}

function generateCards() {
    const grid = document.querySelector('#rolesGrid');
    if (!grid) return;

    // Remember which cards are flipped so a language switch keeps them open.
    state.flipped = new Set(
        Array.from(grid.querySelectorAll('.role-card-container.flipped')).map(card => card.dataset.id)
    );

    const fragment = document.createDocumentFragment();
    cardById = new Map();

    gameRoles.forEach((role, index) => {
        const txt = roleText(role);
        const card = document.createElement('div');
        card.className = 'role-card-container';
        card.dataset.category = role.category;
        card.dataset.id = role.id;
        card.tabIndex = 0;
        card.style.animationDelay = `${Math.min(index * 0.05, 0.8)}s`;

        const primaryAbility = role.abilities.length ? abilityText(role.abilities[0]) : null;
        const abilityBlock = primaryAbility
            ? `<div class="card-back-ability">
                    <h4 class="card-back-ability-title">${escapeHtml(primaryAbility.name)}</h4>
                    <p class="card-back-ability-text">${escapeHtml(primaryAbility.description)}</p>
                </div>`
            : `<div class="card-back-ability">
                    <h4 class="card-back-ability-title">${escapeHtml(t('no_abilities'))}</h4>
                    <p class="card-back-ability-text">${escapeHtml(t('no_abilities_desc'))}</p>
                </div>`;

        card.innerHTML = `
            <div class="role-card-inner">
                <div class="role-card-front">
                    <div class="card-art" aria-hidden="true"></div>
                    <div class="card-front-content">
                        <div class="card-front-icon" aria-hidden="true">${role.icon}</div>
                        <div class="card-front-title">${escapeHtml(txt.name)}</div>
                        <div class="card-front-subtitle">${escapeHtml(teamLabel(role.team))}</div>
                        <button class="card-details-btn" type="button" data-id="${role.id}">${escapeHtml(t('view_details'))}</button>
                    </div>
                </div>
                <div class="role-card-back" aria-hidden="true">
                    <div class="card-back-icon" aria-hidden="true">${role.icon}</div>
                    <h3 class="card-back-title">${escapeHtml(txt.name)}</h3>
                    <p class="card-back-subtitle">${escapeHtml(txt.description)}</p>
                    ${abilityBlock}
                    <div class="card-back-win">
                        <h4 class="card-back-win-title">${escapeHtml(t('win_condition_label'))}</h4>
                        <p class="card-back-win-text">${escapeHtml(txt.winCondition)}</p>
                    </div>
                    <div class="card-back-difficulty">
                        <span aria-hidden="true">⚔️</span>
                        <span>${escapeHtml(t('difficulty_label'))}</span>
                        <div class="difficulty-bar" aria-hidden="true"><div class="difficulty-fill" style="width: ${Math.max(20, (role.difficulty / 5) * 100)}%"></div></div>
                        <span>${role.difficulty}/5</span>
                    </div>
                </div>
            </div>`;

        // Set the generated SVG art through CSSOM so quoting never breaks.
        card.style.setProperty('--role-art', generateRoleArt(role));

        if (state.flipped.has(role.id)) {
            card.classList.add('flipped');
            const front = card.querySelector('.role-card-front');
            const back = card.querySelector('.role-card-back');
            if (front) front.setAttribute('aria-hidden', 'true');
            if (back) back.setAttribute('aria-hidden', 'false');
        }

        cardById.set(role.id, card);
        fragment.appendChild(card);
    });

    grid.replaceChildren(fragment);
    applyFilters();
}

function toggleCard(card) {
    const flipped = card.classList.toggle('flipped');
    const id = card.dataset.id;

    if (flipped) {
        state.flipped.add(id);
        resetTilt(card);
    } else {
        state.flipped.delete(id);
    }

    const front = card.querySelector('.role-card-front');
    const back = card.querySelector('.role-card-back');
    if (front) front.setAttribute('aria-hidden', flipped ? 'true' : 'false');
    if (back) back.setAttribute('aria-hidden', flipped ? 'false' : 'true');

    if (flipped) playSoundEffect('card_flip');
}

// ---- 3D tilt (rAF-throttled, delegated, pointer devices only) ----
let tiltCard = null;
let tiltRaf = 0;
let lastPointer = { x: 0, y: 0 };

function resetTilt(card) {
    if (!card) return;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
}

function setupCardInteractions() {
    const grid = document.querySelector('#rolesGrid');
    if (!grid) return;

    grid.addEventListener('click', function (e) {
        const detailsBtn = e.target.closest('.card-details-btn');
        if (detailsBtn) {
            openModal(detailsBtn.dataset.id);
            return;
        }
        const card = e.target.closest('.role-card-container');
        if (card) toggleCard(card);
    });

    grid.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        if (e.target.closest('.card-details-btn')) return; // Native button activation.
        const card = e.target.closest('.role-card-container');
        if (card && e.target === card) {
            e.preventDefault();
            toggleCard(card);
        }
    });

    grid.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        const card = e.target.closest('.role-card-container');
        if (!card || card.classList.contains('flipped')) {
            if (tiltCard) resetTilt(tiltCard);
            tiltCard = null;
            return;
        }
        if (tiltCard && tiltCard !== card) resetTilt(tiltCard);
        tiltCard = card;
        lastPointer = { x: e.clientX, y: e.clientY };

        if (tiltRaf) return;
        tiltRaf = requestAnimationFrame(function () {
            tiltRaf = 0;
            if (!tiltCard || tiltCard.classList.contains('flipped')) return;
            const rect = tiltCard.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const x = (lastPointer.x - rect.left) / rect.width - 0.5;
            const y = (lastPointer.y - rect.top) / rect.height - 0.5;
            tiltCard.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
            tiltCard.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
        });
    });

    grid.addEventListener('pointerout', function (e) {
        const card = e.target.closest('.role-card-container');
        if (!card) return;
        if (e.relatedTarget && card.contains(e.relatedTarget)) return;
        resetTilt(card);
        if (tiltCard === card) tiltCard = null;
    });
}

// ====================================
// FILTERS & SEARCH
// ====================================

function updateRoleCounter(visible) {
    const counter = document.querySelector('#roleCount');
    const total = document.querySelector('#totalRoles');
    if (counter) counter.textContent = visible;
    if (total) total.textContent = gameRoles.length;
}

function applyFilters() {
    const term = normalizeText(state.search);
    let visibleCount = 0;

    cardById.forEach((card, id) => {
        const matchesCategory = state.category === 'all' || card.dataset.category === state.category;
        const matchesSearch = !term || (cardSearchIndex.get(id) || '').includes(term);
        const show = matchesCategory && matchesSearch;
        card.classList.toggle('is-hidden', !show);
        if (show) visibleCount++;
    });

    updateRoleCounter(visibleCount);

    const noResults = document.querySelector('#noResults');
    if (noResults) noResults.hidden = visibleCount !== 0;
}

function setCategory(category, options) {
    const select = document.querySelector('#roleFilter');
    const valid = category === 'all' || ['villager', 'specialist', 'werewolf', 'covenant'].includes(category);
    state.category = valid ? category : 'all';

    document.querySelectorAll('.filter-btn').forEach(btn => {
        const active = btn.dataset.category === state.category;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (select && select.value !== state.category) select.value = state.category;

    applyFilters();
    if (options && options.sound) playSoundEffect('filter_click');
}

function setupFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    const select = document.querySelector('#roleFilter');
    const searchInput = document.querySelector('#roleSearch');

    buttons.forEach(button => {
        button.addEventListener('click', function () {
            setCategory(this.dataset.category, { sound: true });
        });
    });

    if (select) {
        select.addEventListener('change', function () {
            setCategory(this.value, { sound: true });
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', function () {
            state.search = this.value;
            applyFilters();
        });
    }
}

// ====================================
// MODAL SYSTEM
// ====================================

let lastFocusedElement = null;

function isModalOpen() {
    const overlay = document.querySelector('#roleModal');
    return !!(overlay && overlay.classList.contains('active'));
}

function initializeModal() {
    const modalOverlay = document.querySelector('#roleModal');
    const modalClose = document.querySelector('#modalClose');

    if (modalOverlay) {
        modalOverlay.addEventListener('click', function (e) {
            if (e.target === modalOverlay) closeModal();
        });
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    document.addEventListener('keydown', function (e) {
        if (!isModalOpen()) return;

        if (e.key === 'Escape') {
            e.preventDefault();
            closeModal();
            return;
        }

        if (e.key === 'Tab') {
            const overlay = document.querySelector('#roleModal');
            if (!overlay) return;
            const focusable = overlay.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (e.shiftKey && (document.activeElement === first || !overlay.contains(document.activeElement))) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    });
}

function openModal(roleId) {
    const overlay = document.querySelector('#roleModal');
    const role = gameRoles.find(r => r.id === roleId);

    if (!overlay || !role) return;

    const txt = roleText(role);

    const modalImage = document.querySelector('#modalRoleImage');
    const modalName = document.querySelector('#modalRoleName');
    const modalBadge = document.querySelector('#modalTeamBadge');
    const modalAbilityTitle = document.querySelector('#modalAbilityTitle');
    const modalAbilityDesc = document.querySelector('#modalRoleDesc');
    const modalWinCond = document.querySelector('#modalWinCond');
    const modalDifficulty = document.querySelector('#modalDifficulty');
    const modalDetails = document.querySelector('#modalRoleDetails');

    if (modalImage) modalImage.style.backgroundImage = generateRoleArt(role);
    if (modalName) modalName.textContent = txt.name;
    if (modalBadge) {
        modalBadge.textContent = teamLabel(role.team);
        modalBadge.className = `modal-team-badge ${role.team}`;
    }
    if (modalAbilityTitle) modalAbilityTitle.textContent = t('abilities');
    if (modalAbilityDesc) modalAbilityDesc.textContent = txt.description;
    if (modalWinCond) modalWinCond.textContent = txt.winCondition;
    if (modalDifficulty) modalDifficulty.textContent = `${t('level')} ${role.difficulty} / 5`;

    if (modalDetails) {
        let html = `<p>${escapeHtml(txt.details)}</p>`;
        if (role.abilities.length) {
            const items = role.abilities.map(key => {
                const ab = abilityText(key);
                return `<li><strong>${escapeHtml(ab.name)}</strong> — ${escapeHtml(ab.description)}</li>`;
            }).join('');
            html += `<div class="modal-abilities"><h3>${escapeHtml(t('abilities'))}</h3><ul>${items}</ul></div>`;
        } else {
            html += `<p class="modal-no-abilities">${escapeHtml(t('no_abilities_desc'))}</p>`;
        }
        modalDetails.innerHTML = html;
    }

    lastFocusedElement = document.activeElement;
    overlay.removeAttribute('inert');
    overlay.setAttribute('aria-hidden', 'false');
    overlay.classList.add('active');
    document.body.classList.add('modal-open');

    const closeBtn = document.querySelector('#modalClose');
    if (closeBtn) closeBtn.focus();

    playSoundEffect('modal_open');
}

function closeModal() {
    const overlay = document.querySelector('#roleModal');
    if (!overlay || !overlay.classList.contains('active')) return;

    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('inert', '');
    document.body.classList.remove('modal-open');

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
    }
    lastFocusedElement = null;
}

// ====================================
// LANGUAGE SWITCHING
// ====================================

function applyLanguage(lang, options) {
    currentLang = lang === 'ar' ? 'ar' : 'en';

    const root = document.documentElement;
    root.setAttribute('lang', currentLang);
    root.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');

    if (!options || options.persist !== false) storage.set('lang', currentLang);

    updateLangToggleLabel();
    applyTranslations();
    updateDocumentMeta();
    generateCards();
    applyFilters();
}

function initLanguage() {
    const toggleBtn = document.querySelector('#langToggle');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', function () {
        applyLanguage(currentLang === 'en' ? 'ar' : 'en');
        playSoundEffect('click');
    });
}

// ====================================
// RANDOM ROLE
// ====================================

let lastRandomRoleId = null;

function generateRandomRole() {
    // Uniform across every role, avoiding an immediate repeat when possible.
    const pool = gameRoles.length > 1
        ? gameRoles.filter(role => role.id !== lastRandomRoleId)
        : gameRoles;
    const role = pool[Math.floor(Math.random() * pool.length)];
    if (role) lastRandomRoleId = role.id;
    return role;
}

function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// ====================================
// CUSTOM CURSOR (desktop / fine pointer only)
// ====================================

function initCustomCursor() {
    const follower = document.querySelector('#cursorFollower');
    if (!follower) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (prefersReducedMotion()) return;

    document.body.classList.add('has-custom-cursor');

    let targetX = -100, targetY = -100;
    let currentX = -100, currentY = -100;
    let rafId = 0;
    let started = false;

    function render() {
        follower.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
    }

    function tick() {
        const dx = targetX - currentX;
        const dy = targetY - currentY;
        if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
            currentX = targetX;
            currentY = targetY;
            render();
            rafId = 0; // Stop the loop while the pointer is idle.
            return;
        }
        currentX += dx * 0.2;
        currentY += dy * 0.2;
        render();
        rafId = requestAnimationFrame(tick);
    }

    document.addEventListener('mousemove', function (e) {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!started) {
            started = true;
            currentX = targetX;
            currentY = targetY;
            render();
        }
        if (!rafId) rafId = requestAnimationFrame(tick);
    }, { passive: true });

    // Event delegation keeps hover states working for cards re-rendered later.
    const interactiveSelector = 'a, button, input, select, .role-card-container';
    document.addEventListener('mouseover', function (e) {
        const el = e.target.closest ? e.target.closest(interactiveSelector) : null;
        if (el) follower.classList.add('active');
    });
    document.addEventListener('mouseout', function (e) {
        const next = e.relatedTarget && e.relatedTarget.closest
            ? e.relatedTarget.closest(interactiveSelector)
            : null;
        if (!next) follower.classList.remove('active');
    });
}

// ====================================
// SMOOTH SCROLL
// ====================================

function initSmoothScroll() {
    document.addEventListener('click', function (e) {
        const anchor = e.target.closest ? e.target.closest('a[href^="#"]') : null;
        if (!anchor) return;

        const href = anchor.getAttribute('href');
        if (!href || href === '#') {
            e.preventDefault();
            return;
        }

        const target = document.getElementById(href.slice(1));
        if (!target) return;

        e.preventDefault();
        closeMobileMenu();

        const nav = document.querySelector('#mainNav');
        const headerOffset = (nav ? nav.offsetHeight : 80) - 1;
        const isTop = target.id === 'hero';
        const top = isTop
            ? 0
            : Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);

        window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });

        if (window.history && history.replaceState) {
            history.replaceState(null, '', href);
        }

        if (typeof target.focus === 'function') {
            target.focus({ preventScroll: true });
        }
    });
}

// ====================================
// SCROLL ANIMATIONS (reveal)
// ====================================

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.reveal, .section-animate');
    if (!animatedElements.length) return;

    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
        animatedElements.forEach(el => el.classList.add('visible'));
        return;
    }

    // threshold 0 matters for very tall sections (e.g. the 19-card grid on phones),
    // which can never expose 8% of their height inside a small viewport.
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });

    animatedElements.forEach(el => observer.observe(el));
}

// ====================================
// SCROLLSPY (active nav link)
// ====================================

function initScrollspy() {
    if (!('IntersectionObserver' in window)) return;

    const sections = document.querySelectorAll('main section[id]');
    const links = document.querySelectorAll('.nav-links a[href^="#"], .mobile-link[href^="#"]');
    if (!sections.length || !links.length) return;

    function setActive(id) {
        links.forEach(link => {
            const isActive = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('active', isActive);
            if (isActive) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }

    const visible = new Map();
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
            else visible.delete(entry.target.id);
        });

        if (!visible.size) return;
        // Pick the section closest to the top of the viewport.
        let currentId = null;
        let currentTop = Infinity;
        visible.forEach((top, id) => {
            if (Math.abs(top) < Math.abs(currentTop)) {
                currentTop = top;
                currentId = id;
            }
        });
        if (currentId) setActive(currentId);
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

    sections.forEach(section => observer.observe(section));
}

// ====================================
// THEME TOGGLE
// ====================================

function applyTheme(theme, options) {
    const valid = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', valid);

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', valid === 'light' ? '#F5F5F5' : '#09090D');

    if (!options || options.persist !== false) storage.set('theme', valid);
}

function initThemeToggle() {
    const toggleBtn = document.querySelector('#themeToggle');
    const initial = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    applyTheme(initial, { persist: false });

    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', function () {
        const current = document.documentElement.getAttribute('data-theme');
        applyTheme(current === 'light' ? 'dark' : 'light');
        playSoundEffect('theme_switch');
    });
}

// ====================================
// SOUND EFFECTS (Web Audio API)
// ====================================

let audioCtx = null;
let soundEnabled = true;

function initSound() {
    const soundBtn = document.querySelector('#soundToggle');
    if (!soundBtn) return;

    soundEnabled = storage.get('soundMuted') !== 'true';
    soundBtn.classList.toggle('muted', !soundEnabled);

    soundBtn.addEventListener('click', function () {
        soundEnabled = !soundEnabled;
        if (soundEnabled) {
            soundBtn.classList.remove('muted');
            storage.remove('soundMuted');
            playSoundEffect('click');
        } else {
            soundBtn.classList.add('muted');
            storage.set('soundMuted', 'true');
        }
    });
}

function getAudioContext() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return null;
        try { audioCtx = new AudioContextClass(); } catch (e) { return null; }
    }
    if (audioCtx.state === 'suspended' && typeof audioCtx.resume === 'function') {
        audioCtx.resume().catch(function () { /* ignore */ });
    }
    return audioCtx;
}

function playTone(freq, duration = 0.15, type = 'sine', volume = 0.12, slideTo = null) {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const startTime = ctx.currentTime;

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, startTime + duration);
    }

    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.onended = function () {
        osc.disconnect();
        gain.disconnect();
    };
    osc.start(startTime);
    osc.stop(startTime + duration);
}

function playSoundEffect(type) {
    if (!soundEnabled) return;

    switch (type) {
        case 'theme_switch':
            playTone(400, 0.2, 'sine', 0.12);
            playTone(600, 0.25, 'sine', 0.12, 900);
            break;
        case 'card_flip':
            playTone(300, 0.25, 'sine', 0.12, 700);
            break;
        case 'modal_open':
            playTone(220, 0.4, 'sawtooth', 0.08, 60);
            break;
        case 'filter_click':
            playTone(500, 0.08, 'triangle', 0.1);
            break;
        case 'click':
            playTone(700, 0.06, 'triangle', 0.08);
            break;
        case 'hover':
            playTone(900, 0.05, 'sine', 0.04);
            break;
        default:
            playTone(500, 0.1, 'sine', 0.08);
    }
}

// ====================================
// STATISTICS COUNTER
// ====================================

function initStatsCounter() {
    // Keep the "Unique Roles" stat in sync with the actual data.
    const rolesStat = document.querySelector('.stat-roles .stat-number');
    if (rolesStat) rolesStat.setAttribute('data-target', String(gameRoles.length));

    const counters = document.querySelectorAll('.stat-number');
    if (!counters.length) return;

    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
        counters.forEach(el => {
            el.textContent = el.getAttribute('data-target') || '0';
        });
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const targetValue = parseInt(element.getAttribute('data-target') || '0', 10);
    if (isNaN(targetValue)) return;

    let startTime = null;
    const duration = 1800;

    function update(currentTime) {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = Math.round(eased * targetValue);
        if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
}

// ====================================
// SCROLL UI (back-to-top, progress bar, nav state)
// ====================================

function initScrollUI() {
    const backTopBtn = document.querySelector('#backTop');
    const progressBar = document.querySelector('#scrollProgress span');
    const nav = document.querySelector('#mainNav');
    let ticking = false;

    if (backTopBtn) {
        backTopBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        });
    }

    function update() {
        ticking = false;
        const y = window.scrollY;

        if (backTopBtn) backTopBtn.classList.toggle('visible', y > 400);
        if (nav) nav.classList.toggle('scrolled', y > 10);

        if (progressBar) {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
            progressBar.style.transform = `scaleX(${ratio})`;
        }
    }

    function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(update);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
}

// ====================================
// PARTICLES
// ====================================

function initParticles() {
    const container = document.querySelector('#particles');
    if (!container) return;
    if (prefersReducedMotion()) return;

    const isSmallScreen = window.matchMedia('(max-width: 768px)').matches;
    const count = isSmallScreen ? 14 : 30;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const size = 2 + Math.random() * 4;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDuration = `${8 + Math.random() * 12}s`;
        particle.style.animationDelay = `${-Math.random() * 20}s`;
        particle.style.opacity = `${0.15 + Math.random() * 0.3}`;
        fragment.appendChild(particle);
    }

    container.replaceChildren(fragment);
}

// ====================================
// MOBILE NAV
// ====================================

function setMobileMenu(open) {
    const hamburger = document.querySelector('#hamburger');
    const mobileMenu = document.querySelector('#mobileMenu');
    if (!hamburger || !mobileMenu) return;

    mobileMenu.classList.toggle('open', open);
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) mobileMenu.removeAttribute('inert');
    else mobileMenu.setAttribute('inert', '');
}

function closeMobileMenu() {
    const mobileMenu = document.querySelector('#mobileMenu');
    if (mobileMenu && mobileMenu.classList.contains('open')) setMobileMenu(false);
}

function initMobileNav() {
    const hamburger = document.querySelector('#hamburger');
    const mobileMenu = document.querySelector('#mobileMenu');
    if (!hamburger || !mobileMenu) return;

    hamburger.addEventListener('click', function () {
        setMobileMenu(!mobileMenu.classList.contains('open'));
    });

    mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', function () {
            setMobileMenu(false);
        });
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
            setMobileMenu(false);
            hamburger.focus();
        }
    });

    document.addEventListener('click', function (e) {
        if (!mobileMenu.classList.contains('open')) return;
        if (e.target.closest('#mobileMenu') || e.target.closest('#hamburger')) return;
        setMobileMenu(false);
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 1024) closeMobileMenu();
    }, { passive: true });
}

// ====================================
// HERO PARALLAX
// ====================================

function initHeroParallax() {
    const moon = document.querySelector('#moon');
    const hero = document.querySelector('#hero');
    if (!moon || !hero) return;
    if (prefersReducedMotion()) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let rect = null;
    let rafId = 0;
    let px = 0, py = 0;

    function update() {
        rafId = 0;
        moon.style.setProperty('--moon-x', `${(px * -30).toFixed(1)}px`);
        moon.style.setProperty('--moon-y', `${(py * -20).toFixed(1)}px`);
    }

    hero.addEventListener('pointerenter', function () {
        rect = hero.getBoundingClientRect();
    });

    hero.addEventListener('pointermove', function (e) {
        if (!rect) rect = hero.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        px = (e.clientX - rect.left) / rect.width - 0.5;
        py = (e.clientY - rect.top) / rect.height - 0.5;
        if (!rafId) rafId = requestAnimationFrame(update);
    });

    hero.addEventListener('pointerleave', function () {
        if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
        }
        moon.style.setProperty('--moon-x', '0px');
        moon.style.setProperty('--moon-y', '0px');
    });

    window.addEventListener('resize', function () { rect = null; }, { passive: true });
}

// ====================================
// BOOTSTRAP
// ====================================

document.addEventListener('DOMContentLoaded', initializeGame);

function initializeGame() {
    buildSearchIndex();

    // Sections receive programmatic focus after anchor navigation.
    document.querySelectorAll('main section[id]').forEach(section => {
        if (!section.hasAttribute('tabindex')) section.setAttribute('tabindex', '-1');
    });

    applyLanguage(currentLang, { persist: false });
    setupCardInteractions();
    setupFilters();
    initializeModal();
    initLanguage();
    initCustomCursor();
    initSmoothScroll();
    initScrollAnimations();
    initScrollspy();
    initThemeToggle();
    initSound();
    initStatsCounter();
    initScrollUI();
    initParticles();
    initMobileNav();
    initHeroParallax();

    const randomBtn = document.querySelector('#randomRoleBtn');
    if (randomBtn) {
        randomBtn.addEventListener('click', function () {
            const role = generateRandomRole();
            if (role) openModal(role.id);
        });
    }
}


