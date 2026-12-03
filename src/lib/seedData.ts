// CAFE 7 - Digital Menu Seed Data with Complete Savories & Beverages
import { MenuItem } from '@/types/cafe7';

export const BURGER_CUSTOMIZATION_GROUPS = [
  {
    "id": "grp-burger-addons",
    "name": "Add-Ons & Extras",
    "required": false,
    "options": [
      {
        "id": "opt-cheese",
        "name": "Extra Melted Cheddar Slice",
        "price": 30
      },
      {
        "id": "opt-jalapeno",
        "name": "Pickled Fiery Jalapeños",
        "price": 20
      },
      {
        "id": "opt-caramelized-onion",
        "name": "Caramelized Butter Onions",
        "price": 25
      },
      {
        "id": "opt-extra-patty",
        "name": "Extra Crispy Chicken / Veg Patty",
        "price": 80
      },
      {
        "id": "opt-mushrooms",
        "name": "Sautéed Garlic Mushrooms",
        "price": 40
      }
    ]
  },
  {
    "id": "grp-burger-combo",
    "name": "Make It A Meal Combo",
    "required": false,
    "maxSelect": 1,
    "options": [
      {
        "id": "opt-combo-fries-drink",
        "name": "Peri Peri Fries + Chilled Soft Drink",
        "price": 99
      },
      {
        "id": "opt-combo-fries-lemonade",
        "name": "Peri Peri Fries + Mint Lemonade",
        "price": 119
      },
      {
        "id": "opt-combo-fries-shake",
        "name": "Peri Peri Fries + Vanilla Velvet Shake",
        "price": 149
      }
    ]
  }
];
export const BEVERAGE_CUSTOMIZATION_GROUPS = [
  {
    "id": "grp-bev-size",
    "name": "Choose Beverage Size",
    "required": true,
    "maxSelect": 1,
    "options": [
      {
        "id": "opt-size-reg",
        "name": "Regular (350ml)",
        "price": 0
      },
      {
        "id": "opt-size-large",
        "name": "Large (500ml)",
        "price": 40
      }
    ]
  },
  {
    "id": "grp-bev-sugar",
    "name": "Sugar Preference",
    "required": false,
    "maxSelect": 1,
    "options": [
      {
        "id": "opt-sugar-norm",
        "name": "Standard Sweetness",
        "price": 0
      },
      {
        "id": "opt-sugar-less",
        "name": "Less Sugar (50%)",
        "price": 0
      },
      {
        "id": "opt-sugar-none",
        "name": "No Added Sugar",
        "price": 0
      }
    ]
  },
  {
    "id": "grp-bev-extras",
    "name": "Custom Boosters",
    "required": false,
    "options": [
      {
        "id": "opt-extra-shot",
        "name": "Extra Espresso Shot",
        "price": 40
      },
      {
        "id": "opt-whipped-cream",
        "name": "Whipped Cream Swirl",
        "price": 35
      },
      {
        "id": "opt-oat-milk",
        "name": "Substitute with Creamy Oat Milk",
        "price": 45
      },
      {
        "id": "opt-almond-milk",
        "name": "Substitute with Almond Milk",
        "price": 45
      },
      {
        "id": "opt-caramel-drizzle",
        "name": "Golden Salted Caramel Drizzle",
        "price": 25
      }
    ]
  }
];
export const WRAP_CUSTOMIZATION_GROUPS = [
  {
    "id": "grp-wrap-addons",
    "name": "Wrap Add-Ons",
    "required": false,
    "options": [
      {
        "id": "opt-wrap-cheese",
        "name": "Extra Melted Cheese",
        "price": 30
      },
      {
        "id": "opt-wrap-dip",
        "name": "Garlic Mayo Dip",
        "price": 25
      },
      {
        "id": "opt-wrap-jalapeno",
        "name": "Spicy Jalapeños",
        "price": 20
      }
    ]
  },
  {
    "id": "grp-wrap-combo",
    "name": "Upgrade to Meal Combo",
    "required": false,
    "maxSelect": 1,
    "options": [
      {
        "id": "opt-wrap-combo-1",
        "name": "French Fries + Soft Drink",
        "price": 99
      },
      {
        "id": "opt-wrap-combo-2",
        "name": "Peri Peri Fries + Mint Lemonade",
        "price": 119
      }
    ]
  }
];
export const WINGS_CUSTOMIZATION_GROUPS = [
  {
    "id": "grp-dip",
    "name": "Choice of Dip",
    "required": false,
    "maxSelect": 1,
    "options": [
      {
        "id": "opt-dip-mayo",
        "name": "House Garlic Mayo",
        "price": 0
      },
      {
        "id": "opt-dip-bbq",
        "name": "Smoky BBQ Dip",
        "price": 15
      },
      {
        "id": "opt-dip-peri",
        "name": "Spicy Peri Peri Dip",
        "price": 15
      }
    ]
  }
];

export const SEED_PRODUCTS: MenuItem[] = [
  {
    "id": "prod-savories-1",
    "name": "Classic Big Crunch Burger",
    "category": "savories",
    "subCategory": "Chicken Crunch Burgers",
    "subCategoryId": "chicken-crunch",
    "price": 259,
    "description": "Freshly handcrafted Classic Big Crunch Burger with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/hero_burger.webp",
    "badge": "Popular",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-cheese",
            "name": "Extra Melted Cheddar Slice",
            "price": 30
          },
          {
            "id": "opt-jalapeno",
            "name": "Pickled Fiery Jalapeños",
            "price": 20
          },
          {
            "id": "opt-caramelized-onion",
            "name": "Caramelized Butter Onions",
            "price": 25
          },
          {
            "id": "opt-extra-patty",
            "name": "Extra Crispy Chicken / Veg Patty",
            "price": 80
          },
          {
            "id": "opt-mushrooms",
            "name": "Sautéed Garlic Mushrooms",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-burger-combo",
        "name": "Make It A Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-combo-fries-drink",
            "name": "Peri Peri Fries + Chilled Soft Drink",
            "price": 99
          },
          {
            "id": "opt-combo-fries-lemonade",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          },
          {
            "id": "opt-combo-fries-shake",
            "name": "Peri Peri Fries + Vanilla Velvet Shake",
            "price": 149
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-2",
    "name": "Powerhouse BBQ Burger",
    "category": "savories",
    "subCategory": "Chicken Crunch Burgers",
    "subCategoryId": "chicken-crunch",
    "price": 269,
    "description": "Freshly handcrafted Powerhouse BBQ Burger with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/powerhouse-bbq-burger.webp",
    "badge": "Popular",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-cheese",
            "name": "Extra Melted Cheddar Slice",
            "price": 30
          },
          {
            "id": "opt-jalapeno",
            "name": "Pickled Fiery Jalapeños",
            "price": 20
          },
          {
            "id": "opt-caramelized-onion",
            "name": "Caramelized Butter Onions",
            "price": 25
          },
          {
            "id": "opt-extra-patty",
            "name": "Extra Crispy Chicken / Veg Patty",
            "price": 80
          },
          {
            "id": "opt-mushrooms",
            "name": "Sautéed Garlic Mushrooms",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-burger-combo",
        "name": "Make It A Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-combo-fries-drink",
            "name": "Peri Peri Fries + Chilled Soft Drink",
            "price": 99
          },
          {
            "id": "opt-combo-fries-lemonade",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          },
          {
            "id": "opt-combo-fries-shake",
            "name": "Peri Peri Fries + Vanilla Velvet Shake",
            "price": 149
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-3",
    "name": "Thriller Burger",
    "category": "savories",
    "subCategory": "Chicken Crunch Burgers",
    "subCategoryId": "chicken-crunch",
    "price": 249,
    "description": "Freshly handcrafted Thriller Burger with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/thriller-burger.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-cheese",
            "name": "Extra Melted Cheddar Slice",
            "price": 30
          },
          {
            "id": "opt-jalapeno",
            "name": "Pickled Fiery Jalapeños",
            "price": 20
          },
          {
            "id": "opt-caramelized-onion",
            "name": "Caramelized Butter Onions",
            "price": 25
          },
          {
            "id": "opt-extra-patty",
            "name": "Extra Crispy Chicken / Veg Patty",
            "price": 80
          },
          {
            "id": "opt-mushrooms",
            "name": "Sautéed Garlic Mushrooms",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-burger-combo",
        "name": "Make It A Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-combo-fries-drink",
            "name": "Peri Peri Fries + Chilled Soft Drink",
            "price": 99
          },
          {
            "id": "opt-combo-fries-lemonade",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          },
          {
            "id": "opt-combo-fries-shake",
            "name": "Peri Peri Fries + Vanilla Velvet Shake",
            "price": 149
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-4",
    "name": "Honey Queen Burger",
    "category": "savories",
    "subCategory": "Chicken Crunch Burgers",
    "subCategoryId": "chicken-crunch",
    "price": 269,
    "description": "Freshly handcrafted Honey Queen Burger with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/powerhouse-bbq-burger.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-cheese",
            "name": "Extra Melted Cheddar Slice",
            "price": 30
          },
          {
            "id": "opt-jalapeno",
            "name": "Pickled Fiery Jalapeños",
            "price": 20
          },
          {
            "id": "opt-caramelized-onion",
            "name": "Caramelized Butter Onions",
            "price": 25
          },
          {
            "id": "opt-extra-patty",
            "name": "Extra Crispy Chicken / Veg Patty",
            "price": 80
          },
          {
            "id": "opt-mushrooms",
            "name": "Sautéed Garlic Mushrooms",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-burger-combo",
        "name": "Make It A Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-combo-fries-drink",
            "name": "Peri Peri Fries + Chilled Soft Drink",
            "price": 99
          },
          {
            "id": "opt-combo-fries-lemonade",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          },
          {
            "id": "opt-combo-fries-shake",
            "name": "Peri Peri Fries + Vanilla Velvet Shake",
            "price": 149
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-5",
    "name": "K-Pop Sesame Burger",
    "category": "savories",
    "subCategory": "Chicken Crunch Burgers",
    "subCategoryId": "chicken-crunch",
    "price": 279,
    "description": "Freshly handcrafted K-Pop Sesame Burger with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/hero_burger.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-cheese",
            "name": "Extra Melted Cheddar Slice",
            "price": 30
          },
          {
            "id": "opt-jalapeno",
            "name": "Pickled Fiery Jalapeños",
            "price": 20
          },
          {
            "id": "opt-caramelized-onion",
            "name": "Caramelized Butter Onions",
            "price": 25
          },
          {
            "id": "opt-extra-patty",
            "name": "Extra Crispy Chicken / Veg Patty",
            "price": 80
          },
          {
            "id": "opt-mushrooms",
            "name": "Sautéed Garlic Mushrooms",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-burger-combo",
        "name": "Make It A Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-combo-fries-drink",
            "name": "Peri Peri Fries + Chilled Soft Drink",
            "price": 99
          },
          {
            "id": "opt-combo-fries-lemonade",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          },
          {
            "id": "opt-combo-fries-shake",
            "name": "Peri Peri Fries + Vanilla Velvet Shake",
            "price": 149
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-6",
    "name": "Wildfire Chipotle Burger",
    "category": "savories",
    "subCategory": "Chicken Crunch Burgers",
    "subCategoryId": "chicken-crunch",
    "price": 289,
    "description": "Freshly handcrafted Wildfire Chipotle Burger with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/wildfire-chipotle-burger.webp",
    "isSpicy": true,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-cheese",
            "name": "Extra Melted Cheddar Slice",
            "price": 30
          },
          {
            "id": "opt-jalapeno",
            "name": "Pickled Fiery Jalapeños",
            "price": 20
          },
          {
            "id": "opt-caramelized-onion",
            "name": "Caramelized Butter Onions",
            "price": 25
          },
          {
            "id": "opt-extra-patty",
            "name": "Extra Crispy Chicken / Veg Patty",
            "price": 80
          },
          {
            "id": "opt-mushrooms",
            "name": "Sautéed Garlic Mushrooms",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-burger-combo",
        "name": "Make It A Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-combo-fries-drink",
            "name": "Peri Peri Fries + Chilled Soft Drink",
            "price": 99
          },
          {
            "id": "opt-combo-fries-lemonade",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          },
          {
            "id": "opt-combo-fries-shake",
            "name": "Peri Peri Fries + Vanilla Velvet Shake",
            "price": 149
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-7",
    "name": "Signature Grilled Burger",
    "category": "savories",
    "subCategory": "Gourmet Grilled Burgers",
    "subCategoryId": "grilled-chicken",
    "price": 279,
    "description": "Freshly handcrafted Signature Grilled Burger with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/signature-grilled-burger.webp",
    "badge": "Popular",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-cheese",
            "name": "Extra Melted Cheddar Slice",
            "price": 30
          },
          {
            "id": "opt-jalapeno",
            "name": "Pickled Fiery Jalapeños",
            "price": 20
          },
          {
            "id": "opt-caramelized-onion",
            "name": "Caramelized Butter Onions",
            "price": 25
          },
          {
            "id": "opt-extra-patty",
            "name": "Extra Crispy Chicken / Veg Patty",
            "price": 80
          },
          {
            "id": "opt-mushrooms",
            "name": "Sautéed Garlic Mushrooms",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-burger-combo",
        "name": "Make It A Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-combo-fries-drink",
            "name": "Peri Peri Fries + Chilled Soft Drink",
            "price": 99
          },
          {
            "id": "opt-combo-fries-lemonade",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          },
          {
            "id": "opt-combo-fries-shake",
            "name": "Peri Peri Fries + Vanilla Velvet Shake",
            "price": 149
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-8",
    "name": "Spicy Grilled Burger",
    "category": "savories",
    "subCategory": "Gourmet Grilled Burgers",
    "subCategoryId": "grilled-chicken",
    "price": 289,
    "description": "Freshly handcrafted Spicy Grilled Burger with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/spicy-grilled-burger.webp",
    "isSpicy": true,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-cheese",
            "name": "Extra Melted Cheddar Slice",
            "price": 30
          },
          {
            "id": "opt-jalapeno",
            "name": "Pickled Fiery Jalapeños",
            "price": 20
          },
          {
            "id": "opt-caramelized-onion",
            "name": "Caramelized Butter Onions",
            "price": 25
          },
          {
            "id": "opt-extra-patty",
            "name": "Extra Crispy Chicken / Veg Patty",
            "price": 80
          },
          {
            "id": "opt-mushrooms",
            "name": "Sautéed Garlic Mushrooms",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-burger-combo",
        "name": "Make It A Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-combo-fries-drink",
            "name": "Peri Peri Fries + Chilled Soft Drink",
            "price": 99
          },
          {
            "id": "opt-combo-fries-lemonade",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          },
          {
            "id": "opt-combo-fries-shake",
            "name": "Peri Peri Fries + Vanilla Velvet Shake",
            "price": 149
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-9",
    "name": "Double Stack Grilled Burger",
    "category": "savories",
    "subCategory": "Gourmet Grilled Burgers",
    "subCategoryId": "grilled-chicken",
    "price": 349,
    "description": "Freshly handcrafted Double Stack Grilled Burger with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/signature-grilled-burger.webp",
    "badge": "Chef's Special",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-cheese",
            "name": "Extra Melted Cheddar Slice",
            "price": 30
          },
          {
            "id": "opt-jalapeno",
            "name": "Pickled Fiery Jalapeños",
            "price": 20
          },
          {
            "id": "opt-caramelized-onion",
            "name": "Caramelized Butter Onions",
            "price": 25
          },
          {
            "id": "opt-extra-patty",
            "name": "Extra Crispy Chicken / Veg Patty",
            "price": 80
          },
          {
            "id": "opt-mushrooms",
            "name": "Sautéed Garlic Mushrooms",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-burger-combo",
        "name": "Make It A Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-combo-fries-drink",
            "name": "Peri Peri Fries + Chilled Soft Drink",
            "price": 99
          },
          {
            "id": "opt-combo-fries-lemonade",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          },
          {
            "id": "opt-combo-fries-shake",
            "name": "Peri Peri Fries + Vanilla Velvet Shake",
            "price": 149
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-10",
    "name": "Double Stack Spicy Grilled Burger",
    "category": "savories",
    "subCategory": "Gourmet Grilled Burgers",
    "subCategoryId": "grilled-chicken",
    "price": 369,
    "description": "Freshly handcrafted Double Stack Spicy Grilled Burger with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/spicy-grilled-burger.webp",
    "badge": "Chef's Special",
    "isSpicy": true,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-cheese",
            "name": "Extra Melted Cheddar Slice",
            "price": 30
          },
          {
            "id": "opt-jalapeno",
            "name": "Pickled Fiery Jalapeños",
            "price": 20
          },
          {
            "id": "opt-caramelized-onion",
            "name": "Caramelized Butter Onions",
            "price": 25
          },
          {
            "id": "opt-extra-patty",
            "name": "Extra Crispy Chicken / Veg Patty",
            "price": 80
          },
          {
            "id": "opt-mushrooms",
            "name": "Sautéed Garlic Mushrooms",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-burger-combo",
        "name": "Make It A Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-combo-fries-drink",
            "name": "Peri Peri Fries + Chilled Soft Drink",
            "price": 99
          },
          {
            "id": "opt-combo-fries-lemonade",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          },
          {
            "id": "opt-combo-fries-shake",
            "name": "Peri Peri Fries + Vanilla Velvet Shake",
            "price": 149
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-11",
    "name": "Garden Crunch Burger",
    "category": "savories",
    "subCategory": "Veg Delight Burgers",
    "subCategoryId": "veg-burgers",
    "price": 219,
    "description": "Freshly handcrafted Garden Crunch Burger with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": true,
    "image": "/images/items/spicy-gardern-burger.webp",
    "badge": "Popular",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-cheese",
            "name": "Extra Melted Cheddar Slice",
            "price": 30
          },
          {
            "id": "opt-jalapeno",
            "name": "Pickled Fiery Jalapeños",
            "price": 20
          },
          {
            "id": "opt-caramelized-onion",
            "name": "Caramelized Butter Onions",
            "price": 25
          },
          {
            "id": "opt-extra-patty",
            "name": "Extra Crispy Chicken / Veg Patty",
            "price": 80
          },
          {
            "id": "opt-mushrooms",
            "name": "Sautéed Garlic Mushrooms",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-burger-combo",
        "name": "Make It A Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-combo-fries-drink",
            "name": "Peri Peri Fries + Chilled Soft Drink",
            "price": 99
          },
          {
            "id": "opt-combo-fries-lemonade",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          },
          {
            "id": "opt-combo-fries-shake",
            "name": "Peri Peri Fries + Vanilla Velvet Shake",
            "price": 149
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-12",
    "name": "Spicy Garden Burger",
    "category": "savories",
    "subCategory": "Veg Delight Burgers",
    "subCategoryId": "veg-burgers",
    "price": 229,
    "description": "Freshly handcrafted Spicy Garden Burger with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": true,
    "image": "/images/items/spicy-gardern-burger.webp",
    "isSpicy": true,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-cheese",
            "name": "Extra Melted Cheddar Slice",
            "price": 30
          },
          {
            "id": "opt-jalapeno",
            "name": "Pickled Fiery Jalapeños",
            "price": 20
          },
          {
            "id": "opt-caramelized-onion",
            "name": "Caramelized Butter Onions",
            "price": 25
          },
          {
            "id": "opt-extra-patty",
            "name": "Extra Crispy Chicken / Veg Patty",
            "price": 80
          },
          {
            "id": "opt-mushrooms",
            "name": "Sautéed Garlic Mushrooms",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-burger-combo",
        "name": "Make It A Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-combo-fries-drink",
            "name": "Peri Peri Fries + Chilled Soft Drink",
            "price": 99
          },
          {
            "id": "opt-combo-fries-lemonade",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          },
          {
            "id": "opt-combo-fries-shake",
            "name": "Peri Peri Fries + Vanilla Velvet Shake",
            "price": 149
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-13",
    "name": "Mushroom Cheese Melt Burger",
    "category": "savories",
    "subCategory": "Veg Delight Burgers",
    "subCategoryId": "veg-burgers",
    "price": 249,
    "description": "Freshly handcrafted Mushroom Cheese Melt Burger with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": true,
    "image": "/images/items/mushroom-burger.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-cheese",
            "name": "Extra Melted Cheddar Slice",
            "price": 30
          },
          {
            "id": "opt-jalapeno",
            "name": "Pickled Fiery Jalapeños",
            "price": 20
          },
          {
            "id": "opt-caramelized-onion",
            "name": "Caramelized Butter Onions",
            "price": 25
          },
          {
            "id": "opt-extra-patty",
            "name": "Extra Crispy Chicken / Veg Patty",
            "price": 80
          },
          {
            "id": "opt-mushrooms",
            "name": "Sautéed Garlic Mushrooms",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-burger-combo",
        "name": "Make It A Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-combo-fries-drink",
            "name": "Peri Peri Fries + Chilled Soft Drink",
            "price": 99
          },
          {
            "id": "opt-combo-fries-lemonade",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          },
          {
            "id": "opt-combo-fries-shake",
            "name": "Peri Peri Fries + Vanilla Velvet Shake",
            "price": 149
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-14",
    "name": "Paneer Royal Burger",
    "category": "savories",
    "subCategory": "Veg Delight Burgers",
    "subCategoryId": "veg-burgers",
    "price": 239,
    "description": "Freshly handcrafted Paneer Royal Burger with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": true,
    "image": "/images/items/panner-burger.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-cheese",
            "name": "Extra Melted Cheddar Slice",
            "price": 30
          },
          {
            "id": "opt-jalapeno",
            "name": "Pickled Fiery Jalapeños",
            "price": 20
          },
          {
            "id": "opt-caramelized-onion",
            "name": "Caramelized Butter Onions",
            "price": 25
          },
          {
            "id": "opt-extra-patty",
            "name": "Extra Crispy Chicken / Veg Patty",
            "price": 80
          },
          {
            "id": "opt-mushrooms",
            "name": "Sautéed Garlic Mushrooms",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-burger-combo",
        "name": "Make It A Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-combo-fries-drink",
            "name": "Peri Peri Fries + Chilled Soft Drink",
            "price": 99
          },
          {
            "id": "opt-combo-fries-lemonade",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          },
          {
            "id": "opt-combo-fries-shake",
            "name": "Peri Peri Fries + Vanilla Velvet Shake",
            "price": 149
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-15",
    "name": "Persian Roast Shawarma Wrap",
    "category": "savories",
    "subCategory": "Wraps & Shawarma",
    "subCategoryId": "wraps",
    "price": 219,
    "description": "Freshly handcrafted Persian Roast Shawarma Wrap with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/persian-shawarma-wrap.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-wrap-addons",
        "name": "Wrap Add-Ons",
        "required": false,
        "options": [
          {
            "id": "opt-wrap-cheese",
            "name": "Extra Melted Cheese",
            "price": 30
          },
          {
            "id": "opt-wrap-dip",
            "name": "Garlic Mayo Dip",
            "price": 25
          },
          {
            "id": "opt-wrap-jalapeno",
            "name": "Spicy Jalapeños",
            "price": 20
          }
        ]
      },
      {
        "id": "grp-wrap-combo",
        "name": "Upgrade to Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-wrap-combo-1",
            "name": "French Fries + Soft Drink",
            "price": 99
          },
          {
            "id": "opt-wrap-combo-2",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-16",
    "name": "Golden Honey Wrap",
    "category": "savories",
    "subCategory": "Wraps & Shawarma",
    "subCategoryId": "wraps",
    "price": 229,
    "description": "Freshly handcrafted Golden Honey Wrap with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/persian-shawarma-wrap.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-wrap-addons",
        "name": "Wrap Add-Ons",
        "required": false,
        "options": [
          {
            "id": "opt-wrap-cheese",
            "name": "Extra Melted Cheese",
            "price": 30
          },
          {
            "id": "opt-wrap-dip",
            "name": "Garlic Mayo Dip",
            "price": 25
          },
          {
            "id": "opt-wrap-jalapeno",
            "name": "Spicy Jalapeños",
            "price": 20
          }
        ]
      },
      {
        "id": "grp-wrap-combo",
        "name": "Upgrade to Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-wrap-combo-1",
            "name": "French Fries + Soft Drink",
            "price": 99
          },
          {
            "id": "opt-wrap-combo-2",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-17",
    "name": "Mushroom Melt Wrap",
    "category": "savories",
    "subCategory": "Wraps & Shawarma",
    "subCategoryId": "wraps",
    "price": 209,
    "description": "Freshly handcrafted Mushroom Melt Wrap with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": true,
    "image": "/images/items/mushroom-melt-burger.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-wrap-addons",
        "name": "Wrap Add-Ons",
        "required": false,
        "options": [
          {
            "id": "opt-wrap-cheese",
            "name": "Extra Melted Cheese",
            "price": 30
          },
          {
            "id": "opt-wrap-dip",
            "name": "Garlic Mayo Dip",
            "price": 25
          },
          {
            "id": "opt-wrap-jalapeno",
            "name": "Spicy Jalapeños",
            "price": 20
          }
        ]
      },
      {
        "id": "grp-wrap-combo",
        "name": "Upgrade to Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-wrap-combo-1",
            "name": "French Fries + Soft Drink",
            "price": 99
          },
          {
            "id": "opt-wrap-combo-2",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-18",
    "name": "Smoky Paneer BBQ Wrap",
    "category": "savories",
    "subCategory": "Wraps & Shawarma",
    "subCategoryId": "wraps",
    "price": 219,
    "description": "Freshly handcrafted Smoky Paneer BBQ Wrap with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": true,
    "image": "/images/items/smokey-panner-wrap.webp",
    "badge": "Popular",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-wrap-addons",
        "name": "Wrap Add-Ons",
        "required": false,
        "options": [
          {
            "id": "opt-wrap-cheese",
            "name": "Extra Melted Cheese",
            "price": 30
          },
          {
            "id": "opt-wrap-dip",
            "name": "Garlic Mayo Dip",
            "price": 25
          },
          {
            "id": "opt-wrap-jalapeno",
            "name": "Spicy Jalapeños",
            "price": 20
          }
        ]
      },
      {
        "id": "grp-wrap-combo",
        "name": "Upgrade to Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-wrap-combo-1",
            "name": "French Fries + Soft Drink",
            "price": 99
          },
          {
            "id": "opt-wrap-combo-2",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-19",
    "name": "Wildfire Grill Wrap",
    "category": "savories",
    "subCategory": "Wraps & Shawarma",
    "subCategoryId": "wraps",
    "price": 239,
    "description": "Freshly handcrafted Wildfire Grill Wrap with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/wildfire-chipotle-wrap.webp",
    "isSpicy": true,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-wrap-addons",
        "name": "Wrap Add-Ons",
        "required": false,
        "options": [
          {
            "id": "opt-wrap-cheese",
            "name": "Extra Melted Cheese",
            "price": 30
          },
          {
            "id": "opt-wrap-dip",
            "name": "Garlic Mayo Dip",
            "price": 25
          },
          {
            "id": "opt-wrap-jalapeno",
            "name": "Spicy Jalapeños",
            "price": 20
          }
        ]
      },
      {
        "id": "grp-wrap-combo",
        "name": "Upgrade to Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-wrap-combo-1",
            "name": "French Fries + Soft Drink",
            "price": 99
          },
          {
            "id": "opt-wrap-combo-2",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-20",
    "name": "Jalapeño Cheese Poppers",
    "category": "savories",
    "subCategory": "Appetizers & Starters",
    "subCategoryId": "appetizers",
    "price": 179,
    "description": "Freshly handcrafted Jalapeño Cheese Poppers with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/chicken-nuggets.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-21",
    "name": "Golden Chicken Nuggets",
    "category": "savories",
    "subCategory": "Appetizers & Starters",
    "subCategoryId": "appetizers",
    "price": 199,
    "description": "Freshly handcrafted Golden Chicken Nuggets with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/chicken-cheese-balls.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-22",
    "name": "Chicken Cheese Balls",
    "category": "savories",
    "subCategory": "Appetizers & Starters",
    "subCategoryId": "appetizers",
    "price": 219,
    "description": "Freshly handcrafted Chicken Cheese Balls with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/fire-crackers-chicken-bites.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-23",
    "name": "Firecracker Chicken Bites",
    "category": "savories",
    "subCategory": "Appetizers & Starters",
    "subCategoryId": "appetizers",
    "price": 229,
    "description": "Freshly handcrafted Firecracker Chicken Bites with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/honey-glaze-popcorn.webp",
    "isSpicy": true,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-24",
    "name": "Honey Blaze Popcorn",
    "category": "savories",
    "subCategory": "Appetizers & Starters",
    "subCategoryId": "appetizers",
    "price": 209,
    "description": "Freshly handcrafted Honey Blaze Popcorn with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/paneer-fire-bites.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-25",
    "name": "Paneer Fire Bites",
    "category": "savories",
    "subCategory": "Appetizers & Starters",
    "subCategoryId": "appetizers",
    "price": 189,
    "description": "Freshly handcrafted Paneer Fire Bites with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": true,
    "image": "/images/items/paneer-fire-bites.webp",
    "isSpicy": true,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-26",
    "name": "Fire Kiss BBQ Wings",
    "category": "savories",
    "subCategory": "Crispy Wings",
    "subCategoryId": "chicken-wings",
    "price": 249,
    "description": "Freshly handcrafted Fire Kiss BBQ Wings with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/red-blast-hot-wings1.webp",
    "badge": "Popular",
    "isSpicy": true,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-27",
    "name": "Volcano Wings (Peri Peri)",
    "category": "savories",
    "subCategory": "Crispy Wings",
    "subCategoryId": "chicken-wings",
    "price": 249,
    "description": "Freshly handcrafted Volcano Wings (Peri Peri) with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/volcano-peri-peri-wings.webp",
    "badge": "Chef's Special",
    "isSpicy": true,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-28",
    "name": "Korean Wings (Korean Sauce)",
    "category": "savories",
    "subCategory": "Crispy Wings",
    "subCategoryId": "chicken-wings",
    "price": 259,
    "description": "Freshly handcrafted Korean Wings (Korean Sauce) with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/volcano-peri-peri-wings.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-29",
    "name": "Red Blast Wings (Hot Wing Sauce)",
    "category": "savories",
    "subCategory": "Crispy Wings",
    "subCategoryId": "chicken-wings",
    "price": 259,
    "description": "Freshly handcrafted Red Blast Wings (Hot Wing Sauce) with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/red-blast-hot-wings1.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-30",
    "name": "2 Pieces + Fries",
    "category": "savories",
    "subCategory": "Chicken Tenders",
    "subCategoryId": "chicken-tenders",
    "price": 199,
    "description": "Freshly handcrafted 2 Pieces + Fries with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/chicken-tender-3-pcs.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-31",
    "name": "3 Pieces Tender",
    "category": "savories",
    "subCategory": "Chicken Tenders",
    "subCategoryId": "chicken-tenders",
    "price": 199,
    "description": "Freshly handcrafted 3 Pieces Tender with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/chicken-tender-4-pcs.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-32",
    "name": "4 Pieces Tender",
    "category": "savories",
    "subCategory": "Chicken Tenders",
    "subCategoryId": "chicken-tenders",
    "price": 199,
    "description": "Freshly handcrafted 4 Pieces Tender with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/texas-bbq-tender.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-33",
    "name": "Texas BBQ Tenders (4 Pieces)",
    "category": "savories",
    "subCategory": "Chicken Tenders",
    "subCategoryId": "chicken-tenders",
    "price": 199,
    "description": "Freshly handcrafted Texas BBQ Tenders (4 Pieces) with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/seoul-spice-tender.webp",
    "badge": "Popular",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-34",
    "name": "Seoul Spice Tenders (4 Pieces)",
    "category": "savories",
    "subCategory": "Chicken Tenders",
    "subCategoryId": "chicken-tenders",
    "price": 199,
    "description": "Freshly handcrafted Seoul Spice Tenders (4 Pieces) with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/cajun-spice-tender.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-35",
    "name": "Cajun Spice Tenders (4 Pieces)",
    "category": "savories",
    "subCategory": "Chicken Tenders",
    "subCategoryId": "chicken-tenders",
    "price": 199,
    "description": "Freshly handcrafted Cajun Spice Tenders (4 Pieces) with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/cafe-7-signature-spicy-tender.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-36",
    "name": "Café 7 Spicy Tenders (4 Pieces)",
    "category": "savories",
    "subCategory": "Chicken Tenders",
    "subCategoryId": "chicken-tenders",
    "price": 199,
    "description": "Freshly handcrafted Café 7 Spicy Tenders (4 Pieces) with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/seoul-spice-tender.webp",
    "isSpicy": true,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-37",
    "name": "Classic Fries",
    "category": "savories",
    "subCategory": "Fries & Loaded Fries",
    "subCategoryId": "fries",
    "price": 199,
    "description": "Freshly handcrafted Classic Fries with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": true,
    "image": "/images/items/nashville-fries.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-38",
    "name": "Nashville Hot Fries",
    "category": "savories",
    "subCategory": "Fries & Loaded Fries",
    "subCategoryId": "fries",
    "price": 199,
    "description": "Freshly handcrafted Nashville Hot Fries with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": true,
    "image": "/images/items/periperi-fries.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-39",
    "name": "Peri Peri Fries",
    "category": "savories",
    "subCategory": "Fries & Loaded Fries",
    "subCategoryId": "fries",
    "price": 149,
    "description": "Freshly handcrafted Peri Peri Fries with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": true,
    "image": "/images/items/periperi-fries.webp",
    "isSpicy": true,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-40",
    "name": "Cheesy Melt Fries",
    "category": "savories",
    "subCategory": "Fries & Loaded Fries",
    "subCategoryId": "fries",
    "price": 199,
    "description": "Freshly handcrafted Cheesy Melt Fries with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": true,
    "image": "/images/items/periperi-fries.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-41",
    "name": "Commando Loaded Fries (Veg)",
    "category": "savories",
    "subCategory": "Fries & Loaded Fries",
    "subCategoryId": "fries",
    "price": 199,
    "description": "Freshly handcrafted Commando Loaded Fries (Veg) with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": true,
    "image": "/images/items/battlefield-loaded-fries.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-42",
    "name": "Battlefield Loaded Fries (Chicken)",
    "category": "savories",
    "subCategory": "Fries & Loaded Fries",
    "subCategoryId": "fries",
    "price": 199,
    "description": "Freshly handcrafted Battlefield Loaded Fries (Chicken) with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/volcano-spicy-loaded-fries.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-43",
    "name": "Volcano Loaded Fries (Spicy Chicken)",
    "category": "savories",
    "subCategory": "Fries & Loaded Fries",
    "subCategoryId": "fries",
    "price": 199,
    "description": "Freshly handcrafted Volcano Loaded Fries (Spicy Chicken) with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/volcano-spicy-loaded-fries.webp",
    "badge": "Chef's Special",
    "isSpicy": true,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-dip",
        "name": "Choice of Dip",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-dip-mayo",
            "name": "House Garlic Mayo",
            "price": 0
          },
          {
            "id": "opt-dip-bbq",
            "name": "Smoky BBQ Dip",
            "price": 15
          },
          {
            "id": "opt-dip-peri",
            "name": "Spicy Peri Peri Dip",
            "price": 15
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-44",
    "name": "Americano",
    "category": "beverages",
    "subCategory": "Hot & Cold Coffee",
    "subCategoryId": "hot-coffee",
    "price": 199,
    "description": "Artisan crafted Americano prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/spanish-latte.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-45",
    "name": "Latte / Cappuccino",
    "category": "beverages",
    "subCategory": "Hot & Cold Coffee",
    "subCategoryId": "hot-coffee",
    "price": 199,
    "description": "Artisan crafted Latte / Cappuccino prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/cappuccino.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-46",
    "name": "Classic Cappuccino",
    "category": "beverages",
    "subCategory": "Hot & Cold Coffee",
    "subCategoryId": "hot-coffee",
    "price": 199,
    "description": "Artisan crafted Classic Cappuccino prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/vanilla-velvet-latte.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-47",
    "name": "Vanilla Velvet Latte",
    "category": "beverages",
    "subCategory": "Hot & Cold Coffee",
    "subCategoryId": "hot-coffee",
    "price": 189,
    "description": "Artisan crafted Vanilla Velvet Latte prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/vanilla-velvet-latte.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-48",
    "name": "Mocha Indulgence Latte",
    "category": "beverages",
    "subCategory": "Hot & Cold Coffee",
    "subCategoryId": "hot-coffee",
    "price": 209,
    "description": "Artisan crafted Mocha Indulgence Latte prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/mocha-indulgence-latte.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-49",
    "name": "Irish Cream Latte",
    "category": "beverages",
    "subCategory": "Hot & Cold Coffee",
    "subCategoryId": "hot-coffee",
    "price": 199,
    "description": "Artisan crafted Irish Cream Latte prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/spanish-latte.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-50",
    "name": "Spanish Velvet Latte",
    "category": "beverages",
    "subCategory": "Hot & Cold Coffee",
    "subCategoryId": "hot-coffee",
    "price": 199,
    "description": "Artisan crafted Spanish Velvet Latte prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/spanish-velvet-ice-latte.webp",
    "badge": "Popular",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-51",
    "name": "Spanish Velvet Iced Latte",
    "category": "beverages",
    "subCategory": "Hot & Cold Coffee",
    "subCategoryId": "hot-coffee",
    "price": 199,
    "description": "Artisan crafted Spanish Velvet Iced Latte prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/hazelnut-latte.webp",
    "badge": "Popular",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-52",
    "name": "Hazelnut Harmony Latte",
    "category": "beverages",
    "subCategory": "Hot & Cold Coffee",
    "subCategoryId": "hot-coffee",
    "price": 199,
    "description": "Artisan crafted Hazelnut Harmony Latte prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/coconut-latte.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-53",
    "name": "Coconut Bliss Latte",
    "category": "beverages",
    "subCategory": "Hot & Cold Coffee",
    "subCategoryId": "hot-coffee",
    "price": 199,
    "description": "Artisan crafted Coconut Bliss Latte prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/caramel-latte.webp",
    "badge": "Popular",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-54",
    "name": "Caramel Latte",
    "category": "beverages",
    "subCategory": "Hot & Cold Coffee",
    "subCategoryId": "hot-coffee",
    "price": 199,
    "description": "Artisan crafted Caramel Latte prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/cappuccino.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-55",
    "name": "Classic Lemon Iced Tea",
    "category": "beverages",
    "subCategory": "Artisan Iced Tea",
    "subCategoryId": "iced-tea",
    "price": 139,
    "description": "Artisan crafted Classic Lemon Iced Tea prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/classic-lemon-iced-tea.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-56",
    "name": "Peach Breeze Iced Tea",
    "category": "beverages",
    "subCategory": "Artisan Iced Tea",
    "subCategoryId": "iced-tea",
    "price": 149,
    "description": "Artisan crafted Peach Breeze Iced Tea prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/peach-breeze-iced-tea.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-57",
    "name": "Watermelon Chill Iced Tea",
    "category": "beverages",
    "subCategory": "Artisan Iced Tea",
    "subCategoryId": "iced-tea",
    "price": 159,
    "description": "Artisan crafted Watermelon Chill Iced Tea prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/watermelon-chill-iced-tea.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-58",
    "name": "Strawberry Bloom Iced Tea",
    "category": "beverages",
    "subCategory": "Artisan Iced Tea",
    "subCategoryId": "iced-tea",
    "price": 159,
    "description": "Artisan crafted Strawberry Bloom Iced Tea prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/strawberry-bloom-iced-tea.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-59",
    "name": "Mango Tango Iced Tea",
    "category": "beverages",
    "subCategory": "Artisan Iced Tea",
    "subCategoryId": "iced-tea",
    "price": 199,
    "description": "Artisan crafted Mango Tango Iced Tea prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/peach-breeze-iced-tea.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-60",
    "name": "Vanilla Velvet Milkshake",
    "category": "beverages",
    "subCategory": "Signature Milkshakes",
    "subCategoryId": "milkshakes",
    "price": 199,
    "description": "Artisan crafted Vanilla Velvet Milkshake prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/salted-caramel-shake.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-61",
    "name": "Salted Caramel Shake",
    "category": "beverages",
    "subCategory": "Signature Milkshakes",
    "subCategoryId": "milkshakes",
    "price": 199,
    "description": "Artisan crafted Salted Caramel Shake prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/strawberry-bliss-shake.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-62",
    "name": "Strawberry Bliss Shake",
    "category": "beverages",
    "subCategory": "Signature Milkshakes",
    "subCategoryId": "milkshakes",
    "price": 199,
    "description": "Artisan crafted Strawberry Bliss Shake prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/strawberry-bliss-shake.webp",
    "badge": "Popular",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-63",
    "name": "Midnight Chocolate Shake",
    "category": "beverages",
    "subCategory": "Signature Milkshakes",
    "subCategoryId": "milkshakes",
    "price": 199,
    "description": "Artisan crafted Midnight Chocolate Shake prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/mango-paradise-shake.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-64",
    "name": "Mango Paradise Shake",
    "category": "beverages",
    "subCategory": "Signature Milkshakes",
    "subCategoryId": "milkshakes",
    "price": 199,
    "description": "Artisan crafted Mango Paradise Shake prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/blueberry-milkshake.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-65",
    "name": "Blueberry Milkshake",
    "category": "beverages",
    "subCategory": "Signature Milkshakes",
    "subCategoryId": "milkshakes",
    "price": 199,
    "description": "Artisan crafted Blueberry Milkshake prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/mocha-frost.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-66",
    "name": "Mocha Frost",
    "category": "beverages",
    "subCategory": "Signature Milkshakes",
    "subCategoryId": "milkshakes",
    "price": 199,
    "description": "Artisan crafted Mocha Frost prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/vanilla-velvet-milkshake.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-67",
    "name": "Classic Citrus Lemonade",
    "category": "beverages",
    "subCategory": "Fresh Juices & Coolers",
    "subCategoryId": "fresh-juices",
    "price": 129,
    "description": "Artisan crafted Classic Citrus Lemonade prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/classic-citrus-lemonade.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-68",
    "name": "Lemon with Mint Zest",
    "category": "beverages",
    "subCategory": "Fresh Juices & Coolers",
    "subCategoryId": "fresh-juices",
    "price": 199,
    "description": "Artisan crafted Lemon with Mint Zest prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/mango-splash-lemonade.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-69",
    "name": "Mango Splash Lemonade",
    "category": "beverages",
    "subCategory": "Fresh Juices & Coolers",
    "subCategoryId": "fresh-juices",
    "price": 199,
    "description": "Artisan crafted Mango Splash Lemonade prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/blueberry-burst-lemonade.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-70",
    "name": "Blueberry Burst Lemonade",
    "category": "beverages",
    "subCategory": "Fresh Juices & Coolers",
    "subCategoryId": "fresh-juices",
    "price": 199,
    "description": "Artisan crafted Blueberry Burst Lemonade prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/strawberry-pop-lemonade.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-71",
    "name": "Strawberry Pop Lemonade",
    "category": "beverages",
    "subCategory": "Fresh Juices & Coolers",
    "subCategoryId": "fresh-juices",
    "price": 149,
    "description": "Artisan crafted Strawberry Pop Lemonade prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/strawberry-pop-lemonade.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-72",
    "name": "Watermelon Wave Lemonade",
    "category": "beverages",
    "subCategory": "Fresh Juices & Coolers",
    "subCategoryId": "fresh-juices",
    "price": 149,
    "description": "Artisan crafted Watermelon Wave Lemonade prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/watermelon-wave-lemonade.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-73",
    "name": "Blue Angel",
    "category": "beverages",
    "subCategory": "Fresh Juices & Coolers",
    "subCategoryId": "fresh-juices",
    "price": 199,
    "description": "Artisan crafted Blue Angel prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/cherry-fizz.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-74",
    "name": "Cherry Fizz",
    "category": "beverages",
    "subCategory": "Fresh Juices & Coolers",
    "subCategoryId": "fresh-juices",
    "price": 199,
    "description": "Artisan crafted Cherry Fizz prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/midnight-cola.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-75",
    "name": "Midnight Cola",
    "category": "beverages",
    "subCategory": "Fresh Juices & Coolers",
    "subCategoryId": "fresh-juices",
    "price": 199,
    "description": "Artisan crafted Midnight Cola prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/pink-diamond.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-76",
    "name": "Pink Diamond",
    "category": "beverages",
    "subCategory": "Fresh Juices & Coolers",
    "subCategoryId": "fresh-juices",
    "price": 199,
    "description": "Artisan crafted Pink Diamond prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/pink-diamond.webp",
    "badge": "Chef's Special",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-77",
    "name": "Classic Mint Mojito",
    "category": "beverages",
    "subCategory": "Sparkling Mojitos",
    "subCategoryId": "mojitos",
    "price": 149,
    "description": "Artisan crafted Classic Mint Mojito prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/classic-mint-mojito.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-78",
    "name": "Blue Lagoon Mojito",
    "category": "beverages",
    "subCategory": "Sparkling Mojitos",
    "subCategoryId": "mojitos",
    "price": 199,
    "description": "Artisan crafted Blue Lagoon Mojito prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/strawberry-splash-mojito.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-79",
    "name": "Strawberry Splash Mojito",
    "category": "beverages",
    "subCategory": "Sparkling Mojitos",
    "subCategoryId": "mojitos",
    "price": 169,
    "description": "Artisan crafted Strawberry Splash Mojito prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/strawberry-splash-mojito.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-80",
    "name": "Mango Sunset Mojito",
    "category": "beverages",
    "subCategory": "Sparkling Mojitos",
    "subCategoryId": "mojitos",
    "price": 199,
    "description": "Artisan crafted Mango Sunset Mojito prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/watermelon-breeze-mojito.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-81",
    "name": "Watermelon Breeze Mojito",
    "category": "beverages",
    "subCategory": "Sparkling Mojitos",
    "subCategoryId": "mojitos",
    "price": 169,
    "description": "Artisan crafted Watermelon Breeze Mojito prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/watermelon-breeze-mojito.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-82",
    "name": "Blueberry Mojito",
    "category": "beverages",
    "subCategory": "Sparkling Mojitos",
    "subCategoryId": "mojitos",
    "price": 199,
    "description": "Artisan crafted Blueberry Mojito prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/classic-mint-mojito.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-bev-size",
        "name": "Choose Beverage Size",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-size-reg",
            "name": "Regular (350ml)",
            "price": 0
          },
          {
            "id": "opt-size-large",
            "name": "Large (500ml)",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-bev-sugar",
        "name": "Sugar Preference",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-sugar-norm",
            "name": "Standard Sweetness",
            "price": 0
          },
          {
            "id": "opt-sugar-less",
            "name": "Less Sugar (50%)",
            "price": 0
          },
          {
            "id": "opt-sugar-none",
            "name": "No Added Sugar",
            "price": 0
          }
        ]
      },
      {
        "id": "grp-bev-extras",
        "name": "Custom Boosters",
        "required": false,
        "options": [
          {
            "id": "opt-extra-shot",
            "name": "Extra Espresso Shot",
            "price": 40
          },
          {
            "id": "opt-whipped-cream",
            "name": "Whipped Cream Swirl",
            "price": 35
          },
          {
            "id": "opt-oat-milk",
            "name": "Substitute with Creamy Oat Milk",
            "price": 45
          },
          {
            "id": "opt-almond-milk",
            "name": "Substitute with Almond Milk",
            "price": 45
          },
          {
            "id": "opt-caramel-drizzle",
            "name": "Golden Salted Caramel Drizzle",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-83",
    "name": "Aquafina",
    "category": "beverages",
    "subCategory": "Chilled Soft Drinks",
    "subCategoryId": "soft-drinks",
    "price": 199,
    "description": "Artisan crafted Aquafina prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/mineral-water-large.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": []
  },
  {
    "id": "prod-beverages-84",
    "name": "Tata Lyfe",
    "category": "beverages",
    "subCategory": "Chilled Soft Drinks",
    "subCategoryId": "soft-drinks",
    "price": 199,
    "description": "Artisan crafted Tata Lyfe prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/chilled-beverages.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": []
  },
  {
    "id": "prod-beverages-85",
    "name": "Soft Drinks",
    "category": "beverages",
    "subCategory": "Chilled Soft Drinks",
    "subCategoryId": "soft-drinks",
    "price": 199,
    "description": "Artisan crafted Soft Drinks prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/energy-drink.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": []
  },
  {
    "id": "prod-beverages-86",
    "name": "Energy Drink",
    "category": "beverages",
    "subCategory": "Chilled Soft Drinks",
    "subCategoryId": "soft-drinks",
    "price": 199,
    "description": "Artisan crafted Energy Drink prepared fresh with quality ingredients and refreshing taste.",
    "isVeg": true,
    "image": "/images/items/chilled-beverages.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": []
  },
  {
    "id": "prod-savories-87",
    "name": "Fries + Any Soft Drink",
    "category": "savories",
    "subCategory": "Chef Combos & Meals",
    "subCategoryId": "combos",
    "price": 199,
    "description": "Freshly handcrafted Fries + Any Soft Drink with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/combo-fries-refreshers.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-cheese",
            "name": "Extra Melted Cheddar Slice",
            "price": 30
          },
          {
            "id": "opt-jalapeno",
            "name": "Pickled Fiery Jalapeños",
            "price": 20
          },
          {
            "id": "opt-caramelized-onion",
            "name": "Caramelized Butter Onions",
            "price": 25
          },
          {
            "id": "opt-extra-patty",
            "name": "Extra Crispy Chicken / Veg Patty",
            "price": 80
          },
          {
            "id": "opt-mushrooms",
            "name": "Sautéed Garlic Mushrooms",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-burger-combo",
        "name": "Make It A Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-combo-fries-drink",
            "name": "Peri Peri Fries + Chilled Soft Drink",
            "price": 99
          },
          {
            "id": "opt-combo-fries-lemonade",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          },
          {
            "id": "opt-combo-fries-shake",
            "name": "Peri Peri Fries + Vanilla Velvet Shake",
            "price": 149
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-88",
    "name": "Fries + Any Refreshers",
    "category": "savories",
    "subCategory": "Chef Combos & Meals",
    "subCategoryId": "combos",
    "price": 199,
    "description": "Freshly handcrafted Fries + Any Refreshers with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": false,
    "image": "/images/items/combo-fries-lemonade.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-cheese",
            "name": "Extra Melted Cheddar Slice",
            "price": 30
          },
          {
            "id": "opt-jalapeno",
            "name": "Pickled Fiery Jalapeños",
            "price": 20
          },
          {
            "id": "opt-caramelized-onion",
            "name": "Caramelized Butter Onions",
            "price": 25
          },
          {
            "id": "opt-extra-patty",
            "name": "Extra Crispy Chicken / Veg Patty",
            "price": 80
          },
          {
            "id": "opt-mushrooms",
            "name": "Sautéed Garlic Mushrooms",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-burger-combo",
        "name": "Make It A Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-combo-fries-drink",
            "name": "Peri Peri Fries + Chilled Soft Drink",
            "price": 99
          },
          {
            "id": "opt-combo-fries-lemonade",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          },
          {
            "id": "opt-combo-fries-shake",
            "name": "Peri Peri Fries + Vanilla Velvet Shake",
            "price": 149
          }
        ]
      }
    ]
  },
  {
    "id": "prod-savories-89",
    "name": "Fries + Lemonade",
    "category": "savories",
    "subCategory": "Chef Combos & Meals",
    "subCategoryId": "combos",
    "price": 199,
    "description": "Freshly handcrafted Fries + Lemonade with signature spices, premium ingredients and Cafe 7 house sauces.",
    "isVeg": true,
    "image": "/images/items/spanish-latte.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-cheese",
            "name": "Extra Melted Cheddar Slice",
            "price": 30
          },
          {
            "id": "opt-jalapeno",
            "name": "Pickled Fiery Jalapeños",
            "price": 20
          },
          {
            "id": "opt-caramelized-onion",
            "name": "Caramelized Butter Onions",
            "price": 25
          },
          {
            "id": "opt-extra-patty",
            "name": "Extra Crispy Chicken / Veg Patty",
            "price": 80
          },
          {
            "id": "opt-mushrooms",
            "name": "Sautéed Garlic Mushrooms",
            "price": 40
          }
        ]
      },
      {
        "id": "grp-burger-combo",
        "name": "Make It A Meal Combo",
        "required": false,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-combo-fries-drink",
            "name": "Peri Peri Fries + Chilled Soft Drink",
            "price": 99
          },
          {
            "id": "opt-combo-fries-lemonade",
            "name": "Peri Peri Fries + Mint Lemonade",
            "price": 119
          },
          {
            "id": "opt-combo-fries-shake",
            "name": "Peri Peri Fries + Vanilla Velvet Shake",
            "price": 149
          }
        ]
      }
    ]
  }
];
