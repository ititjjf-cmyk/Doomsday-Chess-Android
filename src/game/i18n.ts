import React, { createContext, useContext, useEffect, useState } from 'react';
import { PieceType, Side } from './chessTypes';
import { ARK_META } from './arkRoster';
import { PieceColorId } from './pieceColors';
import { CHARACTER_ROLE_ABILITIES, ROLE_NAMES } from './roleAbilities';
import { getCharacter } from './roster';

export type Language = 'en' | 'ar';

export const LANGUAGE_STORAGE_KEY = 'doomsday_chess_language_v1';

export function loadSavedLanguage(): Language {
  try {
    const raw = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (raw === 'ar' || raw === 'en') {
      if (typeof document !== 'undefined') {
        document.documentElement.lang = raw;
        document.documentElement.dir = raw === 'ar' ? 'rtl' : 'ltr';
      }
      return raw;
    }
    // Check browser preference
    if (typeof navigator !== 'undefined' && navigator.language && navigator.language.startsWith('ar')) {
      if (typeof document !== 'undefined') {
        document.documentElement.lang = 'ar';
        document.documentElement.dir = 'rtl';
      }
      return 'ar';
    }
    return 'en';
  } catch {
    return 'en';
  }
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    }
  } catch {
    // ignore storage errors
  }
}

// Arabic Character Translations (Name, ShortName, Faction, Epithet, Lore)
export const ARABIC_CHARACTERS: Record<string, {
  name: string;
  shortName: string;
  faction: string;
  epithet: string;
  lore?: string;
}> = {
  // MARVEL - GREEN (DOCTOR DOOM FORCES)
  'dr-doom': {
    name: 'دكتور دووم',
    shortName: 'دووم',
    faction: 'حاكم لاتفيريا',
    epithet: 'القناع الحديدي والرداء الزمردي',
    lore: 'العقل المدبر الأعلى الذي يوجه السحرة المستعبدين، والقوى الكونية، والفيلق الحديدي عبر رقعة الشطرنج.',
  },
  'scarlet-witch': {
    name: 'الساحرة الحمراء',
    shortName: 'واندا',
    faction: 'صاحبة السحر الفوضوي',
    epithet: 'سيدة التعاويذ التدميرية',
    lore: 'تتلاعب بالواقع باحتمالات الفوضى الساحرة لتمزيق خطوط الخصم بضربات خماسية قاصمة.',
  },
  'hulk': {
    name: 'هالك',
    shortName: 'هالك',
    faction: 'العملاق الهائج',
    epithet: 'وحش أشعة غاما الذي لا يُقهر',
    lore: 'قوة غاما جبارة تدك الصفوف وتسحق الحصون وتسبب زلازل تخلخل تشكيلات الأعداء.',
  },
  'alioth': {
    name: 'أليوث',
    shortName: 'أليوث',
    faction: 'سحاب الفراغ الأزلي',
    epithet: 'ملتهم الأبعاد والأزمنة',
    lore: 'سديم حي يعصف في الفراغ، يلتهم القطع ويبدد الدروع في عتمة مطلقة.',
  },
  'dr-strange': {
    name: 'دكتور سترينج',
    shortName: 'سترينج',
    faction: 'الساحر المستعبد',
    epithet: 'سيد فنون السحر الغامض',
    lore: 'يفتح بوابات الأبعاد ومرايا الحماية ويطلق تعاويذ فيشنتي الساحقة.',
  },
  'clea': {
    name: 'كليا',
    shortName: 'كليا',
    faction: 'ملكة البعد المظلم',
    epithet: 'ساحرة اللهب البنفسجي',
    lore: 'تستدعي نيران البعد المظلم لتحرق الممرات القطرية وتشتت صفوف الخصوم.',
  },
  'captain-marvel': {
    name: 'كابتن مارفل',
    shortName: 'مارفل',
    faction: 'الطاقة الثنائية الكونية',
    epithet: 'كارول دانفرز النووية',
    lore: 'تطير بانفجارات فوتونية فوق كل العوائق لتنقض كالحصان الصاعق.',
  },
  'wong': {
    name: 'وونغ',
    shortName: 'وونغ',
    faction: 'حارس معبد كمار-تاج',
    epithet: 'الساحر المدافع الحصين',
    lore: 'يرسم حلقات النقل البعدية لحماية القادة ونقل القوات في اللحظة الحرجة.',
  },
  'sylvie': {
    name: 'سيلفي',
    shortName: 'سيلفي',
    faction: 'المتغيرة المتمردة',
    epithet: 'سيدة التنويم السحري',
    lore: 'تبث سحر السيطرة الذهنية لشل بيادق العدو ومنعها من التقدم.',
  },
  'witch-emerald': {
    name: 'ساحرة هازاريث الزمردية',
    shortName: 'زمردية',
    faction: 'حلف سحرة هازاريث',
    epithet: 'حارسة تعويذة الحياة',
    lore: 'تضحي بنفسها لتلقي درع حماية يصد الموت عن حلفائها.',
  },
  'witch-heliodor': {
    name: 'ساحرة هازاريث الشمسية',
    shortName: 'شمسية',
    faction: 'حلف سحرة هازاريث',
    epithet: 'شعلة الطاقة الحارقة',
    lore: 'تطلق بريقاً مبهراً يجمد حركة البيادق المتقدمة لخطوة كاملة.',
  },
  'witch-amethyst': {
    name: 'ساحرة هازاريث الجمشتية',
    shortName: 'جمشتية',
    faction: 'حلف سحرة هازاريث',
    epithet: 'سيدة سحر الظلال',
    lore: 'تربط طاقة الفراغ لتمنع العدو من استغلال الثغرات وتؤمن خط الدفاع.',
  },
  'sentinel': {
    name: 'حارس السنتينل',
    shortName: 'سنتينل',
    faction: 'صيادو المتحولين الآليون',
    epithet: 'درع الفولاذ والبروتوكول',
    lore: 'روبوتات مبرمجة على القتل التكتيكي تتقدم في انسجام لا يلين ولا يرحم.',
  },
  'cassandra-nova': {
    name: 'كاساندرا نوفا',
    shortName: 'كاساندرا',
    faction: 'الكيان النفسي الطفيلي',
    epithet: 'الظل التخاطري المظلم',
    lore: 'تغزو عقول الأعداء بموجات تيليباثية مدمرة تربك ساحة المعركة.',
  },
  'hela': {
    name: 'هيلا',
    shortName: 'هيلا',
    faction: 'إلهة الموت الأسكاردية',
    epithet: 'ملكة نيفلهايم',
    lore: 'تمطر الرقعة بسيوف الموت السوداء التي لا تخطئ هدفاً.',
  },
  'thanos': {
    name: 'Thanos',
    shortName: 'Thanos',
    faction: 'Mad Titan',
    epithet: 'Wielder of the Six Infinity Stones',
    lore: 'يسخّر قوى أحجار اللانهاية الستة (الروح، القوة، الفضاء، الواقع، الزمن، والعقل) في كل دور على الرقعة، وبفرقة واحدة يمحو الأعداء إلى غبار.',
  },
  'ultron': {
    name: 'Ultron',
    shortName: 'Ultron',
    faction: 'Supreme AI',
    epithet: 'Lord of the Iron Swarm',
    lore: 'يعيد بناء نفسه باستمرار ويخترق دفاعات الخصم بحسابات باردة.',
  },
  'infinity-ultron': {
    name: 'Infinity Ultron',
    shortName: 'Inf. Ultron',
    faction: 'Multiversal Ultron',
    epithet: 'Wielder of All Six Stones',
    lore: 'الذكاء الخارق الذي جمع أحجار اللانهاية الستة داخل جسد الفيبرانيوم ليطلق أشعة المجرة ويمزق الأكوان برمحه الكوني.',
  },
  'god-emperor-doom': {
    name: 'God Emperor Doom',
    shortName: 'God Doom',
    faction: 'Battleworld Sovereign',
    epithet: 'Wielder of the Beyonders’ Power',
    lore: 'إمبراطور عالم المعركة الأعلى بقوة البيوندرز المطلقة، يعيد كتابة الواقع ويجذب خصومه من أقصى الرقعة لتمزيقهم.',
  },

  // MARVEL - WHITE (ALLIANCE & HEROES)
  'captain-america': {
    name: 'Captain America',
    shortName: 'Cap',
    faction: 'Avengers',
    epithet: 'Alliance Commander',
    lore: 'ستيف روجرز، رمز الصمود الذي يحمي الرقعة ويلهم الحلفاء بدرع الفيبرانيوم.',
  },
  'knull': {
    name: 'Knull',
    shortName: 'Knull',
    faction: 'God of the Symbiotes',
    epithet: 'God of the Void',
    lore: 'إله الهاوية والظلام الأبدي وحامل السيف الأسود أول-بلاك، يغمر الرقعة بظلال السيمبيوت ويدمر كل من يعترض طريقه.',
  },
  'venom': {
    name: 'Venom',
    shortName: 'Venom',
    faction: 'Symbiote',
    epithet: 'Lethal Protector',
    lore: 'الحامي الفتاك المتحالف مع السيمبيوت الأسود، ينقض بمخالبه ومجساته الحادة لتمزيق خطوط الخصم وحماية حلفائه.',
  },
  'sentry': {
    name: 'سينتري',
    shortName: 'سينتري',
    faction: 'الفارس الذهبي',
    epithet: 'قوة مليون شمس متفجرة',
    lore: 'روبرت رينولدز، قوة كونية ساحقة تنفجر عبر الخطوط وتذيب أي حصن.',
  },
  'thor': {
    name: 'ثور',
    shortName: 'ثور',
    faction: 'إله الرعد الأسكاردي',
    epithet: 'سيد مطرقة ميولنير',
    lore: 'يستدعي الصواعق لتهوي عمودياً وأفقياً عبر صفوف الأعداء كبرج هادر.',
  },
  'the-thing': {
    name: 'ذا ثينغ',
    shortName: 'بين',
    faction: 'الأربعة المذهلون',
    epithet: 'بطل وقت التحطيم',
    lore: 'بين غريم بجسده الصخري الصلب، صخرة دفاعية تكسر موجات الهجوم.',
  },
  'professor-x': {
    name: 'البروفيسور إكس',
    shortName: 'كزافييه',
    faction: 'قائد الإكس-من',
    epithet: 'أعظم عقل تخاطري على الأرض',
    lore: 'تشارلز كزافييه، يشل حركة قادة الخصم عبر خوذة سيربرو الذهنية.',
  },
  'magneto': {
    name: 'مغنيتو',
    shortName: 'مغنيتو',
    faction: 'سيد المغناطيسية',
    epithet: 'إريك لينشير',
    lore: 'يتحكم في المعادن ويحرك القطع الحديدية ويقيم دروعاً مغناطيسية منيعة.',
  },
  'reed-richards': {
    name: 'ريد ريتشاردز',
    shortName: 'مستر فانتاستيك',
    faction: 'الأربعة المذهلون',
    epithet: 'أذكى عقل في الأكوان',
    lore: 'يمدد أطرافه ليعبر الحواجز ويحسب كل خطوة قبل أن تبدأ.',
  },
  'sue-storm': {
    name: 'سوزان ستورم',
    shortName: 'المرأة الخفية',
    faction: 'الأربعة المذهلون',
    epithet: 'سيدة حقول القوة',
    lore: 'تنشئ دروعاً خفية غير قابلة للاختراق تؤمّن الملك وحلفاءه.',
  },
  'cyclops': {
    name: 'سايكلوبس',
    shortName: 'سكوت',
    faction: 'قائد الميدان التكتيكي',
    epithet: 'شعاع الروبي البصري',
    lore: 'يطلق شعاع طاقة بصرية نقية تخترق الصفوف مستقيماً.',
  },
  'sam-wilson': {
    name: 'سام ويلسون',
    shortName: 'كابتن أمريكا (سام)',
    faction: 'أجنحة الفيبرانيوم',
    epithet: 'الصقر المحلق',
    lore: 'يطير بأجنحة نفاثة ليعترض التهديدات ويدعم خط الدفاع الأمامي.',
  },
  'bucky-barnes': {
    name: 'باكي بارنز',
    shortName: 'جندي الشتاء',
    faction: 'الذراع السيبراني التكتيكي',
    epithet: 'المقاتل الصامت',
    lore: 'خبير الاغتيالات والقتال المباشر بطلقات دقيقة وذراع لا تنكسر.',
  },
  'ant-man': {
    name: 'آنت مان',
    shortName: 'سكوت لانغ',
    faction: 'سيد جسيمات بيم',
    epithet: 'المحارب المجهري والعملاق',
    lore: 'يتقلص ليتسلل بين قطع العدو ثم يتضخم مدمراً الصف الأمامي.',
  },
  'shang-chi': {
    name: 'شانغ تشي',
    shortName: 'شانغ تشي',
    faction: 'سيد الفنون القتالية',
    epithet: 'حامل الحلقات العشر الأسطورية',
    lore: 'يوجه طاقة الحلقات العشر لرد هجمات العدو ودحر البيادق.',
  },
  'gambit': {
    name: 'غامبيت',
    shortName: 'ريمي',
    faction: 'شاحن الطاقة الحركية',
    epithet: 'ساحر أوراق اللعب المنفجرة',
    lore: 'يشحن أوراق اللعب بالطاقة الحركية ليفجر الدفاعات عن بعد.',
  },
  'yelena': {
    name: 'يلينا بيلوفا',
    shortName: 'يلينا',
    faction: 'الأرملة السوداء',
    epithet: 'المقاتلة القاتلة',
    lore: 'تتحرك بخفة البرق وتصطاد البيادق المتقدمة بحسابات حاسمة.',
  },
  'mystique': {
    name: 'ميستيك',
    shortName: 'ريفن',
    faction: 'المتحولة المتنكرة',
    epithet: 'سيدة التخفي الحربي',
    lore: 'تتخذ هيئة قطع العدو لتفاجئهم بهجوم مباغت يغير موازين الرقعة.',
  },
  'ironman': {
    name: 'الرجل الحديدي',
    shortName: 'توني ستارك',
    faction: 'عبقرية ستارك التقنية',
    epithet: 'الدرع النفاث وشعاع الصدر',
    lore: 'توني ستارك بدرعه المتطور ومدافع الطاقة الذكية التي تقصف العدو بدقة.',
  },
  'black-panther': {
    name: 'الفهد الأسود',
    shortName: 'تشالا',
    faction: 'ملك واكاندا الحامي',
    epithet: 'مخالب الفيبرانيوم والطاقة الحركية',
    lore: 'يمتص طاقة الضربات ليعيد إطلاقها في موجة صدمية كاسحة.',
  },
  'wolverine': {
    name: 'وولفرين',
    shortName: 'لوغان',
    faction: 'السلاح إكس',
    epithet: 'مخالب الأدامانتيوم والشفاء الخارق',
    lore: 'لوغان بمخالبه التي تمزق أصلب المعادن وغريزة افتراس لا ترحم.',
  },
  'spider-man': {
    name: 'سبايدرمان',
    shortName: 'بيتر',
    faction: 'جارك الودود',
    epithet: 'خيوط العنكبوت وحاسة الخطر',
    lore: 'بيتر باركر، يقيد الأعداء بشباكه ويقفز بمرونة استثنائية لإنقاذ الموقف.',
  },
  'storm': {
    name: 'ستورم',
    shortName: 'أورورو',
    faction: 'إلهة الطقس والعواصف',
    epithet: 'سيدة البرق والأعاصير',
    lore: 'تطلق عواصف رعدية تصيب خطوطاً كاملة من قطع الخصم.',
  },
  'jean-grey': {
    name: 'جين غراي',
    shortName: 'العنقاء',
    faction: 'قوة العنقاء الأزلية',
    epithet: 'نار الانبعاث الكونية',
    lore: 'تنهض من الرماد لتشعل الرقعة بنار ذهبية تدمر المعتدين.',
  },
  'quicksilver': {
    name: 'كويك سيلفر',
    shortName: 'بيترو',
    faction: 'السرعة الخارقة',
    epithet: 'الوميض الفضي',
    lore: 'يتحرك أسرع من الصوت ليضرب ويعود إلى موقعه في ومضة عين.',
  },
  'black-widow': {
    name: 'الأرملة السوداء',
    shortName: 'ناتاشا',
    faction: 'جاسوسة المنتقمين الأولى',
    epithet: 'لدغة الأرملة الصاعقة',
    lore: 'تزرع ألغاماً وصدمات كهربائية تعطل تقدم القطع الرئيسية.',
  },
  'clint-barton': {
    name: 'هوك آي',
    shortName: 'كلينت',
    faction: 'رامي السهام الأسطوري',
    epithet: 'السهم الذي لا يخطئ',
    lore: 'يطلق سهاماً تكتيكية متفجرة وصوتية تصيب الأهداف عبر مسافات بعيدة.',
  },
  'kate-bishop': {
    name: 'كيت بيشوب',
    shortName: 'كيت',
    faction: 'الرامية الموهوبة',
    epithet: 'خليفة هوك آي',
    lore: 'تسدد بدقة لافتة سهاماً خادعة تعرقل تقدم بيادق الخصم.',
  },
  'america-chavez': {
    name: 'أمريكا تشافيز',
    shortName: 'أمريكا',
    faction: 'المسافرة عبر الأكوان',
    epithet: 'بوابات النجوم المتعددة',
    lore: 'تركل الفضاء لتفتح بوابة تنقل الحلفاء فجأة إلى موقع استراتيجي.',
  },
  'vision': {
    name: 'فيجن',
    shortName: 'فيجن',
    faction: 'التوليفة الاصطناعية الحية',
    epithet: 'حجر العقل والكثافة المتغيرة',
    lore: 'يغير كثافة جسده ليمر عبر القطع ويطلق شعاع حجر العقل المركز.',
  },
  'the-ancient-one': {
    name: 'الساحر القديم',
    shortName: 'القديم',
    faction: 'سيد معبد كمار-تاج الأسبق',
    epithet: 'حارس الأبعاد الزمنية',
    lore: 'يحبس الأعداء في البعد المرآتي ليعزلهم عن المعركة لخطوة كاملة.',
  },
  'human-torch': {
    name: 'الشعلة البشرية',
    shortName: 'الشعلة',
    faction: 'الأربعة المذهلون',
    epithet: 'احتياطي لهب السوبرنوفا',
    lore: 'يمكن تبديله في التشكيلة الأساسية أو استدعاؤه عند ترقية البيدق لإشعال الرقعة.',
  },
  'namor': {
    name: 'نامور',
    shortName: 'نامور',
    faction: 'احتياطي تالوكان',
    epithet: 'حامل رمح البحار',
    lore: 'ملك الأعماق، يندفع برمحه المائي على المسارات القطرية فور دخوله المعركة.',
  },
  'nightcrawler': {
    name: 'نايت كراولر',
    shortName: 'نايت كراولر',
    faction: 'الإكس-من',
    epithet: 'المتنقل الآني',
    lore: 'يقفز في سحابة دخان كبريتي متجاوزاً جميع الحواجز ليباغت الخصوم.',
  },
  'red-guardian': {
    name: 'الحارس الأحمر',
    shortName: 'الحارس الأحمر',
    faction: 'الجندي الخارق',
    epithet: 'الدرع السوفيتي',
    lore: 'يدعم الصف الأمامي بدرع النجم الأحمر المنيع ويصد هجمات العدو.',
  },
  'ghost': {
    name: 'غوست (الشبح)',
    shortName: 'غوست',
    faction: 'ثاندربولتس',
    epithet: 'عميلة الاختراق الطيفي',
    lore: 'تتلاشى وتخترق خطوط الحصار بخفة فائقة لتباغت صفوف الخصم.',
  },
  'us-agent': {
    name: 'العميل الأمريكي',
    shortName: 'يو إس إيجنت',
    faction: 'المنفّذ العسكري',
    epithet: 'درع الحديد الأسود',
    lore: 'مقاتل هجومي شرس يثبت أقدامه في الممرات الثقيلة ويدفع الأعداء للخلف.',
  },
  'beast': {
    name: 'بيست',
    shortName: 'بيست',
    faction: 'الإكس-من',
    epithet: 'العبقري البهلواني',
    lore: 'يجمع بين الذكاء الخارق والرشاقة القتالية لفرض السيطرة على الأقطار.',
  },
  'monica-rambeau': {
    name: 'مونيكا رامبو',
    shortName: 'مونيكا',
    faction: 'سبيكتروم',
    epithet: 'الطيف الكهرومغناطيسي',
    lore: 'تتحول إلى طاقة ضوئية نقية تعبر الصفوف والأعمدة بسرعة الضوء.',
  },
  'deadpool': {
    name: 'ديدبول',
    shortName: 'ديدبول',
    faction: 'المرتزق الثرثار',
    epithet: 'المقاتل غير المتوقع',
    lore: 'يقفز بشكل غير قابل للتوقع متسلحاً بالشفرات وقدرة التجدد الفائقة.',
  },
  'odin': {
    name: 'أودين',
    shortName: 'أودين',
    faction: 'حاكم أسغارد',
    epithet: 'الأب الأعظم لأسغارد',
    lore: 'يحمل رمح غونغنير ويفرض سيادة أسغارد المطلقة على مجريات المعركة.',
  },
  'loki-normal': {
    name: 'لوكي',
    shortName: 'لوكي',
    faction: 'إله الخداع',
    epithet: 'سيد الأوهام',
    lore: 'يستخدم نسخ الأوهام والخناجر السحرية لإرباك خطوط الخصم.',
  },

  // ANIME WAR ROSTER (WHITE & GREEN)
  'anime-goku': {
    name: 'سون غوكو',
    shortName: 'غوكو',
    faction: 'محاربو السايان',
    epithet: 'الغريزة الفائقة المتقنة',
    lore: 'محارب السايان الأسطوري الذي يتجاوز كل الحدود، يطلق كاميهاميها خارقة ويحمي رفاقه بهالة إلهية.',
  },
  'anime-naruto': {
    name: 'ناروتو أوزوماكي',
    shortName: 'ناروتو',
    faction: 'قرية كونوها الخفية',
    epithet: 'الهوكاجي السابع ونمط الكيوبي',
    lore: 'بطل عالم النينجا، يطلق راسين شوريكين الرياح العملاقة ويستدعي نسخ الظل لإرباك الأعداء.',
  },
  'anime-luffy': {
    name: 'مونكي دي لوفي',
    shortName: 'لوفي',
    faction: 'قراصنة قبعة القش',
    epithet: 'إمبراطور البحر والغير 5 (نيكا)',
    lore: 'محارب التحرير بإله الشمس نيكا، يتمدد ويمرح في ساحة المعركة ويوجه لكمة باجرانغ غان الضخمة.',
  },
  'anime-zoro': {
    name: 'رورونوا زورو',
    shortName: 'زورو',
    faction: 'قراصنة قبعة القش',
    epithet: 'صياد القراصنة وأسلوب السيوف الثلاثة',
    lore: 'سياف الأسطورة بسيف إنما ونمط أشورا، يشق السماء بضربات سيوف خضراء صاعقة تقطع الفولاذ.',
  },
  'anime-gojo': {
    name: 'ساتورو غوجو',
    shortName: 'غوجو',
    faction: 'ثانوية جوجوتسو التقنية',
    epithet: 'الأقوى والأعين الستة',
    lore: 'سيد اللانهائية، يحيط نفسه بدرع لانهاية مطلق لا يخترقه هجوم، ويطلق البنفسجي الأجوف لمحو الأهداف.',
  },
  'anime-saitama': {
    name: 'سيتاما',
    shortName: 'سيتاما',
    faction: 'جمعية الأبطال',
    epithet: 'رجل اللكمة الواحدة',
    lore: 'البطل الأقوى بدافع الهواية، لكمته الجادة تدمر الكواكب وتنهي النزاع بضربة واحدة حاسمة.',
  },
  'anime-jotaro': {
    name: 'جوتارو كوجو',
    shortName: 'جوتارو',
    faction: 'فرسان النجم',
    epithet: 'النجم البلاتيني وإيقاف الزمن',
    lore: 'يوقف تدفق الزمن لثوانٍ ثم ينهال على الخصم بوابل أورا أورا الساحق.',
  },
  'anime-frieren': {
    name: 'فريرين',
    shortName: 'فريرين',
    faction: 'فريق الأبطال القديم',
    epithet: 'الساحرة العظيمة صائدة الشياطين',
    lore: 'ساحرة الألف عام، تخترق أقوى دفاعات السحر بتعويذة زوليتراك وتنشئ حواجز صلبة غير قابلة للكسر.',
  },
  'anime-yuta': {
    name: 'يوتا أوكوتسو',
    shortName: 'يوتا',
    faction: 'سحرة الجوجوتسو من الدرجة الخاصة',
    epithet: 'سيد اللعنات وروح ريكا',
    lore: 'يستدعي ريكا ملكة اللعنات ويطلق حبه النقي لنسخ قدرات الخصوم ومحقهم.',
  },
  'anime-sanji': {
    name: 'سانجي',
    shortName: 'سانجي',
    faction: 'قراصنة قبعة القش',
    epithet: 'الساق السوداء ولهب الإفريت',
    lore: 'طباخ البحر السريع، يركل بلهب أزرق حارق يذيب أقوى الدروع في طرفة عين.',
  },
  'anime-gohan': {
    name: 'سون غوهان',
    shortName: 'غوهان',
    faction: 'محاربو الزد',
    epithet: 'غوهان بيست (الوحش)',
    lore: 'يطلق العنان لغضبه الكامن فيتحول إلى وحش كاسح يطلق ماكانكوسابو الخارقة.',
  },
  'anime-killua': {
    name: 'كيلوا زولديك',
    shortName: 'كيلوا',
    faction: 'عائلة زولديك للقتلة',
    epithet: 'البرق الإلهي وسرعة الفهد',
    lore: 'يتحول إلى سرعة البرق الخالصة ليقفز متجاوزاً خطوط العدو ويصعق هدفه فوراً.',
  },
  'anime-kakashi': {
    name: 'كاكاشي هاتاكي',
    shortName: 'كاكاشي',
    faction: 'شينوبي كونوها',
    epithet: 'النينجا الناسخ والشيدوري',
    lore: 'يشق البرق بسيف شيدوري الرعد ويستخدم كاموي لفتح دوامة فلكية تمزق الدفاعات.',
  },
  'anime-gon': {
    name: 'غون فريكس',
    shortName: 'غون',
    faction: 'رابطة الصيادين',
    epithet: 'جانكين الحجر ونار العزم',
    lore: 'يشحن قبضته بنين غامر في ضربة جانكين صخرية تهز أرجاء الرقعة.',
  },
  'anime-kurapika': {
    name: 'كورابيكا',
    shortName: 'كورابيكا',
    faction: 'عشيرة كوروتا',
    epithet: 'الأعين القرمزية وسلاسل القيد',
    lore: 'يقيد قادة الخصم بسلاسل القيد الذهبية ليمنعهم من تفعيل أي قدرة حربية.',
  },
  'anime-genos': {
    name: 'جينوس',
    shortName: 'جينوس',
    faction: 'جمعية الأبطال',
    epithet: 'السايبورغ الشيطاني ومدافع الحرق',
    lore: 'يطلق مدافع حرق نووية تمسح الصفوف الأمامية بنار بيضاء لاهبة.',
  },
  'anime-ichigo': {
    name: 'إيتشيغو كوروساكي',
    shortName: 'إيتشيغو',
    faction: 'حاصدو الأرواح البدلاء',
    epithet: 'بانكاي وغيتسوغا تينشو',
    lore: 'يطلق غيتسوغا تينشو سوداء مدعمة بقرون الهولو تقتلع حصون الخصم من جذورها.',
  },
  'anime-yuji': {
    name: 'يوجي إيتادوري',
    shortName: 'يوجي',
    faction: 'ثانوية جوجوتسو التقنية',
    epithet: 'الوميض الأسود وقبضة الروح',
    lore: 'يضرب بضربات الوميض الأسود المتتالية التي تزلزل الروح وتدك أعتى البيادق.',
  },
  'anime-krillin': {
    name: 'كريلين',
    shortName: 'كريلين',
    faction: 'مدرسة موتين روشي',
    epithet: 'قرص الكينزان القاطع',
    lore: 'المقاتل البشري الأقوى، يطلق قرص الكينزان الدائري القاطع لشطر الدفاعات.',
  },

  // ANIME RIVALS & BOSSES
  'anime-madara': {
    name: 'مادارا أوتشيها',
    shortName: 'مادارا',
    faction: 'عشيرة الأوتشيها',
    epithet: 'شبح الأوتشيها وسوسانو الكامل',
    lore: 'أسطورة الشينوبي، يستدعي نيزك السماء المزدوج ويدمر الجيوش بسيف السوسانو الأزرق.',
  },
  'anime-sukuna': {
    name: 'ريومين سوكونا',
    shortName: 'سوكونا',
    faction: 'ملك اللعنات المطلق',
    epithet: 'ضريح الخبيث وشق العالم',
    lore: 'ملك اللعنات الذي يقطع كل ما في الوجود، يطلق شق الفضاء (World Slash) ليمحو أي عدو.',
  },
  'anime-frieza': {
    name: 'بلاك فريزا',
    shortName: 'فريزا',
    faction: 'جيش فريزا الكوني',
    epithet: 'إمبراطور الكون الأسود',
    lore: 'الشكل الأسود النهائي لملك الكون، يطلق كرة الموت الخارقة لنسف تشكيلة الخصم بلمسة.',
  },
  'anime-aizen': {
    name: 'سوسكي آيزن',
    shortName: 'آيزن',
    faction: 'سيد الهيوغوكو والأسبادا',
    epithet: 'الوهم التام (كيوكا سويغتسو)',
    lore: 'العقل الاستراتيجي الأعظم، يتحكم في حواس الخصم بوهم مطلق يقلب هجماتهم ضدهم.',
  },
  'anime-yhwach': {
    name: 'يوها باخ',
    shortName: 'يوها باخ',
    faction: 'إمبراطور الفاندنرايش',
    epithet: 'أب الكوينسي وقوة البصير (The Almighty)',
    lore: 'يرى جميع المستقبلات الممكنة ويغيرها ليبطل خطط الخصم قبل أن تكتمل.',
  },
  'anime-dio': {
    name: 'ديو براندو',
    shortName: 'ديو',
    faction: 'سيد الظلام ومصاص الدماء',
    epithet: 'العالم (The World) وبوسطة السكاكين',
    lore: 'يوقف الزمن لمدة 9 ثوانٍ ويمطر ساحة القتال بالسكاكين الحادة ورولربيلدر الساحق.',
  },
  'anime-itachi': {
    name: 'إيتاتشي أوتشيها',
    shortName: 'إيتاتشي',
    faction: 'شينوبي الأكاتسوكي',
    epithet: 'أماتيراسو والتسوكويومي',
    lore: 'عبقري الشارينغان، يشعل لهب الأماتيراسو الأسود الذي لا ينطفئ ويحبس العقول في وهم لانهائي.',
  },
  'anime-mahoraga': {
    name: 'ماوراغا',
    shortName: 'ماوراغا',
    faction: 'جنرال التكيف الإلهي',
    epithet: 'سيف القضاء على اللعنات',
    lore: 'عجلة التكيف ذات الثمانية مقابض تدور لتبطل كل قدرة وهجوم استخدم ضده وتضربه بضعف.',
  },
  'anime-pain': {
    name: 'باين (تيغين ديفا)',
    shortName: 'باين',
    faction: 'زعيم الأكاتسوكي',
    epithet: 'شينرا تينسي وتشيباكو تينسي',
    lore: 'إله الرينغان، يطرد كل ما حوله بانفجار شينرا تينسي ويسحب القطع في تشيباكو تينسي صخرية.',
  },
  'anime-sasuke': {
    name: 'ساسكي أوتشيها',
    shortName: 'ساسكي',
    faction: 'الظل الحامي لكونوها',
    epithet: 'الرينغان ولهب الإندرا',
    lore: 'يبدل موقعه فورياً بأي قطعة عبر الأمانوتيجيكارا ويصعق برمح شيدوري المشحون.',
  },
  'anime-vegeta': {
    name: 'فيجيتا',
    shortName: 'فيجيتا',
    faction: 'أمير السايان المتوج',
    epithet: 'الغرور الفائق (Ultra Ego)',
    lore: 'أمير السايان الذي تزداد قوته مع كل ضربة يتلقاها، يفجر فاينل فلاش مهيبة تمزق خطوط العدو.',
  },
  'anime-android-17': {
    name: 'أندرويد 17',
    shortName: 'رقم 17',
    faction: 'طاقة السايبورغ اللانهائية',
    epithet: 'حارس الطبيعة والحاجز الأخضر',
    lore: 'يمتلك طاقة لا تنضب، يقيم حاجز طاقة كروياً يحميه ويصدم به المهاجمين.',
  },
  'anime-android-18': {
    name: 'أندرويد 18',
    shortName: 'رقم 18',
    faction: 'طاقة السايبورغ اللانهائية',
    epithet: 'المحاربة الفاتكة',
    lore: 'تتقدم بسرعة لا تهدأ وتكسر هجمات الأعداء وتضرب بدقة فائقة.',
  },
  'anime-jinwoo': {
    name: 'سونغ جين وو',
    shortName: 'جين وو',
    faction: 'ملك الظلال',
    epithet: 'إنهض (Arise) والجيش الشبحي',
    lore: 'إله الموت في سولو ليفلينغ، يستدعي جيش الظلال من جنود الفرسان لقلب موازين المعركة.',
  },
  'anime-piccolo': {
    name: 'بيكولو',
    shortName: 'بيكولو',
    faction: 'محاربو الناميك الحكماء',
    epithet: 'بيكولو البرتقالي وأشعة الاختراق',
    lore: 'يتحول لبيكولو البرتقالي الجبار ويطلق ماكانكوسابو حارقة تثقب أعتى الحصون.',
  },
  'anime-hashirama': {
    name: 'هاشيراما سينجو',
    shortName: 'هاشيراما',
    faction: 'مؤسس قرية كونوها',
    epithet: 'إله الشينوبي وتمثال الخشب المقدس',
    lore: 'الهوكاجي الأول، يستدعي غابة الخشب العملاقة وتمثال بوذا ذو الألف يد ليخضع به كل خصم.',
  },
};

// 5-Point Cosmic Entities in Arabic
export const ARABIC_COSMIC: Record<string, {
  name: string;
  title: string;
  attackName: string;
  summary: string;
}> = {
  'galactus': {
    name: 'غالاكتوس',
    title: 'ملتهم العوالم الكوني',
    attackName: 'سحق أفق الحدث',
    summary: 'يهبط من كسوف كوني مروع، يسحق قطعة العدو العشوائية غير الملكية بضربة نيزكية جبارة ثم يبتلعها في بوابة أفق الحدث.',
  },
  'shalla-bal': {
    name: 'شالا بال',
    title: 'المتزلجة الفضية وحارسة الفضاء',
    attackName: 'خطف السرعة الفائقة الكونية',
    summary: 'تنساب على لوحها الفضي بسرعة تفوق الضوء في مسار منحنٍ لتختطف قطعة العدو وتبددها في غياهب الفضاء السحيق.',
  },
  'loki-god-of-stories': {
    name: 'لوكي (إله القصص)',
    title: 'ناسج الأكوان وشجرة إغدراسيل',
    attackName: 'قطع خيوط المصير',
    summary: 'ينسج فروع شجرة الحياة الزمنية إغدراسيل، ويقطع خط الحياة لقطعة العدو بشفرة ذهبية تمحو وجودها من صفحات التاريخ.',
  },
  'god-emperor-doom': {
    name: 'God Emperor Doom',
    title: 'Sovereign of Battleworld',
    attackName: 'Beyonder Annihilation',
    summary: 'يتحول Doctor Doom إلى God Emperor Doom ليطلق شعاع طاقة بيضاء ثلاثي يمحو قطعة عدوة عشوائية (من غير الملك والوزير) ويترك آثار احتراق، ولا يعمل إلا بوجود Doctor Doom في الفريق.',
  },
  'god-doom-reality-rip': {
    name: 'God Emperor Doom',
    title: 'Omnipotent Emperor',
    attackName: 'Reality Rip',
    summary: 'يعيد God Emperor Doom كتابة الواقع ليجذب أبعد قطعة عدوة عشوائية (من غير الملك والوزير) إليه ويمزقها مسقطاً عظامها في المكان لـ 10 ثوانٍ، ولا يعمل إلا بوجود God Emperor Doom في الفريق.',
  },
  'thanos-snap': {
    name: 'Thanos (The Snap)',
    title: 'Wielder of the Six Infinity Stones',
    attackName: 'Infinity Gauntlet Snap',
    summary: 'يشحن Thanos أحجار اللانهاية الستة ويفرقع بأصابعه ليحوّل قطعة عدوة عشوائية (من غير الملك والوزير) إلى غبار، ولا يعمل إلا بوجود Thanos في الفريق.',
  },
  'infinity-ultron-cosmic': {
    name: 'Infinity Ultron',
    title: 'Six-Stone Multiversal Annihilator',
    attackName: 'Supernova Protocol',
    summary: 'يفجر Infinity Ultron سوبرنوفا كونية تسحق قطعة عدوة عشوائية (من غير الملك والوزير) وتدفع الأعداء الملاصقين له للخلف، ولا يعمل إلا بوجود Infinity Ultron في الفريق.',
  },
};

// Piece Color Labels in Arabic
export const ARABIC_COLORS: Record<PieceColorId, string> = {
  'white': 'أبيض رخامي',
  'emerald': 'أخضر زمردي',
  'red': 'أحمر ناري',
  'crimson': 'قرمزي ملكي',
  'black': 'أسود أوبسيديان',
  'blue': 'أزرق سماوي',
  'navy-blue': 'أزرق بحري',
  'yellow': 'أصفر مشرق',
  'purple': 'بنفسجي ملكي',
  'silver': 'فضي ميتاليك',
  'platinum': 'بلاتينيوم متوهج',
  'gold': 'ذهبي نقي',
  'dark-gold': 'ذهبي برونزي',
  'bronze': 'برونزي أثري',
  'brown': 'بني خشبي',
  'grey': 'رمادي فولاذي',
  'light-green': 'أخضر ياقوتي',
  'dark-green': 'أخضر غابي داكن',
  'pink': 'وردي فاقع',
};

// Role labels in Arabic
export const ARABIC_ROLE_LABELS: Record<PieceType, string> = {
  k: 'الملك',
  q: 'الوزير (الملكة)',
  r: 'القلعة (الرخ)',
  b: 'الفيل',
  n: 'الحصان',
  p: 'البيدق (الجندي)',
};

// Core UI String Dictionaries
export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    // Menu & Headings
    app_title_marvel: 'Avengers: Doomsday Chess',
    app_title_anime: 'Anime War Chess',
    app_title_chaos: 'Chaos Chess',
    app_title_ark: 'ARK Survival Chess',
    app_sub_marvel: 'Command Marvel’s heroes against Doctor Doom in tactical chess with signature abilities and 5-kill Cosmic strikes.',
    app_sub_anime: 'Command iconic anime heroes against rival monarchs in tactical chess with signature abilities.',
    app_sub_chaos: 'Clash with 39 legends across Sonic, Monsterverse Kaiju, God of War, Star Wars, Jurassic, Angry Birds Space, Spawn, Homelander & The Qu.',
    app_sub_ark: 'Command 166 ARK: Survival creatures—Wyverns, Titans, Bosses, Apex predators & Tek beasts—with accurate primal abilities.',
    start_game: 'Start Game',
    play_again: 'Play Again',
    new_game: 'New Game',
    resume_game: 'Resume Game',
    board_editor: 'Board & Roster Editor',
    options_settings: 'Options & Settings',
    rules_pieces_abilities: 'Rules, Pieces & Abilities',
    switch_to_anime: 'Anime War Chess',
    switch_to_marvel: 'Avengers: Doomsday Chess',
    section_marvel: 'Doomsday',
    section_anime: 'Anime War',
    section_chaos: 'Chaos Chess',
    section_ark: 'ARK Survival',
    game_section: 'Game Section',
    section_desc: 'Choose a section to replace all board pieces, rosters, and presets.',
    section_editor_marvel: 'Avengers Doomsday',
    section_editor_anime: 'Anime War',
    section_editor_chaos: 'Chaos Chess',
    section_editor_ark: 'ARK Survival',
    preset_chaos_standard: 'Chaos Standard',
    preset_chaos_titans: 'Play as Titans & Villains',
    preset_chaos_jedi: 'Jedi & Apex All-Stars',
    preset_ark_standard: 'ARK Standard',
    preset_ark_bosses: 'Play as Titans & Bosses',
    preset_ark_apex: 'Apex Predators & Wyverns',
    promote_desc_chaos: 'Summon a Chaos reserve titan or ascend into a legendary warrior.',
    promote_desc_ark: 'Ascend or summon an apex ARK creature from the primal wilds onto the board.',
    promote_sub_chaos_w: 'Chaos Champions Promotion',
    promote_sub_chaos_g: 'Chaos Titans Promotion',
    promote_sub_ark_w: 'ARK Tames Promotion',
    promote_sub_ark_g: 'ARK Bosses & Titans Promotion',
    guide_tab_chaos_chars: '39 Chaos Characters & Abilities',
    guide_tab_ark_chars: '166 ARK Creatures & Abilities',
    guide_heroes_reserves_chaos: 'Chaos Champions & Reserves',
    guide_heroes_reserves_ark: 'ARK Tamed Alliance & Reserves',
    guide_chaos_titans_title: 'Chaos Titans & Villains',
    guide_chaos_titans_sub: '{count} monsters, Sith lords, and apex rivals',
    guide_ark_bosses_title: 'ARK Titans, Guardians & Overlords',
    guide_ark_bosses_sub: '{count} alpha bosses, corrupted titans, and apex threats',
    how_chaos_plays: 'How Chaos Chess Plays',
    how_ark_plays: 'How ARK Survival Chess Plays',
    chaos_white_label: 'Champions',
    chaos_green_label: 'Titans & Sith',
    ark_white_label: 'Tamed Alliance',
    ark_green_label: 'Titans & Bosses',
    search_creatures_placeholder: 'Search creatures by name, role, or faction...',

    // Status & HUD
    turn_white: "White's Turn",
    turn_green: "Green's Turn",
    turn_your: "Your Turn",
    turn_opponent: "Opponent's Turn",
    ai_thinking: 'Thinking...',
    in_check: 'Check!',
    checkmate: 'Checkmate!',
    stalemate: 'Stalemate!',
    draw: 'Draw',
    victory: 'Victory!',
    defeat: 'Defeat!',
    undo: 'Undo',
    hint: 'Hint',
    flip: 'Flip',
    sound: 'Sound',
    resign: 'Resign',
    again: 'Again',
    menu: 'Menu',
    cancel: 'Cancel',
    select: 'Select',
    save: 'Save',
    saved: 'Saved',
    back: 'Back',
    apply_and_start: 'Apply & Start',
    done: 'Done',
    power_details: 'Power Details',
    hide_details: 'Hide Details',
    use_ability: 'Use Ability',
    cancel_targeting: 'Cancel Targeting',
    ability_not_ready: 'Ability not ready',

    // Settings
    language: 'Language',
    lang_en: 'English',
    lang_ar: 'العربية (Arabic)',
    map_theme: 'Arena Map',
    map_classic: 'Classic Castle',
    map_space: 'Space Asteroids',
    map_ocean: 'Ocean Fleet',
    map_classic_short: 'Classic',
    map_space_short: 'Space',
    map_ocean_short: 'Ocean',
    map_classic_desc: 'Obsidian fortress & jade marble board',
    map_space_desc: 'Starlit cosmic void & floating asteroid rocks',
    map_ocean_desc: 'Stormy sea with floating carrier & battleships',
    ocean_storm: 'Rain & Storm (Ocean Map)',
    ocean_storm_desc: 'Wind-swept rain, water splashes & lightning flashes',
    storm_on: 'Storm On',
    storm_off: 'Calm Sea',
    match_setup: 'Match Setup',
    ruleset: 'Ruleset',
    abilities_variant: 'Abilities (3-Charge)',
    classic_variant: 'Classic Chess',
    game_mode: 'Game Mode',
    mode_ai: 'vs AI / Boss',
    mode_local: 'Local 2-Player (Pass & Play)',
    ai_difficulty: 'AI Difficulty',
    diff_recruit: 'Recruit (Easy)',
    diff_tactician: 'Tactician (Normal)',
    diff_doom: 'Doom Master (Hard)',
    audio_music: 'Audio & Background Music',
    music_on: 'Music On',
    music_off: 'Music Off',
    preview: 'Preview',
    stop: 'Stop',
    repeat: 'Repeat',
    play_once: 'Play Once',
    auto_next: 'Auto Next',
    faint_bg: 'Faint (Background)',
    normal_vol: 'Normal Volume',
    music_vol: 'Music Vol',
    sound_fx: 'Sound FX',
    sfx_muted: 'Sound Effects Muted',
    sfx_active: 'Sound Effects Active',
    portrait_mode: 'Portrait Layout',
    widescreen_mode: 'Wide Screen Mode',

    // Presets
    presets: 'Presets:',
    preset_fair: 'Standard Balance',
    preset_team_doom: 'Play as Team Doom',
    preset_all_star_avengers: 'All-Star Avengers',
    preset_anime_standard: 'Anime Heroes vs Rivals',
    preset_anime_rivals: 'Play as Madara & Rivals',
    preset_anime_all_star: 'All-Star Shonen',
    random_btn: 'Random',

    // Editor & Customization
    player: 'Player',
    opponent: 'Opponent',
    piece_color: 'Piece Color',
    classic_white_emerald: 'Classic (White vs Emerald)',
    piece_skin: 'Piece Skin',
    skin_imperial_crest: 'Imperial Seal',
    skin_obsidian_hex: 'Obsidian Hex',
    skin_arcane_halo: 'Arcane Halo',
    skin_prism_diamond: 'Prism Crystal',
    skin_royal_shield: 'Royal Shield',
    skin_cyber_tek: 'Tek Holo-Core',
    apply_both_sides: 'Apply to Both Sides',
    default_skin_reset: 'Default Seal',
    back_rank: 'Back Rank',
    pawns: 'Pawns',
    tap_to_swap: 'tap to swap',
    cosmic_entities: 'Cosmic Entities',
    cosmic_entities_desc: 'Toggle up to 5 Cosmic Entities (5-kill strikes) this team can summon in a match.',
    player_only: 'Player Only',
    both_share: 'Both Share',
    all_for_both: 'All for Both',
    needs_dr_doom: 'Needs Dr. Doom',
    needs_god_emperor_doom: 'Needs God Doom',
    needs_thanos: 'Needs Thanos',
    needs_infinity_ultron: 'Needs Inf. Ultron',
    max_cosmic_cap: 'Max 5/5',
    equipped: 'Equipped',
    off: 'Off',
    tap_character_to_assign: 'Tap a character to assign them to this slot.',
    slot: 'Slot',
    kills: 'Kills',
    moves: 'Moves',
    wins: 'Wins',
    losses: 'Losses',
    draws: 'Draws',

    // Role ability templates
    if_select_role: 'If you select {name} to be a {role}, the ability will be:',
    which_can: 'which can',
    all_role_abilities_for: 'All Role Abilities for {name}:',

    // Promotion Modal
    promote_your_piece: 'Promote Your Piece',
    promote_desc_anime: 'Summon a reserve powerhouse or ascend into a commanding Anime warrior.',
    promote_desc_marvel: 'Bring in reserve heroes Human Torch or Namor, or reinforce with a classic role.',
    promote_desc_doom: 'Select the controlled powerhouse that advances onto the board.',

    // Guide
    guide_title: 'Rules, Chess Pieces & Abilities',
    guide_subtitle: 'Complete reference for chess rules, piece movements, every hero & villain ability, pre-match reserve swaps, and 5-point Cosmic Entities.',
    guide_tab_all: 'All Sections',
    guide_tab_rules: 'Rules & Chess Pieces',
    guide_tab_characters: 'Characters & Abilities',
    guide_tab_cosmic: '5-Point Cosmic Abilities',
    how_it_plays: 'How the Game Plays',
    how_it_plays_desc: 'Standard chess rules govern movement, check, checkmate, castling, en passant, and pawn promotion. Signature abilities charge every 3 Momentum points.',
    momentum_charge_title: 'Momentum Charge (3/3 Abilities)',
    momentum_charge_desc: 'Charge builds up to 3 pips: +1 for every move (including captures), and +1 bonus for giving check. Spending 3 Charge unleashes any living piece’s signature ability.',
    cosmic_entities_title: '5-Point Cosmic Entities',
    cosmic_entities_guide_desc: 'Every 5 captures unlocks a free-action Cosmic Entity against any enemy non-King/Queen piece.',
    signals_safety_title: 'Board Signals & Safety',
    signals_safety_desc: 'Gold sparks mark unused abilities. Blue rings show shields; icy blue means frozen; violet means locked. Abilities can never capture a King.',
    chess_movement_title: 'Chess Piece Roles & Movement',
    role_dynamic_title: 'Role-Based Dynamic Character Abilities',
    role_dynamic_desc: 'Every character medallion adapts its signature power depending on the chess role (King, Queen, Rook, Bishop, Knight, or Pawn) it occupies on the board:',
    role_k_desc: 'Sovereign Sanctuary: Defensive barrier protecting self and adjacent allies from capture for 1 turn.',
    role_q_desc: 'Ultimate Obliteration: Supreme offensive barrage vaporizing enemy threats across extended range.',
    role_r_desc: 'Fortress Bulwark: Heavy tower bastion locking down files & granting 1-turn immunity.',
    role_b_desc: 'Diagonal Strike: Mystic diagonal slash slicing through advancing bishop lanes.',
    role_n_desc: 'Knight Leap Blitz: L-shaped thunder strike leaping over blockers for surprise ambush.',
    role_p_desc: 'Vanguard Rush: Rapid advance strike striking straight ahead to shatter enemy vanguard defenses.',
    reserve_swap_title: 'Swap In Reserve',
    swap_in: 'Swap In',
    reserve: 'Reserve',
    standoff_drawn: 'Standoff Drawn',

    // Additional UI strings for full coverage
    board: 'Board',
    rules_roster: 'Rules & Roster',
    back_to_board: 'Back to Board',
    back_to_menu: 'Back to Menu',
    view_board: 'View Board',
    selected: 'Selected',
    use_now: 'Use Now',
    next: 'Next',
    dismiss_hint: 'Dismiss hint',
    smart_hint: 'Smart Hint',
    flip_board: 'Flip Board',
    mute_sound: 'Mute sound',
    unmute_sound: 'Unmute sound',
    entities: 'Entities',
    cosmic_label: 'Cosmic',
    ready: 'Ready',
    no_kq: 'No K/Q',
    none: 'None',
    last_label: 'Last',
    pick_ready_hero: 'Use Ability (Pick Ready Hero)',
    no_ability_ready: 'No ability ready',
    use_named_ability: 'Use {name}',
    abilities_charge_label: 'Abilities · {charge}/{cost}⚡',
    white_alliance: 'White Alliance',
    white_to_move: 'White to Move',
    green_to_move: 'Green to Move',
    check_white_to_move: 'Check · White to Move',
    check_green_to_move: 'Check · Green to Move',
    select_dest_tile: 'Select Destination Tile',
    select_ability_target: 'Select Ability Target',
    leader_thinking: '{name} Thinking…',
    leader_wins: '{name} Wins',
    match_drawn: 'Match Drawn',
    by_checkmate: 'By Checkmate',
    by_king_captured: 'By Defeating the King',
    by_resign: 'By Resignation',
    by_stalemate: 'By Stalemate',
    by_fifty_move: 'By 50-Move Rule',
    by_repetition: 'By Threefold Repetition',
    insufficient_material: 'Insufficient Material',
    moves_count: '{count} moves',
    doctor_doom_prevails: 'Doctor Doom Prevails',
    white_alliance_victory: 'White Alliance Victory',
    name_prevails: '{name} Prevails',
    frozen_short: 'Frozen',
    locked_short: 'Locked',
    in_check_short: 'In Check',
    no_target_short: 'No Target',
    used_short: 'Used',
    check_badge: 'Check',
    thinking_badge: 'Thinking…',
    vs_label: 'vs {name}',
    classic_short: 'Classic',
    abilities_short: 'Abilities',
    local_2p_short: 'Local 2-Player',
    diff_easy_short: 'Easy',
    diff_normal_short: 'Normal',
    diff_hard_short: 'Hard',
    diff_recruit_short: 'Recruit',
    diff_tactician_short: 'Tactician',
    diff_doom_short: 'Doom',
    portrait_short: 'Portrait',
    wide_short: 'Wide',
    turn_music_on: 'Turn music on',
    turn_music_off: 'Turn music off',
    next_track: 'Next track',
    free_action_cosmic: 'Free action · Targets one random enemy non-King/Queen piece',
    kills_label: '{count} Kills',
    if_selected_as: 'If selected as',
    role_based_abilities_header: 'Role-Based Abilities ({name}):',
    guide_tab_anime_chars: '35 Anime Characters & Abilities',
    guide_heroes_reserves_anime: 'Anime Heroes & Reserves',
    guide_heroes_reserves_marvel: 'Alliance & Reserves',
    guide_chars_count: '{count} Characters',
    guide_swap_hint: 'Click any Reserve card, then click any active non-King hero to swap before opening.',
    guide_reset_swap_hint: 'Reset the match to swap reserves into the starting formation (or summon via pawn promotion).',
    guide_swap_banner: 'Swap {name} in — choose any active hero below (except King).',
    guide_rivals_title: 'Rivals & Villains · Anime Forces',
    guide_doom_title: 'Doctor Doom’s Army · Controlled Forces',
    guide_rivals_sub: '{count} starting Anime rivals & bosses',
    guide_doom_sub: '16 starting pieces · Includes 4 Sentinels & 3 Haazareth Witches',
    heroes_label: 'Heroes: ',
    alliance_label: 'Alliance: ',
    rivals_label: 'Rivals: ',
    doom_army_label: 'Doom Army: ',
    backup_label: 'Backup',
    doom_backup_name: 'Latverian Doomblast',
    doom_backup_desc: 'Backup (witches fallen): Vaporize 1 enemy non-King within 2 squares (can break check).',
    promote_sub_anime_w: 'Anime Heroes Promotion',
    promote_sub_anime_g: 'Anime Rivals Promotion',
    promote_sub_marvel_w: 'Alliance Pawn Promotion',
    promote_sub_marvel_g: 'Doom Force Promotion',
    promote_aria: 'Choose pawn promotion hero',
    ability_target_aria: '(ability target)',
    legal_move_aria: '(legal move)',
    white_label: 'White',
    green_label: 'Green',
    summon_aria: 'Summon {name}',
    w_charge_label: 'W',
    g_charge_label: 'G',
    how_doomsday_plays: 'How Doomsday Chess Plays',
    how_anime_plays: 'How Anime War Chess Plays',
    guide_banner_sub: 'Standard chess rules govern movement, check, checkmate, castling, en passant, and pawn promotion. Check the corner role badge on every medallion to verify its chess piece type at a glance.',
    guide_cosmic_desc_full: 'Every 5 captures unlocks a free-action Cosmic Entity against any random enemy non-King/Queen piece. Exclusive Cosmic strikes (Reality Rip, Infinity Snap, Supernova Protocol) require their champion on the active team.',
    guide_momentum_desc_full: 'Charge builds up to 3 pips: +1 for every move (including captures), and +1 bonus for giving check. Spending 3 Charge unleashes any living piece’s signature ability once per match—support and defense powers act as free actions, while attacks, kills, or multi-tile movement end your turn.',
    guide_signals_desc_full: 'Gold sparks mark unused abilities. Sky-blue rings show shields and force fields; icy blue means frozen; violet means ability-locked. Abilities can never capture or freeze a King.',
    rule_k: 'Moves 1 square in any direction. Can castle once with an unmoved Rook when neither is in check or passes through attack.',
    rule_q: 'Slides any number of unobstructed squares horizontally, vertically, or diagonally.',
    rule_r: 'Slides any number of unobstructed squares along ranks or files.',
    rule_b: 'Slides any number of unobstructed squares diagonally on its starting square color.',
    rule_n: 'Leaps in an L-shape (two squares plus one perpendicular) and jumps cleanly over other pieces.',
    rule_p: 'Advances 1 square forward (or 2 from its starting rank), captures diagonally, supports en passant, and promotes on the far rank.',
    cosmic_captures_title: '5-Point Cosmic Abilities ({count} Captures)',
    guide_hero_img_alt: 'Overhead marble and slate chessboard with Alliance heroes facing Doctor Doom forces',
  },
  ar: {
    // Menu & Headings
    app_title_marvel: 'Avengers: Doomsday Chess',
    app_title_anime: 'Anime War Chess',
    app_title_chaos: 'Chaos Chess',
    app_title_ark: 'ARK Survival Chess',
    app_sub_marvel: 'قُد أبطال مارفل الأسطوريين ضد Doctor Doom في شطرنج تكتيكي بقدرات سينمائية وضربات كونية بعد 5 قتلى.',
    app_sub_anime: 'قُد أعظم أبطال الأنمي ضد الملوك والخصوم في شطرنج تكتيكي بقدرات واقعية مقتبسة من الأنمي.',
    app_sub_chaos: 'معركة فوضوية تضم 39 شخصية أسطورية من عوالم Sonic وGodzilla وGod of War وStar Wars وJurassic وAngry Birds Space وSpawn والمزيد.',
    app_sub_ark: 'قُد 166 مخلوقاً من عالم ARK: Survival — من التنانين والويفرن والعمالقة والزعماء إلى المفترسات ومخلوقات الـ Tek بقدرات دقيقة.',
    start_game: 'بدء المباراة',
    play_again: 'لعب مرة أخرى',
    new_game: 'مباراة جديدة',
    resume_game: 'متابعة اللعب',
    board_editor: 'محرر الرقعة والتشكيلة',
    options_settings: 'الخيارات والإعدادات',
    rules_pieces_abilities: 'القواعد والقطع والقدرات',
    switch_to_anime: 'الانتقال إلى Anime War Chess',
    switch_to_marvel: 'الانتقال إلى Avengers: Doomsday Chess',
    section_marvel: 'Doomsday',
    section_anime: 'Anime War',
    section_chaos: 'Chaos Chess',
    section_ark: 'ARK Survival',
    game_section: 'قسم اللعبة',
    section_desc: 'اختر القسم لاستبدال جميع قطع الرقعة والتشكيلة والقدرات.',
    section_editor_marvel: 'Avengers Doomsday',
    section_editor_anime: 'Anime War',
    section_editor_chaos: 'Chaos Chess',
    section_editor_ark: 'ARK Survival',
    preset_chaos_standard: 'التشكيلة القياسية',
    preset_chaos_titans: 'اللعب بالوحوش والأشرار',
    preset_chaos_jedi: 'نجوم الـ Jedi والوحوش',
    preset_ark_standard: 'تشكيلة ARK القياسية',
    preset_ark_bosses: 'اللعب بالعمالقة والزعماء',
    preset_ark_apex: 'المفترسات والتنانين',
    promote_desc_chaos: 'استدعِ وحشاً أو بطلاً احتياطياً من Chaos Chess لقيادة الرقعة.',
    promote_desc_ark: 'استدعِ مخلوقاً أو زعيم ARK من البرية الاحتياطية ليقود الهجوم على الرقعة.',
    promote_sub_chaos_w: 'ترقية أبطال Chaos',
    promote_sub_chaos_g: 'ترقية وحوش Chaos',
    promote_sub_ark_w: 'ترقية مخلوقات ARK',
    promote_sub_ark_g: 'ترقية زعماء وعمالقة ARK',
    guide_tab_chaos_chars: '39 شخصية Chaos وقدراتها',
    guide_tab_ark_chars: '166 مخلوق ARK وقدراته',
    guide_heroes_reserves_chaos: 'أبطال Chaos والاحتياط',
    guide_heroes_reserves_ark: 'مخلوقات ARK المروّضة والاحتياط',
    guide_chaos_titans_title: 'وحوش وأشرار Chaos',
    guide_chaos_titans_sub: '{count} من العمالقة وأسياد الـ Sith والخصوم',
    guide_ark_bosses_title: 'عمالقة وزعماء وحراس ARK',
    guide_ark_bosses_sub: '{count} من الزعماء والعمالقة والمفترسات العليا',
    how_chaos_plays: 'كيف تُلعب Chaos Chess',
    how_ark_plays: 'كيف تُلعب ARK Survival Chess',
    chaos_white_label: 'الأبطال',
    chaos_green_label: 'الوحوش والـ Sith',
    ark_white_label: 'المروّضات',
    ark_green_label: 'العمالقة والزعماء',
    search_creatures_placeholder: 'ابحث عن المخلوقات بالاسم أو الدور أو الفصيل...',

    // Status & HUD
    turn_white: 'دور الأبيض (اللاعب)',
    turn_green: 'دور الأخضر (الخصم)',
    turn_your: 'دورك الآن',
    turn_opponent: 'دور الخصم',
    ai_thinking: 'الحاسوب يفكر...',
    in_check: 'كش ملك!',
    checkmate: 'كش مات! انتهاء المعركة',
    stalemate: 'تعادل (مأزق لا حركات قانونية)!',
    draw: 'تعادل',
    victory: 'انتصار ساحق!',
    defeat: 'هزيمة!',
    undo: 'تراجع',
    hint: 'تلميح ذكي',
    flip: 'قلب الرقعة',
    sound: 'الصوت',
    resign: 'استسلام',
    again: 'إعادة',
    menu: 'القائمة',
    cancel: 'إلغاء',
    select: 'اختيار',
    save: 'حفظ',
    saved: 'تم الحفظ بنجاح',
    back: 'رجوع',
    apply_and_start: 'تطبيق وبدء اللعب',
    done: 'تم',
    power_details: 'تفاصيل القدرة',
    hide_details: 'إخفاء التفاصيل',
    use_ability: 'إطلاق القدرة',
    cancel_targeting: 'إلغاء التوجيه',
    ability_not_ready: 'القدرة غير جاهزة (تحتاج 3 شحنات)',

    // Settings
    language: 'اللغة / Language',
    lang_en: 'English (الإنجليزية)',
    lang_ar: 'العربية (Arabic)',
    map_theme: 'خريطة الساحة',
    map_classic: 'القلعة الكلاسيكية',
    map_space: 'كويكبات الفضاء',
    map_ocean: 'أسطول المحيط',
    map_classic_short: 'كلاسيكي',
    map_space_short: 'فضاء',
    map_ocean_short: 'المحيط',
    map_classic_desc: 'قلعة أوبسيديان ورقعة رخام زمردي',
    map_space_desc: 'فراغ كوني مليء بالنجوم وصخور كويكبات عائمة',
    map_ocean_desc: 'بحر عاصف مع حاملة طائرات وبوارج عائمة',
    ocean_storm: 'المطر والعاصفة (خريطة المحيط)',
    ocean_storm_desc: 'أمطار غزيرة، رذاذ ماء ومضات برق سينمائية',
    storm_on: 'العاصفة مفعّلة',
    storm_off: 'بحر هادئ',
    match_setup: 'إعدادات المعركة',
    ruleset: 'نظام القواعد',
    abilities_variant: 'القدرات الخاصة (شحن 3/3)',
    classic_variant: 'شطرنج كلاسيكي عادي',
    game_mode: 'نمط اللعب',
    mode_ai: 'ضد الذكاء الاصطناعي / الزعيم',
    mode_local: 'لاعبان محلياً (تمرير ولعب)',
    ai_difficulty: 'مستوى صعوبة الذكاء الاصطناعي',
    diff_recruit: 'مبتدئ (سهل)',
    diff_tactician: 'تكتيكي (متوسط)',
    diff_doom: 'Doom Master (صعب)',
    audio_music: 'الصوت والموسيقى التصويرية',
    music_on: 'الموسيقى مفعلة',
    music_off: 'الموسيقى معطلة',
    preview: 'معاينة',
    stop: 'إيقاف',
    repeat: 'تكرار المسار',
    play_once: 'تشغيل مرة واحدة',
    auto_next: 'المسار التالي تلقائياً',
    faint_bg: 'خافت (خلفية هادئة)',
    normal_vol: 'مستوى صوت عادي',
    music_vol: 'صوت الموسيقى',
    sound_fx: 'المؤثرات الصوتية',
    sfx_muted: 'المؤثرات مكتومة',
    sfx_active: 'المؤثرات مفعّلة',
    portrait_mode: 'عرض عمودي',
    widescreen_mode: 'عرض شاشة عريضة',

    // Presets
    presets: 'التشكيلات الجاهزة:',
    preset_fair: 'التشكيلة المتوازنة القياسية',
    preset_team_doom: 'اللعب بفريق Team Doom',
    preset_all_star_avengers: 'نجوم Avengers المجمّعون',
    preset_anime_standard: 'أبطال الأنمي ضد الخصوم',
    preset_anime_rivals: 'اللعب بـ Madara والخصوم',
    preset_anime_all_star: 'نجوم الشونين الخارقون',
    random_btn: 'Random',

    // Editor & Customization
    player: 'اللاعب',
    opponent: 'الخصم',
    piece_color: 'لون القطع',
    classic_white_emerald: 'كلاسيكي (أبيض ضد زمردي)',
    piece_skin: 'تصميم وشكل القطع',
    skin_imperial_crest: 'الختم الإمبراطوري',
    skin_obsidian_hex: 'السداسي المدرّع',
    skin_arcane_halo: 'الهالة السحرية',
    skin_prism_diamond: 'البلورة الماسية',
    skin_royal_shield: 'الدرع الملكي',
    skin_cyber_tek: 'نواة Tek التقنية',
    apply_both_sides: 'تطبيق على الطرفين',
    default_skin_reset: 'الشكل الافتراضي',
    back_rank: 'الصف الخلفي (الرتب الكبرى)',
    pawns: 'صف البيادق (المقدمة)',
    tap_to_swap: 'المس أي خانة للتبديل',
    cosmic_entities: 'الكيانات الكونية الخارقة',
    cosmic_entities_desc: 'اختر حتى 5 قدرات كيانات كونية كحد أقصى لهذا الفريق في المباراة.',
    player_only: 'للاعب فقط',
    both_share: 'مشترك للطرفين',
    all_for_both: 'الكل متاح للطرفين',
    needs_dr_doom: 'يتطلب Doctor Doom في الفريق',
    needs_god_emperor_doom: 'يتطلب God Emperor Doom في الفريق',
    needs_thanos: 'يتطلب Thanos في الفريق',
    needs_infinity_ultron: 'يتطلب Infinity Ultron في الفريق',
    max_cosmic_cap: 'الحد 5/5',
    equipped: 'مجهّز',
    off: 'معطل',
    tap_character_to_assign: 'انقر على أي شخصية لتعيينها في هذه الخانة على الرقعة.',
    slot: 'الخانة',
    kills: 'قتلى',
    moves: 'نقلات',
    wins: 'انتصارات',
    losses: 'هزائم',
    draws: 'تعادلات',

    // Role ability templates
    if_select_role: 'إذا اخترت {name} ليكون {role}، ستكون القدرة:',
    which_can: 'والتي يمكنها',
    all_role_abilities_for: 'جميع قدرات الأدوار لـ {name}:',

    // Promotion Modal
    promote_your_piece: 'ترقية البيدق',
    promote_desc_anime: 'استدعِ أحد أبطال الاحتياط أو ارتقِ بمحارب أنمي ليقود الرقعة.',
    promote_desc_marvel: 'استدعِ أبطال الاحتياط الخارقين، أو عزز تشكيلتك بدور استراتيجي حاسم.',
    promote_desc_doom: 'اختر المحارب الخاضع للسيطرة الذي سينضم للمعركة فوراً.',

    // Guide
    guide_title: 'دليل القواعد وقطع الشطرنج والقدرات',
    guide_subtitle: 'مرجع كامل لقواعد الشطرنج، حركات القطع، قدرات كل بطل وشرير، تبديل الاحتياط، والكيانات الكونية الخماسية.',
    guide_tab_all: 'جميع الأقسام',
    guide_tab_rules: 'القواعد وحركات القطع',
    guide_tab_characters: 'الشخصيات والقدرات',
    guide_tab_cosmic: 'الكيانات الكونية (5 قتلى)',
    how_it_plays: 'كيف تُلعب المباراة',
    how_it_plays_desc: 'تخضع اللعبة لقواعد الشطرنج الرسمية في الحركة والكش والمات والتبييت والأخذ بالتجاوز وترقية البيادق. تُشحن القدرات مع كل 3 نقاط زخم.',
    momentum_charge_title: 'شحن الزخم (قدرات 3/3)',
    momentum_charge_desc: 'يبنى الزخم حتى 3 نقاط: +1 لكل حركة (بما في ذلك الأسر)، و+1 مكافأة إضافية عند إعطاء كش ملك. استهلاك 3 نقاط يطلق القدرة الخاصة للقطعة الحية.',
    cosmic_entities_title: 'الكيانات الكونية (5 قتلى)',
    cosmic_entities_guide_desc: 'كل 5 عمليات أسر تفتح حركة مجانية لاستدعاء كيان كوني يسحق قطعة عدوة عشوائية من غير الملك والوزير.',
    signals_safety_title: 'إشارات الرقعة والأمان',
    signals_safety_desc: 'الشرارات الذهبية تدل على قدرة جاهزة. الحلقات الزرقاء تشير للدروع؛ الزرقة الجليدية تعني التجميد؛ والبنفسجي يعني حظر القدرة. لا يمكن استهداف الملك بالقدرات القاتلة أبداً.',
    chess_movement_title: 'أدوار القطع وحركاتها الرسمية',
    role_dynamic_title: 'القدرات الديناميكية حسب الدور',
    role_dynamic_desc: 'تتكيف قدرة كل شخصية أوتوماتيكياً بحسب موقعها ودورها (الملك، الوزير، القلعة، الفيل، الحصان، أو البيدق) على الرقعة:',
    role_k_desc: 'الحصن الملكي السيادي: درع دفاعي منيع يحمي الملك والحلفاء المجاورين من الأسر لمدة دور كامل.',
    role_q_desc: 'الإبادة المطلقة: هجوم واسع النطاق يبخر تهديدات الخصم عبر مسافات بعيدة.',
    role_r_desc: 'حصن القلعة الحصين: دفاع برجي صلب يقفل الصفوف ويمنح مناعة لدور كامل.',
    role_b_desc: 'الضربة القطرية: شق سحري قطري يخترق مسارات الفيل المتقدمة بدقة.',
    role_n_desc: 'صاعقة وثبة الحصان: قفزة رعدية تتجاوز الحواجز وتنقض لمباغتة الخصم.',
    role_p_desc: 'اندفاع الطليعة: هجوم متقدم يشق دفاعات الخصم الأمامية ويدفع البيادق للأمام.',
    reserve_swap_title: 'تبديل بطل الاحتياط',
    swap_in: 'تبديل للرقعة',
    reserve: 'احتياط',
    standoff_drawn: 'مباراة متعادلة',

    // Additional UI strings for full coverage
    board: 'الرقعة',
    rules_roster: 'القواعد والتشكيلة',
    back_to_board: 'العودة للرقعة',
    back_to_menu: 'العودة للقائمة',
    view_board: 'عرض الرقعة',
    selected: 'مختار',
    use_now: 'استخدم الآن',
    next: 'التالي',
    dismiss_hint: 'إخفاء التلميح',
    smart_hint: 'تلميح ذكي',
    flip_board: 'قلب الرقعة',
    mute_sound: 'كتم الصوت',
    unmute_sound: 'تشغيل الصوت',
    entities: 'الكيانات',
    cosmic_label: 'كوني',
    ready: 'جاهز',
    no_kq: 'بلا ملك/وزير',
    none: 'لا يوجد',
    last_label: 'آخر قدرة',
    pick_ready_hero: 'استخدم القدرة (اختر بطلاً جاهزاً)',
    no_ability_ready: 'لا توجد قدرة جاهزة',
    use_named_ability: 'استخدم {name}',
    abilities_charge_label: 'القدرات · {charge}/{cost}⚡',
    white_alliance: 'التحالف الأبيض',
    white_to_move: 'دور الأبيض للعب',
    green_to_move: 'دور الأخضر للعب',
    check_white_to_move: 'كش · دور الأبيض',
    check_green_to_move: 'كش · دور الأخضر',
    select_dest_tile: 'اختر مربع الوجهة',
    select_ability_target: 'اختر هدف القدرة',
    leader_thinking: '{name} يفكر…',
    leader_wins: 'فوز {name}',
    match_drawn: 'انتهت بالتعادل',
    by_checkmate: 'بكش مات',
    by_king_captured: 'بإسقاط الملك',
    by_resign: 'بالاستسلام',
    by_stalemate: 'بالمأزق (تعادل)',
    by_fifty_move: 'بقاعدة 50 نقلة',
    by_repetition: 'بتكرار الوضعية 3 مرات',
    insufficient_material: 'عدم كفاية القطع',
    moves_count: '{count} نقلة',
    doctor_doom_prevails: 'انتصار Doctor Doom',
    white_alliance_victory: 'انتصار White Alliance',
    name_prevails: 'انتصار {name}',
    frozen_short: 'مجمّد',
    locked_short: 'محظور',
    in_check_short: 'كش ملك',
    no_target_short: 'لا يوجد هدف',
    used_short: 'مُستخدمة',
    check_badge: 'كش',
    thinking_badge: 'يفكر…',
    vs_label: 'ضد {name}',
    classic_short: 'كلاسيكي',
    abilities_short: 'قدرات',
    local_2p_short: 'لاعبان محلياً',
    diff_easy_short: 'سهل',
    diff_normal_short: 'متوسط',
    diff_hard_short: 'صعب',
    diff_recruit_short: 'مبتدئ',
    diff_tactician_short: 'تكتيكي',
    diff_doom_short: 'Doom',
    portrait_short: 'عمودي',
    wide_short: 'عريض',
    turn_music_on: 'تشغيل الموسيقى',
    turn_music_off: 'إيقاف الموسيقى',
    next_track: 'المسار التالي',
    free_action_cosmic: 'حركة مجانية · تستهدف قطعة عدوة عشوائية من غير الملك والوزير',
    kills_label: '{count} قتلى',
    if_selected_as: 'إذا اختير كـ',
    role_based_abilities_header: 'قدرات الأدوار لـ ({name}):',
    guide_tab_anime_chars: '35 شخصية أنمي وقدراتها',
    guide_heroes_reserves_anime: 'أبطال الأنمي والاحتياط',
    guide_heroes_reserves_marvel: 'التحالف والاحتياط',
    guide_chars_count: '{count} شخصية',
    guide_swap_hint: 'اضغط على أي بطاقة احتياط ثم اضغط على أي بطل فعّال (غير الملك) لتبديله قبل بدء المباراة.',
    guide_reset_swap_hint: 'أعد بدء المباراة لتبديل الاحتياط في التشكيلة الأساسية (أو استدعهم عبر ترقية البيدق).',
    guide_swap_banner: 'تبديل {name} — اختر أي بطل فعّال بالأسفل (ما عدا الملك).',
    guide_rivals_title: 'الخصوم والأشرار · قوى الأنمي',
    guide_doom_title: 'جيش Doctor Doom · القوى الخاضعة للسيطرة',
    guide_rivals_sub: '{count} من خصوم وزعماء الأنمي الأساسيين',
    guide_doom_sub: '16 قطعة أساسية · تشمل 4 Sentinels و3 Haazareth Witches',
    heroes_label: 'الأبطال: ',
    alliance_label: 'التحالف: ',
    rivals_label: 'الخصوم: ',
    doom_army_label: 'جيش Doom: ',
    backup_label: 'قدرة احتياطية',
    doom_backup_name: 'Latverian Doomblast',
    doom_backup_desc: 'قدرة احتياطية (عند سقوط الساحرات): يبخر قطعة عدوة من غير الملك ضمن مربعين (يمكنها فك الكش).',
    promote_sub_anime_w: 'ترقية أبطال الأنمي',
    promote_sub_anime_g: 'ترقية خصوم الأنمي',
    promote_sub_marvel_w: 'ترقية بيدق التحالف',
    promote_sub_marvel_g: 'ترقية قوى Doom',
    promote_aria: 'اختر بطل ترقية البيدق',
    ability_target_aria: '(هدف القدرة)',
    legal_move_aria: '(حركة قانونية)',
    white_label: 'أبيض',
    green_label: 'أخضر',
    summon_aria: 'استدعاء {name}',
    w_charge_label: 'أ',
    g_charge_label: 'خ',
    how_doomsday_plays: 'كيف تُلعب Doomsday Chess',
    how_anime_plays: 'كيف تُلعب Anime War Chess',
    guide_banner_sub: 'تحكم قواعد الشطرنج الرسمية الحركة والكش والكش مات والتبييت والأخذ بالتجاوز وترقية البيادق. تحقق من شارة الدور في زاوية كل قطعة لمعرفة نوعها فوراً.',
    guide_cosmic_desc_full: 'كل 5 عمليات أسر تفتح كياناً كونياً كحركة مجانية ضد أي قطعة عدوة عشوائية من غير الملك والوزير. الضربات الكونية الحصرية (Reality Rip، Infinity Snap، Supernova Protocol) تتطلب وجود بطلها في الفريق.',
    guide_momentum_desc_full: 'يبنى الزخم حتى 3 نقاط: +1 لكل حركة (بما في ذلك الأسر)، و+1 مكافأة إضافية لإعطاء كش. صرف 3 نقاط يطلق قدرة أي قطعة حية مرة واحدة في المباراة — قدرات الدعم والدفاع حركات مجانية، بينما الهجمات أو الإزاحات الواسعة تنهي دورك.',
    guide_signals_desc_full: 'الشرارات الذهبية تشير لقدرة جاهزة غير مستخدمة. الحلقات الزرقاء السماوية تعني الدروع وحقول القوة؛ الأزرق الجليدي يعني التجميد؛ والبنفسجي يعني قفل القدرة. لا يمكن للقدرات أسر أو تجميد الملك أبداً.',
    rule_k: 'يتحرك مربعاً واحداً في أي اتجاه. يمكنه التبييت مرة واحدة مع قلعة لم تتحرك عندما لا يكون أي منهما تحت كش أو يعبر مربعاً مهدداً.',
    rule_q: 'ينزلق لأي عدد من المربعات الفارغة أفقياً أو عمودياً أو قطرياً.',
    rule_r: 'ينزلق لأي عدد من المربعات الفارغة على طول الصفوف أو الأعمدة.',
    rule_b: 'ينزلق لأي عدد من المربعات الفارغة قطرياً على نفس لون مربع بدايته.',
    rule_n: 'يقفز على شكل حرف L (مربعان ثم مربع عمودي) ويتخطى القطع الأخرى بسلاسة.',
    rule_p: 'يتقدم مربعاً واحداً للأمام (أو مربعين من صف البداية)، يأسر قطرياً، يدعم الأخذ بالتجاوز، ويُرقّى عند وصوله للصف الأخير.',
    cosmic_captures_title: 'القدرات الكونية الخماسية ({count} تصفيات)',
    guide_hero_img_alt: 'رقعة شطرنج من الرخام والأردواز عليها أبطال التحالف في مواجهة قوى Doctor Doom',
  },
};

// Global Translation Helper
export function t(key: string, lang: Language = 'en', params?: Record<string, string | number>): string {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  let text = dict[key] || TRANSLATIONS.en[key] || key;
  if (params) {
    Object.entries(params).forEach(([paramKey, val]) => {
      text = text.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(val));
    });
  }
  return text;
}

// Localized Character getter — keeps character names and titles in English as requested
export function getLocalizedCharacter(id: string, lang: Language = 'en') {
  const base = getCharacter(id);
  if (lang === 'ar' && ARABIC_CHARACTERS[id]) {
    const ar = ARABIC_CHARACTERS[id];
    return {
      ...base,
      lore: ar.lore || base.lore,
    };
  }
  return base;
}

// Localized Role Name getter
export function getLocalizedRole(role: PieceType, lang: Language = 'en'): string {
  if (lang === 'ar') {
    return ARABIC_ROLE_LABELS[role] || ROLE_NAMES[role];
  }
  return ROLE_NAMES[role];
}

// Localized Piece Color getter
export function getLocalizedPieceColor(colorId: PieceColorId, fallbackLabel: string, lang: Language = 'en'): string {
  if (lang === 'ar' && ARABIC_COLORS[colorId]) {
    return ARABIC_COLORS[colorId];
  }
  return fallbackLabel;
}

// Localized Cosmic Entity getter — keeps entity names and titles in English
export function getLocalizedCosmic(id: string, baseEntity: { name: string; title: string; attackName: string; summary: string }, lang: Language = 'en') {
  if (lang === 'ar' && ARABIC_COSMIC[id]) {
    const ar = ARABIC_COSMIC[id];
    return {
      ...baseEntity,
      summary: ar.summary,
    };
  }
  return baseEntity;
}

// Role Ability Description in Arabic
export function getLocalizedRoleAbility(charId: string, role: PieceType, lang: Language = 'en') {
  const charMap = CHARACTER_ROLE_ABILITIES[charId];
  const base = charMap ? charMap[role] : null;
  const roleLabel = getLocalizedRole(role, lang);
  const char = getLocalizedCharacter(charId, lang);

  if (!base) {
    if (lang === 'ar') {
      return {
        name: `قوة ${roleLabel}`,
        shortDesc: `تفعيل قدرة تكتيكية خاصة متوافقة مع دور ${roleLabel}.`,
      };
    }
    return {
      name: `${ROLE_NAMES[role]} Surge`,
      shortDesc: `Executes a tactical power suited for a ${ROLE_NAMES[role]}.`,
    };
  }

  if (lang === 'ar') {
    // Translate common anime and marvel abilities
    const arAbilities: Record<string, { name: string; shortDesc: string }> = {
      // Goku
      'Ultra Instinct Domain': {
        name: 'مجال الغريزة الفائقة',
        shortDesc: 'يحمي غوكو وجميع الحلفاء المجاورين من الأسر لمدة دور كامل.',
      },
      'Mastered UI Kamehameha': {
        name: 'كاميهاميها الغريزة الفائقة المتقنة',
        shortDesc: 'يطلق كاميهاميها هائلة حتى 4 مربعات في أي اتجاه للوزير لإسقاط قطعة معادية (ينهي الدور).',
      },
      'God Ki Bastion': {
        name: 'حصن الكي الإلهي',
        shortDesc: 'يثبت نفسه بكي الآلهة، مما يمنحه مناعة كاملة ضد الأسر والإزاحة لدور كامل.',
      },
      'Instant Transmission Strike': {
        name: 'ضربة الانتقال الآني',
        shortDesc: 'ينتقل آنياً قطرياً حتى 3 مربعات ليشطر خطوط الأعداء (ينهي الدور).',
      },
      'Kaio-ken Meteor Leap': {
        name: 'قفزة نيزك الكايوكين',
        shortDesc: 'يقفز على شكل حرف L متجاوزاً الحواجز ليسحق بيدقاً أو حصاناً معادياً (ينهي الدور).',
      },
      'Spirit Bomb Vanguard Rush': {
        name: 'اندفاع غينكي داما الطليعة',
        shortDesc: 'يوجه طاقة الكي 1-2 مربعات للأمام مباشرة لتحطيم دفاعات العدو ودفع البيادق.',
      },

      // Zoro
      'King of Hell Sovereign Ward': {
        name: 'درع ملك الجحيم السيادي',
        shortDesc: 'يشحن هاكي الملكي ليحمي نفسه والحلفاء المجاورين من الأسر لدور كامل.',
      },
      'Asura: Nine Sword Style Obliteration': {
        name: 'أشورا: إبادة أسلوب التسعة سيوف',
        shortDesc: 'يتحول لنمط أشورا ويطلق شقوق سيوف خضراء مرعبة تقطع قطعة العدو حتى 4 مربعات (ينهي الدور).',
      },
      'Great Dragon Shock Bulwark': {
        name: 'حصن تنين الصدمة العظيم',
        shortDesc: 'يثبت وقفته بنصل إينما العملاق مما يمنحه مناعة تامة لخطوة كاملة.',
      },
      '1080 Pound Phoenix': {
        name: 'العنقاء العيار 1080',
        shortDesc: 'يطلق ضربة سيف هوائية قطرية تقطع صفوف العدو حتى 3 مربعات (ينهي الدور).',
      },
      'Lion Song Blitz': {
        name: 'صاعقة أغنية الأسد السريعة',
        shortDesc: 'يقفز بخفة الحصان متجاوزاً الحواجز ليسل سيفه ويقطع قطعة معادية مباغتة.',
      },
      'Three Thousand Worlds Rush': {
        name: 'اندفاع العوالم الثلاثة آلاف',
        shortDesc: 'يدور بسيوفه الثلاثة ليخترق خط الطليعة للأمام ويزيح دفاعات الخصم.',
      },

      // Naruto
      'Sage of Six Paths Sanctuary': {
        name: 'ملاذ حكيم المسارات الستة',
        shortDesc: 'ينشر كرات غودوداما ليحمي نفسه والحلفاء المجاورين من الأسر لدور كامل.',
      },
      'Tailed Beast Planetary Rasenshuriken': {
        name: 'راسين شوريكين الكواكب الوحشية',
        shortDesc: 'يطلق راسين شوريكين عملاقة تهلك قطعة العدو حتى 4 مربعات (ينهي الدور).',
      },
      'Kurama Avatar Iron Bastion': {
        name: 'حصن كوراما الذهبي الحديدي',
        shortDesc: 'يتجسد في درع كوراما الذهبي ويمنح نفسه مناعة كاملة ضد الأسر لمدة دور.',
      },
      'Flying Raijin Slash': {
        name: 'شق الرايجين الطائر',
        shortDesc: 'ينتقل قطرياً بسرعة البرق الأصفر ليضرب قطعة معادية (ينهي الدور).',
      },
      'Sage Frog Kumite Leap': {
        name: 'قفزة كوميتيه الضفدع الحكيم',
        shortDesc: 'يقفز بنمط الناسك فوق العوائق ويضرب قطعة معادية بطاقة الطبيعة الخفية.',
      },
      'Multi Shadow Clone Vanguard': {
        name: 'طليعة نسخ الظل المتعددة',
        shortDesc: 'يستدعي سرباً من نسخ الظل تندفع للأمام وتقتلع بيادق الخصم المتقدمة.',
      },

      // Luffy
      'Sun God Nika Liberty Haven': {
        name: 'ملاذ حرية إله الشمس نيكا',
        shortDesc: 'يحول الأرض لمطاط مرن يحمي لوفي وجميع رفاقه المجاورين من الأسر لدور كامل.',
      },
      'Gear 5 Bajrang Gun': {
        name: 'الغير 5: قبضة باجرانغ غان العملاقة',
        shortDesc: 'يقبض بقبضة بحجم جزيرة تنزل من السماء لتسحق أي قطعة معادية حتى 4 مربعات.',
      },
      'Rubberized Fortress': {
        name: 'قلعة المطاط العاكسة',
        shortDesc: 'يعكس كل هجمات الخصم ويثبت مناعته الكاملة لدور كامل.',
      },
      'Gum-Gum Lightning Diagonal Strike': {
        name: 'صاعقة مطاط البرق القطرية',
        shortDesc: 'يمسك بصاعقة برقية ويلقيها قطرياً ليصيب قطعة معادية عبر مسار الفيل.',
      },
      'Rocket Leap Ambush': {
        name: 'كمين قفزة الصاروخ المطاطية',
        shortDesc: 'يتمدد ويقذف نفسه في مسار L فوق القطع ليدهس قطعة معادية.',
      },
      'Gatling Vanguard Sweep': {
        name: 'وابل غاتلينغ الكاسح للطليعة',
        shortDesc: 'يمطر الصف الأمامي بمئات اللكمات المطاطية السريعة لتحطيم دفاعات العدو.',
      },

      // Gojo
      'Unlimited Void Domain Expansion': {
        name: 'توسع المجال: الفراغ اللانهائي',
        shortDesc: 'يغمر عقول الأعداء بمعلومات لا نهائية ويحمي نفسه والحلفاء لدور كامل.',
      },
      'Hollow Purple Obliteration': {
        name: 'محو البنفسجي الأجوف (هولو بيربل)',
        shortDesc: 'يدمج الجذب والدفع ليطلق كتلة افتراضية تمحو أي قطعة معادية حتى 4 مربعات.',
      },
      'Infinity Barrier Bastion': {
        name: 'حصن حاجز اللانهائية المطلق',
        shortDesc: 'يفعل اللانهائية المطلقة بحيث لا يمكن لأي هجوم أو أسر أن يمسه لدور كامل.',
      },
      'Blue Gravitational Pull Strike': {
        name: 'ضربة السحب الجاذبي الأزرق',
        shortDesc: 'يحدث نقطة جذب فراغية تسحب قطعة العدو قطرياً وتصيبها بدقة.',
      },
      'Red Repulsion Space Jump': {
        name: 'قفزة التنافر الأحمر الفضائية',
        shortDesc: 'يقفز فوق العوائق بقوة التنافر المتفجرة ليسحق قطعة معادية في مسار L.',
      },
      'Six Eyes Vanguard Push': {
        name: 'دفع طليعة الأعين الستة',
        shortDesc: 'يقرأ طاقة اللعنات بدقة ويدفع خط الطليعة للأمام مخترقاً حواجز الخصم.',
      },

      // Sukuna
      'Malevolent Shrine Sovereignty': {
        name: 'سيادة ضريح الخبيث',
        shortDesc: 'يفتح مجاله المرعب ليحمي نفسه وحلفاءه المجاورين من الأسر لدور كامل.',
      },
      'World-Bisecting Slash': {
        name: 'شق العالم القاطع للوجود (World Slash)',
        shortDesc: 'يقطع نسيج الفضاء نفسه ليمحو قطعة العدو المستهدفة حتى 4 مربعات.',
      },
      'Four-Arm Cleave Citadel': {
        name: 'قلعة الأذرع الأربع الدفاعية',
        shortDesc: 'يثبت دفاعه بأذرعه الأربع وأسلحته الملعونة مع مناعة تامة لخطوة كاملة.',
      },
      'Dismantle Diagonal Slash': {
        name: 'شق التفكيك القطري (ديسمانتل)',
        shortDesc: 'يطلق شفرة تفكيك غير مرئية تقطع خطوط الخصم القطرية حتى 3 مربعات.',
      },
      'Cursed Lightning Leap': {
        name: 'وثبة البرق الملعون',
        shortDesc: 'يقفز بقوة شيطانية عبر حواجز الرقعة وينقض على بيدق أو حصان معادٍ.',
      },
      'Flame Arrow Vanguard Incineration': {
        name: 'حرق سهم اللهب لطليعة العدو',
        shortDesc: 'يطلق سهم اللهب (فوغا) ليحرق خط البيادق الأمامي في انفجار بركاني.',
      },

      // Madara
      'Perfect Susanoo Divine Aegis': {
        name: 'درع السوسانو الكامل الإلهي',
        shortDesc: 'يحيط نفسه بسوسانو مهيب يحميه وجميع حلفائه المجاورين من الأسر لدور كامل.',
      },
      'Heaven Concealed Dual Meteor': {
        name: 'نيزك السماء المزدوج المدمر',
        shortDesc: 'يسقط نيزكاً ضخماً من السماء يسحق قطعة العدو المستهدفة حتى 4 مربعات.',
      },
      'Uchiha Majestic Attire Bastion': {
        name: 'حصن رداء الأوتشيها المهيب',
        shortDesc: 'يكتسي بدرع السوسانو المصفح مانحاً نفسه مناعة كاملة ضد الأسر والإزاحة لدور كامل.',
      },
      'Majestic Fire Annihilation Strike': {
        name: 'إبادة نيران الإطفاء المهيبة القطرية',
        shortDesc: 'ينفث بحراً من نيران الكاتون القطرية يحرق قطع الخصم المتقدمة عبر مسار الفيل.',
      },
      'Wood Clone Ambush Leap': {
        name: 'وثبة كمين نسخ الخشب',
        shortDesc: 'يقفز فوق العوائق بنسخة خشبية مباغتة ليقضي على بيدق أو حصان للخصم.',
      },
      'Limbo Border Jail Vanguard Strike': {
        name: 'ضربة طليعة سجن الليمبو الخفية',
        shortDesc: 'يطلق ظلال الليمبو الخفية لتقتلع خط البيادق الأمامي المعادي.',
      },

      // Doom
      'Latverian Sovereign Bastion': {
        name: 'حصن لاتفيريا السيادي',
        shortDesc: 'يفعل حاجز دروع الفولاذ والسحر لحماية دووم وجميع الحلفاء المجاورين من الأسر لدور كامل.',
      },
      'Cosmic Siphon Hex Ray': {
        name: 'شعاع سحب الطاقة الكونية',
        shortDesc: 'يوجه دووم شعاع طاقة ساحقاً عبر مسار الوزير حتى 4 مربعات ليسقط قطعة العدو.',
      },
      'Doombot Decoy Citadel': {
        name: 'قلعة بديل الدوومبوت',
        shortDesc: 'يستبدل نفسه بـ دوومبوت خادع مانحاً نفسه حصانة كاملة ضد الأسر لدور كامل.',
      },
      'Mystic Crimson Band Strike': {
        name: 'ضربة الأربطة القرمزية السحرية',
        shortDesc: 'يطلق أربطة سيتوراك القرمزية قطرياً لتكبيل وقنص قطعة معادية حتى 3 مربعات.',
      },
      'Nanotech Jetpack Blitz': {
        name: 'صاعقة محركات النانو التكتيكية',
        shortDesc: 'يحلق بمحركاته النفاثة فوق الحواجز لينقض في مسار L ويسحق قطعة معادية.',
      },
      'Latverian Iron Legion Vanguard': {
        name: 'طليعة الفيلق الحديدي اللاتفيري',
        shortDesc: 'يوجه الحرس الفولاذي ليدك صف البيادق الأمامي ويزيح دفاعات الخصم.',
      },

      // Captain America
      'Rally the Avengers Ward': {
        name: 'نداء حشد المنتقمين',
        shortDesc: 'يرفع درعه وصيحته الشهيرة ليوفر حماية كاملة لنفسه وللحلفاء المجاورين لدور كامل.',
      },
      'Vibranium Kinetic Ricochet': {
        name: 'ارتداد درع الفيبرانيوم الحركي',
        shortDesc: 'يلقي بدرعه ليرتد بقوة فائقة حتى 4 مربعات ويسقط قطعة معادية (ينهي الدور).',
      },
      'Unbroken Sentinel Bulwark': {
        name: 'حصن الحارس الصامد الذي لا ينكسر',
        shortDesc: 'يتحصن خلف درع الفيبرانيوم مانحاً نفسه مناعة مطلقة لدور كامل.',
      },
      'Shield Bash Diagonal Pierce': {
        name: 'اختراق ضربة الدرع القطرية',
        shortDesc: 'ينطلق قطرياً ليصدم قطعة العدو بحافة الدرع حتى 3 مربعات.',
      },
      'Acrobatic Jump Strike': {
        name: 'ضربة القفزة البهلوانية',
        shortDesc: 'يقفز برشاقة فوق الحواجز على شكل L ليسقط بيدقاً أو حصاناً معادياً.',
      },
      'Freedom March Vanguard Rush': {
        name: 'اندفاع طليعة مسيرة الحرية',
        shortDesc: 'يتقدم للأمام ويحطم دفاعات العدو الأمامية بضربة درع مباشرة.',
      },
      // Knull
      'Abyssal Void Throne': {
        name: 'Abyssal Void Throne',
        shortDesc: 'يستدعي ظلام الهاوية البدائي لحماية Knull وجميع الحلفاء المجاورين من الأسر لمدة دور كامل.',
      },
      'All-Black Necrosword Cleave': {
        name: 'All-Black Necrosword Cleave',
        shortDesc: 'يوجه ضربة السيف الأسود القاتل للآلهة حتى 4 مربعات في أي اتجاه للوزير لإسقاط قطعة عدوة (ينهي الدور).',
      },
      'Klyntar Hive Citadel': {
        name: 'Klyntar Hive Citadel',
        shortDesc: 'يكسو نفسه بدرع الهاوية الحي مانحاً مناعة كاملة ضد الأسر والإزاحة لمدة دور كامل.',
      },
      'Void Tendril Impale': {
        name: 'Void Tendril Impale',
        shortDesc: 'يخترق قطرياً حتى 3 مربعات بمجسات السيمبيوت الحادة لإسقاط عدو (ينهي الدور).',
      },
      'Grendel Symbiote Leap': {
        name: 'Grendel Symbiote Leap',
        shortDesc: 'ينقض فوق العوائق على شكل حرف L على متن تنين الهاوية لمباغتة هدف وسحقه (ينهي الدور).',
      },
      'Symbiote Horde Vanguard': {
        name: 'Symbiote Horde Vanguard',
        shortDesc: 'يطلق موجة من السيمبيوت المظلم للأمام مباشرة لتحطيم بيادق المقدمة ودفعها للخلف.',
      },

      // Venom
      'We Are Venom Ward': {
        name: 'We Are Venom Ward',
        shortDesc: 'يلف درع السيمبيوت الحي حول Venom وجميع الحلفاء المجاورين لحمايتهم من الأسر لمدة دور كامل.',
      },
      'Lethal Protector Devour': {
        name: 'Lethal Protector Devour',
        shortDesc: 'ينقض بفكي السيمبيوت الضخمين حتى 4 مربعات في أي اتجاه للوزير للقضاء على قطعة عدوة (ينهي الدور).',
      },
      'Symbiote Carapace Bastion': {
        name: 'Symbiote Carapace Bastion',
        shortDesc: 'يتصلب في صدفة حيوية سوداء مانحاً مناعة كاملة ضد الأسر لمدة دور كامل.',
      },
      'Tendril Lash Diagonal': {
        name: 'Tendril Lash Diagonal',
        shortDesc: 'يلسع قطرياً بمجسات سوداء حادة حتى 3 مربعات لاختراق خطوط العدو (ينهي الدور).',
      },
      'Web-Swing Ambush Leap': {
        name: 'Web-Swing Ambush Leap',
        shortDesc: 'يتأرجح فوق الرقعة على شكل حرف L متجاوزاً الحواجز لينقض على قطعة عدوة (ينهي الدور).',
      },
      'Symbiote Surge Vanguard': {
        name: 'Symbiote Surge Vanguard',
        shortDesc: 'يندفع للأمام بموجة سيمبيوت شرسة تدفع بيادق العدو الأمامية مربعين للخلف.',
      },
      // Thanos (Six Infinity Stones)
      'Soul Stone Sanctuary': {
        name: 'Soul Stone Sanctuary',
        shortDesc: 'يستدعي طاقة حجر الروح البرتقالي لحماية Thanos وجميع الحلفاء المجاورين من الأسر لمدة دور كامل.',
      },
      'Power & Space Obliteration': {
        name: 'Power & Space Obliteration',
        shortDesc: 'يطلق شعاع قفاز اللانهاية حتى 4 مربعات في أي اتجاه للوزير لإسقاط قطعة معادية (ينهي الدور).',
      },
      'Time & Mind Stone Bastion': {
        name: 'Time & Mind Stone Bastion',
        shortDesc: 'يثبّت إرادته بحجري الزمن والعقل مانحاً نفسه مناعة كاملة ضد الأسر والإزاحة لدور كامل.',
      },
      'Reality Stone Shatter': {
        name: 'Reality Stone Shatter',
        shortDesc: 'يحوّل الواقع إلى شظايا هشة قطرياً حتى 3 مربعات للقضاء على عدو (ينهي الدور).',
      },
      'Space Stone Portal Ambush': {
        name: 'Space Stone Portal Ambush',
        shortDesc: 'يطوي بوابات حجر الفضاء الزرقاء على شكل حرف L متجاوزاً الحواجز لسحق قطعة عدوة (ينهي الدور).',
      },
      'Time Stone Reversal': {
        name: 'Time Stone Reversal',
        shortDesc: 'يطلق موجات زمنية خضراء أمامه لمربع أو مربعين لتجميد قطعة العدو ودفعها للخلف.',
      },
      // Infinity Ultron
      'Mind Stone Ascension Ward': {
        name: 'Mind Stone Ascension Ward',
        shortDesc: 'يسقط هالة حجر العقل الذهبية لحماية Infinity Ultron والحلفاء المجاورين لمدة دور كامل.',
      },
      'Galaxy-Biting Maw Blast': {
        name: 'Galaxy-Biting Maw Blast',
        shortDesc: 'يدمج أحجار اللانهاية الستة في شعاع كوني يمتد حتى 4 مربعات لإبادة قطعة معادية (ينهي الدور).',
      },
      'Infinite Vibranium Citadel': {
        name: 'Infinite Vibranium Citadel',
        shortDesc: 'يقفل دروع الفيبرانيوم المشبعة بالأحجار الستة لمنح مناعة كاملة ضد الأسر والإزاحة لدور كامل.',
      },
      'Cosmic Twin-Lance Slash': {
        name: 'Cosmic Twin-Lance Slash',
        shortDesc: 'يشق برمحه الكوني المزدوج قطرياً حتى 3 مربعات لإسقاط عدو (ينهي الدور).',
      },
      'Multiverse Reality Punch': {
        name: 'Multiverse Reality Punch',
        shortDesc: 'يحطّم جدران الأكوان على شكل حرف L فوق العوائق لسحق قطعة عدوة (ينهي الدور).',
      },
      'Sentry Pulse Repulse': {
        name: 'Sentry Pulse Repulse',
        shortDesc: 'يطلق صدمة الأحجار الستة لمربع أو مربعين أمامه لتحطيم دروع العدو ودفع الخصوم للخلف.',
      },
      // God Emperor Doom
      'Battleworld Sovereign Throne': {
        name: 'Battleworld Sovereign Throne',
        shortDesc: 'يشع نور البيوندرز الأبيض لحماية God Emperor Doom والحلفاء المجاورين من الأسر لمدة دور كامل.',
      },
      "Beyonders' Omega Decree": {
        name: "Beyonders' Omega Decree",
        shortDesc: 'يعيد كتابة واقع Battleworld حتى 4 مربعات في أي اتجاه للوزير لمحو عدو (ينهي الدور).',
      },
      'Molecule Man Sanctuary': {
        name: 'Molecule Man Sanctuary',
        shortDesc: 'يثبّت نسيج الزمكان حوله مانحاً نفسه مناعة كاملة ضد الأسر لمدة دور كامل.',
      },
      'Battleworld White Lightning': {
        name: 'Battleworld White Lightning',
        shortDesc: 'يرسل برق البيوندرز الأبيض الزمردي قطرياً حتى 3 مربعات لإسقاط عدو (ينهي الدور).',
      },
      'Omnipotent Reality Fold': {
        name: 'Omnipotent Reality Fold',
        shortDesc: 'يطوي أقاليم Battleworld على شكل حرف L متجاوزاً الحواجز لضرب قطعة عدوة (ينهي الدور).',
      },
      'Thor Corps Judgment': {
        name: 'Thor Corps Judgment',
        shortDesc: 'يستدعي رعد Battleworld لمربع أو مربعين أمامه لدفع طليعة العدو للخلف.',
      },
    };

    if (arAbilities[base.name]) {
      return {
        name: base.name,
        shortDesc: arAbilities[base.name].shortDesc,
      };
    }

    // Accurate Arabic descriptions for non-combat ARK support, carrier, fortress, and torpor roles
    if (charId.startsWith('ark-')) {
      const arkArch = ARK_META[charId]?.archetype;
      const n = char.shortName;
      if (arkArch === 'healer-sanctuary') {
        const healerAr: Record<PieceType, string> = {
          k: `يطهّر ${n} حالة الشلل والقفل ويحمي نفسه والحلفاء المجاورين بدرع الملاذ لدور كامل (بدون هجوم).`,
          q:
            charId === 'ark-oasisaur'
              ? `يُنعش ${n} أقوى قطعة حليفة سقطت إلى مربع فارغ (ينهي الدور) أو يعالج ويحمي عنقود الحلفاء (بدون هجوم).`
              : `يطلق ${n} نبضة شفاء وتطهير في أي مكان لحماية الحليف المختار والحلفاء المجاورين (بدون هجوم).`,
          r: `يحمي ${n} نفسه بدرع حصين ويُنشئ قبة ملاذ تطهّر وتحمي الحلفاء وتصد بيادق العدو (بدون هجوم).`,
          b:
            charId === 'ark-snow-owl'
              ? `يعالج ${n} ويحمي عنقود الحلفاء أو يجمّد خصماً ضمن 4 مربعات بدرع تجميد علاجي لدور كامل (بدون قتل).`
              : `يعالج ${n} الحليف المستهدف ومحيطه ويطهّرهم بدرع واقٍ لدور كامل (بدون هجوم).`,
          n: `ينقذ ${n} حليفاً بتبادل فوري للموقع ويطهّر ويحمي كليهما بدرع الملاذ لدور كامل (بدون هجوم).`,
          p: `يطهّر ${n} ويحمي حليفاً مجاوراً ونفسه ويبث هالة دافئة لصد بيادق العدو (بدون هجوم).`,
        };
        return { name: base.name, shortDesc: healerAr[role] };
      }
      if (arkArch === 'carrier-transport') {
        const isParasaur =
          charId === 'ark-parasaur' || charId === 'ark-tek-parasaur';
        const carrierAr: Record<PieceType, string> = {
          k: `يدرّع ${n} الحلفاء المجاورين${isParasaur ? ' ويطلق نبضة رادار لقفل قدرات المتسللين' : ' ضمن حراسة القافلة'} (بدون هجوم).`,
          q: `ينفذ ${n} إنزالاً جوياً ينقل فيه أي حليف (حتى 4 مربعات) إلى مربع آمن ويمنحه درعاً واقياً (ينهي الدور، بدون هجوم).`,
          r: `يحرس ${n} موكباً دفاعياً يحمي الحلفاء المجاورين ويقفل قدرات الخصوم القريبين بالرادار (بدون هجوم).`,
          b: `يتبادل ${n} الموقع تكتيكياً مع حليف ضمن 4 مربعات ويطهّره ويمنحه درعاً لدور كامل (بدون هجوم).`,
          n: `يحلق ${n} في قفزة L آمنة إلى مربع فارغ ليحمي الحلفاء عند الهبوط ويقفل الأعداء المجاورين (ينهي الدور، بدون قتل).`,
          p: isParasaur
            ? `يطلق ${n} مسح سونار لقفل وتجميد خصم أو يرافق حليفاً بدرع واقٍ (بدون قتل).`
            : `يرافق ${n} حليفاً بدرع واقٍ أو يربك ويجمد خصماً أمامه لمدة دور كامل (بدون قتل).`,
        };
        return { name: base.name, shortDesc: carrierAr[role] };
      }
      if (arkArch === 'fortress-bastion') {
        const fortressAr: Record<PieceType, string> = {
          k: `يفعّل ${n} حصناً منيعاً يمنح نفسه وحليفاً مناعة حصن ويحمي الحلفاء المجاورين (بدون هجوم).`,
          q: `يبني ${n} جدار حقل قوة مؤقت على مربع فارغ يحجب خطوط العدو ويدرّع الحلفاء ويدفع الأعداء للخلف دون قتل.`,
          r: `يتحصن ${n} بصدفة درعية عاكسة مع مناعة كاملة للأسر ويحمي الحلفاء المجاورين ويبعد الخصوم دون قتل.`,
          b: `يضع ${n} حاجز حقل قوة قطرياً لإغلاق المسارات الخطرة ويمنح نفسه درعاً واقياً لدور كامل (بدون هجوم).`,
          n: `يتبادل ${n} الموقع مع حليف مهدد ليحل محله بصدفة حصينة ويحميه بدرع واقٍ (بدون هجوم).`,
          p: `يبني ${n} متراس حقل قوة أو يدفع خصماً أمامه للخلف دون قتله لحماية الخطوط.`,
        };
        return { name: base.name, shortDesc: fortressAr[role] };
      }
      if (arkArch === 'torpor-control') {
        const torporAr: Record<PieceType, string> = {
          k: `يحمي ${n} الحلفاء المجاورين بدرع مهدئ ويقفل قدرات الخصوم الملاصقين (بدون قتل).`,
          q: `يحقن ${n} تخديراً يخترق الدروع ويجمد ويقفل خصماً ومحيطه لدور كامل مع سحب/إرباك دون قتل.`,
          r: `يتحصن ${n} بمناعة كاملة للأسر وينشر سحابة تخدير تجمد وتقفل الخصوم القريبين لدور كامل (بدون قتل).`,
          b: `يصيب ${n} خصماً حتى 4 مربعات بسهم مخدر يزيل الدروع ويجمد حركته وقدراته لدور كامل (بدون قتل).`,
          n: `يباغت ${n} خصماً في نطاق قريب فيصعقه بالتخدير ويقفل قدراته ويزيحه عن موضعه دون قتله.`,
          p: `يشل ${n} خصماً أمامه بالتخدير ويقفل قدراته ويدفعه للخلف دون قتله.`,
        };
        return { name: base.name, shortDesc: torporAr[role] };
      }
    }

    // Rich Arabic role-based fallback keeping character name and ability title in English
    const roleFallback: Record<PieceType, { name: string; shortDesc: string }> = {
      k: {
        name: base.name,
        shortDesc: `يُفعّل ${char.shortName} هالة دفاعية ملكية تحميه وجميع الحلفاء المجاورين من الأسر لمدة دور كامل.`,
      },
      q: {
        name: base.name,
        shortDesc: `يطلق ${char.shortName} هجوماً خارقاً حتى 4 مربعات في أي اتجاه للوزير لإسقاط قطعة معادية (ينهي الدور).`,
      },
      r: {
        name: base.name,
        shortDesc: `يتحصّن ${char.shortName} بطاقة البرج القلعي مانحاً نفسه مناعة كاملة ضد الأسر والإزاحة لدور كامل.`,
      },
      b: {
        name: base.name,
        shortDesc: `يشق ${char.shortName} الممرات القطرية حتى 3 مربعات بضربة دقيقة لاختراق خطوط العدو (ينهي الدور).`,
      },
      n: {
        name: base.name,
        shortDesc: `يقفز ${char.shortName} على شكل حرف L متجاوزاً الحواجز لمباغتة قطعة معادية وإسقاطها (ينهي الدور).`,
      },
      p: {
        name: base.name,
        shortDesc: `ينطلق ${char.shortName} للأمام مباشرة لتحطيم دفاعات الطليعة وإبعاد بيادق الخصم.`,
      },
    };
    return roleFallback[role];
  }

  return {
    name: base.name,
    shortDesc: base.shortDesc,
  };
}

// React Context for clean access across all components
interface I18nContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  isRtl: boolean;
  getChar: (id: string) => ReturnType<typeof getLocalizedCharacter>;
  getRole: (role: PieceType) => string;
  getPieceColor: (colorId: PieceColorId, fallback: string) => string;
  getRoleAbility: (charId: string, role: PieceType) => ReturnType<typeof getLocalizedRoleAbility>;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => loadSavedLanguage());

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    saveLanguage(lang);
  };

  useEffect(() => {
    saveLanguage(language);
  }, [language]);

  const value: I18nContextValue = {
    language,
    setLanguage,
    t: (key, params) => t(key, language, params),
    isRtl: language === 'ar',
    getChar: (id) => getLocalizedCharacter(id, language),
    getRole: (role) => getLocalizedRole(role, language),
    getPieceColor: (colorId, fallback) => getLocalizedPieceColor(colorId, fallback, language),
    getRoleAbility: (charId, role) => getLocalizedRoleAbility(charId, role, language),
  };

  return React.createElement(I18nContext.Provider, { value }, children);
};

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    const lang = loadSavedLanguage();
    return {
      language: lang,
      setLanguage: saveLanguage,
      t: (key, params) => t(key, lang, params),
      isRtl: lang === 'ar',
      getChar: (id) => getLocalizedCharacter(id, lang),
      getRole: (role) => getLocalizedRole(role, lang),
      getPieceColor: (colorId, fallback) => getLocalizedPieceColor(colorId, fallback, lang),
      getRoleAbility: (charId, role) => getLocalizedRoleAbility(charId, role, lang),
    };
  }
  return ctx;
}
