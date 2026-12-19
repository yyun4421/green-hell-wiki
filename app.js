
"use strict";

/* ==========================================
   GREEN HELL WIKI 2.0
   Survival Guide + Item Encyclopedia
   ========================================== */

const LANG = {
 ko: {
  title:"GREEN HELL WIKI",
  subtitle:"정글에서 살아남기 위한 모든 지식",
  home:"홈",
  guide:"생존 가이드북",
  items:"아이템 도감",
  search:"검색...",
  all:"전체",
  tools:"도구",
  resources:"자원",
  plants:"식물",
  food:"음식",
  building:"건축",
  weapons:"무기",
  read:"읽어보기",
  back:"뒤로 가기",
  description:"설명",
  recipe:"제작 정보",
  location:"획득 정보",
  notice:"게임 버전에 따라 정보가 달라질 수 있습니다.",
  empty:"검색 결과가 없습니다.",
  guides:[
   {
    title:"처음 정글에 도착했다면?",
    intro:"처음에는 주변을 살피고 기본적인 생존 준비부터 시작하세요.",
    steps:[
     "주변 환경과 이동할 수 있는 길을 살펴봅니다.",
     "주변에서 기본 자원을 찾아봅니다.",
     "물을 확보할 수 있는 장소를 확인합니다.",
     "먹을 수 있는 음식인지 종류를 확인합니다.",
     "휴식할 수 있는 장소를 준비합니다."
    ],
    tip:"처음부터 멀리 이동하기보다는 주변 환경을 익히는 것이 좋습니다."
   },
   {
    title:"물 관리 가이드",
    intro:"정글에서는 물을 확보하고 안전하게 관리하는 것이 중요합니다.",
    steps:[
     "물을 얻을 수 있는 장소를 찾아봅니다.",
     "물을 담을 수 있는 용기를 준비합니다.",
     "게임 내 물 상태와 오염 여부를 확인합니다.",
     "물을 마시기 전 게임에서 안내하는 처리 방법을 확인합니다."
    ],
    tip:"게임에 표시되는 물의 상태를 꼭 확인하세요."
   },
   {
    title:"음식과 영양 관리",
    intro:"다양한 음식으로 캐릭터의 영양 상태를 관리하세요.",
    steps:[
     "주변에서 얻을 수 있는 식량을 확인합니다.",
     "식물과 열매의 종류를 구별합니다.",
     "먹을 수 있는 음식인지 확인합니다.",
     "조리할 수 있는 음식은 게임 내 조리 정보를 확인합니다.",
     "영양 상태를 주기적으로 살펴봅니다."
    ],
    tip:"이름이나 생김새만 보고 식물을 먹지 말고 게임 내 정보를 확인하세요."
   },
   {
    title:"첫 번째 거점 만들기",
    intro:"탐험 중 돌아와 쉴 수 있는 장소를 준비해 보세요.",
    steps:[
     "주변 환경을 확인하고 거점 위치를 정합니다.",
     "건축에 필요한 자원을 확인합니다.",
     "게임의 건축 메뉴에서 만들 수 있는 구조물을 확인합니다.",
     "휴식 장소를 준비합니다.",
     "보관과 물 관리 시설을 차근차근 추가합니다."
    ],
    tip:"처음에는 작은 거점부터 시작해도 충분합니다."
   },
   {
    title:"정글 탐험 준비",
    intro:"탐험을 떠나기 전 필요한 정보를 확인하세요.",
    steps:[
     "현재 위치와 지도를 확인합니다.",
     "음식과 물 상태를 점검합니다.",
     "필요한 도구를 챙깁니다.",
     "이동할 지역을 미리 확인합니다.",
     "돌아올 방향을 기억해 둡니다."
    ],
    tip:"탐험할 때는 현재 위치와 이동 경로를 계속 확인하세요."
   }
  ]
 },
 en:{
  title:"GREEN HELL WIKI",
  subtitle:"Knowledge for surviving the jungle",
  home:"Home",guide:"Survival Guide",items:"Item Guide",
  search:"Search...",all:"All",tools:"Tools",
  resources:"Resources",plants:"Plants",food:"Food",
  building:"Building",weapons:"Weapons",read:"Read",
  back:"Back",description:"Description",
  recipe:"Crafting information",location:"Where to find",
  notice:"Information may vary by game version.",
  empty:"No results found.",
  guides:[
   {title:"Your first moments in the jungle",
    intro:"Start by learning about your surroundings.",
    steps:["Look around and check nearby paths.","Find basic resources.","Look for water sources.","Identify available food.","Prepare a resting place."],
    tip:"Learn your surroundings before travelling far."},
   {title:"Water management",
    intro:"Finding and managing water is important.",
    steps:["Look for water sources.","Prepare a suitable container.","Check the water status in the game.","Follow the in-game water treatment information."],
    tip:"Always check the water status shown in the game."},
   {title:"Food and nutrition",
    intro:"Manage your character's nutrition with different foods.",
    steps:["Look for available food.","Identify plants and fruits.","Check whether food is edible.","Check cooking information.","Monitor nutrition."],
    tip:"Do not eat unidentified plants."},
   {title:"Building your first base",
    intro:"Prepare a place where you can rest.",
    steps:["Choose a suitable location.","Check required materials.","Review available structures.","Prepare a resting area.","Add storage and water facilities."],
    tip:"Start with a small base."},
   {title:"Preparing for exploration",
    intro:"Check your supplies before travelling.",
    steps:["Check your map and position.","Review food and water.","Bring necessary tools.","Check your destination.","Remember your return route."],
    tip:"Keep track of your position and route."}
  ]
 },
 ja:{
  title:"GREEN HELL WIKI",
  subtitle:"ジャングルで生き抜くための知識",
  home:"ホーム",guide:"サバイバルガイド",items:"アイテム図鑑",
  search:"検索...",all:"すべて",tools:"道具",
  resources:"資源",plants:"植物",food:"食べ物",
  building:"建築",weapons:"武器",read:"読む",
  back:"戻る",description:"説明",recipe:"クラフト情報",
  location:"入手情報",notice:"情報はゲームのバージョンによって異なる場合があります。",
  empty:"検索結果がありません。",
  guides:[
   {title:"ジャングルに到着したら",intro:"まず周囲の環境を確認しましょう。",
    steps:["周囲や道を確認します。","基本的な資源を探します。","水を確保できる場所を探します。","食べ物の種類を確認します。","休める場所を準備します。"],tip:"遠くへ行く前に周囲を覚えましょう。"},
   {title:"水の管理",intro:"水の確保と管理は重要です。",
    steps:["水源を探します。","容器を準備します。","水の状態を確認します。","ゲーム内の処理方法を確認します。"],tip:"水の状態を必ず確認しましょう。"},
   {title:"食べ物と栄養",intro:"さまざまな食べ物で栄養を管理します。",
    steps:["食料を探します。","植物や果物を見分けます。","食べられるか確認します。","調理情報を確認します。","栄養状態を確認します。"],tip:"種類が分からない植物は食べないでください。"},
   {title:"最初の拠点",intro:"休める場所を準備しましょう。",
    steps:["場所を選びます。","必要な材料を確認します。","建築メニューを確認します。","休憩場所を準備します。","収納や水の設備を追加します。"],tip:"小さな拠点から始めましょう。"},
   {title:"探検の準備",intro:"出発前に持ち物を確認しましょう。",
    steps:["地図と位置を確認します。","食料と水を確認します。","必要な道具を準備します。","目的地を確認します。","帰り道を覚えておきます。"],tip:"現在地と移動ルートを確認しましょう。"}
  ]
 },
 zh:{
  title:"GREEN HELL WIKI",
  subtitle:"丛林生存知识",
  home:"首页",guide:"生存指南",items:"物品图鉴",
  search:"搜索...",all:"全部",tools:"工具",
  resources:"资源",plants:"植物",food:"食物",
  building:"建造",weapons:"武器",read:"阅读",
  back:"返回",description:"说明",recipe:"制作信息",
  location:"获取信息",notice:"信息可能因游戏版本而异。",
  empty:"没有找到结果。",
  guides:[
   {title:"刚到丛林怎么办？",intro:"首先了解周围环境。",
    steps:["观察周围环境和道路。","寻找基础资源。","寻找水源。","确认食物种类。","准备休息地点。"],tip:"先熟悉周围环境，再进行远距离探索。"},
   {title:"水资源管理",intro:"寻找和管理水资源非常重要。",
    steps:["寻找水源。","准备合适的容器。","检查游戏中的水质状态。","查看游戏内的处理方法。"],tip:"记得检查游戏显示的水质状态。"},
   {title:"食物与营养",intro:"使用不同食物管理角色的营养。",
    steps:["寻找食物。","识别植物和果实。","确认食物是否可以食用。","查看烹饪信息。","检查营养状态。"],tip:"不要食用无法识别的植物。"},
   {title:"建造第一个基地",intro:"准备一个可以休息的地方。",
    steps:["选择合适的位置。","检查所需材料。","查看建筑菜单。","准备休息区域。","增加储存和供水设施。"],tip:"从小型基地开始。"},
   {title:"探索准备",intro:"出发前检查携带物品。",
    steps:["查看地图和位置。","检查食物和水。","准备必要工具。","确认目的地。","记住返回路线。"],tip:"持续确认当前位置和路线。"}
  ]
 }
};

/* ==========================================
   ITEM DATABASE
========================================== */

const ITEMS = [
 ["stick","resources","🪵","막대기","Stick","棒","木棍","다양한 제작에 사용하는 기본 자원.","A basic crafting resource."],
 ["stone","resources","🪨","돌","Stone","石","石头","도구 제작에 사용하는 기본 자원.","A basic resource for tools."],
 ["stone-blade","tools","🔪","돌 칼날","Stone Blade","石の刃","石刀刃","돌을 가공해 만드는 도구입니다.","A tool made by processing stone."],
 ["small-fire","building","🔥","작은 불","Small Fire","小さな火","小型火堆","요리와 생존 활동에 사용합니다.","Used for cooking and survival."],
 ["fishing-rod","tools","🎣","낚싯대","Fishing Rod","釣り竿","钓鱼竿","낚시에 사용하는 도구입니다.","A tool used for fishing."],
 ["bamboo-fishing-rod","tools","🎣","대나무 낚싯대","Bamboo Fishing Rod","竹の釣り竿","竹制钓鱼竿","대나무로 만든 낚싯대입니다.","A fishing rod made with bamboo."],
 ["fish-hook","tools","🪝","낚시 바늘","Fish Hook","釣り針","鱼钩","낚시에 사용하는 부품입니다.","A fishing accessory."],
 ["bone-hook","tools","🪝","뼈 낚시 바늘","Bone Hook","骨の釣り針","骨制鱼钩","뼈를 활용한 낚시 바늘입니다.","A hook made using bone."],
 ["hand-drill","tools","🪵","손 비빔식 불 피우개","Hand Drill","ハンドドリル","手摇钻","불씨를 만드는 도구입니다.","A tool for creating an ember."],
 ["torch","tools","🔥","횃불","Torch","たいまつ","火把","주변을 밝히는 광원입니다.","A portable light source."],
 ["coconut-bidon","tools","🥥","코코넛 물통","Coconut Bidon","ココナッツ水筒","椰子水壶","물을 담는 용기입니다.","A container for carrying water."],
 ["coconut-bowl","tools","🥥","코코넛 그릇","Coconut Bowl","ココナッツの器","椰子碗","코코넛으로 만든 그릇입니다.","A bowl made using coconut."],
 ["bamboo-bowl","tools","🎋","대나무 그릇","Bamboo Bowl","竹の器","竹碗","대나무로 만든 그릇입니다.","A bowl made using bamboo."],
 ["wooden-spoon","tools","🥄","나무 숟가락","Wooden Spoon","木のスプーン","木勺","음식을 다룰 때 사용하는 도구입니다.","A utensil for handling food."],
 ["long-stick","resources","🌳","긴 막대기","Long Stick","長い棒","长木棍","제작과 건축에 활용되는 자원입니다.","A resource for crafting and building."],
 ["rope","resources","🪢","밧줄","Rope","ロープ","绳子","제작과 건축에 활용되는 재료입니다.","A crafting and building material."],
 ["feather","resources","🪶","깃털","Feather","羽","羽毛","정글에서 얻을 수 있는 자연 재료입니다.","A natural jungle resource."],
 ["bone","resources","🦴","뼈","Bone","骨","骨头","일부 제작에 활용하는 재료입니다.","A material used in some crafting."],
 ["ash","resources","⚫","재","Ash","灰","灰烬","불을 사용한 뒤 얻을 수 있는 자원입니다.","A resource associated with fire."],
 ["charcoal","resources","⚫","숯","Charcoal","木炭","木炭","불과 관련된 자원입니다.","A resource related to fire."],
 ["bamboo","resources","🎋","대나무","Bamboo","竹","竹子","도구와 건축에 활용되는 자원입니다.","A resource for tools and structures."],
 ["banana","plants","🍌","바나나","Banana","バナナ","香蕉","정글에서 찾을 수 있는 열매입니다.","A fruit found in the jungle."],
 ["coconut","plants","🥥","코코넛","Coconut","ココナッツ","椰子","음식과 용기로 활용할 수 있는 열매입니다.","A fruit with several uses."],
 ["mushroom","plants","🍄","버섯","Mushroom","キノコ","蘑菇","종류를 확인해야 하는 야생 버섯입니다.","A wild mushroom; identify its type."],
 ["wild-plant","plants","🌿","야생 식물","Wild Plant","野生植物","野生植物","종류에 따라 특징이 다릅니다.","Properties depend on the species."],
 ["fish","food","🐟","물고기","Fish","魚","鱼","물가에서 얻을 수 있는 식량입니다.","A food source found near water."],
 ["cooked-fish","food","🍽️","구운 생선","Cooked Fish","焼き魚","烤鱼","조리한 생선 음식입니다.","Fish prepared by cooking."],
 ["cooked-meat","food","🍖","구운 고기","Cooked Meat","焼いた肉","熟肉","조리한 고기 음식입니다.","Meat prepared by cooking."],
 ["shelter","building","🏕️","대피처","Shelter","シェルター","庇护所","휴식과 보호를 위한 장소입니다.","A place for rest and protection."],
 ["bed","building","🛏️","침대","Bed","ベッド","床","휴식과 수면에 사용하는 구조물입니다.","A structure for resting and sleeping."],
 ["campfire","building","🔥","모닥불","Campfire","キャンプファイヤー","营火","야외에서 사용하는 불 시설입니다.","An outdoor fire structure."],
 ["water-collector","building","💧","물 수집 시설","Water Collector","集水設備","集水器","물을 모으는 시설입니다.","A structure used to collect water."],
 ["storage","building","📦","보관 시설","Storage","収納設備","储存设施","아이템을 보관하는 시설입니다.","A structure for storing items."]
].map(x => ({
 id:x[0],cat:x[1],emoji:x[2],
 name:{ko:x[3],en:x[4],ja:x[5],zh:x[6]},
 desc:{ko:x[7],en:x[8],ja:x[7],zh:x[8]}
}));

/* ==========================================
   APP STATE
========================================== */

let lang = "ko";
let page = "home";
let category = "all";

/* ==========================================
   HELPERS
========================================== */

const $ = s => document.querySelector(s);

function text(value) {
 return String(value ?? "").replace(/[&<>"']/g, c => ({
  "&":"&amp;","<":"&lt;",">":"&gt;",
  '"':"&quot;","'":"&#39;"
 }[c]));
}

function itemName(item) {
 return item.name[lang] || item.name.ko;
}

function itemDesc(item) {
 return item.desc[lang] || item.desc.ko;
}

/* ==========================================
   EXTRA STYLES
========================================== */

function installStyles() {
 if ($("#wikiExtraStyles")) return;

 const style = document.createElement("style");
 style.id = "wikiExtraStyles";
 style.textContent = `
  .wiki-nav {
   display:flex;flex-wrap:wrap;gap:8px;
   margin:18px 0;
  }
  .wiki-nav button,.guide-card button {
   cursor:pointer;border:1px solid #45624b;
   background:#18271d;color:inherit;
   border-radius:10px;padding:10px 14px;
  }
  .wiki-nav button.active {
   background:#326b40;border-color:#62a875;
  }
  .guide-grid {
   display:grid;
   grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
   gap:14px;margin:18px 0;
  }
  .guide-card {
   background:#17251c;
   border:1px solid #36523d;
   border-radius:14px;padding:18px;
  }
  .guide-card h3 {margin-top:0}
  .guide-card p {line-height:1.7}
  .guide-article {
   background:#17251c;
   border:1px solid #36523d;
   border-radius:14px;padding:20px;
   margin:14px 0;line-height:1.8;
  }
  .guide-article li {margin:10px 0}
  .wiki-section {margin:22px 0}
  .wiki-hidden {display:none!important}
  .guide-tip {
   padding:14px;border-radius:10px;
   background:#263b2b;margin-top:18px;
  }
  .wiki-home-card {
   padding:18px;border-radius:14px;
   background:#17251c;border:1px solid #36523d;
   margin:12px 0;
  }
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

 const hero = $("#heroTitle");
 const anchor = hero?.parentElement || $("#listTitle");

 if (anchor) {
  anchor.insertAdjacentElement("afterend", nav);
 } else {
  document.body.prepend(nav);
 }

 const area = document.createElement("section");
 area.id = "wikiMain";
 nav.insertAdjacentElement("afterend", area);
}

function renderNavigation() {
 const w = LANG[lang];
 $("#wikiNavigation").innerHTML = `
  <button data-page="home" class="${page==="home"?"active":""}">${text(w.home)}</button>
  <button data-page="guide" class="${page==="guide"?"active":""}">${text(w.guide)}</button>
  <button data-page="items" class="${page==="items"?"active":""}">${text(w.items)}</button>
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
    <h2>🌴 ${text(w.title)}</h2>
    <p>${text(w.subtitle)}</p>
    <p>${ITEMS.length} items · ${w.guides.length} guides</p>
   </div>

   <h2>📖 ${text(w.guide)}</h2>
   <div class="guide-grid">
    ${w.guides.map((g,i)=>`
     <article class="guide-card">
      <h3>${i+1}. ${text(g.title)}</h3>
      <p>${text(g.intro)}</p>
      <button data-guide="${i}">${text(w.read)} →</button>
     </article>
    `).join("")}
   </div>

   <div class="wiki-home-card">
    <h2>🎒 ${text(w.items)}</h2>
    <p>${ITEMS.length}개의 아이템 정보를 확인할 수 있습니다.</p>
    <button data-open-items="true">${text(w.items)} →</button>
   </div>
  </section>
 `;
}

/* ==========================================
   SURVIVAL GUIDE
========================================== */

function showGuide(index) {
 const w = LANG[lang];
 const guide = w.guides[index];

 if (!guide) return;

 page = "guide";
 renderNavigation();

 $("#wikiMain").innerHTML = `
  <article class="guide-article">
   <button data-guide-back="true">← ${text(w.back)}</button>
   <h1>📖 ${text(guide.title)}</h1>
   <p>${text(guide.intro)}</p>
   <h2>따라 하기</h2>
   <ol>
    ${guide.steps.map(step=>`<li>${text(step)}</li>`).join("")}
   </ol>
   <div class="guide-tip">
    <strong>💡 TIP</strong>
    <p>${text(guide.tip)}</p>
   </div>
   <p>${text(w.notice)}</p>
  </article>
 `;
}

/* ==========================================
   ITEM GUIDE
========================================== */

function renderItemPage() {
 const w = LANG[lang];

 $("#wikiMain").innerHTML = `
  <section class="wiki-section">
   <h2>🎒 ${text(w.items)}</h2>
   <input id="wikiSearch" placeholder="${text(w.search)}">
   <div class="wiki-nav" id="wikiCategories"></div>
   <p id="wikiCount"></p>
   <div class="guide-grid" id="wikiItemList"></div>
  </section>
 `;

 const cats = ["all","tools","resources","plants","food","building","weapons"];

 $("#wikiCategories").innerHTML = cats.map(c=>`
  <button data-category="${c}" class="${category===c?"active":""}">
   ${text(w[c])}
  </button>
 `).join("");

 renderItemList();
}

function renderItemList() {
 const query = ($("#wikiSearch")?.value || "").trim().toLowerCase();

 const filtered = ITEMS.filter(item => {
  const matchesCategory =
   category === "all" || item.cat === category;

  const values = [
   item.name.ko,item.name.en,item.name.ja,item.name.zh,
   item.desc.ko,item.desc.en,item.desc.ja,item.desc.zh
  ];

  const matchesSearch = values.join(" ").toLowerCase().includes(query);

  return matchesCategory && matchesSearch;
 });

 $("#wikiCount").textContent = `${filtered.length} items`;

 $("#wikiItemList").innerHTML = filtered.length
  ? filtered.map(item=>`
    <article class="guide-card">
     <div style="font-size:32px">${item.emoji}</div>
     <h3>${text(itemName(item))}</h3>
     <p>${text(itemDesc(item))}</p>
     <button data-item="${item.id}">${text(LANG[lang].read)} →</button>
    </article>
   `).join("")
  : `<p>${text(LANG[lang].empty)}</p>`;
}

function showItem(id) {
 const item = ITEMS.find(x=>x.id===id);
 if (!item) return;

 const w = LANG[lang];

 $("#wikiMain").innerHTML = `
  <article class="guide-article">
   <button data-item-back="true">← ${text(w.back)}</button>
   <h1>${item.emoji} ${text(itemName(item))}</h1>
   <h2>${text(w.description)}</h2>
   <p>${text(itemDesc(item))}</p>
   <h2>${text(w.recipe)}</h2>
   <p>${text(w.notice)}</p>
   <h2>${text(w.location)}</h2>
   <p>${text(w.notice)}</p>
  </article>
 `;
}

/* ==========================================
   EVENTS
========================================== */

document.addEventListener("click", event => {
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
  page = "guide";
  render();
  return;
 }

 const itemButton = event.target.closest("[data-item]");
 if (itemButton) {
  showItem(itemButton.dataset.item);
  return;
 }

 if (event.target.closest("[data-item-back]")) {
  page = "items";
  render();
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

document.addEventListener("input", event => {
 if (event.target.id === "wikiSearch") {
  renderItemList();
 }
});

/* ==========================================
   LANGUAGE
========================================== */

function renderLanguage() {
 const w = LANG[lang];

 $("#heroTitle").textContent = w.title;
 $("#heroText").textContent = w.subtitle;
 $("#listTitle").textContent = w.items;
 $("#search").placeholder = w.search;
}

/* ==========================================
   MAIN
========================================== */

function render() {
 renderLanguage();
 renderNavigation();

 if (page === "home") renderHome();
 if (page === "guide") {
  const w = LANG[lang];
  $("#wikiMain").innerHTML = `
   <h2>📖 ${text(w.guide)}</h2>
   <div class="guide-grid">
    ${w.guides.map((g,i)=>`
     <article class="guide-card">
      <h3>${text(g.title)}</h3>
      <p>${text(g.intro)}</p>
      <button data-guide="${i}">${text(w.read)} →</button>
     </article>
    `).join("")}
   </div>
  `;
 }
 if (page === "items") renderItemPage();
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

 console.log("GREEN HELL WIKI 2.0 ready!");
 console.log("Item count:",ITEMS.length);
}

initialize();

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

ITEMS.push(
  {
    id: "coconut-bowl",
    cat: "tools",
    emoji: "🥥",
    name: {
      ko: "코코넛 그릇",
      en: "Coconut Bowl",
      ja: "ココナッツの殻",
      zh: "椰子碗"
    },
    desc: {
      ko: "물을 담거나 음식을 조리하는 데 사용하는 그릇입니다.",
      en: "A bowl used to hold water and cook food.",
      ja: "水を入れたり料理に使ったりする器です。",
      zh: "用于盛水和烹饪食物的碗。"
    },
    crafting: {
      ko: "제작 불필요",
      en: "No crafting required",
      ja: "製作不要",
      zh: "无需制作"
    },
    obtaining: {
      ko: "코코넛을 먹거나 수확해 껍질을 얻습니다.",
      en: "Harvest or eat a coconut to obtain the shells.",
      ja: "ココナッツを食べるか収穫して殻を入手します。",
      zh: "食用或采集椰子后获得椰子壳。"
    }
  },

  {
    id: "coconut-bidon",
    cat: "tools",
    emoji: "🍶",
    name: {
      ko: "코코넛 물통",
      en: "Coconut Bidon",
      ja: "ココナッツ水筒",
      zh: "椰子水壶"
    },
    desc: {
      ko: "물을 담아 이동할 수 있는 휴대용 물통입니다.",
      en: "A portable container for carrying water.",
      ja: "水を持ち運ぶための容器です。",
      zh: "用于携带水的便携容器。"
    },
    crafting: {
      ko: "코코넛 1개 + 밧줄 1개",
      en: "1 Coconut + 1 Rope",
      ja: "ココナッツ1個 + ロープ1本",
      zh: "椰子1个 + 绳子1根"
    },
    obtaining: {
      ko: "코코넛과 밧줄을 조합해 제작합니다. 재료를 조합하면 제작법이 표시됩니다.",
      en: "Combine a coconut and rope. The recipe appears when the materials are combined.",
      ja: "ココナッツとロープを組み合わせます。",
      zh: "将椰子和绳子组合制作。"
    }
  },

  {
    id: "hand-drill",
    cat: "tools",
    emoji: "🔥",
    name: {
      ko: "손 드릴",
      en: "Hand Drill",
      ja: "ハンドドリル",
      zh: "手摇钻"
    },
    desc: {
      ko: "불을 피우는 데 사용하는 기본 도구입니다.",
      en: "A basic tool used to start a fire.",
      ja: "火を起こすための基本的な道具です。",
      zh: "用于生火的基础工具。"
    },
    crafting: {
      ko: "막대기 1개 + 작은 막대기 1개",
      en: "1 Stick + 1 Small Stick",
      ja: "棒1本 + 小さな棒1本",
      zh: "木棍1根 + 小木棍1根"
    },
    obtaining: {
      ko: "재료를 모아 제작합니다.",
      en: "Craft it from the required materials.",
      ja: "必要な材料を集めて製作します。",
      zh: "收集所需材料后制作。"
    }
  },

  {
    id: "torch",
    cat: "tools",
    emoji: "🔦",
    name: {
      ko: "횃불",
      en: "Torch",
      ja: "たいまつ",
      zh: "火把"
    },
    desc: {
      ko: "어두운 장소를 밝히는 도구입니다.",
      en: "A tool used to illuminate dark areas.",
      ja: "暗い場所を照らす道具です。",
      zh: "用于照亮黑暗区域的工具。"
    },
    crafting: {
      ko: "막대기 1개 + 밧줄 1개. 수지 추가 가능",
      en: "1 Stick + 1 Rope. Resin can also be added.",
      ja: "棒1本 + ロープ1本。樹脂も追加できます。",
      zh: "木棍1根 + 绳子1根，也可以加入树脂。"
    },
    obtaining: {
      ko: "재료를 모아 제작합니다.",
      en: "Craft it from the required materials.",
      ja: "材料を集めて製作します。",
      zh: "收集材料后制作。"
    }
  },

  {
    id: "fishing-rod",
    cat: "tools",
    emoji: "🎣",
    name: {
      ko: "낚싯대",
      en: "Fishing Rod",
      ja: "釣り竿",
      zh: "鱼竿"
    },
    desc: {
      ko: "물고기를 잡는 데 사용하는 도구입니다.",
      en: "A tool used for fishing.",
      ja: "魚を釣るための道具です。",
      zh: "用于钓鱼的工具。"
    },
    crafting: {
      ko: "긴 막대기 1개 + 깃털 2개 + 밧줄 1개 + 브라질너트 껍질 1개",
      en: "1 Long Stick + 2 Feathers + 1 Rope + 1 Brazil Nut Shell",
      ja: "長い棒1本 + 羽2枚 + ロープ1本 + ブラジルナッツの殻1個",
      zh: "长木棍1根 + 羽毛2根 + 绳子1根 + 巴西坚果壳1个"
    },
    obtaining: {
      ko: "재료를 모아 제작합니다. 낚시 관련 장소와 주변에서 재료를 찾아보세요.",
      en: "Craft it from the required materials. Look for materials around fishing areas.",
      ja: "材料を集めて製作します。",
      zh: "收集材料后制作，可在钓鱼区域附近寻找材料。"
    }
  },

  {
    id: "fish-hook",
    cat: "tools",
    emoji: "🪝",
    name: {
      ko: "물고기 뼈 낚싯바늘",
      en: "Fish Hook",
      ja: "魚の骨の釣り針",
      zh: "鱼骨鱼钩"
    },
    desc: {
      ko: "낚시에 사용하는 낚싯바늘입니다.",
      en: "A hook used for fishing.",
      ja: "釣りに使う針です。",
      zh: "用于钓鱼的鱼钩。"
    },
    crafting: {
      ko: "물고기 뼈 1개",
      en: "1 Fish Bone",
      ja: "魚の骨1個",
      zh: "鱼骨1个"
    },
    obtaining: {
      ko: "물고기를 손질해 물고기 뼈를 얻은 뒤 제작합니다.",
      en: "Obtain a fish bone from processing fish, then craft it.",
      ja: "魚を解体して骨を入手し、製作します。",
      zh: "处理鱼获得鱼骨后制作。"
    }
  },

  {
    id: "water-collector",
    cat: "tools",
    emoji: "💧",
    name: {
      ko: "빗물 수집기",
      en: "Water Collector",
      ja: "雨水収集器",
      zh: "集水器"
    },
    desc: {
      ko: "빗물을 모아 물을 얻는 시설입니다.",
      en: "A structure that collects rainwater.",
      ja: "雨水を集める設備です。",
      zh: "用于收集雨水的设施。"
    },
    crafting: {
      ko: "긴 막대기 4개 + 막대기 4개 + 밧줄 4개 + 바나나 잎 11개",
      en: "4 Long Sticks + 4 Sticks + 4 Ropes + 11 Banana Leaves",
      ja: "長い棒4本 + 棒4本 + ロープ4本 + バナナの葉11枚",
      zh: "长木棍4根 + 木棍4根 + 绳子4根 + 香蕉叶11片"
    },
    obtaining: {
      ko: "마약 밀매 캠프(51W 26S)에서 설계도를 찾을 수 있습니다.",
      en: "The blueprint can be found at the Drug Trafficking Camp (51W 26S).",
      ja: "麻薬密売キャンプ（51W 26S）で設計図を見つけられます。",
      zh: "可在毒品走私营地（51W 26S）找到蓝图。"
    }
  }
);

<div class="detail-info">
  <h3>🛠️ 제작 정보</h3>
  <p>${item.crafting?.[lang] || "정보 확인 중"}</p>

  <h3>📍 획득 정보</h3>
  <p>${item.obtaining?.[lang] || "정보 확인 중"}</p>
</div>
