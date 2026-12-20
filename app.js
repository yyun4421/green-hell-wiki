
"use strict";

/* ==========================================
   GREEN HELL WIKI 3.0
   4 Languages + Survival Guide + Item Database
   ========================================== */

const LANG = {
 ko: {
  title:"GREEN HELL WIKI",
  subtitle:"정글에서 살아남기 위한 생존 백과사전",
  home:"홈", guide:"생존 가이드", items:"아이템 도감",
  search:"아이템 검색...", all:"전체", tools:"도구",
  resources:"자원", plants:"식물", food:"음식",
  building:"건축", read:"읽어보기", back:"뒤로 가기",
  description:"설명", recipe:"제작 정보", location:"획득 정보",
  notice:"게임 버전과 모드에 따라 정보가 달라질 수 있습니다.",
  empty:"검색 결과가 없습니다.",
  count:"등록된 아이템",
  steps:"생존 단계", tip:"생존 팁",
  guides:[
   {title:"정글에 처음 도착했다면",intro:"처음에는 주변을 살피고 기본적인 생존 준비부터 시작하세요.",
    steps:["주변 환경과 이동 경로를 살펴봅니다.","기본 자원을 찾아봅니다.","물을 확보할 방법을 확인합니다.","음식과 영양 상태를 확인합니다.","휴식할 장소를 준비합니다."],
    tip:"처음부터 먼 곳으로 이동하지 말고 주변 환경부터 익혀 보세요."},
   {title:"물 관리",intro:"물은 생존에 중요한 요소입니다.",
    steps:["물을 얻을 수 있는 장소를 확인합니다.","물을 담을 용기를 준비합니다.","게임 속 물 상태 표시를 확인합니다.","게임에서 안내하는 물 처리 방법을 확인합니다."],
    tip:"물의 상태와 캐릭터의 수분 상태를 함께 살펴보세요."},
   {title:"음식과 영양 관리",intro:"음식 종류에 따라 영양 상태가 달라집니다.",
    steps:["주변에서 얻을 수 있는 식량을 확인합니다.","식물과 열매의 종류를 구분합니다.","음식의 상태와 섭취 가능 여부를 확인합니다.","조리할 수 있는 음식은 조리 정보를 확인합니다.","영양 상태를 주기적으로 확인합니다."],
    tip:"정체를 알 수 없는 식물은 게임 속 도감과 정보를 먼저 확인하세요."},
   {title:"질병과 상태 관리",intro:"캐릭터의 상태 표시를 자주 확인하세요.",
    steps:["상태 메뉴에서 이상 상태를 확인합니다.","상태에 맞는 게임 내 치료 아이템을 살펴봅니다.","상처나 질병의 표시가 사라지는지 확인합니다.","수면과 영양 상태도 함께 관리합니다."],
    tip:"이 항목은 게임 속 시스템 설명이며 현실의 의료 조언이 아닙니다."},
   {title:"첫 번째 거점 만들기",intro:"탐험 중 돌아와 쉴 수 있는 장소를 준비하세요.",
    steps:["주변 환경을 확인하고 위치를 정합니다.","건축 메뉴에서 필요한 재료를 확인합니다.","기본적인 휴식 공간을 만듭니다.","보관과 물 관리 시설을 추가합니다.","필요에 따라 거점을 확장합니다."],
    tip:"처음에는 작은 거점부터 시작해도 충분합니다."},
   {title:"탐험 준비",intro:"탐험을 떠나기 전 현재 상태와 준비물을 확인하세요.",
    steps:["지도와 현재 위치를 확인합니다.","음식과 물 상태를 점검합니다.","필요한 도구와 재료를 확인합니다.","목적지와 이동 경로를 살펴봅니다.","돌아올 길을 기억해 둡니다."],
    tip:"탐험 중에는 지도와 현재 위치를 자주 확인하세요."},
   {title:"농사와 식물 관리",intro:"일부 식물은 씨앗이나 재료를 활용해 재배할 수 있습니다.",
    steps:["재배할 수 있는 식물인지 확인합니다.","씨앗이나 재배 재료를 준비합니다.","화분과 재배 공간을 확인합니다.","식물의 성장 상태를 살펴봅니다.","수확할 수 있는 시기를 확인합니다."],
    tip:"식물마다 재배 방식과 성장 조건이 다를 수 있습니다."}
  ]
 },
 en:{
  title:"GREEN HELL WIKI",subtitle:"A survival encyclopedia for the jungle",
  home:"Home",guide:"Survival Guide",items:"Item Encyclopedia",
  search:"Search items...",all:"All",tools:"Tools",resources:"Resources",
  plants:"Plants",food:"Food",building:"Building",read:"Read",
  back:"Back",description:"Description",recipe:"Crafting information",
  location:"Where to find",notice:"Information may vary by game version or mods.",
  empty:"No results found.",count:"Registered items",
  steps:"Survival steps",tip:"Survival tip",
  guides:[
   {title:"Your first moments in the jungle",intro:"Start by learning about your surroundings.",
    steps:["Look around and check nearby paths.","Find basic resources.","Check ways to obtain water.","Review food and nutrition.","Prepare a resting place."],
    tip:"Learn your surroundings before travelling far."},
   {title:"Water management",intro:"Water is an important part of survival.",
    steps:["Check available water sources.","Prepare a suitable container.","Check the in-game water status.","Review the in-game water treatment information."],
    tip:"Monitor both water quality and hydration."},
   {title:"Food and nutrition",intro:"Different foods affect nutrition in different ways.",
    steps:["Look for available food.","Identify plants and fruits.","Check food condition and edibility.","Review cooking information.","Monitor nutrition."],
    tip:"Check the in-game guide before eating unidentified plants."},
   {title:"Health and conditions",intro:"Check your character's condition regularly.",
    steps:["Review the status menu.","Check in-game treatment items.","Watch whether status indicators disappear.","Manage sleep and nutrition too."],
    tip:"This describes game mechanics, not real-world medical advice."},
   {title:"Building your first base",intro:"Prepare a place to return to and rest.",
    steps:["Choose a suitable location.","Check required building materials.","Prepare a basic resting area.","Add storage and water facilities.","Expand when needed."],
    tip:"A small base is enough to get started."},
   {title:"Preparing for exploration",intro:"Check your condition and supplies before travelling.",
    steps:["Check your map and position.","Review food and water.","Check necessary tools and materials.","Review your destination and route.","Remember your return path."],
    tip:"Check your map and position regularly."},
   {title:"Farming and plant care",intro:"Some plants can be grown using seeds and materials.",
    steps:["Check whether a plant can be grown.","Prepare seeds or planting materials.","Check planters and growing areas.","Monitor plant growth.","Check when harvesting is possible."],
    tip:"Growing conditions vary between plants."}
  ]
 },
 ja:{
  title:"GREEN HELL WIKI",subtitle:"ジャングルで生き抜くためのサバイバル図鑑",
  home:"ホーム",guide:"サバイバルガイド",items:"アイテム図鑑",
  search:"アイテムを検索...",all:"すべて",tools:"道具",
  resources:"資源",plants:"植物",food:"食べ物",building:"建築",
  read:"読む",back:"戻る",description:"説明",recipe:"クラフト情報",
  location:"入手情報",notice:"情報はゲームのバージョンやMODによって異なる場合があります。",
  empty:"検索結果がありません。",count:"登録アイテム数",
  steps:"サバイバル手順",tip:"サバイバルのヒント",
  guides:[
   {title:"ジャングルに到着したら",intro:"まず周囲の環境を確認しましょう。",
    steps:["周囲や道を確認します。","基本的な資源を探します。","水の確保方法を確認します。","食べ物と栄養状態を確認します。","休める場所を準備します。"],tip:"遠くへ行く前に周囲を覚えましょう。"},
   {title:"水の管理",intro:"水はサバイバルに重要です。",
    steps:["水源を確認します。","容器を準備します。","ゲーム内の水の状態を確認します。","ゲーム内の処理方法を確認します。"],tip:"水の状態と水分状態を確認しましょう。"},
   {title:"食べ物と栄養",intro:"食べ物によって栄養状態が変わります。",
    steps:["食料を探します。","植物や果物を見分けます。","食べ物の状態を確認します。","調理情報を確認します。","栄養状態を確認します。"],tip:"知らない植物はゲーム内の情報を確認しましょう。"},
   {title:"健康状態の管理",intro:"キャラクターの状態を定期的に確認しましょう。",
    steps:["ステータスメニューを確認します。","ゲーム内の治療アイテムを確認します。","状態表示の変化を確認します。","睡眠と栄養も管理します。"],tip:"これはゲーム内の仕組みの説明です。"},
   {title:"最初の拠点",intro:"休める場所を準備しましょう。",
    steps:["場所を選びます。","必要な材料を確認します。","休憩場所を準備します。","収納や水の設備を追加します。","必要に応じて拠点を広げます。"],tip:"小さな拠点から始めましょう。"},
   {title:"探検の準備",intro:"出発前に状態と持ち物を確認しましょう。",
    steps:["地図と位置を確認します。","食料と水を確認します。","必要な道具を確認します。","目的地とルートを確認します。","帰り道を覚えておきます。"],tip:"地図と現在地を定期的に確認しましょう。"},
   {title:"農業と植物の管理",intro:"一部の植物は種や材料を使って育てられます。",
    steps:["栽培できる植物か確認します。","種や材料を準備します。","プランターを確認します。","成長状態を確認します。","収穫時期を確認します。"],tip:"植物によって育て方が異なります。"}
  ]
 },
 zh:{
  title:"GREEN HELL WIKI",subtitle:"丛林生存百科",
  home:"首页",guide:"生存指南",items:"物品图鉴",
  search:"搜索物品...",all:"全部",tools:"工具",resources:"资源",
  plants:"植物",food:"食物",building:"建造",read:"阅读",
  back:"返回",description:"说明",recipe:"制作信息",
  location:"获取信息",notice:"信息可能因游戏版本或模组而异。",
  empty:"没有找到结果。",count:"已收录物品",
  steps:"生存步骤",tip:"生存提示",
  guides:[
   {title:"刚到丛林怎么办？",intro:"首先了解周围环境。",
    steps:["观察周围环境和道路。","寻找基础资源。","确认获取水的方法。","检查食物和营养状态。","准备休息地点。"],tip:"先熟悉周围环境，再进行远距离探索。"},
   {title:"水资源管理",intro:"水是生存的重要因素。",
    steps:["确认水源。","准备合适的容器。","检查游戏中的水质状态。","查看游戏内的处理方法。"],tip:"同时关注水质和角色的水分状态。"},
   {title:"食物与营养",intro:"不同食物会影响不同的营养状态。",
    steps:["寻找食物。","识别植物和果实。","确认食物状态。","查看烹饪信息。","检查营养状态。"],tip:"不要食用无法识别的植物。"},
   {title:"健康状态管理",intro:"定期检查角色的状态。",
    steps:["查看状态菜单。","查看游戏内的治疗物品。","观察状态图标变化。","同时管理睡眠和营养。"],tip:"本节介绍的是游戏机制。"},
   {title:"建造第一个基地",intro:"准备一个可以返回和休息的地方。",
    steps:["选择合适的位置。","检查所需材料。","准备休息区域。","增加储存和供水设施。","按需扩建基地。"],tip:"从小型基地开始。"},
   {title:"探索准备",intro:"出发前检查状态和物品。",
    steps:["查看地图和位置。","检查食物和水。","确认必要工具。","查看目的地和路线。","记住返回路线。"],tip:"经常查看地图和当前位置。"},
   {title:"种植与植物管理",intro:"部分植物可以使用种子和材料种植。",
    steps:["确认植物是否可以种植。","准备种子或材料。","检查种植区域。","观察植物生长状态。","确认收获时间。"],tip:"不同植物的种植条件可能不同。"}
  ]
 }
};

/* ==========================================
   ITEM DATABASE
   Recipe/location fields are displayed only
   when information is available.
========================================== */

const ITEMS = [
 {
  id:"stick",cat:"resources",emoji:"🪵",
  name:{ko:"막대기",en:"Stick",ja:"棒",zh:"木棍"},
  desc:{ko:"여러 제작과 건축에 사용하는 기본 자원입니다.",en:"A basic resource used in crafting and building."},
  crafting:{ko:"제작 재료로 사용됩니다.",en:"Used as a crafting material."},
  obtaining:{ko:"정글에서 나뭇가지를 통해 얻을 수 있습니다.",en:"Can be obtained from branches in the jungle."}
 },
 {
  id:"small-stick",cat:"resources",emoji:"🌿",
  name:{ko:"작은 막대기",en:"Small Stick",ja:"小さな棒",zh:"小木棍"},
  desc:{ko:"작은 제작 재료로 사용됩니다.",en:"A small material used in crafting."},
  crafting:{ko:"여러 도구의 재료로 사용됩니다.",en:"Used in various crafting recipes."},
  obtaining:{ko:"막대기를 가공해 얻을 수 있습니다.",en:"Can be obtained by processing a stick."}
 },
 {
  id:"long-stick",cat:"resources",emoji:"🌳",
  name:{ko:"긴 막대기",en:"Long Stick",ja:"長い棒",zh:"长木棍"},
  desc:{ko:"건축과 여러 제작에 활용되는 자원입니다.",en:"A resource used in building and crafting."},
  crafting:{ko:"건축 및 제작 재료입니다.",en:"A building and crafting material."},
  obtaining:{ko:"긴 가지를 통해 얻을 수 있습니다.",en:"Can be obtained from long branches."}
 },
 {
  id:"stone",cat:"resources",emoji:"🪨",
  name:{ko:"돌",en:"Stone",ja:"石",zh:"石头"},
  desc:{ko:"기본적인 자연 자원입니다.",en:"A basic natural resource."},
  crafting:{ko:"여러 도구 제작에 사용됩니다.",en:"Used in various tool recipes."},
  obtaining:{ko:"정글의 바닥과 주변 환경에서 찾을 수 있습니다.",en:"Can be found on the ground in the jungle."}
 },
 {
  id:"rope",cat:"resources",emoji:"🪢",
  name:{ko:"밧줄",en:"Rope",ja:"ロープ",zh:"绳子"},
  desc:{ko:"제작과 건축에 사용되는 재료입니다.",en:"A material used in crafting and building."},
  crafting:{ko:"여러 도구와 구조물의 재료입니다.",en:"Used in many tools and structures."},
  obtaining:{ko:"덩굴 등 게임 속 자연 자원에서 얻을 수 있습니다.",en:"Can be obtained from jungle vines."}
 },
 {
  id:"bamboo",cat:"resources",emoji:"🎋",
  name:{ko:"대나무",en:"Bamboo",ja:"竹",zh:"竹子"},
  desc:{ko:"도구와 건축에 활용되는 자원입니다.",en:"A resource used for tools and structures."},
  crafting:{ko:"대나무 재료를 사용하는 제작과 건축에 활용됩니다.",en:"Used in bamboo crafting and building."},
  obtaining:{ko:"대나무가 자라는 지역에서 찾을 수 있습니다.",en:"Found in areas where bamboo grows."}
 },
 {
  id:"feather",cat:"resources",emoji:"🪶",
  name:{ko:"깃털",en:"Feather",ja:"羽",zh:"羽毛"},
  desc:{ko:"정글의 새와 관련된 자연 재료입니다.",en:"A natural resource from jungle birds."},
  crafting:{ko:"일부 제작 재료로 사용됩니다.",en:"Used in some crafting recipes."},
  obtaining:{ko:"새와 관련된 게임 내 자원에서 얻을 수 있습니다.",en:"Obtained from bird-related resources in the game."}
 },
 {
  id:"bone",cat:"resources",emoji:"🦴",
  name:{ko:"뼈",en:"Bone",ja:"骨",zh:"骨头"},
  desc:{ko:"일부 도구와 제작에 사용되는 재료입니다.",en:"A material used in some crafting recipes."},
  crafting:{ko:"일부 제작 재료로 사용됩니다.",en:"Used in some crafting recipes."},
  obtaining:{ko:"게임 속 동물 자원에서 얻을 수 있습니다.",en:"Can be obtained from animal resources in the game."}
 },
 {
  id:"ash",cat:"resources",emoji:"⚫",
  name:{ko:"재",en:"Ash",ja:"灰",zh:"灰烬"},
  desc:{ko:"불과 관련된 제작에 활용되는 자원입니다.",en:"A resource associated with fire-related crafting."},
  crafting:{ko:"일부 치료 아이템과 제작에 사용됩니다.",en:"Used in some dressing and crafting recipes."},
  obtaining:{ko:"게임 속 불을 사용한 뒤 남는 자원에서 얻을 수 있습니다.",en:"Obtained from remains after using fire in the game."}
 },
 {
  id:"coconut",cat:"plants",emoji:"🥥",
  name:{ko:"코코넛",en:"Coconut",ja:"ココナッツ",zh:"椰子"},
  desc:{ko:"음식과 여러 도구의 재료로 활용할 수 있습니다.",en:"Can be used as food and as a crafting material."},
  crafting:{ko:"코코넛 물통 등의 재료로 사용됩니다.",en:"Used in items such as the Coconut Bidon."},
  obtaining:{ko:"정글의 코코넛 나무 주변에서 찾을 수 있습니다.",en:"Found around coconut trees in the jungle."}
 },
 {
  id:"coconut-bowl",cat:"tools",emoji:"🥥",
  name:{ko:"코코넛 그릇",en:"Coconut Bowl",ja:"ココナッツの器",zh:"椰子碗"},
  desc:{ko:"물을 담거나 조리에 활용할 수 있는 그릇입니다.",en:"A bowl used for holding water and cooking."},
  crafting:{ko:"코코넛을 수확해 얻는 껍질을 활용합니다.",en:"Uses shells obtained from a coconut."},
  obtaining:{ko:"코코넛을 수확하거나 먹은 뒤 남는 껍질을 확인하세요.",en:"Check the shells left after harvesting or eating a coconut."}
 },
 {
  id:"coconut-bidon",cat:"tools",emoji:"🍶",
  name:{ko:"코코넛 물통",en:"Coconut Bidon",ja:"ココナッツ水筒",zh:"椰子水壶"},
  desc:{ko:"물을 담아 이동할 수 있는 휴대용 용기입니다.",en:"A portable container for carrying water."},
  crafting:{ko:"마실 수 있는 코코넛 + 밧줄",en:"Drinkable Coconut + Rope"},
  obtaining:{ko:"필요한 재료를 조합해 제작합니다.",en:"Craft it by combining the required materials."}
 },
 {
  id:"hand-drill",cat:"tools",emoji:"🪵",
  name:{ko:"손 드릴",en:"Hand Drill",ja:"ハンドドリル",zh:"手摇钻"},
  desc:{ko:"게임에서 불을 피우는 데 사용하는 도구입니다.",en:"A tool used to start a fire in the game."},
  crafting:{ko:"막대기 + 작은 막대기",en:"Stick + Small Stick"},
  obtaining:{ko:"필요한 재료를 조합해 제작합니다.",en:"Craft it by combining the required materials."}
 },
 {
  id:"torch",cat:"tools",emoji:"🔥",
  name:{ko:"횃불",en:"Torch",ja:"たいまつ",zh:"火把"},
  desc:{ko:"어두운 장소를 밝히는 도구입니다.",en:"A tool used to illuminate dark areas."},
  crafting:{ko:"막대기 + 밧줄 + 나무 수지",en:"Stick + Rope + Tree Resin"},
  obtaining:{ko:"필요한 재료를 조합해 제작합니다.",en:"Craft it by combining the required materials."}
 },
 {
  id:"fishing-rod",cat:"tools",emoji:"🎣",
  name:{ko:"낚싯대",en:"Fishing Rod",ja:"釣り竿",zh:"鱼竿"},
  desc:{ko:"게임에서 낚시에 사용하는 도구입니다.",en:"A tool used for fishing in the game."},
  crafting:{ko:"긴 막대기 + 밧줄 + 깃털 2개 + 브라질너트 껍질",en:"Long Stick + Rope + 2 Feathers + Brazil Nut Shell"},
  obtaining:{ko:"재료를 모아 조합해 제작합니다.",en:"Craft it by combining the required materials."}
 },
 {
  id:"bamboo-fishing-rod",cat:"tools",emoji:"🎣",
  name:{ko:"대나무 낚싯대",en:"Bamboo Fishing Rod",ja:"竹の釣り竿",zh:"竹制鱼竿"},
  desc:{ko:"대나무 재료를 활용한 낚싯대입니다.",en:"A fishing rod made with bamboo materials."},
  crafting:{ko:"긴 대나무 막대기 + 밧줄 + 깃털 2개 + 브라질너트 껍질",en:"Long Bamboo Stick + Rope + 2 Feathers + Brazil Nut Shell"},
  obtaining:{ko:"재료를 모아 조합해 제작합니다.",en:"Craft it by combining the required materials."}
 },
 {
  id:"fish-hook",cat:"tools",emoji:"🪝",
  name:{ko:"물고기 뼈 낚싯바늘",en:"Fish Hook",ja:"魚の骨の釣り針",zh:"鱼骨鱼钩"},
  desc:{ko:"낚시에 사용하는 낚싯바늘입니다.",en:"A hook used for fishing."},
  crafting:{ko:"물고기 뼈",en:"Fish Bone"},
  obtaining:{ko:"게임 속 물고기 자원을 손질해 재료를 얻을 수 있습니다.",en:"Obtain the material by processing fish in the game."}
 },
 {
  id:"bone-hook",cat:"tools",emoji:"🪝",
  name:{ko:"뼈 낚싯바늘",en:"Bone Hook",ja:"骨の釣り針",zh:"骨制鱼钩"},
  desc:{ko:"뼈 바늘을 활용하는 낚시 부품입니다.",en:"A fishing component made using a bone needle."},
  crafting:{ko:"뼈 바늘",en:"Bone Needle"},
  obtaining:{ko:"게임 속 뼈 자원을 가공해 재료를 얻습니다.",en:"Process bone resources in the game to obtain the material."}
 },
 {
  id:"banana",cat:"plants",emoji:"🍌",
  name:{ko:"바나나",en:"Banana",ja:"バナナ",zh:"香蕉"},
  desc:{ko:"정글에서 찾을 수 있는 과일입니다.",en:"A fruit found in the jungle."},
  crafting:{ko:"음식으로 활용할 수 있습니다.",en:"Can be used as food."},
  obtaining:{ko:"바나나 나무에서 찾을 수 있습니다.",en:"Found on banana plants."}
 },
 {
  id:"mushroom",cat:"plants",emoji:"🍄",
  name:{ko:"버섯",en:"Mushroom",ja:"キノコ",zh:"蘑菇"},
  desc:{ko:"종류에 따라 게임 속 효과가 달라질 수 있습니다.",en:"Effects in the game vary by mushroom type."},
  crafting:{ko:"종류에 따라 음식이나 다른 용도로 활용됩니다.",en:"Uses vary by type."},
  obtaining:{ko:"정글의 여러 장소에서 종류별로 찾을 수 있습니다.",en:"Different types can be found in various jungle areas."}
 },
 {
  id:"wild-plant",cat:"plants",emoji:"🌿",
  name:{ko:"야생 식물",en:"Wild Plant",ja:"野生植物",zh:"野生植物"},
  desc:{ko:"식물마다 특징과 게임 속 효과가 다릅니다.",en:"Properties and in-game effects vary by plant."},
  crafting:{ko:"일부 식물은 음식이나 제작 재료로 활용됩니다.",en:"Some plants are used as food or crafting materials."},
  obtaining:{ko:"정글의 다양한 지형에서 찾을 수 있습니다.",en:"Found in different jungle environments."}
 },
 {
  id:"fish",cat:"food",emoji:"🐟",
  name:{ko:"물고기",en:"Fish",ja:"魚",zh:"鱼"},
  desc:{ko:"게임에서 얻을 수 있는 식량 자원입니다.",en:"A food resource available in the game."},
  crafting:{ko:"조리 재료로 활용할 수 있습니다.",en:"Can be used as a cooking ingredient."},
  obtaining:{ko:"물가와 낚시 시스템을 통해 얻을 수 있습니다.",en:"Can be obtained near water and through fishing."}
 },
 {
  id:"cooked-fish",cat:"food",emoji:"🍽️",
  name:{ko:"구운 생선",en:"Cooked Fish",ja:"焼き魚",zh:"烤鱼"},
  desc:{ko:"게임에서 조리한 생선 음식입니다.",en:"Fish prepared by cooking in the game."},
  crafting:{ko:"생선을 게임 속 조리 시설에서 조리합니다.",en:"Cook fish using an in-game cooking structure."},
  obtaining:{ko:"생선을 조리해 얻을 수 있습니다.",en:"Obtained by cooking fish."}
 },
 {
  id:"cooked-meat",cat:"food",emoji:"🍖",
  name:{ko:"구운 고기",en:"Cooked Meat",ja:"焼いた肉",zh:"熟肉"},
  desc:{ko:"게임에서 조리한 고기 음식입니다.",en:"Meat prepared by cooking in the game."},
  crafting:{ko:"고기를 게임 속 조리 시설에서 조리합니다.",en:"Cook meat using an in-game cooking structure."},
  obtaining:{ko:"고기를 조리해 얻을 수 있습니다.",en:"Obtained by cooking meat."}
 },
 {
  id:"small-fire",cat:"building",emoji:"🔥",
  name:{ko:"작은 불",en:"Small Fire",ja:"小さな火",zh:"小型火堆"},
  desc:{ko:"게임 속 조리와 불 관련 활동에 사용하는 시설입니다.",en:"An in-game structure used for cooking and fire-related activities."},
  crafting:{ko:"건축 메뉴에서 필요한 재료를 확인하세요.",en:"Check the required materials in the building menu."},
  obtaining:{ko:"건축 메뉴에서 설계 가능한지 확인하세요.",en:"Check whether its blueprint is available in the building menu."}
 },
 {
  id:"shelter",cat:"building",emoji:"🏕️",
  name:{ko:"대피처",en:"Shelter",ja:"シェルター",zh:"庇护所"},
  desc:{ko:"휴식과 거점 마련에 사용하는 구조물입니다.",en:"A structure used for resting and establishing a base."},
  crafting:{ko:"건축 메뉴에서 필요한 재료를 확인하세요.",en:"Check the required materials in the building menu."},
  obtaining:{ko:"건축 메뉴에서 설계 가능한 구조물을 확인하세요.",en:"Check available structures in the building menu."}
 },
 {
  id:"bed",cat:"building",emoji:"🛏️",
  name:{ko:"침대",en:"Bed",ja:"ベッド",zh:"床"},
  desc:{ko:"캐릭터가 휴식하는 데 사용하는 구조물입니다.",en:"A structure used by the character for resting."},
  crafting:{ko:"건축 메뉴에서 침대 종류와 재료를 확인하세요.",en:"Check bed types and materials in the building menu."},
  obtaining:{ko:"건축 메뉴에서 확인할 수 있습니다.",en:"Available through the building menu."}
 },
 {
  id:"water-collector",cat:"building",emoji:"💧",
  name:{ko:"빗물 수집기",en:"Water Collector",ja:"雨水収集器",zh:"集水器"},
  desc:{ko:"빗물을 모으는 데 사용하는 시설입니다.",en:"A structure used to collect rainwater."},
  crafting:{ko:"긴 막대기 4개 + 막대기 4개 + 밧줄 4개 + 바나나 잎 11개",en:"4 Long Sticks + 4 Sticks + 4 Ropes + 11 Banana Leaves"},
  obtaining:{ko:"설계도와 제작 가능 여부는 게임 내 건축 메뉴에서 확인하세요.",en:"Check blueprint availability in the in-game building menu."}
 },
 {
  id:"storage",cat:"building",emoji:"📦",
  name:{ko:"보관 시설",en:"Storage",ja:"収納設備",zh:"储存设施"},
  desc:{ko:"아이템을 정리하고 보관하는 시설입니다.",en:"A structure used to organize and store items."},
  crafting:{ko:"건축 메뉴에서 종류별 재료를 확인하세요.",en:"Check material requirements in the building menu."},
  obtaining:{ko:"건축 메뉴에서 이용 가능한 보관 구조물을 확인하세요.",en:"Check available storage structures in the building menu."}
 }
];

/* ==========================================
   APP STATE AND HELPERS
========================================== */

let lang = "ko";
let page = "home";
let category = "all";
let selectedGuide = 0;
let selectedItem = null;

const $ = selector => document.querySelector(selector);

function safe(value) {
 return String(value ?? "").replace(/[&<>"']/g, c => ({
  "&":"&amp;","<":"&lt;",">":"&gt;",
  '"':"&quot;","'":"&#39;"
 }[c]));
}

function localized(obj) {
 if (!obj) return "정보 확인 중";
 return obj[lang] || obj.ko || obj.en || "정보 확인 중";
}

function itemName(item) {
 return localized(item.name);
}

function itemDesc(item) {
 return localized(item.desc);
}

function itemRecipe(item) {
 return localized(item.crafting);
}

function itemLocation(item) {
 return localized(item.obtaining);
}

/* ==========================================
   STYLES
========================================== */

function installStyles() {
 if ($("#wikiExtraStyles")) return;

 const style = document.createElement("style");
 style.id = "wikiExtraStyles";
 style.textContent = `
  .wiki-nav{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0}
  .wiki-nav button,.guide-card button,.guide-article button,
  .wiki-home-card button{
   cursor:pointer;border:1px solid #45624b;
   background:#18271d;color:inherit;
   border-radius:10px;padding:10px 14px
  }
  .wiki-nav button.active{background:#326b40;border-color:#62a875}
  .guide-grid{
   display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
   gap:14px;margin:18px 0
  }
  .guide-card,.guide-article,.wiki-home-card{
   background:#17251c;border:1px solid #36523d;
   border-radius:14px;padding:18px
  }
  .guide-card h3{margin-top:0}
  .guide-card p,.guide-article p{line-height:1.7}
  .guide-article{margin:14px 0;line-height:1.8}
  .guide-article li{margin:10px 0}
  .wiki-section{margin:22px 0}
  .wiki-hidden{display:none!important}
  .guide-tip{padding:14px;border-radius:10px;background:#263b2b;margin-top:18px}
  .wiki-home-card{margin:12px 0}
  #wikiSearch{box-sizing:border-box;width:100%;padding:13px;border-radius:10px;
   border:1px solid #45624b;background:#101a13;color:inherit;margin:10px 0}
  .wiki-detail-block{border-top:1px solid #36523d;padding-top:12px;margin-top:18px}
  .wiki-item-emoji{font-size:36px}
 `;
 document.head.appendChild(style);
}

/* ==========================================
   NAVIGATION
========================================== */

function ensureNavigation() {
 if ($("#wikiNavigation")) return;

 const nav = document.createElement("nav");
 nav.id = "wikiNavigation";
 nav.className = "wiki-nav";

 const anchor = $("#heroTitle")?.parentElement || $("#listTitle");

 if (anchor) anchor.insertAdjacentElement("afterend", nav);
 else document.body.prepend(nav);

 const area = document.createElement("section");
 area.id = "wikiMain";
 nav.insertAdjacentElement("afterend", area);
}

function renderNavigation() {
 const w = LANG[lang];

 $("#wikiNavigation").innerHTML = `
  <button data-page="home" class="${page==="home"?"active":""}">${safe(w.home)}</button>
  <button data-page="guide" class="${page==="guide"?"active":""}">${safe(w.guide)}</button>
  <button data-page="items" class="${page==="items"?"active":""}">${safe(w.items)}</button>
 `;
}

/* ==========================================
   HOME
========================================== */

function renderHome() {
 const w = LANG[lang];

 $("#wikiMain").innerHTML = `
  <section class="wiki-section">
   <div class="wiki-home-card">
    <h2>🌴 ${safe(w.title)}</h2>
    <p>${safe(w.subtitle)}</p>
    <p>${ITEMS.length} ${safe(w.count)} · ${w.guides.length} ${safe(w.guide)}</p>
   </div>

   <h2>📖 ${safe(w.guide)}</h2>
   <div class="guide-grid">
    ${w.guides.map((g,i)=>`
     <article class="guide-card">
      <h3>${i+1}. ${safe(g.title)}</h3>
      <p>${safe(g.intro)}</p>
      <button data-guide="${i}">${safe(w.read)} →</button>
     </article>
    `).join("")}
   </div>

   <div class="wiki-home-card">
    <h2>🎒 ${safe(w.items)}</h2>
    <p>${ITEMS.length} ${safe(w.count)}</p>
    <button data-open-items="true">${safe(w.items)} →</button>
   </div>
   <p>${safe(w.notice)}</p>
  </section>
 `;
}

/* ==========================================
   SURVIVAL GUIDE
========================================== */

function renderGuidePage() {
 const w = LANG[lang];

 $("#wikiMain").innerHTML = `
  <section class="wiki-section">
   <h2>📖 ${safe(w.guide)}</h2>
   <div class="guide-grid">
    ${w.guides.map((g,i)=>`
     <article class="guide-card">
      <h3>${i+1}. ${safe(g.title)}</h3>
      <p>${safe(g.intro)}</p>
      <button data-guide="${i}">${safe(w.read)} →</button>
     </article>
    `).join("")}
   </div>
  </section>
 `;
}

function showGuide(index) {
 const w = LANG[lang];
 const guide = w.guides[index];
 if (!guide) return;

 selectedGuide = index;
 page = "guide";
 renderNavigation();

 $("#wikiMain").innerHTML = `
  <article class="guide-article">
   <button data-guide-back="true">← ${safe(w.back)}</button>
   <h1>📖 ${safe(guide.title)}</h1>
   <p>${safe(guide.intro)}</p>
   <h2>${safe(w.steps)}</h2>
   <ol>${guide.steps.map(step=>`<li>${safe(step)}</li>`).join("")}</ol>
   <div class="guide-tip">
    <strong>💡 ${safe(w.tip)}</strong>
    <p>${safe(guide.tip)}</p>
   </div>
   <p>${safe(w.notice)}</p>
  </article>
 `;
}

/* ==========================================
   ITEM ENCYCLOPEDIA
========================================== */

function renderItemPage() {
 const w = LANG[lang];

 $("#wikiMain").innerHTML = `
  <section class="wiki-section">
   <h2>🎒 ${safe(w.items)}</h2>
   <input id="wikiSearch" placeholder="${safe(w.search)}">
   <div class="wiki-nav" id="wikiCategories"></div>
   <p id="wikiCount"></p>
   <div class="guide-grid" id="wikiItemList"></div>
  </section>
 `;

 const categories = ["all","tools","resources","plants","food","building"];

 $("#wikiCategories").innerHTML = categories.map(c=>`
  <button data-category="${c}" class="${category===c?"active":""}">
   ${safe(w[c])}
  </button>
 `).join("");

 renderItemList();
}

function renderItemList() {
 const search = ($("#wikiSearch")?.value || "").trim().toLowerCase();

 const filtered = ITEMS.filter(item=>{
  const matchesCategory = category==="all" || item.cat===category;
  const searchable = [
   ...Object.values(item.name || {}),
   ...Object.values(item.desc || {}),
   ...Object.values(item.crafting || {}),
   ...Object.values(item.obtaining || {})
  ].join(" ").toLowerCase();

  return matchesCategory && searchable.includes(search);
 });

 $("#wikiCount").textContent = `${filtered.length} / ${ITEMS.length}`;

 $("#wikiItemList").innerHTML = filtered.length
  ? filtered.map(item=>`
    <article class="guide-card">
     <div class="wiki-item-emoji">${item.emoji}</div>
     <h3>${safe(itemName(item))}</h3>
     <p>${safe(itemDesc(item))}</p>
     <button data-item="${item.id}">${safe(LANG[lang].read)} →</button>
    </article>
   `).join("")
  : `<p>${safe(LANG[lang].empty)}</p>`;
}

function showItem(id) {
 const item = ITEMS.find(x=>x.id===id);
 if (!item) return;

 selectedItem = id;
 const w = LANG[lang];

 $("#wikiMain").innerHTML = `
  <article class="guide-article">
   <button data-item-back="true">← ${safe(w.back)}</button>
   <h1>${item.emoji} ${safe(itemName(item))}</h1>

   <div class="wiki-detail-block">
    <h2>${safe(w.description)}</h2>
    <p>${safe(itemDesc(item))}</p>
   </div>

   <div class="wiki-detail-block">
    <h2>🛠️ ${safe(w.recipe)}</h2>
    <p>${safe(itemRecipe(item))}</p>
   </div>

   <div class="wiki-detail-block">
    <h2>📍 ${safe(w.location)}</h2>
    <p>${safe(itemLocation(item))}</p>
   </div>

   <p>${safe(w.notice)}</p>
  </article>
 `;
}

/* ==========================================
   EVENTS
========================================== */

document.addEventListener("click",event=>{
 const pageButton = event.target.closest("[data-page]");
 if (pageButton) {
  page = pageButton.dataset.page;
  render();
  return;
 }

 const guideButton = event.target.closest("[data-guide]");
 if (guideButton) {
  showGuide(Number(guideButton.dataset.guide));
  return;
 }

 if (event.target.closest("[data-guide-back]")) {
  renderGuidePage();
  return;
 }

 const itemButton = event.target.closest("[data-item]");
 if (itemButton) {
  showItem(itemButton.dataset.item);
  return;
 }

 if (event.target.closest("[data-item-back]")) {
  renderItemPage();
  return;
 }

 const categoryButton = event.target.closest("[data-category]");
 if (categoryButton) {
  category = categoryButton.dataset.category;
  renderItemPage();
  return;
 }

 if (event.target.closest("[data-open-items]")) {
  page = "items";
  render();
 }
});

document.addEventListener("input",event=>{
 if (event.target.id==="wikiSearch") renderItemList();
});

/* ==========================================
   LANGUAGE AND MAIN RENDER
========================================== */

function renderLanguage() {
 const w = LANG[lang];

 $("#heroTitle").textContent = w.title;
 $("#heroText").textContent = w.subtitle;
 $("#listTitle").textContent = w.items;
 $("#search").placeholder = w.search;
}

function render() {
 renderLanguage();
 renderNavigation();

 if (page==="home") renderHome();
 if (page==="guide") renderGuidePage();
 if (page==="items") renderItemPage();
}

function initialize() {
 const required = [
  "#heroTitle","#heroText","#search","#listTitle",
  "#categories","#count","#items","#detail","#language"
 ];

 if (required.some(selector=>!$(selector))) {
  console.error("GREEN HELL WIKI: HTML element missing.");
  return;
 }

 installStyles();
 ensureNavigation();

 $("#categories").classList.add("wiki-hidden");
 $("#count").classList.add("wiki-hidden");
 $("#items").classList.add("wiki-hidden");
 $("#detail").classList.add("wiki-hidden");
 $("#search").classList.add("wiki-hidden");

 $("#language").addEventListener("change",event=>{
  if (LANG[event.target.value]) {
   lang = event.target.value;
   render();
  }
 });

 render();

 console.log("GREEN HELL WIKI 3.0 ready!");
 console.log("Item count:",ITEMS.length);
}

initialize();
