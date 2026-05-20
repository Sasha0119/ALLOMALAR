import { Scientist, Question } from "./types";

export const CATEGORIES = [
  { id: "all", label: "Barcha olimlar", desc: "Tarixni o'zgartirgan barcha buyuk siymolar" },
  { id: "sharq-uygonish", label: "Sharq Uyg'onish Davri", desc: "Markaziy Osiyodan chiqqan jahonshumul allomalar" },
  { id: "aniq-fanlar", label: "Aniq va Tabiiy Fanlar (Matematika/Fizika)", desc: "Kainot qonunlarini ochgan aqllar" },
  { id: "tabiiy-fanlar", label: "Kimyo va Biologiya", desc: "Hayot va elementlar sirini o'rganganlar" },
  { id: "ijtimoiy-gumanitar", label: "Tibbiyot va Falsafa", desc: "Inson tanasi va dunyoqarashini boyitgan siymolar" }
];

export const SCIENTISTS: Scientist[] = [
  {
    id: "xorazmiy",
    name: "Al-Xorazmiy",
    titleName: "Abu Abdulloh Muhammad ibn Muso al-Xorazmiy",
    birthDeath: "780 – 850 yil",
    birthPlace: "Xorazm, O'zbekiston",
    yearsRange: { start: 780, end: 850 },
    era: "Sharq Uyg'onish Davri (O'rta Asrlar)",
    category: "sharq-uygonish",
    categoryLabel: "Aniq fanlar / Sharq Uyg'onish",
    shortDesc: "Algoritm va algebra fanlarining asoschisi, o'rta asrlarning eng buyuk matematigi va astronomi.",
    avatarIcon: "shapes", // Lucide Icon representation
    iconColor: "#B59410", // Warm Gold
    quote: "Algebra va hisob - bu barcha ilmlarning kalitidir. Men shunday hisob kitoblarni yozdimki, ular meros taqsimlashda, savdo-sotiqda va yer o'lchashda odamlarga yordam beradi.",
    biography: [
      "Muhammad ibn Muso al-Xorazmiy taxminan 780-yilda Xorazm vohasida dunyoga kelgan. Dunyo ilm-fani tarixida u birinchilardan bo'lib nollar tizimini mukammallashtirgan va algebrani mustaqil fan darajasiga ko'targan.",
      "Bag'doddagi 'Bayt ul-Hikma' (Donishmandlar uyi) ilmiy akademiyasiga rahbarlik qilgan. Uning 'Al-Kitab al-muxtasar fi hisab al-jabr va'l-muqabala' kitobidan olingan 'Al-jabr' so'zi bugungi 'Algebra' atamasiga asos bo'lgan.",
      "Xorazmiy asarlari XII asrda lotin tiliga tarjima qilinishi bilan Yevropa ilm va sanoat inqilobiga yo'l ochildi. U yozgan asarlardagi hisoblash tartibi uning ismi lotinchalashgan shakli — *Algorismus* orqali bugungi 'Algoritm' tushunchasiga aylandi."
    ],
    inventions: [
      { id: "inv-xo1", title: "Algebra fani", desc: "Tenglamalarni yechishning tizimli qoidalarini (al-jabr va al-muqabala) yaratdi.", year: "820 y." },
      { id: "inv-xo2", title: "Algoritm tushunchasi", desc: "Har qanday masalani ketma-ket qadamlar orqali yechish usulini fanga kiritdi.", year: "825 y." },
      { id: "inv-xo3", title: "Hind raqamlari (Nol)", desc: "O'nlik sanoq tizimini va 'nol' raqamini arab tilida yozib, g'arb dunyosiga yoydi.", year: "825 y." },
      { id: "inv-xo4", title: "Astronomik jadvallar (Zij)", desc: "Quyosh, Oy va sayyoralar harakatini belgilovchi juda aniq jadvallarni hisoblab chiqdi.", year: "830 y." }
    ],
    timeline: [
      { year: "780 y.", event: "Xorazm shahrida tug'ildi." },
      { year: "815 y.", event: "Bag'dod shahriga, xalifa al-Ma'mun taklifi bilan 'Bayt ul-Hikma'ga keldi." },
      { year: "820 y.", event: "Algebra fanining asosiy hujjati hisoblangan 'Al-Jabr' asarini yozdi." },
      { year: "830 y.", event: "Yer sharining umumiy koordinata xaritasini tuzib, 'Surat al-Arz' asarini yaratdi." },
      { year: "850 y.", event: "Bag'dod shahrida vafot etdi, ammo ilmiy merosi abadiy qoldi." }
    ]
  },
  {
    id: "ibn-sina",
    name: "Ibn Sino (Avitsenna)",
    titleName: "Abu Ali al-Husayn ibn Abdulloh ibn Sino",
    birthDeath: "980 – 1037 yil",
    birthPlace: "Afshona (Buxoro yaqini), O'zbekiston",
    yearsRange: { start: 980, end: 1037 },
    era: "Sharq Uyg'onish Davri (O'rta Asrlar)",
    category: "sharq-uygonish",
    categoryLabel: "Tibbiyot va Falsafa / Sharq Uyg'onish",
    shortDesc: "Zamonaviy tibbiyot otasi, ensiklopediya muallifi, 'Tib qonunlari' asari bilan 600 yil davomida Yevropa tibbiyotini boshqargan daho.",
    avatarIcon: "activity", // Pulse icon as medical representation
    iconColor: "#10B55A", // Emerald Green
    quote: "Ruh kasal bo'lsa, tana ham kasallanadi. Shifokor davolash davomida insonning ham qalbiga, ham a'zolariga birdek e'tibor qaratishi shart.",
    biography: [
      "Ibn Sino 980-yilda Buxoro yaqinidagi Afshona qishlog'ida tug'ilgan. 10 yoshida Qur'onni to'liq yod olgan, 16 yoshida Buxoro amirini og'ir xastalikdan davolab, saroy kutubxonasidan foydalanish huquqiga ega bo'lgan.",
      "U hayoti davomida falsafa, tibbiyot, astronomiya, kimyo va musiqa sohalarida 450 dan ortiq asar yozgan bo'lib, ulardan 240 tasi bizgacha yetib kelgan.",
      "Uning eng mashhur kitobi 'Al-Qonun fit-tibb' (Tib qonunlari) inson anatomiyasi, jarrohlik g'oyalari va dorishunoslik bo'yicha mukammal qo'llanma bo'lib, o'rta asrlarda Montpelye va Luven kabi Yevropa universitetlarida asosiy darslik sifatida o'qitilgan."
    ],
    inventions: [
      { id: "inv-is1", title: "Tib qonunlari (Al-Qonun)", desc: "Kasalliklarning kelib chiqishi va gigiyenaga oid 5 jildlik tibbiyot qomusi.", year: "1025 y." },
      { id: "inv-is2", title: "Karantin usuli", desc: "Bulg'angan muhit va yuqumli kasalliklar tarqalishining oldini olish uchun 40 kunlik ajratishni (karantin) asoslab berdi.", year: "1020 y." },
      { id: "inv-is3", title: "Efir moylarini distillash", desc: "Gullar va giyohlardan efir moylarini bug' yordamida ajratib olish orqali aromaterapiya asosini yaratdi.", year: "1015 y." },
      { id: "inv-is4", title: "Psixosomatika", desc: "Ruhiy holat va miya faoliyatining jismoniy xastaliklarga qanchalik ta'sir qilishini birinchilardan bo'lib isbotladi.", year: "1010 y." }
    ],
    timeline: [
      { year: "980 y.", event: "Buxoro yaqinidagi Afshona qishlog'ida dunyoga keldi." },
      { year: "997 y.", event: "Somoniylar hukmdori Nuh ibn Mansurni davolab, mashhur Somoniy kutubxonasiga kirdi." },
      { year: "1012 y.", event: "O'zining butun jahonga tanitadigan shoh asari 'Tib Qonunlari' ustida ish boshladi." },
      { year: "1023 y.", event: "Hamadon shahrida vazirlik xizmatida bo'ldi va ilmiy-falsafiy 'Shifo kitobi'ni bitirdi." },
      { year: "1037 y.", event: "Hamadonda vafot etdi. G'arbda u 'Avitsenna' nomi bilan mashhur bo'ldi." }
    ]
  },
  {
    id: "beruniy",
    name: "Abu Rayhon Beruniy",
    titleName: "Abu Rayhon Muhammad ibn Ahmad al-Beruniy",
    birthDeath: "973 – 1048 yil",
    birthPlace: "Kat, Xorazm, O'zbekiston",
    yearsRange: { start: 973, end: 1048 },
    era: "Sharq Uyg'onish Davri (O'rta Asrlar)",
    category: "sharq-uygonish",
    categoryLabel: "Koinot va Geodeziya / Sharq Uyg'onish",
    shortDesc: "Yer radiusini deyarli xatosiz hisoblagan, qit'alar harakati g'oyasini ilgari surgan va birinchi bo'lib globus yaratgan qomusiy alloma.",
    avatarIcon: "orbit", // Orbit / astronomy representing Beruniy
    iconColor: "#1063B5", // Royal Blue
    quote: "Mening maqsadim haqiqatni bayon qilishdir. Haqiqat qayerda bo'lmasin, uni tan olish va ilm xizmatiga yo'naltirish lozim.",
    biography: [
      "Abu Rayhon Beruniy 973-yilda Xorazmning qadimiy poytaxti Kat shahrida tug'ilgan. Bolaligidanoq u yulduzlar harakatini kuzatish va yer xaritasini chizish bilan shug'ullangan.",
      "U o'z davrining o'ndan ortiq tillarini bilgan, Hindistonga borib, sanskrit tilini o'rgangan va hind xalqining madaniyati va falsafasini ta'riflagan mashhur 'Hindiston' asarini bitgan.",
      "Beruniy trigonometric formulalardan foydalanib, Yer radiusini 6339.6 km deb hisoblagan (bu zamonaviy hisobdan bor-yo'g'i 1% dan kamroq farq qiladi). Shuningdek, u Osiyo va Yevropa o'rtasida katta bir quruqlik (keyinchalik kashf etilgan Amerika) borligini nazariy jihatdan isbotlab ketgan."
    ],
    inventions: [
      { id: "inv-ab1", title: "Yer o'lchov usuli", desc: "Tog' cho'qqisidan gorizont pasayish burchagini o'lchash orqali Yer radiusini chiqaruvchi yangi usul.", year: "1018 y." },
      { id: "inv-ab2", title: "Birinchi relyefli Globus", desc: "Yer sharining relyefli va aholi punktlari aniq tushirilgan globusini yasadi.", year: "995 y." },
      { id: "inv-ab3", title: "Solishtirma og'irlik qurilmasi", desc: "Metallar va qimmatbaho toshlarning solishtirma og'irligini o'ta yuqori aniqlikda o'lchaydigan piknometr usulini kashf qildi.", year: "1025 y." },
      { id: "inv-ab4", title: "Yulduzlar koordinatasi", desc: "1029 ta yulduz va yulduzlar turkumining astronomik jadvalini tuzdi.", year: "1030 y." }
    ],
    timeline: [
      { year: "973 y.", event: "Xorazmning Kat shahrida dunyoga keldi va yoshligida Iroqiylar sulolasidan ilm o'rgandi." },
      { year: "995 y.", event: "O'zining eng mukammal Yer Globusini yaratdi va xaritalash usullarini chop etdi." },
      { year: "1017 y.", event: "Sulton Mahmud G'aznaviy saroyiga taklif etilib, G'azna shahriga keldi." },
      { year: "1030 y.", event: "Qadimgi xalqlar tarixi va madaniyatiga bag'ishlangan 'Osorul-boqiya' asarini tugatdi." },
      { year: "1048 y.", event: "G'azna shahrida, qo'lida ilmiy hisob kitob qalamini ushlagan holda vafot etdi." }
    ]
  },
  {
    id: "ulugbek",
    name: "Mirzo Ulug'bek",
    titleName: "Muhammad Tarag'ay Mirzo Ulug'bek",
    birthDeath: "1394 – 1449 yil",
    birthPlace: "Sultoniya shahrida (Temuriylar imperiyasi)",
    yearsRange: { start: 1394, end: 1449 },
    era: "Sharq Uyg'onish Davri (Temuriylar Renessansi)",
    category: "sharq-uygonish",
    categoryLabel: "Astronomiya / Temuriylar Renessansi",
    shortDesc: "Buyuk hukmdor va falakiyotshunos olim. Samarqandda eng katta rasadxona va eng mukammal yulduzlar jadvalini yaratgan daho.",
    avatarIcon: "orbit",
    iconColor: "#8D10B5", // Deep Royal Purple
    quote: "Ilm o'rganish har bir muslim va muslima uchun farzdir. Hukmronlik o'tkinchi kiyim, ammo ilmiy meros mangulikdir.",
    biography: [
      "Amir Temurning suyukli nabirasi Mirzo Ulug'bek 1394-yilda dunyoga kelgan. Otasi Shohruh Mirzo va bobosining harbiy yurishlarida qatnashib, yoshligidan grek va arab olimlarining asarlarini o'rgangan.",
      "Siyosatda u Samarqandni ilm-fan poytaxtiga aylantirdi. Uch qavatli, balandligi 30 metrdan ortiq gigant sekstant asbobiga ega bo'lgan rasadxonani qurdirdi.",
      "Uning boshchiligi ostida tuzilgan 'Ziji jadidi Ko'ragoniy' astronomik asari 1018 ta yulduzning holatini ajoyib aniqlikda beradi. U hisoblagan astronomik yil davomiyligi zamonaviy ko'rsatkichdan bor-yo'g'i 25 soniyaga farq qiladi."
    ],
    inventions: [
      { id: "inv-mu1", title: "O'ta ulkan Sekstant", desc: "Yulduzlar va Quyosh koordinatalarini o'ta aniq meridional o'lchovchi 40 metrlik asbob.", year: "1428 y." },
      { id: "inv-mu2", title: "Sulton Yulduzlar Jadvali", desc: "Dunyodagi eng aniq va mukammal yulduzlar jadvali – 'Ziji Ko'ragoniy'.", year: "1437 y." },
      { id: "inv-mu3", title: "Yil davomiyligi hisobi", desc: "Bir tropik yil uzunligini 365 kun, 6 soat, 10 minut va 8 soniya deb hisobladi.", year: "1440 y." },
      { id: "inv-mu4", title: "Madrasalar tizimi", desc: "Buxoro, Samarqand va G'ijduvonda dunyoviy ilmlar va astronomiya o'qitiladigan oliy madrasalarni bunyod etdi.", year: "1420 y." }
    ],
    timeline: [
      { year: "1394 y.", event: "Sultoniya shahrida (hozirgi Eron hududi) harbiy safar chog'ida tug'ildi." },
      { year: "1409 y.", event: "Samarqand va butun Movarounnahr viloyatining hokimi etib tayinlandi." },
      { year: "1424 y.", event: "Samarqand obodligida ulkan yangilik bo'lgan Rasadxona qurilishini boshladi." },
      { year: "1437 y.", event: "Falakiyot darsligi va katalogi bo'lgan 'Zij' asarini bitirdi." },
      { year: "1449 y.", event: "Siyosiy fitna qurboni bo'ldi, biroq uning yulduzlar xaritasi Yevropada buyuk inqilob yasadi." }
    ]
  },
  {
    id: "newton",
    name: "Isaac Newton",
    titleName: "Sir Isaac Newton (Is'hoq Nyuton)",
    birthDeath: "1643 – 1727 yil",
    birthPlace: "Lincholnshir, Angliya",
    yearsRange: { start: 1643, end: 1727 },
    era: "Ilmiy Inqilob Davri",
    category: "aniq-fanlar",
    categoryLabel: "Fizika va Matematika",
    shortDesc: "Klassik mexanika va gravitatsiya qonunlarining yaratuvchisi, optika va matematikaning matematik tahlil asoschisi.",
    avatarIcon: "atom", // Atomic representation
    iconColor: "#D04B10", // Fiery Orange
    quote: "Agar men boshqalarga qaraganda uzoqroqni ko'ra olgan bo'lsam, buni gigantlarning yelkalarida turganligim tufayli uddaladim.",
    biography: [
      "Isaac Newton 1643-yilda otasiz, muddatidan oldin tug'ilgan zaif bola edi. Ammo u o'zining mustaqil izlanishlari bilan insoniyat tafakkurini butunlay o'zgartirgan.",
      "Kembrij universitetini tugallagach, o'sha davrdagi vabo vabosi sababli uyiga qaytib, u yerda olmaning daraxtdan tushishini kuzatadi va butun olam tortishish qonunini shakllantiradi.",
      "Uning 'Matematik prinsiplar' asari fizika sohasida yangi davr boshladi. Matematikada integral va differensial hisobni (leybnits bilan birga) kashf etdi."
    ],
    inventions: [
      { id: "inv-in1", title: "Olam tortishish qonuni", desc: "Har qanday ikki jism bir-birini ularning og'irligiga mutanosib kuch bilan tortishi haqidagi qonuniyat.", year: "1687 y." },
      { id: "inv-in2", title: "Harakatning 3 ta qonuni", desc: "Inersiya, kuch va ta'sir-aks ta'sir qonunlari orqali klassik mexanikaga poydevor qo'ydi.", year: "1687 y." },
      { id: "inv-in3", title: "Ko'zguli Teleskop", desc: "Xromatik aberratsiyani (rang buzilishini) yo'qotuvchi birinchi qavariq ko'zguli teleskopni yasadi.", year: "1668 y." },
      { id: "inv-in4", title: "Matematik tahlil (Kalkulus)", desc: "O'zgaruvchan miqdorlarni hisoblash uchun integral va differensial matematik usullarini yaratdi.", year: "1666 y." }
    ],
    timeline: [
      { year: "1643 y.", event: "Angliyaning kichik Vulstorp qishlog'ida tug'ildi." },
      { year: "1665 y.", event: "Kembrij universitetidan vabo tufayli ta'tilga chiqib, uyida buyuk kashfiyotlar davrini o'tkazdi." },
      { year: "1668 y.", event: "O'zi yasagan ko'zguli teleskopni Qirollik jamiyatiga taqdim etdi va tan olindi." },
      { year: "1687 y.", event: "Fizika Injili deb ataladigan 'Principia' asarini yozdi." },
      { year: "1727 y.", event: "Londonda vafot etdi va Vestminster abbatligida sharaf bilan dafn qilindi." }
    ]
  },
  {
    id: "einstein",
    name: "Albert Einstein",
    titleName: "Albert Einstein (Albert Eynshteyn)",
    birthDeath: "1879 – 1955 yil",
    birthPlace: "Ulm, Germaniya",
    yearsRange: { start: 1879, end: 1955 },
    era: "Zamonaviy Davr",
    category: "aniq-fanlar",
    categoryLabel: "Nazariy Fizika",
    shortDesc: "Nisbiylik nazariyasi ijodkori, koinot, vaqt va fazo haqidagi tasavvurlarni tubdan o'zgartirgan daho. Nobel mukofoti sovrindori.",
    avatarIcon: "atom",
    iconColor: "#109FB5", // Cyan Text
    quote: "Tasavvur bilimdan muhimroqdir. Bilim cheklangan, ammo tasavvur butun dunyoni qamrab olib, taraqqiyotga yo'l ochadi.",
    biography: [
      "Albert Einstein Germaniyada o'rta hol yahudiy oilasida tug'ilgan. Bolaligida kechroq gapirgan va darslarda an'anaviy o'qitish metodlariga moslasholmagan.",
      "1905-yilda Shveytsariya patent idorasida uchinchi darajali ekspert bo'lib ishlab yurganida, fizika fanini larzaga keltirgan 4 ta maqolani nashr etgan ('Mo'jizalar yili').",
      "Uning E=mc² formulasi massa va energiya tengligini namoyish etdi va yadroviy fizika asosiga aylandi. Fazo va vaqtni yagona to'rt o'lchamli to'r kabi tasavvur qilib, tortishish qonunini qayta yozdi."
    ],
    inventions: [
      { id: "inv-ae1", title: "Nisbiylik teoriyasi", desc: "Fazo va vaqt nisbiy ekanligi, ularning gravitatsiya maydonida egilishini isbotladi.", year: "1915 y." },
      { id: "inv-ae2", title: "Fotoeffekt qonunlari", desc: "Yorug'likning kvant (foton) zarralardan iboratligini isbotlagani uchun unga Nobel mukofoti berildi.", year: "1921 y." },
      { id: "inv-ae3", title: "E = mc² formulasi", desc: "Massa va energiyaning o'zaro bog'liqligini ko'rsatuvchi dunyodagi eng mashhur tenglama.", year: "1905 y." },
      { id: "inv-ae4", title: "Eynshteyn-Rozen ko'prigi", desc: "Koinot qa'rida vaqt va fazo bo'shliqlarini bir-biriga bog'laydigan nazariy fazoviy teshiklar.", year: "1935 y." }
    ],
    timeline: [
      { year: "1879 y.", event: "Germaniya imperiyasining Ulm shahrida dunyoga keldi." },
      { year: "1905 y.", event: "E=mc² va maxsus nisbiylikni o'z ichiga olgan 4 ta inqilobiy maqolasini e'lon qildi." },
      { year: "1915 y.", event: "Fazo egilishini matematik isbotlagan Umumiy Nisbiylik nazariyasini taqdim etdi." },
      { year: "1921 y.", event: "Fotoelektr effekti kashfiyoti uchun Fizika bo'yicha Nobel mukofoti bilan taqdirlandi." },
      { year: "1955 y.", event: "AQShning Priston shahrida hayotdan ko'z yumdi." }
    ]
  },
  {
    id: "curie",
    name: "Marie Curie",
    titleName: "Marie Sklodowska-Curie (Mariya Sklodovskaya-Kyuri)",
    birthDeath: "1867 – 1934 yil",
    birthPlace: "Varshava, Polsha",
    yearsRange: { start: 1867, end: 1934 },
    era: "Yangi Davr / Zamonaviy Davr boshi",
    category: "tabiiy-fanlar",
    categoryLabel: "Kimyo va Fizika",
    shortDesc: "Radioaktivlik sohasining kashfiyotchisi. Ikki xil yo'nalish bo'yicha Nobel mukofotini olgan tarixdagi yagona olima ayol.",
    avatarIcon: "atom",
    iconColor: "#4B10B5", // Deep indigo
    quote: "Hayotda hech narsadan qo'rqmaslik kerak, faqat uni tushunishga harakat qilish lozim. Endi biz kamroq qo'rqishimiz uchun ko'proq bilishimiz kerak.",
    biography: [
      "Mariya Sklodovskaya Polshada vatanparvar ziyolilar oilasida tug'ilgan. O'sha davr qonunlariga ko'ra Polshada ayollarning universitetlariga kirishi taqiqlanganligi sababli, u kechalari laborant bo'lib ishlab, pul yig'adi va Parij Sorbonna universitetiga o'qishga kiradi.",
      "U yerda o'zining umr yo'ldoshi Pier Kyuri bilan uchrashib, sovuq omborxonada tonnalab uran rudalarini qo'l bilan maydalab, yangi elementlar — Poloniy (vataniga bag'ishlangan) va Radiyni kashf qiladi.",
      "Sog'lig'ini ilm yo'lida ayamasdan nurlanish ta'sirida o'tkazgan Mariya, birinchi jahon urushida yaralangan askarlar uchun rentgen mashinalarini joriy etgan."
    ],
    inventions: [
      { id: "inv-mc1", title: "Poloniy va Radiy", desc: "Uran rudasidan radiatsiya darajasi o'ta yuqori bo'lgan ikki yangi elementni ajratib oldi.", year: "1898 y." },
      { id: "inv-mc2", title: "Radioaktivlik nazariyasi", desc: "Atomlar bo'linmaydigan jism emasligini ko'rsatgan holda ilk bor 'radioaktivlik' atamasini fanga kiritdi.", year: "1898 y." },
      { id: "inv-mc3", title: "Mobil Rentgen tizimi", desc: "Birinchi jahon urushi askarlari uchun dala rentgen mashinalarini ('Kichik Kyurilar') yaratdi va hayotlarini saqlab qoldi.", year: "1914 y." },
      { id: "inv-mc4", title: "Saratonni nurlash davosi", desc: "Radiy nurlari orqali xavfli saraton to'qimalarini yo'q qilish sirlarini o'rganib chiqdi.", year: "1920 y." }
    ],
    timeline: [
      { year: "1867 y.", event: "Polshaning Varshava shahrida o'qituvchi oilasida tug'ildi." },
      { year: "1891 y.", event: "Parij Sorbonna universitetiga o'qishga borib, qattiq qiyinchiliklarda tahsil oldi." },
      { year: "1903 y.", event: "Fizika sohasida Nobel mukofotini olib, ushbu mukofotni olgan ilk ayol bo'ldi." },
      { year: "1911 y.", event: "Toza radiyni ajratib olgani uchun Kimyo sohasida ikkinchi marta Nobel mukofotini qo'lga kiritdi." },
      { year: "1934 y.", event: "Yillar davomida nurlanish bilan bevosita ishlaganligi sababli anemiya kasalligidan vafot etdi." }
    ]
  },
  {
    id: "galileo",
    name: "Galileo Galilei",
    titleName: "Galileo Galilei (Galiley)",
    birthDeath: "1564 – 1642 yil",
    birthPlace: "Piza, Italiya",
    yearsRange: { start: 1564, end: 1642 },
    era: "Ilmiy Inqilob Davri",
    category: "aniq-fanlar",
    categoryLabel: "Astronomiya va Astronomik Fizika",
    shortDesc: "Kuzatuv astronomiyasining otasi. Yupiter sun'iy yo'ldoshlarini kashf etdi va Yer Quyosh atrofida aylanishini qat'iy himoya qildi.",
    avatarIcon: "orbit",
    iconColor: "#B55A10", // Warm Bronze
    quote: "Baribir u aylanmoqda! Muqaddas yozuvlar osmonga qanday borishni o'rgatadi, ammo osmon qanday harakatlanishini emas.",
    biography: [
      "Galileo Galilei Piza shahrida tug'ilgan. Dastlab otasining xohishi bilan tibbiyotni o'rgangan, ammo uning yuragi geometriya va matematikaga tortilgan.",
      "1609-yilda u gollandiyalik ustalar durbin yasaganini eshitib, o'sha asbobni bir necha barobar kattalashtiradigan birinchi haqiqiy fazoviy teleskopni yasaydi. U orqali Oy relyefini, Yupiter yo'ldoshlarini, Quyosh dog'larini va Venera fazalarini kashf qiladi.",
      "U Kopernikning Geliosentrik (Quyosh markazda turishi) g'oyalarini qo'llab-quvvatlagani uchun cherkov inkvizitsiyasi tomonidan umrbod uy qamog'iga hukm qilingan."
    ],
    inventions: [
      { id: "inv-gg1", title: "Astronomik teleskop", desc: "Samoviy jismlarni 30 barobargacha yaqinlashtirib ko'rsatadigan optik tizim kashfiyoti.", year: "1609 y." },
      { id: "inv-gg2", title: "Yupiter yo'ldoshlari", desc: "Zamin atrofida aylanmaydigan birinchi yo'ldoshlar guruhini (Io, Yevropa, Ganimed, Kallisto) aniqladi.", year: "1610 y." },
      { id: "inv-gg3", title: "Erkin tushish qonuni", desc: "Og'ir va yengil jismlar havoning qarshiligisiz bir xil tezlanish bilan tushishini demonstrates qildi (Piza minorasidagi eksperiment).", year: "1590 y." },
      { id: "inv-gg4", title: "Gidrostatik Tarozi", desc: "Metallarning suvdagi suzish xossasidan foydalanib ularning tarkibini o'lchaydigan tarozi loyihasi.", year: "1586 y." }
    ],
    timeline: [
      { year: "1564 y.", event: "Italiyaning Piza shahrida o'qituvchi va musiqachi oilasida tug'ildi." },
      { year: "1589 y.", event: "Piza universitetida matematika professori bo'lib ish boshladi." },
      { year: "1610 y.", event: "O'zining teleskopik kashfiyotlariga atalgan 'Yulduzlar elchisi' asarini chop etdi." },
      { year: "1633 y.", event: "Inkvizitsiya sudi qarshisida tizzalab o'z qarashlaridan voz kechishga majburlandi va uy qamog'iga so'mildi." },
      { year: "1642 y.", event: "Florensiyada ko'zlari ojiz holatda, ammo ilmiy g'oyalari g'olib bo'lgan holda dunyoni tark etdi." }
    ]
  },
  {
    id: "tesla",
    name: "Nikola Tesla",
    titleName: "Nikola Tesla (Serb daxosi)",
    birthDeath: "1856 – 1943 yil",
    birthPlace: "Smilyan, Serbiya (Avstriya imperiyasi)",
    yearsRange: { start: 1856, end: 1943 },
    era: "Zamonaviy Davr boshi",
    category: "aniq-fanlar",
    categoryLabel: "Elektrotexnika va Fizika",
    shortDesc: "O'zgaruvchan tok (AC) tizimining otasi, radio va simsiz energiya uzatish g'oyalari bilan XXI asr texnikasini yaratgan muhandis.",
    avatarIcon: "atom", // Flash/electric represent as Atom
    iconColor: "#7410B5", // Neon Purple
    quote: "Agar siz koinot sirlarini tushunmoqchi bo'lsangiz, energiya, chastota va tebranishlar haqida o'ylang.",
    biography: [
      "Nikola Tesla momaqaldiroqli va chaqnoqli kechada dunyoga kelgan. U ajoyib vizual xotira sohibi bo'lib, o'zining barcha murakkab muhandislik loyihalarini qog'ozsiz, xayolida chizib sinab ko'rardi.",
      "AQShga Thomas Edison bilan birga ishlash uchun kelgan Tesla, o'zgarmas tok (DC) o'rniga ancha samarali va uzoq masofaga yetuvchi o'zgaruvchan tok (AC) tizimini joriy qilib, dunyoga simsiz energiya taraqqiyotini taklif etdi.",
      "U hayoti davomida 300 dan ortiq patentga ega edi. Ammo pul haqida qayg'urmay, ko'plab patentlarini bepul tarqatib yuborganligi sababli, umrining oxirini yolg'izlikda va qashshoqlikda o'tkazgan."
    ],
    inventions: [
      { id: "inv-nt1", title: "O'zgaruvchan tok (AC)", desc: "Butun dunyo shaharlarini va sanoatini elektrlashtirgan simsiz va uzoq masofali kuchlanish tarmoqlari.", year: "1888 y." },
      { id: "inv-nt2", title: "Tesla G'altagi (Coil)", desc: "Yuqori chastotali o'zgaruvchan tok ishlab chiqaruvchi va sun'iy chaqmoqlar hosil qiluvchi transformator.", year: "1891 y." },
      { id: "inv-nt3", title: "Simsiz aloqa va Radio", desc: "Guglielmo Marconidan oldin radio signal uzatish patentlarini taqdim etgan.", year: "1893 y." },
      { id: "inv-nt4", title: "Masofadan boshqarish", desc: "Radio to'lqinlar yordamida harakatlanadigan birinchi simsiz qayiqchani yaratib ommani heyratda qoldirdi.", year: "1898 y." }
    ],
    timeline: [
      { year: "1856 y.", event: "Serb oilasida, kuchli yomg'ir va chaqmoq paytida dunyoga keldi." },
      { year: "1884 y.", event: "Nyu-Yorkka borib, Thomas Edisonning firmasiga muhandis bo'lib kirdi." },
      { year: "1888 y.", event: "George Westinghousega o'zining o'zgaruvchan tok patentlarini sotdi va 'Toklar jangi'da g'alaba qozondi." },
      { year: "1899 y.", event: "Kolorado Springsda sun'iy chaqmoqlar va Yer sharining rezonans chastotalarini o'rgandi." },
      { year: "1943 y.", event: "Nyu-York mehmonxonasida yolg'iz va qashshoqlikda olamdan o'tdi." }
    ]
  },
  {
    id: "darwin",
    name: "Charles Darwin",
    titleName: "Charles Robert Darwin (Charlz Darvin)",
    birthDeath: "1809 – 1882 yil",
    birthPlace: "Shropshir, Angliya",
    yearsRange: { start: 1809, end: 1882 },
    era: "Yangi Davr",
    category: "tabiiy-fanlar",
    categoryLabel: "Biologiya va Tabiatshunoslik",
    shortDesc: "Evolutsiya nazariyasi muallifi. Tabiiy tanlanish orqali turlarning kelib chiqishi va hayotning moslashuvchanligini ochgan olim.",
    avatarIcon: "dna", // DNA represents biology
    iconColor: "#8FB510", // Warm Leaf Green
    quote: "Eng kuchli yoki eng aqlli turlar emas, balki o'zgarishlarga eng tez moslasha oladigan turlar omon qoladi.",
    biography: [
      "Charles Darwin jannat kabi boy ingliz shifokori xonadonida tug'ilgan. Dastlab ruhoniy bo'lishni reyalashtirgan, ammo tabiatga qiziqishi yuqori bo'lgan.",
      "1831-yilda u 'Beagle' kemasida 5 yillik dunyo bo'ylab sayohatga chiqadi. Galapagos orollaridagi qushlar, toshbaqalar va qadimiy suyaklar ustida olib borgan tadqiqotlari unga turlarning o'zgaruvchanligi haqida inqilobiy g'oyani berdi.",
      "1859-yilda yozilgan 'Turlarning kelib chiqishi' asari biologiya tarixini butunlay o'zgartirdi va tirik mavjudotlarning o'zaro qarindoshlik zanjirini ommaga tanitdi."
    ],
    inventions: [
      { id: "inv-cd1", title: "Evolutsiya teoriyasi", desc: "Tirik mavjudotlarning yillar davomida ajdodlaridan o'zgarib borishi nazariyasi.", year: "1859 y." },
      { id: "inv-cd2", title: "Tabiiy tanlanish", desc: "Atrof muhitga eng moslashgan jonzotlar yashab qolishi va nasl qoldirishi qonuniyati.", year: "1859 y." },
      { id: "inv-cd3", title: "Coral atollar nazariyasi", desc: "Tinch okeanida marjon atollari va riflarining paydo bo'lish geografik mexanizmini tushuntirdi.", year: "1842 y." },
      { id: "inv-cd4", title: "Gullar changlanishi siri", desc: "Hasharotlar va gullar evolutsiyasi qanchalik chambarchas bog'liqligini isbotlovchi tadqiqotlar.", year: "1862 y." }
    ],
    timeline: [
      { year: "1809 y.", event: "Angliyaning kichik Shrusberi shahrida tug'ildi." },
      { year: "1831 y.", event: "Uch kashfiyot safari — 'Beagle' kemasiga tabiatshunos sifatida kirdi." },
      { year: "1836 y.", event: "Sayohatdan mislsiz minerallar va gerbariylar to'plami bilan qaytdi." },
      { year: "1859 y.", event: "Katta bahslarga sabab bo'lgan 'Turlarning kelib chiqishi' asarini nashr qildirdi." },
      { year: "1882 y.", event: "Vestminster abbatligida, Isaac Newton qabri yoniga sharaf bilan joylashtirildi." }
    ]
  }
];

export const INVENTIONS_GALLERY = [
  { id: "inv-1", title: "Al-Jabr (Algebra)", discoverer: "Al-Xorazmiy", desc: "Tenglamalarni yechish va dunyo hisob tizimini o'zgartirgan fan asosi.", field: "Aniq fanlar", icon: "shapes" },
  { id: "inv-2", title: "Karantin va Tib Qonunlari", discoverer: "Ibn Sino", desc: "Infeksiyalar tarqalishining oldini olish uchun bemorlarni 40 kunlik ajratish hamda terapiya asoslari.", field: "Tibbiyot", icon: "activity" },
  { id: "inv-3", title: "Yer Radiusini aniqlash", discoverer: "Abu Rayhon Beruniy", desc: "Kosinuslar va burchaklar yordamida Yer o'lchamlarini deyarli xatosiz hisoblash.", field: "Astronomiya/Geodeziya", icon: "orbit" },
  { id: "inv-4", title: "Olam tortishish qonuni", discoverer: "Isaac Newton", desc: "Nima sababdan sayyoralar orbita atrofida aylanishi va jismlar yerga tushishini ochib bergan bog'liqlik.", field: "Fizika", icon: "atom" },
  { id: "inv-5", title: "E = mc² Nisbiylik", discoverer: "Albert Einstein", desc: "Fazo va vaqt mustaqil emas aksincha energiya va massa teng ekanligini isbotlagan tenglama.", field: "Fizika", icon: "atom" },
  { id: "inv-6", title: "Radiy va Poloniy kashfiyoti", discoverer: "Marie Curie", desc: "Yadroviy kimyo, rentgen apparatlari va saratonni davolashga poydevor qo'ygan yangi elementlar.", field: "Kimyo", icon: "atom" },
  { id: "inv-7", title: "O'zgaruvchan tok (AC)", discoverer: "Nikola Tesla", desc: "Elektr quvvatini minglab kilometrlarga xavfsiz uzatib, zamonaviy shahar hayotini ta'minlovchi asbob.", field: "Muhandislik", icon: "atom" },
  { id: "inv-8", title: "Yulduzlar katalogi (Zij)", discoverer: "Mirzo Ulug'bek", desc: "1018 ta yulduzning osmondagi o'rnini koordinatalar bilan eng yuqori darajada ko'rsatuvchi jadval.", field: "Astronomiya", icon: "orbit" }
];

export const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Qaysi mashhur o'zbek allomasi 'Algebra' va 'Algoritm' tushunchalariga asos solgan?",
    options: ["Ibn Sino", "Al-Xorazmiy", "Mirzo Ulug'bek", "Beruniy"],
    correctAnswer: 1,
    explanation: "Muhammad ibn Muso al-Xorazmiy o'zining 'Al-jabr va al-muqabala' kitobi bilan Algebraga asos solgan, uning lotinchalashtirilgan ismi 'Algorismus' esa Algoritm so'ziga manbadir."
  },
  {
    id: 2,
    text: "G'arb dunyosida 'Avitsenna' nomi bilan tanilgan buyuk shifokor kim?",
    options: ["Abu Rayhon Beruniy", "Mirzo Ulug'bek", "Abu Ali ibn Sino", "Al-Xorazmiy"],
    correctAnswer: 2,
    explanation: "Abu Ali ibn Sino o'zining o'rta asrlarda yozgan 'Tib qonunlari' asari bilan Yevropada 'Avitsenna' bo'lib mashhur bo'lgan."
  },
  {
    id: 3,
    text: "Yer radiusini matematik formulalar yordamida deyarli xatosiz hisoblagan alloma kim?",
    options: ["Abu Rayhon Beruniy", "Isaac Newton", "Galileo Galilei", "Mirzo Ulug'bek"],
    correctAnswer: 0,
    explanation: "Abu Rayhon Beruniy trigonometriya qonunlari yordamida tog' cho'qqisidan foydalanib Yer radiusini 6339.6 km deb hisoblagan."
  },
  {
    id: 4,
    text: "Tarixda ikki xil ilm-fan yo'nalishida (Kimyo va Fizika) Nobel mukofotini olgan yagona olima kim?",
    options: ["Mariya Kyuri", "Rozalind Franklin", "Ada Lavleys", "Doroti Krofut"],
    correctAnswer: 0,
    explanation: "Manya Sklodovskaya-Kyuri 1903-yilda Fizika va 1911-yilda Kimyo yo'nalishi bo'yicha Nobel mukofotlari bilan taqdirlangan yagona ayoldir."
  },
  {
    id: 5,
    text: "Samarqandda 30 metrlik gigant astronomik sekstant asbobiga ega rasadxonani qildirgan hukmdor va olim?",
    options: ["Amir Temur", "Shohruh Mirzo", "Mirzo Ulug'bek", "Al-Xorazmiy"],
    correctAnswer: 2,
    explanation: "Mirzo Ulug'bek 1424-1428 yillarda Samarqandda buyuk rasadxona qurdirgan va u yerdagi sekstant yordamida yulduzlar jadvalini yaratgan."
  },
  {
    id: 6,
    text: "E = mc² deb nomlanuvchi massa va energiya uyg'unligi formulasini kim fanga taklif etgan?",
    options: ["Isaac Newton", "Albert Einstein", "Nikola Tesla", "Marie Curie"],
    correctAnswer: 1,
    explanation: "Albert Eynshteyn 1905-yilda o'zining nisbiylik nazariyasi doirasida eng mashhur E = mc² formulasini nashr etgan."
  }
];
