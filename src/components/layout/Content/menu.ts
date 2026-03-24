import {
  IconMeat,
  IconBottle,
  IconBurger,
  IconSoup,
  IconBrandCake,
} from "@tabler/icons-react";


export const menuItems = [
  {
    category: "Starter",
    icon:IconSoup,
    items: [
      {
        name: "Salt & Pepper Squid",
        price: 16.99,
        desc: "Lightly seasoned, crisp-fried squid served with garlic aioli.",
        image: "./Salt&peppersquid.jpeg"
      },
      {
        name: "Pakora Platter",
        price: 14.99,
        desc: "Golden vegetable fritters with house dipping sauce.",
        image:"./pakoraplatter.jpeg"
      },
      {
        name: "Coconut Shrimp (6 pcs)",
        price: 17.99,
        desc: "Crispy coconut-crumbed prawns with chipotle mayo.",
        image:"./coconutshrimp.jpeg"
      },
      {
        name: "Chilli Kick Wings",
        price: 15.99,
        desc: "Crispy wings tossed in bold chilli glaze.",
        image:"./chillikickwings.jpeg"
      },
      {
        name: "Grilled Skewers (2 pcs)",
        price: 13.99,
        desc: "Flame-grilled lamb or chicken skewers.",
        image:"./grilledskewers.jpeg"
      },
      {
        name: "Steak-Cut Fries",
        price: 9.99,
        desc: "Thick-cut fries fried to golden crunch.",
        image:"./steakcutfries.jpeg"
      },
      {
        name: "Panipuri",
        price: 12.99,
        desc: "Crispy puris filled with spiced potato and chutneys.",
        image:"./panipuri.jpeg"
      },
      {
        name: "Chatpate",
        price: 11.99,
        desc: "Spicy mix of noodles, potato, chickpeas, puffed rice.",
        image: "./chatpate.jpeg"
      },
    ],
  },

  {
    category: "Mains",
    icon: IconMeat,
    items: [
      {
        name: "SNV Big Platter",
        price: 36.99,
        desc: "Corn fritters, slaw, fries, chutney with choice of meat.",
        image:"./snvplatter.webp"
      },
      {
        name: "Grilled Skewers",
        price: 25.99,
        desc: "Chicken, beef or lamb skewers with salad.",
        image: "./grilledswekers.jpg"
      },
      {
        name: "Tasty Fish Cutlets",
        price: 28.99,
        desc: "Pan-fried barramundi with mash and hummus.",
        image: "./tastyfishcutlets.jpeg"
      },
      {
        name: "Meat Lover's Cut",
        price: 32.99,
        desc: "Chargrilled steak with mash and salad.",
        image:"./meatloverscut.jpeg"
      },
      {
        name: "Chook'n Crunch Rice Plate",
        price: 18.99,
        desc: "Fried rice with grilled chicken and chilli sauce.",
        image:"./chookncrunchriceplatter.jpg"
      },
      {
        name: "Himalayan Cloud Steam Momos",
        price: 18.99,
        desc: "Steamed momos with tomato-sesame chutney.",
        image: "./himalayancloudsteammomo.jpg"
      },
      {
        name: "Momo Bowl",
        price: 21.99,
        desc: "Dumplings with chutney and sesame.",
        image: "./momobowl.jpg"
      },
      {
        name: "Chilli Capsi Momo",
        price: 21.99,
        desc: "Fried momos tossed with capsicum and sauce.",
        image:"./chillicapsimomo.jpeg"
      },
      {
        name: "Momo Platter (20 pcs)",
        price: 52.99,
        desc: "Mix of fried, steamed, chilli momos.",
        image: "./momoplatter.jpg"
      },
      {
        name: "Everest Chicken Stack",
        price: 20.99,
        desc: "Chicken burger with signature sauce.",
        image:"./chickenburger.jpeg"
      },
      {
        name: "Himalayan Garden Burger",
        price: 20.99,
        desc: "Paneer burger with garlic yoghurt sauce.",
        image:"./himalayangardenburger.jpeg"
      },
      {
        name: "King Prawn",
        price: 32.99,
        desc: "Garlic butter prawns with salad.",
        image: "./kingprawn.jpeg"
      },
      {
        name: "SNV Zingy Salmon",
        price: 32.99,
        desc: "Pan-seared salmon with vegetables.",
        image: "./snvsalmon.jpeg"
      },
      {
        name: "Namaste Nepali Set",
        price: 29.99,
        desc: "Traditional set with rice, curry, lentils.",
        image: "./nepalithaliset.avif"
      },
      {
        name: "Lamb Cutlets (2 pcs)",
        price: 34.99,
        desc: "Served with mash and coleslaw.",
        image: "./lambcutlet.jpg"
      },
      {
        name: "Creamy Penne Pasta",
        price: 21.99,
        desc: "Garlic butter pasta with chicken.",
        image: "./creamypennepasta.jpeg"
      },
      {
        name: "Chaumin",
        price: 20.99,
        desc: "Stir-fried noodles with chicken or lamb.",
        image: "./chaumin.jpg"
      },
      {
        name: "Chicken Parmi",
        price: 28.99,
        desc: "Crumbed chicken with cheese and mash.",
        image: "./chickenparmi.jpg"
      },
    ],
  },
  {
    category: "SIDES",
    icon: IconBurger,
    items: [
      {
        name: "Curry (small)",
        price: 8.99,
        desc: "",
        image: "./currysmall.jpg"
      },
      {
        name: "Rice",
        price: 4.99,
        desc: "",
        image: "./rice.jpeg"
      },
      {
        name: "Coleslaw",
        price: 4.99,
        desc: "",
        image: "./coleslaw.jpg"
      },
      {
        name: "Lentil Soup",
        price: 6.99,
        desc: "",
        image:  "./lentilsoup.jpeg",
      },
      {
        name: "Chicken / Lamb / Vegetable Soup",
        price: 8.99,
        desc: "",
        image: "./chickensoup.jpeg"
      },
      {
        name: "MOMO (3 PCs)",
        price: 8.99,
        desc: "",
        image: "./momo3pcs.jpg",
      },
      {
        name: "Potato & Peas Salad",
        price: 6.99,
        desc: "",
        image: "./potato-salad-with-peas-3.jpg",
      },
      {
        name: "Mashed Potatoes",
        price: 6.99,
        desc: "",
        image:"./Loaded-Mashed-Potatoes-f.jpg"
      },
      {
        name: "Keema Rice",
        price: 9.99,
        desc: "",
        image:"./keemarice.jpeg",
      },
      {
        name: "Garlic Bread",
        price: 6.99,
        desc: "",
        image: "./garlicbread.jpeg"

      },
    ],
  },

  {
    category: "SAUCES",
    icon: IconBottle,
    items: [
      {
        name: "Garlic Aioli",
        price: 1.50,
        desc: "",
        image: "./Garlic-aioli-8.jpg"

      },
      {
        name: "Chipotle Mayo",
        price: 1.50,
        desc: "",
        image: "./chipotlemayo.jpg",
      },
      {
        name: "Creamy Musroom Sauce",
        price: 3.50,
        desc: "",
        image: "./creamymushroomsauce.jpeg",
      },
      {
        name: "Tomato Chutney",
        price: 1.50,
        desc: "",
        image: "./tomatochutney.jpg"
      },
    ]
  },
  {
    category: "DESSERTS",
    icon: IconBrandCake,
    items: [
      {
        name: "Strawberry Sensation Waffle",
        price: 14.99,
        desc: "",
        image:"./strayberrysensationwaffle.webp"
      },
      {
        name: "Nutella Heaven Waffle",
        price: 14.99,
        desc: "",
        image: "./nutellaheavenwaffle.jpeg",
      },
      {
        name: "Luxury Ferrero Waffle",
        price: 14.99,
        desc: "",
        image:"./luxuryferrerowaffle.jpeg"
      },
      {
        name: "Pistachio Temptation Waffle",
        price: 14.99,
        desc: "",
        image: "./pistachiotemptationwaffle.jpeg",
      },
      {
        name: "Oreo Surprise Waffle",
        price: 14.99,
        desc: "",
        image: "./oreosurpricewafffle.webp"
      },
      {
        name: "Crispy Crepe with Ice Cream",
        price: 14.99,
        desc: "",
        image: "./crispycrepewithicecream.jpeg"
      },
      {
        name: "Rasmalai with Mango Yoghurt",
        price: 14.99,
        desc: "",
        image:"./rasmalaiwithmango.jpg"
      },
    ],
  }
];
