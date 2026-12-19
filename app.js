
/* GREEN HELL WIKI - 생존 도구 도감 */
const data = [
 {id:'fishing-rod',cat:'tools',emoji:'🎣',name:{ko:'낚싯대',en:'Fishing Rod',ja:'釣り竿',zh:'钓鱼竿'},desc:{ko:'낚시에 사용하는 도구입니다.',en:'A tool used for fishing.',ja:'釣りに使う道具です。',zh:'用于钓鱼的工具。'}},
 {id:'bamboo-fishing-rod',cat:'tools',emoji:'🎣',name:{ko:'대나무 낚싯대',en:'Bamboo Fishing Rod',ja:'竹の釣り竿',zh:'竹制钓鱼竿'},desc:{ko:'대나무로 만든 낚싯대입니다.',en:'A fishing rod made with bamboo.',ja:'竹で作られた釣り竿です。',zh:'用竹子制作的钓鱼竿。'}},
 {id:'fish-hook',cat:'tools',emoji:'🪝',name:{ko:'낚시 바늘',en:'Fish Hook',ja:'釣り針',zh:'鱼钩'},desc:{ko:'낚싯대와 함께 사용하는 낚시 도구입니다.',en:'A fishing accessory used with a fishing rod.',ja:'釣り竿と一緒に使う道具です。',zh:'与钓鱼竿搭配使用的钓鱼工具。'}},
 {id:'bone-hook',cat:'tools',emoji:'🪝',name:{ko:'뼈 낚시 바늘',en:'Bone Hook',ja:'骨の釣り針',zh:'骨制鱼钩'},desc:{ko:'뼈로 만든 낚시 바늘입니다.',en:'A fishing hook made from bone.',ja:'骨で作られた釣り針です。',zh:'用骨头制作的鱼钩。'}},
 {id:'hand-drill',cat:'tools',emoji:'🪵',name:{ko:'손 비빔식 불 피우개',en:'Hand Drill',ja:'ハンドドリル',zh:'手摇钻'},desc:{ko:'불씨를 만드는 데 사용하는 도구입니다.',en:'A tool used to create an ember.',ja:'火種を作るための道具です。',zh:'用于产生火种的工具。'}},
 {id:'hand-drill-plank',cat:'tools',emoji:'🪵',name:{ko:'판자 불 피우개',en:'Hand Drill Plank',ja:'板のハンドドリル',zh:'木板手摇钻'},desc:{ko:'판자를 이용하는 불 피우개입니다.',en:'A fire-starting tool using a plank.',ja:'板を使う火起こし道具です。',zh:'使用木板的生火工具。'}},
 {id:'tribal-firestarter',cat:'tools',emoji:'🔥',name:{ko:'부족민 불 피우개',en:'Tribal Firestarter',ja:'部族の火起こし道具',zh:'部落生火工具'},desc:{ko:'게임에 등장하는 불 피우기 도구입니다.',en:'A fire-starting tool found in the game.',ja:'ゲームに登場する火起こし道具です。',zh:'游戏中出现的生火工具。'}},
 {id:'coconut-bidon',cat:'tools',emoji:'🥥',name:{ko:'코코넛 물통',en:'Coconut Bidon',ja:'ココナッツ水筒',zh:'椰子水壶'},desc:{ko:'물을 담아 운반하는 용기입니다.',en:'A container for carrying water.',ja:'水を入れて運ぶ容器です。',zh:'用于装水和携带水的容器。'}},
 {id:'bidon',cat:'tools',emoji:'🫙',name:{ko:'물통',en:'Bidon',ja:'水筒',zh:'水壶'},desc:{ko:'물을 보관하고 운반하는 용기입니다.',en:'A container for storing and carrying water.',ja:'水を保存して運ぶ容器です。',zh:'用于储存和携带水的容器。'}},
 {id:'coconut-bowl',cat:'tools',emoji:'🥥',name:{ko:'코코넛 그릇',en:'Coconut Bowl',ja:'ココナッツの器',zh:'椰子碗'},desc:{ko:'물을 모으거나 재료를 담는 데 쓰는 그릇입니다.',en:'A bowl used to collect water or hold ingredients.',ja:'水を集めたり材料を入れたりする器です。',zh:'用于收集水或盛放材料的碗。'}},
 {id:'bamboo-bowl',cat:'tools',emoji:'🎋',name:{ko:'대나무 그릇',en:'Bamboo Bowl',ja:'竹の器',zh:'竹碗'},desc:{ko:'대나무로 만든 그릇입니다.',en:'A bowl made from bamboo.',ja:'竹で作られた器です。',zh:'用竹子制作的碗。'}},
 {id:'torch',cat:'tools',emoji:'🔥',name:{ko:'횃불',en:'Torch',ja:'たいまつ',zh:'火把'},desc:{ko:'주변을 밝히는 휴대용 광원입니다.',en:'A portable light source.',ja:'周囲を照らす携帯用の明かりです。',zh:'用于照亮周围的便携光源。'}},
 {id:'weak-torch',cat:'tools',emoji:'🔦',name:{ko:'약한 횃불',en:'Weak Torch',ja:'弱いたいまつ',zh:'简易火把'},desc:{ko:'주변을 밝히는 기본 횃불입니다.',en:'A basic torch that lights the area.',ja:'周囲を照らす基本的なたいまつです。',zh:'用于照亮周围的基础火把。'}},
 {id:'bamboo-torch',cat:'tools',emoji:'🎋',name:{ko:'대나무 횃불',en:'Bamboo Torch',ja:'竹のたいまつ',zh:'竹火把'},desc:{ko:'대나무를 활용한 광원입니다.',en:'A light source made using bamboo.',ja:'竹を利用した明かりです。',zh:'使用竹子制作的光源。'}},
 {id:'coconut-flask',cat:'tools',emoji:'🥥',name:{ko:'코코넛 용기',en:'Coconut Container',ja:'ココナッツ容器',zh:'椰子容器'},desc:{ko:'코코넛을 활용한 소형 용기입니다.',en:'A small container made using coconut.',ja:'ココナッツを利用した小さな容器です。',zh:'利用椰子制作的小型容器。'}},
 {id:'bamboo-cup',cat:'tools',emoji:'🎋',name:{ko:'대나무 컵',en:'Bamboo Cup',ja:'竹のカップ',zh:'竹杯'},desc:{ko:'대나무로 만든 컵 형태의 용기입니다.',en:'A cup-shaped container made from bamboo.',ja:'竹で作られたカップ型の容器です。',zh:'用竹子制作的杯状容器。'}},
 {id:'wooden-spoon',cat:'tools',emoji:'🥄',name:{ko:'나무 숟가락',en:'Wooden Spoon',ja:'木のスプーン',zh:'木勺'},desc:{ko:'음식과 재료를 다룰 때 사용하는 도구입니다.',en:'A utensil for handling food and ingredients.',ja:'食べ物や材料を扱う道具です。',zh:'用于处理食物和材料的器具。'}},
 {id:'coconut-shell',cat:'tools',emoji:'🥥',name:{ko:'코코넛 껍질 그릇',en:'Coconut Shell Bowl',ja:'ココナッツ殻の器',zh:'椰壳碗'},desc:{ko:'코코넛 껍질을 활용한 그릇입니다.',en:'A bowl made using a coconut shell.',ja:'ココナッツの殻を利用した器です。',zh:'利用椰子壳制作的碗。'}}
];

const words={
 ko:{title:'정글에서 살아남는 지식',sub:'아이템과 제작 정보를 찾아보세요.',search:'아이템 검색...',list:'생존 도감',all:'전체',tools:'도구',weapons:'무기',resources:'자원',building:'건축',plants:'식물',more:'자세히 보기',recipe:'제작 정보',where:'획득 정보',desc:'설명',empty:'검색 결과가 없습니다.',verify:'정확한 제작 재료와 획득 위치는 게임 버전 및 진행 상황에 따라 달라질 수 있습니다. 게임 내 제작 메뉴와 환경에서 확인해 주세요.'},
 en:{title:'Knowledge to survive the jungle',sub:'Explore items and crafting information.',search:'Search items...',list:'Survival Guide',all:'All',tools:'Tools',weapons:'Weapons',resources:'Resources',building:'Building',plants:'Plants',more:'Details',recipe:'Crafting information',where:'Acquisition',desc:'Description',empty:'No results found.',verify:'Exact ingredients and locations may vary by game version and progress. Verify them in the in-game crafting menu and environment.'},
 ja:{title:'ジャングルで生き抜く知識',sub:'アイテムとクラフト情報を調べましょう。',search:'アイテムを検索...',list:'サバイバル図鑑',all:'すべて',tools:'道具',weapons:'武器',resources:'資源',building:'建築',plants:'植物',more:'詳細を見る',recipe:'クラフト情報',where:'入手情報',desc:'説明',empty:'検索結果がありません。',verify:'正確な材料と入手場所はゲームのバージョンや進行状況によって異なる場合があります。ゲーム内で確認してください。'},
 zh:{title:'丛林生存知识',sub:'查找物品与制作信息。',search:'搜索物品...',list:'生存指南',all:'全部',tools:'工具',weapons:'武器',resources:'资源',building:'建造',plants:'植物',more:'查看详情',recipe:'制作信息',where:'获取信息',desc:'说明',empty:'没有找到结果。',verify:'准确材料和获取地点可能因游戏版本及进度而异，请在游戏内制作菜单和环境中确认。'}
};

let lang='ko',category='all';
const $=s=>document.querySelector(s);

function render(){
 const w=words[lang];
 $('#heroTitle').textContent=w.title;
 $('#heroText').textContent=w.sub;
 $('#search').placeholder=w.search;
 $('#listTitle').textContent=w.list;

 const cats=['all','tools','weapons','resources','building','plants'];
 $('#categories').innerHTML=cats.map(c=>
  `<button class="${category===c?'active':''}" data-cat="${c}">${w[c]}</button>`
 ).join('');

 const q=$('#search').value.trim().toLowerCase();
 const shown=data.filter(x=>
  (category==='all'||x.cat===category)&&
  (`${x.name[lang]} ${x.desc[lang]}`).toLowerCase().includes(q)
 );

 $('#count').textContent=shown.length;
 $('#items').innerHTML=shown.length?shown.map(x=>
  `<article class="item">
    <div class="emoji">${x.emoji}</div>
    <h3>${x.name[lang]}</h3>
    <p>${x.desc[lang]}</p>
    <button data-id="${x.id}">${w.more} →</button>
  </article>`
 ).join(''):`<p>${w.empty}</p>`;

 $('#detail').classList.add('hidden');
}

$('#categories').addEventListener('click',e=>{
 const c=e.target.dataset.cat;
 if(c){category=c;render();}
});

$('#items').addEventListener('click',e=>{
 const id=e.target.closest('button')?.dataset.id;
 const x=data.find(i=>i.id===id);
 if(!x)return;
 const w=words[lang];
 $('#detail').innerHTML=`
  <h2>${x.emoji} ${x.name[lang]}</h2>
  <h3>${w.desc}</h3><p>${x.desc[lang]}</p>
  <h3>${w.recipe}</h3><p>${w.verify}</p>
  <h3>${w.where}</h3><p>${w.verify}</p>`;
 $('#detail').classList.remove('hidden');
 $('#detail').scrollIntoView({behavior:'smooth',block:'start'});
});

$('#search').addEventListener('input',render);
$('#language').addEventListener('change',e=>{
 lang=e.target.value;
 render();
});

render();

if('serviceWorker' in navigator){
 window.addEventListener('load',()=>{
  navigator.serviceWorker.register('./sw.js').catch(()=>{});
 });
}
