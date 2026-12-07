window.SITE_DATA = (function () {
  var P = 'assets/projects/', C = 'assets/cut/w/';
  function v(src, poster, w, h, en, ar) { return { src: src, poster: poster, w: w, h: h, en: en, ar: ar }; }
  function im(src, w, h, en, ar) { return { src: src, w: w, h: h, en: en, ar: ar }; }
  return {
    swatches: [
      { hex: '#131517', fg: '#F3F2EC', tint: '#1D2023', dark: true, en: 'Charcoal', ar: 'فحمي', from_en: 'The dark studio, his mask and cargo trousers', from_ar: 'الاستوديو المعتم وقناعه وبنطال الكارغو' },
      { hex: '#D1FE17', fg: '#131517', tint: '#EAF8B4', en: 'Lime', ar: 'ليموني', from_en: 'His jacket and the mark on the wall', from_ar: 'سترته والعلامة على الجدار' },
      { hex: '#D99881', fg: '#131517', tint: '#F2D8CB', en: 'Peach', ar: 'خوخي', from_en: 'Her jacket and the studio backdrop', from_ar: 'سترتها وخلفية الاستوديو' },
      { hex: '#DEC9B4', fg: '#131517', tint: '#EFE5D9', en: 'Cream', ar: 'كريمي', from_en: 'Her hijab and wide trousers', from_ar: 'حجابها وسروالها الواسع' }
    ],

    boy: { front: C + 'boy-front.webp', back: C + 'boy-back.webp' },
    girl: { front: C + 'girl-front.webp', back: C + 'girl-back.webp' },
    boards: [
      Object.assign(im('assets/sheets/boards/a1.jpg', 327, 580, 'The hook: “This jacket doesn’t exist.”', 'الافتتاحية: «هذه السترة غير موجودة»'), { pos: '50% 78%' }),
      Object.assign(im('assets/sheets/boards/a2.jpg', 327, 580, 'The jacket in grey, lit from inside', 'السترة بالرمادي، مضاءة من الداخل'), { pos: '50% 45%' }),
      Object.assign(im('assets/sheets/boards/b1.jpg', 432, 768, 'A word set behind her', 'كلمة تقف خلفها'), { pos: '50% 30%' }),
      Object.assign(im('assets/sheets/boards/a3.jpg', 327, 580, 'Tracking marks on his goggles', 'علامات تتبّع على نظارته'), { pos: '50% 35%' })
    ],
    pair: { a: 'assets/sheets/boards/a4.jpg', b: 'assets/media/shot-08.jpg' },
    shots: [
      v('assets/media/shot-05.mp4', 'assets/media/shot-05.jpg', 450, 800, 'Her, close', 'هي، عن قرب'),
      v('assets/media/shot-06.mp4', 'assets/media/shot-06.jpg', 450, 800, 'Him, goggles on', 'هو، بنظارته')
    ],

    world: {
      sheets: [
        im('assets/bianky/thumbs/sheet-ship-a.jpg', 1000, 559, 'The ship', 'السفينة'),
        im('assets/bianky/thumbs/sheet-octopus.jpg', 1000, 559, 'The octopus', 'الأخطبوط'),
        im('assets/bianky/thumbs/sheet-monkey-clean.jpg', 1000, 559, 'The monkey', 'القرد'),
        im('assets/bianky/thumbs/sheet-alien.jpg', 1000, 559, 'The alien', 'الكائن الفضائي')
      ],
      scenes: [
        v('assets/bianky/clean-ship.mp4', 'assets/bianky/clean-ship.jpg', 640, 360, 'At sea', 'في عرض البحر'),
        v('assets/bianky/clean-desert.mp4', 'assets/bianky/clean-desert.jpg', 340, 450, 'Into the dunes', 'نحو الكثبان')
      ]
    },

    omar: {
      cast: [
        { full: C + 'omar-elder-full.webp', face: C + 'omar-elder-face.webp', en: 'The elder', ar: 'الشيخ' },
        { full: C + 'omar-wanderer-full.webp', face: C + 'omar-wanderer-face.webp', en: 'The wanderer', ar: 'الرحّال' },
        { fem: true, full: C + 'omar-woman-full.webp', face: C + 'omar-woman-face.webp', en: 'The caller', ar: 'المنادية' }
      ],
      main: [
        v(P + 'omar/run-low.mp4', P + 'omar/run-low.jpg', 1260, 540, 'Running, camera at their feet', 'ركض والكاميرا عند الأقدام'),
        v(P + 'omar/clip-10.mp4', P + 'omar/clip-10.jpg', 1260, 540, 'Smoke on the line', 'دخان فوق خط المواجهة'),
        v(P + 'omar/clip-06.mp4', P + 'omar/clip-06.jpg', 1260, 540, 'Face to face', 'وجهًا لوجه'),
        v(P + 'omar/clip-01.mp4', P + 'omar/clip-01.jpg', 1260, 540, 'The gunner', 'الرامي'),
        v(P + 'omar/clip-11.mp4', P + 'omar/clip-11.jpg', 1260, 540, 'Down in the sand', 'سقوط على الرمل')
      ],
      cards: [
        Object.assign(im(P + 'omar/t/lineup-1.jpg', 1280, 714, 'The fighters', 'المجاهدون'), { tag_en: 'Line-up', tag_ar: 'صف الشخصيات' }),
        Object.assign(im(P + 'omar/t/lineup-2.jpg', 1280, 714, 'The men of the tribe', 'رجال القبيلة'), { tag_en: 'Line-up', tag_ar: 'صف الشخصيات' }),
        Object.assign(im(P + 'omar/t/lineup-3.jpg', 1280, 714, 'The soldiers they faced', 'الجنود الذين واجهوهم'), { tag_en: 'Line-up', tag_ar: 'صف الشخصيات' }),
        Object.assign(v(P + 'omar/clip-12.mp4', P + 'omar/clip-12.jpg', 1260, 540, 'The cat on the wall', 'القطة على السور'), { tag_en: 'Motif', tag_ar: 'رمز في الفيلم' }),
        Object.assign(v(P + 'omar/roof-6.mp4', P + 'omar/roof-6.jpg', 1260, 540, 'The mice', 'الفئران'), { tag_en: 'Motif', tag_ar: 'رمز في الفيلم' }),
        Object.assign(v(P + 'omar/roof-4.mp4', P + 'omar/roof-4.jpg', 1260, 540, 'The cat on the roof', 'القطة على السطح'), { tag_en: 'Motif', tag_ar: 'رمز في الفيلم' })
      ]
    },

    bus: {
      pairs: [
        { bw: P + 'iveco/t/c-1-bw.jpg', c: P + 'iveco/t/c-1.jpg', en: 'The stop', ar: 'الموقف' },
        { bw: P + 'iveco/t/c-4-bw.jpg', c: P + 'iveco/t/c-4.jpg', en: 'The traffic', ar: 'حركة السير' },
        { bw: P + 'iveco/t/c-5-bw.jpg', c: P + 'iveco/t/c-5.jpg', en: 'The alley', ar: 'الزقاق' },
        { bw: P + 'iveco/t/c-6-bw.jpg', c: P + 'iveco/t/c-6.jpg', en: 'The old street', ar: 'الشارع القديم' }
      ]
    },

    vfx: { a: P + 'vfx/hand-original.mp4', b: P + 'vfx/hand-vfx.mp4', poster: P + 'vfx/hand-original.jpg' },

    films: [
      { wide: true, src: 'assets/films/exchange-house-ad.mp4', poster: 'assets/films/posters/exchange-house-ad.jpg', dur: 97, en: 'Desert, a falcon, a case', ar: 'صحراء وصقر وحقيبة', kind_en: 'Brand film · exchange house', kind_ar: 'فيلم إعلاني · شركة صرافة' },
      { src: 'assets/films/map-film.mp4', poster: 'assets/films/posters/map-film.jpg', dur: 45, en: 'The map', ar: 'الخريطة', kind_en: 'Short film · geography forum', kind_ar: 'فيلم قصير · ملتقى جغرافيا' },
      { src: 'assets/films/tailor-film-en.mp4', src_ar: 'assets/films/tailor-film-ar.mp4', poster: 'assets/films/posters/tailor-film.jpg', dur: 36, en: 'The tailor', ar: 'الخيّاط', kind_en: 'Brand film · made for Split', kind_ar: 'فيلم علامة تجارية · منصة Split' },
      { src: 'assets/films/home-cooking-ad.mp4', poster: 'assets/films/posters/home-cooking-ad.jpg', dur: 16, en: 'Mbakbaka', ar: 'المبكبكة', kind_en: 'Food ad · concept', kind_ar: 'إعلان طبخ · تصوّري' },
      { src: 'assets/films/car-review-reel.mp4', poster: 'assets/films/posters/car-review-reel.jpg', dur: 34, vert: true, pos: '50% 44%', en: 'Hellcat', ar: 'هيلكات', kind_en: 'Car reel · concept', kind_ar: 'ريل سيارة · تصوّري' },
      { src: 'assets/films/bus-film-short.mp4', poster: 'assets/films/posters/bus-film-short.jpg', dur: 112, en: 'Black and white, then colour', ar: 'بالأبيض والأسود، ثم بالألوان', kind_en: 'Heritage film · short cut', kind_ar: 'فيلم تراثي · النسخة القصيرة' },
      { src: 'assets/films/clinic-documentary.mp4', poster: 'assets/films/posters/clinic-documentary.jpg', dur: 207, en: 'From one room to a clinic', ar: 'من غرفة واحدة إلى مركز طبي', kind_en: 'Heritage film · documentary', kind_ar: 'فيلم تراثي · وثائقي' },
      { src: 'assets/films/juice-reel-1.mp4', poster: 'assets/films/posters/juice-reel-1.jpg', dur: 15, vert: true, pos: '50% 50%', en: 'Cups that float', ar: 'أكواب تطفو', kind_en: 'Product film · juice brand', kind_ar: 'فيلم منتج · علامة عصائر' },
      { src: 'assets/films/airline-concept-ad.mp4', poster: 'assets/films/posters/airline-concept-ad.jpg', dur: 56, en: 'Cabin, wing, tail', ar: 'مقصورة وجناح وذيل', kind_en: 'Concept ad · airline', kind_ar: 'إعلان تصوّري · طيران' },
      { src: 'assets/films/jacket-reel-web.mp4', poster: 'assets/films/posters/jacket-reel-web.jpg', dur: 19, vert: true, pos: '50% 46%', en: 'The jacket', ar: 'السترة', kind_en: 'Product film · own project', kind_ar: 'فيلم منتج · مشروع شخصي' },
      { group: 'edit', src: 'assets/films/edit-trade-fair.mp4', poster: 'assets/films/posters/edit-trade-fair.jpg', dur: 58, vert: true, en: 'The fair, at speed', ar: 'المعرض بإيقاع سريع', kind_en: 'Event reel · trade fair', kind_ar: 'ريل فعالية · معرض تجاري' },
      { group: 'edit', src: 'assets/films/edit-economic-forum.mp4', poster: 'assets/films/posters/edit-economic-forum.jpg', dur: 168, vert: true, en: 'The economic forum', ar: 'المنتدى الاقتصادي', kind_en: 'Event promo · economic forum', kind_ar: 'برومو فعالية · منتدى اقتصادي' },
      { group: 'edit', src: 'assets/films/edit-insurance-event.mp4', poster: 'assets/films/posters/edit-insurance-event.jpg', dur: 60, vert: true, en: 'Cybersecurity day', ar: 'يوم الأمن السيبراني', kind_en: 'Event ad · insurance company', kind_ar: 'إعلان فعالية · شركة تأمين' },
      { group: 'edit', src: 'assets/films/edit-car-review.mp4', poster: 'assets/films/posters/edit-car-review.jpg', dur: 85, vert: true, en: 'The Patrol', ar: 'الباترول', kind_en: 'Car review · showroom', kind_ar: 'مراجعة سيارة · معرض سيارات' },
      { group: 'motion', src: 'assets/films/pos-saas-film.mp4', poster: 'assets/films/posters/pos-saas-film.jpg', dur: 33, en: 'One step ahead', ar: 'يسبقك بخطوة', kind_en: 'Software film · pharmacy POS', kind_ar: 'فيلم تطبيق · نقاط بيع للصيدليات' },
      { group: 'motion', src: 'assets/films/pizza-collage.mp4', poster: 'assets/films/posters/pizza-collage.jpg', dur: 19, en: 'The circle', ar: 'الدايرة', kind_en: 'Paper-collage ad · concept', kind_ar: 'إعلان كولاج ورقي · تصوّري' },
      { group: 'motion', src: 'assets/films/energy-drink-motion.mp4', poster: 'assets/films/posters/energy-drink-motion.jpg', dur: 20, vert: true, pos: '50% 62%', en: 'Hyper motion', ar: 'هايبر موشن', kind_en: 'Product spot · concept', kind_ar: 'إعلان منتج · تصوّري' },
      { group: 'motion', src: 'assets/films/perfume-film.mp4', poster: 'assets/films/posters/perfume-film.jpg', dur: 15, en: 'The bottle', ar: 'القنينة', kind_en: 'Perfume film · concept', kind_ar: 'فيلم عطر · تصوّري' }
    ],

    youtube: {
      intro_en: 'Long videos I edited for creators’ channels. Each card opens the video on YouTube.', intro_ar: 'فيديوهات طويلة منتجتها لقنوات يوتيوب. كل بطاقة تفتح الفيديو على يوتيوب.',
      read_en: 'Views and subscribers as shown on YouTube, 7 December 2026.', read_ar: 'المشاهدات والمشتركون كما تظهر على يوتيوب، 7 ديسمبر 2026.',
      subs_read_en: 'Subscribers as shown on YouTube, 7 December 2026.', subs_read_ar: 'المشتركون كما يظهرون على يوتيوب، 7 ديسمبر 2026.',
      channels: [
        { img: 'assets/youtube/channel-tameem-family.jpg', url: 'https://www.youtube.com/channel/UCWj9aZ1UxZJJ6A4JSi4nJgw', subs: 3620000, en: 'Tameem Family', ar: 'عائلة تميم' },
        { img: 'assets/youtube/channel-dego.jpg', url: 'https://www.youtube.com/channel/UCsRd9koFhCWMptMk7g0N6bA', subs: 1330000, en: 'DEGO', ar: 'ديقو' },
        { img: 'assets/youtube/channel-tala-safwan.jpg', url: 'https://www.youtube.com/channel/UCP0VbALAMwgrXljIn41-ISw', subs: 258000, en: 'Tala Safwan', ar: 'تالا صفوان' },
        { img: 'assets/youtube/channel-fawzanyy.jpg', url: 'https://www.youtube.com/channel/UCejvk8m49CZXJS1oqRa0pTg', subs: 43400, en: 'Fawzanyy', ar: 'فيصل الفوزاني' },
        { img: 'assets/youtube/channel-real-squad.jpg', url: 'https://www.youtube.com/channel/UCvuqBK1F_IVoJjQi7S9QZbw', subs: 38600, en: 'Real Squad', ar: 'ريل سكواد' },
        { img: 'assets/youtube/channel-issamethods.jpg', url: 'https://www.youtube.com/channel/UCpoD2uTLyIgqNL78qoSXdlg', subs: 32000, en: 'issamethods', ar: 'issamethods' },
        { img: 'assets/youtube/channel-badr-skoze.jpg', url: 'https://www.youtube.com/channel/UC399RwD-Hki3wPiVIZ_oWDw', subs: 8000, en: 'Badr Skoze', ar: 'بدر سكوز' },
        { img: 'assets/youtube/channel-b7d.jpg', url: 'https://www.youtube.com/channel/UC2MZwDPlR6sEyvQ79eFFQdg', subs: 5340, en: 'B7D', ar: 'B7D' }
      ],
      videos: [
        { lead: true, id: '9oRIWvDBopI', poster: 'assets/youtube/video-tala-safwan-story.jpg', dur: 2482, views: 1134234, ch_en: 'Tala Safwan', ch_ar: 'تالا صفوان', en: 'A personal story, 41 minutes', ar: 'قصة شخصية، 41 دقيقة' },
        { id: 'N_fbzueRQhk', poster: 'assets/youtube/video-tala-safwan.jpg', dur: 1521, views: 380824, ch_en: 'Tala Safwan', ch_ar: 'تالا صفوان', en: 'Back after a year and a half', ar: 'العودة بعد سنة ونصف' },
        { id: 'siZ-MtaXqPc', poster: 'assets/youtube/video-badr-skoze.jpg', dur: 675, views: 72240, ch_en: 'Badr Skoze', ch_ar: 'بدر سكوز', en: 'Playing as a beginner', ar: 'تظاهرتُ بأنني مبتدئ' },
        { id: 'K6S71fg4S6U', poster: 'assets/youtube/video-tameem-family.jpg', dur: 1019, views: 65797, ch_en: 'Tameem Family', ch_ar: 'عائلة تميم', en: 'Guess the right age', ar: 'خمّن العمر الصحيح' },
        { id: 'J1jgxOZHkBU', poster: 'assets/youtube/video-fawzanyy.jpg', dur: 2346, views: 44464, ch_en: 'Fawzanyy', ch_ar: 'فيصل الفوزاني', en: 'Who is the smartest bodybuilder?', ar: 'تحدٍّ: مَن أذكى لاعب كمال أجسام؟' },
        { id: '7dtriyGNshU', poster: 'assets/youtube/video-dego.jpg', dur: 852, views: 43520, ch_en: 'DEGO', ch_ar: 'ديقو', en: 'Fortnite: a challenge on an iPhone 15', ar: 'فورت نايت: تحدٍّ على آيفون 15' },
        { id: 'g0TO8mhfL4U', poster: 'assets/youtube/video-real-squad.jpg', dur: 1969, views: 10820, ch_en: 'Real Squad', ch_ar: 'ريل سكواد', en: 'The sheikhs’ mafia game', ar: 'مافيا الشيوخ' }
      ]
    }
  };
})();
