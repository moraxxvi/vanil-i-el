// ============================================================
//  Ваниль и Ель — демо-сайт кондитерской
//  Каталог, корзина, дата получения и заказ в WhatsApp.
// ============================================================

// Номер, на который уходит заказ (только цифры, без +)
const WHATSAPP = '77000000000';

// Минимальный срок: сколько дней нужно на приготовление
const LEAD = { cakes: 2, sets: 2, bento: 1, desserts: 1 };

// ===== Каталог =====
// Чтобы поменять цену или название — правь только этот список.
// art — как нарисовать картинку (см. функцию drawArt ниже).
const PRODUCTS = [
  // --- Торты ---
  { id: 'cherry', cat: 'cakes', name: 'Зимняя вишня', price: 18900, meta: '1,5 кг · 8–10 порций', badge: 'Хит',
    desc: 'Шоколадный бисквит, вишня в собственном соку, крем-чиз.',
    art: { type: 'cake', bg: ['#f4e3e0', '#e9c9c4'], body: '#4a2a20', top: '#3a1f17', drip: '#3a1f17', deco: 'berries' } },
  { id: 'honey', cat: 'cakes', name: 'Медовик с облепихой', price: 16500, meta: '1,5 кг · 8–10 порций',
    desc: 'Тонкие медовые коржи, сметанный крем и облепиховый конфитюр.',
    art: { type: 'cake', bg: ['#fbeed6', '#f1d6a8'], body: '#d9a45c', top: '#f7ead3', drip: '#e9852f', deco: 'seabuck' } },
  { id: 'velvet', cat: 'cakes', name: 'Красный бархат', price: 17900, meta: '1,5 кг · 8–10 порций',
    desc: 'Бархатный бисквит, сливочный сыр, ванильные звёзды сверху.',
    art: { type: 'cake', bg: ['#f6e6e2', '#ecd0c8'], body: '#f7efe6', top: '#fffaf3', drip: '#a8323e', deco: 'stars' } },
  { id: 'pistachio', cat: 'cakes', name: 'Фисташка и малина', price: 21500, meta: '1,5 кг · 8–10 порций', badge: 'Новинка',
    desc: 'Фисташковый бисквит, малиновое кули, мусс на белом шоколаде.',
    art: { type: 'cake', bg: ['#e7efe0', '#cfdcc2'], body: '#b9cf94', top: '#f6f1e2', drip: '#c2414f', deco: 'raspberry' } },

  // --- Бенто ---
  { id: 'bento-tree', cat: 'bento', name: 'Бенто «Ёлочка»', price: 6900, meta: '450 г · на 2–3 человек',
    desc: 'Ванильный бисквит, крем-чиз, ёлочка из крема.',
    art: { type: 'bento', bg: ['#eef2ea', '#d7e2cf'], cake: '#fbf6ec', motif: 'tree' } },
  { id: 'bento-snow', cat: 'bento', name: 'Бенто «Снеговик»', price: 6900, meta: '450 г · на 2–3 человек',
    desc: 'Шоколадный бисквит, солёная карамель, снеговик на макушке.',
    art: { type: 'bento', bg: ['#e7eef4', '#cddbe6'], cake: '#9fc3db', motif: 'snowman' } },
  { id: 'bento-text', cat: 'bento', name: 'Бенто с надписью', price: 7500, meta: '450 г · любая надпись',
    desc: 'Напишем «С Новым годом!», имя или шутку — до 20 символов.',
    art: { type: 'bento', bg: ['#f6e7e3', '#ecccc4'], cake: '#a8323e', motif: 'text' } },
  { id: 'bento-mandarin', cat: 'bento', name: 'Бенто «Мандарин»', price: 6500, meta: '450 г · на 2–3 человек',
    desc: 'Цитрусовый бисквит, мандариновый курд, сливочный крем.',
    art: { type: 'bento', bg: ['#fcefdc', '#f5d9b0'], cake: '#fff4e2', motif: 'mandarin' } },

  // --- Десерты ---
  { id: 'ginger', cat: 'desserts', name: 'Расписные пряники', price: 4200, meta: '6 шт · в крафтовой коробке',
    desc: 'Имбирь, корица, мёд. Роспись айсингом вручную.',
    art: { type: 'ginger', bg: ['#f7ecdf', '#ead3b8'] } },
  { id: 'macarons', cat: 'desserts', name: 'Макаронс', price: 7800, meta: '12 шт · 4 вкуса',
    desc: 'Брусника, фисташка, солёная карамель и глинтвейн.',
    art: { type: 'macarons', bg: ['#f6ece6', '#ead6cb'] } },
  { id: 'trifle', cat: 'desserts', name: 'Трайфл «Брусника и ваниль»', price: 5600, meta: '4 стаканчика по 150 мл',
    desc: 'Ванильный бисквит, брусничный конфитюр, лёгкий крем.',
    art: { type: 'trifle', bg: ['#f3e9ea', '#e4cfd2'] } },
  { id: 'log', cat: 'desserts', name: 'Полено «Бюш де Ноэль»', price: 12900, meta: '1 кг · 6–8 порций', badge: 'К столу',
    desc: 'Шоколадный рулет с муссом из каштана и ганашем «под кору».',
    art: { type: 'log', bg: ['#efe6da', '#dcc8ae'] } },

  // --- Новогодние наборы ---
  { id: 'set-cozy', cat: 'sets', name: 'Набор «Уютный вечер»', price: 10500, meta: 'бенто + 6 пряников',
    desc: 'Бенто на выбор и расписные пряники в подарочной коробке.',
    art: { type: 'gift', bg: ['#e9efe6', '#cfdccb'], box: '#1f4b3f', ribbon: '#c99a45' } },
  { id: 'set-team', cat: 'sets', name: 'Набор «Для коллег»', price: 13900, meta: '12 капкейков',
    desc: 'Капкейки трёх вкусов с новогодним декором — на весь офис.',
    art: { type: 'cupcakes', bg: ['#f5ebe1', '#e8d3bd'] } },
  { id: 'set-house', cat: 'sets', name: 'Пряничный домик', price: 9900, meta: '≈ 20 × 15 см',
    desc: 'Собранный домик с глазурью и снегом из сахарной пудры.',
    art: { type: 'house', bg: ['#eef0f3', '#d6dde6'] } },
  { id: 'set-big', cat: 'sets', name: 'Набор «Большой праздник»', price: 27500, meta: 'торт 1,5 кг + 12 макаронс',
    desc: 'Любой торт из каталога и коробка макаронс — на всю семью.',
    art: { type: 'gift', bg: ['#f5e4e2', '#e7c6c1'], box: '#a8323e', ribbon: '#f3e2bd' } }
];

// ===== Рисуем картинки (SVG) =====
let svgId = 0; // у каждого рисунка свой id градиента, чтобы они не путались

function bgGrad(colors) {
  const id = 'g' + (svgId++);
  return {
    def: '<radialGradient id="' + id + '" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="' + colors[0] + '"/><stop offset="1" stop-color="' + colors[1] + '"/></radialGradient>',
    fill: 'url(#' + id + ')'
  };
}

// потёки глазури: ряд «капель» разной длины
function drips(x0, x1, y, color) {
  const lens = [10, 18, 8, 22, 12, 16, 9, 20, 11, 15];
  let d = 'M' + x0 + ' ' + y;
  const step = (x1 - x0) / lens.length;
  lens.forEach(function (len, i) {
    const x = x0 + i * step;
    d += ' L' + x + ' ' + (y + len) + ' a' + step / 2 + ' ' + step / 2 + ' 0 0 0 ' + step + ' 0';
  });
  d += ' L' + x1 + ' ' + y + ' Z';
  return '<path d="' + d + '" fill="' + color + '"/>';
}

function sprig(x, y, flip) {
  const s = flip ? -1 : 1;
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ' 1)" stroke="#2c5e4f" stroke-width="3" stroke-linecap="round" fill="none">' +
    '<path d="M0 0 L26 -14"/><path d="M6 -3 l-2 -9 M12 -6 l-1 -10 M18 -9 l1 -9 M6 -3 l-8 2 M12 -6 l-8 3 M18 -9 l-7 4"/></g>';
}

const ART = {
  cake: function (a) {
    let deco = '';
    if (a.deco === 'berries') deco = '<g fill="#8e1c2b"><circle cx="86" cy="76" r="7"/><circle cx="100" cy="72" r="7"/><circle cx="114" cy="76" r="7"/></g><path d="M100 72 q4 -14 14 -18" stroke="#2c5e4f" stroke-width="2.5" fill="none"/>' + sprig(62, 82) + sprig(138, 82, true);
    if (a.deco === 'seabuck') deco = '<g fill="#f08a24"><circle cx="78" cy="80" r="5"/><circle cx="88" cy="76" r="5"/><circle cx="96" cy="80" r="5"/><circle cx="106" cy="76" r="5"/><circle cx="116" cy="80" r="5"/><circle cx="124" cy="76" r="5"/></g><path d="M74 72 Q100 60 130 70" stroke="#7d8f6a" stroke-width="3" fill="none"/>';
    if (a.deco === 'stars') deco = '<g fill="#a8323e" stroke="#fff" stroke-width="1.5"><path d="M100 60 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1z"/><path d="M74 74 l3 6 6 1 -5 4 1 6 -5 -3 -5 3 1 -6 -5 -4 6 -1z"/><path d="M126 74 l3 6 6 1 -5 4 1 6 -5 -3 -5 3 1 -6 -5 -4 6 -1z"/></g>';
    if (a.deco === 'raspberry') deco = '<g fill="#c2414f"><circle cx="84" cy="78" r="7"/><circle cx="116" cy="78" r="7"/><circle cx="100" cy="74" r="8"/></g><g fill="#7da35a"><circle cx="92" cy="84" r="3"/><circle cx="108" cy="84" r="3"/><circle cx="70" cy="84" r="2.5"/><circle cx="130" cy="84" r="2.5"/></g>';
    return '<ellipse cx="100" cy="160" rx="78" ry="12" fill="#fff" opacity=".85"/>' +
      '<rect x="40" y="86" width="120" height="72" rx="10" fill="' + a.body + '"/>' +
      '<rect x="40" y="110" width="120" height="5" fill="#fff" opacity=".25"/><rect x="40" y="132" width="120" height="5" fill="#fff" opacity=".25"/>' +
      drips(40, 160, 86, a.drip) +
      '<ellipse cx="100" cy="86" rx="60" ry="13" fill="' + a.top + '"/>' + deco;
  },

  bento: function (a) {
    let motif = '';
    if (a.motif === 'tree') motif = '<g fill="#2c5e4f"><path d="M100 70 l16 24h-32z"/><path d="M100 84 l20 28h-40z"/><path d="M100 100 l24 30h-48z"/></g><rect x="96" y="130" width="8" height="10" fill="#7a4b2f"/><circle cx="100" cy="68" r="4" fill="#c99a45"/><g fill="#a8323e"><circle cx="92" cy="106" r="3"/><circle cx="110" cy="118" r="3"/><circle cx="98" cy="124" r="3"/></g>';
    if (a.motif === 'snowman') motif = '<circle cx="100" cy="118" r="20" fill="#fff"/><circle cx="100" cy="88" r="14" fill="#fff"/><circle cx="95" cy="85" r="2" fill="#2a211c"/><circle cx="105" cy="85" r="2" fill="#2a211c"/><path d="M100 90 l10 3 -10 2z" fill="#f08a24"/><path d="M86 98 q14 8 28 0" stroke="#a8323e" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#2a211c"><circle cx="100" cy="112" r="2"/><circle cx="100" cy="122" r="2"/></g>';
    if (a.motif === 'text') motif = '<text x="100" y="98" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-style="italic" font-size="17" fill="#fff6ea">С Новым</text><text x="100" y="120" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-style="italic" font-size="17" fill="#fff6ea">годом!</text><g fill="#f3d58f"><circle cx="72" cy="78" r="2"/><circle cx="130" cy="132" r="2"/><circle cx="126" cy="80" r="1.6"/></g>';
    if (a.motif === 'mandarin') motif = '<circle cx="100" cy="108" r="24" fill="#f08a24"/><circle cx="92" cy="100" r="5" fill="#fff" opacity=".35"/><path d="M100 84 q14 -14 26 -4 q-12 10 -26 4z" fill="#2c5e4f"/>';
    // крафтовая коробка, вид сверху, и круглый торт в ней с бордюром из крема
    let piping = '';
    for (let i = 0; i < 18; i++) {
      const ang = (i / 18) * Math.PI * 2;
      piping += '<circle cx="' + (100 + Math.cos(ang) * 52).toFixed(1) + '" cy="' + (106 + Math.sin(ang) * 52).toFixed(1) + '" r="6" fill="#fff" opacity=".92"/>';
    }
    return '<rect x="28" y="34" width="144" height="144" rx="14" fill="#c9a27a"/><rect x="34" y="40" width="132" height="132" rx="10" fill="#d9b78f"/>' +
      '<circle cx="100" cy="106" r="58" fill="' + a.cake + '"/>' + piping + motif;
  },

  ginger: function () {
    const star = function (x, y, r, rot) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + r + ')"><path d="M0 -20 l6 12 13 2 -10 9 3 13 -12 -7 -12 7 3 -13 -10 -9 13 -2z" fill="#b8763f"/><path d="M0 -13 l4 8 9 1 -7 6 2 9 -8 -4 -8 4 2 -9 -7 -6 9 -1z" fill="none" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 2"/></g>';
    };
    const man = '<g transform="translate(100 108)"><circle cx="0" cy="-30" r="14" fill="#b8763f"/><path d="M-12 -18 h24 l18 8 -4 8 -14 -4 2 22 10 26 -10 4 -14 -22 -14 22 -10 -4 10 -26 2 -22 -14 4 -4 -8z" fill="#b8763f"/>' +
      '<circle cx="-5" cy="-32" r="2" fill="#fff"/><circle cx="5" cy="-32" r="2" fill="#fff"/><path d="M-6 -24 q6 5 12 0" stroke="#fff" stroke-width="1.8" fill="none"/><g fill="#a8323e"><circle cx="0" cy="-6" r="3"/><circle cx="0" cy="4" r="3"/></g><path d="M-16 -12 q-3 3 0 6 M16 -12 q3 3 0 6" stroke="#fff" stroke-width="1.8" fill="none"/></g>';
    return '<ellipse cx="100" cy="168" rx="70" ry="9" fill="#000" opacity=".06"/>' + star(52, 70, 1.3, -12) + star(150, 140, 1.2, 14) + star(150, 62, 0.9, 6) + man;
  },

  macarons: function () {
    const m = function (y, c, dark) {
      return '<g transform="translate(100 ' + y + ')"><ellipse cx="0" cy="8" rx="40" ry="12" fill="' + c + '"/><rect x="-36" y="-2" width="72" height="8" rx="4" fill="#fff6ea"/><ellipse cx="0" cy="-6" rx="40" ry="12" fill="' + c + '"/><ellipse cx="0" cy="-10" rx="30" ry="6" fill="#fff" opacity=".22"/><path d="M-40 -2 q40 6 80 0" stroke="' + dark + '" stroke-width="2" fill="none" opacity=".4"/></g>';
    };
    return '<ellipse cx="100" cy="170" rx="56" ry="8" fill="#000" opacity=".07"/>' +
      m(150, '#c2414f', '#7c1d28') + m(118, '#b9cf94', '#5f7a3b') + m(86, '#d49a5a', '#7a4b2f') + m(54, '#7b2433', '#3a0f17');
  },

  trifle: function () {
    const cup = function (x) {
      return '<g transform="translate(' + x + ' 0)"><path d="M-26 64 h52 l-6 98 h-40z" fill="#fff" opacity=".55"/>' +
        '<path d="M-24.6 86 h49.2 l-1.8 26 h-45.6z" fill="#a8323e"/><path d="M-22.8 112 h45.6 l-1.6 22 h-42.4z" fill="#fbf0dc"/><path d="M-21.2 134 h42.4 l-1.6 26 h-39.2z" fill="#e2b87a"/>' +
        '<ellipse cx="0" cy="80" rx="24" ry="8" fill="#fffaf2"/><circle cx="-6" cy="74" r="5" fill="#8e1c2b"/><circle cx="5" cy="76" r="4" fill="#8e1c2b"/><path d="M2 70 q6 -8 12 -6" stroke="#2c5e4f" stroke-width="2.5" fill="none"/>' +
        '<path d="M-26 64 h52" stroke="#fff" stroke-width="2"/></g>';
    };
    return '<ellipse cx="100" cy="166" rx="74" ry="8" fill="#000" opacity=".06"/>' + cup(68) + cup(132);
  },

  log: function () {
    return '<ellipse cx="100" cy="150" rx="80" ry="10" fill="#000" opacity=".07"/>' +
      '<rect x="30" y="84" width="130" height="62" rx="28" fill="#5b3324"/>' +
      '<g stroke="#3b2017" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M44 100 q30 -6 60 2 t50 -2"/><path d="M40 118 q34 6 70 -2 t48 4"/><path d="M48 134 q30 -4 64 2"/></g>' +
      '<ellipse cx="158" cy="115" rx="16" ry="31" fill="#6e4130"/><path d="M158 115 m0 -18 a14 18 0 1 1 -1 0 a10 13 0 1 0 1 0 a6 8 0 1 1 -1 0" stroke="#f3e2c6" stroke-width="2.5" fill="none"/>' +
      '<g fill="#fff" opacity=".9"><circle cx="60" cy="86" r="3"/><circle cx="84" cy="83" r="2.5"/><circle cx="110" cy="85" r="3"/><circle cx="132" cy="83" r="2"/></g>' +
      '<g fill="#a8323e"><circle cx="84" cy="76" r="6"/><circle cx="96" cy="74" r="6"/></g>' + sprig(68, 80) + sprig(112, 80, true) +
      '<g transform="translate(130 68) scale(.8)"><path d="M0 0 c-6 -10 -2 -20 6 -20 c8 0 12 10 6 20z" fill="#c99a45"/><rect x="-1" y="-1" width="14" height="6" rx="2" fill="#f3e2c6"/></g>';
  },

  gift: function (a) {
    return '<ellipse cx="100" cy="168" rx="66" ry="8" fill="#000" opacity=".07"/>' +
      '<rect x="44" y="84" width="112" height="82" rx="8" fill="' + a.box + '"/>' +
      '<rect x="38" y="70" width="124" height="24" rx="6" fill="' + a.box + '"/><rect x="38" y="88" width="124" height="6" fill="#000" opacity=".12"/>' +
      '<rect x="92" y="70" width="16" height="96" fill="' + a.ribbon + '"/>' +
      '<path d="M100 70 c-26 -30 -50 -10 -30 0z" fill="' + a.ribbon + '"/><path d="M100 70 c26 -30 50 -10 30 0z" fill="' + a.ribbon + '"/><circle cx="100" cy="70" r="8" fill="' + a.ribbon + '"/>' +
      '<g fill="#fff" opacity=".5"><circle cx="60" cy="120" r="2.5"/><circle cx="74" cy="146" r="2"/><circle cx="130" cy="114" r="2.5"/><circle cx="140" cy="148" r="2"/></g>' +
      sprig(46, 74) + '<circle cx="48" cy="72" r="5" fill="#8e1c2b"/>';
  },

  cupcakes: function () {
    const c = function (x, y, cream, s) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-22 0 h44 l-6 34 h-32z" fill="#c99a45"/><g stroke="#a07a32" stroke-width="2"><path d="M-12 0 l2 34 M0 0 v34 M12 0 l-2 34"/></g>' +
        '<path d="M-26 2 c-6 -16 8 -22 12 -22 c0 -12 28 -12 28 0 c4 0 18 6 12 22z" fill="' + cream + '"/><path d="M-6 -30 c0 -6 12 -6 12 0 c0 4 -12 4 -12 0z" fill="' + cream + '"/>' +
        '<circle cx="0" cy="-36" r="5" fill="#a8323e"/><g fill="#c99a45"><circle cx="-12" cy="-10" r="1.8"/><circle cx="10" cy="-6" r="1.8"/><circle cx="2" cy="-18" r="1.8"/></g></g>';
    };
    return '<ellipse cx="100" cy="168" rx="76" ry="8" fill="#000" opacity=".07"/>' +
      c(58, 122, '#f7efe6', 0.95) + c(142, 122, '#e6b8bd', 0.95) + c(100, 132, '#cfe0c0', 1.05);
  },

  house: function () {
    return '<ellipse cx="100" cy="166" rx="74" ry="9" fill="#fff" opacity=".9"/>' +
      '<rect x="50" y="96" width="100" height="68" fill="#b8763f"/>' +
      '<path d="M40 100 L100 44 L160 100 Z" fill="#8a5130"/>' +
      '<path d="M40 100 L100 44 L160 100" stroke="#fff" stroke-width="7" fill="none" stroke-linejoin="round"/>' +
      '<g fill="#fff"><circle cx="52" cy="104" r="4"/><circle cx="66" cy="104" r="3"/><circle cx="134" cy="104" r="3"/><circle cx="148" cy="104" r="4"/></g>' +
      '<rect x="88" y="124" width="24" height="40" rx="12" fill="#6e3f25"/><circle cx="106" cy="146" r="2" fill="#c99a45"/>' +
      '<rect x="60" y="114" width="20" height="18" rx="3" fill="#f3d58f"/><rect x="120" y="114" width="20" height="18" rx="3" fill="#f3d58f"/>' +
      '<g stroke="#fff" stroke-width="2"><path d="M70 114 v18 M60 123 h20 M130 114 v18 M120 123 h20"/></g>' +
      '<g fill="#a8323e"><circle cx="100" cy="70" r="5"/><circle cx="84" cy="84" r="3"/><circle cx="116" cy="84" r="3"/></g>' +
      '<path d="M50 164 v-6 q8 4 16 0 q8 4 16 0 M118 164 v-6 q8 4 16 0 q8 4 16 0" stroke="#fff" stroke-width="3" fill="none"/>' +
      '<g fill="#fff" opacity=".85"><circle cx="30" cy="40" r="3"/><circle cx="170" cy="30" r="2.5"/><circle cx="160" cy="70" r="2"/><circle cx="26" cy="80" r="2"/></g>';
  }
};

function drawArt(p) {
  const bg = bgGrad(p.art.bg);
  return '<svg viewBox="0 0 200 200" role="img" aria-label="' + p.name + '"><defs>' + bg.def + '</defs>' +
    '<rect width="200" height="200" fill="' + bg.fill + '"/>' + ART[p.art.type](p.art) + '</svg>';
}

// ===== Помощники =====

// 18900 → «18 900 ₸» (обычный пробел, чтобы в WhatsApp выглядело ровно)
function money(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₸';
}

function plural(n, one, few, many) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
  return many;
}

const byId = {};
PRODUCTS.forEach(function (p) { byId[p.id] = p; });

// Сегодняшняя дата по Алматы в виде ГГГГ-ММ-ДД
function todayAlmaty() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Almaty', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}

function addDays(iso, days) {
  const d = new Date(iso + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// «2026-12-28» → «28 декабря, пн»
function prettyDate(iso) {
  const d = new Date(iso + 'T00:00:00Z');
  const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const days = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
  return d.getUTCDate() + ' ' + months[d.getUTCMonth()] + ', ' + days[d.getUTCDay()];
}

// ===== Корзина: { id: количество }, хранится в браузере =====
let cart = {};
try { cart = JSON.parse(localStorage.getItem('vanil-cart') || '{}') || {}; } catch (e) { cart = {}; }
// выкидываем то, чего уже нет в каталоге
Object.keys(cart).forEach(function (id) { if (!byId[id] || !(cart[id] > 0)) delete cart[id]; });

function saveCart() {
  try { localStorage.setItem('vanil-cart', JSON.stringify(cart)); } catch (e) { /* приватный режим — не страшно */ }
}

function cartCount() {
  return Object.keys(cart).reduce(function (s, id) { return s + cart[id]; }, 0);
}

function cartTotal() {
  return Object.keys(cart).reduce(function (s, id) { return s + byId[id].price * cart[id]; }, 0);
}

function setQty(id, n) {
  if (n <= 0) delete cart[id];
  else cart[id] = Math.min(n, 99);
  saveCart();
  render();
}

// ===== Каталог на странице =====
const grid = document.getElementById('grid');
let currentCat = 'all';

function qtyControl(id, n) {
  return '<div class="qty"><button type="button" data-dec="' + id + '" aria-label="Убрать одну">−</button>' +
    '<output aria-live="polite">' + n + '</output>' +
    '<button type="button" data-inc="' + id + '" aria-label="Добавить ещё">+</button></div>';
}

function renderGrid() {
  let i = 0;
  grid.innerHTML = PRODUCTS.filter(function (p) { return currentCat === 'all' || p.cat === currentCat; }).map(function (p) {
    const n = cart[p.id] || 0;
    return '<article class="card" style="animation-delay:' + (i++ * 50) + 'ms">' +
      '<div class="art">' + drawArt(p) + (p.badge ? '<span class="badge">' + p.badge + '</span>' : '') + '</div>' +
      '<h3>' + p.name + '</h3><p class="desc">' + p.desc + '</p><p class="meta">' + p.meta + '</p>' +
      '<div class="card-foot" data-foot="' + p.id + '"><span class="price">' + money(p.price) + '</span>' +
      (n ? qtyControl(p.id, n) : '<button class="add" type="button" data-add="' + p.id + '">В корзину</button>') +
      '</div></article>';
  }).join('');
}

// при изменении количества перерисовываем только низ карточки — без мигания
function refreshFeet() {
  grid.querySelectorAll('[data-foot]').forEach(function (foot) {
    const id = foot.dataset.foot;
    const n = cart[id] || 0;
    foot.innerHTML = '<span class="price">' + money(byId[id].price) + '</span>' +
      (n ? qtyControl(id, n) : '<button class="add" type="button" data-add="' + id + '">В корзину</button>');
  });
}

// вкладки
const tabs = document.querySelectorAll('.tab');
tabs.forEach(function (tab) {
  tab.addEventListener('click', function () {
    currentCat = tab.dataset.cat;
    tabs.forEach(function (t) {
      t.classList.toggle('active', t === tab);
      t.setAttribute('aria-selected', t === tab);
    });
    renderGrid();
  });
});

// клики по «В корзину», «+» и «−» — и в каталоге, и в корзине
document.addEventListener('click', function (e) {
  const add = e.target.closest('[data-add]');
  const inc = e.target.closest('[data-inc]');
  const dec = e.target.closest('[data-dec]');
  const rem = e.target.closest('[data-remove]');
  if (add) {
    setQty(add.dataset.add, 1);
    toast('Добавили: ' + byId[add.dataset.add].name);
    bump();
  } else if (inc) {
    setQty(inc.dataset.inc, (cart[inc.dataset.inc] || 0) + 1);
  } else if (dec) {
    setQty(dec.dataset.dec, (cart[dec.dataset.dec] || 0) - 1);
  } else if (rem) {
    setQty(rem.dataset.remove, 0);
  }
});

// ===== Корзина (шторка) =====
const drawer = document.getElementById('cart');
const back = document.querySelector('.drawer-back');
const lines = document.getElementById('cart-lines');
const emptyMsg = document.querySelector('[data-cart-empty]');
const form = document.getElementById('order-form');
const dateInput = document.getElementById('date');
const dateField = dateInput.closest('.field');
const dateHint = document.getElementById('date-hint');
const waBtn = document.getElementById('wa-btn');
const cartBar = document.querySelector('.cart-bar');
let lastFocus = null;

function openCart() {
  lastFocus = document.activeElement;
  drawer.hidden = false;
  back.hidden = false;
  document.body.classList.add('locked');
  drawer.querySelector('.icon-btn').focus();
  cartBar.hidden = true;
}

function closeCart() {
  drawer.hidden = true;
  back.hidden = true;
  document.body.classList.remove('locked');
  renderBar();
  if (lastFocus) lastFocus.focus();
}

document.querySelectorAll('[data-open-cart]').forEach(function (b) { b.addEventListener('click', openCart); });
document.querySelectorAll('[data-close-cart]').forEach(function (b) { b.addEventListener('click', closeCart); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !drawer.hidden) closeCart(); });

// самая ранняя дата: сегодня + самый долгий срок среди позиций в корзине
function minDate() {
  let lead = 1;
  Object.keys(cart).forEach(function (id) { lead = Math.max(lead, LEAD[byId[id].cat]); });
  return { iso: addDays(todayAlmaty(), lead), lead: lead };
}

function updateDate() {
  const m = minDate();
  dateInput.min = m.iso;
  // если выбранная дата стала слишком ранней (например, добавили торт) — просим выбрать заново
  if (dateInput.value && dateInput.value < m.iso) {
    dateInput.value = '';
    dateField.classList.add('error');
    dateHint.textContent = 'Для этого заказа нужно минимум ' + m.lead + ' ' + plural(m.lead, 'день', 'дня', 'дней') + '. Выберите дату с ' + prettyDate(m.iso) + '.';
    return;
  }
  dateField.classList.remove('error');
  dateHint.textContent = dateInput.value
    ? 'Получение: ' + prettyDate(dateInput.value)
    : 'Самая ранняя дата: ' + prettyDate(m.iso);
}

dateInput.addEventListener('change', function () { updateDate(); updateWa(); });
form.addEventListener('change', updateWa);
form.addEventListener('input', updateWa);
form.addEventListener('submit', function (e) { e.preventDefault(); });

// Собираем текст заказа для WhatsApp
function orderText() {
  const ids = Object.keys(cart);
  const out = ['Здравствуйте! Хочу заказать в «Ваниль и Ель»:', ''];
  ids.forEach(function (id, i) {
    const p = byId[id];
    out.push((i + 1) + '. ' + p.name + ' — ' + cart[id] + ' шт × ' + money(p.price) + ' = ' + money(p.price * cart[id]));
  });
  out.push('');
  out.push('Итого: ' + money(cartTotal()));
  out.push('Дата получения: ' + (dateInput.value ? prettyDate(dateInput.value) + ' (' + dateInput.value.split('-').reverse().join('.') + ')' : '—'));
  const time = document.getElementById('time').value;
  if (time) out.push('Время: ' + time);
  out.push('Получение: ' + form.elements.pickup.value);
  const comment = document.getElementById('comment').value.trim();
  if (comment) out.push('Комментарий: ' + comment);
  return out.join('\n');
}

function updateWa() {
  const ready = cartCount() > 0;
  waBtn.classList.toggle('disabled', !ready);
  waBtn.setAttribute('aria-disabled', String(!ready));
  waBtn.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(orderText());
}

// без даты не отпускаем: подсвечиваем поле
waBtn.addEventListener('click', function (e) {
  if (!cartCount()) { e.preventDefault(); return; }
  if (!dateInput.value || dateInput.value < dateInput.min) {
    e.preventDefault();
    dateField.classList.add('error');
    dateHint.textContent = 'Выберите дату получения — с ' + prettyDate(dateInput.min) + '.';
    dateInput.focus();
    dateInput.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
});

function renderLines() {
  const ids = Object.keys(cart);
  emptyMsg.hidden = ids.length > 0;
  form.hidden = ids.length === 0;
  lines.innerHTML = ids.map(function (id) {
    const p = byId[id];
    return '<li class="line"><div class="thumb">' + drawArt(p) + '</div>' +
      '<span class="line-name">' + p.name + '</span><span class="line-sum">' + money(p.price * cart[id]) + '</span>' +
      qtyControl(id, cart[id]) + '<button class="remove" type="button" data-remove="' + id + '">Убрать</button></li>';
  }).join('');
}

function renderBar() {
  const n = cartCount();
  cartBar.hidden = n === 0 || !drawer.hidden;
  document.querySelector('[data-cart-bar-count]').textContent = n + ' ' + plural(n, 'позиция', 'позиции', 'позиций');
  const badge = document.querySelector('[data-cart-count]');
  badge.hidden = n === 0;
  badge.textContent = n;
  document.querySelectorAll('[data-cart-total]').forEach(function (el) { el.textContent = money(cartTotal()); });
}

function render() {
  refreshFeet();
  renderLines();
  renderBar();
  updateDate();
  updateWa();
}

// ===== Мелочи =====
const toastEl = document.getElementById('toast');
let toastTimer;
function toast(text) {
  toastEl.textContent = text;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 1800);
}

const cartBtn = document.querySelector('.cart-btn');
function bump() {
  cartBtn.classList.remove('bump');
  void cartBtn.offsetWidth; // перезапуск анимации
  cartBtn.classList.add('bump');
}

// шапка плотнее после прокрутки
const header = document.querySelector('.header');
window.addEventListener('scroll', function () {
  header.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// секции проявляются при прокрутке
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
} else {
  document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
}

// «Сейчас открыто» — по времени Алматы, с учётом 31.12 и 1.01
function updateStatus() {
  const el = document.getElementById('open-status');
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Almaty', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const get = function (t) { return parts.find(function (x) { return x.type === t; }).value; };
  const md = get('month') + '-' + get('day');
  const mins = Number(get('hour')) * 60 + Number(get('minute'));
  let open = 10 * 60, close = 20 * 60;
  if (md === '12-31') close = 17 * 60;
  const isOpen = md !== '01-01' && mins >= open && mins < close;
  el.textContent = isOpen ? '● Сейчас открыто' : '● Сейчас закрыто — заказ в WhatsApp можно оставить';
  el.className = 'status ' + (isOpen ? 'open' : 'closed');
}

updateStatus();
setInterval(updateStatus, 60000);

// первый рисунок
renderGrid();
render();
