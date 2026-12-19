const data = [
 {id:"stick",cat:"resources",emoji:"🪵",n:["막대기","Stick","棒","木棍"],d:["기본 제작 재료","Basic crafting material","基本素材","基础制作材料"]},
 {id:"stone",cat:"resources",emoji:"🪨",n:["돌","Stone","石","石头"],d:["기본 제작 재료","Basic crafting material","基本素材","基础制作材料"]},
 {id:"rod",cat:"tools",emoji:"🎣",n:["낚싯대","Fishing Rod","釣り竿","钓鱼竿"],d:["물고기를 낚는 도구","A tool for fishing","魚を釣る道具","用于钓鱼的工具"]},
 {id:"bamboo-rod",cat:"tools",emoji:"🎣",n:["대나무 낚싯대","Bamboo Fishing Rod","竹の釣り竿","竹制钓鱼竿"],d:["대나무로 만든 낚시 도구","A bamboo fishing tool","竹製の釣り道具","竹制钓鱼工具"]},
 {id:"fish-hook",cat:"tools",emoji:"🪝",n:["낚시 바늘","Fish Hook","釣り針","鱼钩"],d:["낚시에 사용하는 도구","A fishing accessory","釣りに使う道具","钓鱼用具"]},
 {id:"bone-hook",cat:"tools",emoji:"🪝",n:["뼈 바늘","Bone Hook","骨の釣り針","骨制鱼钩"],d:["낚시에 사용하는 도구","A fishing accessory","釣りに使う道具","钓鱼用具"]},
 {id:"bidon",cat:"tools",emoji:"🥥",n:["코코넛 물통","Coconut Bidon","ココナッツ水筒","椰子水壶"],d:["물을 보관하는 용기","A container for carrying water","水を入れる容器","用于装水的容器"]},
 {id:"hand-drill",cat:"tools",emoji:"🪵",n:["손 비빔식 불 피우개","Hand Drill","ハンドドリル","手摇钻"],d:["게임 속 불 피우기 도구","A fire-starting tool in the game","ゲーム内の火起こし道具","游戏中的生火工具"]},
 {id:"drill-plank",cat:"tools",emoji:"🪵",n:["판자용 불 피우개","Hand Drill Plank","板用ハンドドリル","木板手摇钻"],d:["게임 속 불 피우기 도구","A fire-starting tool in the game","ゲーム内の火起こし道具","游戏中的生火工具"]},
 {id:"tribal-firestarter",cat:"tools",emoji:"🔥",n:["부족민 불 피우개","Tribal Firestarter","部族の火起こし道具","部落生火工具"],d:["게임 속 불 피우기 도구","A fire-starting tool in the game","ゲーム内の火起こし道具","游戏中的生火工具"]},
 {id:"weak-torch",cat:"tools",emoji:"🔦",n:["약한 횃불","Weak Torch","弱いたいまつ","简易火把"],d:["어두운 곳을 밝히는 도구","A light source","暗い場所を照らす道具","照亮黑暗区域的工具"]},
 {id:"torch",cat:"tools",emoji:"🔥",n:["횃불","Torch","たいまつ","火把"],d:["주변을 밝히는 도구","A tool for lighting the area","周囲を照らす道具","用于照明的工具"]}
];

const words = {
 ko:{title:"정글에서 살아남는 지식",sub:"아이템과 제작법을 찾아보세요.",search:"아이템 검색...",list:"생존 도감",all:"전체",tools:"도구",weapons:"무기",resources:"자원",building:"건축",plants:"식물",more:"자세히 보기",recipe:"게임 내 제작 정보",where:"획득 정보",desc:"설명",empty:"검색 결과가 없습니다.",note:"정확한 재료와 획득 장소는 게임 내 제작 메뉴에서 확인하세요."},
 en:{title:"Knowledge to survive the jungle",sub:"Explore items and crafting notes.",search:"Search items...",list:"Survival Guide",all:"All",tools:"Tools",weapons:"Weapons",resources:"Resources",building:"Building",plants:"Plants",more:"Details",recipe:"In-game crafting",where:"How to find",desc:"Description",empty:"No results found.",note:"Check the in-game crafting menu for exact details."},
 ja:{title:"ジャングルで生き抜く知識",sub:"アイテムとクラフト情報を探そう。",search:"アイテムを検索...",list:"サバイバル図鑑",all:"すべて",tools:"道具",weapons:"武器",resources:"資源",building:"建築",plants:"植物",more:"詳細を見る",recipe:"ゲーム内クラフト情報",where:"入手情報",desc:"説明",empty:"検索結果がありません。",note:"正確な情報はゲーム内で確認してください。"},
 zh:{title:"丛林生存知识",sub:"查找物品与制作信息。",search:"搜索物品...",list:"生存指南",all:"全部",tools:"工具",weapons:"武器",resources:"资源",building:"建造",plants:"植物",more:"查看详情",recipe:"游戏内制作信息",where:"获取信息",desc:"说明",empty:"没有找到结果。",note:"请在游戏内查看准确的制作信息。"}
};

let lang="ko";
let category="all";
const $=s=>document.querySelector(s);

function render(){
 const w=words[lang];
 $("#heroTitle").textContent=w.title;
 $("#heroText").textContent=w.sub;
 $("#search").placeholder=w.search;
 $("#listTitle").textContent=w.list;

 const cats=["all","tools","resources","building","plants"];
 $("#categories").innerHTML=cats.map(c=>
  `<button class="${category===c?"active":""}" data-cat="${c}">${w[c]}</button>`
 ).join("");

 const q=$("#search").value.toLowerCase();
 const shown=data.filter(x=>
  (category==="all"||x.cat===category)&&
  (x.n[["ko","en","ja","zh"].indexOf(lang)].toLowerCase().includes(q)||
   x.d[["ko","en","ja","zh"].indexOf(lang)].toLowerCase().includes(q))
 );

 $("#count").textContent=shown.length;
 $("#items").innerHTML=shown.length?shown.map(x=>`
  <article class="item">
   <div class="emoji">${x.emoji}</div>
   <h3>${x.n[["ko","en","ja","zh"].indexOf(lang)]}</h3>
   <p>${x.d[["ko","en","ja","zh"].indexOf(lang)]}</p>
   <button data-id="${x.id}">${w.more} →</button>
  </article>
 `).join(""):`<p>${w.empty}</p>`;
 $("#detail").classList.add("hidden");
}

$("#categories").addEventListener("click",e=>{
 if(e.target.dataset.cat){
  category=e.target.dataset.cat;
  render();
 }
});

$("#items").addEventListener("click",e=>{
 const x=data.find(i=>i.id===e.target.dataset.id);
 if(!x)return;
 const i=["ko","en","ja","zh"].indexOf(lang);
 const w=words[lang];
 $("#detail").innerHTML=`
  <h2>${x.emoji} ${x.n[i]}</h2>
  <h3>${w.desc}</h3><p>${x.d[i]}</p>
  <h3>${w.recipe}</h3><p>${w.note}</p>
  <h3>${w.where}</h3><p>${w.note}</p>
 `;
 $("#detail").classList.remove("hidden");
 $("#detail").scrollIntoView({behavior:"smooth"});
});

$("#search").addEventListener("input",render);
$("#language").addEventListener("change",e=>{
 lang=e.target.value;
 render();
});
render();
