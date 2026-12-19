
const items = [
  {name:"막대기", en:"Stick", cat:"자원", emoji:"🪵", desc:"기본 제작 재료입니다."},
  {name:"돌", en:"Stone", cat:"자원", emoji:"🪨", desc:"여러 도구를 만드는 재료입니다."},
  {name:"돌 칼", en:"Stone Blade", cat:"도구", emoji:"🔪", desc:"기본적인 작업에 사용하는 도구입니다."},
  {name:"작은 불", en:"Small Fire", cat:"건축", emoji:"🔥", desc:"생존에 활용하는 기본 구조물입니다."}
];

const words = {
  ko:["전체","도구","무기","자원","건축","식물","자세히 보기"],
  en:["All","Tools","Weapons","Resources","Building","Plants","Details"],
  ja:["すべて","道具","武器","資源","建築","植物","詳細を見る"],
  zh:["全部","工具","武器","资源","建造","植物","查看详情"]
};

let lang = "ko";
let category = 0;

const $ = id => document.getElementById(id);

function render() {
  const w = words[lang];
  const categories = ["all","tools","weapons","resources","building","plants"];

  $("categories").innerHTML = w.slice(0,6).map((name,i) =>
    `<button data-cat="${i}" class="${category===i?"active":""}">${name}</button>`
  ).join("");

  const query = $("search").value.toLowerCase();

  const filtered = items.filter(item => {
    const name = lang === "ko" ? item.name : item.en;
    return (category===0 || item.cat === w[category].toLowerCase()) &&
      (name.toLowerCase().includes(query) || item.desc.includes(query));
  });

  $("count").textContent = filtered.length;
  $("items").innerHTML = filtered.map((item,i) => `
    <article class="item">
      <div class="emoji">${item.emoji}</div>
      <h3>${lang==="ko"?item.name:item.en}</h3>
      <p>${item.desc}</p>
      <button data-detail="${i}">${w[6]} →</button>
    </article>
  `).join("") || "<p>검색 결과가 없습니다.</p>";
}

$("categories").addEventListener("click", e => {
  if(e.target.dataset.cat !== undefined) {
    category = Number(e.target.dataset.cat);
    render();
  }
});

$("search").addEventListener("input", render);

$("language").addEventListener("change", e => {
  lang = e.target.value;
  render();
});

$("items").addEventListener("click", e => {
  const i = e.target.dataset.detail;
  if(i === undefined) return;
  const item = items[Number(i)];
  $("detail").innerHTML = `
    <h2>${item.emoji} ${lang==="ko"?item.name:item.en}</h2>
    <p>${item.desc}</p>
    <p>정확한 제작법과 획득 위치는 게임 내 정보를 확인하세요.</p>
  `;
  $("detail").classList.remove("hidden");
});

render();
