// CampusKart sample data for Week 2. Plain JavaScript: three global variables and two helpers.

var PRODUCTS = [
  {
    "_id": "p01",
    "name": "Long Notebook (200 pages)",
    "category": "STATIONERY",
    "price": 65,
    "stock": 150,
    "description": "Ruled notebook for lecture notes.",
    "image": "images/p01.svg"
  },
  {
    "_id": "p02",
    "name": "Lab Record Book",
    "category": "STATIONERY",
    "price": 90,
    "stock": 80,
    "description": "Hard-bound record book for lab programs.",
    "image": "images/p02.svg"
  },
  {
    "_id": "p03",
    "name": "Blue Gel Pens (pack of 5)",
    "category": "STATIONERY",
    "price": 50,
    "stock": 200,
    "description": "Smooth pens that do not smudge.",
    "image": "images/p03.svg"
  },
  {
    "_id": "p04",
    "name": "Scientific Calculator",
    "category": "STATIONERY",
    "price": 749,
    "stock": 2,
    "description": "Exam-approved calculator with 240 functions.",
    "image": "images/p04.svg"
  },
  {
    "_id": "p05",
    "name": "Engineering Drawing Kit",
    "category": "STATIONERY",
    "price": 349,
    "stock": 25,
    "description": "Mini drafter, compass, scales and pencils.",
    "image": "images/p05.svg"
  },
  {
    "_id": "p06",
    "name": "Sticky Notes (pack of 4)",
    "category": "STATIONERY",
    "price": 80,
    "stock": 60,
    "description": "Four colours for marking pages.",
    "image": "images/p06.svg"
  },
  {
    "_id": "p07",
    "name": "Data Structures Made Simple",
    "category": "BOOKS",
    "price": 450,
    "stock": 15,
    "description": "Arrays to graphs, explained with pictures.",
    "image": "images/p07.svg"
  },
  {
    "_id": "p08",
    "name": "Learn JavaScript in 30 Days",
    "category": "BOOKS",
    "price": 399,
    "stock": 20,
    "description": "One small JavaScript lesson a day.",
    "image": "images/p08.svg"
  },
  {
    "_id": "p09",
    "name": "C Programming Practice Book",
    "category": "BOOKS",
    "price": 299,
    "stock": 0,
    "description": "200 practice programs with answers.",
    "image": "images/p09.svg"
  },
  {
    "_id": "p10",
    "name": "Discrete Maths Notes",
    "category": "BOOKS",
    "price": 249,
    "stock": 30,
    "description": "Short notes and solved problems.",
    "image": "images/p10.svg"
  },
  {
    "_id": "p11",
    "name": "Aptitude Made Easy",
    "category": "BOOKS",
    "price": 350,
    "stock": 18,
    "description": "Quant, reasoning and verbal practice.",
    "image": "images/p11.svg"
  },
  {
    "_id": "p12",
    "name": "Placement Prep Guide",
    "category": "BOOKS",
    "price": 499,
    "stock": 2,
    "description": "Interview questions and resume tips.",
    "image": "images/p12.svg"
  },
  {
    "_id": "p13",
    "name": "Wired Earphones",
    "category": "GADGETS",
    "price": 299,
    "stock": 40,
    "description": "Earphones with a mic for online classes.",
    "image": "images/p13.svg"
  },
  {
    "_id": "p14",
    "name": "Power Bank 10000 mAh",
    "category": "GADGETS",
    "price": 999,
    "stock": 12,
    "description": "Charges a phone about two times.",
    "image": "images/p14.svg"
  },
  {
    "_id": "p15",
    "name": "USB-C Cable (1 m)",
    "category": "GADGETS",
    "price": 199,
    "stock": 50,
    "description": "Fast-charging cable.",
    "image": "images/p15.svg"
  },
  {
    "_id": "p16",
    "name": "Wireless Mouse",
    "category": "GADGETS",
    "price": 449,
    "stock": 22,
    "description": "Silent clicks, works up to 10 m.",
    "image": "images/p16.svg"
  },
  {
    "_id": "p17",
    "name": "Laptop Stand",
    "category": "GADGETS",
    "price": 799,
    "stock": 0,
    "description": "Foldable stand for better posture.",
    "image": "images/p17.svg"
  },
  {
    "_id": "p18",
    "name": "Pen Drive 64 GB",
    "category": "GADGETS",
    "price": 549,
    "stock": 30,
    "description": "USB 3.0 pen drive.",
    "image": "images/p18.svg"
  },
  {
    "_id": "p19",
    "name": "College Hoodie",
    "category": "MERCH",
    "price": 1499,
    "stock": 10,
    "description": "Warm hoodie with the college crest.",
    "image": "images/p19.svg"
  },
  {
    "_id": "p20",
    "name": "College T-shirt",
    "category": "MERCH",
    "price": 399,
    "stock": 35,
    "description": "Cotton T-shirt, sizes S to XL.",
    "image": "images/p20.svg"
  },
  {
    "_id": "p21",
    "name": "Coffee Mug",
    "category": "MERCH",
    "price": 249,
    "stock": 25,
    "description": "Ceramic mug, 350 ml.",
    "image": "images/p21.svg"
  },
  {
    "_id": "p22",
    "name": "College Cap",
    "category": "MERCH",
    "price": 299,
    "stock": 20,
    "description": "Adjustable cap.",
    "image": "images/p22.svg"
  },
  {
    "_id": "p23",
    "name": "Laptop Sticker Pack",
    "category": "MERCH",
    "price": 99,
    "stock": 100,
    "description": "12 waterproof stickers.",
    "image": "images/p23.svg"
  },
  {
    "_id": "p24",
    "name": "Water Bottle (1 L)",
    "category": "MERCH",
    "price": 349,
    "stock": 28,
    "description": "Steel bottle, keeps water cold.",
    "image": "images/p24.svg"
  }
];

var ORDERS = [
  {
    "_id": "CK-1001",
    "userId": "u1",
    "items": [
      {
        "productId": "p07",
        "name": "Data Structures Made Simple",
        "price": 450,
        "qty": 1
      },
      {
        "productId": "p03",
        "name": "Blue Gel Pens (pack of 5)",
        "price": 50,
        "qty": 2
      }
    ],
    "itemsTotal": 550,
    "deliveryFee": 0,
    "total": 550,
    "address": {
      "name": "Priya",
      "phone": "9876500001",
      "line": "Girls Hostel, Block B, Room 214"
    },
    "status": "DELIVERED",
    "createdAt": "2026-11-18T10:00:00Z"
  },
  {
    "_id": "CK-1002",
    "userId": "u2",
    "items": [
      {
        "productId": "p14",
        "name": "Power Bank 10000 mAh",
        "price": 999,
        "qty": 1
      }
    ],
    "itemsTotal": 999,
    "deliveryFee": 0,
    "total": 999,
    "address": {
      "name": "Arjun",
      "phone": "9876500002",
      "line": "Boys Hostel, Block A, Room 105"
    },
    "status": "DELIVERED",
    "createdAt": "2026-11-20T10:00:00Z"
  },
  {
    "_id": "CK-1003",
    "userId": "u3",
    "items": [
      {
        "productId": "p21",
        "name": "Coffee Mug",
        "price": 249,
        "qty": 1
      },
      {
        "productId": "p23",
        "name": "Laptop Sticker Pack",
        "price": 99,
        "qty": 1
      }
    ],
    "itemsTotal": 348,
    "deliveryFee": 40,
    "total": 388,
    "address": {
      "name": "Sana",
      "phone": "9876500003",
      "line": "Day scholar, pick up at the main gate"
    },
    "status": "DELIVERED",
    "createdAt": "2026-11-22T10:00:00Z"
  },
  {
    "_id": "CK-1004",
    "userId": "u1",
    "items": [
      {
        "productId": "p16",
        "name": "Wireless Mouse",
        "price": 449,
        "qty": 1
      },
      {
        "productId": "p15",
        "name": "USB-C Cable (1 m)",
        "price": 199,
        "qty": 1
      }
    ],
    "itemsTotal": 648,
    "deliveryFee": 0,
    "total": 648,
    "address": {
      "name": "Priya",
      "phone": "9876500001",
      "line": "Girls Hostel, Block B, Room 214"
    },
    "status": "SHIPPED",
    "createdAt": "2026-11-28T10:00:00Z"
  },
  {
    "_id": "CK-1005",
    "userId": "u2",
    "items": [
      {
        "productId": "p20",
        "name": "College T-shirt",
        "price": 399,
        "qty": 2
      }
    ],
    "itemsTotal": 798,
    "deliveryFee": 0,
    "total": 798,
    "address": {
      "name": "Arjun",
      "phone": "9876500002",
      "line": "Boys Hostel, Block A, Room 105"
    },
    "status": "SHIPPED",
    "createdAt": "2026-12-01T10:00:00Z"
  },
  {
    "_id": "CK-1006",
    "userId": "u3",
    "items": [
      {
        "productId": "p10",
        "name": "Discrete Maths Notes",
        "price": 249,
        "qty": 1
      },
      {
        "productId": "p06",
        "name": "Sticky Notes (pack of 4)",
        "price": 80,
        "qty": 1
      }
    ],
    "itemsTotal": 329,
    "deliveryFee": 40,
    "total": 369,
    "address": {
      "name": "Sana",
      "phone": "9876500003",
      "line": "Day scholar, pick up at the main gate"
    },
    "status": "DELIVERED",
    "createdAt": "2026-12-02T10:00:00Z"
  },
  {
    "_id": "CK-1007",
    "userId": "u1",
    "items": [
      {
        "productId": "p01",
        "name": "Long Notebook (200 pages)",
        "price": 65,
        "qty": 2
      },
      {
        "productId": "p03",
        "name": "Blue Gel Pens (pack of 5)",
        "price": 50,
        "qty": 1
      }
    ],
    "itemsTotal": 180,
    "deliveryFee": 40,
    "total": 220,
    "address": {
      "name": "Priya",
      "phone": "9876500001",
      "line": "Girls Hostel, Block B, Room 214"
    },
    "status": "PLACED",
    "createdAt": "2026-12-05T10:00:00Z"
  },
  {
    "_id": "CK-1008",
    "userId": "u2",
    "items": [
      {
        "productId": "p19",
        "name": "College Hoodie",
        "price": 1499,
        "qty": 1
      }
    ],
    "itemsTotal": 1499,
    "deliveryFee": 0,
    "total": 1499,
    "address": {
      "name": "Arjun",
      "phone": "9876500002",
      "line": "Boys Hostel, Block A, Room 105"
    },
    "status": "PLACED",
    "createdAt": "2026-12-06T10:00:00Z"
  },
  {
    "_id": "CK-1009",
    "userId": "u3",
    "items": [
      {
        "productId": "p13",
        "name": "Wired Earphones",
        "price": 299,
        "qty": 1
      }
    ],
    "itemsTotal": 299,
    "deliveryFee": 40,
    "total": 339,
    "address": {
      "name": "Sana",
      "phone": "9876500003",
      "line": "Day scholar, pick up at the main gate"
    },
    "status": "PLACED",
    "createdAt": "2026-12-07T10:00:00Z"
  },
  {
    "_id": "CK-1010",
    "userId": "u4",
    "items": [
      {
        "productId": "p05",
        "name": "Engineering Drawing Kit",
        "price": 349,
        "qty": 1
      },
      {
        "productId": "p02",
        "name": "Lab Record Book",
        "price": 90,
        "qty": 2
      }
    ],
    "itemsTotal": 529,
    "deliveryFee": 0,
    "total": 529,
    "address": {
      "name": "Kiran",
      "phone": "9876500004",
      "line": "Boys Hostel, Block C, Room 312"
    },
    "status": "SHIPPED",
    "createdAt": "2026-12-03T10:00:00Z"
  }
];

var USERS = [
  {
    "_id": "u1",
    "name": "Priya",
    "email": "priya@campuskart.test",
    "role": "SHOPPER"
  },
  {
    "_id": "u2",
    "name": "Arjun",
    "email": "arjun@campuskart.test",
    "role": "SHOPPER"
  },
  {
    "_id": "u3",
    "name": "Sana",
    "email": "sana@campuskart.test",
    "role": "SHOPPER"
  },
  {
    "_id": "u4",
    "name": "Kiran",
    "email": "kiran@campuskart.test",
    "role": "SHOPPER"
  },
  {
    "_id": "u5",
    "name": "Store Admin",
    "email": "admin@campuskart.test",
    "role": "ADMIN"
  }
];

// Helper: findProduct("p04") returns the Scientific Calculator, or null if there is no such product.
function findProduct(productId) {
  for (var i = 0; i < PRODUCTS.length; i++) {
    if (PRODUCTS[i]._id === productId) {
      return PRODUCTS[i];
    }
  }
  return null;
}

// Helper: rupees(1499) returns "₹1,499".
function rupees(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}
