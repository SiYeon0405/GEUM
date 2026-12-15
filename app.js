'use strict';
const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const icon=id=>'<svg class="icon" aria-hidden="true"><use href="#'+id+'"/></svg>';
// The catalogue photos contain two objects. Frame only the front sachet
// in the original 638 × 490 coordinate space, including its sealed edge.
const sachetFrames={
 pack8:[6,87,310,396],pack9:[6,88,310,395],pack10:[6,89,308,395],pack11:[6,90,308,394],
 pack12:[6,95,314,373],pack13:[5,95,313,373],pack14:[5,96,312,375],pack15:[5,96,313,374]
};
const img=(id,alt='',cls='')=>{
 const frame=sachetFrames[id];
 const photo='<img class="'+(frame?'':cls)+'" src="assets/'+id+'.webp" alt="'+alt+'">';
 if(!frame)return photo;
 const [x,y,w,h]=frame;
 const view='--ratio:'+w+'/'+h+';--w:'+63800/w+'%;--h:'+49000/h+'%;--x:'+(-100*x/w)+'%;--y:'+(-100*y/h)+'%';
 return '<span class="pouch '+cls+'" style="'+view+'"><span class="pouch-frame">'+photo+'</span></span>'
};
const clean=str=>String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const plants=[
 ['추부 깻잎','Perilla Leaf','산뜻한 풀 향, 구수함','추부 깻잎의 선명한 풀 향 뒤로 은근한 구수함이 남습니다. 첫봄과 푸른날에 서로 다른 과일을 곁들인 같은 잎을 만나 보세요.','#899239'],
 ['두충잎','Eucommia Leaf','쌉싸름하고 깊은 풍미','두충나무의 잎은 쌉싸름한 맛이 길게 이어집니다. 사과와 배를 더해 맛을 부드럽게 하거나, 잎을 덖어 구수한 향을 살립니다.','#a16e32'],
 ['오가피잎','Eleuthero Leaf','묵직한 약초 향','첫 모금에서 짙은 풀 향이 느껴집니다. 잔을 비운 뒤에도 묵직한 약초 향이 오래 남습니다.','#97723e'],
 ['당귀잎','Angelica Leaf','특유의 한방 향','당귀잎의 또렷한 한방 향이 먼저 퍼지고 끝에는 가벼운 쌉싸름함이 남습니다. 신정배를 곁들인 조합은 Tea Lab에서 만날 수 있습니다.','#b0813e'],
 ['뽕잎','Mulberry Leaf','담백하고 부드러운 풍미','부드럽게 시작해 담백하게 마무리되는 잎입니다. 추부포도와 함께 우리면 과일의 짙은 향이 한층 선명해집니다.','#acaa45'],
 ['쑥','Mugwort','구수하고 은은한 쑥 향','구수한 향이 잔 안에 머뭅니다. 말린 감을 조금 더한 블렌딩에서는 쑥 향 사이로 포근한 단맛이 배어 나옵니다.','#878846'],
 ['차조기','Red Shiso','독특한 허브 향','붉은 잎에서 나는 산뜻하고 개성 있는 향이 매력입니다. 새콤한 매실과 어우러지면 향이 더욱 또렷해집니다.','#b24e67'],
 ['구절초','Siberian Chrysanthemum','은은한 꽃 향','작은 꽃송이에서 가벼운 꽃 향이 천천히 피어납니다. 담백한 배와 함께 우려도 그 여린 향이 남습니다.','#dca63f'],
 ['바리실 사과','Apple','산뜻한 과일 향','제원면 바리실마을에서 자라는 사과입니다. 얇게 말린 사과의 새콤한 향이 찻물에 천천히 스밉니다.','#c5752f'],
 ['신정배','Pear','깨끗하고 부드러운 단맛','금산 남일면 신정리에서 가을에 거두는 배입니다. 은근한 단맛이 두충잎의 쌉싸름한 끝맛과 어울립니다.','#dcae57'],
 ['딸기','Strawberry','새콤달콤한 봄 향기','금산의 딸기를 말려 봄차에 담았습니다. 첫 향은 달콤하고 사과와 함께 우리면 맑은 산미가 남습니다.','#c44a48'],
 ['추부포도','Grape','잘 익은 포도의 짙은 향','추부면에서 생산하는 포도입니다. 푸른날에서는 포도의 진한 과일 향에 매실의 새콤함을 더했습니다.','#73374f'],
 ['매실','Green Plum','입안에 남는 산미','매실의 또렷한 산미가 추부 깻잎의 풋풋한 향과 어울립니다. 차조기를 더하면 또 다른 향을 느낄 수 있습니다.','#95a24e'],
 ['감','Persimmon','포근하고 진한 단맛','가을에 익는 감은 말리면 단맛이 짙어집니다. 덖은 두충잎과 신정배를 곁들여 겨울차 온기에 담았습니다.','#c66e22']
];
const herbs=[0,1,2,3,4,5,6,7], fruits=[8,9,10,11,12,13];

// Six familiar tea bases remain available in the custom studio.
const bases=[
 ['백차','White Tea','은은한 단맛','', '#d6b458'],
 ['녹차','Green Tea','산뜻한 풀 향','', '#8d9831'],
 ['황차','Yellow Tea','고소한 여운','', '#c3932c'],
 ['청차(우롱차)','Oolong Tea','그윽한 구운 향','', '#b6722c'],
 ['홍차','Black Tea','깊은 향과 떫은맛','', '#a23910'],
 ['흑차','Dark Tea','묵직한 흙내음','', '#64331c']
];
const ingredients=[...plants,...bases];
const blendNames=arr=>arr.map(i=>ingredients[i][0]).join(' · ');
const collections=[
 ['Single Origin','저마다 다른 잎과 꽃의 향을 담은 단일 원료차'],
 ['Blending','약초와 제철 과일이 어우러지는 블렌딩 티백'],
 ['Tea Lab','다회 참가자의 시음 의견을 반영하는 티백 시리즈'],
 ['Seasonal Edition','봄부터 겨울까지, 계절마다 만나는 한정 차']
];
const teas=[
 ...herbs.map(i=>[0,plants[i][0].replace('추부 ','')+'차',[i],plants[i][1],plants[i][3]]),
 [1,'사과 두충',[8,1],'Apple Leaf','바리실 사과의 가벼운 산미가 두충잎의 쌉싸름한 맛을 부드럽게 감쌉니다.'],
 [1,'배 구절초',[9,7],'Pear Blossom','신정배의 맑은 단맛 뒤로 구절초의 은은한 꽃 향이 남습니다.'],
 [1,'매실 차조기',[12,6],'Plum Shiso','매실의 산뜻한 신맛이 먼저 퍼지고, 차조기의 독특한 허브 향이 또렷한 여운을 남깁니다.'],
 [1,'포도 뽕잎',[11,4],'Grape Leaf','추부포도의 짙은 과일 향이 담백한 뽕잎과 만나 한층 부드러워집니다.'],
 [1,'감 쑥',[13,5],'Sweet Mugwort','말린 감의 포근한 단맛과 쑥의 구수한 향이 천천히 어우러집니다.'],
 [1,'딸기 깻잎',[10,0],'Berry Perilla','잘 익은 딸기의 새콤달콤한 향에 추부 깻잎의 선명한 풀 향이 더해집니다.'],
 [2,'매실 깻잎',[12,0],'Plum Leaf','매실과 깻잎의 비율을 달리한 두 잔을 준비합니다. 매실의 산미와 깻잎 향이 어느 잔에서 잘 어울렸는지 들려주세요.'],
 [2,'배 당귀',[9,3],'Pear Angelica','당귀잎에 신정배를 조금씩 더해 봅니다. 배의 단맛이 당귀잎의 향을 가장 부드럽게 감싼 조합을 골라 주세요.'],
 [3,'첫봄',[10,8,0],'Spring','딸기의 달콤한 첫 향에 바리실 사과의 산뜻함이 이어집니다. 끝에는 깻잎 향이 가볍게 남습니다.'],
 [3,'푸른날',[11,12,0],'Summer','추부포도의 짙은 단맛과 매실의 선명한 산미가 만납니다. 깻잎의 푸른 향과 함께 시원하게 즐겨 보세요.'],
 [3,'깊은결',[8,9,1],'Autumn','바리실 사과와 신정배를 얇게 말려 두충잎과 함께 담았습니다. 은근한 단맛 뒤에 쌉싸름한 여운이 남습니다.'],
 [3,'온기',[13,9,1],'Winter','덖은 두충잎의 구수한 향에 말린 감과 신정배의 단맛이 천천히 배어듭니다. 겨울 오후에 어울리는 차입니다.']
];
const inBags=i=>teas[i][0]===1 || teas[i][0]===2;
const formatOf=i=>inBags(i)?'티백':'틴케이스';
const teaIds=teas.map((_,i)=>i);
const brief=i=>teas[i][0]===0?plants[teas[i][2][0]][2]:blendNames(teas[i][2]);

const scenes=[
 ['적벽강','산을 돌아 흐르는 적벽강','river','금강이 금산 부리면 수통리의 붉은 절벽을 만나 굽이치는 구간을 적벽강이라 부릅니다. 능선을 따라가다 보면 산 사이로 이어지는 물길이 보입니다.','금산군 · 금산 10경, 적벽강 비단물길','https://geumsan.go.kr/kr/html/sub02/02021102.html?mode=V&no=6fb34ad103a3199ef5efc5b7631544a4'],
 ['대둔산','대둔산 낙조대의 운해','daedun','붉게 물든 숲 너머로 크고 작은 능선이 이어집니다. 골짜기에 가득 찬 구름 사이로 봉우리들이 섬처럼 솟아 있습니다.','금산군 · 금산 10경, 대둔산 낙조대','https://geumsan.go.kr/kr/html/sub02/02021102.html?mode=V&no=6afc86d5cdcdaeeb90b1347f94ddad49'],
 ['서대산','서대산에서 바라본 금산','seodae','산자락을 따라 내려오면 숲과 밭, 마을이 나란히 펼쳐집니다. 멀리 이어지는 작은 봉우리들 사이로 금산의 들판이 보입니다.','금산군 · 금산 10경, 서대산 산꽃세상','https://geumsan.go.kr/kr/html/sub02/02021102.html?mode=V&no=17f80474470f23da7418dedf479a34e5']
];
const sources=[
 ['https://www.kogl.or.kr/recommend/recommendDivView.do?division=video&recommendIdx=175854','충남문화관광재단 · 금산 신안사 전경 아크샷 드론 (2025)'],
 ['https://www.geumsan.go.kr/kr/html/sub05/05020301.html','금산군 · 금산·추부깻잎'],
 ['https://www.geumsan.go.kr/tour/html/sub05/05030103.html','금산군 · 바리실 사과, 신정배, 추부포도'],
 ['https://data.edmgr.kr/dataView.do?id=alldam_15146969','금산군 · 약초 생산 현황, 두충'],
 ['https://data.edmgr.kr/dataView.do?id=alldam_15146953','금산군 · 과실 생산 현황, 매실과 감'],
 ['https://www.geumsan.go.kr/media/html/sub01/0102.html?mode=V&nes_dta_key=1794b792414df6bba0b6e2f0946620fb','금산군 · 지역 딸기 재배 농가'],
 ['https://fonts.google.com/specimen/Cormorant+Garamond','서체 · Cormorant Garamond (SIL OFL 1.1)']
];
// Tasting samples are independent of the retail catalogue and its numeric IDs.
const tastingSamples={
 'pear-perilla':{name:'배 깻잎',ids:[0,9],note:'맑은 단맛과 풀 향'},
 'apple-flower':{name:'사과 구절초',ids:[7,8],note:'산뜻한 꽃 향'},
 'pear-mugwort':{name:'배 쑥',ids:[5,9],note:'구수한 단맛'},
 'grape-shiso':{name:'포도 차조기',ids:[6,11],note:'짙은 과일 향'}
};
const sampleName=k=>tastingSamples[k]?.name??teas[k]?.[1];
const meets=[
 {name:'처음 만나는 금산 약초차',day:'12월 19일 (토)',hour:'14:00 – 15:30',area:'금산읍 · 다원 사랑채',text:'깻잎차와 두충잎차를 먼저 마시고, 과일을 더한 사과 두충과 새로 만든 배 깻잎을 맛봅니다.',tea:[0,1,8,'pear-perilla'],"duration":"90분","program":[["14:00","마른 깻잎과 두충잎 향 맡기"],["14:15","두 가지 잎차를 우려 맛 비교하기"],["14:50","사과 두충과 새 차 배 깻잎 비교하기"]],"tip":"찻잔과 다구는 준비해 둡니다. 처음 오셔도 물 붓는 법부터 함께 배울 수 있어요.",cap:8,count:5,status:1},
 {
  name:'금산 새 차 시음회',day:'12월 26일 (토)',hour:'15:00 – 17:00',area:'군북면 · 산꽃 다실',
  text:'금산의 과일과 약초로 만든 미출시 블렌드 세 가지를 모두 맛봅니다. 가장 마음에 드는 한 잔을 골라 다음 차에 담고 싶은 향을 들려주세요.',
  tea:['apple-flower','pear-mugwort','grape-shiso'],duration:'120분',
  program:[['15:00','과일과 약초의 향을 따로 맡아 보기'],['15:20','이름을 가린 새 차 세 잔 시음하기'],['16:20','원료를 확인하고 가장 좋은 한 잔 고르기']],
  tip:'시음 카드와 필기구를 준비해 둡니다. 첫 향과 마신 뒤의 여운을 내 말로 적어 보세요.',
  cap:6,count:4,status:1
 },
 {name:'창가의 찻자리',day:'12월 5일 – 26일',hour:'매주 토요일 10:00 – 11:00',area:'금산읍 · 다원 사랑채',text:'겨울 아침마다 같은 자리에 모여 계절차를 마십니다. 네 번의 만남 동안 차 한 잔과 짧은 글을 나눕니다.',"tea":[18,19],"duration":"회당 60분 · 총 4회","program":[["10:00","그날의 계절차 함께 우리기"],["10:15","창가에서 짧은 글 읽기"],["10:35","한 잔 더 우리며 감상 나누기"]],"tip":"함께 읽고 싶은 문장 한 줄을 가져오세요. 다른 분의 글을 듣기만 해도 좋아요.",cap:6,count:6,status:2}
];
const statusNames=['전체','모집 중','진행 중'];
const pages=['main','tea','custom','teaware','ceremony'], pageNames=['Main','Tea','Custom','Teaware','Tea Ceremony'];
const paths=['single-origin','blending','tea-lab','seasonal-edition'];
let heroVisible=true, page, selection=[], activeFilter=0;
const popup=$('#popup'), storageKey='geum.tea.demo.v4';
let shelf={blends:[],tickets:[]},persistent=true;
try{
 const current=localStorage.getItem(storageKey);
 const saved=JSON.parse(current||localStorage.getItem('geumsan.tea.demo.v3'));
 if(Array.isArray(saved?.blends)&&Array.isArray(saved?.tickets)){
  // Old IDs 2 to 13 referred to fruit and classic tea before the herb collection expanded.
  if(!current)saved.blends.forEach(b=>{b.items=b.items.map(i=>i<2?i:i+6)});
  shelf=saved;
 }
}catch{persistent=false}
function persist(){
 try{localStorage.setItem(storageKey,JSON.stringify(shelf));persistent=true}
 catch{persistent=false}
}
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
function goTo(el){$(el).scrollIntoView({behavior:reduced.matches?'instant':'smooth'})}
const masthead=$('#top');
let scrollAnchor=0;
function header(){
 const y=Math.max(0,scrollY);
 masthead.classList.toggle('pinned',y>34);
 if(page!=='main'||y<=44){
  masthead.classList.remove('nav-hidden');
  scrollAnchor=y;
  return;
 }
 if(popup.open)return;
 // Ignore small changes of direction from touch and trackpad inertia.
 const dy=y-scrollAnchor;
 if(dy>=14||dy<=-8){
  masthead.classList.toggle('nav-hidden',dy>0);
  scrollAnchor=y
 }
}
masthead.addEventListener('focusin',()=>{
 masthead.classList.remove('nav-hidden');
 scrollAnchor=Math.max(0,scrollY)
});
function route(){
 const [key,filter,id]=location.hash.slice(1).split('/');
 const item=items.find(p=>p.path===key+'/'+filter+'/'+id);
 page=item?'product':pages.includes(key)?key:'main';
 popup.close();
 $$('.page').forEach(p=>p.hidden=p.id!==page);
 $$('#top nav a').forEach(a=>{if(a.hash==='#'+(item?.section||page))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.title='GEUM — '+(item?item.en+' '+item.ko:pageNames[pages.indexOf(page)]);
 if(item)showProduct(item);else $('#product').replaceChildren();
 if(page==='custom')renderCup();
 if(page==='ceremony')events(activeFilter);
 if(page==='tea')teaList(Math.max(0,paths.indexOf(filter)));
 if(page==='teaware')wareList(Math.max(0,warePaths.indexOf(filter)));
 masthead.classList.remove('nav-hidden');
 scrollTo(0,restoreList===location.hash?listY:0);restoreList=null;scrollAnchor=Math.max(0,scrollY);header();playback();
}
function go(name){
 if(location.hash==='#'+name)route();else location.hash=name
}
const video=$('#mountain'),playBtn=$('#autoplay');
let motion=!reduced.matches;
video.muted=true;
video.autoplay=motion;
function videoButton(){
 playBtn.innerHTML=icon(video.paused?'play':'pause');
 playBtn.setAttribute('aria-label',video.paused?'영상 재생':'영상 일시 정지');
}
function playback(){
 if(!motion || document.hidden || page!=='main' || popup.open || !heroVisible){
  video.pause();videoButton();return;
 }
 video.play().catch(videoButton);
}
function play(){
 motion=video.paused;
 playback();
}
video.addEventListener('play',videoButton);
video.addEventListener('pause',videoButton);
video.addEventListener('error',()=>{playBtn.hidden=true});
reduced.addEventListener('change',()=>{motion=!reduced.matches;video.autoplay=motion;playback()});
if('IntersectionObserver' in window){
 new IntersectionObserver(entries=>{
  heroVisible=entries[0].isIntersecting;
  playback()
 }).observe($('#hero'))
}
function pressed(selector,n){$$(selector+' button[data-n]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.n===n)))}
function plantCell(i){
 const [name,en,note]=plants[i];
 return '<button class="plant" data-act="ingredient" data-n="'+i+'"><span class="photo">'+img('plant'+i)+'</span><span class="plant-info"><span class="plant-title">'+name+'<span class="english">'+en+'</span></span>'+icon('plus')+'</span><span class="note">'+note+'</span></button>'
}
$('#herbs').innerHTML=herbs.map(plantCell).join('');
$('#fruit').innerHTML=fruits.map(plantCell).join('');
$('.quartet').innerHTML=collections.map(([name,note],i)=>
 '<a class="collection" href="#tea/'+paths[i]+'">'+img(['plant0','gather1','tea2','tea3'][i])+'<strong>'+name+'</strong><span>'+note+'</span>'+icon('plus')+'</a>').join('');
function tabs(selector,items,action,start=0){
 $(selector).innerHTML=items.map((item,i)=>'<button data-act="'+action+'" data-n="'+(i+start)+'">'+item+'</button>').join('')
}
tabs('#tea-filter',collections.map(c=>c[0]),'teaType');
tabs('#status-filter',statusNames,'events');
const leafPhotos={
 "0": {
  "subject": "반차",
  "name": "Green tea Bancha.jpg",
  "creator": "Lutz 008",
  "href": "https://commons.wikimedia.org/wiki/File:Green_tea_Bancha.jpg",
  "license": "CC SA 1.0",
  "licenseURL": "https://creativecommons.org/licenses/sa/1.0/"
 },
 "1": {
  "subject": "호지차",
  "name": "Houjicha.jpg",
  "creator": "FCartegnie",
  "href": "https://commons.wikimedia.org/wiki/File:Houjicha.jpg",
  "license": "CC BY-SA 3.0",
  "licenseURL": "https://creativecommons.org/licenses/by-sa/3.0/"
 },
 "2": {
  "subject": "센차",
  "name": "2018 Uji lightly steamed sencha.jpg",
  "creator": "Difference engine",
  "href": "https://commons.wikimedia.org/wiki/File:2018_Uji_lightly_steamed_sencha.jpg",
  "license": "CC BY-SA 4.0",
  "licenseURL": "https://creativecommons.org/licenses/by-sa/4.0/"
 },
 "3": {
  "subject": "용정차",
  "name": "Longjing tea (dried).jpg",
  "creator": "François Nguyen",
  "href": "https://commons.wikimedia.org/wiki/File:Longjing_tea_(dried).jpg",
  "license": "CC BY 2.0",
  "licenseURL": "https://creativecommons.org/licenses/by/2.0/"
 },
 "4": {
  "subject": "말린 뽕잎",
  "name": "Dried mulberry leaves.jpg",
  "creator": "François Nguyen",
  "href": "https://commons.wikimedia.org/wiki/File:Dried_mulberry_leaves.jpg",
  "license": "CC BY 2.0",
  "licenseURL": "https://creativecommons.org/licenses/by/2.0/"
 },
 "5": {
  "subject": "말린 향쑥",
  "name": "Absinthii herba 169003.jpg",
  "creator": "Rillke",
  "href": "https://commons.wikimedia.org/wiki/File:Absinthii_herba_169003.jpg",
  "license": "CC BY-SA 3.0",
  "licenseURL": "https://creativecommons.org/licenses/by-sa/3.0/"
 },
 "6": {
  "subject": "말린 히비스커스",
  "name": "Hibiscus sabdariffa dried.jpg",
  "creator": "Popperipopp",
  "href": "https://commons.wikimedia.org/wiki/File:Hibiscus_sabdariffa_dried.jpg",
  "license": "CC BY 3.0",
  "licenseURL": "https://creativecommons.org/licenses/by/3.0/"
 },
 "7": {
  "subject": "국화차",
  "name": "Chrysanthemum tea (20240131).jpg",
  "creator": "Fumikas Sagisavas",
  "href": "https://commons.wikimedia.org/wiki/File:Chrysanthemum_tea_(20240131).jpg",
  "license": "CC0",
  "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "16": {
  "subject": "꽃잎을 섞은 녹차",
  "name": "Green tea with rose, jasmine, and sunflower blossoms.jpg",
  "creator": "Selena N. B. H. from Fayetteville, USA",
  "href": "https://commons.wikimedia.org/wiki/File:Green_tea_with_rose,_jasmine,_and_sunflower_blossoms.jpg",
  "license": "CC BY 2.0",
  "licenseURL": "https://creativecommons.org/licenses/by/2.0/"
 },
 "17": {
  "subject": "복숭아 우롱차",
  "name": "Peach oolong tea.jpg",
  "creator": "Fumikas Sagisavas",
  "href": "https://commons.wikimedia.org/wiki/File:Peach_oolong_tea.jpg",
  "license": "CC0",
  "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
 },
 "18": {
  "subject": "자몽 블렌드",
  "name": "Pink Grapefruit tea scooped.jpg",
  "creator": "Selena N. B. H. from Fayetteville, USA",
  "href": "https://commons.wikimedia.org/wiki/File:Pink_Grapefruit_tea_scooped.jpg",
  "license": "CC BY 2.0",
  "licenseURL": "https://creativecommons.org/licenses/by/2.0/"
 },
 "19": {
  "subject": "파인애플 망고 홍차",
  "name": "Pineapple Mango tea.jpg",
  "creator": "Selena N. B. H. from Fayetteville, USA",
  "href": "https://commons.wikimedia.org/wiki/File:Pineapple_Mango_tea.jpg",
  "license": "CC BY 2.0",
  "licenseURL": "https://creativecommons.org/licenses/by/2.0/"
 }
};
const names=teas.map(t=>t[3]);
function productArt(i,view='catalog'){
 const small=view!=='catalog';
 const bag=inBags(i),name=teas[i][1];
 const cls='pack'+(small?' mini-pack':'')+(bag?'':' tin-view');
 const cover=img((bag?'pack':'closed')+i,small?'':name+(bag?' 개별 포장 티백':' 틴케이스'),'product-photo');
 const reveal=bag?img('bag'+i,'','bag-photo'):img('open'+i,'','open-photo');
 const motion=view==='search'||bag?'':'<span class="tin-film" aria-hidden="true">'+img((small?'mini':'lift')+i)+'</span>';
 return '<span class="'+cls+'">'+cover+reveal+motion+'</span>'
}
// Play a single, reversible 3D lid movement. The crisp stills also work
// on devices without animation support and with reduced motion enabled.
const lidMotion=new WeakMap();
function moveLid(card,opening){
 const film=$('.tin-film img',card);
 if(!film||reduced.matches||!film.complete||!film.naturalWidth)return;
 const pack=film.closest('.tin-view');
 const grid=4;
 let state=lidMotion.get(card);
 if(!state){
  state={p:opening?0:1,goal:opening?1:0,last:performance.now(),frame:0};
  lidMotion.set(card,state)
 }
 state.goal=opening?1:0;
 if(state.frame)return;
 function draw(time){
  state.frame=0;
  const diff=Math.min(55,Math.max(0,time-state.last));
  state.last=time;
  state.p=state.goal?Math.min(1,state.p+diff/490):Math.max(0,state.p-diff/390);
  const n=Math.round(state.p*(grid*grid-1));
  if(!card.isConnected||reduced.matches||state.p===state.goal){
   pack.classList.remove('turning');
   lidMotion.delete(card);
   return
  }
  film.style.transform='translate('+(-100*(n%grid)/grid)+'%,'+(-100*Math.floor(n/grid)/grid)+'%)';
  pack.classList.add('turning');
  state.frame=requestAnimationFrame(draw)
 }
 draw(performance.now())
}
function tinPointer(event){
 if(event.pointerType==='touch'||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 const card=event.target.closest('.tea-item.tin');
 if(!card||card.contains(event.relatedTarget)||card.matches(':focus-visible'))return;
 moveLid(card,event.type==='pointerover')
}
document.addEventListener('pointerover',tinPointer);
document.addEventListener('pointerout',tinPointer);

function teaCell(i){
 const [type,name,items,en]=teas[i],bag=inBags(i);
 return '<button class="tea-item '+(bag?'sachet':'tin')+'" data-act="teaInfo" data-n="'+i+'">'+
  productArt(i)+
  '<span class="tea-name'+(en.length>20?' long-name':'')+'" lang="en">'+en+'</span>'+
  '<span class="tea-ko">'+name+(bag?' <span class="form-name">(티백)</span>':'')+'</span><span class="tea-notes">'+brief(i)+'</span></button>'
}
function showFeatured(n){
 pressed('#featured-filter',n);
 $('#featured').innerHTML=teaIds.filter(i=>teas[i][0]===n).map(teaCell).join('')
}
showFeatured(3);
function teaList(n){
 pressed('#tea-filter',n);
 $('#type-desc').textContent=collections[n][1];
 const catalog=$('#catalog');
 catalog.dataset.type=paths[n];
 catalog.innerHTML=teaIds.filter(i=>teas[i][0]===n).map(teaCell).join('')
}
function teaType(n){
 const hash='#tea/'+paths[n];
 try{history.replaceState(null,'',hash)}catch{location.hash=hash}
 teaList(n)
}
function productDetail(i){openProduct(items[i])}
// One reversible browser transition for both miniature formats. Older browsers
// keep the two-photo crossfade when sprite arithmetic is unavailable.
const sharedPreview=(()=>{
 if(!window.CSS?.registerProperty||!CSS.supports('width','calc(mod(round(down, 3, 1), 2) * 1px)'))return false;
 CSS.registerProperty({name:'--geum-progress',syntax:'<number>',initialValue:'0',inherits:true});
 return true
})();
function ingredientDetail(i){
 const [name,en,,copy]=plants[i];
 const related=teaIds.filter(j=>teas[j][2].includes(i));
 const links=related.map(j=>btn('teaInfo',productArt(j,'ingredient')+'<span>'+teas[j][1]+'</span>'+icon('next'),j,'related-item')).join('');
 modal(en,name,'<p>'+copy+'</p>'+btn('usePlant','찻잔에 더하기',i)+
  '<h3 class="related-title">이 원료가 들어간 차</h3><div class="related">'+links+'</div>','plant'+i,'ingredient-view');
 if(sharedPreview){
  $('.related',popup).classList.add('synced');
  for(const film of $$('.tin-film img',popup)){
   film.decode().then(()=>film.closest('.mini-pack')?.classList.add('film-ready')).catch(()=>{})
  }
 }
}

const wareGroups=['Teapot','Tea Cup','Starter Set'];
const warePaths=['teapot','tea-cup','starter-set'];
const wareGroup=i=>i<6?0:i<12?1:2;
const wares=[
 ['달백 주전자','Moon Teapot','백자','300 ml','달항아리처럼 둥근 몸통과 가늘게 올라간 물대가 특징입니다. 흰 찻잔에 차를 따라 맑은 찻물의 색을 즐겨 보세요.'],
 ['먹빛 주전자','Ink Teapot','흑유 도자기 · 금속','350 ml','낮고 넓은 몸통 위로 가느다란 손잡이가 반원을 그립니다. 빛을 은은하게 머금는 검은 유약을 입혔습니다.'],
 ['연잎 주전자','Lotus Teapot','청자','280 ml','연잎을 닮은 세로 주름을 따라 푸른 유약이 고입니다. 둥글게 말린 손잡이와 위로 뻗은 물대가 서로 균형을 이룹니다.'],
 ['흙결 주전자','Earth Teapot','적토','200 ml','흙의 입자와 물레 자국을 살린 작은 주전자입니다. 혼자 차를 조금씩 여러 번 우려 마실 때 어울립니다.'],
 ['물빛 주전자','River Teapot','청유 도자기','320 ml','각진 몸통의 면마다 짙고 옅은 푸른빛이 다르게 흐릅니다. 곧은 물대와 네모난 손잡이를 맞췄습니다.'],
 ['모래 주전자','Sand Teapot','석기 · 등나무','350 ml','따뜻한 모래색 몸통에 등나무 손잡이를 더했습니다. 뚜껑의 작은 나무 꼭지와 손으로 감은 손잡이의 결이 이어집니다.'],
 ['달백 찻잔','Moon Cup','백자','70 ml','안쪽까지 환한 흰빛이라 연한 노란색부터 깊은 호박색까지 찻물의 색이 또렷합니다. 입술이 닿는 가장자리를 얇게 마무리했습니다.'],
 ['먹빛 찻잔','Ink Cup','흑유 도자기','80 ml','곧은 벽과 차분한 검은색이 돋보이는 잔입니다. 바깥쪽의 고운 흙결이 손끝에 닿습니다.'],
 ['연잎 찻잔','Lotus Cup','청자','60 ml','가장자리가 꽃잎처럼 가볍게 벌어집니다. 청자 유약이 골을 따라 모이며 옅은 옥빛의 농담을 만듭니다.'],
 ['흙결 찻잔','Earth Cup','적토','65 ml','낮고 넓어 손안에 포근하게 들어오는 잔입니다. 붉은 흙 위에 남은 물레의 둥근 선을 따라 손으로 감싸 보세요.'],
 ['물빛 찻잔','River Cup','청유 도자기','70 ml','입구에서 굽까지 여러 면으로 깎아 만든 찻잔입니다. 잔을 돌릴 때마다 남빛 유약에 닿는 빛이 달라집니다.'],
 ['모래 굽 찻잔','Sand Cup','석기','75 ml','넓은 잔 아래 굽을 높여 가볍게 집어 들 수 있는 모양입니다. 부드러운 유백색 바탕에 작은 모래색 점이 남아 있습니다.'],
 ['1인 다도 입문 세트','First Pour','1인용','8점','백자 주전자와 찻잔 한 벌, 찻물을 거르고 따를 도구까지. 혼자서 천천히 첫 차를 내릴 수 있는 한 상입니다.']
];
const setParts=[['백자 주전자','1점'],['숙우','1점'],['찻잔','1점'],['잔받침','1점'],['차 거름망','1점'],['나무 차시','1점'],['호두나무 차판','1점'],['리넨 차포','1장']];
const firstPourSteps=['차판에 차포와 다구를 놓고 따뜻한 물로 주전자와 잔을 데운 뒤 물을 비웁니다.','차시로 찻잎을 덜어 주전자에 넣고, 고른 차의 안내에 맞춰 물을 붓고 우립니다.','숙우 위에 거름망을 올려 찻물을 모두 걸러낸 뒤 찻잔에 조금씩 따릅니다.'];
tabs('#ware-filter',wareGroups,'wareType');
$('#starter .photo').innerHTML=img('ware12','백자 주전자와 숙우, 찻잔 하나와 잔받침 하나, 거름망과 차시를 올린 호두나무 차판');
function wareList(n){
 pressed('#ware-filter',n);
 const list=$('#ware-list');
 list.hidden=n===2;
 list.setAttribute('aria-label',n===0?'주전자':'찻잔');
 list.innerHTML=wares.map(([ko,en,material,volume],i)=>{
  if(n===2||wareGroup(i)!==n)return '';
  return btn('wareInfo','<span class="ware-photo">'+img('ware'+i,'')+'</span><span class="tea-name" lang="en">'+en+'</span><span class="tea-ko">'+ko+'</span><span class="tea-notes">'+material+' · '+volume+'</span>',i,'ware-card '+(n===0?'pot':'teacup'))
 }).join('')
}
function wareType(n){
 const hash='#teaware/'+warePaths[n];
 try{history.replaceState(null,'',hash)}catch{location.hash=hash}
 wareList(n)
}
// All detail pages share the same catalogue, including search and ingredient links.
const items=[...teas.map(([type,ko,ids,en,copy],i)=>{
 const bag=inBags(i),unit=bag?'티백 10개 · 2 g × 10':type===3?'잎차 · 40 g':'잎차 · 30 g';
 return {i,ko,en,copy,ids,type,bag,unit,section:'tea',group:collections[type][0],list:'tea/'+paths[type],pictures:[(bag?'pack':'closed')+i,(bag?'bag':'open')+i]};
}),...wares.map(([ko,en,material,volume,copy],i)=>({
 i,ko,en,copy,material,volume,unit:material+' · '+volume,section:'teaware',group:wareGroups[wareGroup(i)],list:'teaware/'+warePaths[wareGroup(i)],pictures:['ware'+i],kit:i===12
}))].map((p,key)=>({...p,key,path:p.list+'/'+p.i}));
let currentProduct,quantity=1,photoNo=0,listY=0,restoreList=null,previousList='';
function openProduct(p){
 if(page!=='product'){listY=scrollY;previousList=location.hash}
 popup.close();go(p.path)
}
// Sensory concepts for the GEUM demo, on a five-point scale.
// Color, aroma and taste are bilingual. Taste axes run clockwise from sweetness.
const profiles=[
 ['연두빛 노랑','Pale Gold','#c7a833','깻잎 · 풀잎','Perilla, Grass','산뜻함 · 구수함','Fresh, Toasty',[2,5,1,1,2],[2,1,2,1,5,3],'갓 따낸 깻잎을 손끝으로 비볐을 때의 향이 먼저 납니다. 한 모금 머금으면 덖은 잎의 고소한 맛이 천천히 올라옵니다.','Bright perilla opens into a soft, toasted finish.'],
 ['짙은 금빛','Deep Gold','#aa651a','나무 · 마른 잎','Wood, Dry Leaf','쌉싸름함 · 깊은 맛','Bittersweet, Full',[5,2,1,1,2],[2,1,5,4,2,4],'짙게 우러난 첫 잔에는 나무 껍질을 닮은 향이 돕니다. 차가 조금 식으면 쌉싸름한 맛 사이로 은근한 단맛이 드러납니다.','Dry wood and a firm bitterness give way to a gentle sweetness.'],
 ['호박빛','Amber','#995116','약초 · 숲','Herbs, Woods','묵직함 · 쌉싸름함','Rich, Bitter',[5,3,1,1,1],[1,1,5,4,3,4],'마른 약초와 숲을 닮은 향이 잔을 채웁니다. 혀에 닿는 질감이 묵직하고 삼킨 뒤에도 진한 잎 향이 오래 머뭅니다.','A woodland aroma carries through a full, lingering cup.'],
 ['꿀빛','Honey','#c97c23','당귀 · 향신료','Angelica, Spice','알싸함 · 은은한 단맛','Spiced, Sweet',[4,3,2,1,3],[3,1,4,3,3,3],'당귀잎 특유의 알싸한 향이 따뜻한 김을 따라 올라옵니다. 입안에 남는 단맛이 강한 첫 향을 부드럽게 마무리합니다.','A warm, spicy lift softens into a delicate sweet finish.'],
 ['맑은 노랑','Straw Gold','#c7ac49','어린잎 · 곡물','Leaf, Grain','담백함 · 부드러움','Mellow, Smooth',[3,4,1,1,3],[3,1,2,1,4,4],'맑은 찻물에서 어린잎과 곡물의 향이 가볍게 피어납니다. 식사 사이에 마시기 좋은 담백한 맛입니다.','Tender leaves and grain lend a mellow, rounded texture.'],
 ['황록빛','Olive Gold','#998426','쑥 · 볶은 곡물','Mugwort, Grain','구수함 · 은근한 쓴맛','Roasted, Earthy',[5,3,1,1,3],[3,1,4,3,3,4],'따뜻한 쑥떡을 떠올리게 하는 향이 납니다. 첫 모금은 구수하고 끝에 남는 가벼운 쓴맛이 입안을 정돈합니다.','A roasted grain aroma meets the gentle bitterness of mugwort.'],
 ['붉은 자줏빛','Garnet','#9a3048','차조기 · 허브','Shiso, Herbs','산뜻함 · 알싸함','Lively, Crisp',[3,5,2,2,1],[1,3,3,2,5,2],'차조기잎을 펼치면 허브 향이 선명하게 번집니다. 가벼운 산미와 알싸한 맛이 교차해 뒷맛이 산뜻합니다.','Red shiso brings a vivid herbal lift and a lightly tart finish.'],
 ['옅은 금빛','Light Gold','#deb94d','들국화 · 꿀','Wildflower, Honey','맑은 단맛 · 부드러움','Delicate, Sweet',[1,3,5,1,4],[4,1,2,1,4,2],'따뜻한 물에서 꽃잎이 펴질수록 들국화 향이 짙어집니다. 마지막 모금에는 꿀을 닮은 단맛이 살짝 남습니다.','Wild chrysanthemum slowly opens with a trace of honey.'],
 ['붉은 금빛','Red Gold','#c57528','사과 껍질 · 나무','Apple, Wood','산미 · 쌉싸름함','Tangy, Bittersweet',[4,2,1,5,3],[3,4,4,3,4,2],'바리실 사과 껍질의 향이 첫 모금을 이끕니다. 두충잎의 쌉싸름한 맛은 뒤로 갈수록 깊어집니다.','Crisp apple peel leads into a woody eucommia finish.'],
 ['샛노란 금빛','Golden Yellow','#ddb53a','배 · 들꽃','Pear, Blossom','맑은 단맛 · 산뜻함','Sweet, Clean',[1,3,5,4,4],[4,2,2,1,5,2],'잘 익은 배를 한입 베어 문 듯 맑고 달콤합니다. 구절초의 잔잔한 꽃 향이 배의 단맛 위에 포개집니다.','Ripe pear sweetness carries a soft wildflower perfume.'],
 ['장밋빛','Rose','#ba4c58','매실 · 차조기','Plum, Shiso','새콤함 · 청량함','Tart, Bright',[2,5,2,5,2],[2,5,3,1,5,2],'입에 닿자마자 매실의 신맛이 느껴지고 뒤이어 차조기 향이 올라옵니다. 살짝 식혀 마시면 두 향의 차이가 또렷해집니다.','Tangy green plum and fragrant shiso leave the palate refreshed.'],
 ['붉은 호박빛','Red Amber','#a64d32','포도 · 어린잎','Grape, Leaf','달콤함 · 둥근 맛','Sweet, Rounded',[2,3,2,5,4],[4,3,3,1,4,3],'포도의 농익은 향이 부드러운 뽕잎 차에 스며듭니다. 끝에는 담백한 잎 맛이 남아 다음 모금이 가볍습니다.','Ripe grapes soften against a smooth mulberry leaf base.'],
 ['짙은 꿀빛','Dark Honey','#af5c18','곶감 · 쑥','Persimmon, Mugwort','진한 단맛 · 구수함','Sweet, Roasted',[4,2,1,3,5],[5,1,5,2,2,4],'말린 감의 농밀한 단맛이 천천히 풀립니다. 뒤이어 덖은 쑥의 구수한 향이 긴 여운을 만듭니다.','Dried persimmon gives a deep sweetness to toasted mugwort.'],
 ['살구빛','Apricot','#d97946','딸기 · 깻잎','Berry, Perilla','새콤달콤함 · 산뜻함','Juicy, Fresh',[1,5,3,5,4],[4,4,2,1,5,2],'딸기의 향긋한 단맛으로 시작해 깻잎의 푸른 향으로 끝납니다. 따뜻할 때와 식었을 때의 향을 비교해 보세요.','Strawberry sweetness gives way to the green scent of perilla.'],
 ['연둣빛','Pale Green','#a7a435','풋매실 · 깻잎','Plum, Perilla','선명한 산미 · 개운함','Tart, Clean',[2,5,1,4,2],[2,5,2,2,5,2],'풋매실의 날렵한 산미와 갓 딴 잎의 향을 한 잔에 담았습니다. 어느 향이 더 오래 남는지 다회에서 들려주세요.','Green plum and perilla meet in a bright experimental blend.'],
 ['황금빛','Golden','#c18320','신정배 · 당귀','Pear, Angelica','부드러운 단맛 · 알싸함','Mellow, Spiced',[4,2,2,4,4],[4,2,3,2,3,3],'첫 향은 당귀잎이 선명하고 첫맛은 신정배가 부드럽습니다. 차가 식을수록 달라지는 두 원료의 균형을 살펴보세요.','Gentle pear balances angelica’s distinctive spicy aroma.'],
 ['복숭앗빛','Peach','#e28a57','딸기 · 사과','Berry, Apple','산뜻한 단맛 · 산미','Sweet, Tangy',[1,4,3,5,4],[4,4,2,1,5,2],'봄 딸기의 향을 따라 바리실 사과의 새콤한 맛이 번집니다. 마지막에는 깻잎이 가볍게 스쳐 갑니다.','Spring berries, crisp apple and a fresh green finish.'],
 ['맑은 호박빛','Light Amber','#c67b24','포도 · 풋매실','Grape, Green Plum','새콤함 · 청량함','Tart, Refreshing',[2,5,1,5,3],[3,5,3,1,5,2],'포도의 달큰한 향에 매실의 산미가 더해져 첫맛이 또렷합니다. 잔을 내려놓은 뒤에도 깻잎의 싱그러운 향이 남습니다.','Summer grapes and tart green plums meet a cool perilla finish.'],
 ['구릿빛','Copper','#ac5621','사과 · 배 · 나무','Orchard, Wood','은근한 단맛 · 깊은 맛','Mellow, Full',[4,2,2,5,4],[4,3,4,3,3,3],'가을 과수원의 향을 떠올리며 얇게 말린 사과와 배를 담았습니다. 천천히 우러나는 두충잎이 단맛에 깊이를 더합니다.','Autumn orchard fruit settles into the depth of eucommia leaf.'],
 ['짙은 호박빛','Dark Amber','#94401e','곶감 · 구운 배','Persimmon, Pear','포근한 단맛 · 구수함','Sweet, Toasty',[4,1,1,4,5],[5,1,5,2,2,4],'말린 감과 신정배가 따뜻한 물에서 달콤한 향을 냅니다. 덖은 두충잎의 맛은 잔이 비어 갈수록 깊어집니다.','Dried persimmon and pear round out the toasted winter blend.']
];


const packOptions=[['기본 패키지','Basic Package'],['보자기 포장','Bojagi Wrap'],['쇼핑백 (소)','Shopping Bag S'],['쇼핑백 (대)','Shopping Bag M']];
const favKeys=()=>shelf.favorites||[];
function favMarkup(){
 const keys=favKeys().filter(k=>items[k]);
 return keys.length?'<h3 class="shelf-head">찜한 상품</h3>'+keys.map(k=>btn('showFavorite',img(items[k].pictures[0])+'<span>'+items[k].ko+'</span>'+icon('next'),k,'related-item')).join(''):''
}
function toggleFavorite(){
 const k=currentProduct.key;
 shelf.favorites=favKeys().includes(k)?favKeys().filter(j=>k!==j):[k,...favKeys()];
 persist();const chosen=favKeys().includes(k);
 $('#favorite').setAttribute('aria-pressed',String(chosen));
 toast(chosen?'나의 보관함에 담았습니다.':'보관함에서 뺐습니다.')
}
function shareInfo(){
 const p=currentProduct;
 const text='GEUM · '+p.en+'  '+p.ko+'\n'+p.copy+(location.protocol.startsWith('http')?'\n'+location.href:'');
 modal('GEUM','상품 공유','<textarea id="share-copy" readonly aria-label="공유할 상품 정보">'+clean(text)+'</textarea>'+btn('copyInfo','상품 정보 복사'))
}
async function copyInfo(){
 const field=$('#share-copy');field.select();
 try{await navigator.clipboard.writeText(field.value)}catch{if(!document.execCommand('copy')){$('[data-act=copyInfo]').textContent='선택한 내용을 복사해 주세요';return}}
 popup.close();toast('상품 정보를 복사했습니다.')
}
// Only the detail gallery and packaging guide use the four-compartment carton.
function wrapArt(p,n){
 if(p.bag&&n===0)return img('carton'+p.i,p.ko+' 기본 티백 상자','tea-carton');
 return img('wrap'+n,packOptions[n][0],n===0?'package-box':'')
}
function giftPair(p,n=0){
 return '<span class="gift-pair '+(p.bag?'boxed-bag':'')+'">'+wrapArt(p,n)+img(p.pictures[0],p.ko)+'</span>'
}
function showProduct(p){
 currentProduct=p;quantity=1;photoNo=0;
 const tea=p.section==='tea',more=tea;
 const labels=[p.ko+' 기본 포장',p.ko+(p.bag?' 개별 포장':' 패키지'),p.bag?'티백':'열린 틴케이스'];
 const shots=tea?[giftPair(p),img(p.pictures[0],p.ko),img(p.pictures[1],labels[2])]:[img(p.pictures[0],p.ko)];
 if(p.bag){
  labels.push(p.ko+' · 금산 풍경을 새긴 뚜껑과 네 칸의 개별 포장');
  shots.push(img('unbox'+p.i,labels[3],'carton-interior'))
 }
 const gallery=shots.map((s,i)=>`<span class="photo-slide" aria-hidden="${i!==0}">${s}</span>`).join('');
 const thumbs=more?`<div class="photo-choices">${shots.map((s,j)=>`<button data-act="choosePhoto" data-n="${j}" aria-pressed="${!j}" aria-label="${labels[j]} 보기">${s}</button>`).join('')}</div>`:'';
 const stage=`<div class="p-gallery ${p.kit?'solo':tea?'':p.i>=6?'cup-shot':'pot-shot'}"><div class="p-frame">
 <button class="p-view" data-act="zoom" aria-label="상품 사진 확대">${gallery}<span class="magnify">${icon('plus')}</span></button>
 ${more?`<button class="p-prev iconbtn" data-act="flip" data-n="-1" aria-label="이전 사진">${icon('prev')}</button><button class="p-next iconbtn" data-act="flip" data-n="1" aria-label="다음 사진">${icon('next')}</button>`:''}</div>${thumbs}</div>`;
 const info=`<div class="p-info">
 <div class="p-mast"><h1 tabindex="-1"><span lang="en">${p.en}</span> ${p.ko}${tea?(p.bag?' (티백)':' (잎차)'):''}</h1>
 <div class="p-tools"><button data-act="shareInfo" aria-label="상품 공유">${icon('share')}</button><button id="favorite" data-act="favorite" aria-label="찜하기" aria-pressed="${favKeys().includes(p.key)}">${icon('heart')}</button></div></div>
 <p class="p-copy">${p.copy}</p>
 <dl class="p-spec"><div><dt>구성</dt><dd>${p.unit}</dd></div>${tea?`<div><dt>원료</dt><dd>${blendNames(p.ids)}</dd></div>`:''}<div><dt>배송</dt><dd>택배</dd></div></dl>
 <label class="p-option">추가 옵션<select id="package-select"><option value="0">기본 패키지</option>${packOptions.slice(1).map(([label],i)=>`<option value="${i+1}">${label}</option>`).join('')}</select></label>
 <div class="qty-line"><span>수량</span>${stepper(quantity,-1)}</div>
 <div class="p-actions">${btn('buy','구매하기')}${btn('gift',icon('present')+'선물하기',0,'btn outline')}${btn('bagAdd','장바구니',0,'btn outline')}</div></div>`;
 $('#product').innerHTML=`<nav class="crumbs" aria-label="상품 경로"><a href="#main">Home</a>${icon('next')}<a href="#${p.section}">${tea?'TEA':'TEAWARE'}</a>${icon('next')}<button data-act="backList">${p.group}</button></nav>
 <div class="p-top">${stage}${info}</div><section class="p-more"><h2>상세정보</h2>
 ${tea?teaStory(p):wareStory(p)}${packagingSection(p)}</section>
 <div class="p-bottom">${btn('backList',icon('prev')+'목록으로',0,'textlink')}</div>`;
 $('#package-select').onchange=e=>selectPackaging(+e.target.value);
 if(more){
  const viewer=$('.p-view');let start,touchSwipe=false;
  viewer.ontouchstart=e=>{start=e.touches[0].clientX;touchSwipe=false};
  viewer.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>45){touchSwipe=true;choosePhoto(photoNo+(dx<0?1:-1))}};
  viewer.onclick=e=>{if(touchSwipe){touchSwipe=false;e.stopPropagation()}};
  viewer.onpointerdown=e=>{if(e.pointerType==='mouse')touchSwipe=false};
  $('.p-gallery').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();choosePhoto(photoNo+(e.key==='ArrowRight'?1:-1))}};
  $$('.photo-choices button').forEach(b=>b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')choosePhoto(+b.dataset.n)}))
 }
 $('.p-mast h1').focus({preventScroll:true})
}
function choosePhoto(n){
 const slides=$$('.photo-slide');
 photoNo=(n+slides.length)%slides.length;
 slides.forEach((el,j)=>el.setAttribute('aria-hidden',String(j!==photoNo)));
 $$('.photo-choices button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===photoNo)))
}
function enlarge(){
 const p=currentProduct;
 modal(p.group,p.ko,'<div class="p-enlarge">'+$$('.photo-slide')[photoNo].innerHTML+'</div>','','zoom-view')
}
function selectPackaging(n){
 if(currentProduct.section==='tea'){
  $('.photo-slide').innerHTML=giftPair(currentProduct,n);
  $('.photo-choices button').innerHTML=giftPair(currentProduct,n);
  $('.photo-choices button').setAttribute('aria-label',packOptions[n][0]+' 보기');choosePhoto(0)
 }
}
function packagingSection(p){
 return `<section class="pack-service"><h3>Package Service</h3><p>보자기와 쇼핑백은 상품 상단의 ‘추가 옵션’에서 선택할 수 있습니다.</p>
 <div class="wrap-grid">${packOptions.map(([ko,en],k)=>`<figure class="pack-example"><span class="wrap-caption">${k?'Optional':'Basic'}</span>${wrapArt(p,k)}<figcaption>${ko}<small lang="en">${en}</small></figcaption></figure>`).join('')}</div>
 <div class="brand-end"><span class="wordmark">GEUM</span><small>GEUMSAN · KOREA</small></div>
 ${p.section==='tea'?`<div class="fine-print">기획 산지　충청남도 금산군 <br>소비기한　제품별 포장 표기 참고<br>보관 방법　직사광선과 습기를 피해 서늘한 곳에 밀봉 보관<br><br><span lang="en">Geumsan, Korea<br>Refer to the date on the package.<br>Store sealed in a cool, dry place away from sunlight.</span></div>`:''}
 </section>`
}


const aromas=[['Orthodox','마른 향'],['Fresh','풀 향'],['Flowery','꽃 향'],['Fruity','과일 향'],['Sweet','달콤한 향']];
const tastes=[['Sweetness','단맛'],['Sourness','신맛'],['Density','농도'],['Bitter','쓴맛'],['Refresh','개운한 맛'],['Umami','감칠맛']];
function radar(scores){
 const point=(i,len)=>{const a=(i-2)*Math.PI/3;return [210+len*Math.cos(a),159+len*Math.sin(a)]};
 const poly=vals=>vals.map((s,i)=>point(i,21*s).join(',')).join(' ');
 const text=tastes.map(([,ko],i)=>ko+' '+scores[i]+'점').join(', ');
 return `<svg class="taste-graph" viewBox="0 0 420 318" role="img" aria-label="맛의 강도, 5점 기준. ${text}">
 <g fill="none" stroke="currentColor" stroke-opacity=".24" stroke-width=".85">
 ${[1,2,3,4,5].map(s=>`<polygon points="${poly(scores.map(()=>s))}"/>`).join('')}
 ${scores.map((_,i)=>`<path d="M210 159 L${point(i,105).join(' ')}"/>`).join('')}</g>
 <polygon class="flavor-area" points="${poly(scores)}"/>
 ${scores.map((s,i)=>{const [x,y]=point(i,148);return `<g text-anchor="middle" transform="translate(${x},${y})"><title>${tastes[i][1]} ${s}/5</title><text y="-3">${tastes[i][0]}</text><text y="16">${tastes[i][1]}</text></g>`}).join('')}
 <circle cx="210" cy="159" r="2"/></svg>`
}
function aromaGraph(scores){
 return `<div class="aroma-graph">${aromas.map(([en,ko],i)=>`<div class="scent" title="${ko} ${scores[i]}/5"><div>${en}<small>${ko}</small></div><div class="scent-axis" role="meter" aria-label="${ko}" aria-valuemin="0" aria-valuemax="5" aria-valuenow="${scores[i]}"><i style="width:${scores[i]*20}%"></i></div></div>`).join('')}</div>`
}
const sectionLabel=(en,ko)=>`<h3>${en}<small>${ko}</small></h3>`;
const dualLabel=(en,ko)=>`<strong>${en}</strong><small>${ko}</small>`;
const intros=[
 ['Single Origin','싱글 오리진','잎 한 장, 꽃 한 송이에도 서로 다른 향이 있습니다. 금산에서 만나는 여덟 가지 약초와 꽃을 한 가지씩 우려 각 원료의 첫 향부터 끝맛까지 느껴 보세요.','Eight leaves and blossoms from Geumsan, each steeped on its own. Follow a single ingredient from the first breath of steam to the last sip.'],
 ['Blending Tea','블렌딩 티','약초에 과일을 더하면 처음에 느껴지는 향과 입안에 남는 맛이 달라집니다. 사과의 산미, 배의 단맛, 깻잎의 풀 향을 한 잔씩 다르게 조합했습니다.','Our blends bring together orchard fruit and local herbs. Each pairing balances the brightness of fruit with the lingering character of a leaf or flower.'],
 ['Tea Lab','티 랩','티 랩에서는 금산 다회에 모인 사람들과 새 차를 만듭니다. 두 잔을 나란히 두고 첫 향과 뒷맛을 비교해 다음 차의 원료와 비율을 정합니다.','A tea in progress, shaped at our gatherings. We taste two infusions side by side and use the notes to refine the next blend.'],
 ['Seasonal Edition','시즌 한정 차','봄 딸기부터 겨울의 말린 감까지, 금산의 계절을 따라 네 가지 차를 선보입니다. 제철 과일의 향에 깻잎과 두충잎이 어떻게 어울리는지 만나 보세요.','From spring strawberries to dried persimmons in winter, our four seasonal blends pair local fruit with perilla or eucommia leaves.']
];
function teaStory(p){
 const {i,ids,bag,type}=p;
 const [color,enColor,hue,aroma,enAroma,taste,enTaste,scentValues,tasteValues,korean,english]=profiles[i];
 const [series,koSeries,intro,enIntro]=intros[type];
 const minute=[3,4,4,3,3,3,3,3,4,3,3,4,4,3,3,4,3,3,4,4][i];
 const degree=minute===4?95:90;
 const dose=bag?'1 tea bag':'2 g';
 const heroIds=[0,1,2,5,6,7];
 const leaves=heroIds.map(j=>img('leaf'+j,leafPhotos[j].subject+' 질감 참고 사진')).join('');
 const colors=['#76929b','#839244','#9581a1','#af5964','#be9246','#7e9562','#a65b75','#c4a13f','#c18d44','#bbab41','#bb6277','#93557a','#b97738','#c67464','#7c963a','#9d824a','#cc7779','#428880','#bd8a37','#a74657'];
 const trio=[['Color','수색',enColor,color],['Aroma','향',enAroma,aroma],['Taste','맛',enTaste,taste]];
 const ingredientCards=ids.map(k=>btn('ingredient',img('plant'+k,plants[k][0])+'<span>'+plants[k][0]+' '+icon('next')+'</span>',k,'p-plant')).join('');
 const guide=[['teapot',dose+' / 200 ml','차와 물'],['temperature',degree+'°C','물 온도'],['timer',minute+' min','우림 시간']];
 return `<div class="tea-editorial" style="--accent:${colors[i]};--liquor:${hue}">
 <section class="series-intro">${sectionLabel('GEUM’s '+series,'금의 '+koSeries)}<p>${intro}</p><p lang="en">${enIntro}</p>
 <div class="leaf-gallery">${leaves}</div><small>말린 찻잎과 꽃의 질감 예시</small></section>
 <section class="variety">${sectionLabel(p.en,p.ko)}
 <div class="story-emblem">${icon('botanical')}</div>
 ${img(p.pictures[0],p.ko+' 포장','story-pack')}
 ${bag?img(p.pictures[1],p.ko+' 티백','loose-sample sachet-shot'):img('leaf'+i,leafPhotos[i].subject+' 질감 예시','loose-sample')}
 <div class="ingredient-line">${dualLabel(ids.map(k=>plants[k][1]).join(' · '),'[ '+blendNames(ids)+' ]')}</div>
 <p>${korean}</p><p lang="en">${english}</p></section>
 <section class="tasting" id="tasting">${sectionLabel('Tasting Note','테이스팅 노트')}
 <div class="note-box">${trio.map(([en,ko,e,k])=>`<div>${dualLabel(en,ko)}<i></i>${dualLabel(e,k)}</div>`).join('')}</div>
 <div class="infusion">${dualLabel('Color','수색')}<div class="liquor" role="img" aria-label="${color} 찻물 예시"><img src="${$('.cup .bowl').getAttribute('src')}" alt=""><span></span></div></div>
 <div class="sensory"><div>${dualLabel('Aroma','향')}${aromaGraph(scentValues)}</div><div>${dualLabel('Taste','맛')}${radar(tasteValues)}</div></div>
 <small class="sensory-note">예상 향미를 5단계로 표현한 시안입니다. 실제 시음 결과와 다를 수 있습니다.</small></section>
 <section class="drink">${sectionLabel('Drinking Method','마시는 방법')}
 <div class="brew-panel"><h4>${bag?'Tea Bag':'Tincase'}</h4><div class="brew-items">${guide.map(([ic,label,alt])=>`<div>${icon(ic)}<strong>${label}</strong><small>${alt}</small></div>`).join('')}</div></div>
 <p>따뜻한 물로 ${bag?'컵을':'다관과 찻잔을'} 데운 후 물을 비웁니다. <br>${bag?'티백 1개를 컵에 넣고':'찻잎 2g을 다관에 담고'} ${degree}°C의 물 200ml를 부어 ${minute}분간 우립니다. <br>${bag?'티백을 가볍게 들어 올려 꺼낸 뒤':'거름망을 받쳐 찻잎을 걸러낸 뒤'} 찻잔에 따라 향을 느껴 보세요.</p>
 <p lang="en">Warm the cup with hot water and empty it. Steep ${bag?'one tea bag':'2 g of loose tea'} in 200 ml of water at ${degree}°C for ${minute} minutes. ${bag?'Remove the tea bag':'Strain the leaves'} and serve.</p>
 </section>
 <section class="tea-ingredients">${sectionLabel('Ingredients','금산의 원료')}<div class="story-images">${ingredientCards}</div>
 ${btn('useTea','이 구성으로 차 만들기 ↗',i,'textlink') }${p.type===2?btn('lab','시음 다회 보기 ↗',0,'textlink'):''}</section>
 </div>`
}


function wareStory(p){
 if(p.kit)return '<div class="p-story kit-story"><div><h3 class="display">For One</h3><p>1인용 다구 8점</p><ul class="inventory">'+setParts.map(([name,num])=>'<li><span>'+name+'</span><span>'+num+'</span></li>').join('')+'</ul></div><div><h3 class="display">First Pour</h3><p>첫 차를 우리는 순서</p><ol class="pour-steps">'+firstPourSteps.map(s=>'<li>'+s+'</li>').join('')+'</ol><small>물과 찻잎은 별도로 준비해 주세요.</small><br>'+btn('browseTea','함께 마실 차 고르기 ↗',0,'textlink')+'</div></div>';
 const other=(p.i+6)%12;
 return '<div class="p-story"><div class="p-text"><h3 class="display">Care Guide</h3><p>'+p.ko+' · '+p.material+' · '+p.volume+'</p><p>사용 후에는 미지근한 물로 헹구고 부드러운 천으로 물기를 닦아 주세요. '+(p.i<6?'뚜껑은 분리해 주전자 안쪽까지 충분히 말려 주세요.':'잔끼리 부딪히지 않도록 간격을 두어 보관해 주세요.')+'</p></div>'+btn('wareInfo',img('ware'+other)+'<span>함께 쓰는 다구　'+wares[other][0]+' ↗</span>',other,'p-match')+'</div>'
}
function stepper(q,k){
 return '<div class="p-step"><button data-act="less" data-n="'+k+'" aria-label="수량 줄이기" '+(q===1?'disabled':'')+'>−</button><output>'+q+'</output><button data-act="more" data-n="'+k+'" aria-label="수량 늘리기" '+(q===99?'disabled':'')+'>+</button></div>'
}
const selectedWrap=()=>+$('#package-select').value;
const cartKey='geum.basket.v1';
let cart=[],pending=null;
function validCartLine(row){
 if(!Number.isInteger(row?.qty)||row.qty<1||row.qty>99)return false;
 if(!row.blend)return Number.isInteger(row.key)&&!!items[row.key];
 const {items:ids,ratios}=row.blend;
 return Array.isArray(ids)&&new Set(ids).size===ids.length&&
  ids.every(id=>Number.isInteger(id)&&ingredients[id]&&Number.isInteger(ratios?.[id])&&ratios[id]>0)&&
  ids.reduce((sum,id)=>sum+ratios[id],0)===100
}
try{cart=JSON.parse(localStorage.getItem(cartKey)||'[]').filter(validCartLine)}catch{}
function updateBasket(){
 const count=cart.reduce((a,x)=>a+x.qty,0);
 $('#bag-count').textContent=count;$('#bag-count').hidden=!count;
 $('.bag-link').setAttribute('aria-label',count?'장바구니 '+count+'개':'장바구니');
 try{localStorage.setItem(cartKey,JSON.stringify(cart))}catch{}
}
updateBasket();
function adjust(k,dir){
 if(k<0){
  quantity=Math.min(99,Math.max(1,quantity+dir));
  $('.qty-line output').textContent=quantity;
  $('.qty-line [data-act=less]').disabled=quantity===1;
  $('.qty-line [data-act=more]').disabled=quantity===99;
 }else{
  cart[k].qty=Math.min(99,Math.max(1,cart[k].qty+dir));
  const y=popup.scrollTop;updateBasket();basket();popup.scrollTop=y
 }
}
function addBlend(){
 if(!selection.length)return;
 const matches=b=>b?.items.length===selection.length&&selection.every(id=>b.ratios?.[id]===mix[id]);
 const row=cart.find(r=>matches(r.blend));
 if(row?.qty===99){toast('같은 배합은 99개까지 담을 수 있어요.');return}
 if(row)row.qty++;
 else cart.push({blend:{items:[...selection],ratios:{...mix},name:shelf.blends.find(matches)?.name},qty:1});
 updateBasket();basket()
}
function lines(rows,edit){
 return rows.map(({key,qty,wrap=0,blend},k)=>{
  const p=items[key];
  const name=blend?clean(blend.name||'커스텀 티'):p.ko;
  const details=blend?recipeText(blend.items,blend.ratios):(packOptions[wrap]||packOptions[0])[0];
  const art=blend?blendArt([...blend.items].sort((a,b)=>blend.ratios[b]-blend.ratios[a]).slice(0,3)):img(p.pictures[0]);
  return '<div class="order-row">'+art+'<div><strong>'+name+'</strong>'+(edit?stepper(qty,k):' × '+qty)+'<small>'+details+'</small></div>'+(edit?'<button class="iconbtn" aria-label="'+name+' 삭제" data-act="dropLine" data-n="'+k+'">'+icon('x')+'</button>':'')+'</div>'
 }).join('')
}
function basket(){
 modal('GEUM','장바구니',cart.length?lines(cart,true)+btn('orderBag','구매하기')+btn('close','계속 둘러보기',0,'btn outline'):'<p>장바구니가 비어 있습니다.</p>'+btn('browseTea','차 둘러보기'),'','basket-view')
}
function checkout(mode){
 const gift=mode==='gift',rows=mode==='cart'?cart:[{key:currentProduct.key,qty:quantity,wrap:selectedWrap()}];
 if(!rows.length)return;
 pending=mode;
 modal('GEUM · Preview',gift?'선물하기':'주문 확인',lines(rows,false)+(gift?'<label>선물 메시지<input maxlength="80" id="gift-note" placeholder="함께 전할 한마디"></label>':'')+'<p class="notice">해커톤 시연용입니다. 실제 결제나 발송은 이루어지지 않습니다.</p>'+btn('confirmDemo',gift?'선물 미리보기':'모의 주문 완료')+btn(mode==='cart'?'basket':'close','돌아가기',0,'btn outline'))
}
const shopActions={
 choosePhoto,flip:dir=>choosePhoto(photoNo+dir),zoom:enlarge,shareInfo,copyInfo,favorite:toggleFavorite,showFavorite:k=>openProduct(items[k]),
 backList:()=>{const path=currentProduct.list;if(previousList==='#'+path||previousList==='#'+currentProduct.section&&path.endsWith(currentProduct.section==='tea'?'/single-origin':'/teapot'))restoreList='#'+path;go(path)},
 more:k=>adjust(k,1),less:k=>adjust(k,-1),basket,
 bagAdd:()=>{
  let row=cart.find(x=>x.key===currentProduct.key&&(x.wrap||0)===selectedWrap());
  if(row&&row.qty+quantity>99){toast('같은 포장 구성은 99개까지 담을 수 있어요.');return}
  if(row)row.qty+=quantity;else cart.push({key:currentProduct.key,qty:quantity,wrap:selectedWrap()});
  updateBasket();basket()
 },
 dropLine:k=>{cart.splice(k,1);updateBasket();basket()},
 buy:()=>checkout('buy'),gift:()=>checkout('gift'),orderBag:()=>checkout('cart'),
 confirmDemo:()=>{
  const gift=pending==='gift',note=gift?clean($('#gift-note').value.trim()):'';
  if(pending==='cart'){cart=[];updateBasket()}
  modal('GEUM · Preview',gift?'선물 미리보기':'모의 주문 완료', (gift?img(currentProduct.pictures[0],currentProduct.ko,'gift-image')+'<h3>'+currentProduct.ko+' × '+quantity+'</h3><p>'+note+'</p>':'')+'<p class="notice">시연용으로 실제 결제나 발송은 진행되지 않았습니다.</p>'+btn('close','확인'));
  pending=null
 }
};


function wareInfo(i){openProduct(items[teas.length+i])}
function search(){
 modal('GEUM','Search','<label class="searchbox">'+icon('search')+'<input id="query" type="search" autocomplete="off" aria-label="차, 재료, 다구 검색" placeholder="차, 재료, 다구를 검색하세요"></label><div id="matches" aria-live="polite"></div>','','finder');
 const q=$('#query');
 function show(){
  const norm=str=>str.toLowerCase().replaceAll(' ','').trim();
  const word=norm(q.value);
  let list=teas.map(([type,name,items],i)=>{
   const hay=[name,names[i],brief(i),formatOf(i),collections[type][0],...items.flatMap(j=>ingredients[j].slice(0,2))];
   return !word||hay.some(n=>norm(n).includes(word))?btn('teaInfo',productArt(i,'search')+'<span>'+names[i]+'<small>'+name+' · '+formatOf(i)+' · '+collections[type][0]+'</small></span>'+icon('plus'),i,'result'):''
  }).join('');
  if(word)list+=plants.map(([name,en,note],i)=>norm(name+en).includes(word)?btn('ingredient',img('add'+i)+'<span>'+en+'<small>'+name+' · '+note+'</small></span>'+icon('plus'),i,'result'):'').join('');
  const wareResults=wares.map(([ko,en,material],i)=>{
   const words=[ko,en,material,'Teaware','다구',wareGroups[wareGroup(i)],['다관','잔','다도 세트'][wareGroup(i)]];
   return !word||words.some(s=>norm(s).includes(word))?btn('wareInfo',img('ware'+i)+'<span>'+en+'<small>'+ko+' · '+material+'</small></span>'+icon('plus'),i,'result'):''
  }).join('');
  list=page==='teaware'?wareResults+list:list+wareResults;
  $('#matches').innerHTML=list||'<p class="empty">검색 결과가 없습니다. 다른 이름으로 찾아보세요.</p>';
 }
 q.addEventListener('input',show);show();q.focus()
}
function choice(i){
 const [name,,note]=ingredients[i],classic=i>=plants.length;
 const photo=classic?'pure'+(i-plants.length):'add'+i;
 const label=name.replace('(우롱차)','<span class="longname">(우롱차)</span>').replace('바리실 사과','사과').replace('추부포도','포도').replace('신정배','배').replace('추부 깻잎','깻잎');
 return '<button class="choice" data-act="add" data-n="'+i+'" aria-pressed="'+selection.includes(i)+'" title="'+name+' · '+note+'">'+img(photo,'',classic?'sample-thumb':'extra')+'<span>'+label+'</span>'+icon('check')+'</button>'
}
const classics=bases.map((b,i)=>plants.length+i);
$('.bases').innerHTML='<div id="leaf-filter" class="tabs" aria-label="찻잎 선택"></div>'+
 '<div class="herb-choices">'+herbs.map(choice).join('')+'</div>'+
 '<div class="base-choices" hidden>'+classics.map(choice).join('')+'</div>';
const leafLabels=['금산의 약초와 꽃','기본 찻잎'];
tabs('#leaf-filter',leafLabels,'leafGroup');
$('.fruits').innerHTML='<h2>금산의 과일</h2>'+fruits.map(choice).join('');
function leafGroup(n){
 pressed('#leaf-filter',n);
 $('.herb-choices').hidden=n===1;
 $('.base-choices').hidden=n!==1;
}
leafGroup(0);

let mix={},adjusted=[],baseRatio=null;
// Local fixtures for the recommendation and tasting views. No network or model.
const blendPicks=[
 {name:'배꽃 여운',parts:[[14,45],[9,35],[7,20]]},
 {name:'붉은 정원',parts:[[10,40],[6,35],[8,25]]},
 {name:'쑥빛 노을',parts:[[5,45],[13,35],[4,20]]},
 {name:'매실 이슬',parts:[[15,50],[12,30],[0,20]]},
 {name:'포도 그늘',parts:[[11,45],[17,35],[4,20]]},
 {name:'사과 온기',parts:[[8,40],[18,35],[1,25]]}
];
// Aroma, finish, then four illustrative sensory intensities in ingredient order.
const blendPalette=[
 ['풋풋한 깻잎 향','구수한 풀 향',15,12,72,29],
 ['덖은 잎 향','깊은 쌉싸름함',10,8,55,89],
 ['묵직한 약초 향','진한 쓴맛',8,8,35,91],
 ['선명한 당귀 향','알싸한 여운',14,12,29,72],
 ['부드러운 잎 향','담백한 고소함',27,7,68,16],
 ['포근한 쑥 향','구수한 여운',16,8,96,36],
 ['산뜻한 차조기 향','개운한 허브 향',11,32,17,25],
 ['은은한 꽃 향','가벼운 꽃 향',34,10,14,18],
 ['싱그러운 사과 향','맑은 산미',69,68,5,3],
 ['은은한 배 향','깨끗한 단맛',84,19,8,2],
 ['달콤한 딸기 향','새콤한 끝맛',82,61,4,2],
 ['짙은 포도 향','과일의 단맛',80,47,5,7],
 ['상큼한 매실 향','또렷한 산미',22,98,8,15],
 ['잘 익은 감 향','포근한 단맛',94,8,23,13],
 ['여린 흰 꽃 향','은은한 단맛',43,9,24,13],
 ['풋풋한 녹차 향','맑은 쌉싸름함',19,8,43,54],
 ['볶은 곡물 향','구수한 여운',27,11,74,24],
 ['그윽한 구운 향','부드러운 고소함',32,13,85,24],
 ['깊은 홍차 향','기분 좋은 떫은맛',23,23,41,65],
 ['묵직한 흙내음','깊은 여운',11,7,75,61]
];
const meterNames=['단맛','산미','구수함','쌉싸름함'];
const shortIngredient=i=>ingredients[i][0].replace(/^(추부 |바리실 |신정)/,'').replace('추부포도','포도').replace('청차(우롱차)','우롱차');
// Demo adapter. Replace this function with a call to the recommendation service.
function recommendBlends({text}){
 const q=text.normalize('NFC').replace(/\s+/g,'');
 const wants=[],avoid=new Set(),tags=[],preferences=[],boost=ingredients.map(()=>0);
 function denied(match){
  const after=q.slice(match.index+match[0].length);
  return /^(?:(?:와|과|랑|하고|,)(?:사과|배|쑥|구절초|매실|포도|딸기|감|녹차|홍차|당귀잎?|깻잎|오가피잎?|뽕잎|두충잎?))*(?:은|는|이|가|을|를|도|만)?(?:빼|뺀|제외|말고|싫|없이|없는|넣지|안넣|피하|피해|알레르기)/.test(after)
 }
 const names=[/깻잎|들깻잎/,/두충잎?/,/오가피잎?/,/당귀잎?/,/뽕잎/,/쑥/,/차조기/,/구절초/,/사과/,/배(?!합|분|율|고|가아|탈|부|려)/,/딸기/,/포도/,/매실/,/(?<![부식질색향촉계영효안])감(?!기|사|미|소|귤|각|정|칠|성)/,/백차/,/녹차/,/황차/,/우롱(?:차)?|청차/,/홍차/,/흑차/];
 names.forEach((pattern,id)=>{
  const hit=q.match(pattern);
  if(!hit)return;
  if(denied(hit))avoid.add(id);
  else wants.push(id)
 });
 wants.sort((a,b)=>q.search(names[a])-q.search(names[b]));
 function group(re,ids,tag,weight){
  const hit=q.match(re);
  if(!hit)return;
  if(denied(hit))ids.forEach(id=>avoid.add(id));
  else {tags.push(tag);preferences.push(ids);ids.forEach(id=>boost[id]+=weight)}
 }
 group(/과일|과실/,fruits,'과일 향',2.8);
 group(/꽃향|꽃차|플로럴|꽃/, [7,14],'꽃 향',6);
 group(/약초|허브/,herbs,'허브 향',4);
 group(/찻잎|기본차/,classics,'찻잎',5);
 if(/디카페|무카페|노카페|잠들|자기전|잠자기|저녁|밤에|카페인(?:이|은|을)?(?:없|빼|제외|싫|안|부담|못|피|적|낮|줄)/.test(q)){
  classics.forEach(id=>avoid.add(id));
 }
 function flavor(pattern,yes,no,score){
  const hit=q.match(pattern);
  if(!hit)return;
  const suffix=q.slice(hit.index+hit[0].length);
  const low=denied(hit)||/^(?:은|는|이|가)?(?:안|좋아하지않|별로)/.test(suffix)||/^(?:은|는|이|가|을|를|게|지|한|맛|한맛|운맛|맛이|함|고)?(?:않|적|낮|약|덜|줄|없|싫|강하지않)/.test(suffix)||/(?:안|덜)$/.test(q.slice(0,hit.index));
  tags.push(low?no:yes);
  blendPalette.forEach(([, ,s,a,r,b],id)=>boost[id]+=(low?-1:1)*score(s,a,r,b)/20)
 }
 flavor(/달콤한?맛?|달달한?맛?|단맛|달지|달게|달았|달큰|달다|달고|단차|달진|달면|달짝|달아요/,'달콤하게','단맛은 가볍게',s=>s);
 flavor(/산미|새콤|상큼|상쾌|상콤|신맛|시지|시큼|새로운기분|산뜻|시원|청량|개운|기분전환|아이스/,'산뜻하게','산미는 가볍게',(_,a)=>a);
 flavor(/구수|고소|볶은|따뜻|포근|따듯|온기/,'구수하게','구수함은 가볍게',(_,a,r)=>r);
 flavor(/쌉싸름한?맛?|쌉쌀한?맛?|쓴맛|쓰지|쓰다|떫은맛|진한|묵직|씁쓸|진하/,'깊고 쌉싸름하게','쓴맛은 가볍게',(_,a,r,b)=>b);
 flavor(/부드|은은|편안|담백|가벼|가볍|순한|릴랙스|휴식|차분|잔잔|편하게/,'부드럽게','또렷하게',(s,a,r,b)=>70-b-a*.65);
 const excluded=[...avoid].filter(i=>!classics.includes(i)||!classics.every(k=>avoid.has(k))).map(shortIngredient);
 if(classics.every(k=>avoid.has(k)))excluded.push('기본 찻잎');
 if(!wants.length&&!tags.length&&!avoid.size)return {message:'아직 알아보지 못한 취향이에요. ‘딸기와 녹차’처럼 재료를 적거나 아래 예시를 골라보세요.',picks:[]};
 if(wants.some(i=>avoid.has(i))||wants.length>3)return {message:'같이 넣을 재료를 세 가지까지 적고, 뺄 재료와 겹치지 않게 알려주세요.',picks:[]};
 // Choose complementary combinations, keeping named ingredients in every option.
 const available=ingredients.map((_,i)=>i).filter(i=>!avoid.has(i)&&!wants.includes(i));
 const score=i=>boost[i]+([7,4,9,8,14,0].includes(i)?.35:0);
 available.sort((a,b)=>score(b)-score(a));
 const picks=[],seen=new Set();
 const variants=wants.length===3?[[0,1,2],[1,2,0],[2,0,1],[0,2,1],[2,1,0],[1,0,2]]:[[0,1,2],[1,3,0],[2,0,4],[3,2,1],[4,1,3],[5,2,0],[6,3,1],[7,1,0],[8,0,3],[9,1,2],[10,3,0]];
 for(const order of variants){
  if(picks.length===6)break;
  const ids=wants.length===3?order.map(i=>wants[i]):[...wants];
  // Prioritize the requested families even when cycling through alternatives.
  const ranked=[...new Set([...order.map(n=>available[n]),...available])].filter(Number.isInteger);
  for(const group of preferences){
   if(ids.some(id=>group.includes(id))||ids.length===3)continue;
   const member=ranked.find(id=>group.includes(id));
   if(member!==undefined)ids.push(member)
  }
  for(const id of ranked){
   if(ids.length===3)break;
   if(!ids.includes(id))ids.push(id)
  }
  if(ids.length!==3)continue;
  const key=(wants.length===3?ids:ids.slice().sort()).join(',');
  if(seen.has(key))continue;
  seen.add(key);
  const accent=ids.find(id=>!picks.some(p=>p.name===blendPalette[id][0]));
  const ratios=[[50,30,20],[45,35,20],[40,35,25]][picks.length%3];
  picks.push({name:accent===undefined?blendPalette[ids[0]][1]:blendPalette[accent][0],parts:ids.map((i,j)=>[i,ratios[j]])})
 }
 if(picks.length>3&&picks.length<6)picks.length=3;
 const recap=[wants.length?wants.map(shortIngredient).join('·')+' 포함':'',...tags,excluded.length?excluded.join('·')+' 제외':''].filter(Boolean);
 return {message:picks.length?'반영한 취향　'+recap.join('  /  '):'남은 재료가 부족해요. 제외할 재료를 줄여보세요.',picks}
}
const requestForm=$('#blend-request'),wish=$('#blend-wish'),reply=$('.wish-reply');
let suggestions=blendPicks,requestNo=0;
function showSuggestions(items,message=''){
 suggestions=items;pickStart=0;
 reply.hidden=!message;
 $('p',reply).textContent=message;
 $('.wish-examples').hidden=Boolean(message&&items.length);
 $('#blend-list').classList.toggle('personal',items!==blendPicks);
 $('[data-act=nextPicks]').hidden=items.length<=3;
 $('.pick-message').hidden=!items.length;
 showPickMessage('추천을 선택하면 해당 비율로 찻잔을 채웁니다.');
 drawPicks()
}
function editWish(){
 requestNo++;
 requestForm.removeAttribute('aria-busy');
 $('.wish-clear').hidden=!wish.value;
 if(suggestions!==blendPicks)showSuggestions(blendPicks)
}
requestForm.addEventListener('reset',()=>{wish.value='';editWish();wish.focus({preventScroll:true})});
$('.wish-clear').onclick=()=>requestForm.reset();
$('.ask-shortcut').onclick=()=>{wish.focus({preventScroll:true});requestForm.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'})};
wish.oninput=editWish;
for(const example of $$('.wish-examples button'))example.onclick=()=>{
 wish.value=example.textContent;editWish();requestForm.requestSubmit()
};
requestForm.onsubmit=async e=>{
 e.preventDefault();
 const text=wish.value.trim();
 if(!text){requestForm.reset();return}
 const current=++requestNo;
 requestForm.setAttribute('aria-busy','true');
 try{
  const result=await recommendBlends({text,ingredients:ingredients.map((item,id)=>({id,name:item[0]})),currentBlend:selection.map(id=>({id,ratio:mix[id]}))});
  if(current!==requestNo)return;
  showSuggestions(result.picks,result.message);
  if(result.picks.length){
   wish.blur();
   if($('#blend-list').getBoundingClientRect().bottom>innerHeight)requestForm.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'})
  }
 }catch{
  if(current===requestNo)showSuggestions([],'추천을 불러오지 못했어요. 다시 시도해 주세요.')
 }finally{
  if(current===requestNo)requestForm.removeAttribute('aria-busy')
 }
};

let pickStart=0,previousMix=null;
function blendArt(ids){
 return '<span class="pick-art">'+ids.map(i=>img(i<plants.length?'add'+i:'pinch'+(i-plants.length))).join('')+'</span>'
}
function drawPicks(){
 $('#blend-list').innerHTML=suggestions.slice(pickStart,pickStart+3).map(({name,parts},j)=>{
  const label=parts.map(([i,n])=>shortIngredient(i)+' '+n+'%').join(' · ');
  const still=blendArt(parts.map(([i])=>i));
  return '<button type="button" class="blend-pick" data-act="loadPick" data-n="'+(j+pickStart)+'" aria-label="'+clean(name)+' 적용, '+label+'" title="'+label+'">'+still+'<span class="pick-copy"><strong>'+clean(name)+'</strong><small>'+(suggestions===blendPicks?parts.map(([i])=>shortIngredient(i)).join(' · '):label)+'</small></span>'+icon('plus')+'</button>'
 }).join('');
 markPick()
}
function markPick(){
 for(const el of $$('.blend-pick')){
  const parts=suggestions[+el.dataset.n].parts;
  const match=selection.length===parts.length&&parts.every(([i,n])=>mix[i]===n);
  if(el.getAttribute('aria-pressed')!==String(match)){
   el.setAttribute('aria-pressed',String(match));
   $('use',el).setAttribute('href',match?'#check':'#plus')
  }
 }
}
function showPickMessage(msg){
 $('#pick-message').textContent=msg;
 $('[data-act=undoPick]').hidden=!previousMix
}
function resetPick(){
 previousMix=null;
 showPickMessage('추천을 선택하면 해당 비율로 찻잔을 채웁니다.')
}
function changeRecipe(ids,values,order){
 selection=[...ids];mix={...values};adjusted=[...order];baseRatio=null;
 leafGroup(ids.some(i=>classics.includes(i))?1:0);
 renderCup()
}
function loadPick(n){
 const {name,parts}=suggestions[n];
 if(selection.length===parts.length&&parts.every(([k,v])=>mix[k]===v))return;
 if(selection.length)previousMix={ids:[...selection],values:{...mix},order:[...adjusted]};
 const ids=parts.map(([i])=>i);
 changeRecipe(ids,Object.fromEntries(parts),ids);
 noteMode(0);
 showPickMessage(name+' 조합을 담았어요. 비율을 조절해 보세요.');
 const panel=$('.blend-work'),r=panel.getBoundingClientRect();
 if(r.bottom>innerHeight-12)panel.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'})
}
function undoPick(){
 if(!previousMix)return;
 const {ids,values,order}=previousMix;
 previousMix=null;changeRecipe(ids,values,order);resetPick();
 $('#ratio-label').focus({preventScroll:true})
}
function noteMode(n){
 pressed('.insight-modes',n);
 $('#sensory-note').hidden=n===1;
 $('#benefit-note').hidden=n===0;
 $('#note-caption').textContent=n?'효능 화면 예시입니다. 건강 효과는 검증되지 않았습니다.':'배합 비율에 따른 시연용 예시입니다.'
}
function previewNote(parts){
 const sorted=[...parts].sort((a,b)=>b.ratio-a.ratio);
 const lead=sorted[0],second=sorted[1],top=blendPalette[lead.id],next=second&&blendPalette[second.id];
 const levels=meterNames.map((_,j)=>Math.round(parts.reduce((sum,p)=>sum+p.ratio*blendPalette[p.id][j+2],0)/100));
 const intro=lead.name+' '+lead.ratio+'%';
 let copy;
 const subject=word=>word+((word.charCodeAt(word.length-1)-44032)%28?'이':'가');
 if(second){
  const third=sorted[2];
  const base=lead.ratio===second.ratio?lead.name+' · '+second.name+' 비율이 각각 '+lead.ratio+'%예요. ':subject(lead.name)+' '+lead.ratio+'%로 가장 많아요. ';
  copy=base+(third&&third.ratio>=10?
    second.name+'의 '+next[1]+' 뒤로 '+third.name+'의 '+subject(blendPalette[third.id][0])+' 남아요.':
    subject(top[0])+' 먼저 퍼지고 '+second.name+'의 '+subject(next[1])+(second.ratio<15?' 살짝':' 부드럽게')+' 이어져요.');
 }else copy=subject(top[0])+' 먼저 느껴지고, '+subject(top[1])+' 입안에 남아요.';
 const moment=levels[1]>=40?['기분 전환','산뜻한 한 모금으로 오후의 분위기를 바꾸고 싶을 때']:
  levels[2]>=42?['편안한 휴식','구수한 향을 천천히 즐기며 잠시 쉬고 싶을 때']:
  levels[3]>=45?['차분한 집중','책을 읽으며 깊은 맛에 집중하고 싶을 때']:
  ['여유로운 차 한 잔','은은한 향을 음미하며 나만의 시간을 보내고 싶을 때'];
 return {title:top[0]+' · '+(second?next[1]:top[1]),copy,levels,moment,primary:intro}
}
function renderNote(note){
 $('.recipe strong').textContent=note.title;
 $('#sensory-note h3').textContent=note.title;
 $('#sensory-note p').textContent=note.copy;
 $$('.taste-meter').forEach((el,i)=>{
  const v=note.levels[i];el.style.setProperty('--strength',v+'%');el.setAttribute('aria-valuenow',v)
 });
 $('#benefit-note h3').textContent=note.moment[0];
 $('#benefit-note p').textContent=note.moment[1]+' 어울리는 조합이에요.';
 $('.benefit-example').textContent='주원료　'+note.primary+'　·　'+note.title.split(' · ')[0]
}
function refreshPreview(){
 markPick();
 $('.recipe').hidden=$('#blend-insight').hidden=!selection.length;
 if(!selection.length){resetPick();noteMode(0);return}
 const parts=selection.map(id=>({id,name:shortIngredient(id),ratio:mix[id]}));
 renderNote(previewNote(parts))
}
$('.taste-meters').innerHTML=meterNames.map(name=>'<div class="taste-meter" role="meter" aria-label="'+name+' 예상 강도" aria-valuemin="0" aria-valuemax="100"><span>'+name+'</span><i></i></div>').join('');
drawPicks();

function divide(ids,total,weights={}){
 if(!ids.length)return {};
 const sum=ids.reduce((a,k)=>a+(weights[k]||1),0);
 const free=total-ids.length;
 const shares=ids.map(k=>({k,v:free*(weights[k]||1)/sum}));
 const result=Object.fromEntries(shares.map(({k,v})=>[k,Math.floor(v)+1]));
 let rest=total-Object.values(result).reduce((a,b)=>a+b,0);
 shares.sort((a,b)=>(b.v%1)-(a.v%1)).slice(0,rest).forEach(({k})=>result[k]++);
 return result
}
function recipeText(ids,percent){
 const values=percent||divide(ids,100);
 return ids.map(k=>ingredients[k][0]+' '+values[k]+'%').join(' · ')
}
function toggleIngredient(i){
 const had=selection.includes(i);
 const ids=had?selection.filter(k=>k!==i):selection.concat(i);
 if(!adjusted.length)mix=divide(ids,100);
 else if(had)mix=divide(ids,100,mix);
 else{
  const part=Math.round(100/ids.length);
  mix={...divide(selection,100-part,mix),[i]:part}
 }
 selection=ids;adjusted=adjusted.filter(k=>ids.includes(k));baseRatio=null;
 renderCup()
}
function ratioRows(){
 const box=$('#ratios'),limit=101-selection.length;
 box.hidden=!selection.length;
 $('.ratio-head small').textContent=selection.length===1?'재료를 더 담으면 비율을 조절할 수 있어요.':'합계가 100%가 되도록 나머지 재료의 비율이 조정됩니다.';
 $('#ratio-fields').innerHTML=selection.map(i=>{
  const label=ingredients[i][0],attr=' data-ratio="'+i+'" min="1" max="'+limit+'" step="1" value="'+mix[i]+'"'+(selection.length===1?' disabled':'');
  return '<div class="ratio-line" style="--tone:'+ingredients[i][4]+'"><label for="slide'+i+'">'+label+'</label><input id="slide'+i+'" type="range"'+attr+'><span><input aria-label="'+label+' 비율" type="number" inputmode="numeric"'+attr+'>%</span><button data-act="add" data-n="'+i+'" aria-label="'+label+' 빼기">'+icon('x')+'</button></div>'
 }).join('');
 paintMix()
}
function paintMix(active){
 const color=[0,1,2].map(k=>Math.round(selection.reduce((sum,i)=>sum+mix[i]*parseInt(ingredients[i][4].slice(1+2*k,3+2*k),16),0)/100));
 $('.water').style.background=selection.length?'rgb('+color.join(',')+')':'transparent';
 $('.cup').setAttribute('aria-label','찻잔, '+(recipeText(selection,mix)||'비어 있음'));
 selection.forEach(i=>{
  const piece=$('.piece[data-i="'+i+'"]');
  if(piece)piece.style.setProperty('--scale',Math.min(1,Math.sqrt(4/selection.length))*Math.min(1.28,Math.sqrt(mix[i]*selection.length/100)*.68+.32));
 });
 $$('[data-ratio]').forEach(el=>{
  if(el!==active)el.value=mix[el.dataset.ratio];
  if(el.type==='range'){el.setAttribute('aria-valuetext',el.value+'%');el.style.setProperty('--fill',(+el.max===1?100:(el.value-1)*100/(el.max-1))+'%')}
 });
 $('#ratio-bar').innerHTML=selection.map(i=>'<i style="width:'+mix[i]+'%;background:'+ingredients[i][4]+'"></i>').join('');
 refreshPreview();
 $('#ratio-total').textContent=Object.values(mix).reduce((a,b)=>a+b,0)+'%'
}
function editMix(input,commit){
 const k=+input.dataset.ratio;
 if(!input.validity.valid||!input.value){
  if(!commit)return;
  input.value=input.value?Math.min(+input.max,Math.max(1,Math.round(+input.value))):mix[k]
 }
 if(!baseRatio||baseRatio.k!==k)baseRatio={k,values:{...mix}};
 const value=+input.value;
 const fixed=adjusted.filter(j=>j!==k&&selection.includes(j)).slice(0,Math.max(0,selection.length-2));
 const rest=selection.filter(j=>j!==k&&!fixed.includes(j));
 const result={[k]:value};
 let left=100-value;
 fixed.forEach((j,n)=>{result[j]=Math.min(baseRatio.values[j],left-rest.length-fixed.length+n+1);left-=result[j]});
 const pool=rest.reduce((s,j)=>s+baseRatio.values[j],0);
 Object.assign(result,pool===left?Object.fromEntries(rest.map(j=>[j,baseRatio.values[j]])):divide(rest,left,baseRatio.values));
 mix=result;paintMix(input);
 if(commit){adjusted=[k,...adjusted.filter(i=>i!==k)];baseRatio=null}
}
const ratioFields=$('#ratio-fields');
ratioFields.addEventListener('input',e=>editMix(e.target,false));
ratioFields.addEventListener('change',e=>editMix(e.target,true));
ratioFields.addEventListener('focusout',e=>{if(e.target.type==='number')e.target.value=mix[e.target.dataset.ratio]});
function equalize(){mix=divide(selection,100);adjusted=[];baseRatio=null;paintMix()}


function renderCup(){
 const count=selection.length;
 $$('.choice').forEach((btn,i)=>{
  const yes=selection.includes(+btn.dataset.n);
  btn.setAttribute('aria-pressed',String(yes));

 });
 const cup=$('.cup'),rect=cup.getBoundingClientRect();
 [herbs,classics].forEach((group,n)=>{const selected=group.filter(i=>selection.includes(i)).length;
  $$('#leaf-filter button')[n].textContent=leafLabels[n]+(selected?' ('+selected+')':'');
 });
 cup.style.setProperty('--scale',Math.min(1,Math.sqrt(4/Math.max(count,1))));
 $$('.piece').forEach(el=>{if(!selection.includes(+el.dataset.i))el.remove()});
 selection.forEach((id,j)=>{
  const angle=j*2.4-.65, radius=count===1?0:count===2?11:count===3?14:18*Math.sqrt((j+.4)/count);
  const x=49+radius*Math.cos(angle),y=48+radius*Math.sin(angle);
  let piece=$('.piece[data-i="'+id+'"]');
  if(!piece){
   let from=$('.choice[data-n="'+id+'"] img').getBoundingClientRect();
   if(!from.width)from=$('#leaf-filter').getBoundingClientRect();
   piece=document.createElement('div');piece.className='piece';piece.dataset.i=id;
   piece.style.setProperty('--dx',(from.left+from.width/2-rect.left-rect.width*x/100)+'px');
   piece.style.setProperty('--dy',(from.top+from.height/2-rect.top-rect.height*y/100)+'px');
   piece.style.setProperty('--r',(id*39-50)+'deg');
   piece.style.setProperty('--wait',(-1.12*id)+'s');
   piece.innerHTML=img(id>=plants.length?'pinch'+(id-plants.length):'add'+id);piece.classList.toggle('pinch',id>=plants.length||id<2);
   $('.floating').append(piece)
  }
  piece.style.left=(x-11.5)+'%';
  piece.style.top=(y-11.5)+'%'
 });
 ratioRows();
 $$('.blend-actions button').forEach(b=>b.disabled=!count)
}
function setBlend(items,values){
 resetPick();
 mix=values?{...values}:divide(items,100);adjusted=values?[...items]:[];baseRatio=null;
 selection=[...items];
 leafGroup(selection.some(k=>herbs.includes(k))?0:selection.some(k=>classics.includes(k))?1:0);
 go('custom')
}
function ticket(i){return shelf.tickets.find(t=>t.id===i)}
function attendance(i){return meets[i].count+(ticket(i)?.amount||0)}
function seats(i){return meets[i].cap-attendance(i)}
function events(n){
 activeFilter=n;
 pressed('#status-filter',n);
 $('.event-list').innerHTML=meets.map((m,i)=>{
  if(n&&n!==m.status)return '';
  const mine=ticket(i),open=m.status===1&&seats(i)>0;
  return `<button type="button" class="event" data-act="meet" data-n="${i}">
   <span class="photo">${img('gather'+i)}</span>
   <span class="event-row"><span class="status ${m.status===2?'shut':''}">${mine?'신청 완료':statusNames[m.status]}</span>
    <span>${mine?mine.amount+'명 신청':open?'잔여 '+seats(i)+'석':'신청 마감'}</span></span>
   <strong class="meet-name">${m.name}</strong>
   <span class="meet-line">${icon('date')}${m.day} &nbsp; ${m.hour}</span>
   <span class="meet-line">${icon('pin')}${m.area} &nbsp;·&nbsp; 정원 ${m.cap}명</span>
   <span class="btn outline">${mine?'신청 내역 보기':open?'다회 신청하기':'다회 살펴보기'}${icon('diagonal')}</span></button>`
 }).join('');
}
const btn=(act,label,n=0,cls='btn')=>'<button type="button" data-act="'+act+'" data-n="'+n+'" class="'+cls+'">'+label+'</button>';
function modal(tag,title,contents,cover='',cls=''){
 popup.className=cls;
 $('.modal-inner').innerHTML='<button class="iconbtn close" aria-label="닫기" data-act="close">'+icon('x')+'</button>'+
 (cover?img(cover,title,'modal-cover'):'')+'<div class="modal-body"><div class="overline">'+tag+'</div><h2 id="dialog-title" tabindex="-1">'+title+'</h2>'+contents+'</div>';
 if(!popup.open)popup.showModal();
 popup.scrollTop=0;
 $('.close').focus({preventScroll:true});
 playback()
}
const cite=(url,name)=>'<a class="citation" href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+'</a>';
function credits(){
 modal('Credits','영상과 사진 출처','<p>금산군의 대둔산 낙조대 사진에 빛과 안개를 더하고, 충남문화관광재단의 신안사 드론 영상 일부를 이어 붙였습니다. 두 자료와 금산군의 적벽강·서대산 사진은 공공누리 제1유형으로 제공됩니다.</p>'+
 sources.slice(0,1).map(([url,title])=>cite(url,title)).join('')+scenes.map(s=>cite(s[5],s[4])).join('')+
 '<p>금산의 원료</p>'+sources.slice(1).map(([url,title])=>cite(url,title)).join('')+
 '<h3 class="source-heading">찻잎과 꽃차 사진</h3><p>상세페이지에 표시된 찻잎과 꽃은 질감 예시입니다. 뚜껑이 열린 틴케이스는 기존 패키지와 실제 말린 차와 식물의 사진을 사용한 3D 시안입니다. 사진의 원료와 배합은 기획한 제품과 다를 수 있습니다. 위키미디어 공용의 사진을 잘라 크기를 조절하고 틴 안에 배치했습니다. 각 사진과 편집본에 아래 라이선스가 적용됩니다.</p>'+
 Object.entries(leafPhotos).map(([i,p])=>'<div class="photo-credit"><strong>'+teas[i][1]+' · '+p.subject+' 촬영본</strong>'+cite(p.href,p.name)+'<span>'+p.creator+' · </span>'+cite(p.licenseURL,p.license)+'</div>').join('')+
 '<p class="notice">GEUM은 해커톤을 위한 브랜드 시안입니다. 패키지, 메인 원료, 커스텀 재료, 티백, 다구와 다회 이미지는 AI로 제작했습니다. 다구의 소재, 용량과 세트 구성은 기획 시안입니다. 원료별 맛과 향은 기획 단계의 예상입니다. 지역 통계는 일부 작물의 생산 현황을 보여줍니다. 제품화 전 산지별 수급과 원료의 식품용 규격, 사용 부위, 배합을 확인해야 합니다.</p>')
}

function place(i){
 const [name,title,cover,txt,source,url]=scenes[i];
 modal('Geumsan, Korea',title,'<p>'+txt+'</p>'+cite(url,source)+
 '<div class="modal-actions"><button class="iconbtn" aria-label="이전 장소" data-act="place" data-n="'+((i+2)%3)+'">'+icon('prev')+'</button><span>'+(i+1)+' / 3</span><button class="iconbtn" aria-label="다음 장소" data-act="place" data-n="'+((i+1)%3)+'">'+icon('next')+'</button></div>',cover,'landscape-view')
}
function meetingFacts(m){
 return `<div class="meet-facts">
  <div class="meet-line">${icon('date')}<span>2026년 ${m.day} &nbsp; ${m.hour}</span></div>
  <div class="meet-line">${icon('pin')}${m.area} &nbsp;·&nbsp; 정원 ${m.cap}명</div>
 </div>`
}
function meetingProgram(m){
 return `<div class="meet-program">
  <h3>다회 순서 <span>${m.duration}</span></h3>
  <ol>${m.program.map(([time,activity])=>`<li><time>${time}</time><span>${activity}</span></li>`).join('')}</ol>
  <p>${m.tip}</p>
 </div>`
}
function teaChoices(m,mine,editable){
 return `<fieldset class="meet-teas${m.tea.length===4?' four-teas':''}">
  <legend>${editable?'기대되는 차 <span>선택 · 여러 개 가능</span>':'함께 마시는 차'}</legend>
  <div>${m.tea.map(k=>{
   const blend=tastingSamples[k];
   const sample=blend
    ? '<span class="sample-pair">'+blend.ids.map(id=>img('add'+id)).join('')+'</span><span>'+blend.name+'</span>'+
      (m.tea.every(key=>tastingSamples[key])?'<small class="sample-note">'+blend.note+'</small>':'<span class="sample-new">NEW</span>')
    : img(items[k].pictures[0])+'<span>'+sampleName(k)+'</span>';
   return editable?`<label><input type="checkbox" name="tea" value="${k}" ${mine?.tea?.includes(k)?'checked':''}>${sample}${icon('check')}</label>`:`<div>${sample}</div>`
  }).join('')}</div>
 </fieldset>`
}
function signupForm(i,mine){
 const m=meets[i],limit=m.cap-m.count,amount=mine?.amount||1;
 return `<form id="signup" data-n="${i}" data-edit="${!!mine}">
  ${teaChoices(m,mine,true)}
  <div class="guest-fields">
   <label>별명<input required maxlength="15" pattern=".*\\S.*" name="nickname" autocomplete="off" value="${clean(mine?.name||'')}" placeholder="다회에서 사용할 별명"></label>
   <div><label for="guest-amount">참여 인원</label>
    <div class="guest-count">
     <button type="button" data-act="guest" data-n="-1" aria-label="인원 줄이기" ${amount<=1?'disabled':''}>−</button>
     <output id="guest-amount" aria-live="polite">${amount}명</output>
     <input type="hidden" name="amount" value="${amount}" data-limit="${limit}">
     <button type="button" data-act="guest" data-n="1" aria-label="인원 늘리기" ${amount>=limit?'disabled':''}>+</button>
    </div>
   </div>
  </div>
  <button class="btn" type="submit">${mine?'변경 사항 저장':'다회 신청하기'}</button>
  ${mine?btn('meet','수정 취소',i,'textlink'):''}
  <small class="meet-privacy">시연용 신청으로 실제 예약 없이 ${persistent?'이 브라우저에만':'현재 탭에만'} 저장됩니다.</small>
 </form>`
}
function changeGuests(step){
 const input=$('#signup [name=amount]'),max=+input.dataset.limit;
 const amount=Math.max(1,Math.min(max,+input.value+step));
 input.value=amount;
 $('#guest-amount').value=amount+'명';
 $('.guest-count button:first-child').disabled=amount===1;
 $('.guest-count button:last-child').disabled=amount===max
}
function bookingInfo(i,mine){
 const selected=(mine.tea||[]).filter(k=>sampleName(k));
 const previous=selected.some(k=>!meets[i].tea.includes(k));
 return `<div class="meet-receipt">
  <dl><dt>신청자</dt><dd>${clean(mine.name)} 님 · ${mine.amount}명</dd>
  ${selected.length?'<dt>기대되는 차</dt><dd>'+selected.map(sampleName).join(' · ')+'</dd>':''}</dl>
  ${previous?'<small>시음할 차가 바뀌었습니다. 신청 정보 수정에서 새 차를 다시 고를 수 있어요.</small>':''}
  <small>시연용 신청 내역을 ${persistent?'이 브라우저에':'현재 탭에 임시로'} 저장했습니다. 실제 예약은 이루어지지 않습니다.</small>
  ${btn('editMeet','신청 정보 수정',i)}${btn('cancel','신청 취소하기',i,'textlink')}
 </div>`
}
function meet(i,mode='view'){
 const m=meets[i],mine=ticket(i),editing=mode==='edit'&&mine;
 const canBook=m.status===1&&m.cap>m.count;
 const status=mode==='saved'?'다회 신청 완료':mode==='updated'?'신청 정보 변경 완료':editing?'신청 정보 수정':mine?'내 신청 내역':canBook?'모집 중 · 잔여 '+seats(i)+'석':'진행 중 · 신청 마감';
 const body=mine&&!editing?bookingInfo(i,mine):canBook?signupForm(i,mine):
  `<div class="meet-closed">${teaChoices(m,null,false)}<p>이미 시작한 연속 모임으로 신청이 마감됐습니다.</p>${btn('available','모집 중인 다회 보기')}</div>`;
 const details=`<div class="meet-intro"><p>${m.text}</p>${meetingFacts(m)}</div>
  ${meetingProgram(m)}${body}`;
 modal('Tea Ceremony <span role="status">'+status+'</span>',m.name,details,'gather'+i,'meeting-view');
 $('#dialog-title').focus({preventScroll:true})
}
function myMeetings(){
 const bookings=shelf.tickets.map(t=>{
  const m=meets[t.id];
  return `<button type="button" class="my-meet" data-act="meet" data-n="${t.id}">
   ${img('gather'+t.id)}<span><strong>${m.name}</strong><small>${m.day} · ${t.amount}명</small></span>${icon('next')}
  </button>`
 }).join('');
 modal('Tea Ceremony','내 신청 내역',(bookings||'<p>아직 신청한 다회가 없습니다.</p>')+btn('available','모집 중인 다회 보기')+
  '<small class="meet-privacy">시연용 신청 내역은 '+(persistent?'이 브라우저':'현재 탭')+'에서만 볼 수 있습니다.</small>','','meet-history')
}
function shelfView(){
 const blends=shelf.blends.map((b,i)=>'<div class="shelf-item">'+btn('restore','<strong>'+clean(b.name)+'</strong><small>'+recipeText(b.items,b.ratios)+'</small>',i,'')+btn('restore','불러오기',i,'textlink')+btn('erase','삭제',i,'textlink')+'</div>').join('');
 const tickets=shelf.tickets.map(t=>'<div class="shelf-item"><div><strong>'+meets[t.id].name+'</strong><small>'+meets[t.id].day+' · '+t.amount+'명</small></div>'+btn('meet','내역 보기',t.id,'textlink')+'</div>').join('');
 modal('My Tea House','나의 보관함',favMarkup()+'<h3 class="shelf-head">저장한 차</h3>'+(blends||'<p>저장한 차가 없습니다.</p>'+btn('custom','나만의 차 만들기',0,'textlink'))+
 '<h3 class="shelf-head">다회 신청 내역</h3>'+(tickets||'<p>신청한 다회가 없습니다.</p>'+btn('available','모집 중인 다회 보기',0,'textlink'))+
 '<p class="notice">'+(persistent?'저장한 차와 다회 신청 내역은 이 브라우저에서만 볼 수 있습니다.':'브라우저 저장소를 사용할 수 없어 현재 화면에만 임시로 저장됩니다.')+'</p>')
}
let toastId;
function toast(message){
 const el=$('.toast');el.textContent=message;el.classList.add('on');clearTimeout(toastId);
 toastId=setTimeout(()=>el.classList.remove('on'),2900)
}
function save(){
 modal('My Blend','내 차 저장하기','<p>'+recipeText(selection,mix)+'</p><form id="save-blend"><label>차 이름<input name="title" required maxlength="24" pattern=".*\\S.*" autocomplete="off" value="'+selection.map(i=>ingredients[i][0]).join(' ').slice(0,24)+'"></label><p class="notice">저장한 차는 오른쪽 위 보관함에서 다시 불러올 수 있습니다.</p><button type="submit" class="btn">보관함에 저장</button></form>');
 $('input',popup).select()
}
popup.addEventListener('submit',e=>{
 e.preventDefault();
 const form=e.target, data=new FormData(form);
 if(form.id==='save-blend'){
  const name=data.get('title').trim();
  if(!name||!selection.length)return;
  shelf.blends.unshift({name,items:[...selection],ratios:{...mix}});
  persist();popup.close();
  toast(persistent?'나의 보관함에 저장했습니다.':'현재 탭에 임시로 저장했습니다.')
 }else if(form.id==='signup'){
  const id=+form.dataset.n,amount=+data.get('amount'),name=data.get('nickname').trim();
  const m=meets[id];
  const editing=form.dataset.edit==='true',mine=ticket(id);
  if(!m||!name||!!mine!==editing||!Number.isInteger(amount)||amount<1||amount>m.cap-m.count||m.status!==1)return;
  const tea=m.tea.filter(k=>data.getAll('tea').includes(String(k)));
  if(mine)Object.assign(mine,{name,amount,tea});
  else shelf.tickets.push({id,amount,name,tea});
  persist();events(activeFilter);
  meet(id,editing?'updated':'saved')
 }
});
function backTop(){
 $('#top .brand').focus({preventScroll:true});
 window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'})
}
const actions={
 backTop,
 ...shopActions,
 close:()=>popup.close(),shelf:shelfView,credits,search,
 dismiss:()=>{$('#announcement').hidden=true},
 feature:()=>goTo('#collection'),play,place,
 ingredient:ingredientDetail,featured:showFeatured,leafGroup,
 usePlant:i=>setBlend([...new Set([...selection,i])]),
 teaType,wareType,wareInfo,browseTea:()=>go('tea'),
 teaInfo:productDetail,
 useTea:i=>setBlend(teas[i][2]),
 lab:()=>{activeFilter=1;if(page==='ceremony'){meet(1);return}window.addEventListener('hashchange',()=>{if(page==='ceremony')meet(1)},{once:true});go('ceremony')},
 custom:()=>go('custom'),
 add:toggleIngredient,equalize,loadPick,undoPick,noteMode,addBlend,
 jumpNote:()=>{goTo('.blend-work');$('#ratio-label').focus({preventScroll:true})},
 nextPicks:()=>{pickStart=(pickStart+3)%suggestions.length;drawPicks()},
 clear:()=>{selection=[];mix={};adjusted=[];baseRatio=null;renderCup()},save,
 restore:n=>setBlend(shelf.blends[n].items,shelf.blends[n].ratios),
 erase:n=>modal('My Blend','저장한 차를 삭제할까요?','<p>'+clean(shelf.blends[n].name)+'</p>'+btn('deleteBlend','삭제하기',n)+btn('shelf','돌아가기',0,'btn outline')),
 deleteBlend:n=>{shelf.blends.splice(n,1);persist();shelfView()},
 events,meet,myMeetings,guest:changeGuests,editMeet:i=>meet(i,"edit"),
 available:()=>{activeFilter=1;go('ceremony')},
 cancel:i=>modal('Tea Ceremony','신청을 취소할까요?','<p>'+meets[i].name+'</p>'+btn('remove','신청 취소하기',i)+btn('meet','돌아가기',i,'btn outline')),
 remove:i=>{shelf.tickets=shelf.tickets.filter(t=>t.id!==i);persist();events(activeFilter);myMeetings()}
};
document.addEventListener('click',e=>{
 const target=e.target.closest('[data-act]');
 if(target){
  const {act,n}=target.dataset;
  actions[act](n===undefined?undefined:+n)
 }
 const link=e.target.closest('a[href^="#"]');
 if(link){e.preventDefault();go(link.hash.slice(1))}
 if(e.target===popup)popup.close()
});
popup.addEventListener('close',playback);
document.addEventListener('visibilitychange',playback);
window.addEventListener('scroll',header,{passive:true});
window.addEventListener('hashchange',route);
history.scrollRestoration='manual';
route();

