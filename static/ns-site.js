(function () {
  'use strict';
  const LANG_KEY = 'ns_lang';

  /* ═══════════════════════════════════════════════════════════════
     GLOBAL TARJIMALAR (navbar, footer, index sahifasi)
     Xizmat sahifalari uchun qo'shimcha lug'at: NS_PAGE_DICT
  ═══════════════════════════════════════════════════════════════ */
  const T = {
    uz: {
      navHome:        'Asosiy',
      navServices:    'Xizmatlar ▼',
      navRegister:    "Ro'yxatdan o'tish",
      footerAbout:    "Sifatli poligrafiya va kreativ dizayn xizmatlari. Sizning g'oyangizni haqiqatga aylantiramiz.",
      footerServicesH:'Xizmatlarimiz',
      footerContactH: 'Aloqa',
      footerLinkBanner:'Banner xizmati',
      footerLinkVizitka:'Vizitka bosish',
      footerLinkLogo: 'Logo dizayn',
      footerAddr:     '📍 Manzil: Nekroʻz koʻchasi, 112, Ravonak mahalla fuqarolar yigʻini, Samarqand tumani',
      footerTel:      '📞 Tel: +998 97 924 72 21',
      footerHours:    '⏰ Ish vaqti: 09:00 - 18:00',
      footerTelegram: 'Telegram',
      copyright:      '© 2026 N&S Studio. Barcha huquqlar himoyalangan.',
      heroTitle:      "SIZNING G'OYANGIZ — <br /><span class='neon-highlight'>BIZNING MUKAMMAL IJROMIZ</span>",
      heroDesc:       "Vizitkadan tortib ulkan bannerlargacha — har bir detalda aniqlik va yorqinlik.",
      btnOrder:       'BUYURTMA BERISH',
      btnServices:    'XIZMATLAR',
      portfolioTitle: 'ASOSIY <span class="highlight">ISH NAMUNALARI</span>',
      officeTitle:    'OFIS VA <span class="highlight">TEZKOR XIZMATLAR</span>',
      call:           "Hoziroq qo'ng'iroq qiling",
      visit:          "Do'konga tashrif buyuring",
      office1h:       'Kserokopiya va Chop Etish',
      office1p:       'A4, A3 formatlarda rangli va oq-qora sifatli nusxalash hamda chop etish.',
      office2h:       'Kitob va Broshyura',
      office2p:       'Hujjatlarni kitob holiga keltirish, prujinali va qattiq muqovalash.',
      office3h:       'Hujjatlar bilan ishlash',
      office3p:       "Obyektivka, ma'lumotnomalar va professional rezyume (CV) tayyorlash.",
      office4h:       'PDF va Skanerlash',
      office4p:       "Qog'oz hujjatlarni yuqori sifatda skanerlash va PDF formatiga o'tkazish.",
      office5h:       'Hujjat uchun rasm',
      office5p:       "3x4 va boshqa o'lchamdagi rasmlarga lahzali tushirish va chop etish.",
      office6h:       "Ma'lumotlar bazasi",
      office6p:       "Xodimlar ro'yxati va boshqa turdagi murakkab jadvallarni shakllantirish.",
      orderModalTitle:'Buyurtma berish',
      orderFirstName: 'Ism',
      orderLastName:  'Familiya',
      orderPhone:     'Telefon (+998...)',
      orderNotes:     "Qo'shimcha (ixtiyoriy)",
      orderCancel:    'Bekor qilish',
      orderSubmit:    'Telegramga yuborish',
      orderOk:        "Buyurtma yuborildi. Tez orada siz bilan bog'lanamiz.",
      orderErr:       'Yuborishda xatolik. Internet yoki bot sozlamalarini tekshiring.',
      orderMissing:   "Ism, familiya va telefonni to'ldiring.",
      // ─── Xizmat sahifalari uchun ──────────────────────────────
      // Bukva
      bkvExport:      'EXPORT PNG',
      bkvOrder:       'BUYURTMA',
      bkvLetters:     'HARFLAR',
      bkvNumbers:     'RAQAMLAR',
      bkvIcons:       'IKONKALAR',
      bkvSettings:    'Asosiy Sozlamalar',
      bkvLayerTitle:  '2 & 4-METODLAR: QATLAM VA FON',
      bkvGeoTitle:    'Geometriya & 6-METOD',
      bkvFont:        "Shriftni tanlang:",
      bkvColor:       'Rang va Gradiyent:',
      bkvGradNone:    'Oddiy rang',
      bkvLayer:       'Qatlam:',
      bkvToFront:     'Oldinga',
      bkvToBack:      'Orqaga',
      bkvBg:          'Fon tanlash:',
      bkvBgWhite:     'Oq',
      bkvBgGrid:      "To'r (Grid)",
      bkvBgDark:      'Qora',
      bkvLive:        'Jonli Effekt (Pulse):',
      bkvActivate:    'Aktivlashtirish',
      bkvNeon:        'Neon Glow:',
      bkvElSize:      "Element o'lchami:",
      // Logo
      lgoBuyurtma:    'BUYURTMA BERISH',
      lgoPng:         '📥 PNG Yuklash',
      lgoJpeg:        '📥 JPEG Yuklash',
      lgoSvg:         '📐 SVG Yuklash',
      // Vizitka
      vzkOrder:       '🛒 Buyurtma Berish',
      vzkFront:       'OLD TOMON',
      vzkBack:        'ORQA TOMON',
      // Banner (service-details)
      banOrder:       'BUYURTMA BERISH',
      banWidth:       'Kenglik (m):',
      banHeight:      'Balandlik (m):',
      // Arakal
      aklOrder:       'BUYURTMA BERISH',
      // Taklifnoma
      tklOrder:       'BUYURTMA BERISH',
      tklFlip:        'AYLANTUR',
      svcBanner:      'Banner',
      svcArakal:      'Arakal',
      svcTaklifnoma:  'Taklifnoma',
      svcVizitka:     'Vizitka',
      svcLogo:        'Logo',
      svcBukva:       'Bukva',
      regTitle:       "Ro'yxatdan o'tish",
      regSubtitle:    'N&S Studio platformasiga xush kelibsiz',
      regSave:        "Ma'lumotlarni saqlash",
      regLoggedTitle: 'Siz tizimdasiz',
      regLogout:      "Hisobdan chiqish va ma'lumotlarni o'chirish",
      regPhFirst:     'Ismingiz',
      regPhLast:      'Familiyangiz',
      regPhPhone:     'Telefon raqamingiz (+998...)',
      regPhAddr:      'Manzilingiz',
      regPhEmail:     'Email manzilingiz',
      floatVizitka:   'VIZITKA',
      floatBanner:    'BANNER',
      floatLogo:      'LOGO',
      floatFlyer:     'FLAYER',
      vzkTabSize:     "O'lcham",
      vzkTabContent:  'Kontent',
      vzkSecBg:       'Fon Sozlamalari',
      vzkSecIcons:    'Tezkor Ikonkalar',
      vzkSecUpload:   'Rasm yuklash',
      vzkSecText:     'Matn',
      vzkSecOrder:    'Buyurtma',
      vzkModalTitle:  '📋 Buyurtma berish',
      vzkModSend:     'Yuborish',
      vzkModCancel:   'Bekor qilish',
      banTabSize:     "O'lcham",
      banTabContent:  'Kontent',
      banPhysics:     'Banner fizikasi',
      banOrderModalTitle: 'BUYURTMA <span style="color: var(--neon)">BERISH</span>',
      banCancel:      'BEKOR',
      banSend:        'YUBORISH',
      banDefaultText: 'KOMPANIYA NOMI',
      tklCatalogTitle: 'TAKLIFNOMALAR',
      tklCatalogStudio: 'STUDIO',
      tklBackMsg:     'Xabaringiz',
      tklAlign:       'Tekislash',
      tklFont:        'Shrift',
      tklSizeLbl:     "Matn o'lchami",
      glTitle:        'Galereya',
      glDesc:         "Bu bo'lim tez orada yangilanadi. Asosiy ish namunalari uchun bosh sahifadagi slayderdan foydalaning.",
      glHome:         'Bosh sahifa',
      regPageBack:    'Asosiy sahifa',
      regPageSave:    'Saqlash',
      regPageOk:      "Muvaffaqiyatli saqlandi!",
      regPageErr:     "Xatolik. Qayta urinib ko'ring.",
      regPageNetErr:  "Server bilan aloqa yo'q.",
      aklWorks:       'BIZNING ISHLARIMIZ',
      banElements:    'Elementlar',
      banAddText:     '➕ Matn',
      banAddImg:      '➕ Rasm',
      banActiveColor: 'Aktiv matn rangi:',
      banFonSettings: 'Fon sozlamalari',
      banFonColor:    'Fon rangi:',
      banBgUpload:    '🖼️ Fon rasmini yuklash',
      banZoom:        'Zoom:',
      banBlur:        'Xiralashtirish:',
      banBright:      'Yorqinlik:',
      banRemoveBg:    "❌ Fon rasmini o'chirish",
      banSumSize:     "O'lcham",
      banSumEl:       'Elementlar',
      banSumCount:    'ta',
      banNewText:     'Matn',
      banFillAlert:   "Ism, familiya va telefonni to'ldiring!",
      banSentOk:      'Yuborildi!',
      banTgErr:       'Yuborishda xatolik. telegram.env.json yoki serverni tekshiring.',
      banMsgIntro:    'Banner konstruktor',
      banMsgTexts:    'Matnlar',
      tklEditText:    'Matnni tahrirlash',
      tklFlipView:    "🔄 KO'RINISHNI ALMASHTIRISH",
      bkvFontListHint:"Shriftlar ro'yxati...",
    },
    ru: {
      navHome:        'Главная',
      navServices:    'Услуги ▼',
      navRegister:    'Регистрация',
      footerAbout:    'Качественная полиграфия и креативный дизайн. Воплощаем вашу идею в жизнь.',
      footerServicesH:'Наши услуги',
      footerContactH: 'Контакты',
      footerLinkBanner:'Услуги баннера',
      footerLinkVizitka:'Печать визиток',
      footerLinkLogo: 'Дизайн логотипа',
      footerAddr:     '📍 Адрес: г. ул. Некроз, 112, Гражданское Собрание Махаллы Равонак, Самаркандский район',
      footerTel:      '📞 Тел: +998 97 924 72 21',
      footerHours:    '⏰ Время работы: 09:00 - 18:00',
      footerTelegram: 'Telegram',
      copyright:      '© 2026 N&S Studio. Все права защищены.',
      heroTitle:      'ВАША ИДЕЯ — <br /><span class="neon-highlight">НАШЕ СОВЕРШЕННОЕ ИСПОЛНЕНИЕ</span>',
      heroDesc:       'От визиток до огромных баннеров — точность и яркость в каждой детали.',
      btnOrder:       'ЗАКАЗАТЬ',
      btnServices:    'УСЛУГИ',
      portfolioTitle: 'ОСНОВНЫЕ <span class="highlight">ПРИМЕРЫ РАБОТ</span>',
      officeTitle:    'ОФИСНЫЕ И <span class="highlight">БЫСТРЫЕ УСЛУГИ</span>',
      call:           'Позвонить сейчас',
      visit:          'Посетить офис',
      office1h:       'Ксерокопия и печать',
      office1p:       'Цветная и ч/б копия и печать в форматах A4, A3.',
      office2h:       'Книги и брошюры',
      office2p:       'Переплёт, пружина и твёрдая обложка.',
      office3h:       'Работа с документами',
      office3p:       'Объективки, справки и профессиональное резюме (CV).',
      office4h:       'PDF и сканирование',
      office4p:       'Сканирование бумажных документов и конвертация в PDF.',
      office5h:       'Фото на документы',
      office5p:       'Снимок и печать 3×4 и других форматов.',
      office6h:       'Базы данных',
      office6p:       'Списки сотрудников и сложные таблицы.',
      orderModalTitle:'Оформить заказ',
      orderFirstName: 'Имя',
      orderLastName:  'Фамилия',
      orderPhone:     'Телефон (+998...)',
      orderNotes:     'Комментарий (необязательно)',
      orderCancel:    'Отмена',
      orderSubmit:    'Отправить в Telegram',
      orderOk:        'Заказ отправлен. Мы свяжемся с вами.',
      orderErr:       'Ошибка отправки. Проверьте интернет или настройки бота.',
      orderMissing:   'Заполните имя, фамилию и телефон.',
      bkvExport:      'EXPORT PNG',
      bkvOrder:       'ЗАКАЗАТЬ',
      bkvLetters:     'БУКВЫ',
      bkvNumbers:     'ЦИФРЫ',
      bkvIcons:       'ИКОНКИ',
      bkvSettings:    'Основные Настройки',
      bkvLayerTitle:  'СЛОЙ И ФОН',
      bkvGeoTitle:    'Геометрия',
      bkvFont:        'Выбрать шрифт:',
      bkvColor:       'Цвет и Градиент:',
      bkvGradNone:    'Простой цвет',
      bkvLayer:       'Слой:',
      bkvToFront:     'Вперёд',
      bkvToBack:      'Назад',
      bkvBg:          'Фон:',
      bkvBgWhite:     'Белый',
      bkvBgGrid:      'Сетка (Grid)',
      bkvBgDark:      'Тёмный',
      bkvLive:        'Живой Эффект (Pulse):',
      bkvActivate:    'Включить',
      bkvNeon:        'Неон Свет:',
      bkvElSize:      'Размер элемента:',
      lgoBuyurtma:    'ОФОРМИТЬ ЗАКАЗ',
      lgoPng:         '📥 PNG Скачать',
      lgoJpeg:        '📥 JPEG Скачать',
      lgoSvg:         '📐 SVG Скачать',
      vzkOrder:       '🛒 Оформить заказ',
      vzkFront:       'ЛИЦЕВАЯ СТОРОНА',
      vzkBack:        'ОБРАТНАЯ СТОРОНА',
      banOrder:       'ОФОРМИТЬ ЗАКАЗ',
      banWidth:       'Ширина (м):',
      banHeight:      'Высота (м):',
      aklOrder:       'ОФОРМИТЬ ЗАКАЗ',
      tklOrder:       'ОФОРМИТЬ ЗАКАЗ',
      tklFlip:        'ПЕРЕВЕРНУТЬ',
      svcBanner:      'Баннер',
      svcArakal:      'Аракал',
      svcTaklifnoma:  'Приглашения',
      svcVizitka:     'Визитки',
      svcLogo:        'Логотип',
      svcBukva:       'Буквы',
      regTitle:       'Регистрация',
      regSubtitle:    'Добро пожаловать в N&S Studio',
      regSave:        'Сохранить данные',
      regLoggedTitle: 'Вы в системе',
      regLogout:      'Выйти и удалить данные',
      regPhFirst:     'Имя',
      regPhLast:      'Фамилия',
      regPhPhone:     'Телефон (+998...)',
      regPhAddr:      'Адрес',
      regPhEmail:     'Email',
      floatVizitka:   'ВИЗИТКА',
      floatBanner:    'БАННЕР',
      floatLogo:      'ЛОГО',
      floatFlyer:     'ФЛАЕР',
      vzkTabSize:     'Размер',
      vzkTabContent:  'Контент',
      vzkSecBg:       'Фон',
      vzkSecIcons:    'Иконки',
      vzkSecUpload:   'Загрузка изображения',
      vzkSecText:     'Текст',
      vzkSecOrder:    'Заказ',
      vzkModalTitle:  '📋 Оформить заказ',
      vzkModSend:     'Отправить',
      vzkModCancel:   'Отмена',
      banTabSize:     'Размер',
      banTabContent:  'Контент',
      banPhysics:     'Параметры баннера',
      banOrderModalTitle: 'ЗАКАЗ <span style="color: var(--neon)">ОФОРМИТЬ</span>',
      banCancel:      'ОТМЕНА',
      banSend:        'ОТПРАВИТЬ',
      banDefaultText: 'НАЗВАНИЕ КОМПАНИИ',
      tklCatalogTitle: 'ПРИГЛАШЕНИЯ',
      tklCatalogStudio: 'STUDIO',
      tklBackMsg:     'Ваш текст',
      tklAlign:       'Выравнивание',
      tklFont:        'Шрифт',
      tklSizeLbl:     'Размер текста',
      glTitle:        'Галерея',
      glDesc:         'Раздел скоро обновится. Примеры работ — на главной в слайдере.',
      glHome:         'Главная',
      regPageBack:    'На главную',
      regPageSave:    'Сохранить',
      regPageOk:      'Успешно сохранено!',
      regPageErr:     'Ошибка. Попробуйте снова.',
      regPageNetErr:  'Нет связи с сервером.',
      aklWorks:       'НАШИ РАБОТЫ',
      banElements:    'Элементы',
      banAddText:     '➕ Текст',
      banAddImg:      '➕ Изображение',
      banActiveColor: 'Цвет активного текста:',
      banFonSettings: 'Фон',
      banFonColor:    'Цвет фона:',
      banBgUpload:    '🖼️ Загрузить фон',
      banZoom:        'Масштаб:',
      banBlur:        'Размытие:',
      banBright:      'Яркость:',
      banRemoveBg:    '❌ Удалить фон',
      banSumSize:     'Размер',
      banSumEl:       'Элементы',
      banSumCount:    'шт.',
      banNewText:     'Текст',
      banFillAlert:   'Заполните имя, фамилию и телефон!',
      banSentOk:      'Отправлено!',
      banTgErr:       'Ошибка отправки. Проверьте telegram.env.json или сервер.',
      banMsgIntro:    'Конструктор баннера',
      banMsgTexts:    'Тексты',
      tklEditText:    'Редактировать текст',
      tklFlipView:    '🔄 ПЕРЕКЛЮЧИТЬ СТОРОНУ',
      bkvFontListHint:'Список шрифтов...',
    },
    en: {
      navHome:        'Home',
      navServices:    'Services ▼',
      navRegister:    'Register',
      footerAbout:    'Quality print and creative design. We turn your idea into reality.',
      footerServicesH:'Our services',
      footerContactH: 'Contact',
      footerLinkBanner:'Banner service',
      footerLinkVizitka:'Business cards',
      footerLinkLogo: 'Logo design',
      footerAddr:     "📍 Address: Nekroz Street, 112, Ravonak Mahalla Citizens' Assembly, Samarkand District",
      footerTel:      '📞 Tel: +998 97 924 72 21',
      footerHours:    '⏰ Hours: 09:00 - 18:00',
      footerTelegram: 'Telegram',
      copyright:      '© 2026 N&S Studio. All rights reserved.',
      heroTitle:      'YOUR IDEA — <br /><span class="neon-highlight">OUR PERFECT EXECUTION</span>',
      heroDesc:       'From business cards to large banners — precision and brightness in every detail.',
      btnOrder:       'ORDER NOW',
      btnServices:    'SERVICES',
      portfolioTitle: 'MAIN <span class="highlight">PORTFOLIO</span>',
      officeTitle:    'OFFICE AND <span class="highlight">QUICK SERVICES</span>',
      call:           'Call now',
      visit:          'Visit us',
      office1h:       'Copying & printing',
      office1p:       'Color and B&W copying and printing in A4 and A3.',
      office2h:       'Books & brochures',
      office2p:       'Binding, spiral and hard cover.',
      office3h:       'Documents',
      office3p:       'CV, references and professional resumes.',
      office4h:       'PDF & scanning',
      office4p:       'High-quality scanning to PDF.',
      office5h:       'ID photos',
      office5p:       '3×4 and other ID photo capture and print.',
      office6h:       'Data tables',
      office6p:       'Staff lists and complex spreadsheets.',
      orderModalTitle:'Place an order',
      orderFirstName: 'First name',
      orderLastName:  'Last name',
      orderPhone:     'Phone (+998...)',
      orderNotes:     'Notes (optional)',
      orderCancel:    'Cancel',
      orderSubmit:    'Send to Telegram',
      orderOk:        'Order sent. We will contact you soon.',
      orderErr:       'Could not send. Check network or bot configuration.',
      orderMissing:   'Please fill first name, last name and phone.',
      bkvExport:      'EXPORT PNG',
      bkvOrder:       'ORDER',
      bkvLetters:     'LETTERS',
      bkvNumbers:     'NUMBERS',
      bkvIcons:       'ICONS',
      bkvSettings:    'Main Settings',
      bkvLayerTitle:  'LAYER & BACKGROUND',
      bkvGeoTitle:    'Geometry',
      bkvFont:        'Choose font:',
      bkvColor:       'Color & Gradient:',
      bkvGradNone:    'Solid color',
      bkvLayer:       'Layer:',
      bkvToFront:     'Forward',
      bkvToBack:      'Backward',
      bkvBg:          'Background:',
      bkvBgWhite:     'White',
      bkvBgGrid:      'Grid',
      bkvBgDark:      'Dark',
      bkvLive:        'Live Effect (Pulse):',
      bkvActivate:    'Activate',
      bkvNeon:        'Neon Glow:',
      bkvElSize:      'Element size:',
      lgoBuyurtma:    'PLACE ORDER',
      lgoPng:         '📥 Download PNG',
      lgoJpeg:        '📥 Download JPEG',
      lgoSvg:         '📐 Download SVG',
      vzkOrder:       '🛒 Place Order',
      vzkFront:       'FRONT SIDE',
      vzkBack:        'BACK SIDE',
      banOrder:       'PLACE ORDER',
      banWidth:       'Width (m):',
      banHeight:      'Height (m):',
      aklOrder:       'PLACE ORDER',
      tklOrder:       'PLACE ORDER',
      tklFlip:        'FLIP',
      svcBanner:      'Banner',
      svcArakal:      'Arakal',
      svcTaklifnoma:  'Invitations',
      svcVizitka:     'Business cards',
      svcLogo:        'Logo',
      svcBukva:       'Letters',
      regTitle:       'Register',
      regSubtitle:    'Welcome to N&S Studio',
      regSave:        'Save details',
      regLoggedTitle: 'You are signed in',
      regLogout:      'Sign out and delete data',
      regPhFirst:     'First name',
      regPhLast:      'Last name',
      regPhPhone:     'Phone (+998...)',
      regPhAddr:      'Address',
      regPhEmail:     'Email',
      floatVizitka:   'BUSINESS CARD',
      floatBanner:    'BANNER',
      floatLogo:      'LOGO',
      floatFlyer:     'FLYER',
      vzkTabSize:     'Size',
      vzkTabContent:  'Content',
      vzkSecBg:       'Background',
      vzkSecIcons:    'Quick icons',
      vzkSecUpload:   'Upload image',
      vzkSecText:     'Text',
      vzkSecOrder:    'Order',
      vzkModalTitle:  '📋 Place order',
      vzkModSend:     'Send',
      vzkModCancel:   'Cancel',
      banTabSize:     'Size',
      banTabContent:  'Content',
      banPhysics:     'Banner physics',
      banOrderModalTitle: 'PLACE <span style="color: var(--neon)">ORDER</span>',
      banCancel:      'CANCEL',
      banSend:        'SEND',
      banDefaultText: 'COMPANY NAME',
      tklCatalogTitle: 'INVITATIONS',
      tklCatalogStudio: 'STUDIO',
      tklBackMsg:     'Your message',
      tklAlign:       'Alignment',
      tklFont:        'Font',
      tklSizeLbl:     'Text size',
      glTitle:        'Gallery',
      glDesc:         'This section will be updated soon. See the homepage slider for portfolio.',
      glHome:         'Home',
      regPageBack:    'Home',
      regPageSave:    'Save',
      regPageOk:      'Saved successfully!',
      regPageErr:     'Error. Try again.',
      regPageNetErr:  'Could not reach the server.',
      aklWorks:       'OUR WORK',
      banElements:    'Elements',
      banAddText:     '➕ Text',
      banAddImg:      '➕ Image',
      banActiveColor: 'Active text color:',
      banFonSettings: 'Background',
      banFonColor:    'Background color:',
      banBgUpload:    '🖼️ Upload background',
      banZoom:        'Zoom:',
      banBlur:        'Blur:',
      banBright:      'Brightness:',
      banRemoveBg:    '❌ Remove background',
      banSumSize:     'Size',
      banSumEl:       'Elements',
      banSumCount:    'items',
      banNewText:     'Text',
      banFillAlert:   'Please fill first name, last name and phone.',
      banSentOk:      'Sent!',
      banTgErr:       'Send error. Check telegram.env.json or the server.',
      banMsgIntro:    'Banner builder',
      banMsgTexts:    'Texts',
      tklEditText:    'Edit text',
      tklFlipView:    '🔄 FLIP VIEW',
      bkvFontListHint:'Font list...',
    },
  };

  /* ═══════════════════════════════════════════════════════════════
     YO'RDAMCHI FUNKSIYALAR
  ═══════════════════════════════════════════════════════════════ */
  function currentLang() {
    const v = localStorage.getItem(LANG_KEY);
    return (v && T[v]) ? v : 'uz';
  }

  /* Barcha data-i18n va data-i18n-page elementlarni tarjima qilish */
  function applyTranslations() {
    const lang = currentLang();
    const dict = T[lang];
    document.documentElement.lang = lang;

    // 1. Global (navbar/footer/index) elementlari
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
      const key = el.getAttribute('data-i18n');
      if (!key || dict[key] === undefined) return;
      if (el.getAttribute('data-i18n-html') === '1') {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    // 2. Placeholder tarjimasi
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el) {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    // 3. Xizmat sahifasi elementlari (data-i18n-page atributi)
    document.querySelectorAll('[data-i18n-page]').forEach(function(el) {
      const key = el.getAttribute('data-i18n-page');
      if (!key || dict[key] === undefined) return;
      if (el.getAttribute('data-i18n-html') === '1') {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    // 4. data-i18n-page-placeholder
    document.querySelectorAll('[data-i18n-page-placeholder]').forEach(function(el) {
      const key = el.getAttribute('data-i18n-page-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    // 5. langSelect ni sinxronlashtirish
    var sel = document.getElementById('langSelect');
    if (sel) sel.value = lang;
  }

  /* Xizmat sahifalaridagi ixtiyoriy NsRegisterPageTranslations({ uz:{...}, ru:{...} }) */
  window.NsRegisterPageTranslations = function(pageT) {
    if (!pageT) return;
    ['uz', 'ru', 'en'].forEach(function(l) {
      if (pageT[l] && typeof pageT[l] === 'object') Object.assign(T[l], pageT[l]);
    });
    applyTranslations();
  };

  function bindLangSelect() {
    var sel = document.getElementById('langSelect');
    if (!sel || sel.dataset.nsBound === '1') return;
    sel.dataset.nsBound = '1';
    sel.addEventListener('change', function() {
      localStorage.setItem(LANG_KEY, sel.value);
      applyTranslations();
      window.dispatchEvent(new CustomEvent('ns:langchange', { detail: { lang: sel.value } }));
    });
  }

  function bindDropdownTrigger() {
    document.querySelectorAll('.dropdown-trigger').forEach(function(a) {
      if (a.dataset.nsDropTrig === '1') return;
      a.dataset.nsDropTrig = '1';
      a.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        var box = a.closest('.dropdown-custom');
        if (!box) return;
        document.querySelectorAll('.dropdown-custom.open').forEach(function(o) {
          if (o !== box) o.classList.remove('open');
        });
        box.classList.toggle('open');
      });
    });
    if (!window.__nsGlobalDropClose) {
      window.__nsGlobalDropClose = true;
      document.addEventListener('click', function(e) {
        if (e.target.closest('.dropdown-custom')) return;
        document.querySelectorAll('.dropdown-custom.open').forEach(function(o) {
          o.classList.remove('open');
        });
      });
    }
  }

  /* ═══════════════════════════════════════════════════════════════
     PARTIAL YUKLASH (navbar + footer)
  ═══════════════════════════════════════════════════════════════ */
  async function loadPartials() {
    var navRoot  = document.getElementById('ns-navbar-root');
    var footRoot = document.getElementById('ns-footer-root');
    var tasks    = [];

    if (navRoot && !navRoot.dataset.loaded) {
      tasks.push(
        fetch('/static/partials/navbar.html')
          .then(function(r) { return r.text(); })
          .then(function(html) {
            navRoot.innerHTML = html;
            navRoot.dataset.loaded = '1';
          })
      );
    }
    if (footRoot && !footRoot.dataset.loaded) {
      tasks.push(
        fetch('/static/partials/footer.html')
          .then(function(r) { return r.text(); })
          .then(function(html) {
            footRoot.innerHTML = html;
            footRoot.dataset.loaded = '1';
          })
      );
    }

    await Promise.all(tasks);
    bindLangSelect();
    bindDropdownTrigger();
    applyTranslations();
    // Navbar dagi "Ro'yxatdan o'tish" tugmasini ulash
    var _regBtn = document.getElementById('lang-register');
    if (_regBtn) {
      _regBtn.addEventListener('click', function(e) {
        e.preventDefault();
        NsOpenRegModal();
      });
    }
    window.dispatchEvent(new CustomEvent('ns:layout-ready'));
  }

  /* ═══════════════════════════════════════════════════════════════
     BUYURTMA MODALI (Universal — barcha sahifalar uchun)
  ═══════════════════════════════════════════════════════════════ */
  function ensureOrderModal() {
    if (document.getElementById('ns-order-modal')) return;

    var wrap = document.createElement('div');
    wrap.id = 'ns-order-modal';
    wrap.className = 'ns-order-overlay';
    wrap.innerHTML = [
      '<div class="ns-order-panel">',
        '<button type="button" class="ns-order-close" aria-label="close">&times;</button>',
        '<h3 class="ns-order-title" data-i18n="orderModalTitle">Buyurtma berish</h3>',
        '<input type="text" class="ns-order-input" id="nsOrderFirst" data-i18n-placeholder="orderFirstName" placeholder="Ism" />',
        '<input type="text" class="ns-order-input" id="nsOrderLast"  data-i18n-placeholder="orderLastName"  placeholder="Familiya" />',
        '<input type="tel"  class="ns-order-input" id="nsOrderPhone" data-i18n-placeholder="orderPhone"     placeholder="Telefon" />',
        '<textarea class="ns-order-textarea" id="nsOrderNotes" rows="2" data-i18n-placeholder="orderNotes"></textarea>',
        '<div class="ns-order-actions">',
          '<button type="button" class="ns-order-btn ns-order-btn-muted"    id="nsOrderCancel" data-i18n="orderCancel">Bekor</button>',
          '<button type="button" class="ns-order-btn ns-order-btn-primary"  id="nsOrderSend"   data-i18n="orderSubmit">Yuborish</button>',
        '</div>',
        '<p class="ns-order-status" id="nsOrderStatus" role="status"></p>',
      '</div>'
    ].join('');

    document.body.appendChild(wrap);
    applyTranslations();

    wrap.querySelector('.ns-order-close').onclick = function() {
      wrap.classList.remove('active');
    };
    document.getElementById('nsOrderCancel').onclick = function() {
      wrap.classList.remove('active');
    };
    wrap.addEventListener('click', function(e) {
      if (e.target === wrap) wrap.classList.remove('active');
    });

    document.getElementById('nsOrderSend').onclick = async function() {
      var status    = document.getElementById('nsOrderStatus');
      var dictNow   = T[currentLang()];
      var firstName = document.getElementById('nsOrderFirst').value.trim();
      var lastName  = document.getElementById('nsOrderLast').value.trim();
      var phone     = document.getElementById('nsOrderPhone').value.trim();
      var message   = document.getElementById('nsOrderNotes').value.trim();

      if (!firstName || !lastName || !phone) {
        status.style.color = '#e74c3c';
        status.textContent = dictNow.orderMissing;
        return;
      }
      status.style.color = '#aaa';
      status.textContent = '⏳ Yuborilmoqda...';

      // Agar sahifada canvas/screenshot funksiyasi bo'lsa — uni ham olamiz
      var photoBase64 = null;
      if (typeof window.NS_GET_SCREENSHOT === 'function') {
        try { photoBase64 = await window.NS_GET_SCREENSHOT(); } catch(e) {}
      }

      try {
        var res = await fetch('/api/telegram-order', {
          method:  'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            firstName,
            lastName,
            phone,
            page:        window.NS_ORDER_PAGE    || document.title,
            service:     window.NS_ORDER_SERVICE || '',
            message:     message,
            photoBase64: photoBase64,
          }),
        });
        var data = await res.json().catch(function() { return {}; });
        if (!res.ok || !data.ok) {
          status.style.color  = '#e74c3c';
          status.textContent  = data.hint || dictNow.orderErr;
          return;
        }
        status.style.color = '#1D9E75';
        status.textContent = dictNow.orderOk;
        setTimeout(function() { wrap.classList.remove('active'); }, 1800);
      } catch (_) {
        status.style.color = '#e74c3c';
        status.textContent = dictNow.orderErr;
      }
    };
  }

  /* ═══════════════════════════════════════════════════════════════
     RO'YXATDAN O'TISH MODALI — barcha sahifalar uchun
     CSS style.css da #regForm va .reg-overlay bilan mos keladi
  ═══════════════════════════════════════════════════════════════ */
  function NsOpenRegModal() {
    // Agar sahifada o'z modali bo'lsa (masalan index.html) — uni ochish
    var existing = document.getElementById('regOverlay');
    if (existing) {
      existing.classList.add('active');
      if (typeof checkUserStatus === 'function') checkUserStatus();
      return;
    }
    // Aks holda universal modal yaratish
    if (!document.getElementById('ns-reg-overlay')) {
      var ov = document.createElement('div');
      ov.id = 'ns-reg-overlay';
      ov.className = 'reg-overlay';
      ov.innerHTML = [
        '<div class="reg-panel">',
          '<button type="button" class="close-reg" id="nsrClose">&times;</button>',
          '<div id="nsrFormWrap">',
            "<h2 class='reg-title' data-i18n='regTitle'>Ro'yxatdan o'tish</h2>",
            '<p class="reg-subtitle" data-i18n="regSubtitle">N&S Studio platformasiga xush kelibsiz</p>',
            '<form id="regForm">',
              '<div class="input-row">',
                '<input type="text"  id="nsrFirst" data-i18n-placeholder="regPhFirst" placeholder="Ismingiz" required />',
                '<input type="text"  id="nsrLast"  data-i18n-placeholder="regPhLast"  placeholder="Familiyangiz" required />',
              '</div>',
              '<input type="tel"   id="nsrPhone" data-i18n-placeholder="regPhPhone" placeholder="Telefon (+998...)" required />',
              '<input type="text"  id="nsrAddr"  data-i18n-placeholder="regPhAddr"  placeholder="Manzilingiz" required />',
              '<input type="email" id="nsrEmail" data-i18n-placeholder="regPhEmail" placeholder="Email" required />',
              '<button type="submit" class="btn-reg-submit" data-i18n="regSave">Saqlash</button>',
            '</form>',
            '<p id="nsrMsg" style="text-align:center;margin-top:10px;font-size:13px;"></p>',
          '</div>',
          '<div id="nsrProfileWrap" style="display:none;">',
            '<h2 class="reg-title" data-i18n="regLoggedTitle">Siz tizimdasiz</h2>',
            '<div id="nsrUserInfo" class="user-info-box"></div>',
            '<button type="button" class="btn-logout" id="nsrLogout" data-i18n="regLogout">Hisobdan chiqish</button>',
          '</div>',
        '</div>',
      ].join('');
      document.body.appendChild(ov);
      applyTranslations();

      document.getElementById('nsrClose').onclick = function() { ov.classList.remove('active'); };
      ov.addEventListener('click', function(e) { if (e.target === ov) ov.classList.remove('active'); });

      document.getElementById('regForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        var dict = T[currentLang()];
        var msg = document.getElementById('nsrMsg');
        var ud = {
          firstName: document.getElementById('nsrFirst').value.trim(),
          lastName:  document.getElementById('nsrLast').value.trim(),
          phone:     document.getElementById('nsrPhone').value.trim(),
          address:   document.getElementById('nsrAddr').value.trim(),
          email:     document.getElementById('nsrEmail').value.trim(),
        };
        msg.style.color = '#aaa';
        msg.textContent = '\u23F3 Saqlanmoqda...';
        try {
          var r = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(ud),
          });
          if (r.ok) {
            localStorage.setItem('ns_user', JSON.stringify(ud));
            msg.style.color = '#1D9E75';
            msg.textContent = dict.regPageOk || 'Muvaffaqiyatli saqlandi!';
            setTimeout(function() { nsrCheckUser(); }, 900);
          } else {
            msg.style.color = '#e74c3c';
            msg.textContent = dict.regPageErr || "Xatolik. Qayta urinib ko'ring.";
          }
        } catch (_) {
          msg.style.color = '#e74c3c';
          msg.textContent = dict.regPageNetErr || "Server bilan aloqa yo'q.";
        }
      });

      document.getElementById('nsrLogout').onclick = async function() {
        var dict = T[currentLang()];
        if (!confirm(dict.regLogout || "Hisobdan chiqishni tasdiqlaysizmi?")) return;
        await fetch('/api/logout', { method: 'DELETE' }).catch(function(){});
        localStorage.removeItem('ns_user');
        nsrCheckUser();
      };
    }

    nsrCheckUser();
    applyTranslations();
    document.getElementById('ns-reg-overlay').classList.add('active');
  }

  function nsrCheckUser() {
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem('ns_user')); } catch(_) {}
    var fw = document.getElementById('nsrFormWrap');
    var pw = document.getElementById('nsrProfileWrap');
    if (!fw || !pw) return;
    if (raw) {
      fw.style.display = 'none';
      pw.style.display = 'block';
      document.getElementById('nsrUserInfo').innerHTML =
        '<b>Ism:</b> ' + (raw.firstName||'') + ' ' + (raw.lastName||'') + '<br>' +
        '<b>Tel:</b> ' + (raw.phone||'-') + '<br>' +
        '<b>Email:</b> ' + (raw.email||'-') + '<br>' +
        '<b>Manzil:</b> ' + (raw.address||'-');
    } else {
      fw.style.display = 'block';
      pw.style.display = 'none';
      var m = document.getElementById('nsrMsg');
      if (m) m.textContent = '';
    }
  }

  window.NsOpenRegModal = NsOpenRegModal;

  /* Modalni ochish (barcha sahifalardan chaqiriladi) */
  window.NsOpenOrderModal = function(opts) {
    ensureOrderModal();
    window.NS_ORDER_PAGE    = (opts && opts.page)    || document.title;
    window.NS_ORDER_SERVICE = (opts && opts.service) || '';

    var wrap = document.getElementById('ns-order-modal');
    document.getElementById('nsOrderStatus').textContent = '';
    document.getElementById('nsOrderFirst').value  = '';
    document.getElementById('nsOrderLast').value   = '';
    document.getElementById('nsOrderPhone').value  = '';
    document.getElementById('nsOrderNotes').value  = '';
    applyTranslations();
    wrap.classList.add('active');
  };

  /* ═══════════════════════════════════════════════════════════════
     ISHGA TUSHIRISH
  ═══════════════════════════════════════════════════════════════ */
  document.addEventListener('DOMContentLoaded', function() {
    loadPartials();
  });

  // Til o'zgarganda barcha elementlarni qayta tarjima qilish
  window.addEventListener('ns:langchange', function() {
    applyTranslations();
  });

  /* Tashqi API */
  window.NsApplyTranslations  = applyTranslations;
  window.NsCurrentLang        = currentLang;
  window.NsGetDict            = function() { return T[currentLang()]; };

})();