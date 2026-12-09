/* IPRICE — sayt skriptlari: til, menyu, hujjatlar ro'yxati, ariza shakli */
(function () {
  'use strict';

  var PHONE_PRETTY = '+998 90 351 07 57';
  var EMAIL = 'aktamovb07@gmail.com';

  /* ---------------------------------------------------------
     Ruscha tarjima (o'zbekcha matn HTML ichida)
     --------------------------------------------------------- */
  var RU = {
    'skip': 'Перейти к основному содержанию',
    'nav.services': 'Услуги',
    'nav.process': 'Этапы',
    'nav.docs': 'Документы',
    'nav.company': 'О компании',
    'nav.faq': 'Вопросы',
    'nav.contact': 'Контакты',

    'hero.eyebrow': 'Независимая оценочная организация · Ташкент',
    'hero.title': 'Реальная стоимость вашего имущества — в <em>обоснованном</em> отчёте',
    'hero.lead': 'IPRICE определяет рыночную стоимость недвижимости, автотранспорта, бизнеса и оборудования по национальным стандартам оценки. Отчёт готовится для представления в банк, суд, нотариусу и государственным органам.',
    'cta.request': 'Оставить заявку',
    'cta.services': 'Посмотреть услуги',

    'sheet.no': 'Отчёт №&nbsp;—',
    'sheet.title': 'Отчёт об оценке',
    'sheet.object': 'Объект',
    'sheet.type': 'Вид стоимости',
    'sheet.typeV': 'Рыночная стоимость',
    'sheet.methods': 'Подходы',
    'sheet.methodsV': 'Сравнительный · Доходный · Затратный',
    'sheet.basis': 'Основание',
    'sheet.basisV': 'Единый национальный стандарт',
    'sheet.final': 'Итоговая стоимость',
    'sheet.cur': 'сум',
    'sheet.hint': 'определяется для вашего объекта',

    'fact.1': 'с этого года работаем на рынке оценки',
    'fact.2': 'член общества — реестровый номер DK0094-N',
    'fact.3v': '1 млрд сум',
    'fact.3': 'на эту сумму застрахована наша профессиональная ответственность',

    'svc.eyebrow': 'Услуги',
    'svc.title': 'Что мы оцениваем',
    'svc.lead': 'Четыре основных направления и смежные услуги. Если вашего объекта нет в списке — всё равно обратитесь, найдём решение.',
    'svc.1.t': 'Оценка недвижимости',
    'svc.1.d': 'Рыночная стоимость жилых и нежилых зданий, земельных участков и объектов незавершённого строительства.',
    'svc.1.a': 'Квартиры и частные дома',
    'svc.1.b': 'Офисы, магазины, склады и производственные здания',
    'svc.1.c': 'Земельные участки',
    'svc.1.e': 'Объекты незавершённого строительства',
    'svc.2.t': 'Оценка автотранспорта',
    'svc.2.d': 'Стоимость легковых и грузовых автомобилей, спецтехники и других транспортных средств.',
    'svc.2.a': 'Легковые автомобили',
    'svc.2.b': 'Грузовики и автобусы',
    'svc.2.c': 'Специальная и сельскохозяйственная техника',
    'svc.2.e': 'Ущерб после ДТП',
    'svc.3.t': 'Оценка бизнеса',
    'svc.3.d': 'Стоимость действующего предприятия, доли в уставном фонде и пакета акций.',
    'svc.3.a': 'Стоимость предприятия (бизнеса)',
    'svc.3.b': 'Доли в уставном фонде',
    'svc.3.c': 'Пакеты акций',
    'svc.3.e': 'Инвестиционные проекты',
    'svc.4.t': 'Оценка оборудования',
    'svc.4.d': 'Производственные линии, станки и другие основные средства предприятия.',
    'svc.4.a': 'Производственные линии и станки',
    'svc.4.b': 'Торговое и кухонное оборудование',
    'svc.4.c': 'Оргтехника и мебель',
    'svc.4.e': 'Товарно-материальные запасы',

    'more.label': 'Другие услуги по оценке',
    'more.1': 'Интеллектуальная собственность и нематериальные активы',
    'more.2': 'Определение размера причинённого ущерба',
    'more.3': 'Оценка арендной платы',
    'more.4': 'Переоценка основных средств',
    'more.5': 'Консультации по оценке',

    'why.eyebrow': 'Цель оценки',
    'why.title': 'Когда нужна оценка',
    'why.1.t': 'Кредит и залог',
    'why.1.d': 'Подтвердить стоимость имущества, передаваемого в залог при получении кредита.',
    'why.2.t': 'Купля-продажа',
    'why.2.d': 'Узнать справедливую цену до продажи или покупки.',
    'why.3.t': 'Суд и споры',
    'why.3.d': 'Как доказательство при разделе имущества, взыскании ущерба и в других делах.',
    'why.4.t': 'Наследство и дарение',
    'why.4.d': 'Определить стоимость имущества для нотариального оформления.',
    'why.5.t': 'Уставный фонд',
    'why.5.d': 'Внести имущество в уставный фонд предприятия в качестве вклада.',
    'why.6.t': 'Страхование',
    'why.6.d': 'Обосновать страховую сумму и размер причинённого ущерба.',
    'why.7.t': 'Бухгалтерский учёт',
    'why.7.d': 'Переоценить основные средства и принять их на баланс.',
    'why.8.t': 'Аренда',
    'why.8.d': 'Установить справедливый рыночный размер арендной платы.',

    'how.eyebrow': 'Порядок работы',
    'how.title': 'От обращения до отчёта — четыре шага',
    'how.1.t': 'Обращение',
    'how.1.d': 'Вы звоните или оставляете заявку. Уточняем объект и цель оценки, согласовываем стоимость и срок.',
    'how.2.t': 'Договор и документы',
    'how.2.d': 'Заключаем договор. Вы передаёте копии необходимых документов по объекту.',
    'how.3.t': 'Осмотр и анализ',
    'how.3.d': 'Оценщик осматривает объект, изучает рынок и рассчитывает стоимость сравнительным, доходным и затратным подходами.',
    'how.4.t': 'Отчёт',
    'how.4.d': 'Вы получаете подписанный и скреплённый печатью отчёт об оценке в бумажном и электронном виде.',

    'docs.eyebrow': 'Подготовка',
    'docs.title': 'Какие документы нужны',
    'docs.lead': 'Выберите тип объекта — увидите список документов, которые обычно запрашиваются. Достаточно копий.',
    'docs.note': 'Точный перечень зависит от цели оценки — назовём его уже при первом разговоре.',
    'docs.cta': 'Документы готовы — оставить заявку',

    'about.eyebrow': 'О компании',
    'about.title': 'Опираемся на доказательства, а не на догадки',
    'about.p1': 'ООО «IPRICE» — оценочная организация, зарегистрированная в Ташкенте 30 июня 2022 года. Мы состоим в Обществе оценщиков, экспертов и консультантов Узбекистана (O‘BEMJ), наш оценщик имеет действующий квалификационный сертификат.',
    'about.p2': 'Каждый отчёт составляется в соответствии с Законом «Об оценочной деятельности» и Единым национальным стандартом оценки имущества.',
    'pr.1.t': 'Независимость',
    'pr.1.d': 'Результат опирается на данные рынка, а не на пожелания заказчика.',
    'pr.2.t': 'Обоснованность',
    'pr.2.d': 'Источник и расчёт каждой цифры приведены в отчёте.',
    'pr.3.t': 'Ответственность',
    'pr.3.d': 'Наша профессиональная ответственность перед третьими лицами застрахована.',

    'cred.view': 'Посмотреть документ',
    'cred.1.k': 'Государственная регистрация',
    'cred.1.t': 'Свидетельство № 1157716',
    'cred.1.d': 'ООО «IPRICE» · ИНН 309690290<br>Дата регистрации: 30.06.2022',
    'cred.2.k': 'Профессиональное членство',
    'cred.2.t': 'Свидетельство O‘BEMJ',
    'cred.2.d': 'Реестровый номер DK0094-N<br>Действует до 22.09.2027',
    'cred.3.k': 'Страхование ответственности',
    'cred.3.t': '1 000 000 000 сум',
    'cred.3.d': 'Полис страховой компании «ALSKOM»<br>Действует до 14.07.2027',
    'cred.4.k': 'Квалификация оценщика',
    'cred.4.t': 'Квалификационный сертификат № 1231',
    'cred.4.d': 'Оценщик: Б. М. Актамов<br>Действует до 07.11.2031',

    'faq.eyebrow': 'Вопросы и ответы',
    'faq.title': 'Частые вопросы',
    'faq.lead': 'Не нашли ответ? Позвоните — объясним.',
    'faq.1.q': 'Сколько времени занимает оценка?',
    'faq.1.a': 'Срок зависит от типа объекта и полноты документов. Квартира или автомобиль обычно оцениваются за 1–2 рабочих дня; для крупных объектов и бизнеса срок отдельно согласовывается в договоре.',
    'faq.2.q': 'Как определяется стоимость услуги?',
    'faq.2.a': 'Цена согласовывается в договоре и зависит от типа, размера и расположения объекта, а также от цели оценки. Чтобы узнать точную стоимость, позвоните или оставьте заявку — достаточно краткого описания объекта.',
    'faq.3.q': 'Где принимается отчёт?',
    'faq.3.a': 'Отчёт составляется в соответствии с требованиями законодательства и может быть представлен в банк, суд, нотариусу, страховым компаниям и государственным органам.',
    'faq.4.q': 'Как долго действует отчёт?',
    'faq.4.a': 'Стоимость, указанная в отчёте, как правило, рекомендуется для совершения сделки в течение шести месяцев с даты составления отчёта. При резком изменении рынка оценку целесообразно обновить.',
    'faq.5.q': 'Обязательно ли оценщик осматривает объект?',
    'faq.5.a': 'Да. Оценщик лично осматривает и фотографирует объект — отчёт основывается на этих данных. Время осмотра согласуем так, как удобно вам.',
    'faq.6.q': 'Оцениваете ли вы объекты за пределами Ташкента?',
    'faq.6.a': 'Наш офис находится в Ташкенте. По объектам в других регионах тоже обращайтесь — порядок и срок осмотра согласуем отдельно.',

    'ct.eyebrow': 'Контакты',
    'ct.title': 'Обсудим ваш объект',
    'ct.lead': 'Оставьте заявку или позвоните напрямую. Стоимость и срок назовём уже при первом разговоре.',
    'ct.phone': 'Телефон',
    'ct.email': 'Электронная почта',
    'ct.addr': 'Адрес',
    'ct.addrV': 'г. Ташкент, Яшнабадский район, ул. Эльбек, дом 24, кв. 48',
    'ct.hours': 'Время работы',
    'ct.hoursV': 'Понедельник – суббота, 9:00 – 18:00',
    'ct.tg': 'Написать в Telegram',

    'form.title': 'Оставить заявку',
    'form.name': 'Ваше имя',
    'form.phone': 'Ваш номер телефона',
    'form.object': 'Объект оценки',
    'form.o1': 'Недвижимость',
    'form.o2': 'Автотранспорт',
    'form.o3': 'Бизнес',
    'form.o4': 'Оборудование',
    'form.o5': 'Другое',
    'form.msg': 'Краткий комментарий <em>(необязательно)</em>',
    'form.send': 'Отправить заявку',
    'form.fine': 'После нажатия текст заявки откроется в вашем почтовом приложении.',

    'ft.about': 'Оценка недвижимости, автотранспорта, бизнеса и оборудования.',
    'ft.rights': 'Все права защищены.',
    'quick.call': 'Позвонить'
  };

  /* Sahifadan tashqaridagi (JS ichida ishlatiladigan) matnlar */
  var TEXT = {
    uz: {
      title: 'IPRICE — mol-mulkni baholash xizmati | Toshkent',
      desc: 'IPRICE MChJ — ko‘chmas mulk, avtotransport, biznes va uskunalarni baholash. O‘BEMJ a’zosi, kasbiy javobgarlik 1 mlrd so‘mga sug‘urtalangan. Toshkent, ' + PHONE_PRETTY + '.',
      cycle: ['Ko‘chmas mulk', 'Avtotransport', 'Biznes', 'Uskunalar'],
      formErr: 'Iltimos, ismingiz va telefon raqamingizni kiriting.',
      formOk: 'Pochta ilovangiz ochildi — xatni yuborishingiz kifoya. Ochilmasa, ' + PHONE_PRETTY + ' raqamiga qo‘ng‘iroq qiling.',
      mailSubject: 'Baholash uchun ariza',
      mailName: 'Ism', mailPhone: 'Telefon', mailObject: 'Obyekt', mailMsg: 'Izoh',
      menu: 'Menyu', close: 'Yopish'
    },
    ru: {
      title: 'IPRICE — оценка имущества | Ташкент',
      desc: 'ООО «IPRICE» — оценка недвижимости, автотранспорта, бизнеса и оборудования. Член O‘BEMJ, профессиональная ответственность застрахована на 1 млрд сум. Ташкент, ' + PHONE_PRETTY + '.',
      cycle: ['Недвижимость', 'Автотранспорт', 'Бизнес', 'Оборудование'],
      formErr: 'Пожалуйста, укажите имя и номер телефона.',
      formOk: 'Открылось почтовое приложение — осталось отправить письмо. Если не открылось, позвоните: ' + PHONE_PRETTY + '.',
      mailSubject: 'Заявка на оценку',
      mailName: 'Имя', mailPhone: 'Телефон', mailObject: 'Объект', mailMsg: 'Комментарий',
      menu: 'Меню', close: 'Закрыть'
    }
  };

  /* Obyekt turi bo'yicha hujjatlar ro'yxati */
  var DOCS = [
    {
      uz: 'Kvartira / uy', ru: 'Квартира / дом',
      items: {
        uz: [
          'Kadastr hujjatlari — kadastr pasporti yoki huquq davlat ro‘yxatidan o‘tkazilgani haqida ko‘chirma',
          'Mulk huquqini tasdiqlovchi hujjat — oldi-sotdi shartnomasi, order, meros guvohnomasi va boshqalar',
          'Mulk egasining pasporti yoki ID-kartasi nusxasi',
          'Xonalar rejasi (chizmasi) — mavjud bo‘lsa'
        ],
        ru: [
          'Кадастровые документы — кадастровый паспорт или выписка о государственной регистрации права',
          'Правоустанавливающий документ — договор купли-продажи, ордер, свидетельство о наследстве и др.',
          'Копия паспорта или ID-карты собственника',
          'Поэтажный план — при наличии'
        ]
      }
    },
    {
      uz: 'Noturar bino', ru: 'Нежилое здание',
      items: {
        uz: [
          'Kadastr hujjatlari va obyekt rejasi',
          'Mulk huquqini tasdiqlovchi hujjat',
          'Yer uchastkasiga bo‘lgan huquqni tasdiqlovchi hujjat',
          'Yuridik shaxsning guvohnomasi va rekvizitlari yoki jismoniy shaxsning pasporti',
          'Ijara shartnomalari — obyekt ijaraga berilgan bo‘lsa'
        ],
        ru: [
          'Кадастровые документы и план объекта',
          'Правоустанавливающий документ',
          'Документ, подтверждающий право на земельный участок',
          'Свидетельство и реквизиты юридического лица либо паспорт физического лица',
          'Договоры аренды — если объект сдан в аренду'
        ]
      }
    },
    {
      uz: 'Avtotransport', ru: 'Автотранспорт',
      items: {
        uz: [
          'Transport vositasini qayd etish guvohnomasi (texnik pasport)',
          'Mulk egasining pasporti yoki ID-kartasi nusxasi',
          'Yuridik shaxs uchun — guvohnoma va rekvizitlar',
          'Zararni baholashda — yo‘l-transport hodisasi to‘g‘risidagi ma’lumotnoma'
        ],
        ru: [
          'Свидетельство о регистрации транспортного средства (техпаспорт)',
          'Копия паспорта или ID-карты собственника',
          'Для юридического лица — свидетельство и реквизиты',
          'При оценке ущерба — справка о дорожно-транспортном происшествии'
        ]
      }
    },
    {
      uz: 'Uskunalar', ru: 'Оборудование',
      items: {
        uz: [
          'Uskunalar ro‘yxati: nomi, modeli, ishlab chiqarilgan yili, soni',
          'Texnik pasportlar yoki tavsifnomalar',
          'Xarid hujjatlari — shartnoma, hisob-faktura, bojxona yuk deklaratsiyasi',
          'Balans qiymati to‘g‘risida ma’lumotnoma — yuridik shaxslar uchun'
        ],
        ru: [
          'Перечень оборудования: наименование, модель, год выпуска, количество',
          'Технические паспорта или описания',
          'Документы о приобретении — договор, счёт-фактура, грузовая таможенная декларация',
          'Справка о балансовой стоимости — для юридических лиц'
        ]
      }
    },
    {
      uz: 'Biznes', ru: 'Бизнес',
      items: {
        uz: [
          'Ta’sis hujjatlari — ustav, davlat ro‘yxatidan o‘tganlik guvohnomasi',
          'So‘nggi uch yil uchun moliyaviy hisobotlar — balans, moliyaviy natijalar',
          'Asosiy vositalar va nomoddiy aktivlar ro‘yxati',
          'Debitorlik va kreditorlik qarzlari yoyilmasi',
          'Biznes-reja yoki kelgusi davr prognozlari — mavjud bo‘lsa'
        ],
        ru: [
          'Учредительные документы — устав, свидетельство о государственной регистрации',
          'Финансовая отчётность за последние три года — баланс, отчёт о финансовых результатах',
          'Перечень основных средств и нематериальных активов',
          'Расшифровка дебиторской и кредиторской задолженности',
          'Бизнес-план или прогнозы на будущий период — при наличии'
        ]
      }
    }
  ];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     Til
     --------------------------------------------------------- */
  var UZ = {};
  $$('[data-i18n]').forEach(function (el) {
    var k = el.getAttribute('data-i18n');
    if (!(k in UZ)) UZ[k] = el.innerHTML;
  });

  var lang = 'uz';
  var docTab = 0;

  function readLang() {
    var q = /[?&]lang=(uz|ru)\b/.exec(location.search);
    if (q) return q[1];
    try { var s = localStorage.getItem('iprice-lang'); if (s === 'uz' || s === 'ru') return s; } catch (e) {}
    return 'uz';
  }

  function setLang(next, save) {
    lang = next === 'ru' ? 'ru' : 'uz';
    var dict = lang === 'ru' ? RU : UZ;
    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k] != null) el.innerHTML = dict[k];
    });
    document.documentElement.lang = lang;
    document.title = TEXT[lang].title;
    var d = $('meta[name="description"]'); if (d) d.setAttribute('content', TEXT[lang].desc);
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    var burger = $('.burger'); if (burger) burger.setAttribute('aria-label', TEXT[lang].menu);
    var vc = $('.viewer__close'); if (vc) vc.setAttribute('aria-label', TEXT[lang].close);
    renderDocs();
    cycleIndex = 0; var c = $('#cycle'); if (c) c.textContent = TEXT[lang].cycle[0];
    var st = $('#formStatus'); if (st) st.textContent = '';
    if (save) { try { localStorage.setItem('iprice-lang', lang); } catch (e) {} }
  }

  $$('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); });
  });

  /* ---------------------------------------------------------
     Hujjatlar ro'yxati (tablar)
     --------------------------------------------------------- */
  function renderDocs() {
    var tabs = $('#docTabs'), panel = $('#docPanel');
    if (!tabs || !panel) return;
    tabs.innerHTML = '';
    DOCS.forEach(function (d, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.id = 'doc-tab-' + i;
      b.setAttribute('aria-controls', 'docPanel');
      b.setAttribute('aria-selected', String(i === docTab));
      b.tabIndex = i === docTab ? 0 : -1;
      b.textContent = d[lang];
      b.addEventListener('click', function () { docTab = i; renderDocs(); });
      b.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        docTab = (i + (e.key === 'ArrowRight' ? 1 : DOCS.length - 1)) % DOCS.length;
        renderDocs();
        var t = $('#doc-tab-' + docTab); if (t) t.focus();
      });
      tabs.appendChild(b);
    });
    var ul = document.createElement('ul');
    DOCS[docTab].items[lang].forEach(function (t, i) {
      var li = document.createElement('li');
      li.textContent = t;
      li.style.animationDelay = (i * 50) + 'ms';
      ul.appendChild(li);
    });
    panel.innerHTML = '';
    panel.appendChild(ul);
    panel.setAttribute('aria-labelledby', 'doc-tab-' + docTab);
  }

  /* ---------------------------------------------------------
     Hero: obyekt turi almashib turadi
     --------------------------------------------------------- */
  var cycleIndex = 0;
  if (!reduceMotion) {
    setInterval(function () {
      var el = $('#cycle'); if (!el || document.hidden) return;
      el.classList.add('out');
      setTimeout(function () {
        var list = TEXT[lang].cycle;
        cycleIndex = (cycleIndex + 1) % list.length;
        el.textContent = list[cycleIndex];
        el.classList.remove('out');
      }, 300);
    }, 2600);
  }

  /* ---------------------------------------------------------
     Header va menyu
     --------------------------------------------------------- */
  var header = $('.header'), nav = $('#nav'), burger = $('.burger');
  function onScroll() { if (header) header.classList.toggle('is-stuck', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function closeNav() {
    if (!nav) return;
    nav.classList.remove('is-open');
    if (burger) burger.setAttribute('aria-expanded', 'false');
  }
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
    });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', closeNav); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
    document.addEventListener('click', function (e) {
      if (header && !header.contains(e.target)) closeNav();
    });
  }

  /* ---------------------------------------------------------
     Ko'rinishda paydo bo'lish
     --------------------------------------------------------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------------------------------------------------------
     Hujjatni ko'rish oynasi
     --------------------------------------------------------- */
  var viewer = $('#viewer'), viewerImg = $('#viewerImg');
  if (viewer && viewerImg) {
    $$('[data-doc]').forEach(function (b) {
      b.addEventListener('click', function () {
        var card = b.closest('.cred');
        var title = card ? $('h3', card) : null;
        viewerImg.src = b.getAttribute('data-doc');
        viewerImg.alt = title ? title.textContent : '';
        if (viewer.showModal) viewer.showModal(); else window.open(viewerImg.src, '_blank');
      });
    });
    $('.viewer__close', viewer).addEventListener('click', function () { viewer.close(); });
    viewer.addEventListener('click', function (e) { if (e.target === viewer) viewer.close(); });
  }

  /* ---------------------------------------------------------
     Ariza shakli — backend yo'q: ariza pochta ilovasida ochiladi
     --------------------------------------------------------- */
  var form = $('#form'), status = $('#formStatus');
  if (form && status) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var t = TEXT[lang];
      var name = form.elements.name, phone = form.elements.phone;
      var nameOk = name.value.trim().length >= 2;
      var phoneOk = phone.value.replace(/\D/g, '').length >= 9;
      name.setAttribute('aria-invalid', String(!nameOk));
      phone.setAttribute('aria-invalid', String(!phoneOk));
      if (!nameOk || !phoneOk) {
        status.textContent = t.formErr;
        status.classList.add('is-error');
        (nameOk ? phone : name).focus();
        return;
      }
      var object = form.elements.object.value;
      var lines = [
        t.mailName + ': ' + name.value.trim(),
        t.mailPhone + ': ' + phone.value.trim(),
        t.mailObject + ': ' + object
      ];
      var msg = form.elements.message.value.trim();
      if (msg) lines.push(t.mailMsg + ': ' + msg);
      var href = 'mailto:' + EMAIL +
        '?subject=' + encodeURIComponent(t.mailSubject + ' — ' + object) +
        '&body=' + encodeURIComponent(lines.join('\n'));
      status.classList.remove('is-error');
      status.textContent = t.formOk;
      window.location.href = href;
    });
    $$('input', form).forEach(function (i) {
      i.addEventListener('input', function () { i.removeAttribute('aria-invalid'); });
    });
  }

  var y = $('#year'); if (y) y.textContent = String(new Date().getFullYear());

  setLang(readLang(), false);
})();
