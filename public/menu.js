// 7 SISTERS MENU: this is the only file to edit when the menu changes.
//
// Change a price:  edit the number.
// Remove a dish:   delete its line.
// Add a dish:      copy a line and change it.
//
// "columns" names the prices, in order. Use null where a dish has no price in a column (the "-" on the
// printed menu). Dishes with a single price use price: 319 instead of prices: [...].
// icons: peanut, shell, leaf, wheat, bottle, chef (meanings below).
//
// After editing, run:  node check.mjs

// The Christmas theme (snow, lights, greeting) switches itself off after this date. Year-month-day.
export const christmasUntil = "2027-01-01";

// What each icon means, as printed on the menu.
export const iconMeanings = {
  peanut: "Contains nuts",
  shell: "Contains shellfish",
  leaf: "Vegan",
  wheat: "Gluten free",
  bottle: "Contains dairy",
  chef: "Seven Sisters special",
};

const VNS = ["Veg", "Non-Veg", "Seafood"];
const PCS = ["4-pc", "8-pc"];

export const sections = [
  {
    title: "Salads",
    columns: VNS,
    items: [
      { name: "WAI WAI SADEAKKO", text: "Spicy, chatpata Himalayan-style crunchy noodle snack bursting with bold flavor", prices: [289, 339, null], icons: ["leaf", "chef"] },
      { name: "INDONESIAN GADO GADO", text: "Classic Indonesian salad of lettuce, cucumber, tofu, and carrot tossed in rich peanut dressing", prices: [339, 389, null], icons: ["peanut", "wheat", "leaf"] },
    ],
  },
  {
    title: "Soups",
    columns: VNS,
    items: [
      { name: "TOM YUM", text: "Spicy Thai soup infused with aromatic herbs and tangy flavors", prices: [299, 339, 399] },
      { name: "TOM KHA", text: "Creamy coconut soup enriched with Thai herbs and subtle spice", prices: [299, 359, 399], icons: ["shell", "peanut"], photo: "tom-kha" },
      { name: "VIETNAMESE PHO", text: "Clear, flavorful Vietnamese broth with exotic vegetables", prices: [289, 339, 389], icons: ["wheat", "shell", "leaf"] },
      { name: "MANCHOW SOUP", text: "Hearty Chinese soup topped with crispy fried noodles, ginger, and soy", prices: [279, 349, 389], icons: ["shell", "leaf"] },
      { name: "HOT & SOUR", text: "Classic Chinese soup of tofu and chopped vegetables, with a zesty kick", prices: [299, 349, 379], icons: ["shell", "leaf"] },
      { name: "WONTON SOUP", text: "Delicate clear broth served with savory stuffed dumplings", prices: [269, 349, 379], icons: ["shell", "leaf"] },
      { name: "SINGAPOREAN LAKSA", text: "Rich coconut-based soup with a fragrant, spiced Southeast Asian broth.", prices: [299, 369, 389], icons: ["peanut", "shell", "leaf"] },
      { name: "SANSAI SOBA", text: "Japanese soba noodles with a mix of wild mountain vegetables.", prices: [299, 339, 379], icons: ["shell", "leaf"] },
      { name: "MOKTHUK SOUP (HIMALAYAN)", text: "Authentic Tibetan spicy soup served with traditional momos", prices: [289, 349, 389], icons: ["shell", "leaf"] },
      { name: "TENTHUK (HIMALAYAN)", text: "Hand-pulled Tibetan noodles in a comforting, aromatic broth.", prices: [289, 339, 389], icons: ["shell", "leaf"] },
    ],
  },
  {
    title: "Veg Appetizer",
    items: [
      { name: "HONEY CHILLI POTATO", text: "Deep-fried and wok-tossed in bold Asian spices for a perfectly crisp, flavorful bite served with choice of sauce (butter garlic or Honey chili)", price: 349 },
      { name: "WOK TOSSED WILD MUSHROOM", text: "Assorted mushrooms wok-tossed with chili oil, garlic, and soy", price: 399, icons: ["wheat", "leaf"] },
      { name: "CRISPY CORN", text: "Lightly battered corn tossed with salt and pepper for a golden crunch.", price: 339, icons: ["leaf"] },
      { name: "HONEY GLAZED LOTUS STEMS", text: "Crispy lotus stem drizzled with a sweet-spicy honey glaze.", price: 399, photo: "honey-glazed-lotus-stem" },
      { name: "THAI BASIL PANEER", text: "Golden fried paneer infused with spicy Thai herbs.", price: 419, icons: ["bottle"] },
      { name: "BLACKPEPPER TOFU", text: "Tofu tossed in bold, tangy black pepper sauce.", price: 429, icons: ["leaf"] },
      { name: "SINGAPOREAN PANEER", text: "Crispy paneer diamonds tossed with garlic and chili Lemon", price: 429, icons: ["peanut", "shell", "bottle"] },
      { name: "CHEESE BALLS", text: "Golden cheese balls tossed in chef’s special sauce.", price: 409, icons: ["bottle"] },
      { name: "WATER CHESTNUTS", text: "Fried water chestnuts with black pepper and celery (Chinese)", price: 559, icons: ["leaf"] },
      { name: "THAI VEGG BALLS", text: "Fresh Veggies infused and served with choice of sauce (Hot Garlic or Chili sauce)", price: 389, icons: ["bottle"] },
    ],
  },
  {
    title: "Non-Veg Appetizers",
    items: [
      { name: "KOREAN HONEY CHICKEN", text: "Korean-style fried chicken tossed in a sweet and spicy glaze", price: 439 },
      { name: "KOREAN SPICY CHICKEN WINGS", text: "Deep-fried wings coated in fiery Korean chili sauce.", price: 439, photo: "korean-spicy-chicken-wings", photoSide: "left" },
      { name: "KUNGPAO CHICKEN", text: "Sweet savory sour and spicy chilli chicken coated in a glossy sauce with peanuts", price: 439, icons: ["peanut"], photo: "kungpao-chicken" },
      { name: "KATSU TORI", text: "Panko-crusted Japanese fried chicken served with spicy mayo.", price: 449 },
      { name: "HOT PEPPER BASIL CHICKEN", text: "Black pepper chicken infused with fragrant Thai basil.", price: 439 },
      { name: "NAGA CHILLI CHICKEN", text: "Fried chicken tempered with the bold heat of Naga chilies", price: 439 },
      { name: "RENDANG CHICKEN", text: "Authentic Indonesian chicken in creamy coconut sauce with tamarind and roasted coconut.", price: 459, icons: ["wheat", "peanut", "chef"] },
      { name: "HUNAN CHICKEN", text: "Traditional Hunan-style chicken with black bean, chilies, ginger, and garlic.", price: 439, icons: ["peanut"] },
    ],
  },
  {
    title: "Sea Food",
    items: [
      { name: "ASIAN BUTTER GARLIC PRAWNS", text: "Seared prawns coated in rich garlic butter", price: 519, icons: ["bottle", "shell"], photo: "asian-butter-garlic-prawns" },
      { name: "SCHEZWAN PRAWN", text: "Tossed with Schezwan sauce and served with sauce", price: 519, icons: ["shell"] },
      { name: "CHILLI BASIL PRAWNS", text: "Batter-fried prawns stir-fried with fragrant Thai basil.", price: 539, icons: ["shell"] },
      { name: "KING CHILLI PRAWNS", text: "Fried prawns tempered with the fiery Naga chili sauce", price: 549, icons: ["shell"] },
      { name: "SHRIMP TEMPURA", text: "Japanese-style tempura prawns drizzled with teriyaki mayo. (Min 20 mins for preparation)", price: 659, icons: ["peanut", "shell"] },
      { name: "THAI COCONUT SHRIMP", text: "Golden fried prawns in a creamy Thai coconut and chili sauce.", price: 589, icons: ["peanut", "shell"] },
      { name: "CHILLI BASIL FISH", text: "Crispy fish fillet wok-tossed with aromatic holy basil.", price: 539, icons: ["shell"] },
      { name: "MALAYSIAN SAMBAL FISH", text: "Deep-fried fish glazed with bold Malaysian sambal sauce.", price: 539, icons: ["shell"], photo: "malaysian-crispy-fish" },
      { name: "THAI FISH FRY", text: "Fried in banana leaf with Thai mild spicy flavor", price: 639, icons: ["wheat", "shell"] },
    ],
  },
  {
    title: "From Robatayaki Asian Grill",
    nav: "Asian Grill",
    note: "Choices of sauce (Spicy Honey Glazed/Teriyaki/Karai)",
    columns: VNS,
    items: [
      { name: "MALAY SATAY", text: "Malaysian Nyonya-style skewers with a rich, aromatic flavor. (Min 20 mins for preparation)", prices: [null, 619, null], icons: ["wheat"] },
      { name: "PRAWN SKEWERS", text: "Tender grilled prawns served on skewers with a savory glaze. (Min 20 mins for preparation)", prices: [null, null, 639], icons: ["shell", "wheat"] },
      { name: "VIETNAMESE GRILLED PRAWNS", text: "Marinated prawns infused with fresh Vietnamese herbs, grilled to perfection. (Min 20 mins for preparation)", prices: [null, null, 639], icons: ["shell", "wheat"] },
    ],
  },
  {
    title: "Korean Small Plates",
    columns: VNS,
    items: [
      { name: "TTEOKBOKKI", text: "Chewy rice cakes in a vibrant sweet and spicy sauce (Cheese, Boiled egg/Chicken, prawns)", prices: [299, 329, 349], icons: ["shell", "bottle"] },
      { name: "GRILLED TTEOKBOKKI", text: "Pan grilled chewy rice cake brushed with a sweet, tangy, spicy sauce (Min 25 mins for preparation)", prices: [319, 359, 369], icons: ["peanut", "shell", "bottle"], photo: "grilled-tteokbokki" },
      { name: "FRIED TTEOKBOKKI", text: "Golden-fried chewy rice cakes brushed with sweet, tangy, spicy sauce, chicken, prawns", prices: [309, 349, 359], icons: ["shell", "bottle"] },
    ],
  },
  {
    title: "Korean Corn Dog",
    columns: VNS,
    items: [
      { name: "CHEESE CORN DOG", text: "Skewered cheese, fried to gooey, golden perfection.", prices: [359, null, null], icons: ["bottle"], photo: "cheese-corn-dog" },
      { name: "CHICKEN CORN DOG", text: "Skewed cheese covered in minced chicken and fried to golden crisp perfection.", prices: [null, 389, null], icons: ["bottle"] },
    ],
  },
  {
    title: "Ramen",
    columns: VNS,
    items: [
      { name: "SHOYU", text: "Japanese-style soy-based noodle soup with delicate flavors.", prices: [399, 449, 549], icons: ["peanut", "leaf", "shell"] },
      { name: "MISO", text: "Traditional Japanese soup with tofu and wakame in savory miso broth.", prices: [409, 449, 549], icons: ["peanut", "leaf", "shell"] },
      { name: "TANTANMEN", text: "Ramen noodles in a creamy sesame and peanut broth.", prices: [419, 459, 559], icons: ["peanut", "shell"] },
      { name: "KOREAN SPICY KIMCHI", text: "Fiery Korean noodle soup with tangy, fermented kimchi.", prices: [409, 449, 549], icons: ["leaf", "shell"] },
      { name: "BLACK BEAN", text: "Spicy Korean noodles in a bold black bean sauce.", prices: [419, 459, 559], icons: ["peanut", "leaf", "shell"], photo: "black-bean-ramen" },
    ],
  },
  {
    title: "Bao Buns",
    note: "Soft, pillowy bao buns filled with flavorful savory fillings - 3PCS",
    groups: [
      {
        title: "Veg",
        note: "orginated from ancient china",
        items: [
          { name: "MIX VEG", price: 339, icons: ["leaf"] },
          { name: "LOTUS STEM", price: 399, icons: ["leaf", "chef"], photo: "lotus-stem-bao" },
          { name: "TOFU AND BELL PEPPER", price: 409, icons: ["leaf"] },
          { name: "PANEER AND BELL PEPPER", price: 409, icons: ["bottle"] },
          { name: "DATSHI VEG BAO", price: 399 },
        ],
      },
      {
        title: "Non-Veg",
        columns: ["Non-Veg", "Seafood"],
        items: [
          { name: "CHICKEN BAOZI", prices: [399, null], icons: ["chef"] },
          { name: "HONEY GLAZED CHICKEN", prices: [409, null] },
          { name: "CHICKEN TERIYAKI", prices: [439, null] },
          { name: "HOT PEPPER CHICKEN", prices: [439, null] },
          { name: "KATSU", prices: [439, null] },
          { name: "PRAWN BAOZI", prices: [null, 549], icons: ["shell"] },
          { name: "THAI COCONUT SHRIMP", prices: [null, 569] },
        ],
      },
    ],
  },
  {
    title: "Dimsums",
    note: "Delicate bite-sized dumplings with a variety of flavorful fillings, steamed or pan-fried to perfection (4PCS)",
    photo: "dimsum",
    groups: [
      {
        title: "Veg",
        items: [
          { name: "WATER CHESTNUT & BROCOLLI", price: 429, icons: ["peanut", "leaf"] },
          { name: "CREAM CHEESE WATER CHESTNUT", price: 449, icons: ["peanut", "bottle", "chef"] },
          { name: "EXOTIC VEG", price: 429, icons: ["leaf"] },
          { name: "VEG CRYSTAL DIMSUM", price: 429, icons: ["leaf"] },
        ],
      },
      {
        title: "Non-Veg",
        columns: ["Non-Veg", "Seafood"],
        items: [
          { name: "CHILLI BASIL", prices: [489, null] },
          { name: "SUMAI CHICKEN", prices: [489, null] },
          { name: "SHRIMP HARGOW", prices: [null, 519], icons: ["shell"] },
          { name: "NAGA CHILLI CHICKEN (3X SPICY)", prices: [499, null] },
        ],
      },
    ],
  },
  {
    title: "Authentic Momo",
    nav: "Momo",
    note: "Delicate dumplings originating from the Himalayan regions of Sikkim, Tibet, Bhutan, and Nepal (8PCS)",
    columns: VNS,
    items: [
      { name: "STEAMED MOMO", text: "Tibetan and Nepali dumplings filled with minced meat or vegetables, delicately steamed.", prices: [299, 329, 399], icons: ["shell", "leaf"], photo: "steamed-momo" },
      { name: "FRIED MOMO", text: "Crispy dumplings stuffed with mildly spiced meat or vegetables.", prices: [309, 339, 419], icons: ["shell", "leaf"] },
      { name: "SCHEZWAN FRIED MOMO", text: "Fried dumplings served on a bed of bold, spicy Schezwan sauce.", prices: [319, 329, 429], icons: ["shell", "leaf"] },
      { name: "SOUP MOMO", text: "Steamed dumplings served in a comforting, hot soup.", prices: [329, 339, 459], icons: ["shell", "leaf"] },
      { name: "JHOL MOMO", text: "Traditional Nepali dumplings served with a mildly spiced tangy broth.", prices: [339, 359, 439], icons: ["shell", "leaf", "chef"], photo: "jhol-momo" },
      { name: "PAN FRIED MOMO", text: "Pan-fried dumplings with an extra layer of golden, savory flavor. (Min 20 mins for preparation)", prices: [339, 359, 439], icons: ["peanut", "shell", "leaf"] },
      { name: "TAIPO 2PCS", text: "Giant hybrid-style dumplings, served with a flavorful soup. (Min 35 mins for preparation)", prices: [339, 359, 439], icons: ["peanut", "shell", "leaf"] },
    ],
  },
  {
    title: "The True Taste of Himalayas",
    nav: "Himalayan",
    columns: VNS,
    items: [
      { name: "TINGMO 2PCS", text: "Fluffy Tibetan steamed bread, served with soup.", prices: [289, null, null], icons: ["leaf"] },
      { name: "LAPING", text: "Spicy cold Tibetan moong bean dish, tossed with Wai Wai noodles and aromatic spices. (Min 25 mins for preparation)", prices: [289, 329, 439], icons: ["peanut", "leaf", "shell"], photo: "laping", photoSide: "left" },
      { name: "THUKPA", text: "Authentic Himalayan noodle soup with rich flavors.", prices: [289, 329, 419], icons: ["leaf", "shell"] },
      { name: "DATSHI WITH TINGMO/JASMINE RICE", text: "Bhutanese specialty of cheese and hot chili peppers, served with Tingmo or jasmine rice.", prices: [449, 479, 499], icons: ["bottle", "shell"], photo: "datshi-with-tingmo" },
      { name: "PHALEY", text: "Deep-fried stuffed dough, served with homemade chutney. (Min 20 mins for preparation)", prices: [299, 389, 449], icons: ["peanut", "leaf", "shell"] },
      { name: "CHEESE PHALEY", text: "Crispy fried dough filled with melted cheese, accompanied by homemade chutney. (Min 25 mins for preparation)", prices: [319, 399, 469], icons: ["peanut", "bottle", "shell"] },
      { name: "SHAPTA WITH TINGMO/JASMINE RICE", text: "Tibetan-style sautéed meat and vegetables in a savory, aromatic sauce, served with rice or Tingmo.", prices: [null, 519, null], icons: ["wheat"] },
      { name: "SEKUWA", text: "Tender marinated meat, grilled over an open flame. (Min 25 mins for preparation)", prices: [null, 449, null], icons: ["peanut", "wheat", "chef"] },
      { name: "KHOW SUEY", text: "Traditional Burmese noodles in a rich coconut stew, served with toppings: hard-boiled egg, lime wedges, peanut sauce, chili sauce, fried onions, fried garlic, whole peanuts, coriander, green chilies, red chilies, basil leaves and spring onion.", prices: [519, 559, 669], icons: ["peanut", "shell", "chef"] },
    ],
  },
  {
    title: "Sushi Veg",
    groups: [
      {
        columns: PCS,
        items: [
          { name: "GREEN DRAGON MAKI", text: "A vibrant roll of cucumber, carrot, asparagus, and spinach crowned with creamy avocado", prices: [289, 509], icons: ["wheat", "chef"] },
          { name: "VEG CALIFORNIA", text: "Silky cream cheese and avocado paired with crisp garden vegetables.", prices: [289, 529], icons: ["bottle", "wheat"] },
          { name: "YASAI TEMPURA", text: "Crispy vegetable tempura wrapped in rice and golden panko crunch.", prices: [289, 519], icons: ["leaf"], photo: "yasai-tempura" },
          { name: "AVOCADO CREAM CHEESE", text: "A velvety fusion of avocado, cream cheese, and sesame elegance.", prices: [299, 519], icons: ["bottle", "wheat"] },
          { name: "SHITTAKE NO MAKI", text: "Marinated shiitake mushrooms with a hint of creamy mayo.", prices: [309, 509], icons: ["wheat"] },
          { name: "TOFU TERIYAKI URAMAKI", text: "Vegan delight of grilled tofu glazed with sweet teriyaki sauce", prices: [279, 519], icons: ["leaf"] },
          { name: "CHEESE YASAI MAKI", text: "Smoky cheese and garden vegetables wrapped in harmony.", prices: [289, 519], icons: ["bottle", "wheat"] },
          { name: "CRISPY AVOCADO AND ASPARAGUS SUSHI", text: "Golden fried crunchy asparagus rolled with Avocado", prices: [339, 599], icons: ["leaf"] },
          { name: "INARI SUSHI", text: "Sushi pouches made of simmering fried tofu pockets with a mix of sugar and soya sauce", prices: [379, null], icons: ["leaf"] },
        ],
      },
      {
        title: "7 SISTERS Veg Sushi platter - 24PCS",
        price: 1699,
        items: [
          { name: "YASAI TEMPURA", pieces: "4pcs" },
          { name: "VEG CALIFORNIA ROLL", pieces: "4pcs", icons: ["bottle", "wheat"] },
          { name: "GREEN DRAGON ROLL", pieces: "4pcs", icons: ["wheat"] },
          { name: "AVOCADO NIGIRI", pieces: "2pcs", icons: ["wheat"] },
          { name: "TOFU NIGIRI", pieces: "2pcs" },
          { name: "TOFU TERIMAKI", pieces: "4pcs" },
          { name: "AVOCADO CREAM CHEESE", pieces: "4pcs", icons: ["bottle", "wheat"] },
        ],
      },
    ],
  },
  {
    title: "Sushi Non-Veg",
    groups: [
      {
        columns: PCS,
        items: [
          { name: "CRUNCHY CRAB STICK", text: "Crispy fried crab stick roll with golden crunch and savory bite", prices: [399, 659], icons: ["shell"] },
          { name: "EBI TEMPURA", text: "Delicate shrimp tempura wrapped in soft sushi rice and nori.", prices: [379, 629], icons: ["shell"] },
          { name: "CALIFORNIA ROLL", text: "Fresh avocado, cucumber, and crab meat topped with salmon perfection.", prices: [399, 729], icons: ["wheat", "shell", "bottle"] },
          { name: "QUEEN OF SALMON", text: "Crab stick and avocado roll crowned with glistening salmon roe.", prices: [399, 739], icons: ["wheat", "shell"], photo: "queen-of-salmon" },
          { name: "CRUNCHY VELVET", text: "A rich blend of salmon, tuna, and creamy mayo wrapped in crisp texture.", prices: [399, 739] },
          { name: "PHILADELPHIA ROLL", text: "Smooth cream cheese and salmon with crisp cucumber freshness.", prices: [379, 649], icons: ["bottle", "wheat"] },
          { name: "VOLCANO ROLL", text: "Cucumber and cream cheese roll crowned with Japanese-mashed salmon", prices: [399, 739], icons: ["bottle"] },
          { name: "KATSU MAKI", text: "Crispy fried chicken roll drizzled with sweet teriyaki sauce.", prices: [329, 529] },
          { name: "RAINBOW ROLL", text: "A colorful fusion of salmon, tuna, and creamy avocado.", prices: [399, 739], icons: ["chef"] },
          { name: "TAMAGO URAMAKI", text: "Traditional Japanese sweet egg roll sushi—soft and delicate.", prices: [319, 549], icons: ["wheat"] },
          { name: "7 SISTERS SIGNATURE", text: "An indulgent roll of prawn tempura and cream sushi—our signature favorite.", prices: [369, 629], icons: ["shell", "bottle"] },
          { name: "CRISPY HONEY TORI ROLL", text: "Crispy fried chicken rolled with Honey and chillies", prices: [369, 639] },
          { name: "FLAGLER ROLL", text: "Rolled with Salmon kani stick, Avocado and served with chopped shrimp, masago and Teriyaki sauce", prices: [389, 729] },
          { name: "SALMON ROLL", text: "Salmon paired with creamy avocado and crisp cucumber, rolled in seasoned Sushi rice and Nori", prices: [389, 719], icons: ["wheat"] },
        ],
      },
      {
        title: "7 SISTERS Non-Veg Sushi Platter - 24PC",
        price: 1849,
        icons: ["wheat"],
        items: [
          { name: "SALMON NIGIRI", pieces: "2pcs" },
          { name: "TUNA NIGIRI", pieces: "2pcs" },
          { name: "TUNA SASHIMI", pieces: "2pcs" },
          { name: "SALMON SASHIMI", pieces: "2pcs" },
          { name: "KATSU MAKI", pieces: "4pcs" },
          { name: "TAMAGO ROLL", pieces: "4pcs" },
          { name: "EBI TEMPURA", pieces: "4pcs" },
          { name: "CRAB STICK", pieces: "4pcs" },
        ],
      },
    ],
  },
  {
    title: "Nigiri",
    note: "Artfully crafted rice bites topped with melt-in-your-mouth seafood (4PCS)",
    icons: ["shell", "wheat"],
    columns: ["Seafood"],
    items: [
      { name: "SALMON", prices: [579], photo: "salmon-nigiri" },
      { name: "TUNA", prices: [589] },
      { name: "CRAB", prices: [479] },
    ],
  },
  {
    title: "Sashimi Platters",
    nav: "Sashimi",
    note: "Delicately sliced premium seafood—simple, fresh, and refined",
    price: 1399,
    items: [
      { name: "SALMON SASHIMI", pieces: "3pcs" },
      { name: "CRAB STICK SASHIMI", pieces: "2pcs" },
      { name: "TUNA SASHIMI", pieces: "3pcs" },
    ],
  },
  {
    title: "Korean Kimbap",
    nav: "Kimbap",
    note: "A Korean-style sushi roll seasoned with sesame oil for a subtly sweet and savory finish (8PCS)",
    photo: "korean-kimbap",
    columns: ["8-pc"],
    items: [
      { name: "VEG", prices: [499] },
      { name: "CHICKEN", prices: [579] },
      { name: "SEAFOOD", prices: [599] },
    ],
  },
  {
    title: "Curries",
    columns: VNS,
    items: [
      { name: "7 SISTER SPECIAL", text: "Signature chef’s creation with a rich, flavorful sauce.", prices: [399, 419, 469], icons: ["shell", "leaf"] },
      { name: "BURMESE CURRY", text: "Southern-inspired Burmese curry, delicately spiced and aromatic.", prices: [419, 459, 519], icons: ["wheat", "shell", "leaf", "chef"] },
      { name: "THAI CURRY (RED/GREEN) - SERVED WITH STEAMED RICE", text: "Fragrant Thai coconut curry infused with herbs, choose red or green.", prices: [489, 539, 559], icons: ["peanut", "wheat", "shell", "leaf"] },
      { name: "EXOTIC VEGETABLES", text: "Stir-fried vegetables tossed in your choice of Schezwan, Cantonese, or Hot Garlic sauce.", prices: [429, null, null], icons: ["leaf"] },
      { name: "CURRY CHOICES OF SAUCE", text: "Chili Oyster/Kung pao/Black Bean/Hot Garlic sauce perfectly balanced with your choice of protein.", prices: [419, 449, 489], icons: ["peanut", "shell", "leaf"] },
      { name: "NANYANG CURRY", text: "Exotic Pan-Asian curry simmered with fragrant spices and creamy coconut, delivering an aromatic taste.", prices: [439, 459, 549], icons: ["peanut", "shell", "wheat", "chef"] },
      { name: "PANEER CURRY", text: "Fried Paneer served with choice of sauce (Chili Oyster/Schezwan/Hot Garlic)", prices: [399, null, null] },
      { name: "HUNAN CHICKEN CURRY", text: "Tender chicken, Hot peppers and vegetables are cooked in a rich, savory sauce", prices: [null, 439, null] },
    ],
  },
  {
    title: "Rice",
    columns: VNS,
    items: [
      { name: "STEAMED RICE", prices: [179, null, null], icons: ["leaf", "wheat"] },
      { name: "JASMINE RICE", prices: [299, null, null], icons: ["leaf", "wheat"] },
      { name: "FRIED RICE", text: "Choose from Manchow, Schezwan, or Butter Garlic(D) styles—wok-tossed to perfection.", prices: [349, 369, 429], icons: ["shell", "wheat"], photo: "butter-garlic-fried-rice" },
      { name: "BROCOLLI SESAME FRIED RICE", text: "Fragrant fried rice with tender broccoli and toasted sesame seeds.", prices: [379, 389, 449], icons: ["shell", "leaf", "wheat"] },
      { name: "BASIL FRIED RICE", text: "medium spicy fried rice with basil leaf", prices: [389, 399, 439], icons: ["shell", "leaf", "wheat"] },
      { name: "KOREAN BAKKEMUM BAP", text: "Korean-style spicy fried rice bursting with bold flavors.", prices: [389, 399, 439], icons: ["shell", "leaf", "wheat", "chef"] },
      { name: "NASI GORENG", text: "Classic Indonesian fried rice with authentic seasonings. (Min 20 mins for preparation)", prices: [389, 399, 439], icons: ["shell", "leaf", "peanut"] },
      { name: "THAI STYLE RED CURRY FRIED RICE", text: "Fragrant fried rice with Thai red curry and fresh basil leaves.", prices: [389, 409, 449], icons: ["shell", "leaf", "wheat"] },
      { name: "KOREAN BIBIMBAP", text: "Flavorful sticky rice topped with sweet and spicy korean sauce, sautéed vegetables and your choice of protein.", prices: [389, 399, 439], icons: ["shell", "leaf", "wheat"], photo: "korean-bibimbap" },
      { name: "MANGOLIAN FRIED RICE", text: "Savory fried rice inspired by Mongolian flavors, wok-tossed with vegetables and protein.", prices: [389, 399, 439], icons: ["shell", "leaf", "wheat"] },
      { name: "EGG FRIED RICE", text: "Choose from spicy options (Manchow, Szechuan) or Standard Wok-tossed to perfection.", prices: [359, null, null] },
    ],
  },
  {
    title: "Noodles",
    columns: VNS,
    items: [
      { name: "SOFT NOODLES", text: "Choose your sauce: Butter Garlic(D), Szechuan, or Hakka—wok-tossed to perfection.", prices: [319, 359, 399], icons: ["shell"] },
      { name: "PAD THAI", text: "Flat noodles in a tangy jaggery-tamarind sauce, garnished with peanuts and sprouts.", prices: [389, 399, 429], icons: ["peanut", "leaf", "shell"], photo: "pad-thai" },
      { name: "BAMI GORENG", text: "Indonesian-style soft noodles stir-fried with spicy sambal sauce.", prices: [349, 399, 439], icons: ["peanut", "leaf", "shell", "chef"] },
      { name: "THAI DRUNKEN NOODLES", text: "Flat rice noodles wok-tossed with vegetables and fragrant Thai herbs.", prices: [399, 409, 439], icons: ["leaf", "shell"] },
      { name: "YAKI UDON", text: "Thick Japanese udon noodles stir-fried with fresh vegetables.", prices: [399, 409, 439], icons: ["leaf", "shell"] },
      { name: "KOREAN HOME MADE NOODLES", text: "Wok-tossed flat rice noodles in our signature chef’s special sauce.", prices: [399, 439, 459], icons: ["leaf", "shell", "chef"] },
      { name: "JAPCHAE", text: "Korean Glass noodles in a sweet and spicy sauce, finished with toasted sesame.", prices: [379, 409, 439], icons: ["leaf", "shell"] },
      { name: "CHAR KWAY TEOW", text: "Stir-fried rice noodles from Southeast Asia, rich with savory flavors.", prices: [389, 419, 449], icons: ["peanut", "leaf", "shell"] },
      { name: "SPICY GARLIC SOBA NOODLES WITH BOK CHOY", text: "Soba noodles wok-tossed with baby bok choy, garlic, cilantro, and a hint of red pepper.", prices: [399, 429, 449], icons: ["leaf", "shell"], photo: "spicy-garlic-soba" },
      { name: "CHOW MEIN", text: "Noodles tossed with fresh vegetables and aromatic spices for a satisfying indo-chinese favorite", prices: [359, 399, 419], icons: ["leaf", "shell"] },
      { name: "PAN FRIED NOODLES", text: "Stir-fried noodles served with choice of sauce (Hot Garlic or schezwan or Hunan sauce) (Min 20 mins for preparation)", prices: [389, 409, 439], icons: ["peanut", "leaf", "shell"] },
    ],
  },
  {
    title: "Desserts",
    items: [
      { name: "DARSAN", text: "Dessert served with wonton wrappers coated with honey and served with vanilla ice creme", price: 319 },
      { name: "MANGO STICKY RICE", text: "Prepared with a combination of Coconut milk, sticky rice and Mango (Seasonal Recipe)", price: 349, photo: "mango-sticky-rice" },
    ],
  },
  {
    title: "Mochi Ice Cream",
    photo: "mochi-ice-cream",
    items: [
      { name: "CHOCOLATE", price: 399 },
      { name: "LOTUS BISCO", price: 399 },
      { name: "MANGO", price: 399 },
    ],
  },
  {
    title: "Mocktails",
    photo: "mocktails",
    items: [
      { name: "FRESH LIME WATER/SODA", text: "Lemon with water / Soda", price: 199 },
      { name: "MOJITO", text: "(Choose one of) Refreshingly fruity twist with Strawberry, Cranberry, Mango, or Blueberry", price: 289 },
      { name: "PINACOLADA", text: "Creamy blend of pineapple juice, coconut milk, and fresh ice cream", price: 329 },
      { name: "THAI BASIL LEMANODE", text: "Zesty lemon juice with fresh Thai basil and sparkling water", price: 289 },
      { name: "FLAVORED ICED TEA", text: "(Choose one of) Lime, Strawberry, Kiwi, Orange, and Mango", price: 269 },
      { name: "REAL SUNSET", text: "Orange and Pineapple juices, layered with Grenadine for a vibrant sunset", price: 299 },
      { name: "MANGO MADNESS", text: "Mango and Banana blended with fresh ice cream and milk", price: 299 },
      { name: "ROSY BREEZE", price: 289 },
      { name: "BLUE LAGOON", text: "Lime, blue curacao syrup, and lemonade in a vibrant blue fresher", price: 319 },
      { name: "GAUVA MARRY", text: "Guava juice blended with lime, a touch of spice, and subtle savory notes", price: 299 },
      { name: "MARGARITA", text: "(Classic/Strawberry/Blueberry) A vibrant blend of tangy lime and refreshing fruit, offering a zesty, spirit-free twist on the classic margarita", price: 319 },
    ],
  },
  {
    title: "Smoothies",
    items: [
      { name: "BANANA BLOSSOM", text: "Strawberry & Banana", price: 229 },
      { name: "PINEAPPLE SAKURA BREEZE", text: "Litchi, Pineapple & Blueberry", price: 299 },
      { name: "MANGO YUZU SUNRIZE", text: "Mango & Orange", price: 299 },
    ],
  },
  {
    title: "Boba Tea",
    note: "Taiwanese-origin tea served with your choices of chewy tapioca pearls or popping boba. (Contains dairy)",
    items: [
      { name: "BLUEBERRY", price: 319 },
      { name: "COCONUT", price: 299 },
      { name: "LYCHEE", price: 299 },
      { name: "MANGO", price: 319 },
      { name: "PEACH", price: 299 },
      { name: "STRAWBERRY", price: 299 },
      { name: "VANILLA", price: 299 },
      { name: "MATCHA", price: 379 },
      { name: "THAI", price: 379 },
      { name: "IRISH CREAM", price: 379 },
      { name: "CHOCOLATE", price: 379 },
      { name: "TARO", price: 379 },
      { name: "TIRAMISU", price: 379 },
      { name: "HONEY DEW MELON", price: 379 },
    ],
  },
  {
    title: "Tea",
    photo: "tea",
    items: [
      { name: "JASMINE TEA (POT)", text: "Serves 2-3", price: 389 },
      { name: "JASMINE TEA (1 CUP)", price: 189 },
      { name: "DARJEELING TEA (POT)", text: "Serves 2-3", price: 339 },
      { name: "DARJEELING TEA (1 CUP)", price: 169 },
    ],
  },
];
