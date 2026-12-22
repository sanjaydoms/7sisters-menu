// 7 SISTERS MENU: this is the only file to edit when the menu changes.
//
// Change a price:  edit the number.
// Remove a dish:   delete its line.
// Add a dish:      copy a line and change it.
//
// "columns" names the prices, in order. Use null where a dish has no price in a column (the "-" on the
// printed menu). Dishes with a single price use price: 319 instead of prices: [...].
// icons: bottle, peanut, wheat, tulip, chef (named after the drawing on the printed menu).
//
// After editing, run:  node check.mjs

// The Christmas theme (snow, lights, greeting) switches itself off after this date. Year-month-day.
export const christmasUntil = "2027-01-01";

// What each icon means. Leave "" until the restaurant confirms it; the key appears on the page once filled in.
export const iconMeanings = {
  bottle: "",
  peanut: "",
  wheat: "",
  tulip: "",
  chef: "",
};

const VNS = ["Veg", "Non-Veg", "Seafood"];
const PCS = ["4-pc", "8-pc"];

export const sections = [
  {
    title: "Salads",
    columns: VNS,
    items: [
      { name: "WAI WAI SADEAKKO", text: "Spicy, chatpata Himalayan-style crunchy noodle snack bursting with bold flavor", prices: [249, 299, null], icons: ["chef"] },
      { name: "INDONESIAN GADO GADO", text: "Classic Indonesian salad of lettuce, cucumber, tofu, and carrot tossed in rich peanut dressing", prices: [359, 379, null], icons: ["peanut", "wheat"] },
      { name: "AVOCADO AND CRABSTICK SALAD", text: "Fresh avocado, crisp lettuce, and crabsticks in a Japanese-style dressing", prices: [null, null, 419], icons: ["wheat"] },
    ],
  },
  {
    title: "Soups",
    columns: VNS,
    items: [
      { name: "TOM YUM", text: "Spicy Thai soup infused with aromatic herbs and tangy flavors", prices: [299, 319, 379], icons: ["wheat"] },
      { name: "TOM KHA", text: "Creamy coconut soup enriched with Thai herbs and subtle spice", prices: [299, 339, 379], photo: "tom-kha" },
      { name: "MISO", text: "Traditional Japanese soup with tofu and tender wakame", prices: [299, 339, 379], icons: ["peanut"] },
      { name: "VIETNAMESE PHO", text: "Clear, flavorful Vietnamese broth with exotic vegetables", prices: [279, 319, 379], icons: ["wheat"] },
      { name: "MANCHOW SOUP", text: "Hearty Chinese soup topped with crispy fried noodles, ginger, and soy", prices: [279, 319, 379] },
      { name: "HOT & SOUR", text: "Classic Chinese soup of tofu and chopped vegetables, with a zesty kick", prices: [299, 319, 379] },
      { name: "WONTON SOUP", text: "Delicate clear broth served with savory stuffed dumplings", prices: [269, 319, 379] },
      { name: "SINGAPOREAN LAKSA", text: "Rich coconut-based soup with a fragrant, spiced Southeast Asian broth.", prices: [299, 339, 379] },
      { name: "SANSAI SOBA", text: "Japanese soba noodles with a mix of wild mountain vegetables.", prices: [299, 329, 379] },
      { name: "MOKTHUK SOUP (HIMALAYAN)", text: "Authentic Tibetan spicy soup served with traditional momos", prices: [289, 319, 379] },
      { name: "TENTHUK (HIMALAYAN)", text: "Hand-pulled Tibetan noodles in a comforting, aromatic broth.", prices: [279, 319, 379] },
    ],
  },
  {
    title: "Veg Appetizer",
    items: [
      { name: "CHILLI POTATO", text: "Deep-fried and wok-tossed in bold Asian spices for a perfectly crisp, flavorful bite served with choice of sauce (butter garlic or Honey chili)", price: 319 },
      { name: "WOK TOSSED WILD MUSHROOM", text: "Assorted mushrooms wok-tossed with chili oil, garlic, and soy", price: 389, icons: ["wheat"] },
      { name: "CRISPY CORN", text: "Lightly battered corn tossed with salt and pepper for a golden crunch.", price: 329 },
      { name: "HONEY GLAZED LOTUS STEMS", text: "Crispy lotus stem drizzled with a sweet-spicy honey glaze.", price: 399, photo: "honey-glazed-lotus-stem" },
      { name: "SPICY LOTUS STEAM", text: "Crispy lotus stem drizzled with spices and served with YOM YOM sauce", price: 399 },
      { name: "THAI BASIL PANEER", text: "Golden fried paneer infused with spicy Thai herbs.", price: 389, icons: ["bottle"] },
      { name: "BLACKPEPPER TOFU", text: "Tofu tossed in bold, tangy black pepper sauce.", price: 389 },
      { name: "SINGAPOREAN PANEER", text: "Crispy paneer diamonds tossed with garlic and chili Lemon", price: 399, icons: ["bottle"] },
      { name: "VEG-TULIP WITH CHILLI SAUCE", text: "Veggies infused with garlic, pepper, and Thai herbs, wrapped in a delicate tulip-shaped crisp served with chili sauce.", price: 389, icons: ["tulip"], photo: "veg-tulip" },
      { name: "VIETNAMESE RICE PAPER ROLL", text: "Fresh, vibrant veggies wrapped in rice paper rolls served with peanut dipping sauce.", price: 379, icons: ["peanut"] },
      { name: "CHEESE BALLS", text: "Golden cheese balls tossed in chef’s special sauce.", price: 389, icons: ["bottle"] },
      { name: "ASIAN CRISPY VEGG PANCAKE", text: "Crunchy pancake packed with shredded veggies and served with a sauce", price: 389, icons: ["bottle"] },
      { name: "THAI VEGG BALLS", text: "Fresh Veggies infused and served with choice of sauce (Hot Garlic or Chili sauce)", price: 389, icons: ["bottle"] },
    ],
  },
  {
    title: "Starters Non-Veg",
    items: [
      { name: "KOREAN CRISPY HONEY CHICKEN", text: "Korean-style fried chicken tossed in a sweet and spicy glaze", price: 439 },
      { name: "KOREAN SPICY CHICKEN WINGS", text: "Deep-fried wings coated in fiery Korean chili sauce.", price: 439, photo: "korean-spicy-chicken-wings", photoSide: "left" },
      { name: "KUNGPAO CHICKEN", text: "Sweet savory sour and spicy chili chicken coated in a glossy sauce with peanuts", price: 439, icons: ["peanut"], photo: "kungpao-chicken" },
      { name: "KATSU TORI", text: "Panko-crusted Japanese fried chicken served with spicy mayo.", price: 439 },
      { name: "HOT PEPPER BASIL CHICKEN", text: "Black pepper chicken infused with fragrant Thai basil.", price: 439 },
      { name: "NAGA CHILLI CHICKEN", text: "Fried chicken tempered with the bold heat of Naga chilies", price: 439 },
      { name: "RENDANG CHICKEN", text: "Authentic Indonesian chicken in creamy coconut sauce with tamarind and roasted coconut.", price: 459, icons: ["wheat", "chef"] },
      { name: "CHICKEN TULIP WITH CHILLI SAUCE", text: "Tender chicken marinated in garlic, pepper, and Thai herbs, encased in a delicate tulip-shaped crisp, paired with chili sauce", price: 449, icons: ["chef"] },
      { name: "HUNAN CHICKEN", text: "Traditional Hunan-style chicken with black bean, chilies, ginger, and garlic.", price: 439 },
    ],
  },
  {
    title: "Sea Food",
    items: [
      { name: "SINGAPOREAN BLACK PEPPER SHRIMP", text: "Crispy fried prawns with a subtle hint of black pepper", price: 519 },
      { name: "ASIAN BUTTER GARLIC PRAWNS", text: "Seared prawns coated in rich garlic butter", price: 519, icons: ["bottle"], photo: "asian-butter-garlic-prawns" },
      { name: "SCHEZWAN PRAWN", text: "Prawns Tossed with Schezwan sauce", price: 519 },
      { name: "CHILLI BASIL PRAWNS", text: "Batter-fried prawns stir-fried with fragrant Thai basil.", price: 529 },
      { name: "NAGA CHILLI PRAWNS", text: "Fried prawns tempered with the fiery Naga chilies", price: 539 },
      { name: "SHRIMP TEMPURA", text: "Japanese-style tempura prawns drizzled with teriyaki mayo.", price: 599 },
      { name: "THAI COCONUT SHRIMP", text: "Golden fried prawns in a creamy Thai coconut and chili sauce.", price: 569 },
      { name: "CHILLI BASIL FISH", text: "Crispy fish fillet wok-tossed with aromatic holy basil.", price: 529 },
      { name: "MALAYSIAN CRISPY FISH", text: "Deep-fried fish glazed with bold Malaysian sambal sauce.", price: 539, photo: "malaysian-crispy-fish" },
      { name: "THAI FISH FRY", text: "Fried in Banna Leaf with spicy Thai flavor", price: 539, icons: ["wheat"] },
    ],
  },
  {
    title: "From Robatayaki Asian Grill",
    nav: "Asian Grill",
    note: "Choices of sauce (Spicy Honey Glazed/Teriyaki/Karai)",
    columns: VNS,
    items: [
      { name: "MALAY SATAY", text: "Malaysian Nyonya-style skewers with a rich, aromatic flavor.", prices: [null, 599, null], icons: ["wheat"] },
      { name: "PRAWN SKEWERS", text: "Tender grilled prawns served on skewers with a savory glaze.", prices: [null, null, 649], icons: ["wheat"] },
      { name: "VIETNAMESE GRILLED PRAWNS", text: "Marinated prawns infused with fresh Vietnamese herbs, grilled to perfection.", prices: [null, null, 649], icons: ["wheat"] },
    ],
  },
  {
    title: "Korean Small Plates",
    columns: VNS,
    items: [
      { name: "TTEOKBOKKI", text: "Chewy rice cakes in a vibrant sweet and spicy sauce (Cheese, Boiled egg/Chicken, prawns)", prices: [299, 319, 329], icons: ["bottle"] },
      { name: "GRILLED TTEOKBOKKI", text: "Pan-grilled chewy rice cakes in a sweet, tangy, spicy sauce, chicken, prawn", prices: [299, 329, 339], icons: ["bottle"], photo: "grilled-tteokbokki" },
      { name: "FRIED TTEOKBOKKI", text: "Golden-fried chewy rice cakes brushed with sweet, tangy, spicy sauce, chicken, prawns", prices: [299, 319, 339], icons: ["bottle"] },
    ],
  },
  {
    title: "Korean Corn Dog",
    columns: VNS,
    items: [
      { name: "CHEESE CORN DOG", text: "Skewered cheese, fried to gooey, golden perfection.", prices: [349, null, null], icons: ["bottle"], photo: "cheese-corn-dog" },
      { name: "CHICKEN CORN DOG", text: "Skewed cheese covered in minced chicken and fried to golden crisp perfection.", prices: [null, 369, null], icons: ["bottle"] },
    ],
  },
  {
    title: "Ramen",
    columns: VNS,
    items: [
      { name: "SHOYU", text: "Japanese-style soy-based noodle soup with delicate flavors.", prices: [399, 449, 519], icons: ["peanut"] },
      { name: "MISO", text: "Traditional Japanese soup with tofu and wakame in savory miso broth.", prices: [399, 449, 519], icons: ["peanut"] },
      { name: "TANTANMEN", text: "Ramen noodles in a creamy sesame and peanut broth.", prices: [399, 449, 519], icons: ["peanut"] },
      { name: "KOREAN SPICY KIMCHI", text: "Fiery Korean noodle soup with tangy, fermented kimchi.", prices: [399, 449, 519] },
      { name: "BLACK BEAN", text: "Spicy Korean noodles in a bold black bean sauce.", prices: [399, 449, 519], icons: ["peanut"], photo: "black-bean-ramen" },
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
          { name: "MIX VEG", price: 339 },
          { name: "LOTUS STEM", price: 389, icons: ["chef"], photo: "lotus-stem-bao" },
          { name: "TOFU AND BELL PEPPER", price: 409 },
          { name: "PANEER AND BELL PEPPER", price: 399, icons: ["bottle"] },
          { name: "DATSHI VEG BAO", price: 389 },
        ],
      },
      {
        title: "Non-Veg",
        columns: ["Non-Veg", "Seafood"],
        items: [
          { name: "CHICKEN BAOZI", prices: [399, null], icons: ["chef"] },
          { name: "HONEY GLAZED CHICKEN", prices: [399, null] },
          { name: "CHICKEN TERIYAKI", prices: [439, null] },
          { name: "HOT PEPPER CHICKEN", prices: [439, null] },
          { name: "KATSU", prices: [439, null] },
          { name: "PRAWN BAOZI", prices: [null, 539] },
          { name: "THAI COCONUT SHRIMP", prices: [null, 539] },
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
          { name: "CORN AND SPINACH", price: 399 },
          { name: "CREAM CHEESE WATERCHEST NUT", price: 449, icons: ["bottle", "chef"] },
          { name: "EXOTIC VEG", price: 429 },
          { name: "VEG CRYSTAL DIMSUM", price: 429 },
        ],
      },
      {
        title: "Non-Veg",
        columns: ["Non-Veg", "Seafood"],
        items: [
          { name: "CHILLI BASIL", prices: [469, null] },
          { name: "SUMAI CHICKEN", prices: [469, null] },
          { name: "SHRIMP HARGOW", prices: [null, 519] },
          { name: "THAI CILANTRO SHRIMP", prices: [null, 519], icons: ["chef"] },
          { name: "NAGA CHILLI CHICKEN (3X SPICY)", prices: [469, null] },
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
      { name: "STEAMED MOMO", text: "Tibetan and Nepali dumplings filled with minced meat or vegetables, delicately steamed.", prices: [299, 349, 379] },
      { name: "FRIED MOMO", text: "Crispy dumplings stuffed with mildly spiced meat or vegetables.", prices: [309, 339, 379] },
      { name: "SCHEZWAN FRIED MOMO", text: "Fried dumplings served on a bed of bold, spicy Schezwan sauce.", prices: [319, 339, 389] },
      { name: "SOUP MOMO", text: "Steamed dumplings served in a comforting, hot soup.", prices: [339, 349, 399] },
      { name: "JHOL MOMO", text: "Traditional Nepali dumplings served with a mildly spiced tangy broth.", prices: [339, 359, 399], icons: ["chef"], photo: "jhol-momo" },
      { name: "PAN FRIED MOMO", text: "Pan-fried dumplings with an extra layer of golden, savory flavor.", prices: [339, 359, 399] },
      { name: "TAIPO 2PCS", text: "Giant hybrid-style dumplings, served with a flavorful soup.", prices: [279, 299, 349] },
    ],
  },
  {
    title: "The True Taste of Himalayas",
    nav: "Himalayan",
    columns: VNS,
    items: [
      { name: "TINGMO 2PCS", text: "Fluffy Tibetan steamed bread, served with soup.", prices: [289, null, null] },
      { name: "LAPING", text: "Spicy cold Tibetan moong bean dish, tossed with Wai Wai noodles and aromatic spices.", prices: [289, 329, 349], photo: "laping", photoSide: "left" },
      { name: "THUKPA", text: "Authentic Himalayan noodle soup with rich flavors.", prices: [289, 329, 349] },
      { name: "DATSHI WITH TINGMO/JASMINE RICE", text: "Bhutanese specialty of cheese and hot chili peppers, served with Tingmo or jasmine rice.", prices: [449, 479, 499], icons: ["bottle"], photo: "datshi-with-tingmo" },
      { name: "KEWA DASHI WITH TINGMO/JASMINE RICE", text: "Thick Bhutanese cheese and chili gravy with potato, paired with Tingmo or jasmine rice.", prices: [459, 489, 509], icons: ["bottle", "chef"] },
      { name: "PHALEY", text: "Deep-fried stuffed dough, served with homemade chutney.", prices: [289, 369, 399] },
      { name: "CHEESE PHALEY", text: "Crispy fried dough filled with melted cheese, accompanied by homemade chutney.", prices: [299, 379, 419], icons: ["bottle"] },
      { name: "SHAPTA WITH TINGMO/JASMINE RICE", text: "Tibetan-style sautéed meat and vegetables in a savory, aromatic sauce, served with rice or Tingmo.", prices: [null, 499, null], icons: ["wheat"] },
      { name: "SEKUWA", text: "Tender marinated meat, grilled over an open flame.", prices: [null, 449, null], icons: ["wheat", "chef"] },
      { name: "CHOILA", text: "Nepali grilled meat marinated in traditional Newari spices.", prices: [null, 419, null], icons: ["wheat"] },
      { name: "KHOW SUEY", text: "Traditional Burmese noodles in a rich coconut stew, served with toppings.", prices: [519, 559, 579], icons: ["peanut"] },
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
          { name: "GARDEN ROLL", text: "A fresh medley of microgreens, avocado, and cucumber finished with toasted sesame.", prices: [289, 529], icons: ["wheat"] },
          { name: "YASAI TEMPURA", text: "Crispy vegetable tempura wrapped in rice and golden panko crunch.", prices: [289, 519], photo: "yasai-tempura" },
          { name: "AVOCADO CREAM CHEESE", text: "A velvety fusion of avocado, cream cheese, and sesame elegance.", prices: [299, 519], icons: ["bottle", "wheat"] },
          { name: "SHITTAKE NO MAKI", text: "Marinated shiitake mushrooms with a hint of creamy mayo.", prices: [309, 509], icons: ["wheat"] },
          { name: "TOFU TERIYAKI URAMAKI", text: "Vegan delight of grilled tofu glazed with sweet teriyaki sauce", prices: [279, 519] },
          { name: "CHEESE YASAI MAKI", text: "Smoky cheese and garden vegetables wrapped in harmony.", prices: [289, 519], icons: ["bottle", "wheat"] },
          { name: "AVOCADO URAMAKI", text: "Rolled with avocado and Sesame seeds", prices: [339, 589] },
        ],
      },
      {
        title: "7 SISTERS Veg Sushi platter - 24PCS",
        price: 1699,
        items: [
          { name: "YASAI TEMPURA", pieces: "4pcs" },
          { name: "VEG CALIFORNIA ROLL", pieces: "4pcs", icons: ["bottle", "wheat"] },
          { name: "GREEN DRAGON ROLL", pieces: "4pcs", icons: ["wheat"] },
          { name: "SHITAKE NIGIRI", pieces: "2pcs", icons: ["wheat"] },
          { name: "AVOCADO NIGIRI", pieces: "2pcs", icons: ["wheat"] },
          { name: "TOFU TERIMAKI", pieces: "4pcs" },
          { name: "AVOCADO URAMAKI", pieces: "4pcs", icons: ["wheat"] },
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
          { name: "CRUNCHY CRAB STICK", text: "Crispy fried crab stick roll with golden crunch and savory bite", prices: [329, 599] },
          { name: "EBI TEMPURA", text: "Delicate shrimp tempura wrapped in soft sushi rice and nori.", prices: [379, 599] },
          { name: "CALIFORNIA ROLL", text: "Fresh avocado, cucumber, and crab meat topped with salmon perfection.", prices: [369, 689], icons: ["bottle", "wheat"] },
          { name: "QUEEN OF SALMON", text: "Crab stick and avocado roll crowned with glistening salmon roe.", prices: [369, 699], icons: ["wheat"], photo: "queen-of-salmon" },
          { name: "CRUNCHY VELVET", text: "A rich blend of salmon, tuna, and creamy mayo wrapped in crisp texture.", prices: [369, 699] },
          { name: "PHILADELPHIA ROLL", text: "Smooth cream cheese and salmon with crisp cucumber freshness.", prices: [369, 629], icons: ["bottle", "wheat"] },
          { name: "VOLCANO ROLL", text: "Cucumber and cream cheese roll crowned with Japanese-mashed salmon", prices: [369, 699], icons: ["bottle"] },
          { name: "KATSU MAKI", text: "Crispy fried chicken roll drizzled with sweet teriyaki sauce.", prices: [329, 529] },
          { name: "SAKE MAKI", text: "Classic roll of premium Atlantic salmon, pure and simple.", prices: [329, 599], icons: ["wheat"] },
          { name: "KARAI MAGURO", text: "Spicy togarashi tuna roll with bold, fiery flavor.", prices: [349, 629] },
          { name: "RAINBOW ROLL", text: "A colorful fusion of salmon, tuna, and creamy avocado.", prices: [369, 659], icons: ["chef"] },
          { name: "TAMAGO URAMAKI", text: "Traditional Japanese sweet egg roll sushi—soft and delicate.", prices: [289, 549], icons: ["wheat"] },
          { name: "BARBIE LOVER", text: "A vibrant mix of mashed crab stick, avocado, and tender tuna.", prices: [349, 659], icons: ["wheat"] },
          { name: "SALMON ROLL", text: "Salmon paired with creamy avocado and crisp cucumber, rolled in seasoned sushi rice and nori", prices: [369, 659], icons: ["wheat"] },
          { name: "7 SISTERS SIGNATURE", text: "An indulgent roll of prawn tempura and cream sushi—our signature favorite.", prices: [339, 629], icons: ["bottle"] },
        ],
      },
    ],
  },
  {
    title: "Sushi Platters",
    groups: [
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
      {
        title: "Golden boat Sushi Platter - 34Pcs",
        note: "special sushi platter served with roll, sashimi and nigiri",
        price: 2999,
        icons: ["wheat"],
        photo: "golden-boat",
        items: [
          { name: "TUNA SASHIMI", pieces: "3pcs" },
          { name: "SALMON SASHIMI", pieces: "3pcs" },
          { name: "CRAB STICK SASHIMI", pieces: "3pcs" },
          { name: "TUNA NIGIRI", pieces: "3pcs" },
          { name: "SALMON NIGIRI", pieces: "3pcs" },
          { name: "CRAB STICK NIGIRI", pieces: "3pcs" },
          { name: "PHILADELPHIA ROLL", pieces: "4pcs" },
          { name: "CALIFORNIA ROLL", pieces: "8pcs" },
        ],
      },
    ],
  },
  {
    title: "Nigiri",
    note: "Artfully crafted rice bites topped with melt-in-your-mouth seafood (4PCS)",
    icons: ["wheat"],
    columns: ["Seafood"],
    items: [
      { name: "SALMON", prices: [599] },
      { name: "TUNA", prices: [559] },
      { name: "CRAB", prices: [459] },
    ],
  },
  {
    title: "Sashimi Platters",
    nav: "Sashimi",
    note: "Delicately sliced premium seafood—simple, fresh, and refined",
    price: 1299,
    items: [
      { name: "SALMON SASHIMI", pieces: "2pcs", icons: ["wheat"] },
      { name: "CRAB STICK SASHIMI", pieces: "2pcs", icons: ["wheat"] },
      { name: "TUNA SASHIMI", pieces: "2pcs", icons: ["wheat"] },
      { name: "TAMAGO SASHIMI", pieces: "2pcs" },
    ],
  },
  {
    title: "Korean Kimbap",
    nav: "Kimbap",
    note: "A Korean-style sushi roll seasoned with sesame oil for a subtly sweet and savory finish (8PCS)",
    photo: "korean-kimbap",
    columns: PCS,
    items: [
      { name: "VEG", prices: [279, 499] },
      { name: "CHICKEN", prices: [319, 579] },
      { name: "SEAFOOD", prices: [329, 599] },
    ],
  },
  {
    title: "Curries",
    columns: VNS,
    items: [
      { name: "7 SISTER SPECIAL", text: "Signature chef’s creation with a rich, flavorful sauce.", prices: [399, 439, 469] },
      { name: "BURMESE CURRY", text: "Southern-inspired Burmese curry, delicately spiced and aromatic.", prices: [409, 449, 489], icons: ["wheat", "chef"] },
      { name: "THAI CURRY (RED/GREEN) - SERVED WITH STEAMED RICE", text: "Fragrant Thai coconut curry infused with herbs, choose red or green.", prices: [469, 499, 549], icons: ["wheat"] },
      { name: "EXOTIC VEGETABLES", text: "Stir-fried vegetables tossed in your choice of Schezwan, Cantonese, or Hot Garlic sauce.", prices: [429, null, null] },
      { name: "CURRY CHOICES OF SAUCE", text: "Chili Oyster/Kung pao/Black Bean/Hot Garlic sauce perfectly balanced with your choice of protein.", prices: [419, 429, 459] },
      { name: "NANYANG CURRY", text: "Exotic Pan-Asian curry simmered with fragrant spices and creamy coconut, delivering an aromatic taste.", prices: [429, 449, 519], icons: ["wheat", "chef"] },
      { name: "AYEM CURRY", text: "Tender chicken or Fish cooked in a medley of fragrant spices, delivering a deeply aromatic and savory curry.", prices: [null, 449, 519], icons: ["wheat"] },
      { name: "CHILLI PANEER", text: "Fried Paneer served with choice of sauce (Chili Oyster/Schezwan/Hot Garlic)", prices: [399, null, null] },
    ],
  },
  {
    title: "Rice",
    columns: VNS,
    items: [
      { name: "STEAMED RICE", prices: [179, null, null], icons: ["wheat"] },
      { name: "JASMINE RICE", prices: [289, null, null], icons: ["wheat"] },
      { name: "FRIED RICE", text: "Choose from Manchow, Szechuan, or Butter Garlic(D) styles—wok-tossed to perfection.", prices: [379, 399, 439], icons: ["wheat"], photo: "butter-garlic-fried-rice" },
      { name: "BROCOLLI SESAME FRIED RICE", text: "Fragrant fried rice with tender broccoli and toasted sesame seeds.", prices: [379, 399, 439], icons: ["wheat"] },
      { name: "BASIL FRIED RICE", text: "medium spicy fried rice with basil leaf", prices: [379, 399, 439], icons: ["wheat"] },
      { name: "KOREAN BAKKEMUM BAP", text: "Korean-style spicy fried rice bursting with bold flavors.", prices: [379, 399, 439], icons: ["wheat", "chef"] },
      { name: "NASI GORENG", text: "Classic Indonesian fried rice with authentic seasonings.", prices: [379, 399, 439], icons: ["peanut"] },
      { name: "THAI STYLE RED CURRY FRIED RICE", text: "Fragrant fried rice with Thai red curry and fresh basil leaves.", prices: [379, 399, 439], icons: ["wheat"] },
      { name: "KOREAN BIBIMBAP", text: "Flavorful sticky rice topped with sweet and spicy korean sauce, sautéed vegetables and your choice of protein.", prices: [379, 399, 459], icons: ["wheat"], photo: "korean-bibimbap" },
      { name: "MANGOLIAN FRIED RICE", text: "Savory fried rice inspired by Mongolian flavors, wok-tossed with vegetables and protein.", prices: [379, 399, 439], icons: ["wheat"] },
      { name: "EGG FRIED RICE", text: "Choose from spicy options (Manchow, Szechuan) or Standard Wok-tossed to perfection.", prices: [379, null, null] },
    ],
  },
  {
    title: "Noodles",
    columns: VNS,
    items: [
      { name: "SOFT NOODLES", text: "Choose your sauce: Butter Garlic(D), Szechuan, or Hakka—wok-tossed to perfection.", prices: [319, 359, 399] },
      { name: "PAD THAI", text: "Flat noodles in a tangy jaggery-tamarind sauce, garnished with peanuts and sprouts.", prices: [399, 409, 429], icons: ["peanut"], photo: "pad-thai" },
      { name: "BAMI GORENG", text: "Indonesian-style soft noodles stir-fried with spicy sambal sauce.", prices: [389, 409, 429], icons: ["chef"] },
      { name: "THAI DRUNKEN NOODLES", text: "Flat rice noodles wok-tossed with vegetables and fragrant Thai herbs.", prices: [399, 409, 429] },
      { name: "YAKI UDON", text: "Thick Japanese udon noodles stir-fried with fresh vegetables.", prices: [399, 409, 429] },
      { name: "KOREAN HOME MADE NOODLES", text: "Wok-tossed flat rice noodles in our signature chef’s special sauce.", prices: [399, 409, 429], icons: ["chef"] },
      { name: "JAPCHAE", text: "Korean Glass noodles in a sweet and spicy sauce, finished with toasted sesame.", prices: [389, 409, 429] },
      { name: "CHAR KWAY TEOW", text: "Stir-fried rice noodles from Southeast Asia, rich with savory flavors.", prices: [389, 409, 429], icons: ["peanut"] },
      { name: "JJAJANGMYEON", text: "Korean dish of chewy noodles covered in a thick savor black bean sauce, vegetables and choice of protein.", prices: [389, 409, 429], icons: ["chef"] },
      { name: "SPICY GARLIC SOBA NOODLES WITH BOK CHOY", text: "Soba noodles wok-tossed with baby bok choy, garlic, cilantro, and a hint of red pepper.", prices: [399, 419, 439], photo: "spicy-garlic-soba" },
      { name: "CHOW MEIN", text: "Noodles tossed with fresh vegetables and aromatic spices for a satisfying indo-chinese favorite", prices: [359, 399, 419], icons: ["wheat"] },
      { name: "PAN FRIED NOODLES", text: "Stir-fried noodles served with choice of sauce (Hot Garlic or schezwan or Hunan sauce)", prices: [389, 409, 429] },
    ],
  },
  {
    title: "Desserts",
    items: [
      { name: "FRIED ICE CREAM (VANILLA & CHOCOLATE)", price: 319 },
      { name: "DARSAN WITH CHOICE OF ICE CREAM (VANILLA & CHOCOLATE)", price: 339 },
      { name: "BERRY BANANA ROLLS", price: 349 },
      { name: "ASIAN TOFFEE BANANA", price: 329 },
    ],
  },
];
