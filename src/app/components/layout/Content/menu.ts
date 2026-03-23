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
        image:"https://images.pexels.com/photos/13065211/pexels-photo-13065211.jpeg"
      },
      {
        name: "Pakora Platter",
        price: 14.99,
        desc: "Golden vegetable fritters with house dipping sauce.",
        image:"https://images.pexels.com/photos/9738980/pexels-photo-9738980.jpeg"
      },
      {
        name: "Coconut Shrimp (6 pcs)",
        price: 17.99,
        desc: "Crispy coconut-crumbed prawns with chipotle mayo.",
        image:"https://images.pexels.com/photos/30749023/pexels-photo-30749023.jpeg"
      },
      {
        name: "Chilli Kick Wings",
        price: 15.99,
        desc: "Crispy wings tossed in bold chilli glaze.",
        image:"https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg"
      },
      {
        name: "Grilled Skewers (2 pcs)",
        price: 13.99,
        desc: "Flame-grilled lamb or chicken skewers.",
        image:"https://images.pexels.com/photos/6459331/pexels-photo-6459331.jpeg"
      },
      {
        name: "Steak-Cut Fries",
        price: 9.99,
        desc: "Thick-cut fries fried to golden crunch.",
        image:"https://images.pexels.com/photos/6941009/pexels-photo-6941009.jpeg"
      },
      {
        name: "Panipuri",
        price: 12.99,
        desc: "Crispy puris filled with spiced potato and chutneys.",
        image:"https://images.pexels.com/photos/12318206/pexels-photo-12318206.jpeg"
      },
      {
        name: "Chatpate",
        price: 11.99,
        desc: "Spicy mix of noodles, potato, chickpeas, puffed rice.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfdFloTtzFiovU5O-lDj3apomPFsL52ldQHg&s"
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
        image:"https://media.hellofresh.com/q_100,w_3840,f_auto,c_limit,fl_lossy/recipes/image/bbq-veggie-fritters-cheesy-fries-9d2a3035.jpg"
      },
      {
        name: "Grilled Skewers",
        price: 25.99,
        desc: "Chicken, beef or lamb skewers with salad.",
        image: "https://www.cookedandloved.com/wp-content/uploads/2023/09/lamb-kabobs-greek-style-1-1024x683.jpg"
      },
      {
        name: "Tasty Fish Cutlets",
        price: 28.99,
        desc: "Pan-fried barramundi with mash and hummus.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpPxPyxjy-vBzdl2L9gS1TkB3wHMBQbXydYw&s"
      },
      {
        name: "Meat Lover's Cut",
        price: 32.99,
        desc: "Chargrilled steak with mash and salad.",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKukEpgY1u0aEhthNcawAIUuXlRXJMsXzlMw&s"
      },
      {
        name: "Chook 'n Crunch Rice Plate",
        price: 18.99,
        desc: "Fried rice with grilled chicken and chilli sauce.",
        image:"https://www.organizedisland.com/wp-content/uploads/2025/07/BBQ-Chicken-Fried-Rice-1.jpg"
      },
      {
        name: "Himalayan Cloud Steam Momos",
        price: 18.99,
        desc: "Steamed momos with tomato-sesame chutney.",
        image: "https://images.immediate.co.uk/production/volatile/sites/30/2021/04/Chicken-momos-1ed8358.jpg?resize=768,713"
      },
      {
        name: "Momo Bowl",
        price: 21.99,
        desc: "Dumplings with chutney and sesame.",
        image: "https://www.thecuriouschickpea.com/wp-content/uploads/2018/12/Tibetan-Veggie-Momos-1.jpg"
      },
      {
        name: "Chilli Capsi Momo",
        price: 21.99,
        desc: "Fried momos tossed with capsicum and sauce.",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRD-IxKkTv-NsG8N-HX9vh5z5MbZ23UQUtp8g&s"
      },
      {
        name: "Momo Platter (20 pcs)",
        price: 52.99,
        desc: "Mix of fried, steamed, chilli momos.",
        image: "https://i.ytimg.com/vi/tpsQksHbtAI/maxresdefault.jpg"
      },
      {
        name: "Everest Chicken Stack",
        price: 20.99,
        desc: "Chicken burger with signature sauce.",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD8KEB2vRNrZ46l0wfvOvKRQN83DjvXxkaEA&s"
      },
      {
        name: "Himalayan Garden Burger",
        price: 20.99,
        desc: "Paneer burger with garlic yoghurt sauce.",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRro_6UuZm6je4X5eqOdhpsWP7pMvgByXdNdA&s"
      },
      {
        name: "King Prawn",
        price: 32.99,
        ç: "Garlic butter prawns with salad.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCAqiggULJIiKcj3mJAhBEgteisldSyX-aZg&s"
      },
      {
        name: "SNV Zingy Salmon",
        price: 32.99,
        desc: "Pan-seared salmon with vegetables.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXgcrkJIHXOM6EYBFQrnIsDct03pOGm_NHlg&s"
      },
      {
        name: "Namaste Nepali Set",
        price: 29.99,
        desc: "Traditional set with rice, curry, lentils.",
        image: "https://img.freepik.com/premium-photo/traditional-nepali-thakali-dish-rice-lentils-curry-chutney-aka-daal-bhaat-tarkari_723123-1127.jpg"
      },
      {
        name: "Lamb Cutlets (2 pcs)",
        price: 34.99,
        desc: "Served with mash and coleslaw.",
        image: "https://www.simplyrecipes.com/thmb/MRIhbhGY2p9-Z2Gww_s79WSfR7w=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/__opt__aboutcom__coeus__resources__content_migration__simply_recipes__uploads__2013__02__Rosemary-Lamb-Chops-LEAD-3-adc426060d8945c4987bbbf35e98cf9a.jpg"
      },
      {
        name: "Creamy Penne Pasta",
        price: 21.99,
        desc: "Garlic butter pasta with chicken.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkcu-gJ4xYsuZBXwF13L1OK-09sY8cyMPG2w&s"
      },
      {
        name: "Chaumin",
        price: 20.99,
        desc: "Stir-fried noodles with chicken or lamb.",
        image: "https://i.ytimg.com/vi/w8dDtaN389M/maxresdefault.jpg"
      },
      {
        name: "Chicken Parmi",
        price: 28.99,
        desc: "Crumbed chicken with cheese and mash.",
        image: "https://easychickenrecipes.com/wp-content/uploads/2021/12/Cheesy-Garlic-Stuffed-Chicken-Recipe-10.jpg"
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
        image: "https://www.livingsmartandhealthy.com/wp-content/uploads/2021/04/moms-chicken-curry3-scaled.jpg"
      },
      {
        name: "Rice",
        price: 4.99,
        desc: "",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbbHMLbVwAUDT7B-oqUxYbrZguIHbIckk3yQ&s"
      },
      {
        name: "Coleslaw",
        price: 4.99,
        desc: "",
        image: "https://www.allrecipes.com/thmb/pkvntUo7EjqVoI30UknFWy4jwL8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/ALR-222218-nanas-southern-coleslaw-VAT-4x3-d44d1396eb3e47e5b5a9db5a33213c92.jpg"
      },
      {
        name: "Lentil Soup",
        price: 6.99,
        desc: "",
        image:  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS45iNN3nrFn1G6TPT73pyfYNAxm-HBlyf6MA&s",
      },
      {
        name: "Chicken / Lamb / Vegetable Soup",
        price: 8.99,
        desc: "",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIPQFPG6AZlk-qUa5WZ00dNT-VU3VHtDYkjA&s"
      },
      {
        name: "MOMO (3 PCs)",
        price: 8.99,
        desc: "",
        image: "https://static-01.daraz.com.np/p/0bdfc80f7ffc3bd2353b1672930d7518.jpg",
      },
      {
        name: "Potato & Peas Salad",
        price: 6.99,
        desc: "",
        image: "https://www.feastingathome.com/wp-content/uploads/2012/04/potato-salad-with-peas-3.jpg",
      },
      {
        name: "Mashed Potatoes",
        price: 6.99,
        desc: "",
        image:"https://thecozycook.com/wp-content/uploads/2025/04/Loaded-Mashed-Potatoes-f.jpg"
      },
      {
        name: "Keema Rice",
        price: 9.99,
        desc: "",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7HHgWAVE32tP3y7dCAu3e3j0wsdvvHEAm6g&s",
      },
      {
        name: "Garlic Bread",
        price: 6.99,
        desc: "",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYA34VvxWuYsJO8MfxZzfGpzuFHuXQecxPEw&s"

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
        image: "https://www.pinchmeimeating.com/wp-content/uploads/2020/09/Garlic-aioli-8.jpg"

      },
      {
        name: "Chipotle Mayo",
        price: 1.50,
        desc: "",
        image: "https://www.seriouseats.com/thmb/r1NKj_s9bHkCeJ6dMSOm6ft99RU=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/__opt__aboutcom__coeus__resources__content_migration__serious_eats__seriouseats.com__2011__06__20200523-chipotle-mayonnaise-reshoot-vicky-wasik-1-dbd41035301145b795992720c8fa573b.jpg",
      },
      {
        name: "Creamy Musroom Sauce",
        price: 3.50,
        desc: "",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYg2v4A7c1DNKJKFC_VLWIn9GbqPjymNJCTw&s",
      },
      {
        name: "Tomato Chutney",
        price: 1.50,
        desc: "",
        image: "https://shwetainthekitchen.com/wp-content/uploads/2023/10/Tomato-Chutney.jpg"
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
        image:"https://www.littledessertshop.co.uk/thumbs/400px/6654_10951_f08682ebd2c9_o.png"
      },
      {
        name: "Nutella Heaven Waffle",
        price: 14.99,
        desc: "",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvF0_JaD4gLeQWNmgzn05yQgxmGnhkngfvyw&s",
      },
      {
        name: "Luxury Ferrero Waffle",
        price: 14.99,
        desc: "",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFpPuRyiqiBUg0ZEqMbvc6DRmawYg_juR0yg&s"
      },
      {
        name: "Pistachio Temptation Waffle",
        price: 14.99,
        desc: "",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyVZu3pa0xe3rbPqCmuG245v2JtToFr8uXsw&s",
      },
      {
        name: "Oreo Surprise Waffle",
        price: 14.99,
        desc: "",
        image: "https://madno.co.in/cdn/shop/files/Kit-Kat-Oreo-Waffle-The-Ultimate-Cookie-Candy-Crunch-Madno-35254468608155.jpg?v=1768286397&width=1445"
      },
      {
        name: "Crispy Crepe with Ice Cream",
        price: 14.99,
        desc: "",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzSIrY5HAhiEhrRvW8JO_-4CkhN1TmWRJGCg&s"
      },
      {
        name: "Rasmalai with Mango Yoghurt",
        price: 14.99,
        desc: "",
        image:"https://www.foodandwine.com/thmb/SQbH6UiF1gswmYX6XcTjHn3sFpw=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Mango-Ras-Malai-FT-RECIPE1123-2a90ed18845141369e490872d8f893b6.jpg"
      },
    ],
  }
];
