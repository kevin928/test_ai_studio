import { Category, MenuItem, ModifierGroup } from './types';

// Common Modifiers
const DRINK_MODIFIERS: ModifierGroup[] = [
  {
    id: 'temp',
    name: '溫度',
    type: 'single',
    required: true,
    options: [
      { name: '正常冰', priceDelta: 0 },
      { name: '少冰', priceDelta: 0 },
      { name: '去冰', priceDelta: 0 },
      { name: '溫', priceDelta: 0 },
      { name: '熱', priceDelta: 0 },
    ],
  },
  {
    id: 'sugar',
    name: '甜度',
    type: 'single',
    required: true,
    options: [
      { name: '全糖', priceDelta: 0 },
      { name: '半糖', priceDelta: 0 },
      { name: '微糖', priceDelta: 0 },
      { name: '無糖', priceDelta: 0 },
    ],
  },
];

const FOOD_EXTRAS: ModifierGroup = {
  id: 'extras',
  name: '加料',
  type: 'multiple',
  required: false,
  options: [
    { name: '加起司', priceDelta: 10 },
    { name: '加蛋', priceDelta: 15 },
    { name: '加火腿', priceDelta: 10 },
  ],
};

const SPICY_LEVEL: ModifierGroup = {
  id: 'spicy',
  name: '辣度',
  type: 'single',
  required: true,
  options: [
    { name: '不辣', priceDelta: 0 },
    { name: '小辣', priceDelta: 0 },
    { name: '中辣', priceDelta: 0 },
    { name: '大辣', priceDelta: 0 },
  ],
};

export const MENU_ITEMS: MenuItem[] = [
  // DANBING
  {
    id: 'd1',
    name: '原味蛋餅',
    description: '手工桿製麵皮，外酥內軟，經典原味。',
    price: 30,
    category: Category.DANBING,
    image: 'https://picsum.photos/400/300?random=1',
    modifierGroups: [SPICY_LEVEL, FOOD_EXTRAS],
  },
  {
    id: 'd2',
    name: '培根蛋餅',
    description: '香煎培根搭配酥脆蛋餅，口感豐富。',
    price: 45,
    category: Category.DANBING,
    image: 'https://picsum.photos/400/300?random=2',
    modifierGroups: [SPICY_LEVEL, FOOD_EXTRAS],
  },
  {
    id: 'd3',
    name: '薯餅蛋餅',
    description: '包入整塊酥脆薯餅，雙重享受。',
    price: 50,
    category: Category.DANBING,
    image: 'https://picsum.photos/400/300?random=3',
    modifierGroups: [SPICY_LEVEL, FOOD_EXTRAS],
  },
  {
    id: 'd4',
    name: '鮪魚蛋餅',
    description: '特製鮪魚沙拉內餡，營養滿分。',
    price: 50,
    category: Category.DANBING,
    image: 'https://picsum.photos/400/300?random=4',
    modifierGroups: [SPICY_LEVEL, FOOD_EXTRAS],
  },

  // TOAST / BURGER
  {
    id: 'b1',
    name: '豬肉蛋吐司',
    description: '新鮮豬肉排配上荷包蛋，簡單美味。',
    price: 45,
    category: Category.TOAST_BURGER,
    image: 'https://picsum.photos/400/300?random=5',
    modifierGroups: [
      { ...FOOD_EXTRAS, options: [...FOOD_EXTRAS.options, {name: '去邊', priceDelta: 0}] },
      SPICY_LEVEL
    ],
  },
  {
    id: 'b2',
    name: '卡啦雞腿堡',
    description: '酥脆微辣的卡啦雞腿，飽足感十足。',
    price: 75,
    category: Category.TOAST_BURGER,
    image: 'https://picsum.photos/400/300?random=6',
    modifierGroups: [FOOD_EXTRAS, SPICY_LEVEL],
  },
  {
    id: 'b3',
    name: '總匯三明治',
    description: '四層吐司夾火腿、肉排、蛋、小黃瓜。',
    price: 65,
    category: Category.TOAST_BURGER,
    image: 'https://picsum.photos/400/300?random=7',
    modifierGroups: [SPICY_LEVEL],
  },

  // NOODLES
  {
    id: 'n1',
    name: '蘑菇鐵板麵',
    description: '經典蘑菇醬汁，附一顆荷包蛋。',
    price: 55,
    category: Category.NOODLES,
    image: 'https://picsum.photos/400/300?random=8',
    modifierGroups: [SPICY_LEVEL, {
      id: 'egg_cook', name: '蛋熟度', type: 'single', required: true, options: [
        {name: '全熟', priceDelta: 0}, {name: '半熟', priceDelta: 0}
      ]
    }, FOOD_EXTRAS]
  },
  {
    id: 'n2',
    name: '黑胡椒鐵板麵',
    description: '香辣黑胡椒醬汁，附一顆荷包蛋。',
    price: 55,
    category: Category.NOODLES,
    image: 'https://picsum.photos/400/300?random=9',
    modifierGroups: [SPICY_LEVEL, {
      id: 'egg_cook', name: '蛋熟度', type: 'single', required: true, options: [
        {name: '全熟', priceDelta: 0}, {name: '半熟', priceDelta: 0}
      ]
    }, FOOD_EXTRAS]
  },

  // SNACKS
  {
    id: 's1',
    name: '蘿蔔糕',
    description: '表面煎至金黃酥脆，內裡軟嫩。',
    price: 35,
    category: Category.SNACKS,
    image: 'https://picsum.photos/400/300?random=10',
    modifierGroups: [SPICY_LEVEL, {
        id: 'cook', name: '口感', type: 'single', required: true, options: [
            {name: '正常', priceDelta: 0}, {name: '焦一點', priceDelta: 0}
        ]
    }],
  },
  {
    id: 's2',
    name: '熱狗(3條)',
    description: '小朋友的最愛。',
    price: 25,
    category: Category.SNACKS,
    image: 'https://picsum.photos/400/300?random=11',
    modifierGroups: [SPICY_LEVEL],
  },
  {
    id: 's3',
    name: '薯餅(2片)',
    description: '酥脆馬鈴薯餅。',
    price: 35,
    category: Category.SNACKS,
    image: 'https://picsum.photos/400/300?random=12',
    modifierGroups: [SPICY_LEVEL],
  },

  // DRINKS
  {
    id: 'k1',
    name: '錫蘭紅茶',
    description: '古早味紅茶，茶香濃郁。',
    price: 20,
    category: Category.DRINKS,
    image: 'https://picsum.photos/400/300?random=13',
    modifierGroups: [DRINK_MODIFIERS[0], DRINK_MODIFIERS[1]],
  },
  {
    id: 'k2',
    name: '非基改豆漿',
    description: '每日現磨，香醇順口。',
    price: 20,
    category: Category.DRINKS,
    image: 'https://picsum.photos/400/300?random=14',
    modifierGroups: [DRINK_MODIFIERS[0], DRINK_MODIFIERS[1]],
  },
  {
    id: 'k3',
    name: '鮮奶茶',
    description: '紅茶加入新鮮牛乳。',
    price: 40,
    category: Category.DRINKS,
    image: 'https://picsum.photos/400/300?random=15',
    modifierGroups: [DRINK_MODIFIERS[0], DRINK_MODIFIERS[1]],
  },
  {
    id: 'k4',
    name: '研磨咖啡',
    description: '現磨黑咖啡。',
    price: 50,
    category: Category.DRINKS,
    image: 'https://picsum.photos/400/300?random=16',
    modifierGroups: [DRINK_MODIFIERS[0], {
        id: 'sugar_coffee', name: '糖奶', type: 'single', required: true, options: [
            {name: '黑咖啡', priceDelta: 0}, {name: '加奶精', priceDelta: 0}, {name: '加糖', priceDelta: 0}, {name: '特調(糖+奶)', priceDelta: 0}
        ]
    }],
  },
];
