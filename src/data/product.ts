import type { FaqItem, Product, ProductColor, SpecRow } from '../types'

export const PRODUCT_COLORS_UK: ProductColor[] = [
  {
    id: 'graphite',
    label: 'Графіт',
    hex: '#57585c',
    image: 'assets/img/photo-f146147340.webp',
    srcSet:
      'assets/img/photo-f146147340-960.webp 960w, assets/img/photo-f146147340.webp 1280w',
    width: 1280,
    height: 1910,
    alt: 'Худі MIST у відтінку графіт, вільний крій із капюшоном',
  },
  {
    id: 'black',
    label: 'Чорний',
    hex: '#19191b',
    image: 'assets/img/photo-f146147354.webp',
    srcSet:
      'assets/img/photo-f146147354-960.webp 960w, assets/img/photo-f146147354.webp 1280w',
    width: 1280,
    height: 1910,
    alt: 'Чорне худі з щільним капюшоном крупним планом',
  },
  {
    id: 'olive',
    label: 'Олива',
    hex: '#465140',
    image: 'assets/img/photo-f61697262.webp',
    srcSet:
      'assets/img/photo-f61697262-960.webp 960w, assets/img/photo-f61697262.webp 1280w',
    width: 1280,
    height: 853,
    alt: 'Оливковий верх із сірим капюшоном біля туманної води',
  },
  {
    id: 'sand',
    label: 'Пісочний',
    hex: '#c3b8a5',
    image: 'assets/img/photo-f146147340.webp',
    srcSet:
      'assets/img/photo-f146147340-960.webp 960w, assets/img/photo-f146147340.webp 1280w',
    width: 1280,
    height: 1910,
    alt: 'Худі MIST вільного крою, світлий відтінок',
  },
]

export const PRODUCT_COLORS_EN: ProductColor[] = [
  {
    id: 'graphite',
    label: 'Graphite',
    hex: '#57585c',
    image: 'assets/img/photo-f146147340.webp',
    srcSet:
      'assets/img/photo-f146147340-960.webp 960w, assets/img/photo-f146147340.webp 1280w',
    width: 1280,
    height: 1910,
    alt: 'MIST oversize hoodie in graphite with relaxed hood and drawstrings',
  },
  {
    id: 'black',
    label: 'Black',
    hex: '#19191b',
    image: 'assets/img/photo-f146147354.webp',
    srcSet:
      'assets/img/photo-f146147354-960.webp 960w, assets/img/photo-f146147354.webp 1280w',
    width: 1280,
    height: 1910,
    alt: 'Black fleece hoodie hood close-up',
  },
  {
    id: 'olive',
    label: 'Olive',
    hex: '#465140',
    image: 'assets/img/photo-f61697262.webp',
    srcSet:
      'assets/img/photo-f61697262-960.webp 960w, assets/img/photo-f61697262.webp 1280w',
    width: 1280,
    height: 853,
    alt: 'Olive outer layer paired with grey fleece hood overlooking misty water',
  },
  {
    id: 'sand',
    label: 'Sand',
    hex: '#c3b8a5',
    image: 'assets/img/photo-f146147340.webp',
    srcSet:
      'assets/img/photo-f146147340-960.webp 960w, assets/img/photo-f146147340.webp 1280w',
    width: 1280,
    height: 1910,
    alt: 'MIST relaxed hoodie in light neutral tone',
  },
]

export const PRODUCT: Product = {
  id: 'oversize-hoodie-001',
  name: 'Худі oversize MIST',
  tagline: 'Худі oversize з футера 400 г/м²',
  description:
    'Тринитковий футер 400 г/м² з начосом усередині, вільний крій від XS до XXL і доставка Новою поштою по Україні за 1–3 дні.',
  price: 1290,
  oldPrice: 1890,
  sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  colors: PRODUCT_COLORS_UK,
  material: 'Футер тринитка з начосом, 400 г/м², 80% бавовна / 20% поліестер',
  deliveryTime: '1–3 дні Новою поштою по Україні',
}

export const SPECS_UK: SpecRow[] = [
  { label: 'Тканина', value: 'Футер тринитка, 400 г/м²' },
  { label: 'Склад', value: '80% бавовна, 20% поліестер' },
  { label: 'Крій і розміри', value: 'Oversize, XS–XXL' },
  { label: 'Кольори', value: 'Графіт, Чорний, Олива, Пісочний' },
  { label: 'Доставка', value: 'Нова пошта, 1–3 дні, від 60 ₴' },
  { label: 'Обмін і повернення', value: '14 днів безкоштовний обмін' },
]

export const FAQS_UK: FaqItem[] = [
  {
    id: 1,
    question: 'Як підібрати розмір?',
    answer:
      'Худі має вільний крій. Для стандартної oversize-посадки беріть свій звичний розмір, а для ширшого силуету — на один розмір більше.',
  },
  {
    id: 2,
    question: 'Скільки коштує доставка Новою поштою?',
    answer:
      'Від 60 ₴ по Україні. Від двох худі доставляємо безкоштовно; відправка в день підтвердження, термін 1–3 дні.',
  },
  {
    id: 3,
    question: 'Які способи оплати доступні?',
    answer:
      'Оплата при отриманні у відділенні Нової пошти без передплати або оплата карткою онлайн через LiqPay, Fondy чи WayForPay.',
  },
  {
    id: 4,
    question: 'Що робити, якщо розмір не підійшов?',
    answer:
      'Протягом 14 днів після отримання ми обміняємо худі на інший розмір або повернемо повну суму при збереженні бирок.',
  },
  {
    id: 5,
    question: 'Чи можна замовити партію гуртом?',
    answer:
      'Так, для замовлень від 10 одиниць діють гуртові ціни. Надішліть перелік розмірів через форму або пошту.',
  },
]
