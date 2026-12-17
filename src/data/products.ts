import type { CategoryInfo, Product } from '../types/store';

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCOhRbVfq8eJknNf76u5qC8utq7XIcus3evYjQO4I0Ftdj0dZb2f_dsvIEkmwA4E9Oofpk9iPKEKsir1p6f89pu-y55BkyYO4BG3omu1igPv4nI57ggwUT0kJsjyjshLOr5jki_5U3ZOpgcRwQsaByeKs1_9ABg5q7y0Vi7RjPuFL8Dq6EaqojeCXt-Ui6gEORiVg8MleT5Hz8oOQ2xceddnGUfGGKFXWvYXdwEgPhaquEkqusbhdb0QQpIrvMTFeM';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'dresses',
    title: 'שמלות',
    subtitle: 'שמלות סאטן ופשתן',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAUhDzFs_-zyeESOTx6B5FnosDOP04X1oXzbJk9z2Z0_jfDZBncvjqQUXR3n9-diioMbW5mYwWactxhnY5Zbv0DUYABSklpggXCYnETQmaT9QNA0LN7tx80hBY0hDuRsqS-VfNcQlrj6gY_Q8taafSYt9SAe1PVL-EC-pXYtF6mJ93y8WP0lxuHPZLxAwKuJ0wjJ7jCieki6FC_Vi6WqXJrrAZ3FdkcnmPd38-qTcxbN-xNd_0',
    imageAlt: 'קטגוריית שמלות',
  },
  {
    id: 'shirts',
    title: 'חולצות',
    subtitle: 'חולצות משי וטופים',
    image: '/images/category-shirts.png',
    imageAlt: 'קטגוריית חולצות',
  },
  {
    id: 'suits',
    title: 'חליפות',
    subtitle: 'חליפות פשתן מחויטות',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAz9alRGg-JoQ-dUpInSpDE4R0TJI16y18DzsjBQs_hMdBghBDvUKhwW5cP3brNjsOZd_LymcOixuuEpfq1pbX8iYjmfzTZibvxDJLKKLpG14b_PsqN0El9PvFbIimILvq1K6e3XdHnW5qofpkci97SZO1kqr4o5WzRzMtmoSCtTIh-f6nWnBgAkDSXo88xKKr8sk8V2r4SsFqW7A5Uk0fpxC4QVuPTfHH0tWiS0pMkog',
    imageAlt: 'קטגוריית חליפות',
  },
  {
    id: 'accessories',
    title: 'אקססוריז',
    subtitle: 'תכשיטים ותיקי ערב',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDg0aTOQZtNxm8KfqtH5XZTd5GNiTvpsuEsCXEnwYHBy3oyS-y7creA4YhBmKR8ImAMAB4zSCZNIrRHhwuIy0Ax0zwNd36nDc5vUxsdDQAm2g9HVdBaiRSs977PHhLUsEedri42G6ekeX1i-tvvlLReYeZ9ffgJvPN9P2vdP9z1-xLc5W14ysyX_l6Mlrz2uyRlEtNfIQPF760v_Qwkz9hzV35WXymkuOPe10KU089RhS-K0mAFYRXOUw',
    imageAlt: 'קטגוריית אקססוריז',
  },
];

const DEFAULT_COLORS = [
  { name: 'ורוד פסטל', swatchClass: 'bg-swatch-pink', hex: '#F6D6DE' },
  { name: 'שמנת', swatchClass: 'bg-swatch-cream', hex: '#FAF6F2' },
  { name: 'מוקה', swatchClass: 'bg-swatch-mocha', hex: '#837471' },
];

const STANDARD_SIZES = ['XS', 'S', 'M', 'L', 'XL'];

const DEFAULT_SHIPPING =
  'משלוח חינם עד הבית בהזמנות מעל ₪299 תוך 2–4 ימי עסקים. החזרות והחלפות קלות וללא עלות תוך 14 ימים מקבלת ההזמנה.';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'satin-pink-dress',
    slug: 'satin-pink-dress',
    name: 'שמלת סאטן ורוד פסטל',
    price: 289,
    category: 'dresses',
    categoryLabel: 'שמלות',
    edition: 'מהדורת קיץ 2026',
    rating: 4.9,
    reviewCount: 42,
    description:
      'שמלת מידי נשפכת בגזרה מחמיאה מבד סאטן משי רך ונעים למגע. בעלת מחשוף עדין וכתפיות דקות מתכווננות, אידיאלית לאירועי ערב ולימי קיץ חמים.',
    fabricDetails:
      '100% ויסקוזה סאטן איכותית בעלת ברק עדין ומגע משי. גזרת מידי, רוכסן צד נסתר וכתפיות מתכווננות. כביסה עדינה ב-30 מעלות ללא מייבש.',
    shippingDetails: DEFAULT_SHIPPING,
    images: [
      {
        url: 'https://lh3.googleusercontent.com/aida/ALJJyrDsupqSehcxKhrWkjszFhYfhyCsT4W8vQY4uEzsoQ8p8-pXN6eg7hdNvbEND_yAex_pONaIsmZQXpXtDqp8Fqo0C53tb77VponjPPbcpT8POBx8cvY_eJAezURNDrjT_uTXs2kxiUC70jpjzbegDXDSCBjWir0iD57MvCBNLfErbFzBjcIhsuvsXNAWbwhByds7kpjy286Xm5i1EGChLYWKyV8J9j347GYiZxS8rpB_zFPfaPHpDk2UjgFIgHkp',
        alt: 'שמלת סאטן ורוד פסטל - מבט קדמי',
        label: 'תמונה ראשית',
      },
      {
        url: 'https://lh3.googleusercontent.com/aida/ALJJyrApwfyWVQg3q5ArarpMvM1Z_zVqNa_QXVbwPfxoQcDHBWCUJISIC0YoHTGmacnJlpm8P8IQiHvEqxTndfgHT1fg5U-n429RY9KgsUpSuhACUQ2NdDgeUQeep-uGDHoUWv367G-Wxci1YwjY1QNvfI0dTRcQxw8pUEStEBmUBcNy-o0szNHpkXiIh0LLDke1htt8YzZ7XrPLvN2KZbSwIho8zqgRnUlTxhSgdRqCD5XZrJ0Xq-JVVIET_-819Ln6l-wWgW2t3mI',
        alt: 'שמלת סאטן ורוד פסטל - תקריב בד',
        label: 'תקריב בד',
      },
      {
        url: 'https://lh3.googleusercontent.com/aida/ALJJyrCxM3V4pPO_GXv9S4onxKGWbM_ZEC-FolXGd3JG_oJ3AAZ2JhZb37NCCGNBFNMvfAwQYTMvfyeSH7fYTR05i54roOhqSLd1a52eqgTtsCGKBk7jK5fzwqn3yMIvx0Eg0T_bot3hYBa3M3gaecvJvTCE4iFiDEIRzP8eTbLF5pvFBjzTfAQmn98hCVHTP--WK0jbpjoodS-jJSWYAKv79ek9ImS80V-PgBs6LhdQQXQEL56cbFsFwIQzuauQbr81URSARAY-',
        alt: 'שמלת סאטן ורוד פסטל - מבט צד',
        label: 'מבט צד',
      },
    ],
    colors: DEFAULT_COLORS,
    sizes: STANDARD_SIZES,
    isBestseller: true,
  },
  {
    id: 'cream-linen-dress',
    slug: 'cream-linen-dress',
    name: 'שמלת פשתן שמנת',
    price: 329,
    category: 'dresses',
    categoryLabel: 'שמלות',
    edition: 'מהדורת קיץ 2026',
    rating: 4.8,
    reviewCount: 29,
    description:
      'שמלת פשתן טבעי ואוורירי בגוון שמנת קלאסי, עם קווי תפר מדויקים וחגורת מותן נשלפת ליצירת מראה נינוח ואלגנטי מהבוקר עד הערב.',
    fabricDetails:
      '100% פשתן אירופאי שטוף ורך למגע. בטנת כותנה נושמת, כיסים צידיים נסתרים. כביסה במים קרים וייבוש בצל.',
    shippingDetails: DEFAULT_SHIPPING,
    images: [
      {
        url: 'https://lh3.googleusercontent.com/aida/ALJJyrA0fHedZiLrTlfiKrTwgv4M2L3CuC9Kzc-7sShHY9vdBZ5r6F9kEwLUr1xDGoxTPvAe71Tbk_dbqkcLaL_IP6Nr2-kJ1ksTkha8HfuxlUSVsUQ48gjrEq85FtLXYYK2vD02Rs6TMIYm4OT8vHeKQnsxjlf-qo0HT4-qWBD_VvE3O9mPVc8iJfJX_AeWwYoJcdzK2ThinqE_TtXM_vpfZW1NIuQtm9tFN2BTUh61PiAXbHzsPfn7RzJrxYxP91Lvdvg',
        alt: 'שמלת פשתן שמנת',
        label: 'תמונה ראשית',
      },
    ],
    colors: [
      { name: 'שמנת', swatchClass: 'bg-swatch-cream', hex: '#FAF6F2' },
      { name: 'מוקה', swatchClass: 'bg-swatch-mocha', hex: '#837471' },
      { name: 'ורוד פסטל', swatchClass: 'bg-swatch-pink', hex: '#F6D6DE' },
    ],
    sizes: STANDARD_SIZES,
    isBestseller: true,
  },
  {
    id: 'blush-silk-blouse',
    slug: 'blush-silk-blouse',
    name: 'חולצת משי סומק',
    price: 219,
    originalPrice: 259,
    category: 'shirts',
    categoryLabel: 'חולצות',
    edition: 'קולקציית בוטיק 2026',
    rating: 4.9,
    reviewCount: 36,
    description:
      'חולצה מכופתרת מבד משי רך בגוון סומק פסטלי, עם שרוולים תפוחים בעדינות וצווארון נקי שמשתלב נהדר עם מכנסי פשתן או חצאית מידי.',
    fabricDetails:
      '100% סאטן משי במרקם מט-יוקרתי, כפתורי פנינה טבעית. כביסה ידנית עדינה או ניקוי יבש.',
    shippingDetails: DEFAULT_SHIPPING,
    images: [
      {
        url: 'https://lh3.googleusercontent.com/aida/ALJJyrBJJG_51toHVSPqjCTw9GfJWI-MuNrf4sVy0pZNUX7HFEnG8esmWuf8B3bPCoxeTixd6xr7tSLiHtypKZJRa-8Tkmd2y8nTYhL9_c9D6b5QqgNOoxXZydPiDRj8ZijVAaoole_lHVaHaj3tRnNUfLqTcfabnG7G42eankg65fk610dlAHalLTEdI_4iiG6NRoPAyKkKsl2eFsYgfqIwpW_rcTM6TvP5V8yFQTKjkcLrwcR4CJyRtxv85khq1kR1Xg',
        alt: 'חולצת משי סומק',
        label: 'תמונה ראשית',
      },
    ],
    colors: DEFAULT_COLORS,
    sizes: STANDARD_SIZES,
    isBestseller: true,
    isOnSale: true,
  },
  {
    id: 'ivory-poplin-top',
    slug: 'ivory-poplin-top',
    name: 'טופ פופלין שנהב',
    price: 189,
    originalPrice: 229,
    category: 'shirts',
    categoryLabel: 'חולצות',
    edition: 'מהדורת קיץ 2026',
    rating: 4.7,
    reviewCount: 24,
    description:
      'טופ כותנה פופלין קליל בגזרה מחטבת עם כיווצים עדינים בקו המותן. פריט חובה ורסטילי למלתחת הקיץ היומיומית.',
    fabricDetails:
      '98% כותנה סרוקה איכותית, 2% אלסטן לנוחות תנועה מרבית. כביסה ב-30 מעלות.',
    shippingDetails: DEFAULT_SHIPPING,
    images: [
      {
        url: 'https://lh3.googleusercontent.com/aida/ALJJyrA32xkS0_s5VzYa6JR8xdtRFcBAO5NjmfCCg2TsBa_kUSWWmmEx8kVbk0VMA79qDiphQiIjftFJh4ayjQPbwC1w2yCUzaMzaZDB4CTqpMFFqrpb2F9B7k3JNaoZLG5_JsVwmJHuwaFWpHvHQf04SylgUNeAL82l-MBARFRyMRHp7GsdfvkM72tKBo34qpUHltlV6jkFRkMCTpvYf5Wjrl1l206B0grftzgXnzzxDh4zgrLIt0vdDJVIDIqGf9reTw',
        alt: 'טופ פופלין שנהב',
        label: 'תמונה ראשית',
      },
    ],
    colors: [
      { name: 'שמנת', swatchClass: 'bg-swatch-cream', hex: '#FAF6F2' },
      { name: 'ורוד פסטל', swatchClass: 'bg-swatch-pink', hex: '#F6D6DE' },
      { name: 'מוקה', swatchClass: 'bg-swatch-mocha', hex: '#837471' },
    ],
    sizes: STANDARD_SIZES,
    isBestseller: true,
    isOnSale: true,
  },
  {
    id: 'tailored-linen-suit',
    slug: 'tailored-linen-suit',
    name: 'חליפת פשתן מחויטת',
    price: 389,
    category: 'suits',
    categoryLabel: 'חליפות',
    edition: 'קולקציית בוטיק 2026',
    rating: 5.0,
    reviewCount: 19,
    description:
      'חליפת שני חלקים מחויטת מבד פשתן טבעי — בלייזר קליל בגזרה רפויה ומכנסיים בגזרה גבוהה ומאריכה.',
    fabricDetails:
      '70% פשתן טבעי, 30% ויסקוזה למניעת קמטים מיותרים. בטנת סאטן עדינה בשרוולים.',
    shippingDetails: DEFAULT_SHIPPING,
    images: [
      {
        url: 'https://lh3.googleusercontent.com/aida/ALJJyrAz9alRGg-JoQ-dUpInSpDE4R0TJI16y18DzsjBQs_hMdBghBDvUKhwW5cP3brNjsOZd_LymcOixuuEpfq1pbX8iYjmfzTZibvxDJLKKLpG14b_PsqN0El9PvFbIimILvq1K6e3XdHnW5qofpkci97SZO1kqr4o5WzRzMtmoSCtTIh-f6nWnBgAkDSXo88xKKr8sk8V2r4SsFqW7A5Uk0fpxC4QVuPTfHH0tWiS0pMkog',
        alt: 'חליפת פשתן מחויטת',
        label: 'תמונה ראשית',
      },
    ],
    colors: [
      { name: 'שמנת', swatchClass: 'bg-swatch-cream', hex: '#FAF6F2' },
      { name: 'מוקה', swatchClass: 'bg-swatch-mocha', hex: '#837471' },
      { name: 'ורוד פסטל', swatchClass: 'bg-swatch-pink', hex: '#F6D6DE' },
    ],
    sizes: STANDARD_SIZES,
    isBestseller: false,
  },
  {
    id: 'satin-pearl-bag',
    slug: 'satin-pearl-bag',
    name: 'תיק סאטן ופנינים',
    price: 169,
    category: 'accessories',
    categoryLabel: 'אקססוריז',
    edition: 'מהדורה מוגבלת',
    rating: 4.9,
    reviewCount: 31,
    description:
      'תיק ערב אלגנטי מבד סאטן רך עם ידית משובצת פנינים מלאכותיות. מתאים לנשיאת טלפון, מפתחות ופריטים חיוניים לאירוע.',
    fabricDetails:
      'בד סאטן איכותי, בטנת פשתן פנימית, סוגר מגנטי נסתר וידית פנינים מחוזקת.',
    shippingDetails: DEFAULT_SHIPPING,
    images: [
      {
        url: 'https://lh3.googleusercontent.com/aida/ALJJyrC8M41qKxRnlHRvqbHilCfEMULlRjntm1DyxDHUHC24zMYrZ3kI0CKHnMsl3CsyjOOp9HAdjzu22wcGud4yPozsCuvI6HMQNZ7OjxEmDzvtePdqjBCIhL5K1DV2pIgnOA0boXN4o-_24gRflR7sDfPg4ZxDcDM_itbQ3SggoPbnKRSpdLMQ0vA-MVZe_Zu6Yw8Tz5Cyuuuzq0g9krL-yImzpYNBEbKW0dKMlhLCPXlIrKdI7tY6e1aiMfIH',
        alt: 'תיק סאטן ופנינים',
        label: 'תמונה ראשית',
      },
    ],
    colors: [
      { name: 'ורוד פסטל', swatchClass: 'bg-swatch-pink', hex: '#F6D6DE' },
      { name: 'שמנת', swatchClass: 'bg-swatch-cream', hex: '#FAF6F2' },
    ],
    sizes: ['ONE SIZE'],
    isBestseller: false,
  },
  {
    id: 'gold-hoop-earrings',
    slug: 'gold-hoop-earrings',
    name: 'עגילי חישוק זהב',
    price: 129,
    originalPrice: 159,
    category: 'accessories',
    categoryLabel: 'אקססוריז',
    edition: 'קולקציית התכשיטים',
    rating: 4.8,
    reviewCount: 47,
    description:
      'עגילי חישוק קלאסיים בציפוי זהב 18 קראט במראה פיסולי נקי. קלי משקל, היפואלרגניים ועמידים לשימוש יומיומי.',
    fabricDetails:
      'פליז איכותי בציפוי זהב 18 קראט מיקרוני, סגירה מאובטחת, ללא ניקל.',
    shippingDetails: DEFAULT_SHIPPING,
    images: [
      {
        url: 'https://lh3.googleusercontent.com/aida/ALJJyrD21rBFr-P_aE6tnLWnZQTen1xcG_rGG024HsNAjlGjajOm0xm7uqXxRlk80TfK2ne1P0H98q-apcFgh2fEofPii8U3t9fkMNXqevIKOyoRCu-byDukYCkun3uYLNGkakd-rQtegOjOJKjF-4YErMTpL5g4eIzPyULvGl2QHv81x6EejSpi20wcfIvdHhAd_dVdgx7XgY__4lR1rMyaVhl1O8plpztMArD4VcDNzYzejQXFB3v47K9SxA',
        alt: 'עגילי חישוק זהב',
        label: 'תמונה ראשית',
      },
    ],
    colors: [{ name: 'זהב שמפניה', swatchClass: 'bg-swatch-cream', hex: '#E8D5B7' }],
    sizes: ['ONE SIZE'],
    isBestseller: false,
    isOnSale: true,
  },
];
