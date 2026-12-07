const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

export const HOTEL = {
  name: "Сарнай",
  fullName: "Сарнай Бутик Отель",
  tagline: "Улаанбаатарын төвд орших нам гүм орогнол",
  address: "Жуулчны гудамж 12, Сүхбаатарын талбай, Улаанбаатар 15160",
  phone: "+976 7011 2233",
  email: "stay@sarnaihotel.mn",
  hours: "Ресепшн 24/7 · Орох 14:00 · Гарах 12:00",
  mapsUrl: "https://maps.google.com/?q=Sukhbaatar+Square+Ulaanbaatar",
};

export const IMAGES = {
  lobby: "/images/lobby.jpg",
  deluxe: "/images/deluxe.jpg",
  suite: "/images/suite.jpg",
  twin: "/images/twin.jpg",
  family: "/images/family.jpg",
  detail: "/images/detail.jpg",
  rooftop: "/images/rooftop.jpg",
  breakfast: "/images/breakfast.jpg",
};

export const AMENITIES = [
  { icon: "Coffee", title: "Өглөөний цай", text: "07:00–11:00, таны өрөөнд ч хүргэнэ." },
  { icon: "Wifi", title: "Өндөр хурдны Wi-Fi", text: "Бүх өрөө болон лоббид үнэгүй." },
  { icon: "Wine", title: "Дээврийн бар", text: "18:00–00:00, хотын гэрэл харагдана." },
  { icon: "Bell", title: "Консьерж", text: "24/7, такси, тасалбар, ширээ захиалга." },
  { icon: "Car", title: "Хаалттай зогсоол", text: "Урьдчилан захиалах шаардлагатай." },
  { icon: "Dumbbell", title: "Фитнесс өрөө", text: "05:00–23:00, өрөөний түлхүүрээр." },
];

export const GALLERY = [
  { src: IMAGES.lobby, caption: "Лобби, оройн 20:00" },
  { src: IMAGES.rooftop, caption: "Дээврийн барын оройн гэрэл" },
  { src: IMAGES.breakfast, caption: "Өглөөний цай" },
  { src: IMAGES.detail, caption: "Амралтын өрөөний дулаан гэрэл" },
  { src: IMAGES.suite, caption: "Сюитийн зочны өрөө" },
  { src: IMAGES.family, caption: "Дээврийн өрөө" },
];

export const REVIEWS = [
  {
    quote:
      "Өрөө бүр чимээгүй, гэрэл нь яг зөв унадаг. Талбай руу алхах зам богино байсан.",
    name: "А. Саран",
    city: "Улаанбаатар",
  },
  {
    quote:
      "Өглөөний цайгаа дээвэр дээр идэх нь хотын хамгийн сайхан эхлэл байлаа.",
    name: "Т. Билгүүн",
    city: "Сөүл",
  },
  {
    quote:
      "Үйлчилгээ нь тайван, хэт их анхаарал татахгүй. Яг хэрэгтэй зүйл.",
    name: "М. Энхжин",
    city: "Берлин",
  },
];

export const NEIGHBOURS = [
  { name: "Номын кафе", time: "3 мин", note: "Шинэ ном, чимээгүй булан" },
  { name: "Галерей 12", time: "5 мин", note: "Орон нутгийн зураачдын үзэсгэлэн" },
  { name: "Талбайн зах", time: "7 мин", note: "Өглөөний кофе, жимс" },
  { name: "Үндэсний театр", time: "9 мин", note: "Оройн тоглолт" },
  { name: "Дээврийн бар", time: "0 мин", note: "Зөвхөн зочдод" },
];

export const SAMPLE_ROOMS = [
  {
    id: "sample-1",
    slug: "deluxe",
    name: "Делюкс",
    short_description: "Гантиг угаалгын өрөө, хүрэл гэрэлтүүлэг, талбай руу харсан цонх.",
    price_per_night: 420000,
    capacity: 2,
    bed: "King ор",
    size_sqm: 24,
    image: IMAGES.deluxe,
    images: [IMAGES.deluxe, IMAGES.detail],
    amenities: ["Өглөөний цай", "Wi-Fi", "Мини бар", "Халаалттай шал"],
  },
  {
    id: "sample-2",
    slug: "suite",
    name: "Бутик Сюит",
    short_description: "Тусдаа зочны өрөө, булангийн цонх, хотын гэрэлт харагдац.",
    price_per_night: 680000,
    capacity: 2,
    bed: "King ор + зочны буйдан",
    size_sqm: 42,
    image: IMAGES.suite,
    images: [IMAGES.suite, IMAGES.rooftop],
    amenities: ["Өглөөний цай", "Wi-Fi", "Дээврийн бар", "Угаалгын үйлчилгээ"],
  },
  {
    id: "sample-3",
    slug: "twin",
    name: "Ихэр өрөө",
    short_description: "Хоёр тусдаа ор, ажлын ширээ, нам гүм дотоод хажуу.",
    price_per_night: 380000,
    capacity: 2,
    bed: "2 дан ор",
    size_sqm: 22,
    image: IMAGES.twin,
    images: [IMAGES.twin, IMAGES.breakfast],
    amenities: ["Өглөөний цай", "Wi-Fi", "Ажлын ширээ"],
  },
  {
    id: "sample-4",
    slug: "family-loft",
    name: "Гэр бүлийн дээврийн өрөө",
    short_description: "Налуу тааз, өндөр цонх, хүүхдэд зориулсан буйдан.",
    price_per_night: 520000,
    capacity: 4,
    bed: "Double ор + буйдан",
    size_sqm: 34,
    image: IMAGES.family,
    images: [IMAGES.family, IMAGES.lobby],
    amenities: ["Өглөөний цай", "Wi-Fi", "Хүүхдийн ор", "Дээврийн террас"],
  },
];