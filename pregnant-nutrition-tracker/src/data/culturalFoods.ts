export interface CulturalFood {
  culture: string;
  foods: {
    name: string;
    description: string;
    nutrients: string[];
    safeDuringPregnancy: boolean;
    notes?: string;
    budgetFriendly: boolean;
    preparation: string;
  }[];
}

export const culturalFoods: CulturalFood[] = [
  {
    culture: 'Latin American',
    foods: [
      {
        name: 'Black Beans & Rice',
        description: 'Traditional staple providing complete protein',
        nutrients: ['Iron', 'Folate', 'Protein', 'Fiber'],
        safeDuringPregnancy: true,
        notes: 'Cook beans thoroughly. Avoid raw beans.',
        budgetFriendly: true,
        preparation: 'Cook beans until soft, serve with rice and vegetables'
      },
      {
        name: 'Plantains',
        description: 'Rich in potassium and vitamin C',
        nutrients: ['Potassium', 'Vitamin C', 'Fiber'],
        safeDuringPregnancy: true,
        notes: 'Cook thoroughly - avoid raw plantains',
        budgetFriendly: true,
        preparation: 'Fry or bake until soft and golden'
      },
      {
        name: 'Avocado',
        description: 'Healthy fats and folate',
        nutrients: ['Folate', 'Healthy Fats', 'Potassium'],
        safeDuringPregnancy: true,
        budgetFriendly: true,
        preparation: 'Eat fresh, add to salads or as a side'
      }
    ]
  },
  {
    culture: 'Asian',
    foods: [
      {
        name: 'Tofu',
        description: 'Plant-based protein and calcium source',
        nutrients: ['Protein', 'Calcium', 'Iron'],
        safeDuringPregnancy: true,
        notes: 'Cook thoroughly. Avoid raw or unpasteurized tofu.',
        budgetFriendly: true,
        preparation: 'Pan-fry, steam, or add to soups'
      },
      {
        name: 'Miso Soup',
        description: 'Fermented soy providing probiotics',
        nutrients: ['Protein', 'Probiotics', 'B Vitamins'],
        safeDuringPregnancy: true,
        notes: 'Ensure pasteurized. Avoid raw miso.',
        budgetFriendly: true,
        preparation: 'Heat miso paste in hot water, add tofu and seaweed'
      },
      {
        name: 'Steamed Rice',
        description: 'Easy to digest, provides energy',
        nutrients: ['Carbohydrates', 'B Vitamins'],
        safeDuringPregnancy: true,
        budgetFriendly: true,
        preparation: 'Steam or boil until soft'
      },
      {
        name: 'Sushi',
        description: 'Raw fish - avoid during pregnancy',
        nutrients: [],
        safeDuringPregnancy: false,
        notes: 'Raw fish risk of parasites. Choose cooked sushi instead.',
        budgetFriendly: false,
        preparation: 'Avoid raw fish. Choose cooked options like tempura rolls'
      }
    ]
  },
  {
    culture: 'African',
    foods: [
      {
        name: 'Lentils',
        description: 'Excellent source of iron and protein',
        nutrients: ['Iron', 'Protein', 'Folate', 'Fiber'],
        safeDuringPregnancy: true,
        notes: 'Cook until very soft',
        budgetFriendly: true,
        preparation: 'Boil with spices, serve with rice or bread'
      },
      {
        name: 'Collard Greens',
        description: 'High in folate and calcium',
        nutrients: ['Folate', 'Calcium', 'Iron', 'Vitamin K'],
        safeDuringPregnancy: true,
        budgetFriendly: true,
        preparation: 'Steam or boil until tender'
      },
      {
        name: 'Sweet Potatoes',
        description: 'Rich in beta-carotene and fiber',
        nutrients: ['Vitamin A', 'Fiber', 'Potassium'],
        safeDuringPregnancy: true,
        budgetFriendly: true,
        preparation: 'Bake, boil, or steam until soft'
      }
    ]
  },
  {
    culture: 'Middle Eastern',
    foods: [
      {
        name: 'Hummus',
        description: 'Chickpea-based dip, high in protein',
        nutrients: ['Protein', 'Fiber', 'Iron'],
        safeDuringPregnancy: true,
        notes: 'Ensure fresh, avoid if left out too long',
        budgetFriendly: true,
        preparation: 'Blend chickpeas with tahini, lemon, and garlic'
      },
      {
        name: 'Falafel',
        description: 'Chickpea fritters, protein-rich',
        nutrients: ['Protein', 'Iron', 'Fiber'],
        safeDuringPregnancy: true,
        notes: 'Cook thoroughly - ensure fully cooked inside',
        budgetFriendly: true,
        preparation: 'Deep fry or bake until golden and cooked through'
      },
      {
        name: 'Lentil Soup',
        description: 'Comforting, nutrient-dense soup',
        nutrients: ['Iron', 'Protein', 'Folate'],
        safeDuringPregnancy: true,
        budgetFriendly: true,
        preparation: 'Simmer lentils with vegetables and spices'
      }
    ]
  },
  {
    culture: 'Indian',
    foods: [
      {
        name: 'Dal (Lentil Curry)',
        description: 'Protein and iron-rich staple',
        nutrients: ['Protein', 'Iron', 'Folate', 'Fiber'],
        safeDuringPregnancy: true,
        notes: 'Cook lentils until very soft',
        budgetFriendly: true,
        preparation: 'Simmer lentils with spices, serve with rice or roti'
      },
      {
        name: 'Chickpeas (Chana)',
        description: 'Excellent plant protein source',
        nutrients: ['Protein', 'Iron', 'Folate', 'Fiber'],
        safeDuringPregnancy: true,
        budgetFriendly: true,
        preparation: 'Cook until soft, season with spices'
      },
      {
        name: 'Yogurt (Curd)',
        description: 'Probiotics and calcium',
        nutrients: ['Calcium', 'Protein', 'Probiotics'],
        safeDuringPregnancy: true,
        notes: 'Ensure pasteurized',
        budgetFriendly: true,
        preparation: 'Eat fresh or add to dishes'
      }
    ]
  },
  {
    culture: 'Caribbean',
    foods: [
      {
        name: 'Callaloo',
        description: 'Leafy green high in iron and folate',
        nutrients: ['Iron', 'Folate', 'Calcium', 'Vitamin A'],
        safeDuringPregnancy: true,
        budgetFriendly: true,
        preparation: 'Steam or sauté until tender'
      },
      {
        name: 'Ackee',
        description: 'Fruit high in healthy fats',
        nutrients: ['Healthy Fats', 'Vitamin C'],
        safeDuringPregnancy: true,
        notes: 'Must be fully ripe and cooked - unripe ackee is toxic',
        budgetFriendly: true,
        preparation: 'Cook thoroughly with saltfish or vegetables'
      },
      {
        name: 'Coconut',
        description: 'Healthy fats and fiber',
        nutrients: ['Healthy Fats', 'Fiber', 'Potassium'],
        safeDuringPregnancy: true,
        budgetFriendly: true,
        preparation: 'Use fresh coconut or coconut milk in cooking'
      }
    ]
  }
];

export function getCulturalFoodsByCulture(culture: string): CulturalFood | undefined {
  return culturalFoods.find(cf => 
    cf.culture.toLowerCase().includes(culture.toLowerCase())
  );
}

export function getAllCultures(): string[] {
  return culturalFoods.map(cf => cf.culture);
}

