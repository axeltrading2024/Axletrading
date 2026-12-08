/* ============================================================
 *  全站配置与数据源 —— 想改品牌 / 产品 / 联系方式，只改这个文件
 * ============================================================
 *
 * 改 WhatsApp：下面的 whatsapp 用「国家码+号码」，不要加 + 或空格
 * 加产品：往 PRODUCTS 数组里照抄一条即可，image 会自动匹配同名图片
 * 加分类：往 CATEGORIES 里加一条，并放一张 img/cat/<slug>.png
 */

window.SITE_CONFIG = {
  "brand": "Axeltrading",
  "tagline": "Premium quality at factory pricing",
  "contactName": "Eddy",
  "whatsapp": "8615875209571",
  "whatsappDisplay": "+86 158 7520 9571",
  "whatsappInquiry": "8615875209571",
  "whatsappInquiryDisplay": "+86 158 7520 9571",
  "contactEmail": "axeltrading@163.com",
  "phoneBackup": "+49 152 2490 1963",
  "tradePayment": "T/T · Alipay · USDT · Western Union · Remitly",
  "tradeShipping": "Express 8–10 days · sea 20 kg+ · DDP US/Europe, DAP elsewhere",
  "tradeMoq": "Low, flexible by item",
  "greeting": "Hi Eddy! I'd like some information about your products.",
  "inquiryIntro": "Hi Eddy! I'd like a quote for the following:",
  "inquiryOutro": "Please send me pricing, MOQ and shipping details.",
  "heroBadge": "EddySupply · wholesale supplier",
  "heroBadgeEs": "EddySupply · proveedor mayorista",
  "heroSingleLine": true,
  "heroTitle": "Premium Quality",
  "heroTitleAccent": "Factory Pricing",
  "heroSubtitle": "Premium quality at factory pricing — flexible MOQ, tiered pricing, fast shipping, and a quote on WhatsApp within 24 hours.",
  "heroTitleEs": "Calidad Premium",
  "heroTitleAccentEs": "Precio de Fábrica",
  "heroSubtitleEs": "Calidad premium a precio de fábrica — MOQ flexible, precios escalonados, envío rápido y cotización por WhatsApp en 24 horas.",
  "heroBadgeFr": "EddySupply · fournisseur grossiste",
  "heroTitleFr": "Qualité Premium",
  "heroTitleAccentFr": "Prix d’Usine",
  "heroSubtitleFr": "Qualité premium au prix d’usine — MOQ flexible, tarifs par volume, expédition rapide et devis sur WhatsApp sous 24 heures.",
  "searchPlaceholder": "Search product, brand, category…",
  "searchPlaceholderEs": "Busca producto, marca o categoría…",
  "searchPlaceholderFr": "Rechercher produit, marque, catégorie…",
  "seoDescription": "Discover wholesale electronics, perfumes, watches and accessories from EddySupply — then order in one tap on WhatsApp."
};

/* ---------------- 分类 ---------------- */
window.CATEGORIES = [
  {
    "slug": "perfumes",
    "name": "Perfumes",
    "tagline": "Signature scents",
    "subcategories": [
      {
        "slug": "best-sellers",
        "name": "Best Sellers"
      },
      {
        "slug": "niche",
        "name": "Niche Perfumes"
      },
      {
        "slug": "arabic",
        "name": "Arabic Perfumes"
      }
    ],
    "image": "img/cat/perfumes.png"
  },
  {
    "slug": "earbuds-headphones",
    "name": "Earbuds & Headphones",
    "tagline": "Immersive audio",
    "image": "img/cat/earbuds-headphones.png"
  },
  {
    "slug": "watches",
    "name": "Watches",
    "tagline": "Time, refined",
    "subcategories": [
      {
        "slug": "rolex-style",
        "name": "Rolex Style"
      },
      {
        "slug": "ap-style",
        "name": "AP Style"
      },
      {
        "slug": "tissot-style",
        "name": "Tissot Style"
      },
      {
        "slug": "cartier-style",
        "name": "Cartier Style"
      },
      {
        "slug": "swatch",
        "name": "Swatch"
      },
      {
        "slug": "patek-style",
        "name": "Patek Philippe Style"
      }
    ],
    "image": "img/cat/watches.png"
  },
  {
    "slug": "hair-dryers",
    "name": "Home Appliance",
    "tagline": "Salon at home",
    "image": "img/cat/hair-dryers.png",
    "subcategories": [
      {
        "slug": "hair-care",
        "name": "Hair Care"
      },
      {
        "slug": "vacuum-cleaners",
        "name": "Vacuum Cleaners"
      }
    ]
  },
  {
    "slug": "speakers",
    "name": "Speakers",
    "tagline": "Room-filling sound",
    "image": "img/cat/speakers.png"
  },
  {
    "slug": "other",
    "name": "Smart Products",
    "tagline": "Smart watch · AI glasses · Smart home",
    "image": "img/cat/other.png",
    "subcategories": [
      {
        "slug": "smart-watch",
        "name": "Smart Watch"
      },
      {
        "slug": "ai-glasses",
        "name": "AI Glasses"
      },
      {
        "slug": "other-products",
        "name": "Other Products"
      },
      {
        "slug": "gamepad",
        "name": "Gamepad"
      }
    ]
  },
  {
    "slug": "clothes-and-shoes",
    "name": "Clothes & Shoes",
    "tagline": "Wear the look",
    "subcategories": [
      {
        "slug": "clothes",
        "name": "Clothes"
      },
      {
        "slug": "shoes",
        "name": "Shoes"
      },
      {
        "slug": "jerseys",
        "name": "Jerseys"
      }
    ],
    "image": "img/cat/clothes-and-shoes.png"
  },
  {
    "slug": "sunglasses",
    "name": "Fashion Accessories",
    "tagline": "Frame your day",
    "subcategories": [
      {
        "slug": "luxury",
        "name": "Luxury Glasses"
      },
      {
        "slug": "luxury-bags",
        "name": "Luxury Bags"
      },
      {
        "slug": "belts",
        "name": "Belts"
      }
    ],
    "image": "img/cat/sunglasses.png"
  },
  {
    "slug": "chargers",
    "name": "Cellphone Accessories",
    "tagline": "Power and protection",
    "image": "img/cat/chargers.png",
    "subcategories": [
      {
        "slug": "chargers",
        "name": "Chargers"
      },
      {
        "slug": "phonecase",
        "name": "Phone Cases"
      },
      {
        "slug": "pencil-and-airtag",
        "name": "Pencil & AirTag"
      }
    ]
  }
];

/* ---------------- 产品 ---------------- */
window.PRODUCTS = [
  {
    "id": "airpods-pro-2",
    "name": "AirPods pro2",
    "brand": "Apple",
    "price": "€10",
    "note": "ANC · Wireless charging case-serial number",
    "desc": "Adaptive noise cancellation with a precision-tuned driver and a MagSafe-ready charging case.",
    "collection": "earbuds-headphones",
    "weight": 0.22,
    "video": "img/vid/airpods-pro-2.mp4",
    "images": [
      "img/prod/gal/airpods-pro-2-g3.jpg",
      "img/prod/gal/airpods-pro-2-g1.jpg",
      "img/prod/gal/airpods-pro-2-g2.jpg"
    ],
    "keywords": [
      "airpods",
      "apple",
      "wireless",
      "earbuds",
      "anc"
    ],
    "variants": [
      {
        "name": "Airpods-pro2",
        "price": "€10",
        "image": "img/prod/var/airpods-pro-2-airpods-pro2.jpg"
      }
    ]
  },
  {
    "id": "dior-sauvage",
    "name": "Dior Style 100ml",
    "brand": "Dior",
    "price": "€18",
    "note": "Icon fragrance",
    "desc": "A fresh, spicy signature built on bergamot and ambroxan — the modern classic.",
    "collection": "perfumes",
    "subcategory": "best-sellers",
    "moq": "12 pcs",
    "weight": 0.5,
    "popular": true,
    "video": "img/vid/dior-sauvage.mp4",
    "images": [
      "img/prod/gal/dior-sauvage-g3.jpg",
      "img/prod/gal/dior-sauvage-g1.jpg",
      "img/prod/gal/dior-sauvage-g2.jpg"
    ],
    "keywords": [
      "dior",
      "sauvage",
      "perfume",
      "cologne"
    ],
    "variants": [
      {
        "name": "Sauvage-EDP",
        "price": "",
        "image": "img/prod/var/dior-sauvage-sauvage-edp.jpg"
      },
      {
        "name": "Sauvage-EDT",
        "price": "",
        "image": "img/prod/var/dior-sauvage-sauvage-edt.jpg"
      },
      {
        "name": "Sauvage-parfum",
        "price": "",
        "image": "img/prod/var/dior-sauvage-parfum.jpg"
      },
      {
        "name": "Sauvage-Elixir",
        "price": "",
        "image": "img/prod/var/dior-sauvage-exilir.jpg"
      },
      {
        "name": "HOMME EDP INTENSE",
        "price": "",
        "image": "img/prod/var/dior-sauvage-homme-1.jpg"
      },
      {
        "name": "HOMME Eau de Toilette",
        "price": "",
        "image": "img/prod/var/dior-sauvage-homme-2.jpg"
      },
      {
        "name": "HOMME-Parfum",
        "price": "",
        "image": "img/prod/var/dior-sauvage-homme-parfum.jpg"
      },
      {
        "name": "jadore-EDT",
        "price": "",
        "image": "img/prod/var/dior-sauvage-jadore-2.jpg"
      },
      {
        "name": "jadore-EDP",
        "price": "",
        "image": "img/prod/var/dior-sauvage-jadore-1.jpg"
      },
      {
        "name": "jadore-EDP absolu",
        "price": "",
        "image": "img/prod/var/dior-sauvage-jadore-edp-absolu.jpg"
      },
      {
        "name": "Miss Dior Eau de Parfum",
        "price": "",
        "image": "img/prod/var/dior-sauvage-miss-dior-eau-de-parfum.jpg"
      },
      {
        "name": "Miss Dior AbsolutelyBlooming",
        "price": "",
        "image": "img/prod/var/dior-sauvage-miss-dior-absolutelyblooming.jpg"
      }
    ]
  },
  {
    "id": "jbl-portable",
    "name": "JBL small speaker-Flip/Pulse/GO",
    "brand": "JBL",
    "price": "€18",
    "note": "Portable · Waterproof",
    "desc": "Rugged IP67 portable speaker with punchy bass and 10 hours of playtime.",
    "collection": "speakers",
    "weight": 1,
    "popular": true,
    "images": [
      "img/prod/gal/jbl-portable-g1.jpg",
      "img/prod/gal/jbl-portable-g2.jpg",
      "img/prod/gal/jbl-portable-g3.jpg"
    ],
    "keywords": [
      "jbl",
      "flip",
      "speaker",
      "bluetooth"
    ],
    "variants": [
      {
        "name": "Flip 7-purple",
        "price": "€18",
        "image": "img/prod/var/jbl-flip-7-flip-7-1.jpg"
      },
      {
        "name": "Flip7-blue",
        "price": "€18",
        "image": "img/prod/var/jbl-flip-7-flip7-2.jpg"
      },
      {
        "name": "Flip7-black",
        "price": "€18",
        "image": "img/prod/var/jbl-flip-7-flip7-3.jpg"
      },
      {
        "name": "Flip7-red",
        "price": "€18",
        "image": "img/prod/var/jbl-flip-7-flip7-4.jpg"
      },
      {
        "name": "Pulse6-white",
        "price": "€18",
        "image": "img/prod/var/jbl-portable-pulse6-white.jpg"
      },
      {
        "name": "Pulse6--black",
        "price": "€18",
        "image": "img/prod/var/jbl-portable-pulse6-black.jpg"
      },
      {
        "name": "GO5-Blue",
        "price": "€18",
        "image": "img/prod/var/jbl-flip-7-go5-1.jpg"
      },
      {
        "name": "GO5-Green",
        "price": "€18",
        "image": "img/prod/var/jbl-flip-7-go5-2.jpg"
      },
      {
        "name": "GO5-Red",
        "price": "€18",
        "image": "img/prod/var/jbl-flip-7-go5-3.jpg"
      },
      {
        "name": "GO5-Pink",
        "price": "€18",
        "image": "img/prod/var/jbl-flip-7-go5-4.jpg"
      }
    ]
  },
  {
    "id": "valentino-born-in-roma",
    "name": "Valentino born in roma 100ml",
    "brand": "Valentino",
    "price": "€18",
    "note": "cool floral-woody elegance, capturing the rebellious yet sophisticated spirit of Rome",
    "desc": "perfectly balances the luxury of haute couture with a modern, free-spirited attitude",
    "collection": "perfumes",
    "subcategory": "best-sellers",
    "moq": "12 pcs",
    "weight": 0.5,
    "video": "img/vid/valentino-born-in-roma.mp4",
    "images": [
      "img/prod/gal/valentino-born-in-roma-g1.jpg",
      "img/prod/gal/valentino-born-in-roma-g2.jpg",
      "img/prod/gal/valentino-born-in-roma-g3.jpg"
    ],
    "keywords": [
      "valentino",
      "born in roma",
      "luxury perfumes"
    ],
    "variants": [
      {
        "name": "Born in roma-intensely",
        "price": "",
        "image": "img/prod/var/valentino-born-in-roma-intensely.jpg"
      },
      {
        "name": "Born in roma",
        "price": "",
        "image": "img/prod/var/valentino-born-in-roma-uno.jpg"
      },
      {
        "name": "Born in roma-extradose",
        "price": "",
        "image": "img/prod/var/valentino-born-in-roma-extradose.jpg"
      },
      {
        "name": "Born in roma-coral fantasy",
        "price": "",
        "image": "img/prod/var/valentino-born-in-roma-born-in-roma-caro-fantasy.jpg"
      },
      {
        "name": "Born in roma-donna intense",
        "price": "",
        "image": "img/prod/var/valentino-born-in-roma-born-in-roma-donna-intense.jpg"
      },
      {
        "name": "Born in roma-donna coral fantasy",
        "price": "",
        "image": "img/prod/var/valentino-born-in-roma-born-in-roma-donna-coral-fantasy.jpg"
      },
      {
        "name": "Born in roma-donna extradose",
        "price": "",
        "image": "img/prod/var/valentino-born-in-roma-born-in-roma-donna-extradose.jpg"
      },
      {
        "name": "donna",
        "price": "",
        "image": "img/prod/var/valentino-born-in-roma-donna.jpg"
      },
      {
        "name": "Uomo",
        "price": "",
        "image": "img/prod/var/valentino-born-in-roma-uomo.jpg"
      }
    ]
  },
  {
    "id": "bleu-chanel",
    "name": "Chanel Style 100ml",
    "brand": "Chanel",
    "price": "€18",
    "note": "Woody aromatic",
    "desc": "Woody-aromatic composition balancing citrus freshness with cedar and amber.",
    "collection": "perfumes",
    "subcategory": "best-sellers",
    "moq": "12 pcs",
    "weight": 0.5,
    "images": [
      "img/prod/gal/bleu-chanel-g1.jpg",
      "img/prod/gal/bleu-chanel-g2.jpg",
      "img/prod/gal/bleu-chanel-g3.jpg"
    ],
    "keywords": [
      "chanel",
      "bleu",
      "perfume"
    ],
    "variants": [
      {
        "name": "blue channle",
        "price": "",
        "image": "img/prod/var/bleu-chanel-blue-channle.jpg"
      },
      {
        "name": "No.5 EDP",
        "price": "",
        "image": "img/prod/var/bleu-chanel-no-5-edp.jpg"
      },
      {
        "name": "No.5 L'EAU EDT",
        "price": "",
        "image": "img/prod/var/bleu-chanel-coco-4.jpg"
      },
      {
        "name": "Coco Eau de Parfum",
        "price": "",
        "image": "img/prod/var/bleu-chanel-coco-1.jpg"
      },
      {
        "name": "Coco Mademoiselle",
        "price": "",
        "image": "img/prod/var/bleu-chanel-coco-3.jpg"
      },
      {
        "name": "Chance Eau Vive",
        "price": "",
        "image": "img/prod/var/bleu-chanel-chance-1.jpg"
      },
      {
        "name": "Chance Eau Fraiche",
        "price": "",
        "image": "img/prod/var/bleu-chanel-chance-2.jpg"
      },
      {
        "name": "Chance Eau de Toilette",
        "price": "",
        "image": "img/prod/var/bleu-chanel-chance-eau-de-toilette.jpg"
      },
      {
        "name": "Chance  Eau de Parfum",
        "price": "",
        "image": "img/prod/var/bleu-chanel-chance-eau-de-parfum.jpg"
      }
    ]
  },
  {
    "id": "a",
    "name": "Armani style perfumes 100ml",
    "brand": "Armani",
    "price": "€18",
    "note": "A captivating blend of sugar-coated chestnut and vanilla, defining modern masculine strength through a warm, addictive gourmand-woody scent",
    "desc": "an oriental gourmand fragrance crafted for the modern man.it's a heartfelt vow of \"being stronger with you.\"",
    "collection": "perfumes",
    "subcategory": "best-sellers",
    "moq": "12 pcs",
    "weight": 0.5,
    "images": [
      "img/prod/gal/a-g1.jpg",
      "img/prod/gal/a-g2.jpg",
      "img/prod/gal/a-g3.jpg"
    ],
    "variants": [
      {
        "name": "Stronger With You Intensely",
        "price": "",
        "image": "img/prod/var/a-1.jpg"
      },
      {
        "name": "Stronger With You Absolutely",
        "price": "",
        "image": "img/prod/var/a-2.jpg"
      },
      {
        "name": "Stronger With You Tobacco",
        "price": "",
        "image": "img/prod/var/a-stronger-with-you-tobacco.jpg"
      },
      {
        "name": "Stronger With You Ambe",
        "price": "",
        "image": "img/prod/var/a-stronger-with-you-ambe.jpg"
      },
      {
        "name": "Armarni Code Parfum",
        "price": "",
        "image": "img/prod/var/a-4.jpg"
      },
      {
        "name": "Acqua di Giò Profondo EDP",
        "price": "",
        "image": "img/prod/var/a-5.jpg"
      },
      {
        "name": "Acqua di Giò Profumo Parfum",
        "price": "",
        "image": "img/prod/var/a-6.jpg"
      },
      {
        "name": "MY WAY Eau de Parfum Intense",
        "price": "",
        "image": "img/prod/var/a-7.jpg"
      },
      {
        "name": "My Way EDP Nectar",
        "price": "",
        "image": "img/prod/var/a-my-way-edp-nectar.jpg"
      },
      {
        "name": "Sì EDP Intense",
        "price": "",
        "image": "img/prod/var/a-8.jpg"
      },
      {
        "name": "Si EDP Fiori",
        "price": "",
        "image": "img/prod/var/a-9.jpg"
      }
    ]
  },
  {
    "id": "baccarat",
    "name": "Maison Francis Kurkdjian 70ml",
    "brand": "MFK",
    "price": "€18",
    "note": "Niche · Saffron amber",
    "desc": "Saffron, jasmine and ambergris — the cult niche scent with enormous sillage.",
    "collection": "perfumes",
    "subcategory": "niche",
    "moq": "12 pcs",
    "weight": 0.5,
    "images": [
      "img/prod/gal/baccarat-g3.jpg",
      "img/prod/gal/baccarat-g2.jpg",
      "img/prod/gal/baccarat-g1.jpg"
    ],
    "keywords": [
      "baccarat",
      "niche",
      "perfume"
    ],
    "variants": [
      {
        "name": "MFK Baccarat Rouge 540 Extrait De Parfum",
        "price": "",
        "image": "img/prod/var/baccarat-1.jpg"
      },
      {
        "name": "MFK Grand Soir",
        "price": "",
        "image": "img/prod/var/baccarat-2.jpg"
      },
      {
        "name": "MFK Oud Satin Mood",
        "price": "",
        "image": "img/prod/var/baccarat-3.jpg"
      },
      {
        "name": "MFK Baccarat Rouge 540 EDP",
        "price": "",
        "image": "img/prod/var/baccarat-4.jpg"
      },
      {
        "name": "MFK Reflets D'Ambre EDP",
        "price": "",
        "image": "img/prod/var/baccarat-mfk-reflets-d-ambre-edp.jpg"
      }
    ]
  },
  {
    "id": "rolex-submariner",
    "name": "Rolex Submariner Style",
    "brand": "Rolex",
    "price": "€65",
    "note": "Automatic · Steel",
    "desc": "Classic dive-watch silhouette with a ceramic bezel insert and automatic movement.",
    "collection": "watches",
    "subcategory": "rolex-style",
    "weight": 1,
    "popular": true,
    "video": "img/vid/rolex-submariner.mp4",
    "images": [
      "img/prod/gal/rolex-submariner-g1.jpg",
      "img/prod/gal/rolex-submariner-g2.jpg",
      "img/prod/gal/rolex-submariner-g3.jpg"
    ],
    "keywords": [
      "rolex",
      "submariner",
      "luxury",
      "watch"
    ],
    "variants": [
      {
        "name": "Green-black",
        "price": "",
        "image": "img/prod/var/rolex-submariner-green-black.jpg"
      },
      {
        "name": "Black",
        "price": "",
        "image": "img/prod/var/rolex-submariner-black.jpg"
      },
      {
        "name": "Green",
        "price": "",
        "image": "img/prod/var/rolex-submariner-green.jpg"
      },
      {
        "name": "Black-gold-1",
        "price": "",
        "image": "img/prod/var/rolex-submariner-black-golden.jpg"
      },
      {
        "name": "Blue",
        "price": "",
        "image": "img/prod/var/rolex-submariner-blue-golden.jpg"
      },
      {
        "name": "Blue-black",
        "price": "",
        "image": "img/prod/var/rolex-submariner-blue-black.jpg"
      },
      {
        "name": "Ultra-black",
        "price": "",
        "image": "img/prod/var/rolex-submariner-ultra-black.jpg"
      },
      {
        "name": "Labubu",
        "price": "",
        "image": "img/prod/var/rolex-submariner-labubu.jpg"
      },
      {
        "name": "Black-gold-2",
        "price": "",
        "image": "img/prod/var/rolex-submariner-black-gold-2.jpg"
      }
    ]
  },
  {
    "id": "r",
    "name": "Rolex day-date style",
    "brand": "Rolex",
    "price": "€65",
    "note": "classic-elegant-waterprrof-practical",
    "desc": "",
    "collection": "watches",
    "subcategory": "rolex-style",
    "weight": 1,
    "video": "img/vid/r.mp4",
    "images": [
      "img/prod/gal/r-g1.jpg",
      "img/prod/gal/r-g2.jpg"
    ],
    "keywords": [
      "Rolex",
      "datejust",
      "day date",
      "luxury",
      "watch"
    ],
    "variants": [
      {
        "name": "Color-4",
        "price": "",
        "image": "img/prod/var/r-color-4.jpg"
      },
      {
        "name": "Color-1",
        "price": "",
        "image": "img/prod/var/r-1.jpg"
      },
      {
        "name": "Color-2",
        "price": "",
        "image": "img/prod/var/r-2.jpg"
      },
      {
        "name": "Color-3",
        "price": "",
        "image": "img/prod/var/r-3.jpg"
      },
      {
        "name": "Color-5",
        "price": "",
        "image": "img/prod/var/r-5.jpg"
      },
      {
        "name": "Color-6",
        "price": "",
        "image": "img/prod/var/r-6.jpg"
      },
      {
        "name": "Color-7",
        "price": "",
        "image": "img/prod/var/r-7.jpg"
      },
      {
        "name": "Color-8",
        "price": "",
        "image": "img/prod/var/r-8.jpg"
      },
      {
        "name": "Color-9",
        "price": "",
        "image": "img/prod/var/r-9.jpg"
      },
      {
        "name": "Color-10",
        "price": "",
        "image": "img/prod/var/r-10.jpg"
      },
      {
        "name": "Color-11",
        "price": "",
        "image": "img/prod/var/r-11.jpg"
      },
      {
        "name": "Style-12",
        "price": "",
        "image": "img/prod/var/r-12.jpg"
      }
    ]
  },
  {
    "id": "rolex-daytona",
    "name": "Rolex Daytona Style",
    "brand": "Rolex",
    "price": "€65",
    "note": "Chronograph",
    "desc": "Motorsport chronograph layout with a tachymeter bezel and screw-down pushers.",
    "collection": "watches",
    "subcategory": "rolex-style",
    "weight": 1,
    "video": "img/vid/rolex-daytona.mp4",
    "images": [
      "img/prod/gal/rolex-daytona-g2.jpg",
      "img/prod/gal/rolex-daytona-g1.jpg",
      "img/prod/gal/rolex-daytona-g3.jpg"
    ],
    "keywords": [
      "rolex",
      "daytona",
      "luxury",
      "watch"
    ],
    "variants": [
      {
        "name": "Syle-1",
        "price": "",
        "image": "img/prod/var/rolex-daytona-3.jpg"
      },
      {
        "name": "Syle-2",
        "price": "",
        "image": "img/prod/var/rolex-daytona-2.jpg"
      },
      {
        "name": "Syle-3",
        "price": "",
        "image": "img/prod/var/rolex-daytona-1.jpg"
      },
      {
        "name": "Syle-4",
        "price": "",
        "image": "img/prod/var/rolex-daytona-4.jpg"
      },
      {
        "name": "Syle-5",
        "price": "",
        "image": "img/prod/var/rolex-daytona-5.jpg"
      },
      {
        "name": "Syle-6",
        "price": "",
        "image": "img/prod/var/rolex-daytona-6.jpg"
      },
      {
        "name": "Syle-7",
        "price": "",
        "image": "img/prod/var/rolex-daytona-7.jpg"
      }
    ]
  },
  {
    "id": "dyson-supersonic",
    "name": "Dyson Supersonic",
    "brand": "Dyson",
    "price": "€60",
    "note": "Ionic · 5 attachments-10 colors option",
    "desc": "Fast drying with intelligent heat control and five magnetic styling attachments.",
    "collection": "hair-dryers",
    "weight": 3,
    "popular": true,
    "images": [
      "img/prod/gal/dyson-supersonic-g1.jpg",
      "img/prod/gal/dyson-supersonic-g3.jpg",
      "img/prod/gal/dyson-supersonic-g2.jpg"
    ],
    "keywords": [
      "dyson",
      "supersonic",
      "hair",
      "dryer"
    ],
    "variants": [
      {
        "name": "Classic Rose",
        "price": "",
        "image": "img/prod/var/dyson-supersonic-1.jpg"
      },
      {
        "name": "other color",
        "price": "",
        "image": "img/prod/var/dyson-supersonic-2.jpg"
      }
    ]
  },
  {
    "id": "r-2",
    "name": "Rolex GMT-Master style",
    "brand": "Rolex",
    "price": "€65",
    "note": "dual timing-luxury",
    "desc": "For dual time zone",
    "collection": "watches",
    "subcategory": "rolex-style",
    "weight": 1,
    "video": "img/vid/r-2.mp4",
    "images": [
      "img/prod/gal/r-2-g3.jpg",
      "img/prod/gal/r-2-g1.jpg",
      "img/prod/gal/r-2-g2.jpg"
    ],
    "variants": [
      {
        "name": "color-1",
        "price": "",
        "image": "img/prod/var/r-2-1.jpg"
      },
      {
        "name": "color-2",
        "price": "",
        "image": "img/prod/var/r-2-2.jpg"
      },
      {
        "name": "color-3",
        "price": "",
        "image": "img/prod/var/r-2-3.jpg"
      },
      {
        "name": "color-4",
        "price": "",
        "image": "img/prod/var/r-2-4.jpg"
      },
      {
        "name": "color-5",
        "price": "",
        "image": "img/prod/var/r-2-5.jpg"
      },
      {
        "name": "color-6",
        "price": "",
        "image": "img/prod/var/r-2-6.jpg"
      },
      {
        "name": "color-7",
        "price": "",
        "image": "img/prod/var/r-2-7.jpg"
      },
      {
        "name": "color-8",
        "price": "",
        "image": "img/prod/var/r-2-8.jpg"
      },
      {
        "name": "color-9",
        "price": "",
        "image": "img/prod/var/r-2-9.jpg"
      }
    ]
  },
  {
    "id": "ap-royal-oak",
    "name": "AP Royal Oak Style",
    "brand": "Audemars Piguet",
    "price": "€65",
    "note": "Octagonal bezel",
    "desc": "Iconic octagonal bezel with a tapisserie dial and integrated steel bracelet.",
    "collection": "watches",
    "subcategory": "ap-style",
    "weight": 1,
    "video": "img/vid/ap-royal-oak.mp4",
    "images": [
      "img/prod/gal/ap-royal-oak-g1.jpg",
      "img/prod/gal/ap-royal-oak-g2.jpg",
      "img/prod/gal/ap-royal-oak-g3.jpg"
    ],
    "keywords": [
      "ap",
      "royal oak",
      "luxury"
    ],
    "variants": [
      {
        "name": "Style-1",
        "price": "",
        "image": "img/prod/var/ap-royal-oak-2.jpg"
      },
      {
        "name": "Style-2",
        "price": "",
        "image": "img/prod/var/ap-royal-oak-1.jpg"
      },
      {
        "name": "Style-3",
        "price": "",
        "image": "img/prod/var/ap-royal-oak-3.jpg"
      },
      {
        "name": "Style-4",
        "price": "",
        "image": "img/prod/var/ap-royal-oak-4.jpg"
      },
      {
        "name": "Style-5",
        "price": "",
        "image": "img/prod/var/ap-royal-oak-5.jpg"
      },
      {
        "name": "Style-6",
        "price": "",
        "image": "img/prod/var/ap-royal-oak-6.jpg"
      },
      {
        "name": "Style-7",
        "price": "",
        "image": "img/prod/var/ap-royal-oak-7.jpg"
      },
      {
        "name": "Style-8",
        "price": "",
        "image": "img/prod/var/ap-royal-oak-8.jpg"
      },
      {
        "name": "Style-9",
        "price": "",
        "image": "img/prod/var/ap-royal-oak-9.jpg"
      }
    ]
  },
  {
    "id": "c-2",
    "name": "Cartier Style",
    "brand": "Cartier",
    "price": "€65",
    "note": "elegant-luxury",
    "desc": "",
    "collection": "watches",
    "subcategory": "cartier-style",
    "weight": 1,
    "video": "img/vid/c-2.mp4",
    "images": [
      "img/prod/gal/c-2-g1.jpg",
      "img/prod/gal/c-2-g2.jpg",
      "img/prod/gal/c-2-g3.jpg"
    ],
    "variants": [
      {
        "name": "Style-1",
        "price": "",
        "image": "img/prod/var/c-2-1.jpg"
      },
      {
        "name": "Style-2",
        "price": "",
        "image": "img/prod/var/c-2-style-2.jpg"
      },
      {
        "name": "Style-3",
        "price": "",
        "image": "img/prod/var/c-2-3.jpg"
      },
      {
        "name": "Style-4",
        "price": "",
        "image": "img/prod/var/c-2-4.jpg"
      },
      {
        "name": "Style-5",
        "price": "",
        "image": "img/prod/var/c-2-5.jpg"
      },
      {
        "name": "Style-6",
        "price": "",
        "image": "img/prod/var/c-2-6.jpg"
      },
      {
        "name": "Style-7",
        "price": "",
        "image": "img/prod/var/c-2-7.jpg"
      },
      {
        "name": "Style-8",
        "price": "",
        "image": "img/prod/var/c-2-8.jpg"
      },
      {
        "name": "Style-9",
        "price": "",
        "image": "img/prod/var/c-2-9.jpg"
      }
    ]
  },
  {
    "id": "t-2",
    "name": "Tissot Style",
    "brand": "Tissot",
    "price": "€65",
    "note": "Luxury-young-passion",
    "desc": "",
    "collection": "watches",
    "subcategory": "tissot-style",
    "weight": 1,
    "video": "img/vid/t-2.mp4",
    "images": [
      "img/prod/gal/t-2-g1.jpg",
      "img/prod/gal/t-2-g2.jpg",
      "img/prod/gal/t-2-g3.jpg"
    ],
    "keywords": [
      "luxury watch",
      "tissot"
    ],
    "variants": [
      {
        "name": "Style -PRX-1",
        "price": "",
        "image": "img/prod/var/t-2-1.jpg"
      },
      {
        "name": "Style -PRX-2",
        "price": "",
        "image": "img/prod/var/t-2-2.jpg"
      },
      {
        "name": "Style -PRX-3",
        "price": "",
        "image": "img/prod/var/t-2-3.jpg"
      },
      {
        "name": "Style -PRX-4",
        "price": "",
        "image": "img/prod/var/t-2-4.jpg"
      },
      {
        "name": "Style-5",
        "price": "",
        "image": "img/prod/var/t-2-5.jpg"
      },
      {
        "name": "Style-6",
        "price": "",
        "image": "img/prod/var/t-2-6.jpg"
      },
      {
        "name": "Style-7",
        "price": "",
        "image": "img/prod/var/t-2-7.jpg"
      },
      {
        "name": "Style-8",
        "price": "",
        "image": "img/prod/var/t-2-8.jpg"
      },
      {
        "name": "Style-9",
        "price": "",
        "image": "img/prod/var/t-2-9.jpg"
      },
      {
        "name": "Style-10",
        "price": "",
        "image": "img/prod/var/t-2-10.jpg"
      }
    ]
  },
  {
    "id": "g-3",
    "name": "Gshock style",
    "brand": "G-Shock",
    "price": "€18",
    "note": "sport-passion-young",
    "desc": "",
    "collection": "watches",
    "subcategory": "swatch",
    "weight": 1,
    "images": [
      "img/prod/gal/g-3-g1.jpg",
      "img/prod/gal/g-3-g2.jpg",
      "img/prod/gal/g-3-g3.jpg"
    ],
    "keywords": [
      "watch",
      "Gshcok",
      "casio",
      "sport watch"
    ],
    "variants": [
      {
        "name": "GA 2100",
        "price": "€18",
        "image": "img/prod/var/g-3-ga-2100.jpg"
      },
      {
        "name": "GA800",
        "price": "€18",
        "image": "img/prod/var/g-3-ga800.jpg"
      },
      {
        "name": "GA110",
        "price": "€18",
        "image": "img/prod/var/g-3-ga110.jpg"
      },
      {
        "name": "GA+BA couple",
        "price": "€30",
        "image": "img/prod/var/g-3-ga-ba-couple.jpg"
      },
      {
        "name": "Moonswatch",
        "price": "€25",
        "image": "img/prod/var/g-3-omega-swatch.jpg"
      },
      {
        "name": "GC-Watch",
        "price": "€30",
        "image": "img/prod/var/g-3-gc-watch.jpg"
      },
      {
        "name": "Moonswatch1969",
        "price": "€32",
        "image": "img/prod/var/g-3-moonswatch.jpg"
      }
    ]
  },
  {
    "id": "patek-nautilus-classic",
    "name": "Patek Philippe Nautilus Classic",
    "brand": "Patek Philippe",
    "price": "€180",
    "note": "Automatic · Rose gold & steel",
    "desc": "Nautilus profile with an integrated bracelet, horizontal-texture dial and automatic movement — the safe best-seller.",
    "collection": "watches",
    "subcategory": "patek-style",
    "weight": 1,
    "images": [
      "img/prod/gal/patek-nautilus-classic-g1.jpg",
      "img/prod/gal/patek-nautilus-classic-g2.jpg",
      "img/prod/gal/patek-nautilus-classic-g3.jpg"
    ],
    "keywords": [
      "patek",
      "patek philippe",
      "nautilus",
      "rose gold",
      "luxury watch"
    ],
    "variants": [
      {
        "name": "Rose gold · Brown",
        "price": "",
        "image": "img/prod/var/patek-nautilus-classic-rose-brown.jpg"
      },
      {
        "name": "Rose gold · Black",
        "price": "",
        "image": "img/prod/var/patek-nautilus-classic-rose-black.jpg"
      },
      {
        "name": "Rose gold · Silver",
        "price": "",
        "image": "img/prod/var/patek-nautilus-classic-rose-silver.jpg"
      },
      {
        "name": "Rose gold · Blue",
        "price": "",
        "image": "img/prod/var/patek-nautilus-classic-rose-blue.jpg"
      },
      {
        "name": "Steel · Grey",
        "price": "",
        "image": "img/prod/var/patek-nautilus-classic-steel-grey.jpg"
      },
      {
        "name": "Steel · Brown",
        "price": "",
        "image": "img/prod/var/patek-nautilus-classic-steel-brown.jpg"
      },
      {
        "name": "Steel · White",
        "price": "",
        "image": "img/prod/var/patek-nautilus-classic-steel-white.jpg"
      }
    ]
  },
  {
    "id": "patek-nautilus-colour",
    "name": "Patek Philippe Nautilus Multicolour",
    "brand": "Patek Philippe",
    "price": "€180",
    "note": "Automatic · Nine dial colours",
    "desc": "Same Nautilus case, a full colour wall of dials — green, ice blue, copper or champagne. Pick one colour per line.",
    "collection": "watches",
    "subcategory": "patek-style",
    "weight": 1,
    "images": [
      "img/prod/gal/patek-nautilus-colour-g1.jpg",
      "img/prod/gal/patek-nautilus-colour-g2.jpg",
      "img/prod/gal/patek-nautilus-colour-g3.jpg"
    ],
    "keywords": [
      "patek",
      "nautilus",
      "coloured dial",
      "green dial",
      "luxury watch"
    ],
    "variants": [
      {
        "name": "Steel · Grey",
        "price": "",
        "image": "img/prod/var/patek-nautilus-colour-steel-grey.jpg"
      },
      {
        "name": "Steel · Copper",
        "price": "",
        "image": "img/prod/var/patek-nautilus-colour-steel-copper.jpg"
      },
      {
        "name": "Steel · Black",
        "price": "",
        "image": "img/prod/var/patek-nautilus-colour-steel-black.jpg"
      },
      {
        "name": "Gold · Silver",
        "price": "",
        "image": "img/prod/var/patek-nautilus-colour-gold-silver.jpg"
      },
      {
        "name": "Two-tone · Silver",
        "price": "",
        "image": "img/prod/var/patek-nautilus-colour-two-tone-silver.jpg"
      },
      {
        "name": "Gold · Champagne",
        "price": "",
        "image": "img/prod/var/patek-nautilus-colour-gold-champagne.jpg"
      },
      {
        "name": "Steel · Green",
        "price": "",
        "image": "img/prod/var/patek-nautilus-colour-steel-green.jpg"
      },
      {
        "name": "Steel · Ice blue",
        "price": "",
        "image": "img/prod/var/patek-nautilus-colour-steel-ice-blue.jpg"
      },
      {
        "name": "Two-tone · Grey",
        "price": "",
        "image": "img/prod/var/patek-nautilus-colour-two-tone-grey.jpg"
      }
    ]
  },
  {
    "id": "patek-nautilus-two-tone",
    "name": "Patek Philippe Nautilus Two-Tone",
    "brand": "Patek Philippe",
    "price": "€180",
    "note": "Automatic · Rose gold & steel",
    "desc": "Two-tone case and bracelet with a coloured dial — the look that sells fastest on Instagram.",
    "collection": "watches",
    "subcategory": "patek-style",
    "weight": 1,
    "images": [
      "img/prod/gal/patek-nautilus-two-tone-g1.jpg",
      "img/prod/gal/patek-nautilus-two-tone-g2.jpg",
      "img/prod/gal/patek-nautilus-two-tone-g3.jpg"
    ],
    "keywords": [
      "patek",
      "nautilus",
      "two tone",
      "rose gold",
      "luxury watch"
    ],
    "variants": [
      {
        "name": "Rose gold · Brown",
        "price": "",
        "image": "img/prod/var/patek-nautilus-two-tone-rose-brown.jpg"
      },
      {
        "name": "Gold · Black",
        "price": "",
        "image": "img/prod/var/patek-nautilus-two-tone-gold-black.jpg"
      },
      {
        "name": "Gold · White",
        "price": "",
        "image": "img/prod/var/patek-nautilus-two-tone-gold-white.jpg"
      },
      {
        "name": "Steel · Green",
        "price": "",
        "image": "img/prod/var/patek-nautilus-two-tone-steel-green.jpg"
      },
      {
        "name": "Rose gold · Blue",
        "price": "",
        "image": "img/prod/var/patek-nautilus-two-tone-rose-blue.jpg"
      },
      {
        "name": "Two-tone · White",
        "price": "",
        "image": "img/prod/var/patek-nautilus-two-tone-two-tone-white.jpg"
      },
      {
        "name": "Steel · Black",
        "price": "",
        "image": "img/prod/var/patek-nautilus-two-tone-steel-black.jpg"
      },
      {
        "name": "Steel · Copper",
        "price": "",
        "image": "img/prod/var/patek-nautilus-two-tone-steel-copper.jpg"
      }
    ]
  },
  {
    "id": "patek-nautilus-blue",
    "name": "Patek Philippe Nautilus Blue Dial",
    "brand": "Patek Philippe",
    "price": "€180",
    "note": "Automatic · Sunburst blue dial",
    "desc": "One clean reference: steel case, sunburst blue dial, integrated bracelet. Easy to stock deep.",
    "collection": "watches",
    "subcategory": "patek-style",
    "weight": 1,
    "images": [
      "img/prod/gal/patek-nautilus-blue-g1.jpg",
      "img/prod/gal/patek-nautilus-blue-g2.jpg",
      "img/prod/gal/patek-nautilus-blue-g3.jpg"
    ],
    "keywords": [
      "patek",
      "nautilus",
      "blue dial",
      "steel",
      "luxury watch"
    ],
    "variants": [
      {
        "name": "Steel · Blue",
        "price": "",
        "image": "img/prod/var/patek-nautilus-blue-steel-blue.jpg"
      }
    ]
  },
  {
    "id": "patek-nautilus-5711",
    "name": "Patek Philippe Nautilus 5711 · Gift Box",
    "brand": "Patek Philippe",
    "price": "€180",
    "note": "Automatic · Gift box included",
    "desc": "Shipped in the original-style presentation box — made for resale and gifting.",
    "collection": "watches",
    "subcategory": "patek-style",
    "weight": 1,
    "images": [
      "img/prod/gal/patek-nautilus-5711-g1.jpg",
      "img/prod/gal/patek-nautilus-5711-g2.jpg",
      "img/prod/gal/patek-nautilus-5711-g3.jpg"
    ],
    "keywords": [
      "patek",
      "nautilus 5711",
      "gift box",
      "luxury watch"
    ],
    "variants": [
      {
        "name": "Rose gold · White",
        "price": "",
        "image": "img/prod/var/patek-nautilus-5711-rose-white.jpg"
      },
      {
        "name": "Gift box · Blue",
        "price": "",
        "image": "img/prod/var/patek-nautilus-5711-gift-box-blue.jpg"
      },
      {
        "name": "Rose gold · Blue",
        "price": "",
        "image": "img/prod/var/patek-nautilus-5711-rose-blue.jpg"
      },
      {
        "name": "Steel · Black",
        "price": "",
        "image": "img/prod/var/patek-nautilus-5711-steel-black.jpg"
      },
      {
        "name": "Rose gold · Black",
        "price": "",
        "image": "img/prod/var/patek-nautilus-5711-rose-black.jpg"
      },
      {
        "name": "Steel · Brown",
        "price": "",
        "image": "img/prod/var/patek-nautilus-5711-steel-brown.jpg"
      }
    ]
  },
  {
    "id": "patek-aquanaut-5167",
    "name": "Patek Philippe Aquanaut Style",
    "brand": "Patek Philippe",
    "price": "€180",
    "note": "Tropical strap · Steel case",
    "desc": "Rounded octagonal bezel, embossed dial and a soft tropical strap — the everyday Patek look.",
    "collection": "watches",
    "subcategory": "patek-style",
    "weight": 1,
    "images": [
      "img/prod/gal/patek-aquanaut-5167-g1.jpg",
      "img/prod/gal/patek-aquanaut-5167-g2.jpg",
      "img/prod/gal/patek-aquanaut-5167-g3.jpg"
    ],
    "keywords": [
      "patek",
      "aquanaut",
      "rubber strap",
      "luxury watch"
    ],
    "variants": [
      {
        "name": "Black",
        "price": "",
        "image": "img/prod/var/patek-aquanaut-5167-black.jpg"
      },
      {
        "name": "Blue",
        "price": "",
        "image": "img/prod/var/patek-aquanaut-5167-blue.jpg"
      },
      {
        "name": "White",
        "price": "",
        "image": "img/prod/var/patek-aquanaut-5167-white.jpg"
      },
      {
        "name": "Pink strap",
        "price": "",
        "image": "img/prod/var/patek-aquanaut-5167-pink-strap.jpg"
      }
    ]
  },
  {
    "id": "patek-aquanaut-steel",
    "name": "Patek Philippe Aquanaut Steel Bracelet",
    "brand": "Patek Philippe",
    "price": "€180",
    "note": "Steel bracelet · Rose gold option",
    "desc": "Aquanaut case on a steel bracelet instead of the strap — dressier, same silhouette.",
    "collection": "watches",
    "subcategory": "patek-style",
    "weight": 1,
    "images": [
      "img/prod/gal/patek-aquanaut-steel-g1.jpg",
      "img/prod/gal/patek-aquanaut-steel-g2.jpg",
      "img/prod/gal/patek-aquanaut-steel-g3.jpg"
    ],
    "keywords": [
      "patek",
      "aquanaut",
      "steel bracelet",
      "luxury watch"
    ],
    "variants": [
      {
        "name": "Steel · Blue",
        "price": "",
        "image": "img/prod/var/patek-aquanaut-steel-steel-blue.jpg"
      },
      {
        "name": "Steel · Black",
        "price": "",
        "image": "img/prod/var/patek-aquanaut-steel-steel-black.jpg"
      },
      {
        "name": "Steel · Brown",
        "price": "",
        "image": "img/prod/var/patek-aquanaut-steel-steel-brown.jpg"
      },
      {
        "name": "Rose gold · Blue",
        "price": "",
        "image": "img/prod/var/patek-aquanaut-steel-rose-blue.jpg"
      },
      {
        "name": "Rose gold · White",
        "price": "",
        "image": "img/prod/var/patek-aquanaut-steel-rose-white.jpg"
      },
      {
        "name": "Rose gold · Black",
        "price": "",
        "image": "img/prod/var/patek-aquanaut-steel-rose-black.jpg"
      }
    ]
  },
  {
    "id": "patek-aquanaut-rose",
    "name": "Patek Philippe Aquanaut Rose Gold",
    "brand": "Patek Philippe",
    "price": "€180",
    "note": "Rose gold case · Colour strap",
    "desc": "Rose gold case with matching colour strap — green, brown and blue are the ones customers ask for.",
    "collection": "watches",
    "subcategory": "patek-style",
    "weight": 1,
    "images": [
      "img/prod/gal/patek-aquanaut-rose-g1.jpg",
      "img/prod/gal/patek-aquanaut-rose-g2.jpg",
      "img/prod/gal/patek-aquanaut-rose-g3.jpg"
    ],
    "keywords": [
      "patek",
      "aquanaut",
      "rose gold",
      "colour strap",
      "luxury watch"
    ],
    "variants": [
      {
        "name": "Steel · Green",
        "price": "",
        "image": "img/prod/var/patek-aquanaut-rose-steel-green.jpg"
      },
      {
        "name": "Gold · White",
        "price": "",
        "image": "img/prod/var/patek-aquanaut-rose-gold-white.jpg"
      },
      {
        "name": "Rose gold · Black",
        "price": "",
        "image": "img/prod/var/patek-aquanaut-rose-rose-black.jpg"
      },
      {
        "name": "Steel · Green strap",
        "price": "",
        "image": "img/prod/var/patek-aquanaut-rose-steel-black-green.jpg"
      },
      {
        "name": "Rose gold · Brown",
        "price": "",
        "image": "img/prod/var/patek-aquanaut-rose-rose-brown.jpg"
      },
      {
        "name": "Rose gold · Blue",
        "price": "",
        "image": "img/prod/var/patek-aquanaut-rose-rose-blue.jpg"
      },
      {
        "name": "Steel · Blue",
        "price": "",
        "image": "img/prod/var/patek-aquanaut-rose-steel-blue.jpg"
      }
    ]
  },
  {
    "id": "apple-watch-11",
    "name": "Apple Watch",
    "brand": "Apple",
    "price": "€30",
    "note": "smart watch-care your daily routine",
    "desc": "Bigger, brighter display with advanced health tracking and fast charging.",
    "collection": "other",
    "subcategory": "smart-watch",
    "weight": 0.4,
    "popular": true,
    "keywords": [
      "apple",
      "watch",
      "smart"
    ],
    "variants": [
      {
        "name": "S11",
        "price": "",
        "image": "img/prod/var/apple-watch-11-s11.jpg"
      },
      {
        "name": "Ultra3",
        "price": "",
        "image": "img/prod/var/apple-watch-11-ultra3.jpg"
      },
      {
        "name": "S12",
        "price": "",
        "image": "img/prod/var/apple-watch-11-s12.jpg"
      },
      {
        "name": "Ultra4",
        "price": "",
        "image": "img/prod/var/apple-watch-11-ultra4.jpg"
      }
    ]
  },
  {
    "id": "galaxy-watch",
    "name": "Galaxy Watch",
    "brand": "Samsung",
    "price": "€30",
    "note": "AMOLED · GPS",
    "desc": "Rugged titanium-style smartwatch with a bright AMOLED display and multi-day battery.",
    "collection": "other",
    "subcategory": "smart-watch",
    "weight": 0.4,
    "keywords": [
      "samsung",
      "galaxy",
      "smart",
      "watch"
    ],
    "variants": [
      {
        "name": "Galaxy serial 8",
        "price": "",
        "image": "img/prod/var/galaxy-watch-serial8-classic.jpg"
      },
      {
        "name": "Galaxy ultra",
        "price": "",
        "image": "img/prod/var/galaxy-watch-galaxy-ultra.jpg"
      },
      {
        "name": "Galaxyserial 9",
        "price": "",
        "image": "img/prod/var/galaxy-watch-serial-9.jpg"
      },
      {
        "name": "Galaxyultra2",
        "price": "",
        "image": "img/prod/var/galaxy-watch-ultra2.jpg"
      }
    ]
  },
  {
    "id": "dyson-airwrap",
    "name": "Dyson Airwrap Style",
    "brand": "Dyson",
    "price": "€150",
    "note": "Multi-styler",
    "desc": "Curl, wave, smooth and dry with no extreme heat, using controlled Coanda airflow.",
    "collection": "hair-dryers",
    "weight": 5,
    "images": [
      "img/prod/gal/dyson-airwrap-g1.jpg",
      "img/prod/gal/dyson-airwrap-g2.jpg",
      "img/prod/gal/dyson-airwrap-g3.jpg"
    ],
    "keywords": [
      "dyson",
      "airwrap",
      "styler"
    ],
    "variants": [
      {
        "name": "HS05-1",
        "price": "€135",
        "image": "img/prod/var/dyson-airwrap-1.jpg"
      },
      {
        "name": "HS05-2",
        "price": "€135",
        "image": "img/prod/var/dyson-airwrap-2.jpg"
      },
      {
        "name": "HS05-3",
        "price": "€135",
        "image": "img/prod/var/dyson-airwrap-3.jpg"
      },
      {
        "name": "HS05-4",
        "price": "€135",
        "image": "img/prod/var/dyson-airwrap-hs05-4.jpg"
      },
      {
        "name": "HS08-1",
        "price": "€145",
        "image": "img/prod/var/dyson-airwrap-hs08-1.jpg"
      },
      {
        "name": "HS08-2",
        "price": "€145",
        "image": "img/prod/var/dyson-airwrap-hs08-2.jpg"
      },
      {
        "name": "HS08-3",
        "price": "€145",
        "image": "img/prod/var/dyson-airwrap-hs08-3.jpg"
      },
      {
        "name": "HS08-4",
        "price": "€145",
        "image": "img/prod/var/dyson-airwrap-hs08-4.jpg"
      },
      {
        "name": "Hs09-1",
        "price": "€150",
        "image": "img/prod/var/dyson-airwrap-hs09-1.jpg"
      },
      {
        "name": "Hs09-2",
        "price": "€150",
        "image": "img/prod/var/dyson-airwrap-hs09-2.jpg"
      }
    ]
  },
  {
    "id": "d",
    "name": "Dyson airstrait style",
    "brand": "Dyson",
    "price": "€130",
    "note": "tempreture control-harmless-gift box",
    "desc": "",
    "collection": "hair-dryers",
    "subcategory": "hair-care",
    "weight": 3,
    "images": [
      "img/prod/gal/d-g1.jpg",
      "img/prod/gal/d-g2.jpg",
      "img/prod/gal/d-g3.jpg"
    ],
    "variants": [
      {
        "name": "Classic",
        "price": "",
        "image": "img/prod/var/d-1.jpg"
      },
      {
        "name": "Gift box",
        "price": "",
        "image": "img/prod/var/d-2.jpg"
      }
    ]
  },
  {
    "id": "dyson-v15",
    "name": "Dyson V15 detective",
    "brand": "Dyson",
    "price": "€165",
    "note": "Cordless · HEPA",
    "desc": "High-torque cordless vacuum with laser dust detection and full-machine HEPA filtration.",
    "collection": "hair-dryers",
    "subcategory": "vacuum-cleaners",
    "weight": 7,
    "keywords": [
      "dyson",
      "v15",
      "vacuum",
      "cordless"
    ],
    "variants": [
      {
        "name": "V15 submarine",
        "price": "€180",
        "image": "img/prod/var/dyson-v15-v15-submarine.jpg"
      },
      {
        "name": "V15 detective",
        "price": "",
        "image": "img/prod/var/dyson-v15-v15-detective.jpg"
      }
    ]
  },
  {
    "id": "prada-glasses",
    "name": "Prada Style Sunglasses",
    "brand": "Prada",
    "price": "€35",
    "note": "Gold accents",
    "desc": "Slim metal frame with signature gold-tone detailing and gradient lenses.",
    "collection": "sunglasses",
    "subcategory": "luxury",
    "weight": 0.3,
    "keywords": [
      "prada",
      "sunglasses",
      "luxury",
      "glasses"
    ],
    "variants": [
      {
        "name": "1",
        "price": "",
        "image": "img/prod/var/prada-glasses-1.jpg"
      },
      {
        "name": "2",
        "price": "",
        "image": "img/prod/var/prada-glasses-2.jpg"
      },
      {
        "name": "3",
        "price": "",
        "image": "img/prod/var/prada-glasses-3.jpg"
      }
    ]
  },
  {
    "id": "r-3",
    "name": "Rayban style sunglasses",
    "brand": "Ray-Ban",
    "price": "€35",
    "note": "fashion-uvprotection",
    "desc": "",
    "collection": "sunglasses",
    "subcategory": "luxury",
    "weight": 0.3,
    "keywords": [
      "rayban",
      "sunglasses"
    ],
    "variants": [
      {
        "name": "1",
        "price": "",
        "image": "img/prod/var/r-3-1.jpg"
      },
      {
        "name": "2",
        "price": "",
        "image": "img/prod/var/r-3-2.jpg"
      },
      {
        "name": "3",
        "price": "",
        "image": "img/prod/var/r-3-3.jpg"
      },
      {
        "name": "4",
        "price": "",
        "image": "img/prod/var/r-3-4.jpg"
      },
      {
        "name": "5",
        "price": "",
        "image": "img/prod/var/r-3-5.jpg"
      },
      {
        "name": "6",
        "price": "",
        "image": "img/prod/var/r-3-6.jpg"
      },
      {
        "name": "7",
        "price": "",
        "image": "img/prod/var/r-3-7.jpg"
      },
      {
        "name": "8",
        "price": "",
        "image": "img/prod/var/r-3-8.jpg"
      },
      {
        "name": "9",
        "price": "",
        "image": "img/prod/var/r-3-9.jpg"
      }
    ]
  },
  {
    "id": "gentle-monster",
    "name": "LV style sunglasses",
    "brand": "Louis Vuitton",
    "price": "€35",
    "note": "Acetate frame",
    "desc": "Chunky acetate silhouette with a sculpted browline and UV400 lenses.",
    "collection": "sunglasses",
    "subcategory": "luxury",
    "weight": 0.3,
    "keywords": [
      "LV",
      "luxury",
      "sunglasses"
    ],
    "variants": [
      {
        "name": "1",
        "price": "",
        "image": "img/prod/var/gentle-monster-1.jpg"
      },
      {
        "name": "2",
        "price": "",
        "image": "img/prod/var/gentle-monster-2.jpg"
      },
      {
        "name": "3",
        "price": "",
        "image": "img/prod/var/gentle-monster-3.jpg"
      },
      {
        "name": "4",
        "price": "",
        "image": "img/prod/var/gentle-monster-4.jpg"
      },
      {
        "name": "5",
        "price": "",
        "image": "img/prod/var/gentle-monster-5.jpg"
      },
      {
        "name": "6",
        "price": "",
        "image": "img/prod/var/gentle-monster-6.jpg"
      },
      {
        "name": "7",
        "price": "",
        "image": "img/prod/var/gentle-monster-7.jpg"
      },
      {
        "name": "8",
        "price": "",
        "image": "img/prod/var/gentle-monster-8.jpg"
      },
      {
        "name": "9",
        "price": "",
        "image": "img/prod/var/gentle-monster-9.jpg"
      }
    ]
  },
  {
    "id": "rayban-meta",
    "name": "Ray-Ban Meta AI Glasses",
    "brand": "Ray-Ban",
    "price": "€75",
    "note": "Camera · Voicerecord- AI-real translation",
    "desc": "Hands-free capture, open-ear audio and a built-in voice assistant in a classic frame.",
    "collection": "other",
    "subcategory": "ai-glasses",
    "weight": 0.4,
    "keywords": [
      "rayban",
      "meta",
      "ai",
      "smart glasses"
    ],
    "variants": [
      {
        "name": "MT5",
        "price": "€60",
        "image": "img/prod/var/rayban-meta-mt5.jpg"
      },
      {
        "name": "Rayban meta gen2",
        "price": "",
        "image": ""
      }
    ]
  },
  {
    "id": "gan-65w",
    "name": "GaN Fast Charger 45W",
    "brand": "EddySupply",
    "price": "€8",
    "note": "USB-C · 2-port",
    "desc": "Compact GaN charger delivering 65W across three ports for laptop, tablet and phone.",
    "collection": "chargers",
    "subcategory": "chargers",
    "weight": 0.1,
    "keywords": [
      "charger",
      "usb-c",
      "gan"
    ],
    "variants": [
      {
        "name": "25W adapter",
        "price": "€4",
        "image": "img/prod/var/gan-65w-1.jpg"
      },
      {
        "name": "25W  fit",
        "price": "€6",
        "image": "img/prod/var/gan-65w-25w-fit.jpg"
      },
      {
        "name": "45W fit",
        "price": "€8",
        "image": "img/prod/var/gan-65w-45w-fit.jpg"
      },
      {
        "name": "45W adapter",
        "price": "€6",
        "image": "img/prod/var/gan-65w-45w-adapter.jpg"
      }
    ]
  },
  {
    "id": "magsafe-pad",
    "name": "cellphone charger",
    "brand": "EddySupply",
    "price": "from€2.2",
    "note": "20W fast charger",
    "desc": "Magnetic 15W wireless charging pad with an aluminium shell and slip-free base.",
    "collection": "chargers",
    "subcategory": "chargers",
    "weight": 0.15,
    "keywords": [
      "magsafe",
      "wireless",
      "charger"
    ],
    "variants": [
      {
        "name": "20W adapter",
        "price": "€2.2",
        "image": "img/prod/var/magsafe-pad-20w-charger.jpg"
      },
      {
        "name": "lightning cable",
        "price": "€2.2",
        "image": "img/prod/var/magsafe-pad-cable.jpg"
      },
      {
        "name": "usb-c cable",
        "price": "€2.2",
        "image": "img/prod/var/magsafe-pad-usb-c-cable.jpg"
      },
      {
        "name": "charger fit",
        "price": "€4",
        "image": "img/prod/var/magsafe-pad-charger-fit.jpg"
      },
      {
        "name": "wireless",
        "price": "€6",
        "image": "img/prod/var/magsafe-pad-wireless.jpg"
      },
      {
        "name": "magsafe pack",
        "price": "€8",
        "image": "img/prod/var/magsafe-pad-magsafe-pack.jpg"
      }
    ]
  },
  {
    "id": "iphone-case-clear",
    "name": "iPhone 17 official case",
    "brand": "EddySupply",
    "price": "€6",
    "note": "MagSafe compatible",
    "desc": "Slim clear case with reinforced corners and a full-strength MagSafe magnet ring.",
    "collection": "chargers",
    "subcategory": "phonecase",
    "weight": 0.15,
    "keywords": [
      "iphone",
      "case",
      "clear"
    ],
    "variants": [
      {
        "name": "clear",
        "price": "",
        "image": "img/prod/var/iphone-case-clear-clear.jpg"
      },
      {
        "name": "Woven",
        "price": "",
        "image": "img/prod/var/iphone-case-clear-woven.jpg"
      },
      {
        "name": "silicon",
        "price": "",
        "image": "img/prod/var/iphone-case-clear-silicon.jpg"
      }
    ]
  },
  {
    "id": "leather-case",
    "name": "Otter style phoncase",
    "brand": "EddySupply",
    "price": "€5",
    "note": "premium protectiion-magsafe",
    "desc": "",
    "collection": "chargers",
    "subcategory": "phonecase",
    "weight": 0.15,
    "keywords": [
      "otter",
      "case",
      "iphone"
    ],
    "variants": [
      {
        "name": "defender",
        "price": "",
        "image": "img/prod/var/leather-case-silicon-protection.jpg"
      },
      {
        "name": "symmetry+",
        "price": "",
        "image": "img/prod/var/leather-case-semmetry.jpg"
      }
    ]
  },
  {
    "id": "j-2",
    "name": "JBL Charge6",
    "brand": "JBL",
    "price": "€20",
    "note": "Portable · Waterproof",
    "desc": "",
    "collection": "speakers",
    "weight": 1.2,
    "video": "img/vid/j-2.mp4",
    "images": [
      "img/prod/gal/j-2-g2.jpg",
      "img/prod/gal/j-2-g1.jpg",
      "img/prod/gal/j-2-g3.jpg"
    ],
    "keywords": [
      "speaker",
      "JBL",
      "Charge"
    ],
    "variants": [
      {
        "name": "Black",
        "price": "",
        "image": "img/prod/var/j-2-black.jpg"
      },
      {
        "name": "Red",
        "price": "",
        "image": "img/prod/var/j-2-red.jpg"
      },
      {
        "name": "Purple",
        "price": "",
        "image": "img/prod/var/j-2-purple.jpg"
      },
      {
        "name": "Blue",
        "price": "",
        "image": "img/prod/var/j-2-blue.jpg"
      }
    ]
  },
  {
    "id": "b",
    "name": "JBL boom box4",
    "brand": "JBL",
    "price": "€40",
    "note": "protable-bass sound-logo",
    "desc": "",
    "collection": "speakers",
    "weight": 2.93,
    "video": "img/vid/b.mp4",
    "images": [
      "img/prod/gal/b-g1.jpg",
      "img/prod/gal/b-g2.jpg",
      "img/prod/gal/b-g3.jpg"
    ],
    "keywords": [
      "JBL",
      "boom box",
      "portable"
    ],
    "variants": [
      {
        "name": "Black",
        "price": "",
        "image": "img/prod/var/b-1.jpg"
      },
      {
        "name": "Blue",
        "price": "",
        "image": "img/prod/var/b-2.jpg"
      },
      {
        "name": "Camo",
        "price": "",
        "image": "img/prod/var/b-3.jpg"
      }
    ]
  },
  {
    "id": "s-2",
    "name": "Sony style",
    "brand": "Sony",
    "price": "€18",
    "note": "bluetooth 5.2-mini",
    "desc": "",
    "collection": "speakers",
    "weight": 0.6,
    "images": [
      "img/prod/gal/s-2-g1.jpg",
      "img/prod/gal/s-2-g2.jpg",
      "img/prod/gal/s-2-g3.jpg"
    ]
  },
  {
    "id": "boom-tower",
    "name": "Party Tower 120 Speaker",
    "brand": "EddySupply",
    "price": "€180",
    "note": "LED · Karaoke ready-outdoor swimming pool",
    "desc": "Tall-format party speaker with synchronised LED lighting and dual mic inputs for karaoke.",
    "collection": "speakers",
    "weight": 15,
    "video": "img/vid/boom-tower.mp4",
    "keywords": [
      "party",
      "tower",
      "karaoke"
    ],
    "variants": [
      {
        "name": "party box120",
        "price": "€180",
        "image": "img/prod/var/boom-tower-party-box120.jpg"
      },
      {
        "name": "partybox 320",
        "price": "€225",
        "image": "img/prod/var/boom-tower-partybox-320.jpg"
      }
    ]
  },
  {
    "id": "s",
    "name": "security camera",
    "brand": "EddySupply",
    "price": "€59",
    "note": "dual lens dual views-AI alert",
    "desc": "",
    "collection": "other",
    "subcategory": "other-products",
    "weight": 0.4,
    "keywords": [
      "camera",
      "security"
    ],
    "variants": [
      {
        "name": "dual lens",
        "price": "",
        "image": ""
      }
    ]
  },
  {
    "id": "n",
    "name": "NFC card",
    "brand": "Custom",
    "price": "€2",
    "note": "NFC card-google card",
    "desc": "tap and rate you  five star",
    "collection": "other",
    "subcategory": "other-products",
    "moq": "30",
    "weight": 0.4,
    "popular": true,
    "video": "img/vid/n.mp4",
    "images": [
      "img/prod/gal/n-g1.jpg",
      "img/prod/gal/n-g2.jpg",
      "img/prod/gal/n-g3.jpg"
    ],
    "keywords": [
      "NFC",
      "google"
    ],
    "variants": [
      {
        "name": "Sticker",
        "price": "",
        "image": "img/prod/var/n-sticker.jpg"
      },
      {
        "name": "Stand white-1",
        "price": "",
        "image": "img/prod/var/n-stand-white.jpg"
      },
      {
        "name": "Stand black-1",
        "price": "",
        "image": "img/prod/var/n-stand-black.jpg"
      },
      {
        "name": "Stand white-2",
        "price": "",
        "image": "img/prod/var/n-stand-white-2.jpg"
      },
      {
        "name": "Stand black-2",
        "price": "",
        "image": "img/prod/var/n-stand-black-2.jpg"
      },
      {
        "name": "Round sticker-white",
        "price": "",
        "image": "img/prod/var/n-round-sticker.jpg"
      },
      {
        "name": "Round sticker-black",
        "price": "",
        "image": "img/prod/var/n-round-sticker-black.jpg"
      },
      {
        "name": "Key style",
        "price": "",
        "image": "img/prod/var/n-key-style.jpg"
      },
      {
        "name": "More style",
        "price": "",
        "image": "img/prod/var/n-more-styl.jpg"
      }
    ]
  },
  {
    "id": "m",
    "name": "Nike mind001",
    "brand": "Nike",
    "price": "€25",
    "note": "foot massage",
    "desc": "",
    "collection": "clothes-and-shoes",
    "subcategory": "shoes",
    "weight": 2,
    "keywords": [
      "nike",
      "shoes",
      "mind001"
    ],
    "variants": [
      {
        "name": "red",
        "price": "",
        "image": "img/prod/var/m-1.jpg"
      },
      {
        "name": "beige",
        "price": "",
        "image": "img/prod/var/m-2.jpg"
      },
      {
        "name": "black",
        "price": "",
        "image": "img/prod/var/m-3.jpg"
      },
      {
        "name": "grey",
        "price": "",
        "image": "img/prod/var/m-4.jpg"
      },
      {
        "name": "blue",
        "price": "",
        "image": "img/prod/var/m-blue.jpg"
      },
      {
        "name": "green",
        "price": "",
        "image": "img/prod/var/m-green.jpg"
      }
    ]
  },
  {
    "id": "g",
    "name": "Gucci style luxury bags",
    "brand": "Gucci",
    "price": "€85",
    "note": "leather-metal-logo",
    "desc": "",
    "collection": "sunglasses",
    "subcategory": "luxury-bags",
    "weight": 2.5,
    "variants": [
      {
        "name": "1",
        "price": "",
        "image": "img/prod/var/g-1.jpg"
      },
      {
        "name": "2",
        "price": "",
        "image": "img/prod/var/g-2.jpg"
      },
      {
        "name": "3",
        "price": "",
        "image": "img/prod/var/g-3.jpg"
      },
      {
        "name": "4",
        "price": "",
        "image": "img/prod/var/g-4.jpg"
      },
      {
        "name": "5",
        "price": "",
        "image": "img/prod/var/g-5.jpg"
      }
    ]
  },
  {
    "id": "l",
    "name": "LV style bags",
    "brand": "Louis Vuitton",
    "price": "€85",
    "note": "fashional-elegance-metal logo",
    "desc": "",
    "collection": "sunglasses",
    "subcategory": "luxury-bags",
    "weight": 2.5,
    "variants": [
      {
        "name": "1",
        "price": "",
        "image": ""
      },
      {
        "name": "2",
        "price": "",
        "image": "img/prod/var/l-2.jpg"
      },
      {
        "name": "3",
        "price": "",
        "image": "img/prod/var/l-3.jpg"
      },
      {
        "name": "4",
        "price": "",
        "image": "img/prod/var/l-4.jpg"
      },
      {
        "name": "5",
        "price": "",
        "image": "img/prod/var/l-5.jpg"
      },
      {
        "name": "6",
        "price": "",
        "image": "img/prod/var/l-6.jpg"
      }
    ]
  },
  {
    "id": "g-2",
    "name": "Goyard bags",
    "brand": "Goyard",
    "price": "€8",
    "note": "understated luxury: featuring a feather-light, hand-painted Y-pattern that speaks only to those who truly know.",
    "desc": "",
    "collection": "sunglasses",
    "subcategory": "luxury-bags",
    "weight": 0.2,
    "variants": [
      {
        "name": "Card wallet-Green",
        "price": "€8",
        "image": "img/prod/var/g-2-1.jpg"
      },
      {
        "name": "Card wallet-blue",
        "price": "",
        "image": "img/prod/var/g-2-card-wallet-blue.jpg"
      },
      {
        "name": "Card wallet-White",
        "price": "",
        "image": "img/prod/var/g-2-card-wallet-white.jpg"
      },
      {
        "name": "Card wallet-more colors",
        "price": "",
        "image": "img/prod/var/g-2-card-wallet-more-colors.jpg"
      },
      {
        "name": "Cash Wallet",
        "price": "€10",
        "image": "img/prod/var/g-2-2.jpg"
      }
    ]
  },
  {
    "id": "t",
    "name": "Tom Ford style 100ml",
    "brand": "Tom Ford",
    "price": "€18",
    "note": "Bold Luxury-Private Sensuality-Scent of Power",
    "desc": "",
    "collection": "perfumes",
    "subcategory": "best-sellers",
    "moq": "12 pcs",
    "weight": 0.5,
    "video": "img/vid/t.mp4",
    "images": [
      "img/prod/gal/t-g1.jpg",
      "img/prod/gal/t-g2.jpg",
      "img/prod/gal/t-g3.jpg"
    ],
    "keywords": [
      "tom ford",
      "luxury",
      "scent"
    ],
    "variants": [
      {
        "name": "TOBACCO VANILLE (EDP)",
        "price": "",
        "image": "img/prod/var/t-1.jpg"
      },
      {
        "name": "TF OUD WOOD(EDP)",
        "price": "",
        "image": "img/prod/var/t-2.jpg"
      },
      {
        "name": "TF LOST CHERRY",
        "price": "",
        "image": "img/prod/var/t-3.jpg"
      },
      {
        "name": "TF Soleil DE FEU EDP",
        "price": "",
        "image": "img/prod/var/t-4.jpg"
      },
      {
        "name": "Cafe Rose EDP",
        "price": "",
        "image": "img/prod/var/t-cafe-rose-edp.jpg"
      },
      {
        "name": "SOLEIL BLANC(EDP)",
        "price": "",
        "image": "img/prod/var/t-6.jpg"
      },
      {
        "name": "TF Bitter Peach EDP",
        "price": "",
        "image": "img/prod/var/t-tf-bitter-peach-edp.jpg"
      },
      {
        "name": "TF Fabulous EDP",
        "price": "",
        "image": "img/prod/var/t-tf-fabulous-edp.jpg"
      },
      {
        "name": "TF Ombre Leather Parfum",
        "price": "",
        "image": "img/prod/var/t-5.jpg"
      },
      {
        "name": "TF Ombre Leather EDT",
        "price": "",
        "image": "img/prod/var/t-tf-ombre-leather-edt.jpg"
      },
      {
        "name": "TF Ombre Leather EDP",
        "price": "",
        "image": "img/prod/var/t-tf-ombre-leather-edp.jpg"
      }
    ]
  },
  {
    "id": "c",
    "name": "Carolina Herrera style 80ml",
    "brand": "Carolina Herrera",
    "price": "€18",
    "note": "Embrace your duality, rule with fearless elegance",
    "desc": "it is good to be bad",
    "collection": "perfumes",
    "subcategory": "best-sellers",
    "moq": "12 pcs",
    "weight": 0.5,
    "images": [
      "img/prod/gal/c-g1.jpg",
      "img/prod/gal/c-g2.jpg",
      "img/prod/gal/c-g3.jpg"
    ],
    "variants": [
      {
        "name": "GOOD GIRL COILECTOR EDTTION (EDP)",
        "price": "",
        "image": "img/prod/var/c-1.jpg"
      },
      {
        "name": "Very Good Girl Glam EDP",
        "price": "",
        "image": "img/prod/var/c-very-good-girl-glam-edp.jpg"
      },
      {
        "name": "Good Girl Supreme EDP",
        "price": "",
        "image": "img/prod/var/c-3.jpg"
      },
      {
        "name": "Good Girl Elixir",
        "price": "",
        "image": "img/prod/var/c-4.jpg"
      },
      {
        "name": "Good Girl  EDP",
        "price": "",
        "image": "img/prod/var/c-6.jpg"
      },
      {
        "name": "GOOD GIRL BLUSH (EDP)",
        "price": "",
        "image": "img/prod/var/c-5.jpg"
      },
      {
        "name": "Good Girl Sparkling Ice",
        "price": "",
        "image": "img/prod/var/c-good-girl-sparkling-ice.jpg"
      },
      {
        "name": "Bad Boy EDT",
        "price": "",
        "image": "img/prod/var/c-7.jpg"
      },
      {
        "name": "Bad Boy EDP",
        "price": "",
        "image": "img/prod/var/c-8.jpg"
      },
      {
        "name": "212 Men EDT",
        "price": "",
        "image": "img/prod/var/c-9.jpg"
      },
      {
        "name": "212 Sexy Men EDT",
        "price": "",
        "image": "img/prod/var/c-212-sexy-men.jpg"
      },
      {
        "name": "212 Sexy EDP",
        "price": "",
        "image": "img/prod/var/c-10.jpg"
      }
    ]
  },
  {
    "id": "jean-paul-gaultter",
    "name": "Jean Paul Gaultier style 125ml",
    "brand": "Jean Paul Gaultier",
    "price": "€18",
    "note": "A sensory manifesto for the fearless: Celebrate diversity, embrace the scandal",
    "desc": "",
    "collection": "perfumes",
    "subcategory": "best-sellers",
    "moq": "12 pcs",
    "weight": 0.5,
    "images": [
      "img/prod/gal/jean-paul-gaultter-g1.jpg",
      "img/prod/gal/jean-paul-gaultter-g3.jpg",
      "img/prod/gal/jean-paul-gaultter-g2.jpg"
    ],
    "keywords": [
      "perfumes",
      "JPG",
      "le male"
    ],
    "variants": [
      {
        "name": "JPG Gaultier Divine 100ml",
        "price": "",
        "image": "img/prod/var/jean-paul-gaultter-jpg-divine-100ml.jpg"
      },
      {
        "name": "JPG  Le Male Elixir",
        "price": "",
        "image": "img/prod/var/jean-paul-gaultter-2.jpg"
      },
      {
        "name": "JPG  Le Male Le Parfum",
        "price": "",
        "image": "img/prod/var/jean-paul-gaultter-7.jpg"
      },
      {
        "name": "JPG  Le Male Paradise Garden",
        "price": "",
        "image": "img/prod/var/jean-paul-gaultter-9.jpg"
      },
      {
        "name": "JPG Ultra  Male EDT",
        "price": "",
        "image": "img/prod/var/jean-paul-gaultter-6.jpg"
      },
      {
        "name": "JPG Le Beau Le Parfum EDP",
        "price": "",
        "image": "img/prod/var/jean-paul-gaultter-3.jpg"
      },
      {
        "name": "JPG Le Beau",
        "price": "",
        "image": "img/prod/var/jean-paul-gaultter-4.jpg"
      },
      {
        "name": "JPG Le Beau  EDT",
        "price": "",
        "image": "img/prod/var/jean-paul-gaultter-5.jpg"
      },
      {
        "name": "JPG Le Beau Narciso EDP",
        "price": "",
        "image": "img/prod/var/jean-paul-gaultter-jpg-le-beau-narciso-edp-125ml.jpg"
      },
      {
        "name": "JPG  Le Beau EDP",
        "price": "",
        "image": "img/prod/var/jean-paul-gaultter-11.jpg"
      },
      {
        "name": "JPG La Belle Flower Edition",
        "price": "",
        "image": "img/prod/var/jean-paul-gaultter-8.jpg"
      },
      {
        "name": "JPG La Belle EDP intens",
        "price": "",
        "image": "img/prod/var/jean-paul-gaultter-10.jpg"
      },
      {
        "name": "JPG La Belle Paradise Garden",
        "price": "",
        "image": "img/prod/var/jean-paul-gaultter-jpg-la-belle-paradise-garden125ml.jpg"
      },
      {
        "name": "JPG Scandal Le Parfum for man 100ml",
        "price": "",
        "image": "img/prod/var/jean-paul-gaultter-12.jpg"
      },
      {
        "name": "JPG Scandal Le Parfum for women 100ml",
        "price": "",
        "image": "img/prod/var/jean-paul-gaultter-13.jpg"
      },
      {
        "name": "JPG Scandal EDT 100ml",
        "price": "",
        "image": "img/prod/var/jean-paul-gaultter-jpg-scandal-edt-100ml.jpg"
      }
    ]
  },
  {
    "id": "p",
    "name": "popular perfumes",
    "brand": "Various",
    "price": "€18",
    "note": "popular hot perfumes",
    "desc": "",
    "collection": "perfumes",
    "subcategory": "best-sellers",
    "moq": "12 pcs",
    "weight": 0.5,
    "images": [
      "img/prod/gal/p-g1.jpg",
      "img/prod/gal/p-g2.jpg",
      "img/prod/gal/p-g3.jpg"
    ],
    "keywords": [
      "perfumes. prada",
      "Xejoff",
      "YSL"
    ],
    "variants": [
      {
        "name": "xerjoff erba pura",
        "price": "",
        "image": "img/prod/var/p-creed-pura-herb.jpg"
      },
      {
        "name": "xerjoff  coro",
        "price": "",
        "image": "img/prod/var/p-xerjoff-coro.jpg"
      },
      {
        "name": "xerjoff Accento",
        "price": "",
        "image": "img/prod/var/p-xerjoff-accento.jpg"
      },
      {
        "name": "marly layton",
        "price": "",
        "image": "img/prod/var/p-marly-layton.jpg"
      },
      {
        "name": "creed",
        "price": "",
        "image": "img/prod/var/p-creed.jpg"
      },
      {
        "name": "YSL libre",
        "price": "",
        "image": "img/prod/var/p-ysl-libre.jpg"
      },
      {
        "name": "YSL saint laurent",
        "price": "",
        "image": "img/prod/var/p-ysl-saint-laurent.jpg"
      },
      {
        "name": "Prada Doxe EDP",
        "price": "",
        "image": "img/prod/var/p-prada.jpg"
      },
      {
        "name": "Prada Doxe intense EDP",
        "price": "",
        "image": "img/prod/var/p-prada-doxe-intense-edp.jpg"
      },
      {
        "name": "Prada Luna Roosa EDT",
        "price": "",
        "image": "img/prod/var/p-prada-2.jpg"
      },
      {
        "name": "Prada Luna Roosa  Ocean EDP",
        "price": "",
        "image": "img/prod/var/p-prada-luna-roosa-ocean-edp.jpg"
      }
    ]
  },
  {
    "id": "v",
    "name": "Versace style 100ml",
    "brand": "Versace",
    "price": "€18",
    "note": "love-sex-passion",
    "desc": "",
    "collection": "perfumes",
    "subcategory": "best-sellers",
    "moq": "12 pcs",
    "weight": 0.5,
    "video": "img/vid/v.mp4",
    "images": [
      "img/prod/gal/v-g1.jpg",
      "img/prod/gal/v-g2.jpg",
      "img/prod/gal/v-g3.jpg"
    ],
    "variants": [
      {
        "name": "Pour Femme EDP",
        "price": "",
        "image": "img/prod/var/v-1.jpg"
      },
      {
        "name": "Pour homme EDT",
        "price": "",
        "image": "img/prod/var/v-2.jpg"
      },
      {
        "name": "Crystal Noir EDT 90ml",
        "price": "",
        "image": "img/prod/var/v-3.jpg"
      },
      {
        "name": "Bright Crystal Absolu 90ml",
        "price": "",
        "image": "img/prod/var/v-4.jpg"
      },
      {
        "name": "Pour homme Dylan blue",
        "price": "",
        "image": "img/prod/var/v-5.jpg"
      },
      {
        "name": "Eros EDT",
        "price": "",
        "image": "img/prod/var/v-6.jpg"
      },
      {
        "name": "Eros Flame EDP",
        "price": "",
        "image": "img/prod/var/v-7.jpg"
      },
      {
        "name": "Eros Energy",
        "price": "",
        "image": "img/prod/var/v-8.jpg"
      },
      {
        "name": "Eros Parfum",
        "price": "",
        "image": "img/prod/var/v-9.jpg"
      },
      {
        "name": "Versense",
        "price": "",
        "image": "img/prod/var/v-versense-100ml.jpg"
      },
      {
        "name": "Oud Noir Pour Homme",
        "price": "",
        "image": "img/prod/var/v-oud-noir-pour-homme-100ml.jpg"
      }
    ]
  },
  {
    "id": "l-2",
    "name": "LV style perfume",
    "brand": "Louis Vuitton",
    "price": "€30",
    "note": "Wear the art of travel, embrace your endless journey",
    "desc": "",
    "collection": "perfumes",
    "subcategory": "best-sellers",
    "moq": "12 pcs",
    "weight": 0.5,
    "video": "img/vid/l-2.mp4",
    "images": [
      "img/prod/gal/l-2-g1.jpg",
      "img/prod/gal/l-2-g2.jpg",
      "img/prod/gal/l-2-g3.jpg"
    ],
    "keywords": [
      "lv",
      "perfumes",
      "brave"
    ],
    "variants": [
      {
        "name": "1",
        "price": "",
        "image": "img/prod/var/l-2-1.jpg"
      },
      {
        "name": "2",
        "price": "",
        "image": "img/prod/var/l-2-2.jpg"
      },
      {
        "name": "3",
        "price": "",
        "image": "img/prod/var/l-2-3.jpg"
      },
      {
        "name": "4",
        "price": "",
        "image": "img/prod/var/l-2-4.jpg"
      },
      {
        "name": "5",
        "price": "",
        "image": "img/prod/var/l-2-5.jpg"
      },
      {
        "name": "6",
        "price": "",
        "image": "img/prod/var/l-2-6.jpg"
      },
      {
        "name": "7",
        "price": "",
        "image": "img/prod/var/l-2-7.jpg"
      },
      {
        "name": "8",
        "price": "",
        "image": "img/prod/var/l-2-8.jpg"
      },
      {
        "name": "9",
        "price": "",
        "image": "img/prod/var/l-2-9.jpg"
      },
      {
        "name": "10",
        "price": "",
        "image": "img/prod/var/l-2-10.jpg"
      }
    ]
  },
  {
    "id": "paco-rabannel",
    "name": "Paco Rabanne style perfume",
    "brand": "Paco Rabanne",
    "price": "€18",
    "note": "",
    "desc": "",
    "collection": "perfumes",
    "subcategory": "best-sellers",
    "moq": "12 pcs",
    "weight": 0.5,
    "images": [
      "img/prod/gal/paco-rabannel-g1.jpg",
      "img/prod/gal/paco-rabannel-g2.jpg",
      "img/prod/gal/paco-rabannel-g3.jpg"
    ],
    "variants": [
      {
        "name": "1 Million Royal Parfum 100ml",
        "price": "",
        "image": "img/prod/var/paco-rabannel-1.jpg"
      },
      {
        "name": "1 Million Gold EDP intense 100ml",
        "price": "",
        "image": "img/prod/var/paco-rabannel-1-million-gold-edp-intense-100ml.jpg"
      },
      {
        "name": "1 Million Elixir 100ml",
        "price": "",
        "image": "img/prod/var/paco-rabannel-3.jpg"
      },
      {
        "name": "1 Million Golden Oud 100ml",
        "price": "",
        "image": "img/prod/var/paco-rabannel-million-golden-oud.jpg"
      },
      {
        "name": "1 Million parfum 100ml",
        "price": "",
        "image": "img/prod/var/paco-rabannel-1-million-parfum-100ml.jpg"
      },
      {
        "name": "Invictus Legend EDP 100ml",
        "price": "",
        "image": "img/prod/var/paco-rabannel-6.jpg"
      },
      {
        "name": "Invictus Parfum 100ml",
        "price": "",
        "image": "img/prod/var/paco-rabannel-7.jpg"
      },
      {
        "name": "Invictus Victory EDP extreme 100ml",
        "price": "",
        "image": "img/prod/var/paco-rabannel-9.jpg"
      },
      {
        "name": "Phantom EDT 100ml",
        "price": "",
        "image": "img/prod/var/paco-rabannel-10.jpg"
      },
      {
        "name": "Phantom EDP intense 100ml",
        "price": "",
        "image": "img/prod/var/paco-rabannel-11.jpg"
      },
      {
        "name": "FAME Blooming pink EDP 80ml",
        "price": "",
        "image": "img/prod/var/paco-rabannel-12.jpg"
      },
      {
        "name": "FAME EDP 80ml",
        "price": "",
        "image": "img/prod/var/paco-rabannel-13.jpg"
      },
      {
        "name": "Pure XS EDT 100ml",
        "price": "",
        "image": "img/prod/var/paco-rabannel-14.jpg"
      },
      {
        "name": "Million Gold for her 90ml",
        "price": "",
        "image": "img/prod/var/paco-rabannel-15.jpg"
      }
    ]
  },
  {
    "id": "y",
    "name": "Yeezy style slide",
    "brand": "Yeezy",
    "price": "€15",
    "note": "comfortable-soft-fashion",
    "desc": "",
    "collection": "clothes-and-shoes",
    "subcategory": "shoes",
    "weight": 1.5,
    "keywords": [
      "yeezy",
      "slide",
      "adidas"
    ],
    "variants": [
      {
        "name": "1",
        "price": "",
        "image": "img/prod/var/y-1.jpg"
      },
      {
        "name": "2",
        "price": "",
        "image": "img/prod/var/y-2.jpg"
      },
      {
        "name": "3",
        "price": "",
        "image": "img/prod/var/y-3.jpg"
      },
      {
        "name": "4",
        "price": "",
        "image": "img/prod/var/y-4.jpg"
      },
      {
        "name": "5",
        "price": "",
        "image": "img/prod/var/y-5.jpg"
      },
      {
        "name": "6",
        "price": "",
        "image": "img/prod/var/y-6.jpg"
      },
      {
        "name": "7",
        "price": "",
        "image": "img/prod/var/y-7.jpg"
      },
      {
        "name": "8",
        "price": "",
        "image": "img/prod/var/y-8.jpg"
      },
      {
        "name": "9",
        "price": "",
        "image": "img/prod/var/y-9.jpg"
      },
      {
        "name": "10",
        "price": "",
        "image": "img/prod/var/y-10.jpg"
      },
      {
        "name": "11",
        "price": "",
        "image": "img/prod/var/y-11.jpg"
      }
    ]
  },
  {
    "id": "n-2",
    "name": "Nike ReactX",
    "brand": "Nike",
    "price": "€25",
    "note": "soft-light-warterplaying",
    "desc": "",
    "collection": "clothes-and-shoes",
    "subcategory": "shoes",
    "weight": 1.5,
    "keywords": [
      "nike",
      "shose",
      "reactx"
    ],
    "variants": [
      {
        "name": "Green",
        "price": "",
        "image": "img/prod/var/n-2-1.jpg"
      },
      {
        "name": "Grey",
        "price": "",
        "image": "img/prod/var/n-2-2.jpg"
      },
      {
        "name": "More colors",
        "price": "",
        "image": "img/prod/var/n-2-3.jpg"
      }
    ]
  },
  {
    "id": "football-training-kit",
    "name": "Football training kit",
    "brand": "Generic",
    "price": "€30",
    "note": "quick-dry fabric -maximum comfort-unrestricted movement",
    "desc": "",
    "collection": "clothes-and-shoes",
    "subcategory": "clothes",
    "weight": 0.8,
    "images": [
      "img/prod/gal/football-training-kit-g1.jpg",
      "img/prod/gal/football-training-kit-g2.jpg",
      "img/prod/gal/football-training-kit-g3.jpg"
    ],
    "keywords": [
      "football kit",
      "trainning kit"
    ],
    "variants": [
      {
        "name": "2627 Real Madrid White [Green Trim/Rose Red]",
        "price": "",
        "image": "img/prod/var/football-training-kit-2627-real-madrid-white-green-trim-rose-red-2627.jpg"
      },
      {
        "name": "2627 Real Madrid Orange-Pink",
        "price": "",
        "image": "img/prod/var/football-training-kit-2627-real-madrid-orange-pin.jpg"
      },
      {
        "name": "2627 Arsenal Maroon",
        "price": "",
        "image": "img/prod/var/football-training-kit-2627-arsenal-maroon.jpg"
      },
      {
        "name": "2627 Barcelona Gold",
        "price": "",
        "image": "img/prod/var/football-training-kit-2627-barcelona-gold-collab-edition.jpg"
      },
      {
        "name": "2627 Arsenal Red-Blue",
        "price": "",
        "image": "img/prod/var/football-training-kit-2627-arsenal-red-blue-cam.jpg"
      },
      {
        "name": "2627 Man United Black",
        "price": "",
        "image": "img/prod/var/football-training-kit-2627-man-united-black.jpg"
      },
      {
        "name": "2627 Marseille White",
        "price": "",
        "image": "img/prod/var/football-training-kit-2627-marseille-white.jpg"
      },
      {
        "name": "2627 Real Madrid Black-Rose Red",
        "price": "",
        "image": "img/prod/var/football-training-kit-2627-real-madrid-black-rose-red.jpg"
      },
      {
        "name": "2627 Barcelona Royal Blue",
        "price": "",
        "image": "img/prod/var/football-training-kit-2627-barcelona-royal-blue.jpg"
      },
      {
        "name": "2627 Barcelona Purple",
        "price": "",
        "image": "img/prod/var/football-training-kit-2627-barcelona-purple-collab-edition-2627-063-2627-arsenal-black-all-black-2.jpg"
      },
      {
        "name": "2627 Bayern Munich Royal Blue",
        "price": "",
        "image": "img/prod/var/football-training-kit-2627-bayern-munich-royal-blue.jpg"
      },
      {
        "name": "2627 Real Madrid Royal Blue-Yellow",
        "price": "",
        "image": "img/prod/var/football-training-kit-2627-real-madrid-royal-blue-yellow.jpg"
      },
      {
        "name": "2627 Spain Red [Two-Star]",
        "price": "",
        "image": "img/prod/var/football-training-kit-2627-spain-red-two-star.jpg"
      },
      {
        "name": "2627 Spain Columbia Blue [Two-Star]",
        "price": "",
        "image": "img/prod/var/football-training-kit-2627-spain-columbia-blue-two-star.jpg"
      },
      {
        "name": "2627 Colombia Royal Blue",
        "price": "",
        "image": "img/prod/var/football-training-kit-2627-colombia-royal-blue.jpg"
      },
      {
        "name": "2627 Germany Red",
        "price": "",
        "image": "img/prod/var/football-training-kit-2627-germany-red.jpg"
      },
      {
        "name": "2627 Italy White",
        "price": "",
        "image": "img/prod/var/football-training-kit-2627-italy-white.jpg"
      },
      {
        "name": "more style",
        "price": "",
        "image": "img/prod/var/football-training-kit-more-style.jpg"
      }
    ]
  },
  {
    "id": "m-2",
    "name": "wireless microphone",
    "brand": "Generic",
    "price": "€30",
    "note": "wireless- 2-channel",
    "desc": "2-channel wireless microphone system",
    "collection": "speakers",
    "weight": 0.6,
    "images": [
      "img/prod/gal/m-2-g1.jpg"
    ],
    "variants": [
      {
        "name": "gen1",
        "price": "",
        "image": "img/prod/var/m-2-gen1.jpg"
      },
      {
        "name": "gen2",
        "price": "",
        "image": "img/prod/var/m-2-gen2.jpg"
      }
    ]
  },
  {
    "id": "p-2",
    "name": "RIMOWA style",
    "brand": "Rimowa",
    "price": "€8",
    "note": "suitcase style-colorful",
    "desc": "",
    "collection": "chargers",
    "subcategory": "phonecase",
    "moq": "10 pcs per color",
    "weight": 0.15,
    "variants": [
      {
        "name": "1",
        "price": "",
        "image": "img/prod/var/p-2-1.jpg"
      },
      {
        "name": "2",
        "price": "",
        "image": "img/prod/var/p-2-2.jpg"
      },
      {
        "name": "3",
        "price": "",
        "image": "img/prod/var/p-2-3.jpg"
      },
      {
        "name": "4",
        "price": "",
        "image": "img/prod/var/p-2-4.jpg"
      },
      {
        "name": "5",
        "price": "",
        "image": "img/prod/var/p-2-5.jpg"
      },
      {
        "name": "6",
        "price": "",
        "image": "img/prod/var/p-2-6.jpg"
      }
    ]
  },
  {
    "id": "h-2",
    "name": "hooded windbreaker",
    "brand": "EddySupply",
    "price": "€32",
    "note": "windbreaker-hoodie-sports-trainning",
    "desc": "",
    "collection": "clothes-and-shoes",
    "subcategory": "clothes",
    "weight": 0.6,
    "images": [
      "img/prod/gal/h-2-g1.jpg",
      "img/prod/gal/h-2-g2.jpg",
      "img/prod/gal/h-2-g3.jpg"
    ],
    "keywords": [
      "clothes",
      "sport",
      "hoodie",
      "windbreaker"
    ],
    "variants": [
      {
        "name": "2627 Arsenal Blue-Grey",
        "price": "",
        "image": "img/prod/var/h-2-2627-arsenal-blue-grey.jpg"
      },
      {
        "name": "2627 Arsenal Black",
        "price": "",
        "image": "img/prod/var/h-2-2627-arsenal-black.jpg"
      },
      {
        "name": "2627 Spain Red",
        "price": "",
        "image": "img/prod/var/h-2-2627-spain-red.jpg"
      },
      {
        "name": "2627 Spain Royal Blue",
        "price": "",
        "image": "img/prod/var/h-2-2627-spain-royal-blue.jpg"
      },
      {
        "name": "2627 Real Madrid Light Grey",
        "price": "",
        "image": "img/prod/var/h-2-2627-real-madrid-light-grey.jpg"
      },
      {
        "name": "2627 Real Madrid Blue-Grey",
        "price": "",
        "image": "img/prod/var/h-2-2627-real-madrid-blue-grey.jpg"
      },
      {
        "name": "2627 Real Madrid Black",
        "price": "",
        "image": "img/prod/var/h-2-2627-real-madrid-black.jpg"
      },
      {
        "name": "2627 Real Madrid Dark Green",
        "price": "",
        "image": "img/prod/var/h-2-2627-real-madrid-dark-green.jpg"
      }
    ]
  },
  {
    "id": "l-3",
    "name": "Lululemon style",
    "brand": "Lululemon",
    "price": "€30",
    "note": "slim style and fashionable",
    "desc": "",
    "collection": "clothes-and-shoes",
    "subcategory": "clothes",
    "weight": 0.6,
    "keywords": [
      "lululemon",
      "slim clothes",
      "clothes"
    ],
    "variants": [
      {
        "name": "1",
        "price": "",
        "image": "img/prod/var/l-3-1.jpg"
      },
      {
        "name": "2",
        "price": "",
        "image": "img/prod/var/l-3-2.jpg"
      },
      {
        "name": "3",
        "price": "",
        "image": "img/prod/var/l-3-3.jpg"
      },
      {
        "name": "4",
        "price": "",
        "image": "img/prod/var/l-3-4.jpg"
      },
      {
        "name": "5",
        "price": "",
        "image": "img/prod/var/l-3-5.jpg"
      },
      {
        "name": "6",
        "price": "",
        "image": "img/prod/var/l-3-6.jpg"
      },
      {
        "name": "7",
        "price": "",
        "image": "img/prod/var/l-3-7.jpg"
      },
      {
        "name": "8",
        "price": "",
        "image": "img/prod/var/l-3-8.jpg"
      },
      {
        "name": "9",
        "price": "",
        "image": "img/prod/var/l-3-9.jpg"
      },
      {
        "name": "10",
        "price": "",
        "image": "img/prod/var/l-3-10.jpg"
      }
    ]
  },
  {
    "id": "l-4",
    "name": "LV belt",
    "brand": "Louis Vuitton",
    "price": "€30",
    "note": "luxury belt",
    "desc": "",
    "collection": "sunglasses",
    "subcategory": "belts",
    "weight": 0.5,
    "keywords": [
      "LV",
      "luxury.belts"
    ],
    "variants": [
      {
        "name": "1",
        "price": "",
        "image": "img/prod/var/l-4-1.jpg"
      },
      {
        "name": "2",
        "price": "",
        "image": "img/prod/var/l-4-2.jpg"
      },
      {
        "name": "3",
        "price": "",
        "image": "img/prod/var/l-4-3.jpg"
      },
      {
        "name": "4",
        "price": "",
        "image": "img/prod/var/l-4-4.jpg"
      },
      {
        "name": "5",
        "price": "",
        "image": "img/prod/var/l-4-5.jpg"
      },
      {
        "name": "6",
        "price": "",
        "image": "img/prod/var/l-4-6.jpg"
      },
      {
        "name": "7",
        "price": "",
        "image": "img/prod/var/l-4-7.jpg"
      }
    ]
  },
  {
    "id": "h",
    "name": "Hermes style belt",
    "brand": "Hermès",
    "price": "€30",
    "note": "Hermes belt",
    "desc": "",
    "collection": "sunglasses",
    "subcategory": "belts",
    "weight": 0.5,
    "keywords": [
      "Hermes",
      "luxury belt"
    ],
    "variants": [
      {
        "name": "1",
        "price": "",
        "image": "img/prod/var/h-1.jpg"
      },
      {
        "name": "2",
        "price": "",
        "image": "img/prod/var/h-2.jpg"
      },
      {
        "name": "3",
        "price": "",
        "image": "img/prod/var/h-3.jpg"
      },
      {
        "name": "4",
        "price": "",
        "image": "img/prod/var/h-4.jpg"
      }
    ]
  },
  {
    "id": "g-4",
    "name": "Gucci style luxury belt",
    "brand": "Gucci",
    "price": "€30",
    "note": "Luxry belt",
    "desc": "",
    "collection": "sunglasses",
    "subcategory": "belts",
    "weight": 0.5,
    "keywords": [
      "Gucci",
      "luxury belt"
    ],
    "variants": [
      {
        "name": "1",
        "price": "",
        "image": "img/prod/var/g-4-1.jpg"
      },
      {
        "name": "2",
        "price": "",
        "image": "img/prod/var/g-4-2.jpg"
      },
      {
        "name": "3",
        "price": "",
        "image": "img/prod/var/g-4-3.jpg"
      },
      {
        "name": "4",
        "price": "",
        "image": "img/prod/var/g-4-4.jpg"
      },
      {
        "name": "5",
        "price": "",
        "image": "img/prod/var/g-4-5.jpg"
      },
      {
        "name": "6",
        "price": "",
        "image": "img/prod/var/g-4-6.jpg"
      },
      {
        "name": "7",
        "price": "",
        "image": "img/prod/var/g-4-7.jpg"
      }
    ]
  },
  {
    "id": "d-2",
    "name": "down",
    "brand": "EddySupply",
    "price": "€85",
    "note": "down jacket- down coat-fashion and warm",
    "desc": "",
    "collection": "clothes-and-shoes",
    "subcategory": "clothes",
    "weight": 1.99,
    "keywords": [
      "jacket",
      "down",
      "coat",
      "clothese",
      "burberry",
      "northface"
    ],
    "variants": [
      {
        "name": "Northface-down coat",
        "price": "€165",
        "image": "img/prod/var/d-2-northface-1.jpg"
      },
      {
        "name": "northface-down jacket",
        "price": "€85",
        "image": "img/prod/var/d-2-northface-down-jacket.jpg"
      },
      {
        "name": "Burberry-1",
        "price": "€100",
        "image": "img/prod/var/d-2-burberry-1.jpg"
      },
      {
        "name": "Burberry-2",
        "price": "€110",
        "image": "img/prod/var/d-2-burberry-2.jpg"
      },
      {
        "name": "Moncler Templon",
        "price": "€100",
        "image": "img/prod/var/d-2-moncler-templon.jpg"
      },
      {
        "name": "moncler batman",
        "price": "€110",
        "image": "img/prod/var/d-2-moncler-batman.jpg"
      }
    ]
  },
  {
    "id": "s-3",
    "name": "Apple stylus",
    "brand": "Apple",
    "price": "€18",
    "note": "smart pencil-bluetooth connection",
    "desc": "",
    "collection": "chargers",
    "subcategory": "pencil-and-airtag",
    "weight": 0.15,
    "keywords": [
      "apple",
      "pencil",
      "stylus"
    ],
    "variants": [
      {
        "name": "Pencil pro",
        "price": "",
        "image": "img/prod/var/s-3-pencil-pro.jpg"
      },
      {
        "name": "Pencil gen3",
        "price": "",
        "image": "img/prod/var/s-3-pencil-gen3.jpg"
      }
    ]
  },
  {
    "id": "l-5",
    "name": "LV backpack",
    "brand": "Louis Vuitton",
    "price": "from €75",
    "note": "fashionable and elegant backpack",
    "desc": "",
    "collection": "sunglasses",
    "subcategory": "luxury-bags",
    "weight": 2,
    "keywords": [
      "LV",
      "bags",
      "backpack"
    ],
    "variants": [
      {
        "name": "style-1",
        "price": "€75",
        "image": "img/prod/var/l-5-1.jpg"
      },
      {
        "name": "style-2",
        "price": "€75",
        "image": "img/prod/var/l-5-style-2.jpg"
      },
      {
        "name": "style-3",
        "price": "€75",
        "image": "img/prod/var/l-5-style-3.jpg"
      },
      {
        "name": "style-4",
        "price": "€85",
        "image": "img/prod/var/l-5-style-4.jpg"
      },
      {
        "name": "style-5",
        "price": "€85",
        "image": "img/prod/var/l-5-style-5.jpg"
      },
      {
        "name": "style-6",
        "price": "",
        "image": "img/prod/var/l-5-style-6.jpg"
      },
      {
        "name": "style-7",
        "price": "",
        "image": "img/prod/var/l-5-style-7.jpg"
      },
      {
        "name": "style-8",
        "price": "",
        "image": "img/prod/var/l-5-style-8.jpg"
      },
      {
        "name": "style-9",
        "price": "",
        "image": "img/prod/var/l-5-style-9.jpg"
      }
    ]
  },
  {
    "id": "p-3",
    "name": "Prada backpack",
    "brand": "Prada",
    "price": "€90",
    "note": "fashion-elegant-Business casual",
    "desc": "",
    "collection": "sunglasses",
    "subcategory": "luxury-bags",
    "weight": 2,
    "keywords": [
      "prada",
      "bags",
      "backpack"
    ],
    "variants": [
      {
        "name": "Prada-1",
        "price": "",
        "image": "img/prod/var/p-3-1.jpg"
      }
    ]
  },
  {
    "id": "p-4",
    "name": "Gamepad",
    "brand": "Sony",
    "price": "€12-€35",
    "note": "bluetooth,PS4 PS5 controller",
    "desc": "",
    "collection": "other",
    "subcategory": "gamepad",
    "weight": 1,
    "keywords": [
      "PS",
      "game",
      "controller",
      "ninetendo",
      "joycon"
    ],
    "variants": [
      {
        "name": "Ps4 controller",
        "price": "€12",
        "image": "img/prod/var/p-4-ps4-controller.jpg"
      },
      {
        "name": "PS5 controller",
        "price": "€35",
        "image": "img/prod/var/p-4-ps5-controller.jpg"
      },
      {
        "name": "ninetendo switch",
        "price": "€18",
        "image": "img/prod/var/p-4-switch.jpg"
      },
      {
        "name": "ninetendo Joycon",
        "price": "€20",
        "image": "img/prod/var/p-4-joycon.jpg"
      }
    ]
  },
  {
    "id": "g-5",
    "name": "Goose down jacket",
    "brand": "Goose",
    "price": "€105",
    "note": "warm-fashoin-couple style",
    "desc": "",
    "collection": "clothes-and-shoes",
    "subcategory": "clothes",
    "weight": 1.98,
    "images": [
      "img/prod/gal/g-5-g1.jpg",
      "img/prod/gal/g-5-g2.jpg",
      "img/prod/gal/g-5-g3.jpg"
    ],
    "keywords": [
      "down-clothes-canada goose-goose-jacket"
    ],
    "variants": [
      {
        "name": "Black",
        "price": "",
        "image": "img/prod/var/g-5-black.jpg"
      },
      {
        "name": "Grey",
        "price": "",
        "image": "img/prod/var/g-5-grey.jpg"
      },
      {
        "name": "Blue",
        "price": "",
        "image": "img/prod/var/g-5-blue.jpg"
      },
      {
        "name": "White",
        "price": "",
        "image": "img/prod/var/g-5-white.jpg"
      },
      {
        "name": "Off-white",
        "price": "",
        "image": "img/prod/var/g-5-off-white.jpg"
      }
    ]
  },
  {
    "id": "a-2",
    "name": "airpods 4",
    "brand": "Apple",
    "price": "€12",
    "note": "ANC · Wireless charging case-serial number",
    "desc": "",
    "collection": "earbuds-headphones",
    "weight": 0.22,
    "popular": true,
    "images": [
      "img/prod/gal/a-2-g1.jpg",
      "img/prod/gal/a-2-g3.jpg",
      "img/prod/gal/a-2-g2.jpg"
    ],
    "variants": [
      {
        "name": "airpods 4",
        "price": "",
        "image": ""
      }
    ]
  },
  {
    "id": "a-3",
    "name": "airpods pro3",
    "brand": "Apple",
    "price": "€12",
    "note": "ANC · Wireless charging case-serial number",
    "desc": "",
    "collection": "earbuds-headphones",
    "weight": 0.22,
    "images": [
      "img/prod/gal/a-3-g1.jpg",
      "img/prod/gal/a-3-g2.jpg",
      "img/prod/gal/a-3-g3.jpg"
    ],
    "variants": [
      {
        "name": "airpods pro3",
        "price": "",
        "image": ""
      }
    ]
  },
  {
    "id": "a-4",
    "name": "airpods 5",
    "brand": "Apple",
    "price": "€12",
    "note": "ANC · Wireless charging case-serial number",
    "desc": "",
    "collection": "earbuds-headphones",
    "weight": 0.22,
    "images": [
      "img/prod/gal/a-4-g1.jpg",
      "img/prod/gal/a-4-g2.jpg",
      "img/prod/gal/a-4-g3.jpg"
    ]
  },
  {
    "id": "airpods-max",
    "name": "AirPods Max",
    "brand": "Apple",
    "price": "€75",
    "note": "Over-ear · Spatial audio-meta earmuffs",
    "desc": "Over-ear design with computational audio, personalised spatial sound and up to 20 hours of battery.",
    "collection": "earbuds-headphones",
    "weight": 1.5,
    "images": [
      "img/prod/gal/airpods-max-g1.jpg",
      "img/prod/gal/airpods-max-g2.jpg",
      "img/prod/gal/airpods-max-g3.jpg"
    ],
    "keywords": [
      "airpods",
      "apple",
      "headphones",
      "over-ear"
    ],
    "variants": [
      {
        "name": "midnight",
        "price": "",
        "image": "img/prod/var/airpods-max-night-black.jpg"
      },
      {
        "name": "starlight",
        "price": "",
        "image": "img/prod/var/airpods-max-starlight.jpg"
      },
      {
        "name": "orange",
        "price": "",
        "image": "img/prod/var/airpods-max-orange.jpg"
      },
      {
        "name": "purple",
        "price": "",
        "image": "img/prod/var/airpods-max-purple.jpg"
      },
      {
        "name": "blue",
        "price": "",
        "image": "img/prod/var/airpods-max-blue.jpg"
      }
    ]
  },
  {
    "id": "sony-wh1000",
    "name": "Sony-style Wireless Headphones",
    "brand": "Sony",
    "price": "€65",
    "note": "Active noise cancelling",
    "desc": "Industry-leading noise cancellation, 30-hour battery and multipoint pairing.",
    "collection": "earbuds-headphones",
    "weight": 1.5,
    "keywords": [
      "sony",
      "wh1000",
      "headphones",
      "anc"
    ]
  },
  {
    "id": "celine-belt",
    "name": "Celine Style Belt",
    "brand": "Celine",
    "price": "€30",
    "note": "Belt",
    "desc": "Pick your belt — 3 styles available.",
    "collection": "sunglasses",
    "subcategory": "belts",
    "keywords": [
      "celine",
      "belt",
      "belts"
    ],
    "variants": [
      {
        "name": "Style 01",
        "price": "€30",
        "image": "img/prod/var/p2275.jpg"
      },
      {
        "name": "Style 02",
        "price": "€30",
        "image": "img/prod/var/p2282.jpg"
      },
      {
        "name": "Style 03",
        "price": "€30",
        "image": "img/prod/var/p2286.jpg"
      }
    ]
  },
  {
    "id": "dolce-gabbana-belt",
    "name": "Dolce & Gabbana Style Belt",
    "brand": "Dolce & Gabbana",
    "price": "€30",
    "note": "Belt",
    "desc": "Pick your belt — 2 styles available.",
    "collection": "sunglasses",
    "subcategory": "belts",
    "keywords": [
      "dolce & gabbana",
      "belt",
      "belts"
    ],
    "variants": [
      {
        "name": "Style 01",
        "price": "€30",
        "image": "img/prod/var/p2325.jpg"
      },
      {
        "name": "Style 02",
        "price": "€30",
        "image": "img/prod/var/p2330.jpg"
      }
    ]
  },
  {
    "id": "ferragamo-belt",
    "name": "Ferragamo Style Belt",
    "brand": "Ferragamo",
    "price": "€30",
    "note": "Belt",
    "desc": "Pick your belt — 2 styles available.",
    "collection": "sunglasses",
    "subcategory": "belts",
    "keywords": [
      "ferragamo",
      "belt",
      "belts"
    ],
    "variants": [
      {
        "name": "Style 01",
        "price": "€30",
        "image": "img/prod/var/p2351.jpg"
      },
      {
        "name": "Style 02",
        "price": "€30",
        "image": "img/prod/var/p2359.jpg"
      }
    ]
  },
  {
    "id": "tom-ford-belt",
    "name": "Tom Ford Style Belt",
    "brand": "Tom Ford",
    "price": "€30",
    "note": "Belt",
    "desc": "Pick your belt — 2 styles available.",
    "collection": "sunglasses",
    "subcategory": "belts",
    "keywords": [
      "tom ford",
      "belt",
      "belts"
    ],
    "variants": [
      {
        "name": "Style 01",
        "price": "€30",
        "image": "img/prod/var/p2820.jpg"
      },
      {
        "name": "Style 02",
        "price": "€30",
        "image": "img/prod/var/p2825.jpg"
      }
    ]
  },
  {
    "id": "club-jersey",
    "name": "Club Team Jersey",
    "brand": "Club Team",
    "price": "€15",
    "note": "Jersey",
    "desc": "Pick your jersey — 13 styles available.",
    "collection": "clothes-and-shoes",
    "subcategory": "jerseys",
    "keywords": [
      "club team",
      "jersey",
      "jerseys"
    ],
    "variants": [
      {
        "name": "Arsenal Away",
        "price": "€15",
        "image": "img/prod/var/p4382.jpg"
      },
      {
        "name": "Real Madrid LV Special White",
        "price": "€15",
        "image": "img/prod/var/p4406.jpg"
      },
      {
        "name": "Real Madrid LV Special Dark Green",
        "price": "€15",
        "image": "img/prod/var/p4407.jpg"
      },
      {
        "name": "Barcelona Pre-match",
        "price": "€15",
        "image": "img/prod/var/p4426.jpg"
      },
      {
        "name": "PSG Home Double Star",
        "price": "€15",
        "image": "img/prod/var/p4427.jpg"
      },
      {
        "name": "Man City 3rd",
        "price": "€15",
        "image": "img/prod/var/p4431.jpg"
      },
      {
        "name": "Bayern Home",
        "price": "€15",
        "image": "img/prod/var/p4436.jpg"
      },
      {
        "name": "Man Utd Home",
        "price": "€15",
        "image": "img/prod/var/p4441.jpg"
      },
      {
        "name": "Benfica Home",
        "price": "€15",
        "image": "img/prod/var/p4446.jpg"
      },
      {
        "name": "Arsenal Home",
        "price": "€15",
        "image": "img/prod/var/p4448.jpg"
      },
      {
        "name": "Barcelona Home",
        "price": "€15",
        "image": "img/prod/var/p4449.jpg"
      }
    ]
  },
  {
    "id": "long-sleeve-jersey",
    "name": "Long Sleeve Jersey",
    "brand": "Long Sleeve",
    "price": "€15",
    "note": "Jersey",
    "desc": "Pick your jersey — 9 styles available.",
    "collection": "clothes-and-shoes",
    "subcategory": "jerseys",
    "keywords": [
      "long sleeve",
      "jersey",
      "jerseys"
    ],
    "variants": [
      {
        "name": "Barcelona Home Long Sleeve",
        "price": "€15",
        "image": "img/prod/var/p4495.jpg"
      },
      {
        "name": "Man City Home Long Sleeve",
        "price": "€15",
        "image": "img/prod/var/p4496.jpg"
      },
      {
        "name": "Portugal Away Long Sleeve",
        "price": "€15",
        "image": "img/prod/var/p4503.jpg"
      },
      {
        "name": "Portugal Home Long Sleeve",
        "price": "€15",
        "image": "img/prod/var/p4504.jpg"
      },
      {
        "name": "Real Madrid Home Long Sleeve",
        "price": "€15",
        "image": "img/prod/var/p4505.jpg"
      },
      {
        "name": "Arsenal Home Long Sleeve",
        "price": "€15",
        "image": "img/prod/var/p4507.jpg"
      },
      {
        "name": "Man Utd Home Long Sleeve",
        "price": "€15",
        "image": "img/prod/var/p4515.jpg"
      },
      {
        "name": "Argentina Home Long Sleeve",
        "price": "€15",
        "image": "img/prod/var/p4518.jpg"
      },
      {
        "name": "Spain Home Long Sleeve",
        "price": "€15",
        "image": "img/prod/var/p4524.jpg"
      }
    ]
  },
  {
    "id": "national-team-jersey",
    "name": "National Team Jersey",
    "brand": "National Team",
    "price": "€15",
    "note": "Jersey",
    "desc": "Pick your jersey — 6 styles available.",
    "collection": "clothes-and-shoes",
    "subcategory": "jerseys",
    "keywords": [
      "national team",
      "jersey",
      "jerseys"
    ],
    "variants": [
      {
        "name": "Spain Away",
        "price": "€15",
        "image": "img/prod/var/p4559.jpg"
      },
      {
        "name": "Brazil Away",
        "price": "€15",
        "image": "img/prod/var/p4562.jpg"
      },
      {
        "name": "France Home",
        "price": "€15",
        "image": "img/prod/var/p4563.jpg"
      },
      {
        "name": "Spain Home",
        "price": "€15",
        "image": "img/prod/var/p4602.jpg"
      },
      {
        "name": "Mexico Home",
        "price": "€15",
        "image": "img/prod/var/p4605.jpg"
      },
      {
        "name": "Italy Away",
        "price": "€15",
        "image": "img/prod/var/p4609.jpg"
      },
      {
        "name": "Spain Champion Away Double Star",
        "price": "€15",
        "image": "img/prod/var/p4380.jpg"
      },
      {
        "name": "Spain Champion Double Star Home",
        "price": "€15",
        "image": "img/prod/var/p4381.jpg"
      }
    ]
  },
  {
    "id": "chanel-bag",
    "name": "Chanel Style Bag",
    "brand": "Chanel",
    "price": "€85",
    "note": "Bag",
    "desc": "Pick your bag — 4 styles available.",
    "collection": "sunglasses",
    "subcategory": "luxury-bags",
    "keywords": [
      "chanel",
      "bag",
      "luxury-bags"
    ],
    "variants": [
      {
        "name": "Style 01",
        "price": "€85",
        "image": "img/prod/var/p1304.jpg"
      },
      {
        "name": "Style 02",
        "price": "€85",
        "image": "img/prod/var/p1313.jpg"
      },
      {
        "name": "Style 03",
        "price": "€85",
        "image": "img/prod/var/p1315.jpg"
      },
      {
        "name": "Style 04",
        "price": "€85",
        "image": "img/prod/var/p1409.jpg"
      }
    ]
  },
  {
    "id": "coach-bag",
    "name": "Coach Style Bag",
    "brand": "Coach",
    "price": "€85",
    "note": "Bag",
    "desc": "Pick your bag — 7 styles available.",
    "collection": "sunglasses",
    "subcategory": "luxury-bags",
    "keywords": [
      "coach",
      "bag",
      "luxury-bags"
    ],
    "variants": [
      {
        "name": "Style 01",
        "price": "€85",
        "image": "img/prod/var/p1419.jpg"
      },
      {
        "name": "Style 02",
        "price": "€85",
        "image": "img/prod/var/p1422.jpg"
      },
      {
        "name": "Style 03",
        "price": "€85",
        "image": "img/prod/var/p1434.jpg"
      },
      {
        "name": "Style 04",
        "price": "€85",
        "image": "img/prod/var/p1475.jpg"
      },
      {
        "name": "Style 05",
        "price": "€85",
        "image": "img/prod/var/p1486.jpg"
      },
      {
        "name": "Style 06",
        "price": "€85",
        "image": "img/prod/var/p1487.jpg"
      },
      {
        "name": "Style 07",
        "price": "€85",
        "image": "img/prod/var/p1502.jpg"
      }
    ]
  },
  {
    "id": "goyard-bag",
    "name": "Goyard Style Bag",
    "brand": "Goyard",
    "price": "€35",
    "note": "Bag",
    "desc": "Pick your bag — 6 styles available.",
    "collection": "sunglasses",
    "subcategory": "luxury-bags",
    "keywords": [
      "goyard",
      "bag",
      "luxury-bags"
    ],
    "variants": [
      {
        "name": "Style 01",
        "price": "€55",
        "image": "img/prod/var/p1534.jpg"
      },
      {
        "name": "Style 02",
        "price": "€55",
        "image": "img/prod/var/p1541.jpg"
      },
      {
        "name": "Style 03",
        "price": "€35",
        "image": "img/prod/var/p1546.jpg"
      },
      {
        "name": "Style 04",
        "price": "€35",
        "image": "img/prod/var/p1548.jpg"
      },
      {
        "name": "Style 05",
        "price": "€55",
        "image": "img/prod/var/p1570.jpg"
      },
      {
        "name": "Style 06",
        "price": "€55",
        "image": "img/prod/var/p1576.jpg"
      }
    ]
  },
  {
    "id": "herm-s-bag",
    "name": "Hermès Style Bag",
    "brand": "Hermès",
    "price": "€65",
    "note": "Bag",
    "desc": "Pick your bag — 4 styles available.",
    "collection": "sunglasses",
    "subcategory": "luxury-bags",
    "keywords": [
      "hermès",
      "bag",
      "luxury-bags"
    ],
    "variants": [
      {
        "name": "Style 01",
        "price": "€85",
        "image": "img/prod/var/p1667.jpg"
      },
      {
        "name": "Style 02",
        "price": "€85",
        "image": "img/prod/var/p1669.jpg"
      },
      {
        "name": "Style 03",
        "price": "€85",
        "image": "img/prod/var/p1694.jpg"
      },
      {
        "name": "Style 04",
        "price": "€65",
        "image": "img/prod/var/p1714.jpg"
      }
    ]
  },
  {
    "id": "louis-vuitton-bag",
    "name": "Louis Vuitton Style Bag",
    "brand": "Louis Vuitton",
    "price": "€65",
    "note": "Bag",
    "desc": "Pick your bag — 9 styles available.",
    "collection": "sunglasses",
    "subcategory": "luxury-bags",
    "keywords": [
      "louis vuitton",
      "bag",
      "luxury-bags"
    ],
    "variants": [
      {
        "name": "Style 01",
        "price": "€85",
        "image": "img/prod/var/p1777.jpg"
      },
      {
        "name": "Style 02",
        "price": "€85",
        "image": "img/prod/var/p1787.jpg"
      },
      {
        "name": "Style 03",
        "price": "€85",
        "image": "img/prod/var/p1789.jpg"
      },
      {
        "name": "Style 04",
        "price": "€85",
        "image": "img/prod/var/p1810.jpg"
      },
      {
        "name": "Style 05",
        "price": "€65",
        "image": "img/prod/var/p1844.jpg"
      },
      {
        "name": "Style 06",
        "price": "€85",
        "image": "img/prod/var/p1887.jpg"
      },
      {
        "name": "Style 07",
        "price": "€85",
        "image": "img/prod/var/p1913.jpg"
      },
      {
        "name": "Style 08",
        "price": "€85",
        "image": "img/prod/var/p1915.jpg"
      },
      {
        "name": "Style 09",
        "price": "€85",
        "image": "img/prod/var/p1993.jpg"
      }
    ]
  },
  {
    "id": "prada-bag",
    "name": "Prada Style Bag",
    "brand": "Prada",
    "price": "€65",
    "note": "Bag",
    "desc": "Pick your bag — 6 styles available.",
    "collection": "sunglasses",
    "subcategory": "luxury-bags",
    "keywords": [
      "prada",
      "bag",
      "luxury-bags"
    ],
    "variants": [
      {
        "name": "Style 01",
        "price": "€85",
        "image": "img/prod/var/p2145.jpg"
      },
      {
        "name": "Style 02",
        "price": "€65",
        "image": "img/prod/var/p2149.jpg"
      },
      {
        "name": "Style 03",
        "price": "€85",
        "image": "img/prod/var/p2160.jpg"
      },
      {
        "name": "Style 04",
        "price": "€85",
        "image": "img/prod/var/p2178.jpg"
      },
      {
        "name": "Style 05",
        "price": "€85",
        "image": "img/prod/var/p2181.jpg"
      },
      {
        "name": "Style 06",
        "price": "€85",
        "image": "img/prod/var/p2215.jpg"
      }
    ]
  },
  {
    "id": "balenciaga-sunglasses",
    "name": "Balenciaga Style Sunglasses",
    "brand": "Balenciaga",
    "price": "€35",
    "note": "Sunglasses",
    "desc": "Pick your sunglasses — 2 styles available.",
    "collection": "sunglasses",
    "subcategory": "luxury",
    "keywords": [
      "balenciaga",
      "sunglasses",
      "luxury"
    ],
    "variants": [
      {
        "name": "Style 01",
        "price": "€35",
        "image": "img/prod/var/p0005.jpg"
      },
      {
        "name": "Style 02",
        "price": "€35",
        "image": "img/prod/var/p0006.jpg"
      }
    ]
  },
  {
    "id": "burberry-sunglasses",
    "name": "Burberry Style Sunglasses",
    "brand": "Burberry",
    "price": "€35",
    "note": "Sunglasses",
    "desc": "Pick your sunglasses — 2 styles available.",
    "collection": "sunglasses",
    "subcategory": "luxury",
    "keywords": [
      "burberry",
      "sunglasses",
      "luxury"
    ],
    "variants": [
      {
        "name": "Style 01",
        "price": "€35",
        "image": "img/prod/var/p0054.jpg"
      },
      {
        "name": "Style 02",
        "price": "€35",
        "image": "img/prod/var/p0063.jpg"
      }
    ]
  },
  {
    "id": "cartier-sunglasses",
    "name": "Cartier Style Sunglasses",
    "brand": "Cartier",
    "price": "€35",
    "note": "Sunglasses",
    "desc": "Pick your sunglasses — 3 styles available.",
    "collection": "sunglasses",
    "subcategory": "luxury",
    "keywords": [
      "cartier",
      "sunglasses",
      "luxury"
    ],
    "variants": [
      {
        "name": "Style 01",
        "price": "€35",
        "image": "img/prod/var/p0098.jpg"
      },
      {
        "name": "Style 02",
        "price": "€35",
        "image": "img/prod/var/p0104.jpg"
      },
      {
        "name": "Style 03",
        "price": "€35",
        "image": "img/prod/var/p0139.jpg"
      }
    ]
  },
  {
    "id": "chanel-sunglasses",
    "name": "Chanel Style Sunglasses",
    "brand": "Chanel",
    "price": "€35",
    "note": "Sunglasses",
    "desc": "Pick your sunglasses — 4 styles available.",
    "collection": "sunglasses",
    "subcategory": "luxury",
    "keywords": [
      "chanel",
      "sunglasses",
      "luxury"
    ],
    "variants": [
      {
        "name": "Style 01",
        "price": "€35",
        "image": "img/prod/var/p0257.jpg"
      },
      {
        "name": "Style 02",
        "price": "€35",
        "image": "img/prod/var/p0267.jpg"
      },
      {
        "name": "Style 03",
        "price": "€35",
        "image": "img/prod/var/p0271.jpg"
      },
      {
        "name": "Style 04",
        "price": "€35",
        "image": "img/prod/var/p0380.jpg"
      }
    ]
  },
  {
    "id": "miu-miu-sunglasses",
    "name": "Miu Miu Style Sunglasses",
    "brand": "Miu Miu",
    "price": "€35",
    "note": "Sunglasses",
    "desc": "Pick your sunglasses — 4 styles available.",
    "collection": "sunglasses",
    "subcategory": "luxury",
    "keywords": [
      "miu miu",
      "sunglasses",
      "luxury"
    ],
    "variants": [
      {
        "name": "Style 01",
        "price": "€35",
        "image": "img/prod/var/p0975.jpg"
      },
      {
        "name": "Style 02",
        "price": "€35",
        "image": "img/prod/var/p0976.jpg"
      },
      {
        "name": "Style 03",
        "price": "€35",
        "image": "img/prod/var/p0996.jpg"
      },
      {
        "name": "Style 04",
        "price": "€35",
        "image": "img/prod/var/p1035.jpg"
      }
    ]
  }
];

/* ---------------- 派生：图片路径（分类图与产品图相互独立） ---------------- */
(function buildImagePaths() {
  window.CATEGORIES.forEach(function (c) {
    c.image = 'img/cat/' + c.slug + '.png';
  });
  window.PRODUCTS.forEach(function (p) {
    p.image = 'img/prod/' + p.id + '.jpg';
  });
})();

window.SHIPPING_RATES = {
  divisor: 6000,
  roundKg: 1,
  zones: [
    {
      id: "NA", en: "North America (US · CA · MX)", es: "Norteamérica (EE. UU. · CA · MX)",
      base: 40, perKg: 15, currency: "USD",
      transit: { en: "7–12 business days", es: "7–12 días hábiles" },
      countries: ["US", "CA", "MX"]
    },
    {
      id: "EU", en: "Europe (EU · UK · NO · SE · DK)", es: "Europa (UE · Reino Unido · NO · SE · DK)",
      base: 30, perKg: 10, currency: "EUR",
      transit: { en: "5–8 business days", es: "5–8 días hábiles" },
      countries: ["GB", "DE", "FR", "ES", "IT", "NL", "BE", "AT", "SE", "NO", "DK",
                  "FI", "IE", "PT", "PL", "CZ", "GR", "HU", "RO", "TR"]
    },
    {
      id: "AU", en: "Australia & New Zealand", es: "Australia y Nueva Zelanda",
      base: 30, perKg: 10, currency: "USD",
      transit: { en: "8–14 business days", es: "8–14 días hábiles" },
      countries: ["AU", "NZ"]
    }
  ],
  /* 未覆盖国家：只提示，不估价 */
  quoteFallback: true
};

window.TIER_PRICING = {
  enabled: true,
  tiers: [
    { min: 1,   max: 99,  factor: 1.00 },
    { min: 100, max: 499, factor: 0.95 },
    { min: 500, max: null, factor: 0.90 }
  ]
};

window.FX_RATES = {
  base: "EUR",
  rates: { EUR: 1, USD: 1.1 }
};
