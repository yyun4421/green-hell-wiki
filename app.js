
/* =====================================================
   GREEN HELL WIKI
   Survival Encyclopedia
   Korean / English / Japanese / Chinese
   ===================================================== */

"use strict";

/* -------------------------
   LANGUAGE DATA
------------------------- */

const words = {
  ko: {
    title: "정글 생존 백과사전",
    sub: "그린 헬의 생존 아이템과 정보를 찾아보세요.",
    search: "아이템 이름 검색...",
    list: "생존 아이템 도감",
    all: "전체",
    tools: "도구",
    resources: "자원",
    plants: "식물",
    food: "음식",
    building: "건축",
    weapons: "무기",
    more: "상세 정보",
    description: "아이템 설명",
    crafting: "제작 정보",
    location: "획득 정보",
    note: "참고 사항",
    empty: "검색 결과가 없습니다.",
    back: "목록으로 돌아가기",
    verify: "정확한 제작 재료와 획득 위치는 게임 버전 및 진행 상황에 따라 달라질 수 있습니다. 게임 내에서 확인해 주세요.",
    count: "개"
  },
  en: {
    title: "Green Hell Survival Encyclopedia",
    sub: "Explore survival items and information.",
    search: "Search items...",
    list: "Survival Item Guide",
    all: "All",
    tools: "Tools",
    resources: "Resources",
    plants: "Plants",
    food: "Food",
    building: "Building",
    weapons: "Weapons",
    more: "Details",
    description: "Description",
    crafting: "Crafting",
    location: "Where to find",
    note: "Information",
    empty: "No results found.",
    back: "Back to list",
    verify: "Exact recipes and locations may vary by game version and progress. Check in the game.",
    count: "items"
  },
  ja: {
    title: "Green Hell サバイバル図鑑",
    sub: "サバイバルアイテムと情報を調べましょう。",
    search: "アイテムを検索...",
    list: "サバイバルアイテム",
    all: "すべて",
    tools: "道具",
    resources: "資源",
    plants: "植物",
    food: "食べ物",
    building: "建築",
    weapons: "武器",
    more: "詳細",
    description: "アイテムの説明",
    crafting: "クラフト情報",
    location: "入手情報",
    note: "注意",
    empty: "検索結果がありません。",
    back: "一覧に戻る",
    verify: "正確な材料や場所はゲームのバージョンによって異なる場合があります。",
    count: "個"
  },
  zh: {
    title: "Green Hell 生存百科",
    sub: "查找生存物品和游戏信息。",
    search: "搜索物品...",
    list: "生存物品图鉴",
    all: "全部",
    tools: "工具",
    resources: "资源",
    plants: "植物",
    food: "食物",
    building: "建造",
    weapons: "武器",
    more: "详细信息",
    description: "物品说明",
    crafting: "制作信息",
    location: "获取信息",
    note: "注意事项",
    empty: "没有找到结果。",
    back: "返回列表",
    verify: "准确材料和地点可能因游戏版本而异，请在游戏中确认。",
    count: "个"
  }
};

/* -------------------------
   ITEM DATABASE
------------------------- */

const data = [

  /* ORIGINAL ITEMS */

  {
    id: "stick",
    cat: "resources",
    emoji: "🪵",
    name: {
      ko: "막대기",
      en: "Stick",
      ja: "棒",
      zh: "木棍"
    },
    desc: {
      ko: "다양한 제작과 건축에 활용되는 기본 자원입니다.",
      en: "A basic resource used for crafting and building.",
      ja: "クラフトや建築に使う基本的な資源です。",
      zh: "用于制作和建造的基础资源。"
    }
  },

  {
    id: "stone",
    cat: "resources",
    emoji: "🪨",
    name: {
      ko: "돌",
      en: "Stone",
      ja: "石",
      zh: "石头"
    },
    desc: {
      ko: "여러 도구를 만드는 데 사용하는 기본 자원입니다.",
      en: "A basic resource used to make different tools.",
      ja: "さまざまな道具の材料になる資源です。",
      zh: "用于制作各种工具的基础资源。"
    }
  },

  {
    id: "stone-blade",
    cat: "tools",
    emoji: "🔪",
    name: {
      ko: "돌 칼날",
      en: "Stone Blade",
      ja: "石の刃",
      zh: "石刀刃"
    },
    desc: {
      ko: "돌을 가공해 만드는 기본적인 도구입니다.",
      en: "A basic tool made by processing stone.",
      ja: "石を加工して作る基本的な道具です。",
      zh: "通过加工石头制作的基础工具。"
    }
  },

  {
    id: "small-fire",
    cat: "building",
    emoji: "🔥",
    name: {
      ko: "작은 불",
      en: "Small Fire",
      ja: "小さな火",
      zh: "小型火堆"
    },
    desc: {
      ko: "요리와 불을 이용한 생존 활동에 사용됩니다.",
      en: "Used for cooking and other survival activities.",
      ja: "料理などのサバイバル活動に使います。",
      zh: "用于烹饪等生存活动。"
    }
  },

  /* TOOLS */

  {
    id: "fishing-rod",
    cat: "tools",
    emoji: "🎣",
    name: {
      ko: "낚싯대",
      en: "Fishing Rod",
      ja: "釣り竿",
      zh: "钓鱼竿"
    },
    desc: {
      ko: "물고기를 잡을 때 사용하는 도구입니다.",
      en: "A tool used for fishing.",
      ja: "魚を釣るための道具です。",
      zh: "用于钓鱼的工具。"
    }
  },

  {
    id: "bamboo-fishing-rod",
    cat: "tools",
    emoji: "🎣",
    name: {
      ko: "대나무 낚싯대",
      en: "Bamboo Fishing Rod",
      ja: "竹の釣り竿",
      zh: "竹制钓鱼竿"
    },
    desc: {
      ko: "대나무를 활용한 낚싯대입니다.",
      en: "A fishing rod made using bamboo.",
      ja: "竹を利用した釣り竿です。",
      zh: "使用竹子制作的钓鱼竿。"
    }
  },

  {
    id: "fish-hook",
    cat: "tools",
    emoji: "🪝",
    name: {
      ko: "낚시 바늘",
      en: "Fish Hook",
      ja: "釣り針",
      zh: "鱼钩"
    },
    desc: {
      ko: "낚시를 할 때 사용하는 부품입니다.",
      en: "A component used for fishing.",
      ja: "釣りに使う部品です。",
      zh: "用于钓鱼的部件。"
    }
  },

  {
    id: "bone-hook",
    cat: "tools",
    emoji: "🪝",
    name: {
      ko: "뼈 낚시 바늘",
      en: "Bone Hook",
      ja: "骨の釣り針",
      zh: "骨制鱼钩"
    },
    desc: {
      ko: "뼈를 활용한 낚시 바늘입니다.",
      en: "A fishing hook made using bone.",
      ja: "骨を利用した釣り針です。",
      zh: "利用骨头制作的鱼钩。"
    }
  },

  {
    id: "hand-drill",
    cat: "tools",
    emoji: "🪵",
    name: {
      ko: "손 비빔식 불 피우개",
      en: "Hand Drill",
      ja: "ハンドドリル",
      zh: "手摇钻"
    },
    desc: {
      ko: "불씨를 만드는 데 사용하는 도구입니다.",
      en: "A tool used to create an ember.",
      ja: "火種を作るための道具です。",
      zh: "用于产生火种的工具。"
    }
  },

  {
    id: "hand-drill-plank",
    cat: "tools",
    emoji: "🪵",
    name: {
      ko: "판자 불 피우개",
      en: "Hand Drill Plank",
      ja: "板のハンドドリル",
      zh: "木板手摇钻"
    },
    desc: {
      ko: "판자를 이용하는 불 피우기 도구입니다.",
      en: "A fire-starting tool using a plank.",
      ja: "板を使う火起こし道具です。",
      zh: "使用木板的生火工具。"
    }
  },

  {
    id: "tribal-firestarter",
    cat: "tools",
    emoji: "🔥",
    name: {
      ko: "부족민 불 피우개",
      en: "Tribal Firestarter",
      ja: "部族の火起こし道具",
      zh: "部落生火工具"
    },
    desc: {
      ko: "게임에 등장하는 불 피우기 도구입니다.",
      en: "A fire-starting tool in the game.",
      ja: "ゲームに登場する火起こし道具です。",
      zh: "游戏中出现的生火工具。"
    }
  },

  {
    id: "torch",
    cat: "tools",
    emoji: "🔥",
    name: {
      ko: "횃불",
      en: "Torch",
      ja: "たいまつ",
      zh: "火把"
    },
    desc: {
      ko: "주변을 밝히는 휴대용 광원입니다.",
      en: "A portable light source.",
      ja: "周囲を照らす携帯用の明かりです。",
      zh: "用于照亮周围的便携光源。"
    }
  },

  {
    id: "bamboo-torch",
    cat: "tools",
    emoji: "🎋",
    name: {
      ko: "대나무 횃불",
      en: "Bamboo Torch",
      ja: "竹のたいまつ",
      zh: "竹火把"
    },
    desc: {
      ko: "대나무를 활용한 광원입니다.",
      en: "A light source made using bamboo.",
      ja: "竹を利用した明かりです。",
      zh: "使用竹子制作的光源。"
    }
  },

  {
    id: "coconut-bidon",
    cat: "tools",
    emoji: "🥥",
    name: {
      ko: "코코넛 물통",
      en: "Coconut Bidon",
      ja: "ココナッツ水筒",
      zh: "椰子水壶"
    },
    desc: {
      ko: "물을 담아 운반하는 용기입니다.",
      en: "A container for carrying water.",
      ja: "水を入れて運ぶ容器です。",
      zh: "用于装水和携带水的容器。"
    }
  },

  {
    id: "bidon",
    cat: "tools",
    emoji: "🫙",
    name: {
      ko: "물통",
      en: "Bidon",
      ja: "水筒",
      zh: "水壶"
    },
    desc: {
      ko: "물을 보관하고 운반하는 용기입니다.",
      en: "A container for storing and carrying water.",
      ja: "水を保存して運ぶ容器です。",
      zh: "用于储存和携带水的容器。"
    }
  },

  {
    id: "coconut-bowl",
    cat: "tools",
    emoji: "🥥",
    name: {
      ko: "코코넛 그릇",
      en: "Coconut Bowl",
      ja: "ココナッツの器",
      zh: "椰子碗"
    },
    desc: {
      ko: "물을 모으거나 재료를 담는 그릇입니다.",
      en: "A bowl for collecting water or holding ingredients.",
      ja: "水を集めたり材料を入れたりする器です。",
      zh: "用于收集水或盛放材料的碗。"
    }
  },

  {
    id: "bamboo-bowl",
    cat: "tools",
    emoji: "🎋",
    name: {
      ko: "대나무 그릇",
      en: "Bamboo Bowl",
      ja: "竹の器",
      zh: "竹碗"
    },
    desc: {
      ko: "대나무로 만든 그릇입니다.",
      en: "A bowl made from bamboo.",
      ja: "竹で作られた器です。",
      zh: "用竹子制作的碗。"
    }
  },

  {
    id: "wooden-spoon",
    cat: "tools",
    emoji: "🥄",
    name: {
      ko: "나무 숟가락",
      en: "Wooden Spoon",
      ja: "木のスプーン",
      zh: "木勺"
    },
    desc: {
      ko: "음식과 재료를 다룰 때 사용하는 도구입니다.",
      en: "A utensil for handling food and ingredients.",
      ja: "食べ物や材料を扱う道具です。",
      zh: "用于处理食物和材料的器具。"
    }
  },

  /* RESOURCES */

  {
    id: "long-stick",
    cat: "resources",
    emoji: "🌳",
    name: {
      ko: "긴 막대기",
      en: "Long Stick",
      ja: "長い棒",
      zh: "长木棍"
    },
    desc: {
      ko: "여러 제작과 건축에 활용되는 긴 자원입니다.",
      en: "A long resource used in crafting and building.",
      ja: "クラフトや建築に使う長い資源です。",
      zh: "用于制作和建造的长型资源。"
    }
  },

  {
    id: "rope",
    cat: "resources",
    emoji: "🪢",
    name: {
      ko: "밧줄",
      en: "Rope",
      ja: "ロープ",
      zh: "绳子"
    },
    desc: {
      ko: "다양한 제작과 건축에 활용되는 재료입니다.",
      en: "A material used in many crafting and building tasks.",
      ja: "さまざまなクラフトや建築に使う材料です。",
      zh: "用于多种制作和建造活动的材料。"
    }
  },

  {
    id: "feather",
    cat: "resources",
    emoji: "🪶",
    name: {
      ko: "깃털",
      en: "Feather",
      ja: "羽",
      zh: "羽毛"
    },
    desc: {
      ko: "정글에서 얻을 수 있는 자연 재료입니다.",
      en: "A natural material found in the jungle.",
      ja: "ジャングルで見つかる自然素材です。",
      zh: "在丛林中可以找到的天然材料。"
    }
  },

  {
    id: "bone",
    cat: "resources",
    emoji: "🦴",
    name: {
      ko: "뼈",
      en: "Bone",
      ja: "骨",
      zh: "骨头"
    },
    desc: {
      ko: "일부 제작에 활용할 수 있는 재료입니다.",
      en: "A material used in certain crafting recipes.",
      ja: "一部のクラフトに使う材料です。",
      zh: "可用于部分制作配方的材料。"
    }
  },

  {
    id: "ash",
    cat: "resources",
    emoji: "灰",
    name: {
      ko: "재",
      en: "Ash",
      ja: "灰",
      zh: "灰烬"
    },
    desc: {
      ko: "불을 사용한 뒤 얻을 수 있는 자원입니다.",
      en: "A resource obtained after using a fire.",
      ja: "火を使った後に得られる資源です。",
      zh: "使用火堆后可以获得的资源。"
    }
  },

  {
    id: "charcoal",
    cat: "resources",
    emoji: "⚫",
    name: {
      ko: "숯",
      en: "Charcoal",
      ja: "木炭",
      zh: "木炭"
    },
    desc: {
      ko: "불과 관련된 활동에서 얻을 수 있는 자원입니다.",
      en: "A resource associated with fire-related activities.",
      ja: "火に関係する活動で得られる資源です。",
      zh: "与火相关活动有关的资源。"
    }
  },

  {
    id: "bamboo",
    cat: "resources",
    emoji: "🎋",
    name: {
      ko: "대나무",
      en: "Bamboo",
      ja: "竹",
      zh: "竹子"
    },
    desc: {
      ko: "도구와 건축물에 활용되는 식물 자원입니다.",
      en: "A plant resource used for tools and structures.",
      ja: "道具や建築に使う植物資源です。",
      zh: "用于制作工具和建筑的植物资源。"
    }
  },

  /* PLANTS */

  {
    id: "banana",
    cat: "plants",
    emoji: "🍌",
    name: {
      ko: "바나나",
      en: "Banana",
      ja: "バナナ",
      zh: "香蕉"
    },
    desc: {
      ko: "정글에서 찾을 수 있는 열매입니다.",
      en: "A fruit that can be found in the jungle.",
      ja: "ジャングルで見つかる果物です。",
      zh: "可以在丛林中找到的水果。"
    }
  },

  {
    id: "coconut",
    cat: "plants",
    emoji: "🥥",
    name: {
      ko: "코코넛",
      en: "Coconut",
      ja: "ココナッツ",
      zh: "椰子"
    },
    desc: {
      ko: "음식과 여러 용도로 활용할 수 있는 열매입니다.",
      en: "A fruit with several possible uses.",
      ja: "食べ物やさまざまな用途に使える果物です。",
      zh: "可以用于食物和其他用途的果实。"
    }
  },

  {
    id: "mushroom",
    cat: "plants",
    emoji: "🍄",
    name: {
      ko: "버섯",
      en: "Mushroom",
      ja: "キノコ",
      zh: "蘑菇"
    },
    desc: {
      ko: "정글에서 발견할 수 있는 버섯입니다. 종류를 확인하세요.",
      en: "A mushroom found in the jungle. Check its type.",
      ja: "ジャングルで見つかるキノコです。種類を確認してください。",
      zh: "在丛林中发现的蘑菇，请确认种类。"
    }
  },

  {
    id: "unknown-herb",
    cat: "plants",
    emoji: "🌿",
    name: {
      ko: "야생 식물",
      en: "Wild Plant",
      ja: "野生植物",
      zh: "野生植物"
    },
    desc: {
      ko: "정글에서 발견되는 식물입니다. 효과는 종류에 따라 다릅니다.",
      en: "A plant found in the jungle. Effects depend on the species.",
      ja: "ジャングルで見つかる植物です。効果は種類によって異なります。",
      zh: "在丛林中发现的植物，效果取决于种类。"
    }
  },

  {
    id: "flower",
    cat: "plants",
    emoji: "🌺",
    name: {
      ko: "꽃",
      en: "Flower",
      ja: "花",
      zh: "花"
    },
    desc: {
      ko: "정글 환경에서 볼 수 있는 식물입니다.",
      en: "A plant found in the jungle environment.",
      ja: "ジャングルの環境で見られる植物です。",
      zh: "丛林环境中可以看到的植物。"
    }
  },

  /* FOOD */

  {
    id: "fish",
    cat: "food",
    emoji: "🐟",
    name: {
      ko: "물고기",
      en: "Fish",
      ja: "魚",
      zh: "鱼"
    },
    desc: {
      ko: "강과 물가에서 얻을 수 있는 식량입니다.",
      en: "A food source found in rivers and waters.",
      ja: "川や水辺で得られる食料です。",
      zh: "可以在河流和水边获得的食物。"
    }
  },

  {
    id: "cooked-fish",
    cat: "food",
    emoji: "🍽️",
    name: {
      ko: "구운 생선",
      en: "Cooked Fish",
      ja: "焼き魚",
      zh: "烤鱼"
    },
    desc: {
      ko: "생선을 조리한 음식입니다.",
      en: "Fish prepared by cooking.",
      ja: "魚を調理した食べ物です。",
      zh: "经过烹饪的鱼类食物。"
    }
  },

  {
    id: "cooked-meat",
    cat: "food",
    emoji: "🍖",
    name: {
      ko: "구운 고기",
      en: "Cooked Meat",
      ja: "焼いた肉",
      zh: "熟肉"
    },
    desc: {
      ko: "고기를 조리한 음식입니다.",
      en: "Meat prepared by cooking.",
      ja: "肉を調理した食べ物です。",
      zh: "经过烹饪的肉类食物。"
    }
  },

  {
    id: "coconut-water",
    cat: "food",
    emoji: "🥥",
    name: {
      ko: "코코넛 물",
      en: "Coconut Water",
      ja: "ココナッツウォーター",
      zh: "椰子水"
    },
    desc: {
      ko: "코코넛에서 얻는 음료입니다.",
      en: "A drink obtained from a coconut.",
      ja: "ココナッツから得られる飲み物です。",
      zh: "从椰子中获得的饮品。"
    }
  },

  /* BUILDING */

  {
    id: "shelter",
    cat: "building",
    emoji: "🏕️",
    name: {
      ko: "대피처",
      en: "Shelter",
      ja: "シェルター",
      zh: "庇护所"
    },
    desc: {
      ko: "정글에서 휴식을 취하고 몸을 보호하는 장소입니다.",
      en: "A place to rest and protect yourself in the jungle.",
      ja: "ジャングルで休息し身を守る場所です。",
      zh: "在丛林中休息和保护自己的地方。"
    }
  },

  {
    id: "bed",
    cat: "building",
    emoji: "🛏️",
    name: {
      ko: "침대",
      en: "Bed",
      ja: "ベッド",
      zh: "床"
    },
    desc: {
      ko: "휴식과 수면에 사용하는 구조물입니다.",
      en: "A structure used for resting and sleeping.",
      ja: "休息や睡眠に使う構造物です。",
      zh: "用于休息和睡眠的建筑物。"
    }
  },

  {
    id: "campfire",
    cat: "building",
    emoji: "🔥",
    name: {
      ko: "모닥불",
      en: "Campfire",
      ja: "キャンプファイヤー",
      zh: "营火"
    },
    desc: {
      ko: "야외에서 불을 사용하는 생존 시설입니다.",
      en: "An outdoor fire structure for survival.",
      ja: "屋外で火を使うための施設です。",
      zh: "用于户外生存的火堆设施。"
    }
  },

  {
    id: "water-collector",
    cat: "building",
    emoji: "💧",
    name: {
      ko: "물 수집 시설",
      en: "Water Collector",
      ja: "集水設備",
      zh: "集水器"
    },
    desc: {
      ko: "물을 모으는 데 사용하는 시설입니다.",
      en: "A structure used to collect water.",
      ja: "水を集めるための設備です。",
      zh: "用于收集水的设施。"
    }
  },

  {
    id: "storage",
    cat: "building",
    emoji: "📦",
    name: {
      ko: "보관 시설",
      en: "Storage",
      ja: "収納設備",
      zh: "储存设施"
    },
    desc: {
      ko: "아이템을 정리하고 보관하는 시설입니다.",
      en: "A structure for organizing and storing items.",
      ja: "アイテムを整理して保管する設備です。",
      zh: "用于整理和储存物品的设施。"
    }
  }

];

/* -------------------------
   APP STATE
------------------------- */

let lang = "ko";
let category = "all";
let selectedItem = null;

/* -------------------------
   DOM HELPERS
------------------------- */

const $ = selector => document.querySelector(selector);

const safeText = value =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

function itemName(item) {
  return item.name[lang] || item.name.ko;
}

function itemDescription(item) {
  return item.desc[lang] || item.desc.ko;
}

/* -------------------------
   CATEGORY BUTTONS
------------------------- */

function renderCategories() {
  const w = words[lang];

  const categories = [
    "all",
    "tools",
    "resources",
    "plants",
    "food",
    "building",
    "weapons"
  ];

  $("#categories").innerHTML = categories.map(key => `
    <button
      type="button"
      data-cat="${key}"
      class="${category === key ? "active" : ""}">
      ${safeText(w[key])}
    </button>
  `).join("");
}

/* -------------------------
   ITEM LIST
------------------------- */

function renderItems() {
  const w = words[lang];
  const query = $("#search").value.trim().toLowerCase();

  const filtered = data.filter(item => {
    const matchesCategory =
      category === "all" || item.cat === category;

    const searchText = [
      item.name.ko,
      item.name.en,
      item.name.ja,
      item.name.zh,
      item.desc.ko,
      item.desc.en,
      item.desc.ja,
      item.desc.zh
    ].join(" ").toLowerCase();

    const matchesSearch = searchText.includes(query);

    return matchesCategory && matchesSearch;
  });

  $("#count").textContent =
    `${filtered.length} ${w.count}`;

  if (filtered.length === 0) {
    $("#items").innerHTML = `
      <p class="empty">${safeText(w.empty)}</p>
    `;
    return;
  }

  $("#items").innerHTML = filtered.map(item => `
    <article class="item" data-item="${item.id}">
      <div class="emoji">${item.emoji}</div>

      <h3>${safeText(itemName(item))}</h3>

      <p>${safeText(itemDescription(item))}</p>

      <button
        type="button"
        data-id="${item.id}">
        ${safeText(w.more)} →
      </button>
    </article>
  `).join("");
}

/* -------------------------
   DETAIL VIEW
------------------------- */

function showDetail(id) {
  const item = data.find(entry => entry.id === id);

  if (!item) return;

  selectedItem = id;

  const w = words[lang];

  $("#detail").innerHTML = `
    <div class="detail-content">

      <div class="detail-emoji">
        ${item.emoji}
      </div>

      <h2>${safeText(itemName(item))}</h2>

      <h3>${safeText(w.description)}</h3>

      <p>${safeText(itemDescription(item))}</p>

      <h3>${safeText(w.crafting)}</h3>

      <p>${safeText(w.verify)}</p>

      <h3>${safeText(w.location)}</h3>

      <p>${safeText(w.verify)}</p>

      <h3>${safeText(w.note)}</h3>

      <p>
        Green Hell Wiki Fan Project
      </p>

      <button id="backButton" type="button">
        ← ${safeText(w.back)}
      </button>

    </div>
  `;

  $("#detail").classList.remove("hidden");

  $("#backButton").addEventListener("click", () => {
    selectedItem = null;
    $("#detail").classList.add("hidden");
  });

  $("#detail").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

/* -------------------------
   LANGUAGE
------------------------- */

function renderLanguage() {
  const w = words[lang];

  $("#heroTitle").textContent = w.title;
  $("#heroText").textContent = w.sub;
  $("#search").placeholder = w.search;
  $("#listTitle").textContent = w.list;
}

/* -------------------------
   MAIN RENDER
------------------------- */

function render() {
  renderLanguage();
  renderCategories();
  renderItems();

  if (selectedItem) {
    showDetail(selectedItem);
  }
}

/* -------------------------
   EVENTS
------------------------- */

$("#categories").addEventListener("click", event => {
  const button = event.target.closest("[data-cat]");

  if (!button) return;

  category = button.dataset.cat;

  render();
});

$("#items").addEventListener("click", event => {
  const button = event.target.closest("[data-id]");

  if (!button) return;

  showDetail(button.dataset.id);
});

$("#search").addEventListener("input", () => {
  renderItems();
});

$("#language").addEventListener("change", event => {
  const nextLanguage = event.target.value;

  if (!words[nextLanguage]) return;

  lang = nextLanguage;

  render();
});

/* -------------------------
   INITIALIZE
------------------------- */

function initializeWiki() {
  if (
    !$("#heroTitle") ||
    !$("#heroText") ||
    !$("#search") ||
    !$("#listTitle") ||
    !$("#categories") ||
    !$("#count") ||
    !$("#items") ||
    !$("#detail") ||
    !$("#language")
  ) {
    console.error(
      "GREEN HELL WIKI: Required HTML elements are missing."
    );
    return;
  }

  render();

  console.log("GREEN HELL WIKI loaded!");
  console.log("Items:", data.length);
}

initializeWiki();

/* -------------------------
   SERVICE WORKER
------------------------- */

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .catch(error => {
        console.warn(
          "Service worker registration failed:",
          error
        );
      });
  });
}


/* BASIC WEAPONS AND TOOLS */

["stone-axe","tools","🪓",
 "돌도끼","Stone Axe","石の斧","石斧",
 "나무와 자원을 다루는 기본 도구입니다.",
 "A basic tool for working with wood and resources."],

["axe","tools","🪓",
 "도끼","Axe","斧","斧",
 "나무와 자원을 다루는 도구입니다.",
 "A tool for working with wood and resources."],

["spear","weapons","🔱",
 "창","Spear","槍","长矛",
 "게임에 등장하는 기본 무기입니다.",
 "A basic weapon found in the game."],

["bamboo-spear","weapons","🎋",
 "대나무 창","Bamboo Spear","竹の槍","竹矛",
 "대나무를 활용한 창입니다.",
 "A spear made using bamboo."],

["bow","weapons","🏹",
 "활","Bow","弓","弓",
 "게임에 등장하는 원거리 무기입니다.",
 "A ranged weapon found in the game."],

["pickaxe","tools","⛏️",
 "곡괭이","Pickaxe","つるはし","镐",
 "채집과 자원 작업에 관련된 도구입니다.",
 "A tool associated with gathering and resources."],

["knife","tools","🔪",
 "칼","Knife","ナイフ","刀",
 "다양한 생존 활동에 사용하는 도구입니다.",
 "A tool used for various survival activities."],

["stone-spear","weapons","🔱",
 "돌 창","Stone Spear","石の槍","石矛",
 "돌을 활용한 창입니다.",
 "A spear made using stone."]
.map(x => ({
 id:x[0],
 cat:x[1],
 emoji:x[2],
 name:{
  ko:x[3],en:x[4],ja:x[5],zh:x[6]
 },
 desc:{
  ko:x[7],en:x[8],ja:x[7],zh:x[8]
 }
}))
