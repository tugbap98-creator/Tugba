import {
  Team,
  QuickQuestion,
  DetectiveWordGroup,
  TermItem,
  WheelChallengeItem,
  OddOneOutQuestion,
  SortableWordItem,
  SentenceFillQuestion,
  TrueFalseCard,
  DuelQuestion,
  FinalMysteryCard,
} from '../types';

export const INITIAL_TEAMS: Team[] = [
  {
    id: 'team-red',
    name: 'Kırmızı Kaplanlar',
    color: 'from-rose-500 to-red-600',
    bgGradient: 'bg-gradient-to-br from-rose-500 to-red-600 text-white',
    textColor: 'text-rose-600',
    borderColor: 'border-rose-400',
    score: 0,
    avatar: '🦁',
  },
  {
    id: 'team-blue',
    name: 'Mavi Şimşekler',
    color: 'from-sky-500 to-blue-600',
    bgGradient: 'bg-gradient-to-br from-sky-500 to-blue-600 text-white',
    textColor: 'text-sky-600',
    borderColor: 'border-sky-400',
    score: 0,
    avatar: '⚡',
  },
  {
    id: 'team-green',
    name: 'Yeşil Roketler',
    color: 'from-emerald-500 to-green-600',
    bgGradient: 'bg-gradient-to-br from-emerald-500 to-green-600 text-white',
    textColor: 'text-emerald-600',
    borderColor: 'border-emerald-400',
    score: 0,
    avatar: '🚀',
  },
  {
    id: 'team-yellow',
    name: 'Sarı Yıldızlar',
    color: 'from-amber-400 to-yellow-500',
    bgGradient: 'bg-gradient-to-br from-amber-400 to-yellow-500 text-slate-900',
    textColor: 'text-amber-600',
    borderColor: 'border-amber-400',
    score: 0,
    avatar: '⭐',
  },
];

// SAYFA 1: Hızlı Teşhis (Isınma Turu)
export const ROUND_1_DATA: QuickQuestion[] = [
  {
    id: 1,
    sentence: 'Dedem sobaya birkaç kuru odun attı.',
    highlightedWord: 'kuru',
    correctMeaning: 'gercek',
    explanation: 'Burada "kuru", ıslak olmayan, nemi bulunmayan anlamında yani akla gelen ilk (gerçek) anlamında kullanılmıştır.',
    points: 10,
    tip: 'İpucu: Dokunma duyumuzla hissedebildiğimiz fiziksel bir durum mu?',
  },
  {
    id: 2,
    sentence: 'Yeni gelen öğrenciye herkes çok sıcak davrandı.',
    highlightedWord: 'sıcak',
    correctMeaning: 'mecaz',
    explanation: '"Sıcak" kelimesi ısı anlamından tamamen uzaklaşarak "samimi, sevecen, dostça" anlamında mecaz olarak kullanılmıştır.',
    points: 10,
    tip: 'İpucu: Buradaki sıcaklık derece ile ölçülebilir mi yoksa bir duygu mu?',
  },
  {
    id: 3,
    sentence: 'Öğretmenimiz tahtaya dik bir doğru parçası çizdi.',
    highlightedWord: 'doğru parçası',
    correctMeaning: 'terim',
    explanation: '"Doğru parçası", Matematik ve Geometri dersine ait özel bir kavram olduğu için terim anlamlıdır.',
    points: 10,
    tip: 'İpucu: Bir okul dersine veya bilim dalına ait özel bir terim mi?',
  },
  {
    id: 4,
    sentence: 'Söylediğin bu ağır sözler arkadaşının kalbini kırdı.',
    highlightedWord: 'ağır',
    correctMeaning: 'mecaz',
    explanation: '"Ağır", tartıdaki ağırlık değil; insanı üzen, kırıcı, incitici söz anlamında mecaz olarak kullanılmıştır.',
    points: 10,
    tip: 'İpucu: Bu sözler teraziye konup tartılabilir mi?',
  },
  {
    id: 5,
    sentence: 'Tiyatro oyununun ikinci perdesi birazdan başlayacak.',
    highlightedWord: 'perde',
    correctMeaning: 'terim',
    explanation: '"Perde", tiyatro sanatında bir oyunun ana bölümlerinden her birini ifade eden bir tiyatro terimidir.',
    points: 10,
    tip: 'İpucu: Pencereye takılan tül perde mi, yoksa tiyatro bölümü mü?',
  },
  {
    id: 6,
    sentence: 'Yüksek ateş yüzünden doktora gidip şurup aldık.',
    highlightedWord: 'ateş',
    correctMeaning: 'gercek',
    explanation: '"Ateş", vücut ısısının yükselmesi (hastalık belirtisi) anlamında gerçek anlamında kullanılmıştır.',
    points: 10,
  },
];

// SAYFA 2: Anlam Dedektifi (Aynı Sözcük, Farklı Anlamlar)
export const ROUND_2_DATA: DetectiveWordGroup[] = [
  {
    id: 1,
    word: 'TATLI',
    sentences: [
      {
        text: 'Manavdan aldığımız erikler bal gibi tatlıydı.',
        meaning: 'gercek',
        explanation: 'Tat alma duyumuzla algılanan şekerli tat (Gerçek Anlam).',
      },
      {
        text: 'Bebek uykusunda öyle tatlı gülümsüyordu ki...',
        meaning: 'mecaz',
        explanation: 'Sevimli, cana yakın, hoş duygular uyandıran (Mecaz Anlam).',
      },
      {
        text: 'Yemekten sonra nefis bir fıstıklı tatlı yedik.',
        meaning: 'gercek',
        explanation: 'Şekerle yapılan yiyecek / aş (Gerçek Anlam).',
      },
    ],
  },
  {
    id: 2,
    word: 'KIRMAK',
    sentences: [
      {
        text: 'Top oynarken komşunun camını kaza ile kırdılar.',
        meaning: 'gercek',
        explanation: 'Sert bir cismi parçalamak, tuzla buz etmek (Gerçek Anlam).',
      },
      {
        text: 'Yalan söyleyerek annesinin kalbini çok kırdı.',
        meaning: 'mecaz',
        explanation: 'Gönül incitmek, birini derin üzüntüye boğmak (Mecaz Anlam).',
      },
      {
        text: 'Törende rüzgâr bayrağın asılı olduğu dalı kırdı.',
        meaning: 'gercek',
        explanation: 'Ağaç dalının fiziksel olarak kopması/kırılması (Gerçek Anlam).',
      },
    ],
  },
  {
    id: 3,
    word: 'BURUN',
    sentences: [
      {
        text: 'Çocuk soğuktan kızaran burnunu atkısıyla örttü.',
        meaning: 'gercek',
        explanation: 'Yüzümüzde bulunan koku alma organı (Gerçek Anlam).',
      },
      {
        text: 'Yeni aldığı oyuncağıyla herkese burun kıvırdı.',
        meaning: 'mecaz',
        explanation: 'Küçümsemek, beğenmemek, önemsememek (Mecaz Anlam).',
      },
      {
        text: 'Gemi fırtınada kayalık burnu güçlükle aştı.',
        meaning: 'terim',
        explanation: 'Coğrafyada karanın denize doğru uzanmış sivri ucu (Coğrafya Terimi).',
      },
    ],
  },
  {
    id: 4,
    word: 'PARLAK',
    sentences: [
      {
        text: 'Gece gökyüzünde parlak bir yıldız parıldıyordu.',
        meaning: 'gercek',
        explanation: 'Çok ışık saçan, göz alıcı ışıklı (Gerçek Anlam).',
      },
      {
        text: 'Çok çalışkan bir öğrenciydi, parlak bir geleceği vardı.',
        meaning: 'mecaz',
        explanation: 'Başarılı, umut verici, güzel gelecek (Mecaz Anlam).',
      },
      {
        text: 'Temizlenen aynanın yüzeyi son derece parlaktı.',
        meaning: 'gercek',
        explanation: 'Işığı iyi yansıtan, pırıl pırıl (Gerçek Anlam).',
      },
    ],
  },
];

// SAYFA 3: Terim Avcısı (Ders ve Alan Eşleştirme)
export const ROUND_3_DATA: TermItem[] = [
  {
    id: 1,
    term: 'Açı',
    field: 'Matematik',
    sentence: 'Öğretmenimiz gönye yardımıyla 90 derecelik bir dik açı çizdi.',
    explanation: 'Açı, başlangıç noktaları aynı olan iki ışının birleşiminden oluşan geometrik kavramdır.',
  },
  {
    id: 2,
    term: 'Fosil',
    field: 'Fen Bilimleri',
    sentence: 'Arkeologlar kayaç tabakasında milyonlarca yıllık bir balık fosili buldular.',
    explanation: 'Fosil, geçmiş jeolojik dönemlerden kalan canlı kalıntısıdır (Fen Bilimleri terimi).',
  },
  {
    id: 3,
    term: 'Sol Anahtarı',
    field: 'Müzik',
    sentence: 'Müzik öğretmenimiz notaları yazmadan önce portenin başına sol anahtarı çizdi.',
    explanation: 'Sol anahtarı, müzik yazısında nota çizgilerinin adlandırılmasını sağlayan temel müzik işaretidir.',
  },
  {
    id: 4,
    term: 'Özne',
    field: 'Türkçe',
    sentence: '"Ali kitap okuyor." cümlesinde işi yapan "Ali" sözcüğü öznedir.',
    explanation: 'Özne, Türkçede yüklemin bildirdiği işi yapan veya durumu karşılayan temel ögedir (Dil Bilgisi).',
  },
  {
    id: 5,
    term: 'Penaltı',
    field: 'Spor',
    sentence: 'Hakem, ceza sahası içindeki müdahale sonucunda penaltı kararı verdi.',
    explanation: 'Penaltı, futbolda ceza sahası içindeki kusurlu hareketlerde verilen doğrudan ceza vuruşudur.',
  },
  {
    id: 6,
    term: 'Kostüm',
    field: 'Tiyatro',
    sentence: 'Tiyatro kulübü öğrencileri oyun için tarihi kıyafetlerden oluşan kostümler giydi.',
    explanation: 'Kostüm, tiyatro ve sinemada oyuncuların role uygun olarak giydikleri kıyafetlerin tümüdür.',
  },
  {
    id: 7,
    term: 'Ölçek',
    field: 'Coğrafya',
    sentence: 'Türkiye haritasının altındaki ölçeğe bakarak iki şehir arasındaki uzaklığı hesapladık.',
    explanation: 'Ölçek, haritalardaki küçültme oranını gösteren coğrafya terimidir.',
  },
  {
    id: 8,
    term: 'Kesir',
    field: 'Matematik',
    sentence: 'Bir bütünün eş parçalarından birini veya birkaçını gösteren sayılara kesir denir.',
    explanation: 'Kesir, pay ve paydadan oluşan matematiksel sayı gösterimidir.',
  },
];

// SAYFA 4: Çarkıfelek & Hızlı Cevap
export const ROUND_4_DATA: WheelChallengeItem[] = [
  {
    id: 1,
    word: 'IŞIK',
    sentence: 'Tavandaki lamba odaya bembeyaz bir ışık saçıyordu.',
    options: [
      { label: 'Gerçek Anlam', value: 'gercek' },
      { label: 'Mecaz Anlam', value: 'mecaz' },
      { label: 'Terim Anlam', value: 'terim' },
    ],
    correctMeaning: 'gercek',
    explanation: 'Cisimleri görmemizi sağlayan fiziksel ışıma (Gerçek Anlam).',
    bonusPoints: 20,
  },
  {
    id: 2,
    word: 'GÖLGE',
    sentence: 'Onun başarıları diğer arkadaşlarının üzerine gölge düşürdü.',
    options: [
      { label: 'Gerçek Anlam', value: 'gercek' },
      { label: 'Mecaz Anlam', value: 'mecaz' },
      { label: 'Terim Anlam', value: 'terim' },
    ],
    correctMeaning: 'mecaz',
    explanation: 'Değerini azaltmak, ikinci plana atmak anlamında mecazdır.',
    bonusPoints: 25,
  },
  {
    id: 3,
    word: 'KÖK',
    sentence: 'Türkçe dersinde "kitaplık" sözcüğünün kökünün "kitap" olduğunu öğrendik.',
    options: [
      { label: 'Gerçek Anlam', value: 'gercek' },
      { label: 'Mecaz Anlam', value: 'mecaz' },
      { label: 'Terim Anlam', value: 'terim' },
    ],
    correctMeaning: 'terim',
    explanation: 'Sözcüğün anlamlı en küçük parçası (Dil Bilgisi / Türkçe Terimi).',
    bonusPoints: 30,
  },
  {
    id: 4,
    word: 'AÇILMAK',
    sentence: 'Zavallı kedi karnı doyup sıcacık sütü içince hemen açıldı.',
    options: [
      { label: 'Gerçek Anlam', value: 'gercek' },
      { label: 'Mecaz Anlam', value: 'mecaz' },
      { label: 'Terim Anlam', value: 'terim' },
    ],
    correctMeaning: 'mecaz',
    explanation: 'Canlanmak, neşelenmek, kendine gelmek (Mecaz Anlam).',
    bonusPoints: 20,
  },
  {
    id: 5,
    word: 'NOT',
    sentence: 'Müzik dersinde do, re, mi notalarını sırasıyla okuduk.',
    options: [
      { label: 'Gerçek Anlam', value: 'gercek' },
      { label: 'Mecaz Anlam', value: 'mecaz' },
      { label: 'Terim Anlam', value: 'terim' },
    ],
    correctMeaning: 'terim',
    explanation: 'Müzik seslerini gösteren işaret (Müzik Terimi).',
    bonusPoints: 25,
  },
  {
    id: 6,
    word: 'DERİN',
    sentence: 'Yüzme bilmeyenler derin sulara girmemelidir.',
    options: [
      { label: 'Gerçek Anlam', value: 'gercek' },
      { label: 'Mecaz Anlam', value: 'mecaz' },
      { label: 'Terim Anlam', value: 'terim' },
    ],
    correctMeaning: 'gercek',
    explanation: 'Dibi yüzeyden uzak olan su veya çukur (Gerçek Anlam).',
    bonusPoints: 15,
  },
];

// SAYFA 5: Hangisi Farklı? (Odd One Out)
export const ROUND_5_DATA: OddOneOutQuestion[] = [
  {
    id: 1,
    title: 'Aşağıdaki cümlelerde geçen "TATLI" kelimesinin anlam özelliklerine dikkat ediniz. Hangisi anlam türü bakımından diğerlerinden FARKLIDIR?',
    options: [
      { id: 'A', text: 'Pazardan aldığımız portakallar bal gibi tatlıydı.', word: 'tatlı', meaning: 'gercek' },
      { id: 'B', text: 'Öğretmenimiz tatlı diliyle hepimizi motive etti.', word: 'tatlı', meaning: 'mecaz' },
      { id: 'C', text: 'Küçük kız tatlı bir tebessümle bize el salladı.', word: 'tatlı', meaning: 'mecaz' },
      { id: 'D', text: 'Çocuk öyle tatlı konuşuyordu ki herkes hayran kaldı.', word: 'tatlı', meaning: 'mecaz' },
    ],
    correctOptionId: 'A',
    explanation: 'B, C ve D seçeneklerinde "tatlı" sözcüğü mecaz anlamda ("sevimli, hoş, etkileyici") kullanılmıştır. A seçeneğinde ise dille algılanan gerçek anlamdadır.',
    points: 20,
  },
  {
    id: 2,
    title: 'Aşağıdaki cümlelerin üçünde "TERİM ANLAM" kullanılmıştır. Hangisinde TERİM ANLAM YOKTUR?',
    options: [
      { id: 'A', text: 'Hakem faul yapan oyuncuya sarı kart gösterdi.', word: 'faul', meaning: 'terim' },
      { id: 'B', text: 'Üçgenin iç açıları toplamı 180 derecedir.', word: 'üçgen / açı', meaning: 'terim' },
      { id: 'C', text: 'Güneş battıktan sonra hava birden soğudu.', word: 'soğudu', meaning: 'gercek' },
      { id: 'D', text: 'Cümledeki eş sesli kelimeleri kırmızı kalemle işaretledik.', word: 'eş sesli', meaning: 'terim' },
    ],
    correctOptionId: 'C',
    explanation: 'A (Futbol), B (Matematik) ve D (Türkçe) terim anlam içerir. C seçeneğinde sadece gerçek anlamlı kelimeler yer alır.',
    points: 20,
  },
  {
    id: 3,
    title: 'Aşağıdaki cümlelerin üçünde altı çizili kelime "GERÇEK ANLAM", birinde "MECAZ ANLAM"dır. Mecaz olanı bulunuz!',
    options: [
      { id: 'A', text: 'Bahçedeki kuru yaprakları tırmıkla topladık.', word: 'kuru', meaning: 'gercek' },
      { id: 'B', text: 'Karanlıkta yolumuzu el feneriyle aydınlattık.', word: 'aydınlattık', meaning: 'gercek' },
      { id: 'C', text: 'Toplantıda arkadaşlarına karşı çok soğuk davrandı.', word: 'soğuk', meaning: 'mecaz' },
      { id: 'D', text: 'Çantasındaki ağır kitapları masaya bıraktı.', word: 'ağır', meaning: 'gercek' },
    ],
    correctOptionId: 'C',
    explanation: 'A, B ve D seçeneklerinde sözcükler fiziksel gerçek anlamlarındadır. C seçeneğindeki "soğuk", "ilgisiz, mesafeli" anlamında mecazdır.',
    points: 20,
  },
  {
    id: 4,
    title: 'Aşağıdaki cümlelerde geçen "BURUN" kelimelerinden hangisi "COĞRAFYA TERİMİ" olarak kullanılmıştır?',
    options: [
      { id: 'A', text: 'Çocuğun burnu kanayınca hemşire pamuk getirdi.', word: 'burun', meaning: 'gercek' },
      { id: 'B', text: 'Yaptığı resme herkes burun kıvırıp geçti.', word: 'burun', meaning: 'mecaz' },
      { id: 'C', text: 'Balıkçı tekneleri fırtınada İnceburun fenerine sığındı.', word: 'İnceburun', meaning: 'terim' },
      { id: 'D', text: 'Kibirli insanlar her şeye burunlarını sokarlar.', word: 'burun', meaning: 'mecaz' },
    ],
    correctOptionId: 'C',
    explanation: 'Karanın denize doğru sivrilmiş çıkıntısı bir coğrafya terimidir (İnceburun).',
    points: 20,
  },
];

// SAYFA 6: Kelime Sepeti (Sürükle-Bırak veya Tıkla-Sınıflandır)
export const ROUND_6_DATA: SortableWordItem[] = [
  {
    id: 1,
    text: 'Sıcak Çorba',
    sentence: 'Hasta olunca annem sıcak bir mercimek çorbası yaptı.',
    correctCategory: 'gercek',
    explanation: 'Yüksek ısılı çorba (Gerçek Anlam).',
  },
  {
    id: 2,
    text: 'Sıcak Karşılama',
    sentence: 'Köydeki teyzemiz bizi çok sıcak karşıladı.',
    correctCategory: 'mecaz',
    explanation: 'Samimi ve içten ilgi (Mecaz Anlam).',
  },
  {
    id: 3,
    text: 'Mıknatısın Kutupları',
    sentence: 'Mıknatısın zıt kutupları birbirini çeker, aynı kutupları iter.',
    correctCategory: 'terim',
    explanation: 'Fen Bilimleri ve Fizik dersi terimi (Terim Anlam).',
  },
  {
    id: 4,
    text: 'Ağır Taş',
    sentence: 'Bahçedeki ağır taşı iki kişi zor kaldırdık.',
    correctCategory: 'gercek',
    explanation: 'Kütlesi fazla olan nesne (Gerçek Anlam).',
  },
  {
    id: 5,
    text: 'Ağır Sorumluluk',
    sentence: 'Sınıf başkanlığı yapmak ağır bir sorumluluktur.',
    correctCategory: 'mecaz',
    explanation: 'Yerine getirilmesi güç, zahmetli görev (Mecaz Anlam).',
  },
  {
    id: 6,
    text: 'Nota ve Porte',
    sentence: 'Müzik defterimize beş çizgiden oluşan porte çizdik.',
    correctCategory: 'terim',
    explanation: 'Müzik sanatı terimi (Terim Anlam).',
  },
  {
    id: 7,
    text: 'Kırık Vazo',
    sentence: 'Yere düşen porselen vazo kırık parçalara ayrıldı.',
    correctCategory: 'gercek',
    explanation: 'Fiziksel olarak parçalanmış eşya (Gerçek Anlam).',
  },
  {
    id: 8,
    text: 'Kırık Kalp',
    sentence: 'Özür dilemezsen kırık kalpleri tamir edemezsin.',
    correctCategory: 'mecaz',
    explanation: 'İncinmiş, üzülmüş duygu durumu (Mecaz Anlam).',
  },
  {
    id: 9,
    text: 'Doğal Sayılar',
    sentence: 'Sıfırdan başlayıp sonsuza giden sayılara doğal sayılar denir.',
    correctCategory: 'terim',
    explanation: 'Matematik dersi temel terimi (Terim Anlam).',
  },
];

// SAYFA 7: Cümle Tamamlama (Boşluk Doldurma)
export const ROUND_7_DATA: SentenceFillQuestion[] = [
  {
    id: 1,
    prefix: 'Arkadaşının başarısını görünce sevinçten',
    suffix: 'uçtu.',
    targetMeaning: 'mecaz',
    meaningLabel: 'Mecaz Anlam',
    choices: [
      { word: 'göklere', isCorrect: true, resultingMeaning: 'mecaz', feedback: '"Göklere uçmak", çok aşırı sevinmek anlamında mecazdır.' },
      { word: 'uçakla', isCorrect: false, resultingMeaning: 'gercek', feedback: 'Uçakla uçmak gerçek anlam oluşturur.' },
      { word: 'kuş gibi', isCorrect: false, resultingMeaning: 'gercek', feedback: 'Kanat çırpmak benzetmesidir.' },
    ],
    explanation: '"Göklere uçmak" deyimi çok büyük bir sevinci mecaz yoluyla anlatır.',
    points: 15,
  },
  {
    id: 2,
    prefix: 'Geometri dersinde öğretmenimiz tahtaya üç kenarı olan bir',
    suffix: 'çizdi.',
    targetMeaning: 'terim',
    meaningLabel: 'Terim Anlam',
    choices: [
      { word: 'üçgen', isCorrect: true, resultingMeaning: 'terim', feedback: 'Üçgen, geometri ve matematik biliminin temel bir terimidir.' },
      { word: 'manzara', isCorrect: false, resultingMeaning: 'gercek', feedback: 'Manzara günlük dilde genel bir sözcüktür.' },
      { word: 'çizgi film', isCorrect: false, resultingMeaning: 'gercek', feedback: 'Çizgi film genel bir eğlence kavramıdır.' },
    ],
    explanation: 'Üçgen, matematik ve geometriye ait özel bir terimdir.',
    points: 15,
  },
  {
    id: 3,
    prefix: 'Sınavdan düşük not alınca hevesi tamamen',
    suffix: '.',
    targetMeaning: 'mecaz',
    meaningLabel: 'Mecaz Anlam',
    choices: [
      { word: 'kırıldı', isCorrect: true, resultingMeaning: 'mecaz', feedback: '"Hevesi kırılmak", isteğini ve moralini kaybetmek anlamında mecazdır.' },
      { word: 'silindi', isCorrect: false, resultingMeaning: 'mecaz', feedback: 'Kalıp ifade hevesin kırılmasıdır.' },
      { word: 'döküldü', isCorrect: false, resultingMeaning: 'mecaz', feedback: 'Dökülmek buraya tam uymaz.' },
    ],
    explanation: 'Heves fiziksel bir nesne olmadığı için "kırılması" mecaz anlam taşır.',
    points: 15,
  },
  {
    id: 4,
    prefix: 'Fen Bilimleri dersinde bitkilerin yapraklarıyla',
    suffix: 'yaptığını öğrendik.',
    targetMeaning: 'terim',
    meaningLabel: 'Terim Anlam',
    choices: [
      { word: 'fotosentez', isCorrect: true, resultingMeaning: 'terim', feedback: 'Fotosentez, biyoloji ve fen bilimlerine ait bilimsel bir terimdir.' },
      { word: 'yemek', isCorrect: false, resultingMeaning: 'gercek', feedback: 'Yemek günlük dilde kullanılan genel bir kelimedir.' },
      { word: 'dans', isCorrect: false, resultingMeaning: 'mecaz', feedback: 'Yaprakların dans etmesi mecazdır.' },
    ],
    explanation: 'Fotosentez, fen bilimlerine özgü bilimsel bir terimdir.',
    points: 15,
  },
];

// SAYFA 8: Doğru mu Yanlış mı? (Hızlı Karar Kartları)
export const ROUND_8_DATA: TrueFalseCard[] = [
  {
    id: 1,
    statement: '"Sert rüzgâr ağacın dallarını salladı." cümlesindeki "sert" kelimesi MECAZ anlamlıdır.',
    exampleSentence: 'Sert rüzgâr ağacın dallarını salladı.',
    claimedType: 'mecaz',
    claimedTypeLabel: 'Mecaz Anlam',
    actualType: 'gercek',
    isClaimCorrect: false,
    explanation: 'YANLIŞ! Buradaki "sert", rüzgârın şiddetli, kuvvetli esmesi anlamında gerçek anlamıyla kullanılmıştır (Dokunma/hissetme duyusu).',
    points: 15,
  },
  {
    id: 2,
    statement: '"Cümle sonuna nokta konur." cümlesindeki "nokta" kelimesi TÜRKÇE DERSİ TERİMİDİR.',
    exampleSentence: 'Cümle sonuna nokta konur.',
    claimedType: 'terim',
    claimedTypeLabel: 'Terim Anlam',
    actualType: 'terim',
    isClaimCorrect: true,
    explanation: 'DOĞRU! Nokta, dil bilgisi ve noktalama işaretleri alanında kullanılan özel bir terimdir.',
    points: 15,
  },
  {
    id: 3,
    statement: '"Bana bu kadar soğuk davranmana çok üzüldüm." cümlesindeki "soğuk" kelimesi GERÇEK anlamlıdır.',
    exampleSentence: 'Bana bu kadar soğuk davranmana çok üzüldüm.',
    claimedType: 'gercek',
    claimedTypeLabel: 'Gerçek Anlam',
    actualType: 'mecaz',
    isClaimCorrect: false,
    explanation: 'YANLIŞ! Buradaki soğuk, ısı derecesi değil; samimiyetsiz, ilgisiz ve mesafeli davranmak anlamında MECAZDIR.',
    points: 15,
  },
  {
    id: 4,
    statement: '"Dünya, Güneş\'in etrafında elips şeklinde bir yörüngede döner." cümlesindeki "yörünge" bir FEN VE UZAY BİLİMLERİ TERİMİDİR.',
    exampleSentence: 'Dünya, Güneş\'in etrafında elips şeklinde bir yörüngede döner.',
    claimedType: 'terim',
    claimedTypeLabel: 'Terim Anlam',
    actualType: 'terim',
    isClaimCorrect: true,
    explanation: 'DOĞRU! Yörünge, astronomi ve gök bilimine ait özel bir terimdir.',
    points: 15,
  },
  {
    id: 5,
    statement: '"Karanlık düşüncelerinden bir an önce kurtulmalısın." cümlesindeki "karanlık" kelimesi MECAZ anlamlıdır.',
    exampleSentence: 'Karanlık düşüncelerinden bir an önce kurtulmalısın.',
    claimedType: 'mecaz',
    claimedTypeLabel: 'Mecaz Anlam',
    actualType: 'mecaz',
    isClaimCorrect: true,
    explanation: 'DOĞRU! Buradaki karanlık, ışıksız ortam değil; karamsar, kötü, olumsuz düşünce anlamında MECAZDIR.',
    points: 15,
  },
];

// SAYFA 9: 2X Şampiyonluk Düellosu (Zorlu Sorular)
export const ROUND_9_DATA: DuelQuestion[] = [
  {
    id: 1,
    questionText: 'Aşağıdaki cümlelerin hangisinde altı çizili sözcük MECAZ anlamıyla kullanılmıştır?',
    contextText: '"Boş" kelimesinin farklı cümlelerdeki kullanımları:',
    options: [
      { id: 'A', text: 'A) Masadaki boş su bardağını mutfağa götürdü.', isCorrect: false },
      { id: 'B', text: 'B) Otoparkta arabasını park edecek boş bir yer bulamadı.', isCorrect: false },
      { id: 'C', text: 'C) Boş sözlerle vaktimizi boşa harcama.', isCorrect: true },
      { id: 'D', text: 'D) Çantasındaki boş kutuyu çöpe attı.', isCorrect: false },
    ],
    correctMeaning: 'mecaz',
    explanation: 'C seçeneğindeki "boş söz", yararsız, anlamsız, faydasız söz anlamında mecazdır. Diğerlerinde ise içi dolu olmayan fiziksel anlamdadır.',
    points: 40,
    is2XBonus: true,
  },
  {
    id: 2,
    questionText: 'Hangi seçenekteki sözcük çiftinin her ikisi de "TERİM ANLAM" taşımaktadır?',
    options: [
      { id: 'A', text: 'A) Sevgi - Dostluk', isCorrect: false },
      { id: 'B', text: 'B) Hipotenüs - Fotosentez', isCorrect: true },
      { id: 'C', text: 'C) Aydınlık - Ağır', isCorrect: false },
      { id: 'D', text: 'D) Sıcak - Tatlı', isCorrect: false },
    ],
    correctMeaning: 'terim',
    explanation: '"Hipotenüs" Matematik / Geometri terimi, "Fotosentez" ise Fen Bilimleri / Biyoloji terimidir. Her ikisi de bilimsel terimdir.',
    points: 40,
    is2XBonus: true,
  },
  {
    id: 3,
    questionText: '"Göz" sözcüğü aşağıdaki cümlelerin hangisinde "GERÇEK ANLAM" dışında (Mecaz veya Yan Anlam) kullanılmıştır?',
    options: [
      { id: 'A', text: 'A) Toz kaçan gözünü bol suyla yıkadı.', isCorrect: false },
      { id: 'B', text: 'B) Göz doktoru görme muayenesi yaptı.', isCorrect: false },
      { id: 'C', text: 'C) Masanın çekmece gözünden silgisini çıkardı.', isCorrect: true },
      { id: 'D', text: 'D) Mavi gözlü sevimli bir kedisi vardı.', isCorrect: false },
    ],
    correctMeaning: 'mecaz',
    explanation: 'Masanın çekmece gözü, görme organı olan gözden esinlenerek türetilmiş yan/aktarma anlamdır (Temel gerçek anlamı dışındadır).',
    points: 40,
    is2XBonus: true,
  },
  {
    id: 4,
    questionText: 'Aşağıdaki atasözlerinin hangisinde "MECAZ ANLAMLI" bir anlatım YOKTUR (tamamen gerçek anlamlıdır)?',
    options: [
      { id: 'A', text: 'A) Tatlı dil yılanı deliğinden çıkarır.', isCorrect: false },
      { id: 'B', text: 'B) Bugünün işini yarına bırakma.', isCorrect: true },
      { id: 'C', text: 'C) Ağaç yaşken eğilir.', isCorrect: false },
      { id: 'D', text: 'D) Damlaya damlaya göl olur.', isCorrect: false },
    ],
    correctMeaning: 'gercek',
    explanation: '"Bugünün işini yarına bırakma" atasözündeki bütün kelimeler ilk akla gelen gerçek anlamlarıyla doğrudan öğüt verir.',
    points: 40,
    is2XBonus: true,
  },
];

// SAYFA 10: Büyük Final Gizemli Kartlar
export const ROUND_10_DATA: FinalMysteryCard[] = [
  {
    id: 1,
    title: 'Gizemli Sandık 1: "AYDINLIK"',
    clue: 'İpucu: "Onun gibi aydınlık fikirli insanlara ülkemizin çok ihtiyacı var."',
    sentence: 'Onun gibi aydınlık fikirli insanlara ülkemizin çok ihtiyacı var.',
    word: 'aydınlık',
    meaning: 'mecaz',
    points: 30,
    explanation: '"Aydınlık fikir", ışıklı ortam değil; ileri görüşlü, çağdaş, aydın anlamında mecazdır.',
  },
  {
    id: 2,
    title: 'Gizemli Sandık 2: "METEORİT / GÖK TAŞI"',
    clue: 'İpucu: "Fen laboratuvarında uzaydan düşen bir gök taşı parçasını inceledik."',
    sentence: 'Fen laboratuvarında uzaydan düşen bir gök taşı parçasını inceledik.',
    word: 'gök taşı',
    meaning: 'terim',
    points: 30,
    explanation: '"Gök taşı", Astronomi ve Fen Bilimleri alanına ait bir terimdir.',
  },
  {
    id: 3,
    title: 'Gizemli Sandık 3: "ERİMEK"',
    clue: 'İpucu: "Öğretmenin o güzel sözlerini duyunca adeta yağlarım eridi."',
    sentence: 'Öğretmenin o güzel sözlerini duyunca adeta yağlarım eridi.',
    word: 'eridi',
    meaning: 'mecaz',
    points: 30,
    explanation: '"Yağları erimek", çok mutlu ve gururlu olmak anlamında deyimleşmiş bir mecazdır.',
  },
  {
    id: 4,
    title: 'Gizemli Sandık 4: "KÖK VE EK"',
    clue: 'İpucu: "Türkçe sınavında kelimelerin yapım eklerini doğru gösterdik."',
    sentence: 'Türkçe sınavında kelimelerin yapım eklerini doğru gösterdik.',
    word: 'yapım eki',
    meaning: 'terim',
    points: 30,
    explanation: '"Yapım eki", Türkçe Dil Bilgisi dersine ait temel bir terimdir.',
  },
];

// Pedagojik Konu Anlatımı ve Öğretmen İpuçları
export const PEDAGOGICAL_GUIDE = {
  title: '4. Sınıf Türkçe Anlam Bilgisi Rehberi (TDK Kurallarına Uygun)',
  categories: [
    {
      name: 'Gerçek Anlam (Temel Anlam)',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      icon: '🌱',
      definition: 'Bir kelimenin söylendiğinde akla gelen ilk ve temel anlamına, sözlükteki 1. anlamına denir. Beş duyumuzla doğrudan algılayabildiğimiz durumları kapsar.',
      examples: [
        'Soğuk su içince boğazı ağrıdı. (Isı derecesi)',
        'Çantasındaki ağır kitapları taşıyamadı. (Kütle/Tartı)',
        'Kuru odunlar sobada hemen yandı. (Islak olmayan)',
      ],
      ruleTip: 'Öğrenci Kuralı: "Gözümü kapattığımda ilk aklıma gelen fiziksel şey bu mu?"',
    },
    {
      name: 'Mecaz Anlam (Değişmece Anlam)',
      badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
      icon: '✨',
      definition: 'Bir kelimenin gerçek anlamından tamamen uzaklaşarak kazandığı yeni, soyut, benzetmeli veya duygusal anlama mecaz anlam denir. Genellikle deyimlerde sıkça görülür.',
      examples: [
        'Bize karşı çok soğuk davrandı. (İlgisiz, mesafeli)',
        'Ağır sözleriyle arkadaşını çok üzdü. (Kırıcı, incitici)',
        'Sınavı kazanınca sevinçten havalara uçtu. (Çok sevinmek)',
      ],
      ruleTip: 'Öğrenci Kuralı: "Bu kelime gerçekte elle tutulup gözle görülebilir mi, yoksa bir duygu/benzetme mi?"',
    },
    {
      name: 'Terim Anlam (Özel Alan Anlamı)',
      badgeColor: 'bg-sky-100 text-sky-800 border-sky-300',
      icon: '🔬',
      definition: 'Bilim, sanat, spor, meslek veya ders konularına (Matematik, Türkçe, Fen, Müzik, Tiyatro, Futbol vb.) özgü kavramları karşılayan sözcüklerdir.',
      examples: [
        'Matematik: Açı, üçgen, kesir, basamak, doğru parçası',
        'Müzik: Nota, porte, sol anahtarı, melodi, akor',
        'Fen Bilimleri: Fosil, kayaç, fotosentez, yörünge, mıknatıs',
        'Tiyatro: Sahne, dekor, suflör, perde, kostüm',
        'Türkçe: Özne, yüklem, eş anlam, yapım eki, noktalama',
        'Spor: Korner, penaltı, smaç, ofsayt, servis',
      ],
      ruleTip: 'Öğrenci Kuralı: "Bu kelimeyi hangi dersin kitabında ya da hangi sporda duyarız?"',
    },
  ],
};
