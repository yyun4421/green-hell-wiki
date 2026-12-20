
"use strict";

/* ==========================================
   GREEN HELL WIKI 3.0
   Expanded Survival Encyclopedia
   Korean / English / Japanese / Chinese
========================================== */

const LANG = {
 ko: {
  title:"GREEN HELL WIKI",
  subtitle:"아마존 정글 생존 백과사전",
  home:"홈", guide:"생존 가이드", items:"아이템 도감",
  search:"아이템 검색...", all:"전체",
  resources:"자원", tools:"도구", plants:"식물",
  food:"음식", medicine:"의학", building:"건축",
  animals:"동물", read:"자세히 보기", back:"뒤로 가기",
  description:"설명", recipe:"제작 정보",
  location:"획득 정보", tip:"생존 팁",
  notice:"게임 버전과 플랫폼에 따라 정보가 다를 수 있습니다.",
  count:"등록된 항목", empty:"검색 결과가 없습니다.",
  guideTitle:"생존 가이드북",
  categories:"분류",
  recipeUnknown:"정확한 제작 조합 확인 필요",
  locationUnknown:"정확한 출현 위치 확인 필요",
  guides:[
   ["정글에서 첫날 보내기","처음에는 주변 환경과 기본 상태를 파악하세요.",
    ["주변 지형과 이동 경로를 살펴봅니다.","가까운 자원과 식량을 확인합니다.","물과 휴식 장소를 확보할 방법을 알아봅니다.","상태창에서 영양과 건강 상태를 확인합니다.","처음부터 너무 넓은 지역을 탐험하지 않습니다."],
    "기본적인 거점을 먼저 준비하면 탐험이 편해집니다."],
   ["물 관리","수분 상태를 꾸준히 확인하는 것이 중요합니다.",
    ["물을 얻을 수 있는 장소를 살펴봅니다.","물을 담을 수 있는 용기를 준비합니다.","게임에서 물의 상태를 확인합니다.","게임 내 안내에 따라 물을 처리합니다.","수분 상태를 주기적으로 확인합니다."],
    "빗물 수집 시설은 장기 생존에 도움이 됩니다."],
   ["영양 관리","캐릭터의 영양 상태에는 여러 종류가 있습니다.",
    ["상태창에서 영양 상태를 확인합니다.","탄수화물·지방·단백질·수분을 구분합니다.","다양한 식량을 확보합니다.","조리 가능한 음식은 조리 정보를 확인합니다.","영양 상태가 부족하지 않은지 살펴봅니다."],
    "한 가지 음식만 계속 먹기보다 여러 식량을 확보하세요."],
   ["식물 도감 활용","정글 식물은 종류에 따라 쓰임새가 다릅니다.",
    ["식물의 이름과 종류를 확인합니다.","식용 식물과 약용 식물을 구분합니다.","채집한 재료의 용도를 확인합니다.","정체를 모르는 식물은 섭취하지 않습니다."],
    "식물의 생김새만으로 용도를 추측하지 마세요."],
   ["질병과 상처 관리","상태창과 신체 검사를 자주 확인하세요.",
    ["몸 상태를 확인합니다.","문제가 생긴 부위를 살펴봅니다.","상태에 맞는 치료 아이템을 확인합니다.","치료 후 상태가 회복되는지 확인합니다."],
    "상처 종류에 따라 필요한 치료 아이템이 다릅니다."],
   ["불과 요리","불은 음식 조리와 여러 생존 활동에 사용됩니다.",
    ["불을 피울 수 있는 장소를 준비합니다.","불 피우기 도구를 확인합니다.","조리할 수 있는 식재료를 확인합니다.","조리가 끝난 음식의 상태를 확인합니다."],
    "불을 사용할 때는 게임 내 시설과 연료 상태를 확인하세요."],
   ["첫 번째 거점","장기 생존을 위해 편리한 거점을 준비하세요.",
    ["이동하기 편한 위치를 고릅니다.","건축 노트에서 구조물을 확인합니다.","휴식 공간을 준비합니다.","물과 식량을 관리할 공간을 마련합니다.","필요에 따라 보관 시설을 추가합니다."],
    "처음부터 큰 건축물을 만들 필요는 없습니다."],
   ["농사와 재배","재배 기능을 이용해 식량과 자원을 관리할 수 있습니다.",
    ["재배 가능한 식물과 씨앗을 확인합니다.","재배 공간을 준비합니다.","게임에서 안내하는 방식으로 심습니다.","성장 상태를 살펴봅니다.","수확한 자원을 활용합니다."],
    "농사는 장기 생존 거점에 유용합니다."],
   ["동물과 교감","일부 동물은 사육과 교감 콘텐츠에 등장합니다.",
    ["동물 종류를 확인합니다.","게임에서 사육 가능한 동물인지 확인합니다.","사육 시설과 먹이 정보를 살펴봅니다.","동물의 상태를 관리합니다."],
    "동물마다 특징과 관리 방법이 다릅니다."],
   ["탐험 준비","탐험 전에는 지도와 보급품을 확인하세요.",
    ["현재 위치를 확인합니다.","지도와 이동 경로를 살펴봅니다.","음식과 물 상태를 점검합니다.","필요한 도구를 준비합니다.","돌아올 경로를 기억합니다."],
    "탐험 중에도 위치와 상태를 계속 확인하세요."]
  ]
 },
 en: {
  title:"GREEN HELL WIKI",subtitle:"Amazon Jungle Survival Encyclopedia",
  home:"Home",guide:"Survival Guide",items:"Item Encyclopedia",
  search:"Search items...",all:"All",resources:"Resources",
  tools:"Tools",plants:"Plants",food:"Food",medicine:"Medicine",
  building:"Building",animals:"Animals",read:"Read more",
  back:"Back",description:"Description",recipe:"Crafting",
  location:"Obtaining",tip:"Survival Tip",
  notice:"Information may vary by game version and platform.",
  count:"Registered entries",empty:"No results found.",
  guideTitle:"Survival Guide",categories:"Categories",
  recipeUnknown:"Exact recipe needs verification",
  locationUnknown:"Exact location needs verification",
  guides:[
   ["Your First Day","Learn your surroundings and check your basic status.",
    ["Look around the nearby terrain.","Check nearby resources and food.","Find ways to obtain water and rest.","Check nutrition and health.","Avoid exploring too far at first."],
    "A basic base makes exploration easier."],
   ["Water Management","Keep an eye on hydration.",
    ["Look for water sources.","Prepare a suitable container.","Check water status in the game.","Follow in-game treatment information.","Monitor hydration."],
    "Rain collectors are useful for long-term survival."],
   ["Nutrition","Your character has several nutrition needs.",
    ["Check the status screen.","Understand carbohydrates, fats, proteins and hydration.","Collect different food sources.","Check cooking information.","Monitor nutrition."],
    "Collect different food sources instead of relying on one."],
   ["Using the Plant Guide","Jungle plants have different uses.",
    ["Identify the plant.","Distinguish food plants from medicinal plants.","Check harvested materials.","Do not consume unidentified plants."],
    "Do not guess a plant's use from appearance alone."],
   ["Health and Wounds","Check your body and status regularly.",
    ["Check your condition.","Inspect affected body parts.","Find the appropriate treatment item.","Check recovery afterward."],
    "Different conditions require different treatments."],
   ["Fire and Cooking","Fire is useful for cooking and survival.",
    ["Prepare a suitable fire location.","Check fire-starting tools.","Check which ingredients can be cooked.","Check the cooked food."],
    "Monitor the fire and fuel in the game."],
   ["First Base","Prepare a convenient long-term base.",
    ["Choose a convenient location.","Check the building notebook.","Prepare a resting area.","Create storage and water facilities.","Expand when needed."],
    "You do not need a large base at first."],
   ["Farming","Farming helps manage food and resources.",
    ["Check seeds and plants.","Prepare a growing area.","Plant according to in-game instructions.","Monitor growth.","Use harvested resources."],
    "Farming is useful for long-term bases."],
   ["Animals","Some animals appear in husbandry and interaction content.",
    ["Identify the animal.","Check whether it can be raised.","Review habitat and food information.","Monitor its condition."],
    "Each animal has different needs."],
   ["Exploration","Check your map and supplies before travelling.",
    ["Check your position.","Review the map and route.","Check food and water.","Prepare necessary tools.","Remember your return route."],
    "Keep checking your position and status."]
  ]
 },
 ja: {
  title:"GREEN HELL WIKI",subtitle:"アマゾンのサバイバル百科事典",
  home:"ホーム",guide:"サバイバルガイド",items:"アイテム図鑑",
  search:"アイテム検索...",all:"すべて",resources:"資源",
  tools:"道具",plants:"植物",food:"食べ物",medicine:"医療",
  building:"建築",animals:"動物",read:"詳しく見る",
  back:"戻る",description:"説明",recipe:"クラフト情報",
  location:"入手方法",tip:"サバイバルのヒント",
  notice:"情報はゲームのバージョンやプラットフォームによって異なります。",
  count:"登録項目",empty:"検索結果がありません。",
  guideTitle:"サバイバルガイド",categories:"カテゴリー",
  recipeUnknown:"正確なレシピは確認が必要です",
  locationUnknown:"正確な場所は確認が必要です",
  guides:[
   ["ジャングルでの最初の日","周囲の環境と基本状態を確認しましょう。",
    ["周囲の地形を確認します。","近くの資源と食料を探します。","水と休息場所を確認します。","栄養と健康状態を確認します。","最初から遠くへ行かないようにします。"],
    "小さな拠点を準備すると探索が楽になります。"],
   ["水の管理","水分状態を定期的に確認しましょう。",
    ["水源を探します。","容器を準備します。","水の状態を確認します。","ゲーム内の処理方法を確認します。","水分状態を確認します。"],
    "雨水収集設備は長期生存に役立ちます。"],
   ["栄養管理","複数の栄養状態を管理しましょう。",
    ["ステータスを確認します。","炭水化物・脂肪・タンパク質・水分を確認します。","食料を集めます。","調理情報を確認します。","栄養状態を確認します。"],
    "さまざまな食料を集めましょう。"],
   ["植物図鑑","植物によって用途が異なります。",
    ["植物の種類を確認します。","食用と薬用を区別します。","採集した素材を確認します。","不明な植物を食べないでください。"],
    "見た目だけで用途を判断しないでください。"],
   ["病気と傷の管理","体の状態を定期的に確認しましょう。",
    ["体の状態を確認します。","問題のある部位を調べます。","適切な治療アイテムを確認します。","回復状態を確認します。"],
    "状態によって必要な治療アイテムは異なります。"],
   ["火と料理","火は料理やサバイバルに役立ちます。",
    ["火を使う場所を準備します。","火起こし道具を確認します。","調理できる食材を確認します。","料理の状態を確認します。"],
    "ゲーム内の燃料状態を確認しましょう。"],
   ["最初の拠点","便利な拠点を準備しましょう。",
    ["場所を選びます。","建築ノートを確認します。","休息場所を作ります。","収納と水の設備を準備します。","必要に応じて拡張します。"],
    "最初から大きな拠点は必要ありません。"],
   ["農業","農業は食料と資源の管理に役立ちます。",
    ["種と植物を確認します。","栽培場所を準備します。","ゲーム内の方法で植えます。","成長を確認します。","収穫物を活用します。"],
    "農業は長期拠点に便利です。"],
   ["動物","一部の動物は飼育や交流コンテンツに登場します。",
    ["動物の種類を確認します。","飼育可能か確認します。","飼育場所と餌を確認します。","状態を管理します。"],
    "動物によって管理方法が異なります。"],
   ["探索の準備","出発前に地図と物資を確認しましょう。",
    ["現在地を確認します。","地図とルートを確認します。","食料と水を確認します。","必要な道具を準備します。","帰り道を覚えておきます。"],
    "位置と状態を定期的に確認しましょう。"]
  ]
 },
 zh: {
  title:"GREEN HELL WIKI",subtitle:"亚马逊丛林生存百科",
  home:"首页",guide:"生存指南",items:"物品图鉴",
  search:"搜索物品...",all:"全部",resources:"资源",
  tools:"工具",plants:"植物",food:"食物",medicine:"医疗",
  building:"建筑",animals:"动物",read:"查看详情",
  back:"返回",description:"说明",recipe:"制作信息",
  location:"获取方式",tip:"生存提示",
  notice:"信息可能因游戏版本和平台而异。",
  count:"已登记项目",empty:"没有找到结果。",
  guideTitle:"生存指南",categories:"分类",
  recipeUnknown:"需要确认准确配方",
  locationUnknown:"需要确认准确位置",
  guides:[
   ["丛林的第一天","先了解周围环境和角色状态。",
    ["观察周围地形。","寻找附近资源和食物。","寻找水源和休息地点。","检查营养和健康状态。","一开始不要探索太远。"],
    "先建立一个小型营地会让探索更方便。"],
   ["水资源管理","持续关注水分状态。",
    ["寻找水源。","准备合适的容器。","检查游戏中的水质状态。","查看游戏内处理信息。","定期检查水分状态。"],
    "集雨设施有助于长期生存。"],
   ["营养管理","角色需要管理多种营养。",
    ["查看状态页面。","了解碳水化合物、脂肪、蛋白质和水分。","收集不同食物。","查看烹饪信息。","检查营养状态。"],
    "不要只依赖一种食物。"],
   ["植物图鉴","不同植物有不同用途。",
    ["确认植物种类。","区分食用植物和药用植物。","查看采集材料的用途。","不要食用无法识别的植物。"],
    "不要只凭外观猜测植物用途。"],
   ["疾病与伤口管理","定期检查身体和状态。",
    ["查看身体状态。","检查出现问题的部位。","确认合适的治疗物品。","检查恢复情况。"],
    "不同状态需要不同治疗物品。"],
   ["火与烹饪","火可用于烹饪和生存活动。",
    ["准备合适的生火地点。","查看生火工具。","确认可烹饪的食材。","检查食物状态。"],
    "注意游戏中的燃料状态。"],
   ["第一个基地","准备方便使用的长期基地。",
    ["选择合适地点。","查看建筑笔记。","准备休息区域。","准备储存和供水设施。","按需扩建。"],
    "一开始不需要建造大型基地。"],
   ["农业","种植有助于管理食物和资源。",
    ["查看种子和植物。","准备种植区域。","按照游戏提示种植。","观察生长状态。","利用收获的资源。"],
    "农业对长期基地很有帮助。"],
   ["动物","部分动物可参与饲养和互动内容。",
    ["确认动物种类。","查看是否可以饲养。","查看栖息设施和食物信息。","管理动物状态。"],
    "不同动物有不同的管理方式。"],
   ["探索准备","出发前检查地图和物资。",
    ["确认当前位置。","查看地图和路线。","检查食物和水。","准备必要工具。","记住返回路线。"],
    "持续关注位置和角色状态。"]
  ]
 }
};

/* ==========================================
   HELPERS
========================================== */

const T = (ko,en,ja,zh) => ({ko,en,ja,zh});
const $ = s => document.querySelector(s);

function esc(v) {
 return String(v ?? "").replace(/[&<>"']/g,c=>({
  "&":"&amp;","<":"&lt;",">":"&gt;",
  '"':"&quot;","'":"&#39;"
 }[c]));
}

function makeItem(id,cat,emoji,names,descs,craft,obtain) {
 return {
  id,cat,emoji,
  name:T(...names),
  desc:T(...descs),
  crafting:T(...craft),
  obtaining:T(...obtain)
 };
}

/* ==========================================
   ITEM DATABASE
   Unknown details are labelled honestly.
========================================== */

const ITEMS = [
 makeItem("stick","resources","🪵",
 ["막대기","Stick","棒","木棍"],
 ["기본 제작과 건축에 사용하는 자원입니다.","A basic crafting and building resource.","クラフトや建築に使う基本資源です。","用于制作和建造的基础资源。"],
 ["제작 불필요","No crafting required","製作不要","无需制作"],
 ["나뭇가지를 채집해 얻습니다.","Collect branches.","枝を採集します。","采集树枝。"]),

 makeItem("long-stick","resources","🌳",
 ["긴 막대기","Long Stick","長い棒","长木棍"],
 ["건축과 여러 제작에 사용되는 자원입니다.","Used in building and crafting.","建築やクラフトに使います。","用于建筑和制作。"],
 ["제작 불필요","No crafting required","製作不要","无需制作"],
 ["긴 나뭇가지를 채집합니다.","Collect long branches.","長い枝を採集します。","采集长树枝。"]),

 makeItem("small-stick","resources","🪵",
 ["작은 막대기","Small Stick","小さな棒","小木棍"],
 ["작은 제작 재료입니다.","A small crafting material.","小さなクラフト素材です。","小型制作材料。"],
 ["큰 막대기를 분해해 얻을 수 있습니다.","Can be obtained by processing a stick.","棒を加工して入手できます。","可通过加工木棍获得。"],
 ["막대기를 가공하거나 주변에서 채집합니다.","Process sticks or collect them nearby.","棒を加工するか周囲で採集します。","加工木棍或在附近采集。"]),

 makeItem("stone","resources","🪨",
 ["돌","Stone","石","石头"],
 ["여러 제작과 건축에 쓰이는 기본 자원입니다.","A basic resource for crafting and building.","クラフトや建築に使う基本資源です。","用于制作和建筑的基础资源。"],
 ["제작 불필요","No crafting required","製作不要","无需制作"],
 ["정글 바닥과 바위 주변에서 찾을 수 있습니다.","Find it on the ground and near rocks.","地面や岩の周辺で見つかります。","可在地面和岩石附近找到。"]),

 makeItem("small-stone","resources","⚪",
 ["작은 돌","Small Stone","小石","小石头"],
 ["작은 제작 재료입니다.","A small crafting material.","小さなクラフト素材です。","小型制作材料。"],
 ["큰 돌을 가공해 얻을 수 있습니다.","Can be obtained by processing a large stone.","大きな石を加工して入手できます。","可加工大石头获得。"],
 ["돌을 가공하거나 주변에서 찾습니다.","Process stones or find them nearby.","石を加工するか周囲で探します。","加工石头或在附近寻找。"]),

 makeItem("rope","resources","🪢",
 ["밧줄","Rope","ロープ","绳子"],
 ["건축과 제작에 자주 사용되는 재료입니다.","A common crafting and building material.","建築やクラフトによく使う素材です。","常用的制作和建筑材料。"],
 ["제작법은 재료 종류에 따라 다릅니다.","Recipes depend on the material.","素材によってレシピが異なります。","配方取决于材料。"],
 ["덩굴을 채집해 얻습니다.","Collect vines.","ツタを採集します。","采集藤蔓。"]),

 makeItem("bamboo","resources","🎋",
 ["대나무","Bamboo","竹","竹子"],
 ["건축과 대나무 관련 제작에 사용합니다.","Used in building and bamboo crafting.","建築や竹製品に使います。","用于建筑和竹制品制作。"],
 ["제작 불필요","No crafting required","製作不要","无需制作"],
 ["대나무가 자라는 지역에서 찾습니다.","Find it in bamboo areas.","竹が生える地域で見つかります。","在竹林区域寻找。"]),

 makeItem("bamboo-stick","resources","🎋",
 ["대나무 막대기","Bamboo Stick","竹の棒","竹棍"],
 ["대나무를 가공해 얻는 재료입니다.","A material obtained by processing bamboo.","竹を加工して得る素材です。","加工竹子获得的材料。"],
 ["긴 대나무를 가공합니다.","Process long bamboo.","長い竹を加工します。","加工长竹子。"],
 ["대나무를 채집해 가공합니다.","Collect and process bamboo.","竹を採集して加工します。","采集并加工竹子。"]),

 makeItem("feather","resources","🪶",
 ["깃털","Feather","羽","羽毛"],
 ["여러 제작에 활용되는 자연 재료입니다.","A natural material used in crafting.","クラフトに使う自然素材です。","用于制作的自然材料。"],
 ["제작 불필요","No crafting required","製作不要","无需制作"],
 ["새와 관련된 장소에서 찾을 수 있습니다.","Find near bird-related areas.","鳥のいる場所の周辺で見つかります。","可在鸟类活动区域附近找到。"]),

 makeItem("bone","resources","🦴",
 ["뼈","Bone","骨","骨头"],
 ["제작과 일부 생존 콘텐츠에 활용됩니다.","Used in crafting and survival content.","クラフトやサバイバル要素に使います。","用于制作和生存内容。"],
 ["제작 불필요","No crafting required","製作不要","无需制作"],
 ["게임 내 동물 관련 자원에서 얻을 수 있습니다.","Obtain from animal-related resources in the game.","ゲーム内の動物関連資源から入手します。","从游戏中的动物相关资源获得。"]),

 makeItem("fiber","resources","🌿",
 ["섬유","Fiber","繊維","纤维"],
 ["붕대와 장식 등 여러 제작에 사용됩니다.","Used in bandages and various crafting.","包帯や装飾などに使います。","用于绷带和多种制作。"],
 ["일부 식물을 가공해 얻습니다.","Process certain plants.","一部の植物を加工します。","加工某些植物获得。"],
 ["섬유를 제공하는 식물을 채집합니다.","Collect plants that provide fiber.","繊維を得られる植物を採集します。","采集可提供纤维的植物。"]),

 makeItem("ash","resources","⚫",
 ["재","Ash","灰","灰烬"],
 ["치료 아이템과 일부 제작에 사용됩니다.","Used in some treatments and crafting.","治療アイテムやクラフトに使います。","用于部分治疗物品和制作。"],
 ["불을 사용한 뒤 남는 재료입니다.","A material left after using fire.","火を使った後に残る素材です。","使用火后留下的材料。"],
 ["불이 사용된 장소에서 확인합니다.","Check places where fire was used.","火を使った場所を確認します。","在使用过火的地方寻找。"]),

 makeItem("charcoal","resources","⚫",
 ["숯","Charcoal","木炭","木炭"],
 ["불과 관련된 제작 자원입니다.","A crafting resource related to fire.","火に関連するクラフト素材です。","与火相关的制作材料。"],
 ["정확한 조합 확인 필요","Exact recipe needs verification","正確なレシピは確認が必要","需要确认准确配方"],
 ["게임 내 불 관련 시설을 확인합니다.","Check fire-related structures in the game.","ゲーム内の火に関する設備を確認します。","查看游戏中的火相关设施。"]),

 makeItem("coconut","plants","🥥",
 ["코코넛","Coconut","ココナッツ","椰子"],
 ["음식과 여러 아이템의 재료로 활용됩니다.","Used as food and in various items.","食料やさまざまなアイテムに使います。","可作为食物和多种物品的材料。"],
 ["그릇과 용기 등에 활용됩니다.","Used for bowls and containers.","器や容器などに使います。","可用于制作碗和容器。"],
 ["코코넛 나무 주변에서 찾습니다.","Find near coconut trees.","ココナッツの木の周辺で見つかります。","在椰子树附近寻找。"]),

 makeItem("coconut-bowl","tools","🥥",
 ["코코넛 그릇","Coconut Bowl","ココナッツの器","椰子碗"],
 ["코코넛 껍질을 활용한 그릇입니다.","A bowl made from a coconut shell.","ココナッツの殻を使った器です。","用椰子壳制作的碗。"],
 ["코코넛 껍질을 얻습니다. 별도 조합은 필요하지 않습니다.","Obtain a coconut shell. No separate recipe is required.","ココナッツの殻を入手します。別のレシピは不要です。","获得椰子壳，无需额外配方。"],
 ["코코넛을 수확하거나 먹은 뒤 껍질을 확인합니다.","Harvest or consume a coconut and keep the shell.","ココナッツを採集・消費した後に殻を確認します。","采集或食用椰子后获得椰子壳。"]),

 makeItem("coconut-bidon","tools","🍶",
 ["코코넛 물통","Coconut Bidon","ココナッツ水筒","椰子水壶"],
 ["물을 담아 이동할 수 있는 용기입니다.","A container for carrying water.","水を持ち運ぶ容器です。","用于携带水的容器。"],
 ["마신 코코넛과 밧줄 조합으로 알려져 있으나 버전별 확인이 필요합니다.","A consumed coconut and rope are listed in older recipe references; verify your version.","飲んだ後のココナッツとロープの組み合わせが古い資料にあります。バージョン確認が必要です。","旧版资料列出椰子和绳子的组合，需确认版本。"],
 ["코코넛을 얻고 게임의 제작 노트를 확인합니다.","Find a coconut and check the in-game notebook.","ココナッツを入手し、ゲーム内ノートを確認します。","获得椰子并查看游戏笔记。"]),

 makeItem("hand-drill","tools","🪵",
 ["손 비빔식 불 피우개","Hand Drill","ハンドドリル","手摇钻"],
 ["불씨를 만드는 데 사용하는 도구입니다.","A tool used to create an ember.","火種を作る道具です。","用于制造火种的工具。"],
 ["막대기 1개 + 작은 막대기 1개","1 Stick + 1 Small Stick","棒 1本 + 小さな棒 1本","木棍 1根 + 小木棍 1根"],
 ["재료를 조합해 제작합니다.","Craft using the listed materials.","材料を組み合わせて作ります。","组合材料制作。"]),

 makeItem("torch","tools","🔥",
 ["횃불","Torch","たいまつ","火把"],
 ["어두운 곳을 밝히는 휴대용 광원입니다.","A portable light source.","暗い場所を照らす道具です。","用于照亮黑暗区域。"],
 ["막대기와 밧줄을 이용하는 기본 조합이 있으며 추가 재료에 따라 종류가 달라집니다.","A basic combination uses a stick and rope; variants may use extra materials.","基本的な組み合わせは棒とロープです。種類によって追加素材が異なります。","基础组合使用木棍和绳子，不同类型可能需要额外材料。"],
 ["재료를 모아 제작합니다.","Craft from materials.","材料を集めて作ります。","收集材料后制作。"]),

 makeItem("fishing-rod","tools","🎣",
 ["낚싯대","Fishing Rod","釣り竿","鱼竿"],
 ["낚시에 사용하는 도구입니다.","A tool used for fishing.","釣りに使う道具です。","用于钓鱼的工具。"],
 ["긴 막대기·깃털·밧줄·브라질너트 껍질 조합이 알려져 있습니다. 게임 내 제작 노트와 비교하세요.","A long stick, feathers, rope and Brazil nut shell are listed in a recipe reference. Verify in-game.","長い棒・羽・ロープ・ブラジルナッツの殻の組み合わせが資料にあります。ゲーム内で確認してください。","资料列出长木棍、羽毛、绳子和巴西坚果壳，请以游戏内信息为准。"],
 ["재료를 모아 제작 노트를 확인합니다.","Collect materials and check the notebook.","材料を集めてノートを確認します。","收集材料并查看笔记。"]),

 makeItem("bamboo-bowl","tools","🎋",
 ["대나무 그릇","Bamboo Bowl","竹の器","竹碗"],
 ["대나무를 활용한 그릇입니다.","A bowl made using bamboo.","竹を使った器です。","使用竹子制作的碗。"],
 ["정확한 조합 확인 필요","Exact recipe needs verification","正確なレシピは確認が必要","需要确认准确配方"],
 ["대나무 관련 제작 항목을 확인합니다.","Check bamboo crafting entries.","竹関連のクラフト項目を確認します。","查看竹制品制作项目。"]),

 makeItem("wooden-spoon","tools","🥄",
 ["나무 숟가락","Wooden Spoon","木のスプーン","木勺"],
 ["음식과 관련된 도구입니다.","A food-related utensil.","食べ物に関係する道具です。","与食物有关的工具。"],
 ["정확한 조합 확인 필요","Exact recipe needs verification","正確なレシピは確認が必要","需要确认准确配方"],
 ["제작 노트에서 확인합니다.","Check the crafting notebook.","クラフトノートで確認します。","在制作笔记中确认。"]),

 makeItem("banana","food","🍌",
 ["바나나","Banana","バナナ","香蕉"],
 ["탄수화물을 제공하는 과일입니다.","A fruit that provides carbohydrates.","炭水化物を得られる果物です。","提供碳水化合物的水果。"],
 ["제작 불필요","No crafting required","製作不要","无需制作"],
 ["바나나 식물에서 수확합니다.","Harvest from banana plants.","バナナの植物から収穫します。","从香蕉植物上采摘。"]),

 makeItem("brazil-nut","food","🌰",
 ["브라질너트","Brazil Nut","ブラジルナッツ","巴西坚果"],
 ["지방과 여러 영양소를 제공하는 식량입니다.","A food source providing fats and other nutrients.","脂肪などの栄養を得られる食料です。","提供脂肪等营养的食物。"],
 ["제작 불필요","No crafting required","製作不要","无需制作"],
 ["브라질너트 나무 주변에서 찾습니다.","Find near Brazil nut trees.","ブラジルナッツの木の周辺で見つかります。","在巴西坚果树附近寻找。"]),

 makeItem("mushroom","plants","🍄",
 ["버섯","Mushroom","キノコ","蘑菇"],
 ["종류에 따라 게임 내 효과가 다릅니다.","Effects vary by species in the game.","種類によってゲーム内の効果が異なります。","不同种类在游戏中的效果不同。"],
 ["종류별 정보 확인 필요","Check species-specific information","種類ごとの情報確認が必要","需要确认具体种类信息"],
 ["정글의 여러 장소에서 발견할 수 있습니다.","Found in various jungle areas.","ジャングルのさまざまな場所で見つかります。","可在丛林多个区域发现。"]),

 makeItem("molineria","plants","🌼",
 ["몰리네리아","Molineria","モリネリア","毛蕊花"],
 ["잎을 붕대 제작 재료로 활용하는 식물입니다.","A plant whose leaves are used for bandages.","葉を包帯の材料に使う植物です。","叶片可用于制作绷带。"],
 ["잎을 채집해 붕대 재료로 사용합니다.","Harvest the leaf for bandage crafting.","葉を採集して包帯に使います。","采集叶片用于制作绷带。"],
 ["정글에서 식물을 찾아 채집합니다.","Find and harvest the plant in the jungle.","ジャングルで植物を見つけて採集します。","在丛林中寻找并采集。"]),

 makeItem("tobacco-leaf","plants","🍃",
 ["담배 잎","Tobacco Leaf","タバコの葉","烟草叶"],
 ["게임 내 치료 아이템 제작에 사용되는 식물 재료입니다.","A plant material used in some in-game treatment items.","ゲーム内の治療アイテムに使う植物素材です。","用于部分游戏内治疗物品的植物材料。"],
 ["잎 붕대와 조합하는 치료 제작 항목이 있습니다.","Used with a leaf bandage in a treatment recipe.","葉の包帯と組み合わせる治療レシピがあります。","可与叶片绷带组合制作治疗物品。"],
 ["담배 식물을 찾아 잎을 채집합니다.","Find the plant and harvest its leaves.","植物を見つけて葉を採集します。","找到植物并采集叶片。"]),

 makeItem("plantain-lily","plants","🌿",
 ["플랜테인 릴리","Plantain Lily","ギボウシ","玉簪"],
 ["게임 내 치료 관련 재료로 쓰이는 식물입니다.","A plant used in some in-game treatment recipes.","ゲーム内の治療レシピに使う植物です。","用于部分游戏内治疗配方的植物。"],
 ["잎을 활용하는 치료 조합이 있습니다.","Its leaf is used in a treatment combination.","葉を使う治療レシピがあります。","叶片可用于治疗配方。"],
 ["식물을 찾아 잎을 채집합니다.","Find the plant and harvest its leaf.","植物を見つけて葉を採集します。","找到植物并采集叶片。"]),

 makeItem("banana-leaf","resources","🍃",
 ["바나나 잎","Banana Leaf","バナナの葉","香蕉叶"],
 ["건축과 여러 제작에 활용되는 큰 잎입니다.","A large leaf used in building and crafting.","建築やクラフトに使う大きな葉です。","用于建筑和制作的大型叶片。"],
 ["제작 불필요","No crafting required","製作不要","无需制作"],
 ["바나나 식물을 채집합니다.","Harvest banana plants.","バナナの植物を採集します。","采集香蕉植物。"]),

 makeItem("fish","food","🐟",
 ["물고기","Fish","魚","鱼"],
 ["물가에서 얻을 수 있는 식량입니다.","A food source found near water.","水辺で得られる食料です。","可在水边获得的食物。"],
 ["조리하거나 게임 내 음식 제작에 활용합니다.","Can be cooked or used in food crafting.","調理や料理に使います。","可用于烹饪或食物制作。"],
 ["게임 내 낚시와 채집 콘텐츠를 이용합니다.","Use in-game fishing and gathering mechanics.","ゲーム内の釣りや採集を利用します。","使用游戏中的钓鱼和采集机制。"]),

 makeItem("cooked-fish","food","🍽️",
 ["구운 생선","Cooked Fish","焼き魚","烤鱼"],
 ["조리한 생선 음식입니다.","Fish prepared by cooking.","調理した魚料理です。","烹饪后的鱼类食物。"],
 ["생선을 조리 시설에서 조리합니다.","Cook fish using a cooking structure.","調理設備で魚を調理します。","使用烹饪设施加工鱼。"],
 ["생선을 얻은 뒤 조리합니다.","Obtain fish and cook it.","魚を入手して調理します。","获得鱼后进行烹饪。"]),

 makeItem("cooked-meat","food","🍖",
 ["조리한 고기","Cooked Meat","調理した肉","熟肉"],
 ["조리한 고기 음식입니다.","Meat prepared by cooking.","調理した肉料理です。","烹饪后的肉类食物。"],
 ["게임 내 조리 시설을 이용합니다.","Use an in-game cooking structure.","ゲーム内の調理設備を使います。","使用游戏中的烹饪设施。"],
 ["게임 내 식량 획득 콘텐츠에서 얻은 재료를 조리합니다.","Cook ingredients obtained through in-game food gathering.","ゲーム内で入手した食材を調理します。","烹饪游戏中获得的食材。"]),

 makeItem("leaf-bandage","medicine","🩹",
 ["잎 붕대","Leaf Bandage","葉の包帯","叶片绷带"],
 ["기본적인 상처 관리에 사용하는 치료 아이템입니다.","A treatment item for basic wound care.","基本的な傷の手当に使うアイテムです。","用于基础伤口处理的治疗物品。"],
 ["몰리네리아 잎 1개","1 Molineria Leaf","モリネリアの葉 1枚","毛蕊花叶 1片"],
 ["몰리네리아를 채집해 잎을 사용합니다.","Harvest a Molineria leaf.","モリネリアの葉を採集します。","采集毛蕊花叶。"]),

 makeItem("ash-dressing","medicine","⚫",
 ["재 붕대","Ash Dressing","灰の包帯","灰烬绷带"],
 ["게임 내 특정 상처 관리에 사용하는 붕대입니다.","A bandage for a specific in-game wound condition.","特定の傷の手当に使う包帯です。","用于处理特定游戏内伤口状态的绷带。"],
 ["잎 붕대 1개 + 재 1개","1 Leaf Bandage + 1 Ash","葉の包帯 1個 + 灰 1個","叶片绷带 1个 + 灰烬 1个"],
 ["잎 붕대와 재를 준비합니다.","Prepare a leaf bandage and ash.","葉の包帯と灰を用意します。","准备叶片绷带和灰烬。"]),

 makeItem("tobacco-dressing","medicine","🍃",
 ["담배 붕대","Tobacco Dressing","タバコの包帯","烟草绷带"],
 ["게임 내 특정 상태 관리에 사용하는 치료 아이템입니다.","A treatment item for a specific in-game condition.","特定の状態の手当に使うアイテムです。","用于处理特定游戏内状态的治疗物品。"],
 ["잎 붕대 1개 + 담배 잎 1개","1 Leaf Bandage + 1 Tobacco Leaf","葉の包帯 1個 + タバコの葉 1枚","叶片绷带 1个 + 烟草叶 1片"],
 ["재료를 준비해 제작합니다.","Prepare the materials and craft it.","材料を用意して作ります。","准备材料后制作。"]),

 makeItem("honey-dressing","medicine","🍯",
 ["꿀 붕대","Honey Dressing","ハチミツの包帯","蜂蜜绷带"],
 ["꿀을 활용한 치료 아이템입니다.","A treatment item using honey.","ハチミツを使った治療アイテムです。","使用蜂蜜制作的治疗物品。"],
 ["잎 붕대 1개 + 벌집 1개","1 Leaf Bandage + 1 Honeycomb","葉の包帯 1個 + 蜂の巣 1個","叶片绷带 1个 + 蜂巢 1个"],
 ["벌집과 잎 붕대를 준비합니다.","Prepare honeycomb and a leaf bandage.","蜂の巣と葉の包帯を用意します。","准备蜂巢和叶片绷带。"]),

 makeItem("lily-dressing","medicine","🌿",
 ["릴리 붕대","Lily Dressing","リリーの包帯","百合绷带"],
 ["식물 잎을 활용하는 치료 아이템입니다.","A treatment item using a plant leaf.","植物の葉を使う治療アイテムです。","使用植物叶片制作的治疗物品。"],
 ["잎 붕대 1개 + 플랜테인 릴리 잎 1개","1 Leaf Bandage + 1 Plantain Lily Leaf","葉の包帯 1個 + ギボウシの葉 1枚","叶片绷带 1个 + 玉簪叶 1片"],
 ["재료를 채집해 조합합니다.","Collect and combine the materials.","材料を採集して組み合わせます。","采集材料并组合。"]),

 makeItem("shelter","building","🏕️",
 ["대피처","Shelter","シェルター","庇护所"],
 ["휴식과 거점 활동을 위한 기본 구조물입니다.","A basic structure for resting and base activities.","休息や拠点活動のための基本構造物です。","用于休息和基地活动的基础建筑。"],
 ["건축 노트에 표시된 재료를 확인합니다.","Check the materials listed in the building notebook.","建築ノートに表示された素材を確認します。","查看建筑笔记中列出的材料。"],
 ["건축 노트에서 설계 정보를 확인합니다.","Check its blueprint in the building notebook.","建築ノートで設計情報を確認します。","在建筑笔记中查看设计信息。"]),

 makeItem("bed","building","🛏️",
 ["침대","Bed","ベッド","床"],
 ["휴식과 수면에 사용하는 구조물입니다.","A structure for resting and sleeping.","休息や睡眠に使う構造物です。","用于休息和睡眠的建筑。"],
 ["건축 노트의 종류별 재료를 확인합니다.","Check the materials for the selected bed in the notebook.","建築ノートで種類ごとの素材を確認します。","在建筑笔记中查看对应材料。"],
 ["건축 노트에서 설계 정보를 확인합니다.","Check the blueprint in the building notebook.","建築ノートで設計情報を確認します。","在建筑笔记中查看设计信息。"]),

 makeItem("campfire","building","🔥",
 ["모닥불","Campfire","焚き火","营火"],
 ["요리와 불 관련 활동에 사용하는 시설입니다.","A structure used for cooking and fire-related activities.","料理や火に関する活動に使う設備です。","用于烹饪和火相关活动的设施。"],
 ["건축 노트에서 모닥불 설계를 확인합니다.","Check the campfire blueprint in the notebook.","建築ノートで焚き火の設計を確認します。","在建筑笔记中查看营火设计。"],
 ["건축 노트에서 설계 정보를 확인합니다.","Check the blueprint in the building notebook.","建築ノートで設計情報を確認します。","在建筑笔记中查看设计信息。"]),

 makeItem("water-collector","building","💧",
 ["빗물 수집기","Water Collector","雨水収集器","集水器"],
 ["빗물을 모으는 시설입니다.","A structure that collects rainwater.","雨水を集める設備です。","收集雨水的设施。"],
 ["긴 막대기·막대기·밧줄·바나나 잎이 사용되는 설계가 알려져 있습니다. 정확한 수량은 게임 내 노트를 확인하세요.","A known design uses long sticks, sticks, rope and banana leaves. Check exact quantities in-game.","長い棒・棒・ロープ・バナナの葉を使う設計が知られています。正確な数はゲーム内で確認してください。","已知设计使用长木棍、木棍、绳子和香蕉叶，具体数量请查看游戏内笔记。"],
 ["관련 설계도를 찾아 건축 노트에 등록합니다.","Find its blueprint and register it in the notebook.","設計図を見つけて建築ノートに登録します。","找到蓝图并登记到建筑笔记。"]),

 makeItem("storage","building","📦",
 ["보관 시설","Storage","収納設備","储存设施"],
 ["아이템을 정리하고 보관하는 시설입니다.","A structure for organizing and storing items.","アイテムを整理・保管する設備です。","用于整理和储存物品的设施。"],
 ["건축 노트에서 보관 시설 종류를 확인합니다.","Check storage types in the building notebook.","建築ノートで収納設備の種類を確認します。","在建筑笔记中查看储存设施种类。"],
 ["건축 노트에서 설계 정보를 확인합니다.","Check the blueprint in the building notebook.","建築ノートで設計情報を確認します。","在建筑笔记中查看设计信息。"]),

 makeItem("mud-mixer","building","🪣",
 ["진흙 혼합기","Mud Mixer","泥の混合設備","泥浆搅拌器"],
 ["진흙 관련 건축 재료를 준비하는 시설입니다.","A structure for preparing mud-based building materials.","泥を使った建築素材を準備する設備です。","用于准备泥土建筑材料的设施。"],
 ["건축 노트의 재료 목록을 확인합니다.","Check the material list in the building notebook.","建築ノートの素材一覧を確認します。","查看建筑笔记中的材料清单。"],
 ["관련 설계도를 확인합니다.","Find its blueprint.","設計図を確認します。","查看相关蓝图。"]),

 makeItem("pottery-table","building","🏺",
 ["도자기 작업대","Pottery Table","陶器作業台","陶器工作台"],
 ["도자기 관련 제작에 사용하는 작업 시설입니다.","A workstation for pottery-related crafting.","陶器関連のクラフトに使う作業設備です。","用于陶器制作的工作设施。"],
 ["건축 노트와 제작 노트를 확인합니다.","Check the building and crafting notebooks.","建築ノートとクラフトノートを確認します。","查看建筑和制作笔记。"],
 ["관련 설계 정보를 확인합니다.","Find its blueprint.","設計情報を確認します。","查看相关设计信息。"]),

 makeItem("paintbrush","tools","🖌️",
 ["붓","Paintbrush","筆","画笔"],
 ["건축물과 장식에 색을 칠하는 데 사용합니다.","Used to paint structures and decorations.","建築物や装飾に色を塗る道具です。","用于给建筑和装饰上色。"],
 ["섬유 + 밧줄 + 막대기","Fiber + Rope + Stick","繊維 + ロープ + 棒","纤维 + 绳子 + 木棍"],
 ["재료를 모아 제작합니다.","Craft from the required materials.","材料を集めて作ります。","收集材料后制作。"]),

 makeItem("capybara","animals","🐹",
 ["카피바라","Capybara","カピバラ","水豚"],
 ["게임의 동물 사육 및 교감 콘텐츠에 등장합니다.","Appears in animal husbandry and interaction content.","動物飼育や交流コンテンツに登場します。","出现在动物饲养和互动内容中。"],
 ["아이템 제작 대상이 아닙니다.","Not a crafting item.","クラフトアイテムではありません。","不是制作物品。"],
 ["게임 내 동물 서식 지역에서 만날 수 있습니다.","Encounter it in its in-game habitat.","ゲーム内の生息地域で出会えます。","可在游戏中的栖息区域遇到。"]),

 makeItem("tapir","animals","🐾",
 ["맥","Tapir","バク","貘"],
 ["정글에 등장하는 동물이며 사육 콘텐츠에도 등장합니다.","A jungle animal that also appears in husbandry content.","ジャングルに登場し、飼育コンテンツにも登場します。","丛林动物，也出现在饲养内容中。"],
 ["아이템 제작 대상이 아닙니다.","Not a crafting item.","クラフトアイテムではありません。","不是制作物品。"],
 ["게임 내 서식 지역에서 확인합니다.","Find it in its in-game habitat.","ゲーム内の生息地域で確認します。","在游戏中的栖息区域寻找。"]),

 makeItem("peccary","animals","🐗",
 ["페커리","Peccary","ペッカリー","西貒"],
 ["정글에 등장하는 동물입니다.","An animal found in the jungle.","ジャングルに生息する動物です。","生活在丛林中的动物。"],
 ["아이템 제작 대상이 아닙니다.","Not a crafting item.","クラフトアイテムではありません。","不是制作物品。"],
 ["게임 내 서식 지역에서 확인합니다.","Find it in its in-game habitat.","ゲーム内の生息地域で確認します。","在游戏中的栖息区域寻找。"]),

 makeItem("armadillo","animals","🦔",
 ["아르마딜로","Armadillo","アルマジロ","犰狳"],
 ["게임에 등장하는 동물이며 관련 재료가 있습니다.","An animal in the game with related materials.","ゲームに登場し、関連素材があります。","游戏中的动物，有相关材料。"],
 ["아이템 제작 대상이 아닙니다.","Not a crafting item.","クラフトアイテムではありません。","不是制作物品。"],
 ["게임 내 서식 지역에서 확인합니다.","Find it in its in-game habitat.","ゲーム内の生息地域で確認します。","在游戏中的栖息区域寻找。"]),

 makeItem("anteater","animals","🐜",
 ["개미핥기","Anteater","アリクイ","食蚁兽"],
 ["정글 생태계에 등장하는 동물입니다.","An animal found in the jungle ecosystem.","ジャングルの生態系に登場する動物です。","丛林生态中的动物。"],
 ["아이템 제작 대상이 아닙니다.","Not a crafting item.","クラフトアイテムではありません。","不是制作物品。"],
 ["게임 내 서식 지역에서 확인합니다.","Find it in its in-game habitat.","ゲーム内の生息地域で確認します。","在游戏中的栖息区域寻找。"]),

 makeItem("macaw","animals","🦜",
 ["마코앵무","Macaw","コンゴウインコ","金刚鹦鹉"],
 ["깃털 등 자연 자원과 관련된 새입니다.","A bird associated with natural resources such as feathers.","羽などの自然素材に関係する鳥です。","与羽毛等自然资源有关的鸟类。"],
 ["아이템 제작 대상이 아닙니다.","Not a crafting item.","クラフトアイテムではありません。","不是制作物品。"],
 ["정글의 나무와 숲 주변에서 관찰할 수 있습니다.","Observe it around jungle trees and forest areas.","ジャングルの木や森の周辺で観察できます。","可在丛林树木和森林附近观察到。"]),

 makeItem("honeycomb","resources","🍯",
 ["벌집","Honeycomb","蜂の巣","蜂巢"],
 ["음식과 일부 치료 제작에 사용되는 자원입니다.","A resource used in food and some treatment crafting.","食べ物や一部の治療クラフトに使う素材です。","用于食物和部分治疗制作的资源。"],
 ["잎 붕대와 조합하는 치료 제작이 있습니다.","Used with a leaf bandage in a treatment recipe.","葉の包帯と組み合わせる治療レシピがあります。","可与叶片绷带组合制作治疗物品。"],
 ["게임 내 벌집이 있는 장소에서 확인합니다.","Find it at in-game honeycomb locations.","ゲーム内の蜂の巣がある場所で確認します。","在游戏中有蜂巢的地点寻找。"]),

 makeItem("egg","food","🥚",
 ["알","Egg","卵","蛋"],
 ["게임 내에서 얻을 수 있는 식량 자원입니다.","A food resource found in the game.","ゲーム内で入手できる食料資源です。","游戏中可获得的食物资源。"],
 ["조리 가능 여부는 게임 내 정보를 확인합니다.","Check in-game information for cooking options.","調理できるかゲーム内情報を確認します。","查看游戏内信息确认是否可以烹饪。"],
 ["새 둥지 등 관련 장소를 확인합니다.","Check related locations such as nests.","巣など関連する場所を確認します。","查看鸟巢等相关地点。"]),

 makeItem("larva","resources","🐛",
 ["유충","Larva","幼虫","幼虫"],
 ["게임 내 자원과 일부 음식 시스템에 등장합니다.","Appears in resource and food systems.","資源や食料システムに登場します。","出现在资源和食物系统中。"],
 ["용도는 게임 내 아이템 설명을 확인합니다.","Check the in-game item description for its use.","用途はゲーム内の説明を確認します。","查看游戏内物品说明了解用途。"],
 ["게임 내 관련 자원에서 확인합니다.","Find it through related in-game resources.","ゲーム内の関連資源から入手します。","通过游戏内相关资源获得。"]),

 makeItem("maggot","resources","🐛",
 ["구더기","Maggot","ウジ","蛆虫"],
 ["게임 내 자원 시스템에 등장하는 재료입니다.","A material appearing in the game's resource system.","ゲーム内の資源システムに登場する素材です。","游戏资源系统中的材料。"],
 ["정확한 사용 정보 확인 필요","Exact use needs verification","正確な用途は確認が必要","需要确认具体用途"],
 ["게임 내 관련 자원에서 확인합니다.","Find it through related in-game resources.","ゲーム内の関連資源から入手します。","通过游戏内相关资源获得。"])
];

/* ==========================================
   APP STATE
========================================== */

let lang = "ko";
let page = "home";
let category = "all";
let selectedGuide = null;
let selectedItem = null;

/* ==========================================
   STYLES AND NAVIGATION
========================================== */

function installStyles() {
 if ($("#wikiExtraStyles")) return;
 const style = document.createElement("style");
 style.id = "wikiExtraStyles";
 style.textContent = `
  #wikiNavigation{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0}
  #wikiNavigation button,.wiki-nav button,.wiki-card button{
   cursor:pointer;border:1px solid #45624b;background:#18271d;
   color:inherit;border-radius:10px;padding:10px 14px
  }
  #wikiNavigation button.active,.wiki-nav button.active{
   background:#326b40;border-color:#62a875
  }
  #wikiMain{width:100%;margin-top:18px}
  .wiki-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;margin:18px 0}
  .wiki-card,.wiki-article,.wiki-home-card{
   background:#17251c;border:1px solid #36523d;border-radius:14px;padding:18px
  }
  .wiki-card h3{margin:8px 0}
  .wiki-card p,.wiki-article p,.wiki-article li{line-height:1.75}
  .wiki-article{margin:14px 0}
  .wiki-article li{margin:9px 0}
  .wiki-tip{padding:14px;border-radius:10px;background:#263b2b;margin-top:18px}
  .wiki-search{width:100%;box-sizing:border-box;padding:13px;border-radius:10px;border:1px solid #45624b;background:#101a13;color:inherit}
  .wiki-nav{display:flex;flex-wrap:wrap;gap:8px;margin:15px 0}
  .wiki-count{opacity:.8}
  .wiki-hidden{display:none!important}
  .wiki-tag{display:inline-block;padding:4px 9px;border-radius:20px;background:#263b2b;margin:3px;font-size:12px}
  .wiki-detail-row{padding:12px 0;border-bottom:1px solid #36523d}
  .wiki-detail-row:last-child{border:0}
 `;
 document.head.appendChild(style);
}

function ensureNavigation() {
 if ($("#wikiNavigation")) return;
 const nav = document.createElement("nav");
 nav.id = "wikiNavigation";
 const hero = $("#heroTitle");
 const anchor = hero?.parentElement || $("#listTitle");
 if (anchor) anchor.insertAdjacentElement("afterend",nav);
 else document.body.prepend(nav);

 const main = document.createElement("main");
 main.id = "wikiMain";
 nav.insertAdjacentElement("afterend",main);
}

function renderLanguage() {
 const w = LANG[lang];
 $("#heroTitle").textContent = w.title;
 $("#heroText").textContent = w.subtitle;
 $("#listTitle").textContent = w.items;
 $("#search").placeholder = w.search;
}

function renderNavigation() {
 const w = LANG[lang];
 $("#wikiNavigation").innerHTML = `
  <button data-page="home" class="${page==="home"?"active":""}">${esc(w.home)}</button>
  <button data-page="guide" class="${page==="guide"?"active":""}">${esc(w.guide)}</button>
  <button data-page="items" class="${page==="items"?"active":""}">${esc(w.items)}</button>
 `;
}

/* ==========================================
   HOME
========================================== */

function renderHome() {
 const w = LANG[lang];
 const categories = ["resources","tools","plants","food","medicine","building","animals"];
 $("#wikiMain").innerHTML = `
  <section class="wiki-home-card">
   <h2>🌴 ${esc(w.title)}</h2>
   <p>${esc(w.subtitle)}</p>
   <p><strong>${ITEMS.length}</strong> ${esc(w.count)}</p>
   <div>${categories.map(c=>`<span class="wiki-tag">${esc(w[c])}</span>`).join("")}</div>
  </section>
  <h2>📖 ${esc(w.guideTitle)}</h2>
  <div class="wiki-grid">
   ${w.guides.map((g,i)=>`
    <article class="wiki-card">
     <h3>${i+1}. ${esc(g[0])}</h3>
     <p>${esc(g[1])}</p>
     <button data-guide="${i}">${esc(w.read)} →</button>
    </article>
   `).join("")}
  </div>
  <section class="wiki-home-card">
   <h2>🎒 ${esc(w.items)}</h2>
   <p>${ITEMS.length} ${esc(w.count)}</p>
   <button data-open-items="true">${esc(w.items)} →</button>
  </section>
  <p class="wiki-count">${esc(w.notice)}</p>
 `;
}

/* ==========================================
   GUIDES
========================================== */

function renderGuideList() {
 const w = LANG[lang];
 $("#wikiMain").innerHTML = `
  <h2>📖 ${esc(w.guideTitle)}</h2>
  <div class="wiki-grid">
   ${w.guides.map((g,i)=>`
    <article class="wiki-card">
     <h3>${i+1}. ${esc(g[0])}</h3>
     <p>${esc(g[1])}</p>
     <button data-guide="${i}">${esc(w.read)} →</button>
    </article>
   `).join("")}
  </div>
 `;
}

function showGuide(index) {
 const w = LANG[lang];
 const g = w.guides[index];
 if (!g) return;
 selectedGuide = index;
 page = "guide";
 renderNavigation();
 $("#wikiMain").innerHTML = `
  <article class="wiki-article">
   <button data-guide-back="true">← ${esc(w.back)}</button>
   <h1>📖 ${esc(g[0])}</h1>
   <p>${esc(g[1])}</p>
   <h2>${esc(w.guideTitle)}</h2>
   <ol>${g[2].map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
   <div class="wiki-tip"><strong>💡 ${esc(w.tip)}</strong><p>${esc(g[3])}</p></div>
   <p>${esc(w.notice)}</p>
  </article>
 `;
}

/* ==========================================
   ITEMS
========================================== */

function renderItemPage() {
 const w = LANG[lang];
 const cats = ["all","resources","tools","plants","food","medicine","building","animals"];
 $("#wikiMain").innerHTML = `
  <section>
   <h2>🎒 ${esc(w.items)}</h2>
   <input class="wiki-search" id="wikiSearch" placeholder="${esc(w.search)}">
   <div class="wiki-nav" id="wikiCategories">
    ${cats.map(c=>`
     <button data-category="${c}" class="${category===c?"active":""}">${esc(w[c])}</button>
    `).join("")}
   </div>
   <p id="wikiCount" class="wiki-count"></p>
   <div class="wiki-grid" id="wikiItemList"></div>
  </section>
 `;
 renderItemList();
}

function localized(obj) {
 return obj?.[lang] || obj?.ko || "";
}

function renderItemList() {
 const query = ($("#wikiSearch")?.value || "").trim().toLowerCase();
 const filtered = ITEMS.filter(item=>{
  const categoryMatch = category==="all" || item.cat===category;
  const searchable = [
   ...Object.values(item.name),
   ...Object.values(item.desc),
   ...Object.values(item.crafting),
   ...Object.values(item.obtaining)
  ].join(" ").toLowerCase();
  return categoryMatch && searchable.includes(query);
 });

 $("#wikiCount").textContent = `${filtered.length} / ${ITEMS.length}`;
 $("#wikiItemList").innerHTML = filtered.length ? filtered.map(item=>`
  <article class="wiki-card">
   <div style="font-size:32px">${item.emoji}</div>
   <h3>${esc(localized(item.name))}</h3>
   <p>${esc(localized(item.desc))}</p>
   <button data-item="${item.id}">${esc(LANG[lang].read)} →</button>
  </article>
 `).join("") : `<p>${esc(LANG[lang].empty)}</p>`;
}

function showItem(id) {
 const item = ITEMS.find(x=>x.id===id);
 if (!item) return;
 selectedItem = id;
 const w = LANG[lang];

 $("#wikiMain").innerHTML = `
  <article class="wiki-article">
   <button data-item-back="true">← ${esc(w.back)}</button>
   <h1>${item.emoji} ${esc(localized(item.name))}</h1>
   <span class="wiki-tag">${esc(w[item.cat])}</span>
   <div class="wiki-detail-row">
    <h2>${esc(w.description)}</h2>
    <p>${esc(localized(item.desc))}</p>
   </div>
   <div class="wiki-detail-row">
    <h2>🛠️ ${esc(w.recipe)}</h2>
    <p>${esc(localized(item.crafting) || w.recipeUnknown)}</p>
   </div>
   <div class="wiki-detail-row">
    <h2>📍 ${esc(w.location)}</h2>
    <p>${esc(localized(item.obtaining) || w.locationUnknown)}</p>
   </div>
   <p>${esc(w.notice)}</p>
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
  renderGuideList();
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

 const catButton = event.target.closest("[data-category]");
 if (catButton) {
  category = catButton.dataset.category;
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
   MAIN
========================================== */

function render() {
 renderLanguage();
 renderNavigation();

 if (page==="home") renderHome();
 if (page==="guide") renderGuideList();
 if (page==="items") renderItemPage();
}

function initialize() {
 const required = [
  "#heroTitle","#heroText","#search","#listTitle",
  "#categories","#count","#items","#detail","#language"
 ];

 if (required.some(s=>!$(s))) {
  console.error("GREEN HELL WIKI: HTML element missing.");
  return;
 }

 installStyles();
 ensureNavigation();

 ["#categories","#count","#items","#detail","#search"].forEach(s=>{
  $(s).classList.add("wiki-hidden");
 });

 $("#language").addEventListener("change",event=>{
  if (LANG[event.target.value]) {
   lang = event.target.value;
   render();
  }
 });

 render();

 console.log("GREEN HELL WIKI 3.0 ready!");
 console.log("Unique encyclopedia entries:",ITEMS.length);
}

initialize();
   
 // 추가 도구 6종
 makeItem("hand-drill-plank","tools","🪵",
  ["판자 손 드릴","Hand Drill Plank","板のハンドドリル","木板手摇钻"],
  ["판자를 이용해 불씨를 만드는 도구입니다.","A fire-starting tool using a plank.","板を使って火種を作る道具です。","使用木板制造火种的工具。"],
  ["작은 막대기 1개 + 판자 1개","1 Small Stick + 1 Plank","小さな棒 1本 + 板 1枚","小木棍 1根 + 木板 1块"],
  ["재료를 조합해 제작합니다.","Craft using the listed materials.","材料を組み合わせて作ります。","组合材料制作。"]),

 makeItem("weak-torch","tools","🔥",
  ["약한 횃불","Weak Torch","弱いたいまつ","简易火把"],
  ["어두운 곳을 밝히는 기본 횃불입니다.","A basic torch for lighting dark areas.","暗い場所を照らす基本的なたいまつです。","用于照亮黑暗区域的基础火把。"],
  ["막대기 1개 + 밧줄 1개","1 Stick + 1 Rope","棒 1本 + ロープ 1本","木棍 1根 + 绳子 1根"],
  ["재료를 조합해 제작합니다.","Craft using the listed materials.","材料を組み合わせて作ります。","组合材料制作。"]),

 makeItem("tribal-firestarter","tools","🔥",
  ["부족민 불 피우개","Tribal Firestarter","部族の火起こし道具","部落生火器"],
  ["불을 피우는 데 사용하는 특별한 도구입니다.","A special tool for starting fires.","火を起こすための特別な道具です。","用于生火的特殊工具。"],
  ["막대기 2개 + 밧줄 2개","2 Sticks + 2 Ropes","棒 2本 + ロープ 2本","木棍 2根 + 绳子 2根"],
  ["부족민 마을의 관련 설계 정보를 확인합니다.","Check the relevant blueprint at a tribal village.","部族の村で関連設計を確認します。","在部落村庄寻找相关蓝图。"]),

 makeItem("bamboo-fishing-rod","tools","🎣",
  ["대나무 낚싯대","Bamboo Fishing Rod","竹の釣り竿","竹鱼竿"],
  ["대나무로 만든 낚시 도구입니다.","A fishing tool made from bamboo.","竹で作られた釣り道具です。","用竹子制作的钓鱼工具。"],
  ["긴 대나무 막대기 1개 + 밧줄 1개 + 깃털 2개 + 브라질너트 껍질 1개","1 Long Bamboo Stick + 1 Rope + 2 Feathers + 1 Brazil Nut Shell","長い竹 1本 + ロープ 1本 + 羽 2枚 + ブラジルナッツの殻 1個","长竹棍 1根 + 绳子 1根 + 羽毛 2根 + 巴西坚果壳 1个"],
  ["재료를 모아 제작합니다.","Collect the materials and craft it.","材料を集めて作ります。","收集材料后制作。"]),

 makeItem("fish-hook","tools","🎣",
  ["물고기 뼈 낚싯바늘","Fish Hook","魚の骨の釣り針","鱼骨鱼钩"],
  ["낚시에 사용하는 낚싯바늘입니다.","A hook used for fishing.","釣りに使う釣り針です。","用于钓鱼的鱼钩。"],
  ["물고기 뼈 1개","1 Fish Bone","魚の骨 1個","鱼骨 1个"],
  ["물고기 뼈를 가공해 제작합니다.","Craft using a fish bone.","魚の骨を加工して作ります。","使用鱼骨制作。"]),

 makeItem("bone-hook","tools","🪝",
  ["뼈 낚싯바늘","Bone Hook","骨の釣り針","骨钩"],
  ["낚시에 사용하는 뼈 재료의 낚싯바늘입니다.","A fishing hook made from bone material.","骨素材で作られた釣り針です。","使用骨材料制作的鱼钩。"],
  ["뼈 바늘 1개","1 Bone Needle","骨の針 1本","骨针 1根"],
  ["뼈를 가공해 얻은 바늘을 사용합니다.","Use a needle obtained by processing bone.","骨を加工して得た針を使います。","使用加工骨头得到的骨针。"])
]
