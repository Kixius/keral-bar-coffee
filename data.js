/* ============================================================
   KERAL — Bar & Coffee · Menu data
   ------------------------------------------------------------
   Edit prices, names or descriptions here, then refresh the page.
   Each item: { name, nameMk, price, desc, descMk, amount?, img, featured? }
   "name/nameMk" = English / Macedonian (Cyrillic) display name.
   "price" is in Macedonian denar (MKD / "ден").
   Source: live data exported from the Keral QR menu system.
   ============================================================ */
window.KERAL_MENU = {
  "brand": {
    "name": "KERAL",
    "nameCyr": "КЕРАЛ",
    "tagline": "Bar & Coffee",
    "city": "Ohrid, North Macedonia",
    "address": "Dimitar Vlahov br. 35, Ohrid",
    "phone": "+389 __ ___ ___",
    "email": "keral@email.com",
    "hours": [
      {
        "d": "Monday – Thursday",
        "h": "08:00 – 23:00"
      },
      {
        "d": "Friday – Saturday",
        "h": "08:00 – 01:00"
      },
      {
        "d": "Sunday",
        "h": "09:00 – 23:00"
      }
    ],
    "social": {
      "facebook": "https://www.facebook.com/p/Keral-Bar-Coffee-61585890114032/",
      "instagram": "https://www.instagram.com/keralbarandcoffee/",
      "maps": "https://maps.app.goo.gl/EdYs4nY3TZVb7Wte9"
    }
  },
  "currency": "ден",
  "sections": [
    {
      "id": "promos",
      "title": "Promotivne ponude",
      "titleMk": "Промотивни понуди",
      "titleEn": "Promotions",
      "blurb": "Special coffee & drink pairings.",
      "blurbMk": "Посебни комбинации на кафе и пијалоци.",
      "group": "coffee",
      "emoji": "✨",
      "items": [
        {
          "name": "Espresso Vergnano + Coca-Cola",
          "nameMk": "Espresso Vergnano + Coca-Cola",
          "price": 150,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Combo ponude/4258e98484481180ac844933d29bb1d41772178905.webp"
        },
        {
          "name": "Macchiato Vergnano + Coca-Cola",
          "nameMk": "Macchiato Vergnano + Coca-Cola",
          "price": 150,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Combo ponude/21d599d740f99bc83895ae2dd69ddaf41772179155.webp"
        },
        {
          "name": "Espresso Vergnano + Coca-Cola Zero",
          "nameMk": "Espresso Vergnano + Coca-Cola Zero",
          "price": 150,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Combo ponude/Makedonija/342e3367ce91d274ae980f2c30a08f091772522573.webp"
        },
        {
          "name": "Macchiato Vergnano + Coca-Cola Zero",
          "nameMk": "Macchiato Vergnano + Coca-Cola Zero",
          "price": 150,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Combo ponude/Makedonija/587e2c33e1cf406b2dc26ac57a562c781772538336.webp"
        },
        {
          "name": "Espresso Vergnano + Rosa  prirodna / gazirana",
          "nameMk": "Espresso Vergnano + Rosa природна / газирана",
          "price": 130,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Combo ponude/17544f50981f517ed955b234735dbc0a1772180883.webp"
        },
        {
          "name": "Macchiato Vergnano + Rosa negazirana / gazirana",
          "nameMk": "Macchiato Vergnano + Rosa негазирана / газирана",
          "price": 130,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Combo ponude/b07c963fac5ec4662eed4c9cf576b0a61772180787.webp"
        },
        {
          "name": "FIKA Swedish cafe & kanelbullar",
          "nameMk": "FIKA — шведско кафе и кифличка со цимет",
          "price": 100,
          "desc": "Espresso / Mali macchiato i rolica s cimetom",
          "descMk": "Еспресо / мало макијато и кифличка со цимет.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Combo ponude/Makedonija/e2f445893fa255b73ce3bbb1450c36bf1772539515.webp",
          "featured": true
        }
      ]
    },
    {
      "id": "coffee",
      "title": "Topli napitci",
      "titleMk": "Топли напитоци",
      "titleEn": "Coffee & Hot Drinks",
      "blurb": "Espresso, macchiato, cappuccino & more.",
      "blurbMk": "Еспресо, макијато, капучино и уште повеќе.",
      "group": "coffee",
      "emoji": "☕",
      "items": [
        {
          "name": "Espresso",
          "nameMk": "Espresso",
          "price": 60,
          "desc": "Talijanska espresso kava s bogatim okusom i finom kremom.",
          "descMk": "Италијанско еспресо кафе со богат вкус и фина крема.",
          "img": "https://cdn.master-fb.com/public/products/d09c6c38d9a9aa141aeed8634f3faf9d1688654057.webp"
        },
        {
          "name": "Macchiato",
          "nameMk": "Macchiato",
          "price": 70,
          "desc": "Kratka, snažna espresso kava s malom količinom pjenušavog mlijeka, koja naglašava bogat i intenzivan okus kave.",
          "descMk": "Кратко, силно еспресо кафе со мала количина пенливо млеко, што го нагласува богатиот и интензивен вкус на кафето.",
          "img": "https://cdn.master-fb.com/public/products/31bbe3c7bfc332614af01d444a8f7d161688654539.webp"
        },
        {
          "name": "Cappuccino",
          "nameMk": "Cappuccino",
          "price": 70,
          "desc": "Klasična talijanska kava s jednakim omjerom espressa, vrućeg mlijeka i pjenastog mlijeka, kremasta i bogata okusa.",
          "descMk": "Класично италијанско кафе со еднаков однос на еспресо, топло млеко и млечна пена, кремасто и со богат вкус.",
          "img": "https://cdn.master-fb.com/public/products/31bbe3c7bfc332614af01d444a8f7d161688654532.webp"
        },
        {
          "name": "Americano",
          "nameMk": "Americano",
          "price": 70,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Topli napitci/Vergnano/6b9d786ed8ab15964a29389d61d4b6391719905723.webp"
        },
        {
          "name": "Nescafé",
          "nameMk": "Nescafé",
          "price": 70,
          "desc": "Alergeni: mlijeko (laktoza) Nescafé je instant kava blagog i uravnoteženog okusa koja se brzo priprema i pruža praktičan i aromatičan užitak u bilo koje doba dana.",
          "descMk": "Алергени: млеко (лактоза). Nescafé е инстант кафе со благ и избалансиран вкус што брзо се подготвува и нуди практично и ароматично задоволство во секое време од денот.",
          "img": "https://cdn.master-fb.com/public/products/dddcde725bf09aea41704d208f8a88561651231893.webp"
        },
        {
          "name": "Nescafé Ice",
          "nameMk": "Nescafé Ice",
          "price": 70,
          "desc": "Kava poznatog brenda Nestle.",
          "descMk": "Кафе од познатиот бренд Nestlé.",
          "img": "https://cdn.master-fb.com/public/products/87ee5e4b3341074a4ed9c782b378059a1642683152.webp"
        },
        {
          "name": "Filter kava",
          "nameMk": "Филтер кафе",
          "price": 70,
          "desc": "Filter kava je blaga i bistra kava pripremljena prelijevanjem mljevene kave vrućom vodom, s čistim i uravnoteženim okusom.",
          "descMk": "Филтер кафето е благо и бистро кафе подготвено со преливање на мелено кафе со топла вода, со чист и избалансиран вкус.",
          "img": "https://cdn.master-fb.com/public/products/acf6f3e9d54d1e7997606d5a655fe81a1648717434.webp"
        },
        {
          "name": "Irska kava",
          "nameMk": "Ирско кафе",
          "price": 190,
          "desc": "Irska kava je alkoholno piće s kofeinom koje se sastoji od irskog viskija, vruće kave i šećera, promiješano i preliveno vrhnjem. (L)",
          "descMk": "Ирското кафе е алкохолен пијалок со кофеин што се состои од ирско виски, топло кафе и шеќер, измешано и прелиено со павлака. (Л)",
          "img": "https://cdn.master-fb.com/public/products/7f7fe5d98cf2fddfa5fdca9a741253ba1713863033.webp",
          "featured": true
        },
        {
          "name": "Topla čokolada",
          "nameMk": "Топла чоколада",
          "price": 70,
          "desc": "Alergeni: mlijeko (laktoza). Vruća čokolada je zagrijani napitak koji se sastoji od čokolade, rastopljene čokolade ili kakao praha, zagrijanog mlijeka ili vode i obično zaslađivača.",
          "descMk": "Алергени: млеко (лактоза). Топлата чоколада е загреан пијалок што се состои од чоколада, растопена чоколада или какао прах, загреано млеко или вода и обично засладувач.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Topli napitci/f5a35906303ba8f6ec188d2434b1a0ff1756811814.webp"
        },
        {
          "name": "Čaj",
          "nameMk": "Чај",
          "price": 70,
          "desc": "Raznovrsni čajevi za svačiji užitak.",
          "descMk": "Разновидни чаеви за задоволство на секого.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Topli napitci/f4cd0729d43721ff76ea0a00fe92ff611729862330.webp"
        }
      ]
    },
    {
      "id": "soft",
      "title": "Bezalkoholna pića",
      "titleMk": "Безалкохолни пијалоци",
      "titleEn": "Soft Drinks",
      "blurb": "Coca‑Cola, juices, ice teas & refreshments.",
      "blurbMk": "Coca‑Cola, сокови, ледени чаеви и освежувања.",
      "group": "coffee",
      "emoji": "🥤",
      "items": [
        {
          "name": "Coca-Cola",
          "nameMk": "Coca-Cola",
          "price": 100,
          "desc": "Coca-Cola je najpopularnije i najprodavanije bezalkoholno piće u povijesti, kao i jedan od najprepoznatljivijih brendova na svijetu. Ovo gazirano piće patentirano je 1887. godine, a u 130 godina povijesti okus Coca-Cole ostao je isti!",
          "descMk": "Coca-Cola е најпопуларниот и најпродаваниот безалкохолен пијалок во историјата, како и еден од најпрепознатливите брендови во светот. Овој газиран пијалок е патентиран во 1887 година, а во 130 години историја вкусот на Coca-Cola останал истиот!",
          "img": "https://cdn.master-fb.com/public/products/b14784116c0090561fbaa8293614ff3b1683276310.webp",
          "amount": "0.25 l"
        },
        {
          "name": "Coca-Cola Zero Sugar",
          "nameMk": "Coca-Cola Zero Sugar",
          "price": 100,
          "desc": "Pravi okus Coca-Cole s nula kalorija. To je moguće! Revolucionarno piće koje je zadržalo okus originalne Coca-Cole bez šećera i kalorija.",
          "descMk": "Вистинскиот вкус на Coca-Cola со нула калории. Тоа е возможно! Револуционерен пијалок што го задржа вкусот на оригиналната Coca-Cola без шеќер и калории.",
          "img": "https://cdn.master-fb.com/public/products/8b135c95a7b3945edd8031960fc52acf1676300106.webp",
          "amount": "0.25 l"
        },
        {
          "name": "Fanta Orange",
          "nameMk": "Fanta портокал",
          "price": 100,
          "desc": "Fanta je globalni brend gaziranih voćnih pića tvrtke The Coca-Cola Company, poznat po osvježavajućem voćnom okusu i velikom izboru aroma, koji kroz energičan imidž potiče zabavu, prijateljstvo i kreativnost među mladima.",
          "descMk": "Fanta е глобален бренд на газирани овошни пијалоци од The Coca-Cola Company, познат по освежителниот овошен вкус и големиот избор на ароми, кој преку енергична слика поттикнува забава, пријателство и креативност кај младите.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Bezalkoholna pića/689502acd7df052dc97e626f3afa3caf1718787159.webp",
          "amount": "0.25 l"
        },
        {
          "name": "Sprite",
          "nameMk": "Sprite",
          "price": 100,
          "desc": "Sprite je jedan od najpopularnijih bezalkoholnih napitaka s okusom limuna i limete širom svijeta! Iskustvo ispijanja Spritea odlikuje žar osvježenja koji gasi žeđ na jedinstveni način!",
          "descMk": "Sprite е еден од најпопуларните безалкохолни пијалоци со вкус на лимон и лимета во целиот свет! Искуството на пиење Sprite се одликува со жар на освежување што ја гаси жедта на единствен начин!",
          "img": "https://cdn.master-fb.com/public/products/f642dd438c9dade6b5671dde3699117b1708432782.webp",
          "amount": "0.25 l"
        },
        {
          "name": "Schweppes Tonic Water",
          "nameMk": "Schweppes тоник",
          "price": 100,
          "desc": "Osvježavajuće bezalkoholno gazirano piće s okusom kinina. Sa šećerom i zaslađivačem. Originalan, vrhunski okus koji od 1783. godine njeguje karakter!",
          "descMk": "Освежителен безалкохолен газиран пијалок со вкус на кинин. Со шеќер и засладувач. Оригинален, врвен вкус што од 1783 година го негува карактерот!",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Bezalkoholna pića/4b7dc9447a2aeca10ceaf507d3c1251a1717160559.webp",
          "amount": "0.25 l"
        },
        {
          "name": "Schweppes Bitter Lemon",
          "nameMk": "Schweppes горчлив лимон",
          "price": 100,
          "desc": "Osvježavajuće bezalkoholno gazirano piće s okusom limuna. Sa šećerom i zaslađivačima. Jedno od najpoznatijih pića koje se kombinira s ginom.",
          "descMk": "Освежителен безалкохолен газиран пијалок со вкус на лимон. Со шеќер и засладувачи. Еден од најпознатите пијалоци што се комбинира со џин.",
          "img": "https://cdn.master-fb.com/public/products/511069793d361bab3c8f844c1d52fe4b1712661890.webp",
          "amount": "0.25 l"
        },
        {
          "name": "Schweppes Tangerine",
          "nameMk": "Schweppes мандарина",
          "price": 100,
          "desc": "Osvježavajuće gazirano piće, s okusom mandarine.",
          "descMk": "Освежителен газиран пијалок, со вкус на мандарина.",
          "img": "https://cdn.master-fb.com/public/products/f7cc0a54335272adb7cf5ebd7759dfa51712662061.webp",
          "amount": "0.25 l"
        },
        {
          "name": "Next Naranča",
          "nameMk": "Next портокал",
          "price": 110,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/public/products/6e97d2ed889a3bee5c8c6ca67610a2bb1708431534.webp",
          "amount": "0.20 l"
        },
        {
          "name": "Next Jabuka",
          "nameMk": "Next јаболко",
          "price": 110,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/public/products/cec04111f4531ad430153a845f8d2f3e1708431549.webp",
          "amount": "0.20 l"
        },
        {
          "name": "Next Breskva",
          "nameMk": "Next праска",
          "price": 110,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/public/products/3385f8b638f3d89c6b29e1c7c5091fd81708431525.webp",
          "amount": "0.20 l"
        },
        {
          "name": "Next Šumsko voće",
          "nameMk": "Next шумско овошје",
          "price": 110,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/public/products/fa40a2dd7ff967738ab840efcbb819641708431491.webp",
          "amount": "0.20 l"
        },
        {
          "name": "Fuzetea breskva i hibiskus",
          "nameMk": "Fuzetea праска и хибискус",
          "price": 130,
          "desc": "Fuzetea donosi jedinstvenu mješavinu čaja, voćnih i biljnih ekstrakata, s izvrsnim okusom. Ekstrakt čaja dolazi iz 100% održivih izvora čaja.",
          "descMk": "Fuzetea носи единствена мешавина од чај, овошни и билни екстракти, со одличен вкус. Екстрактот на чај доаѓа од 100% одржливи извори на чај.",
          "img": "https://cdn.master-fb.com/public/products/7afac72cc16f908db845d03e5675aedf1642418974.webp",
          "amount": "0.25 l"
        },
        {
          "name": "Cedevita",
          "nameMk": "Cedevita",
          "price": 70,
          "desc": "Vitaminski instant napitak za svaku priliku, pogodan za sve uzraste, za bilo koje doba dana.",
          "descMk": "Витамински инстант пијалок за секоја прилика, погоден за сите возрасти, за секое време од денот.",
          "img": "https://cdn.master-fb.com/public/products/ce28085c69ccf330e39e35ed29157a521713427299.webp"
        }
      ]
    },
    {
      "id": "water",
      "title": "Voda",
      "titleMk": "Вода",
      "titleEn": "Water",
      "blurb": "Still & sparkling.",
      "blurbMk": "Негазирана и газирана.",
      "group": "coffee",
      "emoji": "💧",
      "items": [
        {
          "name": "Rosa - prirodna voda",
          "nameMk": "Rosa – природна вода",
          "price": 80,
          "desc": "Rosa je prirodna, negazirana voda s niskim udjelom natrija i minerala, pogodna za svakodnevnu konzumaciju, za sve članove obitelji.",
          "descMk": "Rosa е природна, негазирана вода со низок удел на натриум и минерали, погодна за секојдневна консумација, за сите членови на семејството.",
          "img": "https://cdn.master-fb.com/public/products/ab7062a04b46bf4b7cca77e5a8088d291708003902.webp",
          "amount": "0.25 l"
        },
        {
          "name": "Rosa - gazirana voda",
          "nameMk": "Rosa – газирана вода",
          "price": 80,
          "desc": "Rosa Homolje ima izvrstan mineralni sastav i kvalitetu te visok sadržaj kalcija. Jedna litra vode Rosa Homolje zadovoljava do 30% dnevnih potreba za kalcijem.",
          "descMk": "Rosa Homolje има одличен минерален состав и квалитет, како и висока содржина на калциум. Еден литар вода Rosa Homolje задоволува до 30% од дневните потреби за калциум.",
          "img": "https://cdn.master-fb.com/public/products/2ddcba42188081c30572793022a80a051708004488.webp",
          "amount": "0.25 l"
        },
        {
          "name": "Rosa - prirodna voda",
          "nameMk": "Rosa – природна вода",
          "price": 120,
          "desc": "Rosa je prirodna, negazirana voda s niskim udjelom natrija i minerala, pogodna za svakodnevnu konzumaciju, za sve članove obitelji.",
          "descMk": "Rosa е природна, негазирана вода со низок удел на натриум и минерали, погодна за секојдневна консумација, за сите членови на семејството.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Bezalkoholna pića/SRB Ambalaže/d01292350fcb4147c3facec04241a9bd1769590374.webp",
          "amount": "0.75 l"
        },
        {
          "name": "Rosa - gazirana voda",
          "nameMk": "Rosa – газирана вода",
          "price": 120,
          "desc": "Rosa Homolje je odličnog mineralnog sastava i kvaliteta, i sa visokim sadržajem kalcijuma. Jedan litar Rosa Homolje vode zadovoljava do 30% dnevnih potreba za kalcijumom.",
          "descMk": "Rosa Homolje е од одличен минерален состав и квалитет, со висока содржина на калциум. Еден литар вода Rosa Homolje задоволува до 30% од дневните потреби за калциум.",
          "img": "https://cdn.master-fb.com/public/products/d2a65335f8b0e24d87c9b31edd7d60d61708005042.webp",
          "amount": "0.75 l"
        }
      ]
    },
    {
      "id": "beer",
      "title": "Pivo",
      "titleMk": "Пиво",
      "titleEn": "Beer",
      "blurb": "Local & international draught and bottled beers.",
      "blurbMk": "Домашни и меѓународни пива.",
      "group": "coffee",
      "emoji": "🍺",
      "items": [
        {
          "name": "Skopsko",
          "nameMk": "Skopsko",
          "price": 150,
          "desc": "Kombinacija kvalitetnih sastojaka, puno ljubavi i gotovo 90 godina tradicije... Ovo je SKOPSKO! Jedan je od najjačih makedonskih brendova i definitivno najjači pivski brend u zemlji. SKOPSKO je sinonim za kvalitetu, dosljednost, tradiciju, povjerenje i jedinstvenost.",
          "descMk": "Комбинација на квалитетни состојки, многу љубов и речиси 90 години традиција... Ова е SKOPSKO! Еден е од најсилните македонски брендови и дефинитивно најсилниот пивски бренд во земјата. SKOPSKO е синоним за квалитет, доследност, традиција, доверба и единственост.",
          "img": "https://cdn.master-fb.com/public/products/f21946ad8b459040aeb182db7fcd89f41708005078.webp",
          "amount": "0.33 l"
        },
        {
          "name": "Skopsko Smooth",
          "nameMk": "Skopsko Smooth",
          "price": 150,
          "desc": "SKOPSKO Smooth je lager pivo glatkog, profinjenog i osvježavajućeg okusa, s 4,5% alkohola i rokom trajanja od 90 dana. Upravo to čini SKOPSKO Smooth najsvježijim pivom na tržištu.",
          "descMk": "SKOPSKO Smooth е лагер пиво со гладок, рафиниран и освежителен вкус, со 4,5% алкохол и рок на траење од 90 дена. Токму тоа го прави SKOPSKO Smooth најсвежото пиво на пазарот.",
          "img": "https://cdn.master-fb.com/public/products/f5fd561dd2b1859f923a797860447a491708005490.webp",
          "amount": "0.33 l"
        },
        {
          "name": "Skopsko Weiss",
          "nameMk": "Skopsko Weiss",
          "price": 150,
          "desc": "Osvježavajuće pšenično pivo s notama banane i klinčića. Glatko, lagano kvasno tijelo s hrskavim završetkom.",
          "descMk": "Освежително пченично пиво со ноти на банана и каранфил. Гладко, лесно квасно тело со хрскав завршеток.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Pivo/5f4daf44c7a6018c518495d4c4879e7a1758873624.webp",
          "amount": "0.50 l"
        },
        {
          "name": "Amstel Premium Pilsener",
          "nameMk": "Amstel Premium Pilsener",
          "price": 170,
          "desc": "Karakterizira ga svjež, uravnotežen i jasan okus, bez voćnih nota i izraženom aromom hmelja.",
          "descMk": "Го одликува свеж, избалансиран и јасен вкус, без овошни ноти и со изразена арома на хмељ.",
          "img": "https://cdn.master-fb.com/public/products/839905f30f396a529a7d829abb33ad511708004722.webp",
          "amount": "0.33 l"
        },
        {
          "name": "Heineken",
          "nameMk": "Heineken",
          "price": 170,
          "desc": "Alergeni: pšenično brašno (gluten). Lagano i osvježavajuće lager pivo blago gorkog okusa s prepoznatljivom aromom hmelja i uravnoteženim završetkom.",
          "descMk": "Алергени: пченично брашно (глутен). Лесно и освежително лагер пиво со благо горчлив вкус и препознатлива арома на хмељ и избалансиран завршеток.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Pivo/Nove ambalaže Heineken, Laško i Union/2ca51881bb009a32fc6f728ed67f8d301732642941.webp",
          "amount": "0.25 l"
        },
        {
          "name": "Moretti",
          "nameMk": "Moretti",
          "price": 170,
          "desc": "Autentični talijanski lager kuhan sa strašću i najkvalitetnijim sastojcima, koristeći isti recept od 1859. Posebna mješavina kvalitetnog hmelja stvara dobro uravnotežen lager s daškom hmelja i voćnim notama, završen umjerenom gorčinom i čistim okusom. Pivo Moretti savršeno se slaže s hranom, poput ukusnog jela od tjestenine.",
          "descMk": "Автентично италијанско лагер варено со страст и најквалитетните состојки, користејќи го истиот рецепт од 1859. Посебната мешавина на квалитетен хмељ создава добро избалансиран лагер со дашок на хмељ и овошни ноти, завршен со умерена горчина и чист вкус. Пивото Moretti одлично се слага со храна, како вкусно јадење со тестенини.",
          "img": "https://cdn.master-fb.com/public/products/e140a9eb33050629d94db3aa5de7f2321636210305.webp",
          "amount": "0.40 l"
        },
        {
          "name": "Sol pivo",
          "nameMk": "Sol пиво",
          "price": 170,
          "desc": "Sol pivo ima aromu citrusnog limuna i ječmenog slada. Jedno od brojnih meksičkih piva koje se poslužuje sa limunom. Odličan za osvježiti ljetno popodne",
          "descMk": "Sol пивото има арома на цитрусен лимон и јачменов слад. Едно од бројните мексикански пива што се служи со лимон. Одлично за освежување на летното попладне.",
          "img": "https://cdn.master-fb.com/public/products/98bb756e456aef79949e61b90b5bc64e1673260488.webp"
        },
        {
          "name": "Paulaner Salvator",
          "nameMk": "Paulaner Salvator",
          "price": 250,
          "desc": "Salvator se uvijek priprema prema originalnoj recepturi koja se tijekom godina kontinuirano usavršavala. Glava je boje karamele, a pivo kesten smeđe, u kombinaciji sa zavodljivim okusom čokolade, daje ugodan intenzitet na nepcu.",
          "descMk": "Salvator секогаш се подготвува според оригиналниот рецепт кој низ годините континуирано се усовршуваше. Пената е со боја на карамел, а пивото костенливо-кафеаво, во комбинација со заводлив вкус на чоколада, дава пријатен интензитет на непцето.",
          "img": "https://cdn.master-fb.com/public/products/eee40545905a812a35a474ef9e22d25a1643030528.webp"
        }
      ]
    },
    {
      "id": "snacks",
      "title": "Grickalice",
      "titleMk": "Грицкалице",
      "titleEn": "Snacks",
      "blurb": "Nuts and little bites to share.",
      "blurbMk": "Оревки и мали грицки за делба.",
      "group": "coffee",
      "emoji": "🥜",
      "items": [
        {
          "name": "Bademi",
          "nameMk": "Бадеми",
          "price": 150,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Hrana/Logo po drzavama/Makedonija/a18d9708a802a5ac314cd83db6a43d221771499809.webp",
          "amount": "100 g"
        },
        {
          "name": "F’stak",
          "nameMk": "Ф'стак",
          "price": 150,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Hrana/Logo po drzavama/Makedonija/a18d9708a802a5ac314cd83db6a43d221771499809.webp"
        },
        {
          "name": "Kikiriki",
          "nameMk": "Кикирики",
          "price": 90,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Hrana/Logo po drzavama/Makedonija/a18d9708a802a5ac314cd83db6a43d221771499809.webp"
        },
        {
          "name": "Lješnjak",
          "nameMk": "Лешник",
          "price": 150,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Hrana/Logo po drzavama/Makedonija/a18d9708a802a5ac314cd83db6a43d221771499809.webp"
        },
        {
          "name": "Happy mix",
          "nameMk": "Happy mix",
          "price": 150,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Hrana/Logo po drzavama/Makedonija/a18d9708a802a5ac314cd83db6a43d221771499809.webp"
        },
        {
          "name": "Sladoled",
          "nameMk": "Сладолед",
          "price": 180,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Hrana/Logo po drzavama/Makedonija/a18d9708a802a5ac314cd83db6a43d221771499809.webp",
          "amount": "0.09 l"
        }
      ]
    },
    {
      "id": "vodka",
      "title": "Vodka",
      "titleMk": "Вотка",
      "titleEn": "Vodka",
      "blurb": "Premium & house pours.",
      "blurbMk": "Премиум и домашни турања.",
      "group": "bar",
      "emoji": "🍸",
      "items": [
        {
          "name": "Finlandia vodka",
          "nameMk": "Finlandia vodka",
          "price": 160,
          "desc": "Napravljeno od zlatnog finskog ječma, hranjenog zalazećim ponoćnim suncem. Od ledenjačkih izvorskih voda koje daju bistrinu i glatkoću okusa.",
          "descMk": "Направено од златен фински јачмен, хранет од заоѓачкото полноќно сонце. Од ледничките изворски води што даваат бистрина и гладкост на вкусот.",
          "img": "https://cdn.master-fb.com/public/products/112f7f3d73ba21090f12b81d8de529991620682828.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Grey Goose",
          "nameMk": "Grey Goose",
          "price": 400,
          "desc": "Premium francuska vodka. Poznata je po svojoj izuzetno svilenkastoj teksturi, blagim notama badema i čistom, profinjenom okusu.",
          "descMk": "Премиум француска вотка. Позната е по својата исклучително свилена текстура, благите ноти на бадеми и чистиот, рафиниран вкус.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Vodka/f370b0e3e829f5e51e245b7fa0a7bbfa1738918970.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Smirnoff Red Vodka",
          "nameMk": "Smirnoff Red Vodka",
          "price": 160,
          "desc": "Trostruko destilirana i filtrirana deset puta radi čistoće. Ovo je najprodavanija votka na svijetu.",
          "descMk": "Тројно дестилирана и филтрирана десет пати поради чистота. Ова е најпродаваната вотка во светот.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Vodka/4d725863002b1799a3e715a735f3283f1721385772.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Absolut",
          "nameMk": "Absolut",
          "price": 160,
          "desc": "Čist, gladak i neutralan okus s blagom žitnom notom, što je čini vrlo mekom na nepcu.",
          "descMk": "Чист, гладок и неутрален вкус со блага житна нота, што ја прави многу мека на непцето.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Vodka/116c84f83a027f0b5dacc8e1e2b348c51723126612.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Vodka",
          "nameMk": "Вотка",
          "price": 100,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/public/products/5581ad4c891c5584f81a79ac806e79c11651065222.webp",
          "amount": "0.05 l"
        }
      ]
    },
    {
      "id": "gin",
      "title": "Gin",
      "titleMk": "Џин",
      "titleEn": "Gin",
      "blurb": "London dry & craft gins.",
      "blurbMk": "Лондон драј и занаетчиски џинови.",
      "group": "bar",
      "emoji": "🌿",
      "items": [
        {
          "name": "Bombay Sapphire",
          "nameMk": "Bombay Sapphire",
          "price": 200,
          "desc": "Svaka kap sadrži 10 ručno ubranih biljnih vrsta s egzotičnih lokacija diljem svijeta. Gin ima čiste i svijetle okuse koji su savršeni za stvaranje iznimnih miješanih pića.",
          "descMk": "Секоја капка содржи 10 рачно набрани билни видови од егзотични локации ширум светот. Џинот има чисти и светли вкусови што се совршени за создавање извонредни мешани пијалоци.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Srbija packshotovi/cb422d42975a7110d6c23ad599d1a2fc1770887754.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Smidgin",
          "nameMk": "Smidgin",
          "price": 300,
          "desc": "Osmišljen od strane dvojice gin entuzijasta koji traže savršeni gin, Smidgin je London Dry Gin za jednu dozu, destiliran u tradicionalnoj bakrenoj posudi koja se još uvijek nalazi u našoj MCM craft destileriji u srcu Skoplja. Smidginov recept temelji se na svježim uzgojenim bobicama kleke i planinskom čaju.",
          "descMk": "Смислено од двајца џин ентузијасти што го бараа совршениот џин, Smidgin е London Dry Gin за една доза, дестилиран во традиционален бакарен сад што сè уште се наоѓа во нашата MCM занаетчиска дестилерија во срцето на Скопје. Рецептот на Smidgin се заснова на свежи одгледани бобинки клек и планински чај.",
          "img": "https://cdn.master-fb.com/public/products/831e43280669619632c55a14d24c0e721709628614.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Bulldog London Dry Gin",
          "nameMk": "Bulldog London Dry Gin",
          "price": 300,
          "desc": "Moderan i vrhunski gin iznimne glatkoće, karakterističan po savršenom balansu citrusnih nota i klasične borovice s blagim cvjetnim dodirima maka i lotosa.",
          "descMk": "Модерен и врвен џин со исклучителна гладкост, карактеристичен по совршена рамнотежа на агрумни ноти и класичен клек, со благи цветни допири од афион и лотос.",
          "img": "https://cdn.master-fb.com/public/products/2f8ab9a808b8ae450ff69566f71052b41615993185.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Tenjaku gin",
          "nameMk": "Tenjaku gin",
          "price": 160,
          "desc": "Svjež, uravnotežen okus s notama citrusa, začinskog bilja i blagih začina, a završetak je gladak i profinjen.",
          "descMk": "Свеж, избалансиран вкус со ноти на агруми, билки и благи зачини, а завршетокот е гладок и рафиниран.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Gin/8d695603fc2f48a91ab1d4b93031ce281717663298.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Gin",
          "nameMk": "Џин",
          "price": 100,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/public/products/f10d20708bd2b8d9f9d579eb3ea1489d1652178655.webp",
          "amount": "0.05 l"
        }
      ]
    },
    {
      "id": "whiskey",
      "title": "Whiskey",
      "titleMk": "Виски",
      "titleEn": "Whisky",
      "blurb": "Single malts & blends from around the world.",
      "blurbMk": "Single malt и блендови од целиот свет.",
      "group": "bar",
      "emoji": "🥃",
      "items": [
        {
          "name": "Naked Malt",
          "nameMk": "Naked Malt",
          "price": 280,
          "desc": "Jedinstvena mješavina najfinijih škotskih single malt viskija, uključujući single malt viskije iz visoko cijenjenih destilerija u Edringtonu. Ova mješavina odlikuje se završnom fazom odležavanja, gdje provodi najmanje 6 mjeseci u bačvama začinjenim Oloroso sherryjem.",
          "descMk": "Единствена мешавина од најфините шкотски single malt вискија, вклучувајќи single malt вискија од високо ценетите дестилерии во Edrington. Оваа мешавина се одликува со завршна фаза на одлежување, каде што поминува најмалку 6 месеци во буриња зачинети со Oloroso sherry.",
          "img": "https://cdn.master-fb.com/public/products/1c85bb10bc2ef24fca007ccb1de6a58e1706190699.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Highland Park 10YO",
          "nameMk": "Highland Park 10YO",
          "price": 400,
          "desc": "Đumbir i voštana kora naranče. Zemljani treset s još jednom notom slatkoće sherryja ispod njega.",
          "descMk": "Ѓумбир и восочна кора од портокал. Земјест тресет со уште една нота на слаткост од sherry под него.",
          "img": "https://cdn.master-fb.com/public/products/273d823b127909b33b0d370c1db1b42c1631658914.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Highland Park 12YO",
          "nameMk": "Highland Park 12YO",
          "price": 450,
          "desc": "Svježeg, pikantnog viskija prirodne zlatno-jantarne boje direktno iz bačve. Začinjen, ali blag, sa suptilnim dimom u završnici, odličan je uvod u jedinstvenu toplinu orkneyskog vrijeska - i druželjubiv duh našeg otočnog doma.",
          "descMk": "Свеж, зачинет виски со природна златно-килибарна боја директно од бурињето. Зачинет, но благ, со суптилен чад во завршетокот — одличен вовед во единствената топлина на оркнискиот врес и пријателскиот дух на нашиот островски дом.",
          "img": "https://cdn.master-fb.com/public/products/58b4577d4a790058ffd6871d65de412d1621426241.webp",
          "amount": "0.05 l"
        },
        {
          "name": "The Macallan 12YO Triple Cask",
          "nameMk": "The Macallan 12YO Triple Cask",
          "price": 850,
          "desc": "Ima bogat i složen profil ukusa, gde se note sušenog voća, vanile i karamele elegantno stapaju sa laganim začinskim tonovima i blagim drvenim nijansama, dok završetak ostavlja topao, dugotrajan i zaokružen osećaj na nepcu.",
          "descMk": "Има богат и сложен профил на вкус, каде што ноти на суво овошје, ванила и карамела елегантно се спојуваат со лесни зачинети тонови и благи дрвени нијанси, додека завршетокот остава топло, долготрајно и заокружено чувство на непцето.",
          "img": "https://cdn.master-fb.com/public/products/e7419890faa9dd0b89613d6ef2c6c6c41688392450.webp",
          "amount": "0.05 l"
        },
        {
          "name": "The Macallan 15YO Double Cask",
          "nameMk": "The Macallan 15YO Double Cask",
          "price": 3500,
          "desc": "Nudi slatki, kremasti profil suhog voća, karamele i pečene jabuke, nakon čega slijede grožđice, cimet i muškatni oraščić na nepcu. Ima gladak, srednji završetak s dugotrajnim notama hrasta i začina.",
          "descMk": "Нуди слатка, кремаста профил на суво овошје, карамела и печено јаболко, по што следат султанки, цимет и мускатен орев на непцето. Има гладок, среден завршеток со долготрајни ноти на даб и зачини.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Srbija packshotovi/d5661240c54ff0cb0dc6aa8ffa8f630d1770896637.webp",
          "amount": "0.05 l",
          "featured": true
        },
        {
          "name": "The Macallan 12YO Double Cask",
          "nameMk": "The Macallan 12YO Double Cask",
          "price": 850,
          "desc": "Začinjene i suhe note sherryja. Grožđice i sumporne note. Kapljice vode ističu slatkoću sherryja i spaljeni šećer. Prilično snažan i suh okus sherryja s notama spaljenog šećera i orašastih plodova.",
          "descMk": "Зачинети и суви ноти на sherry. Султанки и сумпорни ноти. Капки вода ја нагласуваат слаткоста на sherry и изгорениот шеќер. Прилично силен и сув вкус на sherry со ноти на изгорен шеќер и оревкасти плодови.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Whiskey/dc53a1943e4ded05d2a17b6664ab749d1769674098.webp",
          "amount": "0.05 l"
        },
        {
          "name": "The Macallan 18YO Double Cask",
          "nameMk": "The Macallan 18YO Double Cask",
          "price": 4100,
          "desc": "Elegantni viski koji donosi bogate arome sušenog voća, karamele, vanilije i blagih začina, uz vrlo gladak, uravnotežen i dug završetak.",
          "descMk": "Елегантно виски што носи богати ароми на суво овошје, карамела, ванила и благи зачини, со многу гладок, избалансиран и долг завршеток.",
          "img": "https://cdn.master-fb.com/public/products/368909dc03b8b84f4c448d60249d65231637944766.webp",
          "amount": "0.05 l",
          "featured": true
        },
        {
          "name": "Highland Park 15 YO Viking Heart",
          "nameMk": "Highland Park 15 YO Viking Heart",
          "price": 780,
          "desc": "Nos je svjež, čist i vrlo aromatičan. Cvjetne note obiluju osjetilima. Nepce je prilično puno, ugodne dubine. Note tosta sa žitnicom i zelenog čaja s jasminom. Završetak je prilično dug s paprenim začinima i drvenim strugotinama.",
          "descMk": "Носот е свеж, чист и многу ароматичен. Цветните ноти изобилуваат во сетилата. Непцето е прилично полно, со пријатна длабочина. Ноти на тост со жито и зелен чај со жасмин. Завршетокот е прилично долг со пиперкасти зачини и дрвени струготини.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Whiskey/e37d734f45172741a3b24b772dbe2d441750675681.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Highland Park 18YO",
          "nameMk": "Highland Park 18YO",
          "price": 1800,
          "desc": "Duboko i intenzivno voćno, ali bez napora glatko, s prirodno sjajnom jantarnom bojom direktno iz bačve.",
          "descMk": "Длабоко и интензивно овошно, но без напор гладно, со природно сјајна килибарна боја директно од бурињето.",
          "img": "https://cdn.master-fb.com/public/products/40f85f6133394becc04341d2310048231624536597.webp",
          "amount": "0.05 l",
          "featured": true
        },
        {
          "name": "Jameson",
          "nameMk": "Jameson",
          "price": 160,
          "desc": "Pun i cvjetni miris vodi do glatke slatkoće džema i bombona prije nego što se pojavi dašak Madeire i dašak pokošene trave. Gusto i dobro tijelo s notama voća u voćnjaku, svježe i kuhano s malo kreme od vanilije.",
          "descMk": "Полн и цветен мирис води до гладка слаткост на џем и бонбони пред да се појави дашок на Madeira и дашок на покосена трева. Густо и со добро тело, со ноти на овошје во овоштарникот, свежо и варено, со малку крем од ванила.",
          "img": "https://cdn.master-fb.com/public/products/f5e1f33088ddd43e393768d2f7c85ec41683882932.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Jameson Black Barrel",
          "nameMk": "Jameson Black Barrel",
          "price": 330,
          "desc": "Dozrijeva u dvostruko pougljenjenim hrastovim bačvama, što daje bogatiji i puniji karakter. Ističu se arome vanilije, karamele, prženog drva i začina, uz gladak i dug završetak.",
          "descMk": "Зрее во двојно јагленисани дабови буриња, што дава побогат и пополен карактер. Истакнати се аромите на ванила, карамела, пржено дрво и зачини, со гладок и долг завршеток.",
          "img": "https://cdn.master-fb.com/public/products/6d5c29c575929ad816fb50fa2fc6f39a1615474938.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Tullamore Dew",
          "nameMk": "Tullamore Dew",
          "price": 200,
          "desc": "Miris je voćan i biskvitan. Prisutne su note karamele. Okus je dobrog tijela s notama sherryja, kore i začina, žitarica i kreme od vanilije. Završetak je prilično biljni i dug.",
          "descMk": "Мирисот е овошен и бисквитен. Присутни се ноти на карамела. Вкусот е со добро тело, со ноти на sherry, кора и зачини, жита и крем од ванила. Завршетокот е прилично тревен и долг.",
          "img": "https://cdn.master-fb.com/public/products/43b3d9021388ce5e19603a1ca6a439781620739351.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Lagavulin 16 Y.O.",
          "nameMk": "Lagavulin 16 Y.O.",
          "price": 1300,
          "desc": "Snažnog karaktera s izraženim aromama dima, treseta, sušenog voća i hrasta. Okus je bogat i pun, s toplim, dimnim i vrlo dugotrajnim završetkom.",
          "descMk": "Со силен карактер и изразени ароми на чад, тресет, суво овошје и даб. Вкусот е богат и полн, со топол, чаден и многу долготраен завршеток.",
          "img": "https://cdn.master-fb.com/public/products/72de5a795c75303dc3a903cc2fe3a3041616087696.webp",
          "amount": "0.05 l",
          "featured": true
        },
        {
          "name": "Talisker 10 Y.O.",
          "nameMk": "Talisker 10 Y.O.",
          "price": 600,
          "desc": "Miris je svjež i mirisan. Kroz gusti, oštar dim nazire se korica slatke kruške i jabuke, s prstohvatom morske soli, kopra i algi. Okus mu podsjeća na pucketanje treseta s crnim paprom.",
          "descMk": "Мирисот е свеж и мирисен. Низ густиот, остар чад се назира кора на слатка круша и јаболко, со прстохват морска сол, копар и алги. Вкусот потсетува на пукење на тресет со црн пипер.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Whiskey/1703af41-a47e-418f-b3b3-eba9b2aaaa49.png",
          "amount": "0.05 l"
        },
        {
          "name": "Dalwhinnie 15 Y.O.",
          "nameMk": "Dalwhinnie 15 Y.O.",
          "price": 800,
          "desc": "Miris je aromatičan s karamelom, voćnom salatom i bujnim notama nektarina. Okus je sladni. Lagani dim prožima žitarice s daškom začina. Završetak je dug, sladni s orasima i bademima.",
          "descMk": "Мирисот е ароматичен со карамела, овошна салата и бујни ноти на нектарина. Вкусот е сладен. Лесен чад ги прожева житата со дашок на зачини. Завршетокот е долг, сладен, со ореви и бадеми.",
          "img": "https://cdn.master-fb.com/public/products/a9b8504aa858ce862283160a501e160d1620682176.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Jack Daniel's Old No. 7",
          "nameMk": "Jack Daniel's Old No. 7",
          "price": 240,
          "desc": "Gladak, punog tijela i uravnotežen sa slatkim notama karamele, vanilije, smeđeg šećera i voćnim tonovima, s pozadinom laganih začina i hrasta.",
          "descMk": "Гладок, со полно тело и избалансиран, со слатки ноти на карамела, ванила, кафеав шеќер и овошни тонови, со позадина од лесни зачини и даб.",
          "img": "https://cdn.master-fb.com/public/products/080c6427b200060774e074b698c74a461683205593.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Jack Daniel's Single Barrel",
          "nameMk": "Jack Daniel's Single Barrel",
          "price": 450,
          "desc": "Izražene note karamele, vanilije, pečenog hrasta i začina. Okus je pun, snažan i uravnotežen, s dugim i toplim završetkom.",
          "descMk": "Изразени ноти на карамела, ванила, печен даб и зачини. Вкусот е полн, силен и избалансиран, со долг и топол завршеток.",
          "img": "https://cdn.master-fb.com/public/products/b743ed84e8636e7a2a326217cb4ed2fc1616683696.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Tamnavulin Double Cask",
          "nameMk": "Tamnavulin Double Cask",
          "price": 330,
          "desc": "Nudi bogat i gladak okus s izraženim notama vanilije i karamela, uz suptilan dodir dimljene hrastovine koji ostavlja ugodan i dugotrajan završetak.",
          "descMk": "Нуди богат и гладок вкус со изразени ноти на ванила и карамела, со суптилен допир на чаден даб што остава пријатен и долготраен завршеток.",
          "img": "https://cdn.master-fb.com/public/products/9361f56702dcac4e66c5ee712f21d2161669127897.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Glenkenny Single",
          "nameMk": "Glenkenny Single",
          "price": 650,
          "desc": "Ima elegantan i glatki profil s blagim notama voća i meda, uz suptilan doticaj hrastovine koji daje ugodan i topao završetak.",
          "descMk": "Има елегантен и гладок профил со благи ноти на овошје и мед, со суптилен допир на даб што дава пријатен и топол завршеток.",
          "img": "https://cdn.master-fb.com/public/products/7de4a8abd4b02e1330d3e096a23116261659015390.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Glenfiddich 15 Y.O.",
          "nameMk": "Glenfiddich 15 Y.O.",
          "price": 750,
          "desc": "Okus je svilenkasto gladak s otkrivajućim slojevima hrasta sherryja i marcipana. Završetak je zadovoljavajuće bogat s dugotrajnom slatkoćom.",
          "descMk": "Вкусот е свилесто гладок со откривачки слоеви на даб од sherry и бадемова паста (марципан). Завршетокот е задоволително богат со долготрајна слаткост.",
          "img": "https://cdn.master-fb.com/public/products/fd8065c949297f9cf0e7838d30e93cb51627747973.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Glenfiddich 18 Y.O.",
          "nameMk": "Glenfiddich 18 Y.O.",
          "price": 1300,
          "desc": "Ima bogat, slojevit i elegantan okus, ispreplićući note suhog voća, jabuke, kruške i začina, s izraženim tonovima hrasta, vanilije i karamele.",
          "descMk": "Има богат, слоевит и елегантен вкус, преплетувајќи ноти на суво овошје, јаболко, круша и зачини, со изразени тонови на даб, ванила и карамела.",
          "img": "https://cdn.master-fb.com/public/products/ae0248e19e385ca33d949652dccdfe151613734171.webp",
          "amount": "0.05 l",
          "featured": true
        },
        {
          "name": "Glenmorangie 12 YO",
          "nameMk": "Glenmorangie 12 YO",
          "price": 600,
          "desc": "Citrusi i breskve koje sazrijevaju uravnoteženi su mekoćom vanilije. Vanilija se pojavljuje, a zatim ustupa mjesto naletu cvjetne voćnosti. Iznenađujuće dugotrajan retrookus pršti bademom, kokosom i dodirom javorovog sirupa.",
          "descMk": "Агруми и праски што зреат избалансирани се со мекоста на ванила. Ванилата се појавува, а потоа отстапува место на налет на цветна овошност. Изненадувачки долготраен послевкус трепти со бадем, кокос и допир на јаворов сируп.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Whiskey/bb859d75939a99e460ae2c1ced5265c31729755292.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Glenmorangie Quinta Ruban",
          "nameMk": "Glenmorangie Quinta Ruban",
          "price": 700,
          "desc": "U nosu se aroma mente, čokolade, mandarine i seviljske naranče stapa s mirisom sandalovine i oraha, prije pikantnog završetka papra i muškatnog oraščića. Okusi čokolade i oraha baršunasto obavijaju nepce, nakon čega se primjećuju i okusi ruže i naranče. Dug i gotovo svilenkast završetak u kojem ponovno dominiraju menta, čokolada i tragovi naranče.",
          "descMk": "Во носот ароматата на мента, чоколада, мандарина и севиљски портокал се спојува со мирис на сандаловина и орев, пред зачинетиот завршеток на пипер и мускатен орев. Вкусовите на чоколадо и орев баршунесто ја обвиваат непцето, по што се забележуваат и вкусови на ружа и портокал. Долг и речиси свилест завршеток во кој повторно доминираат мента, чоколадо и траги од портокал.",
          "img": "https://cdn.master-fb.com/public/products/505e535823844ee37eddf329d408e58a1630263168.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Johnnie Walker Red Label",
          "nameMk": "Johnnie Walker Red Label",
          "price": 160,
          "desc": "Mekan, blago slatkast, s prigušenim začinskim notama, jakim aromama dima i dugotrajnim okusom.",
          "descMk": "Мек, благо слаток, со придушени зачинети ноти, силни ароми на чад и долготраен вкус.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Whiskey/abe39d3fe1f1a34c4df005e6fb0cdb0f1761722533.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Johnnie Walker Black Label",
          "nameMk": "Johnnie Walker Black Label",
          "price": 280,
          "desc": "Elegantan, baršunast, s daškom vanilije i svježih orašastih plodova, dubokom aromom dima i dugotrajnim okusom.",
          "descMk": "Елегантен, баршунест, со дашок на ванила и свежи оревкасти плодови, длабока арома на чад и долготраен вкус.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Whiskey/0bd9b67f4a8f36526c353924145edd251761722720.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Johnnie Walker Double Black",
          "nameMk": "Johnnie Walker Double Black",
          "price": 500,
          "desc": "Ukusni slatki dim i začinjene arome. Bogati treset sa suhim voćem i kremastom vanilijom. Snažan dugi, topli završetak.",
          "descMk": "Вкусни слаток чад и зачинети ароми. Богат тресет со суво овошје и кремаста ванила. Силен, долг, топол завршеток.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Whiskey/a6bb9ddb535867578ce575a9a0794b5c1761724407.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Johnnie Walker Green Label",
          "nameMk": "Johnnie Walker Green Label",
          "price": 600,
          "desc": "Miris je prilično bogat i pun. Prisutne su note mocchaccine i espressa, dima od drva i kamina, te dašak gorke čokolade i hrasta. Okus je srednjeg tijela s notama svježih žitarica, zrna kave i čokolade, datulja s notom oraha. Završetak je prilično dug i začinjen slatkoćom meda i hrasta.",
          "descMk": "Мирисот е прилично богат и полн. Присутни се ноти на мокачино и еспресо, чад од дрво и камин, како и дашок на горка чоколада и даб. Вкусот е со средно тело, со ноти на свежи жита, зрно кафе и чоколада, урми со нота на орев. Завршетокот е прилично долг и зачинет, со слаткост на мед и даб.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Whiskey/50b3e8e9e62a91457d09b00edbee67a31761724588.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Chivas Regal 12 Y.O.",
          "nameMk": "Chivas Regal 12 Y.O.",
          "price": 350,
          "desc": "Pun, bogat okus meda i zrelih jabuka, s notama vanilije, lješnjaka i maslaca.",
          "descMk": "Полн, богат вкус на мед и зрели јаболка, со ноти на ванила, лешник и путер.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Whiskey/1b78498767530050bf9b5ad86b554bfa1723127817.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Jim Beam",
          "nameMk": "Jim Beam",
          "price": 160,
          "desc": "Miris je prilično sladak s nježnim notama vanilije i pokošenog sijena. Okus je blago začinjen s notama hrasta i vanilije. Završetak otkriva malo slatkoće.",
          "descMk": "Мирисот е прилично слаток, со нежни ноти на ванила и покосено сено. Вкусот е благо зачинет, со ноти на даб и ванила. Завршетокот открива малку слаткост.",
          "img": "https://cdn.master-fb.com/public/products/e7981670092fe713274e3c76f4af8c9f1620735168.webp",
          "amount": "0.05 l"
        }
      ]
    },
    {
      "id": "spirits",
      "title": "Alkoholna pića",
      "titleMk": "Алкохолни пијалоци",
      "titleEn": "Spirits",
      "blurb": "Rum, tequila, cognac & brandy.",
      "blurbMk": "Рум, текила, коњак и бренди.",
      "group": "bar",
      "emoji": "🍶",
      "items": [
        {
          "name": "Patrón Silver",
          "nameMk": "Patrón Silver",
          "price": 400,
          "desc": "Vrhunska meksička tekila, neodležana (blanco), napravljena od 100% plave agave. Ima čist, svjež i blago citrusni okus s blagim biljnim notama agave.",
          "descMk": "Врвна мексиканска текила, неодлежана (blanco), направена од 100% сина агава. Има чист, свеж и благо агрумски вкус со благи билни ноти на агава.",
          "img": "https://cdn.master-fb.com/public/products/3c75fb35fae37bf860a52730d6550b6a1621446727.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Brugal 1888",
          "nameMk": "Brugal 1888",
          "price": 450,
          "desc": "S notama vanilije, crvenog voća i karamele isprepletene s kakaom i prirodnim hrastovim začinima, Brugal 1888 je predivno privlačno piće koje je glatko, punog okusa i savršeno uravnoteženo.",
          "descMk": "Со ноти на ванила, црвено овошје и карамела испреплетени со какао и природни дабови зачини, Brugal 1888 е прекрасно привлечен пијалок што е гладок, со полн вкус и совршено избалансиран.",
          "img": "https://cdn.master-fb.com/public/products/fab194ea8638caefc09dba90f98c9d901626371942.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Camino Real Silver",
          "nameMk": "Camino Real Silver",
          "price": 160,
          "desc": "Slatka agava i suptilne zemljane, cvjetne, voćne i začinske note. Svilenkasto glatka s okusom plave agave i daškom melase, čisti izraz prave tekile.",
          "descMk": "Слатка агава и суптилни земјести, цветни, овошни и зачинети ноти. Свилесто гладок, со вкус на сина агава и дашок на меласа — чист израз на вистинска текила.",
          "img": "https://cdn.master-fb.com/public/products/f2f919eb451d2e87968ed3861642e78f1668854406.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Badel Prima Brand",
          "nameMk": "Badel Prima бренди",
          "price": 100,
          "desc": "Proizvodi se miješanjem visokokvalitetnih vinskih destilata i odabranog vrhunskog alkohola. Ta kombinacija daje mu bistru, zlatnosmeđu boju, te karakterističan i prepoznatljiv miris i okus.",
          "descMk": "Се произведува со мешање на висококвалитетни вински дестилати и избран врвен алкохол. Таа комбинација му дава бистра, златно-кафеава боја, како и карактеристичен и препознатлив мирис и вкус.",
          "img": "https://cdn.master-fb.com/public/products/4c05237a22035fea5c43ddbb494da0301627746724.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Courvoisier V.S.",
          "nameMk": "Courvoisier V.S.",
          "price": 400,
          "desc": "Konjak ima voćni, nježan okus s buketom punim zrelog voća i proljetnog cvijeća. Ima laganu, čistu aromu - bogatu, svježu i skladnu, s notama hrasta, doslovno vrišteći o energiji mladog konjaka.",
          "descMk": "Конјакот има овошен, нежен вкус со букет полн со зрело овошје и пролетно цвеќе. Има лесна, чиста арома — богата, свежа и складна, со ноти на даб, што буквално вика по енергијата на младиот конјак.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Cognac/48c1e008558a047363a27b02f45b3b101769593048.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Hennessy V.S.",
          "nameMk": "Hennessy V.S.",
          "price": 450,
          "desc": "Jedan od najpopularnijih konjaka na svijetu. Smion i mirisan, nudi pržene i voćne note, s bogatim, jasno definiranim nepcem.",
          "descMk": "Еден од најпопуларните конјаци во светот. Смел и мирисен, нуди пржени и овошни ноти, со богато, јасно дефинирано непце.",
          "img": "https://cdn.master-fb.com/public/products/5bdc8aa45fd7d109cf1ef95c5465bdd61613733633.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Captain Morgan White Rum",
          "nameMk": "Captain Morgan White Rum",
          "price": 160,
          "desc": "Napravljen od najfinijeg karipskog ruma, oštrog, čistog i osvježavajućeg okusa koji uvijek zaslužuje pažnju kapetana.",
          "descMk": "Направен од најфин карибски рум — остар, чист и освежителен вкус што секогаш ја заслужува вниманието на капетанот.",
          "img": "https://cdn.master-fb.com/public/products/f045fcaf08d6dbdf4542e353e604ab721627747800.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Captain Morgan Spiced Gold",
          "nameMk": "Captain Morgan Spiced Gold",
          "price": 160,
          "desc": "Blago začinjeni zlatni rum, napravljen od karipskog ruma, prirodnih začina i arome vanilije. Ima blagu i blago slatku aromu s notama vanilije, karamele i laganog dima.",
          "descMk": "Благо зачинет златен рум, направен од карибски рум, природни зачини и арома на ванила. Има блага и благо слатка арома со ноти на ванила, карамела и лесен чад.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Rum/bfd2c9890279667c45f28060fb8eba421727856361.webp",
          "amount": "0.05 l"
        }
      ]
    },
    {
      "id": "liqueurs",
      "title": "Likeri",
      "titleMk": "Ликери",
      "titleEn": "Liqueurs",
      "blurb": "Sweet & herbal digestifs.",
      "blurbMk": "Слатки и билни дигестиви.",
      "group": "bar",
      "emoji": "🍯",
      "items": [
        {
          "name": "Zlatni Pelin",
          "nameMk": "Златен Пелин",
          "price": 100,
          "desc": "Prepoznatljiv je po izraženom gorkom okusu biljke pelin, iz koje se nakon višemjesečnog odležavanja u alkoholu oslobađaju najvrjednija svojstva. Za puniji okus, u svaku bocu zlatnog pelina dodaje se grančica hercegovačkog pelina, koji je jedan od najboljih u Europi.",
          "descMk": "Препознатлив е по изразениот горчлив вкус на билката пелин, од која по повеќемесечно одлежување во алкохол се ослободуваат највредните својства. За пополниот вкус, во секое шише златен пелин се додава гранка херцеговински пелин, кој е еден од најдобрите во Европа.",
          "img": "https://cdn.master-fb.com/public/products/ef19d620fa4ff9899db8b80460c270a41621427718.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Ouzo of Plomari",
          "nameMk": "Ouzo of Plomari",
          "price": 100,
          "desc": "Proizvodi se od visokokvalitetnog anisa uzgojenog na poljima destilerije i certificirano je organski. Biljne note anisa, komorača, cimeta i kamilice. Arome mastike, anisa, komorača i cimeta s uljnom teksturom i blago slatkim okusom.",
          "descMk": "Се произведува од висококвалитетен анасон одгледен на полињата на дестилеријата и е сертифицирано органски. Билни ноти на анасон, копар, цимет и камилица. Ароми на мастика, анасон, копар и цимет, со маслеста текстура и благо слаток вкус.",
          "img": "https://cdn.master-fb.com/public/products/d16bc1d293d614f4e04d13fa0bf277ff1708337569.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Baileys",
          "nameMk": "Baileys",
          "price": 190,
          "desc": "Slojevi kreme predstavljaju nježnu mliječnu čokoladu, mekani nugat i nježan orašasti rub, s kapljicama irskog viskija i kuhane kave.",
          "descMk": "Слоевите крем претставуваат нежна млечна чоколада, мек нугат и нежен оревкаст раб, со капки ирско виски и варено кафе.",
          "img": "https://cdn.master-fb.com/public/products/631bc2822af2116b7b168073b0bd910d1617452993.webp",
          "amount": "0.07 l"
        },
        {
          "name": "Jägermeister",
          "nameMk": "Jägermeister",
          "price": 150,
          "desc": "Digestiv napravljen od 56 biljaka i začina. Karakteriziraju ga bogate arome bilja, citrusa, začina i lagane gorčine, uz pun i dugotrajan okus.",
          "descMk": "Дигестив направен од 56 билки и зачини. Го одликуваат богати ароми на билки, агруми, зачини и лесна горчина, со полн и долготраен вкус.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Likeri/dbd99440daa9eaab042e34436f547b781723451294.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Stock 84",
          "nameMk": "Stock 84",
          "price": 100,
          "desc": "Proizvodi se u Trstu od 1884. godine prema tradicionalnom receptu od kultiviranog talijanskog grožđa. Njegova karakteristična harmonija mirisa, zlatne boje i jedinstvenog sočnog okusa prepoznata je već više od stoljeća.",
          "descMk": "Се произведува во Трст од 1884 година според традиционален рецепт од култивирано италијанско грозје. Неговата карактеристична хармонија на мирис, златна боја и единствен сочен вкус е препозната веќе повеќе од век.",
          "img": "https://cdn.master-fb.com/public/products/cd6f24925bfe549b5d187f7d90a7d49e1616678047.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Limoncello",
          "nameMk": "Limoncello",
          "price": 190,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/public/products/adb074e4b6bc10ada62280845d487b7d1706883707.webp",
          "amount": "0.07 l"
        },
        {
          "name": "Pelinkovac",
          "nameMk": "Пелинковац",
          "price": 100,
          "desc": "Pelinkovac je liker izrazito gorkog okusa pelina od kojeg se proizvodi, uz dodatak 26 različitih ljekovitih biljaka koje ga obogaćuju specifičnom aromom i ugodnom aromom.",
          "descMk": "Пелинковац е ликер со изразено горчлив вкус на пелин од кој се произведува, со додаток на 26 различни лековити билки што го збогатуваат со специфична арома и пријатен мирис.",
          "img": "https://cdn.master-fb.com/public/products/442f27fe402384b480928c4cc74710d11652446170.webp",
          "amount": "0.05 l"
        }
      ]
    },
    {
      "id": "rakija",
      "title": "Rakije",
      "titleMk": "Ракии",
      "titleEn": "Rakija",
      "blurb": "Traditional Balkan grape & fruit brandies.",
      "blurbMk": "Традиционални балкански лозови и овошни ракии.",
      "group": "bar",
      "emoji": "🍇",
      "items": [
        {
          "name": "Stara Žolta lozova",
          "nameMk": "Стара Жолта лозова",
          "price": 100,
          "desc": "Napravljena tradicionalnom makedonskom tehnologijom odležavanja u hrastovim bačvama, što doprinosi da ova rakija bude energična, jaka i pokrene posebne emocije i dobro raspoloženje.",
          "descMk": "Направена по традиционална македонска технологија на одлежување во дабови буриња, што придонесува оваа ракија да биде енергична, силна и да буди посебни емоции и добро расположение.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Rakije/f25ccdebc8c571e98f910497795aa8b71750684294.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Bogdan Lozovača",
          "nameMk": "Bogdan лозовача",
          "price": 150,
          "desc": "Lozovača je tradicionalno domaće žestoko piće dobiveno destilacijom fermentiranog grožđa. Karakterizira je bistar i čist izgled te svježe i izražene arome vinove loze. Okus je uravnotežen, s blagim voćnim notama i toplim završetkom koji ostavlja dojam prirodne snage i jednostavnosti.",
          "descMk": "Лозовачата е традиционално домашно жестоко пијалок добиено со дестилација на ферментирано грозје. Ја карактеризира бистар и чист изглед, како и свежи и изразени ароми на лоза. Вкусот е избалансиран, со благи овошни ноти и топол завршеток што остава впечаток на природна сила и едноставност.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Pića/Pića General/Rakije/d2ec574e3047f4cf47157713fb2e63291755773720.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Bogdan Kajsija",
          "nameMk": "Bogdan кајсија",
          "price": 150,
          "desc": "Rakija od kajsije je destilirano alkoholno piće napravljeno od fermentisanih i potom destiliranih kajsija, karakteristično bogate voćne arome i delikatnog ukusa koji odražava kvalitet i zrelost voća.",
          "descMk": "Ракијата од кајсија е дестилиран алкохолен пијалок направен од ферментирани, а потоа дестилирани кајсии, карактеристична по богатата овошна арома и деликатниот вкус што го одразува квалитетот и зрелоста на овошјето.",
          "img": "https://cdn.master-fb.com/public/products/9676ce1dfca52a0a96c77d7fc2bfa3a61643704001.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Bogdan Dunja",
          "nameMk": "Bogdan дуња",
          "price": 150,
          "desc": "Voćna rakija dobijena destilacijom pažljivo odabranih plodova dunje.",
          "descMk": "Овошна ракија добиена со дестилација на внимателно избрани плодови дуња.",
          "img": "https://cdn.master-fb.com/public/products/98459c8ffeac2a8f1443b75313bf4a6d1652446007.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Bogdan Melem",
          "nameMk": "Bogdan мелем",
          "price": 150,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/public/products/8ef057632e9380a49c3520dc1e214f051652447892.webp",
          "amount": "0.05 l"
        },
        {
          "name": "Bogdan Mastika",
          "nameMk": "Bogdan мастика",
          "price": 150,
          "desc": "",
          "descMk": "",
          "img": "https://cdn.master-fb.com/public/products/8ef057632e9380a49c3520dc1e214f051652447892.webp",
          "amount": "0.05 l"
        }
      ]
    },
    {
      "id": "wine-w",
      "title": "Bijelo",
      "titleMk": "Бело вино",
      "titleEn": "White Wine",
      "blurb": "Crisp Macedonian whites by the glass or bottle.",
      "blurbMk": "Свежи македонски бели вина.",
      "group": "bar",
      "emoji": "🥂",
      "items": [
        {
          "name": "Tikveš Temjanika",
          "nameMk": "Tikveš Temjanika",
          "price": 250,
          "desc": "Suho bijelo vino s izraženim zelenkasto-žutim nijansama. Raskošne muškatne cvjetne arome s notama ljubičice, ruže i kore mandarine. Lagane strukture u ustima, s izvrsnom ravnotežom kiselina, ekstrakata i alkohola, koja se nastavlja ugodnim i mekanim završnim okusom.",
          "descMk": "Суво бело вино со изразени зеленикаво-жолти нијанси. Раскошни мускусни цветни ароми со ноти на темјанушка, ружа и кора од мандарина. Лесна структура во устата, со одлична рамнотежа на киселини, екстракти и алкохол, што продолжува во пријатен и мек завршен вкус.",
          "img": "https://cdn.master-fb.com/public/products/5a7049d599a3e53864002a79d8a40fd51642514408.webp",
          "amount": "0.187 l"
        },
        {
          "name": "Tikveš Alexandria Cuvée White",
          "nameMk": "Tikveš Alexandria Cuvée White",
          "price": 1100,
          "desc": "Suho bijelo vino nježne zlatne boje sa zelenkastim odsjajem. Pokazuje svježe i intenzivne arome banane, kruške i breskve s uravnoteženom kiselošću i dugotrajnim okusom.",
          "descMk": "Суво бело вино со нежна златна боја и зеленкаст одсјај. Покажува свежи и интензивни ароми на банана, круша и праска, со избалансирана киселина и долготраен вкус.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Vina/Tikveš/968dce0bbd85c38a382a7d18d1d032101724750830.webp",
          "amount": "0.70 l"
        },
        {
          "name": "Tikveš Luda Mara Temjanika",
          "nameMk": "Tikveš Luda Mara Temjanika",
          "price": 1400,
          "desc": "Temjanika Luda Mara je suho bijelo vino blijedo žućkaste boje limuna. Njegovu aromu karakteriziraju nježne cvjetne note bagrema i bazge, upotpunjene notama ogrozda. Na nepcu je laganog tijela i osvježavajuće, pruža intenzivne okuse zrelih citrusa i zelene šljive, što dovodi do srednjeg voćnog završetka.",
          "descMk": "Темјаниката Luda Mara е суво бело вино со бледо жолткаста боја на лимон. Нејзината арома се карактеризира со нежни цветни ноти на багрем и бозови, надополнети со ноти на рибизл. На непцето е со лесно тело и освежително, нуди интензивни вкусови на зрели агруми и зелена слива, што води до среден овошен завршеток.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Vina/Tikveš/86c9bb1ae47717b3e8c3272a0d135ddc1724751839.webp",
          "amount": "0.75 l"
        },
        {
          "name": "Bovin Muškat Temjanika",
          "nameMk": "Bovin Muškat Temjanika",
          "price": 1600,
          "desc": "Grožđe za BOVIN muškat temjanika dolazi iz vlastitih vinograda sa lokaliteta Lepova brda. Kompleksna i sofisticirana, aroma BOVIN Muscat Temjanika vrlo je atraktivna i podsjeća na mnoge voćne mirise. Okus je dugotrajan i uravnotežen s notama bazge i jabuke. Meka završnica upotpunjuje vrlo gladak okus. Poslužuje se ohlađeno na 6-8ºC ovo vino preporučamo kao prilog kako jednostavnim desertima tako i kao aperitiv uz školjke ili zrele sireve.",
          "descMk": "Грозјето за BOVIN мускусна темјаника доаѓа од сопствени лозови насади на локацијата Лепови брдо. Комплексна и софистицирана, аромата на BOVIN Muscat Temjanika е многу привлечна и потсетува на многу овошни мириси. Вкусот е долготраен и избалансиран, со ноти на бозови и јаболко. Меката завршница го надополнува многу гладкиот вкус. Се служи изладено на 6–8 ºC; ова вино го препорачуваме како придружба како на едноставни десерти, така и како аперитив со школки или зрели сирења.",
          "img": "https://cdn.master-fb.com/public/products/750ef30a0e6269d0bbb70428c728502c1709718009.webp",
          "amount": "0.75 l",
          "featured": true
        },
        {
          "name": "Bovin Traminec",
          "nameMk": "Bovin Traminec",
          "price": 1300,
          "desc": "Vino dopadljive boje žuto-zelenkaste nijanse. Ima fascinantan voćno-cvjetni miris najljepših ruža. Vrlo postojano vino s dugotrajnim voćnim okusom egzotičnog voća, jabuke, breskve i meda. Mekana, elegantna, zaobljena.",
          "descMk": "Вино со допадлива боја во жолто-зеленикава нијанса. Има фасцинантен овошно-цветен мирис на најубавите ружи. Многу постојано вино со долготраен овошен вкус на егзотично овошје, јаболко, праска и мед. Меко, елегантно, заоблено.",
          "img": "https://cdn.master-fb.com/public/products/d653b4d4105db49b16b7d1a0e6b7bf811709889202.webp",
          "amount": "0.75 l"
        }
      ]
    },
    {
      "id": "wine-r",
      "title": "Crno",
      "titleMk": "Црвено вино",
      "titleEn": "Red Wine",
      "blurb": "Full‑bodied Macedonian reds.",
      "blurbMk": "Полнотиелни македонски црвени вина.",
      "group": "bar",
      "emoji": "🍷",
      "items": [
        {
          "name": "Tikveš Alexandria Cuvée Red",
          "nameMk": "Tikveš Alexandria Cuvée Red",
          "price": 250,
          "desc": "Karakterizira ga intenzivna rubin-crvena boja i kompleksne arome crvenog i crnog voća. Dominiraju višnje, šljive, maline i crni ribizli, te mirisi suhog duhana, dima, papra i cimeta. Kompleks nepca s punim tijelom i jakim začinskim završetkom.",
          "descMk": "Го карактеризира интензивна рубин-црвена боја и сложени ароми на црвено и црно овошје. Доминираат вишни, сливи, малини и црн рибизл, како и мириси на сув тутун, чад, пипер и цимет. Комплекс на непцето со полно тело и силен зачинет завршеток.",
          "img": "https://cdn.master-fb.com/public/products/bb4ea848c2814fcd5a0f448cd85239041656425549.webp",
          "amount": "0.187 l"
        },
        {
          "name": "Tikveš Alexandria Red",
          "nameMk": "Tikveš Alexandria Red",
          "price": 250,
          "desc": "Suho crveno vino tamnocrveno-rubin boje, voćne arome sa tragovima mješavine ribizle i trešnje i potpuno uravnoteženog tijela u harmoniji s dugim završetkom.",
          "descMk": "Суво црвено вино со темново црвено-рубин боја, овошна арома со траги на мешавина од рибизл и вишна и сосема избалансирано тело во хармонија со долг завршеток.",
          "img": "https://cdn.master-fb.com/public/products/9c67d119d582814646e2d0f46d0f1f581710942129.webp",
          "amount": "0.187 l"
        },
        {
          "name": "Tikveš Alexandria Cuvée Red",
          "nameMk": "Tikveš Alexandria Cuvée Red",
          "price": 1100,
          "desc": "Suho crno vino intenzivne rubin crvene boje. Pokazuje složene arome crvenog i crnog voća isprepletene s punim i zaobljenim tijelom i jakim pikantnim završetkom.",
          "descMk": "Суво црно вино со интензивна рубин-црвена боја. Покажува сложени ароми на црвено и црно овошје испреплетени со полно и заоблено тело и силен пикантен завршеток.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Vina/Tikveš/4b23811f613a00525a61a98bc4e791261724750752.webp",
          "amount": "0.70 l"
        },
        {
          "name": "Tikveš T’ga Za Jug",
          "nameMk": "Tikveš Т'га за Југ",
          "price": 900,
          "desc": "Crno polusuho vino tamnocrvene boje od vranca. Na nosu ovo vino ima arome crvenog voća, a na nepcu se mogu primijetiti crni ribiz, maline, kupine i grožđice. Ovo vino je punog tijela s ugodnim i slatkastim retrookusom.",
          "descMk": "Црно полусуво вино со темново црвена боја од вранец. На носот ова вино има ароми на црвено овошје, а на непцето може да се забележат црн рибизл, малини, капини и суво грозје. Ова вино е со полно тело, со пријатен и благо слаток послевкус.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Vina/Tikveš/d5e1a250b33620cc4cd250af278613d31724751721.webp",
          "amount": "0.75 l"
        },
        {
          "name": "Tikveš Luda Mara Vranec",
          "nameMk": "Tikveš Luda Mara Vranec",
          "price": 1400,
          "desc": "Vranec Luda Mara predstavlja tamnoljubičastu boju, utjelovljujući bogatstvo makedonskog Vraneca. Odiše intenzivnim aromama kupine i plave šljive, pojačanim suhim mediteranskim biljem. Nepce ima puno tijelo s visokim zrelim taninima, s dubokim okusima zrele trešnje, crnog ribiza i nara, koji kulminiraju dugim, složenim završetkom.",
          "descMk": "Вранецот Luda Mara претставува темнолилава боја, отелотворувајќи го богатството на македонскиот Вранец. Одие со интензивни ароми на капина и сина слива, засилени со суво медитеранско билје. Непцето има полно тело со високи зрели танини, со длабоки вкусови на зрела вишна, црн рибизл и нар, што кулминираат со долг, сложен завршеток.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Vina/Tikveš/1bb1e8db14a74853747964d8b6f184d21724751573.webp",
          "amount": "0.75 l"
        },
        {
          "name": "Tikveš Luda Mara Cabernet Sauvignon",
          "nameMk": "Tikveš Luda Mara Cabernet Sauvignon",
          "price": 1400,
          "desc": "Suho crveno vino duboke ljubičasto-crvene boje, diskretne arome crvenog voća višnje, maline s prizvukom slatkih začina. Ovo vino punog tijela ima uglađene tanine i izrazito elegantnu završnicu.",
          "descMk": "Суво црвено вино со длабока лилаво-црвена боја и дискретни ароми на црвено овошје, вишна и малина, со призвук на слатки зачини. Ова вино со полно тело има угладени танини и исклучително елегантна завршница.",
          "img": "https://cdn.master-fb.com/public/products/583669399361891d8d4cfb5c6f5fc8fe1698659229.webp",
          "amount": "0.75 l"
        },
        {
          "name": "Bovin Cabernet Sauvignon",
          "nameMk": "Bovin Cabernet Sauvignon",
          "price": 1600,
          "desc": "Cabernet sauvignon iz BOVIN-a kvalitetno je crno vino sjajne rubin boje. Ovo visoko aromatično vino ima note začinskog bilja, kupine i višnje. Cabernet sauvignon iz BOVIN-a odlično ide uz divljač, svinjske kotlete, janjetinu, jela s roštilja, a odličan je i uz tvrde sireve.",
          "descMk": "Cabernet Sauvignon од BOVIN е квалитетно црно вино со сјајна рубин боја. Ова високо ароматично вино има ноти на зачинско билје, капина и вишна. Cabernet Sauvignon од BOVIN одлично оди со дивеч, свински котлети, јагнешко и јадења на скара, а е одличен и со тврди сирења.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Vina/Bovin/ca34f6f5dd7e545b5d2d2a5d47297b991724751450.webp",
          "amount": "0.75 l"
        },
        {
          "name": "Bovin Vranec",
          "nameMk": "Bovin Vranec",
          "price": 1600,
          "desc": "Vina od crnog grožđa Vranec najpopularnija su autohtona vina Makedonije. Vranec iz BOVIN-a je suh tamnocrvene boje. Crveno voće i bobice dominiraju intenzivnim nosom. Suptilno, okruglo i puno, ovo je vino uravnoteženo čvrstom strukturom i tipičnim sortnim okusima pekmeza. Izrazito makedonske prirode, BOVIN Vranec poslužuje se uz cijeli niz raznolike domaće kuhinje od salata od rajčice i mesa s roštilja do odležanog sira.",
          "descMk": "Вината од црно грозје Вранец се најпопуларните автохтони македонски вина. Вранецот од BOVIN е суво, со темново црвена боја. Црвеното овошје и бобинки доминираат во интензивниот нос. Суптилно, заоблено и полно, ова вино е избалансирано со цврста структура и типични сортни вкусови на џем. Со изразито македонска природа, BOVIN Vranec се служи со цел спектар на разновидна домашна кујна — од салати со домат до месо на скара и одлежано сирење.",
          "img": "https://cdn.master-fb.com/public/products/604e910260bf462d770cd01fb511ea1b1709731729.webp",
          "amount": "0.75 l",
          "featured": true
        },
        {
          "name": "Bovin Merlot",
          "nameMk": "Bovin Merlot",
          "price": 1600,
          "desc": "Varietal Merlot iz BOVIN-a suho je crno vino jake intenzivne crvene boje koja nagovještava mladost i duboki karakter vina. Nos je živ s tonovima trešnje, bobičastog voća, ruže i šljive. Okus mu je pun i bogat, s dosta tanina.",
          "descMk": "Сортниот Merlot од BOVIN е суво црно вино со силна интензивна црвена боја што укажува на младост и длабокиот карактер на виното. Носот е жив, со тонови на вишна, бобкасто овошје, ружа и слива. Вкусот му е полн и богат, со многу танини.",
          "img": "https://cdn.master-fb.com/public/products/896848ae743f842c2b1c7a15cad860ea1709720065.webp",
          "amount": "0.75 l"
        }
      ]
    },
    {
      "id": "wine-rose",
      "title": "Rosé",
      "titleMk": "Розе вино",
      "titleEn": "Rosé",
      "blurb": "Fresh and fruity.",
      "blurbMk": "Свежо и овошно.",
      "group": "bar",
      "emoji": "🌸",
      "items": [
        {
          "name": "Tikveš Alexandria Rosé",
          "nameMk": "Tikveš Alexandria Rosé",
          "price": 900,
          "desc": "Polusuho ružičasto vino jarko ružičaste boje i izraženih tropskih aroma, u kojima dominira mango s naznakama bijelog voća i đumbira. Laganog tijela sa svježim kiselinama i uravnoteženim okusima breskve, marelice i kantolope.",
          "descMk": "Полусуво розе вино со светло-розова боја и изразени тропски ароми, во кои доминира манго, со назнаки на бело овошје и ѓумбир. Со лесно тело, свежи киселини и избалансирани вкусови на праска, кајсија и диња.",
          "img": "https://cdn.master-fb.com/public/products/2ec3d9dfa3b6a1659a18b2e6ef2450001659621225.webp",
          "amount": "0.70 l"
        }
      ]
    },
    {
      "id": "sparkling",
      "title": "Pjenušava vina",
      "titleMk": "Пенливи вина",
      "titleEn": "Sparkling Wine",
      "blurb": "Prosecco & sparkling.",
      "blurbMk": "Просеко и пенливи.",
      "group": "bar",
      "emoji": "🎆",
      "items": [
        {
          "name": "Martini Prosecco",
          "nameMk": "Martini Prosecco",
          "price": 1400,
          "desc": "Može se pohvaliti svježim, suhim karakterom sa živahnim notama jabuke i timijana. Njegov svijetao, osvježavajući profil čini ga savršenim pratiteljem za svaku priliku.",
          "descMk": "Се пофали со свеж, сув карактер со живи ноти на јаболко и тимијан. Неговиот светл, освежителен профил го прави совршена придружба за секоја прилика.",
          "img": "https://cdn.master-fb.com/gallery/Proizvodi/Vina/Martini&Rossi/490ce41cc4bcd71013bdd2cab53f082b1750852834.webp",
          "amount": "0.70 l"
        },
        {
          "name": "Martini&Rossi Asti",
          "nameMk": "Martini&Rossi Asti",
          "price": 1300,
          "desc": "Lagano i aromatično pjenušavo vino s notama breskve, kruške i cvjetnim notama, koje nudi sladak, svjež i živahan završetak.",
          "descMk": "Лесно и ароматично пенливо вино со ноти на праска, круша и цвеќе, кое нуди сладок, свеж и жив завршеток.",
          "img": "https://cdn.master-fb.com/public/products/7032561a57d4a7d459cf64ff076363761645701140.webp",
          "amount": "0.70 l"
        }
      ]
    },
    {
      "id": "champagne",
      "title": "Šampanjac",
      "titleMk": "Шампањ",
      "titleEn": "Champagne",
      "blurb": "Celebrate in style.",
      "blurbMk": "Прославете со стил.",
      "group": "bar",
      "emoji": "🍾",
      "items": [
        {
          "name": "Bottega Gold",
          "nameMk": "Bottega Gold",
          "price": 1800,
          "desc": "Okus je briljantan, s bogatom i postojanom pjenom. Jasne, karakteristične voćne note s aromama jabuke, kruške, cvijeta akacije i citrusa. Ukusno, skladno, elegantno i svježe.",
          "descMk": "Вкусот е брилијантен, со богата и постојана пена. Јасни, карактеристични овошни ноти со ароми на јаболко, круша, цвеќе од акација и агруми. Вкусно, складно, елегантно и свежо.",
          "img": "https://cdn.master-fb.com/public/products/2c500e2f03c89caf52e279af7088abe51641399609.webp",
          "amount": "0.70 l",
          "featured": true
        }
      ]
    }
  ]
};
