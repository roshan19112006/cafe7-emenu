// CAFE 7 - Digital Menu Seed Data with Complete Savories & Beverages
import { MenuItem } from '@/types/cafe7';

export const BURGER_CUSTOMIZATION_GROUPS = [
  {
    "id": "grp-burger-addons",
    "name": "Add-Ons & Extras",
    "required": false,
    "options": [
      {
        "id": "opt-extra-cheese",
        "name": "Extra Cheese",
        "price": 30
      },
      {
        "id": "opt-extra-sauce",
        "name": "Extra Sauce",
        "price": 30
      },
      {
        "id": "opt-extra-toppings",
        "name": "Extra Toppings",
        "price": 30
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
    "name": "Add-On Syrup",
    "required": false,
    "options": [
      {
        "id": "opt-syrup-vanilla",
        "name": "Extra Vanilla Syrup",
        "price": 25
      },
      {
        "id": "opt-syrup-caramel",
        "name": "Extra Caramel Syrup",
        "price": 25
      },
      {
        "id": "opt-syrup-hazelnut",
        "name": "Extra Hazelnut Syrup",
        "price": 25
      },
      {
        "id": "opt-syrup-fruit",
        "name": "Extra Mint / Fruit Syrup",
        "price": 25
      }
    ]
  }
];
export const WRAP_CUSTOMIZATION_GROUPS = [
  {
    "id": "grp-wrap-addons",
    "name": "Add-Ons & Extras",
    "required": false,
    "options": [
      {
        "id": "opt-extra-cheese",
        "name": "Extra Cheese",
        "price": 30
      },
      {
        "id": "opt-extra-sauce",
        "name": "Extra Sauce",
        "price": 30
      },
      {
        "id": "opt-extra-toppings",
        "name": "Extra Toppings",
        "price": 30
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
      { "id": "opt-dip-mayo", "name": "House Garlic Mayo", "price": 0 },
      { "id": "opt-dip-bbq", "name": "Smoky BBQ Dip", "price": 15 },
      { "id": "opt-dip-peri", "name": "Spicy Peri Peri Dip", "price": 15 }
    ]
  }
];

export const COFFEE_CUSTOMIZATION_GROUPS = [
  {
    "id": "grp-coffee-addons",
    "name": "Add-Ons & Extras",
    "required": false,
    "options": [
      {
        "id": "opt-extra-espresso-shot",
        "name": "Extra Espresso Shot",
        "price": 80
      }
    ]
  }
];

export const MILKSHAKE_CUSTOMIZATION_GROUPS = [
  {
    "id": "grp-milkshake-addons",
    "name": "Add-Ons & Extras",
    "required": false,
    "options": [
      {
        "id": "opt-extra-syrup",
        "name": "Extra Syrup",
        "price": 30
      }
    ]
  }
];

export const SOFT_DRINK_CUSTOMIZATION_GROUPS = [
  {
    "id": "grp-soft-drink-choice",
    "name": "Choose Soft Drink",
    "required": true,
    "maxSelect": 1,
    "options": [
      { "id": "opt-pepsi", "name": "Pepsi", "price": 0 },
      { "id": "opt-black-pepsi", "name": "Black Pepsi", "price": 0 },
      { "id": "opt-7up", "name": "7UP", "price": 0 }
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
    "description": "Golden fried crispy chicken breast patty, fresh iceberg lettuce, house mayo on toasted brioche.",
    "isVeg": false,
    "image": "/images/items/classic-big-crunch-burger.webp",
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
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    "description": "Crunchy fried chicken smothered with smoky BBQ glaze, caramelized onions and melted cheese.",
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
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    "price": 279,
    "description": "Spicy crunch chicken patty dressed in fiery relish, jalapeños, and spiced signature sauce.",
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
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    ],
    "badge": "Chef's Special"
  },
  {
    "id": "prod-savories-4",
    "name": "Honey Queen Burger",
    "category": "savories",
    "subCategory": "Chicken Crunch Burgers",
    "subCategoryId": "chicken-crunch",
    "price": 289,
    "description": "Crispy chicken glazed in sweet hot honey mustard, crispy slaw and creamy cheese.",
    "isVeg": false,
    "image": "/images/items/honey-queen-burger.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    "price": 299,
    "description": "Korean glazed crunchy chicken patty topped with toasted sesame seeds and tangy kimchi slaw.",
    "isVeg": false,
    "image": "/images/items/k-pop-sesame-burger.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    ],
    "badge": "Trending"
  },
  {
    "id": "prod-savories-6",
    "name": "Wildfire Chipotle Burger",
    "category": "savories",
    "subCategory": "Chicken Crunch Burgers",
    "subCategoryId": "chicken-crunch",
    "price": 299,
    "description": "Smoky chipotle infused crispy chicken, pepper jack melt, and crispy golden onion rings.",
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
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    "subCategory": "Grilled Chicken Burgers",
    "subCategoryId": "grilled-chicken",
    "price": 249,
    "description": "Herb marinated flame-grilled chicken breast, garlic aioli, tomato and fresh crisp greens.",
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
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    "subCategory": "Grilled Chicken Burgers",
    "subCategoryId": "grilled-chicken",
    "price": 249,
    "description": "Fiery flame-grilled chicken patty topped with spicy dip and charred peppers.",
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
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    "subCategory": "Grilled Chicken Burgers",
    "subCategoryId": "grilled-chicken",
    "price": 299,
    "description": "Twin grilled chicken patties, double cheddar slice, and Café 7 signature smokey sauce.",
    "isVeg": false,
    "image": "/images/items/double-stack-grilled-burger.webp",
    "badge": "Heavy Hitter",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-burger-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    "subCategory": "Grilled Chicken Burgers",
    "subCategoryId": "grilled-chicken",
    "price": 299,
    "description": "Double flame-grilled spicy patties loaded with spicy jalapeño sauce and Monterey cheese.",
    "isVeg": false,
    "image": "/images/items/double-stack-spicy-grilled-burger.webp",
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
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    "subCategory": "Veg Burgers",
    "subCategoryId": "veg-burgers",
    "price": 209,
    "description": "Crisp seasoned garden vegetable patty, crisp lettuce, sliced tomatoes and tangy herb mayo.",
    "isVeg": true,
    "image": "/images/items/gardern-crunch-burger.webp",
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
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    "subCategory": "Veg Burgers",
    "subCategoryId": "veg-burgers",
    "price": 209,
    "description": "Zesty spiced veggie patty with spicy chipotle sauce, pickled gherkins and jalapeños.",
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
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    "subCategory": "Veg Burgers",
    "subCategoryId": "veg-burgers",
    "price": 249,
    "description": "Sautéed garlic button mushrooms, Swiss cheese melt, and savoury caramelized onion spread.",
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
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    ],
    "badge": "Gourmet"
  },
  {
    "id": "prod-savories-14",
    "name": "Paneer Royal Burger",
    "category": "savories",
    "subCategory": "Veg Burgers",
    "subCategoryId": "veg-burgers",
    "price": 249,
    "description": "Crispy crusted spiced cottage cheese block, makhani drizzle, crisp onions and minted yogurt spread.",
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
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    ],
    "badge": "Bestseller"
  },
  {
    "id": "prod-savories-15",
    "name": "Persian Roast Shawarma Wrap",
    "category": "savories",
    "subCategory": "Wraps",
    "subCategoryId": "wraps",
    "price": 229,
    "description": "Slow-roasted marinated chicken strips, pickled turnip, fries, and authentic garlic toum.",
    "isVeg": false,
    "image": "/images/items/persian-shawarma-wrap.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-wrap-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    ],
    "badge": "Authentic"
  },
  {
    "id": "prod-savories-16",
    "name": "Golden Honey Wrap",
    "category": "savories",
    "subCategory": "Wraps",
    "subCategoryId": "wraps",
    "price": 239,
    "description": "Crispy golden chicken tenders, honey mustard sauce, shredded iceberg and cheddar.",
    "isVeg": false,
    "image": "/images/items/goldern-honey-wrap.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-wrap-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    "subCategory": "Wraps",
    "subCategoryId": "wraps",
    "price": 239,
    "description": "Pan-roasted mushrooms smothered in molten cheddar and mozzarella blend in a warm tortilla.",
    "isVeg": true,
    "image": "/images/items/mushroom-melt-burger.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-wrap-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    "subCategory": "Wraps",
    "subCategoryId": "wraps",
    "price": 239,
    "description": "Clay oven smoked paneer cubes, charred peppers, BBQ glaze and spiced onions.",
    "isVeg": true,
    "image": "/images/items/smokey-panner-wrap.webp",
    "badge": "Popular",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-wrap-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    "subCategory": "Wraps",
    "subCategoryId": "wraps",
    "price": 269,
    "description": "Flame-grilled chicken strips, habanero chipotle glaze, bell peppers and shredded cheese.",
    "isVeg": false,
    "image": "/images/items/wildfire-chipotle-wrap.webp",
    "isSpicy": true,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-wrap-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-cheese",
            "name": "Extra Cheese",
            "price": 30
          },
          {
            "id": "opt-extra-sauce",
            "name": "Extra Sauce",
            "price": 30
          },
          {
            "id": "opt-extra-toppings",
            "name": "Extra Toppings",
            "price": 30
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
    "subCategory": "Appetizers",
    "subCategoryId": "appetizers",
    "price": 199,
    "description": "Golden crumbed bite-sized bites bursting with molten cheddar and spicy jalapeño bits.",
    "isVeg": true,
    "image": "/images/items/jalapeno-cheese-poppers.webp",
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
    ],
    "badge": "Hot & Cheesy"
  },
  {
    "id": "prod-savories-21",
    "name": "Golden Chicken Nuggets",
    "category": "savories",
    "subCategory": "Appetizers",
    "subCategoryId": "appetizers",
    "price": 249,
    "description": "Tender minced chicken breast nuggets fried to deep golden crunch, served with tangy dip.",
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
    ],
    "badge": "Kids & All"
  },
  {
    "id": "prod-savories-22",
    "name": "Chicken Cheese Balls",
    "category": "savories",
    "subCategory": "Appetizers",
    "subCategoryId": "appetizers",
    "price": 249,
    "description": "Crispy seasoned chicken spheres oozing with molten gooey mozzarella cheese.",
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
    ],
    "badge": "Must Try"
  },
  {
    "id": "prod-savories-23",
    "name": "Firecracker Chicken Bites",
    "category": "savories",
    "subCategory": "Appetizers",
    "subCategoryId": "appetizers",
    "price": 219,
    "description": "Crunchy bite-sized chicken pops tossed in a fiery, lip-smacking firecracker seasoning.",
    "isVeg": false,
    "image": "/images/items/fire-crackers-chicken-bites.webp",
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
    ],
    "badge": "Fiery"
  },
  {
    "id": "prod-savories-24",
    "name": "Honey Blaze Popcorn",
    "category": "savories",
    "subCategory": "Appetizers",
    "subCategoryId": "appetizers",
    "price": 229,
    "description": "Crispy chicken popcorn tossed in rich sweet honey glaze with mild smoky spices.",
    "isVeg": false,
    "image": "/images/items/honey-glaze-popcorn.webp",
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
    "subCategory": "Appetizers",
    "subCategoryId": "appetizers",
    "price": 249,
    "description": "Spiced crispy golden paneer cubes dusted with fiery red chili seasonings and fresh herbs.",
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
    ],
    "badge": "Fiery Crunch"
  },
  {
    "id": "prod-savories-26",
    "name": "Fire Kiss BBQ Wings",
    "category": "savories",
    "subCategory": "Chicken Wings",
    "subCategoryId": "chicken-wings",
    "price": 289,
    "description": "Crispy chicken wings generously coated in sweet, smoky and thick fire-kissed BBQ sauce.",
    "isVeg": false,
    "image": "/images/items/fire-kiss-bbq-wings.webp",
    "badge": "BBQ Classic",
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
    "subCategory": "Chicken Wings",
    "subCategoryId": "chicken-wings",
    "price": 299,
    "description": "Jumbo wings tossed in hot African bird's eye peri-peri seasoning and citrus herb dust.",
    "isVeg": false,
    "image": "/images/items/volcano-peri-peri-wings.webp",
    "badge": "Hot Favorite",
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
    "subCategory": "Chicken Wings",
    "subCategoryId": "chicken-wings",
    "price": 299,
    "description": "Authentic gochujang glazed sticky wings garnished with toasted sesame seeds and spring onion.",
    "isVeg": false,
    "image": "/images/items/korean-hot-wings.webp",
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
    ],
    "badge": "Sweet & Spicy"
  },
  {
    "id": "prod-savories-29",
    "name": "Red Blast Wings (Hot Wing Sauce)",
    "category": "savories",
    "subCategory": "Chicken Wings",
    "subCategoryId": "chicken-wings",
    "price": 299,
    "description": "Blistering hot buffalo-style red blast glaze that delivers an unforgettable kick.",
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
    ],
    "badge": "Extra Hot"
  },
  {
    "id": "prod-savories-30",
    "name": "2 Pieces + Fries",
    "category": "savories",
    "subCategory": "Chicken Tenders",
    "subCategoryId": "chicken-tenders",
    "price": 239,
    "description": "Hand-breaded whole white chicken breast tenders served hot with crispy fries & choice of dip.",
    "isVeg": false,
    "image": "/images/items/chicken-tender-2-pcs.webp",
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
    "price": 239,
    "description": "Tender, crispy whole white chicken breast strips served hot with signature dip.",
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
    "id": "prod-savories-32",
    "name": "4 Pieces Tender",
    "category": "savories",
    "subCategory": "Chicken Tenders",
    "subCategoryId": "chicken-tenders",
    "price": 299,
    "description": "4 jumbo crispy whole chicken tenders paired with our signature creamy dip.",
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
    "id": "prod-savories-33",
    "name": "Texas BBQ Tenders (4 Pieces)",
    "category": "savories",
    "subCategory": "Chicken Tenders",
    "subCategoryId": "chicken-tenders",
    "price": 309,
    "description": "4 signature chicken tenders drenched in rich hickory Texas barbecue glaze.",
    "isVeg": false,
    "image": "/images/items/texas-bbq-tender.webp",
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
    "price": 319,
    "description": "Korean style sweet-spicy glazed chicken tenders with toasted sesame seeds.",
    "isVeg": false,
    "image": "/images/items/seoul-spice-tender.webp",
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
    "price": 319,
    "description": "Deep south Louisiana Cajun dusted crispy tenders bursting with bold aromatics.",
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
    "id": "prod-savories-36",
    "name": "Café 7 Spicy Tenders (4 Pieces)",
    "category": "savories",
    "subCategory": "Chicken Tenders",
    "subCategoryId": "chicken-tenders",
    "price": 319,
    "description": "Drizzled with our proprietary house-made spiced ranch and signature seasoning.",
    "isVeg": false,
    "image": "/images/items/cafe-7-signature-spicy-tender.webp",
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
    ],
    "badge": "House Special"
  },
  {
    "id": "prod-savories-37",
    "name": "Classic Fries",
    "category": "savories",
    "subCategory": "Fries",
    "subCategoryId": "fries",
    "price": 129,
    "description": "Crisp, golden shoestring potatoes salted to perfection.",
    "isVeg": true,
    "image": "/images/items/classic-fries.webp",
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
    "subCategory": "Fries",
    "subCategoryId": "fries",
    "price": 139,
    "description": "Dusted with authentic fiery Nashville cayenne pepper and brown sugar spice blend.",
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
    "id": "prod-savories-39",
    "name": "Peri Peri Fries",
    "category": "savories",
    "subCategory": "Fries",
    "subCategoryId": "fries",
    "price": 159,
    "description": "Shaken with zesty peri peri spice seasoning for that punchy kick.",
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
    "subCategory": "Fries",
    "subCategoryId": "fries",
    "price": 189,
    "description": "Golden shoestring crispy fries smothered with molten warm cheddar cheese sauce.",
    "isVeg": true,
    "image": "/images/items/cheesy-melt-fries.webp",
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
    ],
    "badge": "Cheesy Favorite"
  },
  {
    "id": "prod-savories-41",
    "name": "Commando Loaded Fries (Veg)",
    "category": "savories",
    "subCategory": "Loaded Fries",
    "subCategoryId": "loaded-fries",
    "price": 199,
    "description": "Fries loaded with liquid cheese, sliced jalapeños, olives, and Café 7 secret spicy sauce.",
    "isVeg": true,
    "image": "/images/items/commando-loaded-fries.webp",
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
    "subCategory": "Loaded Fries",
    "subCategoryId": "loaded-fries",
    "price": 279,
    "description": "Heaped with shredded seasoned chicken, smoked bacon bits, melted cheddar, and ranch.",
    "isVeg": false,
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
    ],
    "badge": "Carnivore Feast"
  },
  {
    "id": "prod-savories-43",
    "name": "Volcano Loaded Fries (Spicy Chicken)",
    "category": "savories",
    "subCategory": "Loaded Fries",
    "subCategoryId": "loaded-fries",
    "price": 299,
    "description": "Spicy chicken bites, hot peri-peri cheese sauce, crushed chilies, and fiery jalapeños.",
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
    "price": 119,
    "description": "Rich freshly pulled double espresso poured over hot water with a golden layer of crema.",
    "isVeg": true,
    "image": "/images/items/americano.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-coffee-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-espresso-shot",
            "name": "Extra Espresso Shot",
            "price": 80
          }
        ]
      }
    ],
    "badge": "Pure Brew"
  },
  {
    "id": "prod-beverages-45",
    "name": "Latte",
    "category": "beverages",
    "subCategory": "Hot & Cold Coffee",
    "subCategoryId": "hot-coffee",
    "price": 139,
    "description": "Smooth espresso poured over creamy steamed milk with a silky layer of microfoam.",
    "isVeg": true,
    "image": "/images/items/latte.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-coffee-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-espresso-shot",
            "name": "Extra Espresso Shot",
            "price": 80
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
    "price": 139,
    "description": "Equal parts rich espresso, steamed velvety milk, and thick frothy foam dusted with dark cocoa.",
    "isVeg": true,
    "image": "/images/items/cappuccino.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-coffee-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-espresso-shot",
            "name": "Extra Espresso Shot",
            "price": 80
          }
        ]
      }
    ],
    "badge": "Barista Classic"
  },
  {
    "id": "prod-beverages-47",
    "name": "Vanilla Velvet Latte",
    "category": "beverages",
    "subCategory": "Hot & Cold Coffee",
    "subCategoryId": "hot-coffee",
    "price": 179,
    "description": "Madagascar vanilla infused velvety milk combined with our medium dark roast espresso.",
    "isVeg": true,
    "image": "/images/items/vanilla-velvet-latte.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-coffee-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-espresso-shot",
            "name": "Extra Espresso Shot",
            "price": 80
          }
        ]
      }
    ],
    "badge": "Signature"
  },
  {
    "id": "prod-beverages-48",
    "name": "Mocha Indulgence Latte",
    "category": "beverages",
    "subCategory": "Hot & Cold Coffee",
    "subCategoryId": "hot-coffee",
    "price": 179,
    "description": "Rich dark chocolate ganache layered with espresso, silky steamed milk and whipped foam.",
    "isVeg": true,
    "image": "/images/items/mocha-indulgence-latte.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-coffee-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-espresso-shot",
            "name": "Extra Espresso Shot",
            "price": 80
          }
        ]
      }
    ],
    "badge": "Indulgent"
  },
  {
    "id": "prod-beverages-49",
    "name": "Irish Cream Latte",
    "category": "beverages",
    "subCategory": "Hot & Cold Coffee",
    "subCategoryId": "hot-coffee",
    "price": 189,
    "description": "Non-alcoholic smooth Irish cream syrup folded into dark espresso and topped with cocoa.",
    "isVeg": true,
    "image": "/images/items/irish-latte.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-coffee-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-espresso-shot",
            "name": "Extra Espresso Shot",
            "price": 80
          }
        ]
      }
    ],
    "badge": "Staff Pick"
  },
  {
    "id": "prod-beverages-50",
    "name": "Spanish Velvet Latte",
    "category": "beverages",
    "subCategory": "Hot & Cold Coffee",
    "subCategoryId": "hot-coffee",
    "price": 199,
    "description": "Condensed milk base layered with espresso and textured milk — available hot or iced.",
    "isVeg": true,
    "image": "/images/items/spanish-latte.webp",
    "badge": "Bestseller",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-coffee-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-espresso-shot",
            "name": "Extra Espresso Shot",
            "price": 80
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
    "description": "Aromatic toasted hazelnut notes harmonized with smooth espresso and frothy milk.",
    "isVeg": true,
    "image": "/images/items/hazelnut-latte.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-coffee-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-espresso-shot",
            "name": "Extra Espresso Shot",
            "price": 80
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
    "description": "Creamy coconut notes paired with espresso for a tropical coffee experience.",
    "isVeg": true,
    "image": "/images/items/coconut-latte.webp",
    "badge": "Popular",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-coffee-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-espresso-shot",
            "name": "Extra Espresso Shot",
            "price": 80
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
    "description": "Buttery English caramel syrup swirled into rich espresso and steamed velvety milk.",
    "isVeg": true,
    "image": "/images/items/caramel-latte.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-coffee-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-espresso-shot",
            "name": "Extra Espresso Shot",
            "price": 80
          }
        ]
      }
    ],
    "badge": "Featured"
  },
  {
    "id": "prod-beverages-55",
    "name": "Classic Lemon Iced Tea",
    "category": "beverages",
    "subCategory": "Iced Tea",
    "subCategoryId": "iced-tea",
    "price": 149,
    "description": "Slow brewed premium tea shaken with fresh citrus lemon and ice cubes.",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
            "price": 25
          }
        ]
      }
    ],
    "badge": "Classic"
  },
  {
    "id": "prod-beverages-56",
    "name": "Peach Breeze Iced Tea",
    "category": "beverages",
    "subCategory": "Iced Tea",
    "subCategoryId": "iced-tea",
    "price": 149,
    "description": "Delicate peach nectar harmonized with brisk chilled tea and mint leaves.",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
            "price": 25
          }
        ]
      }
    ],
    "badge": "Refreshing"
  },
  {
    "id": "prod-beverages-57",
    "name": "Watermelon Chill Iced Tea",
    "category": "beverages",
    "subCategory": "Iced Tea",
    "subCategoryId": "iced-tea",
    "price": 179,
    "description": "Juicy summer watermelon juice infused with crisp iced tea for ultimate hydration.",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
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
    "subCategory": "Iced Tea",
    "subCategoryId": "iced-tea",
    "price": 179,
    "description": "Muddled ripe strawberries blended with botanical tea notes and chilled ice.",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
            "price": 25
          }
        ]
      }
    ],
    "badge": "Berry Fresh"
  },
  {
    "id": "prod-beverages-59",
    "name": "Mango Tango Iced Tea",
    "category": "beverages",
    "subCategory": "Iced Tea",
    "subCategoryId": "iced-tea",
    "price": 179,
    "description": "Tropical Alphonso mango puree shaken with chilled tea and sweet fruit accents.",
    "isVeg": true,
    "image": "/images/items/mango-tango-iced-tea.webp",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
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
    "subCategory": "Signature Milk Shakes",
    "subCategoryId": "milkshakes",
    "price": 189,
    "description": "Old-school Madagascar vanilla bean ice cream spun thick with fresh cold milk.",
    "isVeg": true,
    "image": "/images/items/vanilla-velvet-milkshake.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-milkshake-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-syrup",
            "name": "Extra Syrup",
            "price": 30
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-61",
    "name": "Salted Caramel Shake",
    "category": "beverages",
    "subCategory": "Signature Milk Shakes",
    "subCategoryId": "milkshakes",
    "price": 189,
    "description": "Rich gooey salted caramel ribbon churned into creamy vanilla ice cream.",
    "isVeg": true,
    "image": "/images/items/salted-caramel-shake.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-milkshake-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-syrup",
            "name": "Extra Syrup",
            "price": 30
          }
        ]
      }
    ],
    "badge": "Popular"
  },
  {
    "id": "prod-beverages-62",
    "name": "Strawberry Bliss Shake",
    "category": "beverages",
    "subCategory": "Signature Milk Shakes",
    "subCategoryId": "milkshakes",
    "price": 199,
    "description": "Real strawberry crush whipped with thick dairy cream and chilled whole milk.",
    "isVeg": true,
    "image": "/images/items/strawberry-bliss-shake.webp",
    "badge": "Popular",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-milkshake-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-syrup",
            "name": "Extra Syrup",
            "price": 30
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-63",
    "name": "Midnight Chocolate Shake",
    "category": "beverages",
    "subCategory": "Signature Milk Shakes",
    "subCategoryId": "milkshakes",
    "price": 199,
    "description": "Intense dark Dutch cocoa and rich fudge blended into a velvety chocolate shake.",
    "isVeg": true,
    "image": "/images/items/midnight-chocolate-shake.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-milkshake-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-syrup",
            "name": "Extra Syrup",
            "price": 30
          }
        ]
      }
    ],
    "badge": "Chocoholic"
  },
  {
    "id": "prod-beverages-64",
    "name": "Mango Paradise Shake",
    "category": "beverages",
    "subCategory": "Signature Milk Shakes",
    "subCategoryId": "milkshakes",
    "price": 199,
    "description": "Luscious golden mango pulp blended with rich vanilla cream and crushed ice.",
    "isVeg": true,
    "image": "/images/items/mango-paradise-shake.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-milkshake-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-syrup",
            "name": "Extra Syrup",
            "price": 30
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-65",
    "name": "Blueberry Milkshake",
    "category": "beverages",
    "subCategory": "Signature Milk Shakes",
    "subCategoryId": "milkshakes",
    "price": 199,
    "description": "Wild mountain blueberries blended into a gorgeous purple thick shake.",
    "isVeg": true,
    "image": "/images/items/blueberry-milkshake.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-milkshake-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-syrup",
            "name": "Extra Syrup",
            "price": 30
          }
        ]
      }
    ],
    "badge": "Berry Rich"
  },
  {
    "id": "prod-beverages-66",
    "name": "Mocha Frost",
    "category": "beverages",
    "subCategory": "Signature Milk Shakes",
    "subCategoryId": "milkshakes",
    "price": 229,
    "description": "Espresso and rich Belgian chocolate blended with creamy ice cream, topped with chocolate flakes.",
    "isVeg": true,
    "image": "/images/items/mocha-frost.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-milkshake-addons",
        "name": "Add-Ons & Extras",
        "required": false,
        "options": [
          {
            "id": "opt-extra-syrup",
            "name": "Extra Syrup",
            "price": 30
          }
        ]
      }
    ],
    "badge": "Barista Shake"
  },
  {
    "id": "prod-beverages-67",
    "name": "Classic Citrus Lemonade",
    "category": "beverages",
    "subCategory": "Lemonade",
    "subCategoryId": "lemonades",
    "price": 99,
    "description": "Zesty freshly squeezed lemons with pure cane sweetness and chilled sparkling water.",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
            "price": 25
          }
        ]
      }
    ],
    "badge": "Classic"
  },
  {
    "id": "prod-beverages-68",
    "name": "Lemon with Mint Zest",
    "category": "beverages",
    "subCategory": "Lemonade",
    "subCategoryId": "lemonades",
    "price": 139,
    "description": "Crushed spearmint sprigs and citrus lemon juice for crisp, cooling rejuvenation.",
    "isVeg": true,
    "image": "/images/items/lemon-with-mint-zest-lemonade.webp",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
            "price": 25
          }
        ]
      }
    ],
    "badge": "Cooler"
  },
  {
    "id": "prod-beverages-69",
    "name": "Mango Splash Lemonade",
    "category": "beverages",
    "subCategory": "Lemonade",
    "subCategoryId": "lemonades",
    "price": 179,
    "description": "Sweet tropical mango nectar with tangy lemon fizz and crushed ice.",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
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
    "subCategory": "Lemonade",
    "subCategoryId": "lemonades",
    "price": 179,
    "description": "Plump wild blueberries muddled with fresh lemon juice and effervescent bubbles.",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
            "price": 25
          }
        ]
      }
    ],
    "badge": "Bursting"
  },
  {
    "id": "prod-beverages-71",
    "name": "Strawberry Pop Lemonade",
    "category": "beverages",
    "subCategory": "Lemonade",
    "subCategoryId": "lemonades",
    "price": 179,
    "description": "Vibrant sweet strawberries blended with tart hand-squeezed lemon cooler.",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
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
    "subCategory": "Lemonade",
    "subCategoryId": "lemonades",
    "price": 179,
    "description": "Hydrating fresh watermelon wave married with crisp lemon citrus tang.",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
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
    "subCategory": "Refreshers",
    "subCategoryId": "refreshers",
    "price": 149,
    "description": "Electric blue curacao citrus refresher with sparkling fizz and fresh mint leaves.",
    "isVeg": true,
    "image": "/images/items/blue-angel.webp",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
            "price": 25
          }
        ]
      }
    ],
    "badge": "Electric"
  },
  {
    "id": "prod-beverages-74",
    "name": "Cherry Fizz",
    "category": "beverages",
    "subCategory": "Refreshers",
    "subCategoryId": "refreshers",
    "price": 149,
    "description": "Ruby sweet wild cherries topped with sparkling soda, lime and crushed ice.",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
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
    "subCategory": "Refreshers",
    "subCategoryId": "refreshers",
    "price": 149,
    "description": "Botanical spiced craft dark cola infused with citrus lime wheels and ice.",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
            "price": 25
          }
        ]
      }
    ],
    "badge": "Craft Cooler"
  },
  {
    "id": "prod-beverages-76",
    "name": "Pink Diamond",
    "category": "beverages",
    "subCategory": "Refreshers",
    "subCategoryId": "refreshers",
    "price": 159,
    "description": "Sparkling blush berry cooler with pomegranate jewels and sweet floral fizz.",
    "isVeg": true,
    "image": "/images/items/pink-diamond.webp",
    "badge": "Signature",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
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
    "subCategory": "Mojitos",
    "subCategoryId": "mojitos",
    "price": 169,
    "description": "Fresh mint leaves gently muddled with lime wedges, cane sugar and sparkling soda.",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
            "price": 25
          }
        ]
      }
    ],
    "badge": "Classic"
  },
  {
    "id": "prod-beverages-78",
    "name": "Blue Lagoon Mojito",
    "category": "beverages",
    "subCategory": "Mojitos",
    "subCategoryId": "mojitos",
    "price": 199,
    "description": "Vibrant oceanic blue citrus mojito with tangy lime, mint sprigs and fizz.",
    "isVeg": true,
    "image": "/images/items/blue-lagoon-mojito.webp",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
            "price": 25
          }
        ]
      }
    ],
    "badge": "Trending"
  },
  {
    "id": "prod-beverages-79",
    "name": "Strawberry Splash Mojito",
    "category": "beverages",
    "subCategory": "Mojitos",
    "subCategoryId": "mojitos",
    "price": 199,
    "description": "Crushed sweet strawberries tossed with zesty lime wedges and garden mint.",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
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
    "subCategory": "Mojitos",
    "subCategoryId": "mojitos",
    "price": 199,
    "description": "Golden mango purée muddled with tart lime, mint and effervescent soda.",
    "isVeg": true,
    "image": "/images/items/mango-sunset-mojito.webp",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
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
    "subCategory": "Mojitos",
    "subCategoryId": "mojitos",
    "price": 199,
    "description": "Refreshing crisp watermelon juice muddled with garden mint and sparkling soda.",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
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
    "subCategory": "Mojitos",
    "subCategoryId": "mojitos",
    "price": 199,
    "description": "Freshly muddled wild blueberries, crushed lime, fresh mint and chilled bubbles.",
    "isVeg": true,
    "image": "/images/items/blueberry-mojito.webp",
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
        "name": "Add-On Syrup",
        "required": false,
        "options": [
          {
            "id": "opt-syrup-vanilla",
            "name": "Extra Vanilla Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-caramel",
            "name": "Extra Caramel Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-hazelnut",
            "name": "Extra Hazelnut Syrup",
            "price": 25
          },
          {
            "id": "opt-syrup-fruit",
            "name": "Extra Mint / Fruit Syrup",
            "price": 25
          }
        ]
      }
    ]
  },
  {
    "id": "prod-beverages-83",
    "name": "Aquafina Small",
    "category": "beverages",
    "subCategory": "Beverages",
    "subCategoryId": "soft-drinks",
    "price": 10,
    "description": "Pure packaged chilled Aquafina drinking water (Small bottle).",
    "isVeg": true,
    "image": "/images/items/mineral-water.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": []
  },
  {
    "id": "prod-beverages-83b",
    "name": "Aquafina Medium",
    "category": "beverages",
    "subCategory": "Beverages",
    "subCategoryId": "soft-drinks",
    "price": 20,
    "description": "Pure packaged chilled Aquafina drinking water (Medium bottle).",
    "isVeg": true,
    "image": "/images/items/aquafina-medium.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": []
  },
  {
    "id": "prod-beverages-84",
    "name": "Alkaline Water",
    "category": "beverages",
    "subCategory": "Beverages",
    "subCategoryId": "soft-drinks",
    "price": 50,
    "description": "Tata Lyfe+ premium alkaline packaged drinking water.",
    "isVeg": true,
    "image": "/images/items/mineral-water-large.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": []
  },
  {
    "id": "prod-beverages-85",
    "name": "Soft Drinks",
    "category": "beverages",
    "subCategory": "Beverages",
    "subCategoryId": "soft-drinks",
    "price": 60,
    "description": "Chilled aerated canned beverages — choose from Pepsi, Black Pepsi, 7UP, Mirinda, Sprite, or Coca-Cola.",
    "isVeg": true,
    "image": "/images/items/chilled-beverages.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-soft-drink-choice",
        "name": "Choose Soft Drink",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-pepsi",
            "name": "Pepsi",
            "price": 0
          },
          {
            "id": "opt-black-pepsi",
            "name": "Black Pepsi",
            "price": 0
          },
          {
            "id": "opt-7up",
            "name": "7UP",
            "price": 0
          }
        ]
      }
    ],
    "badge": "Choose Flavor"
  },
  {
    "id": "prod-beverages-86",
    "name": "Energy Drink",
    "category": "beverages",
    "subCategory": "Beverages",
    "subCategoryId": "soft-drinks",
    "price": 60,
    "description": "Ice cold energizing canned beverage for instant vitality.",
    "isVeg": true,
    "image": "/images/items/energy-drink.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [],
    "badge": "Boost"
  },
  {
    "id": "prod-savories-87",
    "name": "Fries + Any Soft Drink",
    "category": "savories",
    "subCategory": "Combos",
    "subCategoryId": "combos",
    "price": 159,
    "description": "Golden crispy fries paired with your choice of chilled soft drink. Available only when you order burger or wrap.",
    "isVeg": true,
    "image": "/images/items/combo-fries-soft-drink.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [
      {
        "id": "grp-combo-soft-drink",
        "name": "Choose Soft Drink",
        "required": true,
        "maxSelect": 1,
        "options": [
          {
            "id": "opt-pepsi",
            "name": "Pepsi",
            "price": 0
          },
          {
            "id": "opt-black-pepsi",
            "name": "Black Pepsi",
            "price": 0
          },
          {
            "id": "opt-7up",
            "name": "7UP",
            "price": 0
          },
          {
            "id": "opt-mirinda",
            "name": "Mirinda",
            "price": 0
          },
          {
            "id": "opt-sprite",
            "name": "Sprite",
            "price": 0
          },
          {
            "id": "opt-coca-cola",
            "name": "Coca-Cola",
            "price": 0
          }
        ]
      }
    ],
    "badge": "Combo Value"
  },
  {
    "id": "prod-savories-88",
    "name": "Fries + Any Refreshers",
    "category": "savories",
    "subCategory": "Combos",
    "subCategoryId": "combos",
    "price": 199,
    "description": "Golden crispy fries paired with any artisanal sparkling refresher. Available only when you order burger or wrap.",
    "isVeg": true,
    "image": "/images/items/combo-fries-refreshers.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [],
    "badge": "Best Pairing"
  },
  {
    "id": "prod-savories-89",
    "name": "Fries + Lemonade",
    "category": "savories",
    "subCategory": "Combos",
    "subCategoryId": "combos",
    "price": 209,
    "description": "Golden crispy fries paired with a chilled zesty lemonade. Available only when you order burger or wrap.",
    "isVeg": true,
    "image": "/images/items/combo-fries-lemonade.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": [],
    "badge": "Thirst Quencher"
  },
  {
    "id": "prod-desserts-90",
    "name": "Café 7 Affogato",
    "category": "desserts",
    "subCategory": "Ice Cream Delights",
    "subCategoryId": "ice-cream-delights",
    "price": 199,
    "description": "3 scoops vanilla ice cream topped with a shot of rich espresso, chocolate sauce, chocolate chips & sliced almonds.",
    "isVeg": true,
    "image": "/images/items/dessert-affogato.webp",
    "badge": "Signature",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": []
  },
  {
    "id": "prod-desserts-91",
    "name": "Choco Nut Crunch",
    "category": "desserts",
    "subCategory": "Ice Cream Delights",
    "subCategoryId": "ice-cream-delights",
    "price": 209,
    "description": "3 scoops chocolate ice cream loaded with chocolate syrup, chopped peanuts, sliced almonds & chocolate chips.",
    "isVeg": true,
    "image": "/images/items/dessert-choco-nut-crunch.webp",
    "badge": "Nutty Crunch",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": []
  },
  {
    "id": "prod-desserts-92",
    "name": "Caramel Crunch Sundae",
    "category": "desserts",
    "subCategory": "Ice Cream Delights",
    "subCategoryId": "ice-cream-delights",
    "price": 209,
    "description": "3 scoops vanilla ice cream drizzled with caramel, chocolate chips, chopped peanuts & sliced almonds.",
    "isVeg": true,
    "image": "/images/items/dessert-caramel-crunch-sundae.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": []
  },
  {
    "id": "prod-desserts-93",
    "name": "Berry Bliss Sundae",
    "category": "desserts",
    "subCategory": "Ice Cream Delights",
    "subCategoryId": "ice-cream-delights",
    "price": 199,
    "description": "3 scoops vanilla ice cream topped with blueberry / strawberry crush, chocolate chips & sliced almonds.",
    "isVeg": true,
    "image": "/images/items/dessert-berry-bliss-sundae.webp",
    "badge": "Berry Crush",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": []
  },
  {
    "id": "prod-desserts-94",
    "name": "Mango Delight Sundae",
    "category": "desserts",
    "subCategory": "Ice Cream Delights",
    "subCategoryId": "ice-cream-delights",
    "price": 199,
    "description": "3 scoops vanilla ice cream topped with mango crush, chocolate chips & sliced almonds.",
    "isVeg": true,
    "image": "/images/items/dessert-mango-delight-sundae.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": []
  },
  {
    "id": "prod-desserts-95",
    "name": "Brownie Sundae",
    "category": "desserts",
    "subCategory": "Brownie Sundaes",
    "subCategoryId": "brownie-sundaes",
    "price": 149,
    "description": "Warm chocolate brownie served with vanilla ice cream, chocolate syrup & chocolate chips.",
    "isVeg": true,
    "image": "/images/items/dessert-brownie-sundae.webp",
    "badge": "Popular",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": []
  },
  {
    "id": "prod-desserts-96",
    "name": "Walnut Brownie Sundae",
    "category": "desserts",
    "subCategory": "Brownie Sundaes",
    "subCategoryId": "brownie-sundaes",
    "price": 169,
    "description": "Warm walnut brownie served with vanilla ice cream, caramel drizzle & crunchy walnuts.",
    "isVeg": true,
    "image": "/images/items/dessert-walnut-brownie-sundae.webp",
    "badge": "Warm Fudge",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": []
  },
  {
    "id": "prod-desserts-97",
    "name": "Strawberry Cheesecake Bite",
    "category": "desserts",
    "subCategory": "Cheesecake Bites",
    "subCategoryId": "cheesecake-bites",
    "price": 159,
    "description": "Creamy cheesecake topped with strawberry crush.",
    "isVeg": true,
    "image": "/images/items/dessert-strawberry-cheesecake.webp",
    "badge": "Best Seller",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": []
  },
  {
    "id": "prod-desserts-98",
    "name": "Caramel Cheesecake Bite",
    "category": "desserts",
    "subCategory": "Cheesecake Bites",
    "subCategoryId": "cheesecake-bites",
    "price": 159,
    "description": "Creamy cheesecake topped with caramel & crunchy nuts.",
    "isVeg": true,
    "image": "/images/items/dessert-caramel-cheesecake.webp",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": []
  },
  {
    "id": "prod-desserts-99",
    "name": "Blueberry Cheesecake Bite",
    "category": "desserts",
    "subCategory": "Cheesecake Bites",
    "subCategoryId": "cheesecake-bites",
    "price": 169,
    "description": "Creamy cheesecake topped with blueberry crush.",
    "isVeg": true,
    "image": "/images/items/dessert-blueberry-cheesecake.webp",
    "badge": "Indulgent",
    "isSpicy": false,
    "isAvailable": true,
    "customizationGroups": []
  }
];
