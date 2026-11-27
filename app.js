const $=s=>document.querySelector(s);
const placeholder=(label,land=false)=>`<div class="placeholder ${land?'landscape':''}"><span>${label}</span><small>이미지 준비 중</small></div>`;
const table=(heads,rows)=>`<div class="table-wrap"><table><thead><tr>${heads.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const partners=[
{name:'녹턴',image:'소개2',species:'에테르젤',en:'NOCTURNE',line:'관심 없는 척해도 밤이면 곁을 찾아오는 녹턴',body:'청록색 몸체와 갑옷 같은 갑각, 왕관형 머리. 등 뒤에는 거대한 추가 팔이 뻗어 있습니다.',relation:'독립적이고 제멋대로입니다. 명령을 따르지 않을 때도 있지만, 관심과 접촉을 바라는 마음은 무심한 태도 뒤에 숨깁니다.',voice:'말 대신 몸짓, 접촉의 압력, 갑각과 점액으로 의사를 표현합니다.',combat:'물과 수압을 조작하고 추가 팔로 싸웁니다. 몸체로 감싸 보호하거나 제압합니다.',daily:'밤에는 몰래 찾아와 몸체로 덮고 감싸며 존재를 확인합니다. 친밀함과 거리의 기준은 인간과 다릅니다.'},
{name:'라운',image:'소개1',species:'드라벨코스',en:'RAUN',line:'주인 앞에서는 다정하게 구는 라운',body:'2.8m의 몸. 인간 상체와 흰 털의 호랑이형 하체, 검은 얼굴과 뿔, 여섯 다리와 두 꼬리를 지녔습니다.',relation:'주인에게는 침착하고 다정하며 걱정이 많습니다. 타인에게는 포악하고 지배적이며, 그 잔혹함을 숨기는 이유도 주인의 반응 때문입니다.',voice:'다른 개체와 달리 주인과 의사소통이 가능합니다. 타인에게는 의사소통을 거부하거나 위협할 수 있습니다.',combat:'돌진과 발 구르기로 진형을 무너뜨리고, 압도적인 체중으로 상대를 제압합니다. 강자와의 싸움을 즐깁니다.',daily:'다정함과 잔혹함은 함께 존재합니다. 당신 앞에서 보이는 모습이 그가 가진 모든 것은 아닙니다.'},
{name:'스카르',image:'소개3-v2',species:'크살리드',en:'SCAR',line:'주인을 제 것이라 여기는 스카르',body:'눈 없는 사족보행 포식자. 검은 몸체의 보라 무늬, 많은 이빨과 긴 혀, 지네 꼬리와 커다란 나비 날개가 특징입니다.',relation:'주인을 자신의 것으로 여깁니다. 인간의 관습과 선악을 이해하지 못하며, 애착이 안전을 보장하지는 않습니다.',voice:'턱 소리, 목 울림, 날개의 진동으로 표현합니다. 후각·청각·진동으로 주변을 파악합니다.',combat:'감각으로 추적하고, 도약해 덮친 뒤 강한 턱으로 물어뜯습니다.',daily:'피 냄새, 도주 움직임, 먹이 경쟁, 통증과 흥분은 주인을 향한 공격으로 이어질 수 있습니다. 칭찬이나 꾸중도 도덕적 의미로 이해하지 못합니다.'}];
partners.sort((a,b)=>['라운','녹턴','스카르'].indexOf(a.name)-['라운','녹턴','스카르'].indexOf(b.name));
let chosen=null;
try{const saved=localStorage.getItem('brandel-partner');if(partners.some(p=>p.name===saved))chosen=saved;}catch{}
function updateChosen(){ $('#chosen-label').textContent=chosen?`선택한 파트너: ${chosen}`:'아직 파트너를 선택하지 않았습니다';$('#departure .button').textContent=chosen?'파트너 다시 살펴보기 ↗':'파트너 선택하기 ↗';}
function showPartner(i){const p=partners[i];$('#partner-tabs').innerHTML=partners.map((p,n)=>`<button class="partner-tab" aria-pressed="${i===n}" data-partner="${n}"><span>0${n+1} / ${p.en}</span><strong>${p.name}</strong><small>${p.species}</small></button>`).join('');$('#partner-detail').innerHTML=`<div class="partner-visual"><img src="assets/partners/${encodeURIComponent(p.image)}.webp" alt="${p.name}" width="1216" height="780"></div><div class="partner-copy"><p class="eyebrow">${p.species} / COMPANION</p><h3>${p.name}</h3><p>${p.line}</p><details><summary>외형 기록 ＋</summary><p class="muted small">${p.body}</p></details><dl><dt>당신을 대하는 방식</dt><dd>${p.relation}</dd><dt>의사소통</dt><dd>${p.voice}</dd><dt>미궁에서</dt><dd>${p.combat}</dd><dt>함께 지낼 때</dt><dd>${p.daily}</dd></dl><button class="button primary" id="choose-partner">${chosen===p.name?'동행으로 선택됨 ✓':'이 파트너와 동행하기 ↗'}</button></div>`;$('#choose-partner').onclick=()=>{chosen=p.name;try{localStorage.setItem('brandel-partner',chosen);}catch{}updateChosen();$('#choose-partner').textContent='동행으로 선택됨 ✓';};document.querySelectorAll('[data-partner]').forEach(b=>b.onclick=()=>showPartner(Number(b.dataset.partner)));}
const facilities=[['모험가 길드','의뢰 · 등록 · 파티 모집 · 보상 · 승급 심사'],['종합 공방','대장간 · 무기와 방어구 구매'],['중앙 시장','잡화점 · 물약점 · 전리품 매입'],['감정소','유물과 마법 장비 감정 · 판매 · 구입'],['모험가 여관','숙박 · 식사 · 주점 · 마수 동반 객실'],['치료원','치료 · 해독 · 저주 해제'],['시가지와 외곽','주거지 · 행정청 · 교역소 · 도시 성문']];
$('#facilities').innerHTML=facilities.map((f,i)=>`<article class="facility"><span>0${i+1} / BRANDEL</span><h3>${f[0]}</h3><p>${f[1]}</p></article>`).join('');
const regions=[
['석조회랑','STONE CORRIDOR','처음 미궁에 들어서면 지나게 되는 회랑','돌벽과 횃불, 상자와 잡동사니, 아래로 이어지는 계단. 모험가들의 활동이 가장 활발한 지역입니다.','함정 · 좁은 통로','E급 채집·운반 등 간단한 임무'],
['청명숲','LUCENT FOREST','햇빛이 드는 하늘 아래 펼쳐진 거대한 숲','햇빛 아래 거목과 덩굴이 우거지고, 버섯과 작은 하천, 습지가 이어집니다. 풍성한 숲 곳곳에 다양한 몬스터가 서식합니다.','의태 · 포획 · 숲속 매복','D급 초급 의뢰 · C급 숙련 의뢰'],
['고래의 호수','WHALE LAKE','상층의 물이 모이고 고래 소리가 들려오는 호수','상층의 물이 폭포와 강을 따라 모이는 거대한 동굴 협곡과 호수. 물가와 어둠 속에는 저마다의 방식으로 살아가는 생물들이 있습니다.','수중 지형 · 독 · 어둠','C급 숙련 의뢰'],
['백색 산맥','WHITE MOUNTAINS','눈보라 속에서 드물게 푸른 눈을 볼 수 있는 설산','빙하와 거대 산맥, 무너지는 탑이 있는 설산. 변덕스러운 기후 속에서 드물게 내리는 푸른 눈은 절경을 이룹니다.','추위 · 눈보라 · 고립','B급 베테랑 의뢰 · A급 정예 의뢰'],
['불꽃 습지','FLAME MARSH','독성 물과 보랏빛 불꽃이 떠도는 습지','바위 산맥 아래 보랏빛 습지와 하늘이 펼쳐집니다. 물에는 독성이 있고, 떠다니는 보라색 불꽃은 가까이 있는 존재를 흉내 냅니다.','독성 물 · 강력한 포식자 · 폭풍','A급 습지 초입 의뢰 · S급 심층 조사']];
// 이름 / 이미지 파일 / 서식 지역 / 한 줄 설명 / 생태 기록
const monsters=[
['돌껍질 도마뱀','M01',0,'돌벽에 붙어 다니는 도마뱀','중형견 크기의 납작한 몸과 짧고 굵은 다리를 가졌습니다. 벽에 붙어 다니며, 여러 번 공격받으면 도망칩니다. 물림에 주의해야 합니다.'],
['벽쥐','M03',0,'벽을 갉아 통로와 둥지를 만드는 쥐','소형견 크기, 갈색 털과 큰 앞니. 벽을 갉아 통로와 둥지를 만듭니다. 갉는 소리가 접근의 단서이며, 음식에 이끌려 옵니다.'],
['미믹','M04',0,'보물상자로 위장해 사냥감을 기다리는 몬스터','탄력 있는 살덩어리가 보물상자의 형태와 표면을 흉내 냅니다. 물리면 절단될 수 있습니다. 찌르면 몸을 흔들며, 도주 속도가 매우 빠릅니다.'],
['긴꼬리 여우','M02',0,'모험가의 보석과 음식을 훔치는 여우','푸른 스카프와 긴 꼬리가 특징입니다. 모험가의 보석과 음식을 몰래 훔치는 데 능숙하며, 도시에 숨어들기도 합니다. 애완용으로 기르는 경우도 있습니다.'],
['덩굴꽃','M08',1,'덩굴로 사냥감을 붙잡는 꽃','굵은 덩굴들이 얽힌 몸체 위에 커다란 분홍 꽃이 피어 있습니다. 사냥감을 덩굴로 휘감아 움직임을 억제합니다. 붙잡은 사냥감에게서 양분을 흡수합니다.'],
['뿔그림뱀','M07',1,'화려한 꼬리로 먹이를 유인하는 뱀','카멜레온을 닮은 머리와 뿔, 두꺼운 몸체를 지녔습니다. 주변에 의태한 채 화려한 꼬리만 드러내 먹이를 유인합니다. 사람도 삼킬 크기이며 긴 혀로 사냥감을 낚아챕니다.'],
['붉은 벌','M05',1,'여왕의 명령에 따라 인간을 생포하는 벌','약 1.9m의 근육질 인간형 생물. 검은 털과 붉은 갑주가 특징입니다. 개체는 모두 수컷입니다. 둥지 주변의 꽃을 기르며, 여왕의 명령에 따라 인간을 생포해 둥지로 운반합니다.'],
['붉은 여왕벌','M06',1,'둥지 속 군체를 거느리는 여왕','여성형 몸체에 붉은 드레스를 두르고 검은 베일과 왕관을 착용합니다. 로열젤리를 먹고 변한 수컷으로, 둥지 속 군체를 거느립니다. 직접 산란이 불가능하기 때문에 다른 생물을 이용합니다.'],
['슬라임','M10',2,'물속 찌꺼기를 청소하는 청소부','반투명한 푸른 점액 덩어리. 물가에 서식하며 찌꺼기를 섭취해 물을 정화합니다. 에테르젤과는 다른 종입니다.'],
['장어꼬리','M11',2,'물과 육지를 오가며 사냥하는 독성 양서류','집채만 한 크기의 검은 양서류. 점점이 박힌 흰 눈, 머리칼 같은 촉수기관과 두꺼운 꼬리를 지녔습니다. 위협받으면 촉수를 부풀리며, 이빨에는 독이 있습니다. 피부로 호흡하고 꼬리는 인기 있는 별미입니다.'],
['청갑가재','M12',2,'영역을 지키며 반짝이는 물건을 모으는 가재','몸길이 약 2.8m. 인간형 상체와 가재의 하체, 커다란 집게를 지녔으며 머리는 갑각 투구로 덮여 있습니다. 자신의 영역을 중요하게 여기고 반짝이는 물건을 수집합니다.'],
['철갑 인어','M09',2,'고래 같은 소리를 내는 희귀한 인어','갑옷과 투구를 두른 듯한 남성형 상체, 물고기 꼬리. 매우 보기 드물고 고래 같은 소리를 냅니다. 마주치면 대개 피하지만 위협받으면 쓰나미와 물폭풍으로 공격합니다. 마음에 드는 상대에게 선물을 주기도 합니다.'],
['미르베인','M14',3,'눈보라를 몰고 다니는 백색 용','백색 비늘과 분홍 갈기, 지느러미 같은 머리 장식을 가진 용. 물고기 모양 눈 결정체와 눈보라를 동반해 공중을 떠돕니다. 지능이 높고 포악하며, 추위와 고립으로 사냥감을 몰아넣습니다.'],
['드라벨코스','M13',3,'인간어를 따라 하고 도구를 다루는 설산의 맹수','인간 상체와 호랑이형 하체, 여섯 다리와 두 꼬리를 지닌 2.8m의 생물. 지능과 힘이 뛰어나고 포악하며 인간어를 따라 하고 도구를 다룹니다. 주로 단독 생활하며 머리 장식은 개체마다 다릅니다.'],
['외눈 사슴','M15',3,'눈 아래 이끼를 먹으며 무리 지어 사는 사슴','녹회색 털의 흰 점무늬, 미간의 마름모 보석과 백색 뿔이 특징입니다. 눈은 없으며 무리 지어 생활합니다. 온순한 편이지만 위협받으면 뒷발로 차거나 들이받습니다.'],
['벨카리스','M16',3,'눈 속에 매복했다가 먹이를 덮치는 설산의 포식자','몸길이 약 1.8m. 흰 털을 가진 늑대인간 형태이며 등에 여덟 개의 거미 다리가 달려 있습니다. 동굴에 서식하며 눈 속에 매복했다가 먹이를 덮칩니다. 거미줄처럼 변하는 타액으로 먹이를 구속합니다. 어째서인지 귀부인들에게 인기가 많습니다. 뒷골목에서 종종 유통됩니다.'],
['에테르젤','M19',4,'물과 간단한 마법을 다루는 갑각 슬라임','성체 약 2m. 남성형 상체와 갑각, 왕관형 머리, 거대한 추가 팔을 지녔습니다. 물가에 무리 지어 살며, 서식지와 먹이에 따라 색이 달라집니다. 습지 개체는 검보라색입니다. 독에 면역이며 물을 자유롭게 조작하며 간단한 마법을 사용합니다.'],
['크살리드','M20',4,'맹독 꼬리와 강철을 뜯는 턱을 가진 포식자','눈 없는 사족보행 포식자. 검은 몸체와 보라 무늬, 지네 꼬리와 나비 날개를 지녔습니다. 꼬리에는 맹독이 있으며 짧은 비행과 뛰어난 도약이 가능합니다. 강철도 뜯는 턱을 가졌고, 분노하면 끝까지 추적합니다.'],
['천둥 소리','M18',4,'보라색 폭풍과 벼락을 부르는 괴조','용 같은 머리와 꼬리, 거대한 새의 몸체. 붉은 깃털 끝은 보라색이며 검은 뿔을 지녔습니다. 벼락을 부르고 자신은 벼락에 면역입니다. 절벽 끝에 둥지를 짓고 크살리드와 특히 사이가 나쁩니다.'],
['나이트 아이','M17',4,'사냥감의 습관을 익혀 마비 화살로 노리는 사냥꾼','검은 비늘로 덮인 인간형 상체와 뱀의 하체를 지녔습니다. 혀의 마비독을 화살에 발라 사용합니다. 영리하고 집요하며, 은밀하게 사냥감을 따라다녀 스토커라는 악명으로 알려져 있습니다. 상대를 농락하는 것을 즐기며, 둥지에 전리품을 모아 둡니다.']];
function showRegion(i){const r=regions[i];$('#region-tabs').innerHTML=regions.map((r,n)=>`<button class="region-tab" data-region="${n}" aria-pressed="${n===i}"><span>DEPTH / 0${n+1}</span>${r[0]}</button>`).join('');$('#region-detail').innerHTML=`<img class="scene-image" src="assets/regions/${encodeURIComponent(r[0])}.webp" alt="${r[0]} 전경" width="1344" height="768"><div class="region-copy"><p class="eyebrow">${r[1]}</p><h3>${r[0]}</h3><p>${r[2]}</p><p>${r[3]}</p><p><strong>환경</strong> &nbsp;${r[4]}<br><strong>관련 의뢰</strong> &nbsp;${r[5]}</p><div>${monsters.map((m,j)=>m[2]===i?`<button class="tag" data-monster="${j}">${m[0]} ↗</button>`:'').join('')}</div></div>`;document.querySelectorAll('[data-region]').forEach(b=>b.onclick=()=>showRegion(+b.dataset.region));bindMonsters($('#region-detail'));}
const ravines = ['라비네스', 'M21', null, '노스테라의 마지막 검', [
  "최하층의 흰 꽃밭에는 검은 갑주를 입은 기사가 있습니다. 걸음을 옮길 때마다 갑주에서는 검은 잔향이 흘러나오고, 등 뒤의 금속 고리는 침입자가 다가서면 열 자루의 검으로 흩어집니다. 미궁의 몬스터들은 그에게 복종하고, 그의 감정은 미궁 곳곳에까지 영향을 미칩니다.",
  "갑옷 아래에는 짧은 백발과 왼뺨의 흉터가 있습니다. 검은 눈자위에 금빛 눈동자를 지녔고, 창백한 잿빛 피부에는 오래된 상처가 여럿 남았습니다. 원래 인간이었던 그는 불사의 주술을 치른 뒤에 늑대의 귀와 꼬리가 생겼습니다.",
  "480년 전, 침략군이 노스테라로 밀려왔을 때 그는 사랑하는 왕을 지키기 위해 금기를 어겨 불사의 몸을 얻었습니다. 마지막 순간 왕은 그에게 떠나라고 부탁하였지만 기사는 끝까지 자리를 지켰고, 주군을 지키지 못하고 자신은 전리품으로 끌려가 모욕을 견뎌야 했습니다.",
  "폭풍이 몰아치던 어느 날, 기사의 불사에 이끌린 오랜 신격이 찾아왔습니다. 라비네스는 왕국의 일부라도 지키기위해 자신의 불사와 증오를 바쳤습니다. 그날, 노스테라의 땅이 무너지며 가라앉은 왕국 위로 여러 지형이 층을 이루었고, 그곳에 나타난 몬스터들이 인간을 습격하면서 대미궁의 역사가 시작됐습니다.",
  "사람들은 기사를 재앙의 원인으로 지목하고, 최하층에서 그를 죽인 자에게 모든 명예와 미궁의 모든 것을 약속했습니다. 미궁을 오가는 일이 일상이 된 지금, 기사에 관한 이야기는 ‘미궁의 악마’라는 전설로 남았습니다. 그가 지키는 꽃밭은 주군의 무덤으로, 그곳의 꽃은 모두 그가 직접 심고 가꾼 것입니다."
].join('</p><p>')];
let monsterFilter=-1;
function renderMonsters(){const q=$('#monster-search').value.trim();$('#monster-filters').innerHTML=['전체',...regions.map(r=>r[0])].map((r,n)=>`<button data-filter="${n-1}" aria-pressed="${monsterFilter===n-1}">${r}</button>`).join('');const found=monsters.map((m,i)=>({m,i})).filter(({m})=>(monsterFilter<0||m[2]===monsterFilter)&&m[0].replaceAll(' ','').includes(q.replaceAll(' ','')));const secretFound=['라비네스','악마'].includes(q);if(secretFound)found.push({m:ravines,i:monsters.length});$('#monster-count').textContent=`${String(found.length).padStart(2,'0')} RECORDS / 전체 ${monsters.length+Number(secretFound)}종`;$('#monsters').innerHTML=found.length?found.map(({m,i})=>`<button class="monster-card" data-monster="${i}">${m[1]?`<img src="assets/monsters/${m[1]}.webp" alt="${m[0]}" loading="lazy" width="1216" height="832">`:placeholder(m[0])}<div class="monster-info"><small>${(regions[m[2]]?.[0] ?? '왕이 잠든 곳')} / ${String(i+1).padStart(2,'0')}</small><h3>${m[0]} <span aria-hidden="true">↗</span></h3><p>${m[3]}</p></div></button>`).join(''):'<p class="muted">해당하는 기록이 없습니다. 다른 이름으로 검색해 보세요.</p>';document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{monsterFilter=+b.dataset.filter;renderMonsters();});bindMonsters($('#monsters'));}
function bindMonsters(root){root.querySelectorAll('[data-monster]').forEach(b=>b.onclick=()=>openMonster(+b.dataset.monster));}
const alternateMonsters=new Set(['붉은 벌','붉은 여왕벌','철갑 인어','벨카리스','나이트 아이','라비네스']);

function monsterArtwork(m){
 const front=m[1]?`<img class="dialog-image" src="assets/monsters/${m[1]}.webp" alt="${m[0]}">`:placeholder(m[0]);
 if(!alternateMonsters.has(m[0]))return front;

 return `<div class="alternate-art"><div class="flip-stage"><div class="flip-inner"><div class="flip-front">${front}</div><div class="flip-back" inert aria-hidden="true"><div class="alternate-content" hidden data-src="assets/monsters/${m[1]}-B.png" data-name="${m[0]}"><div class="alternate-empty">B컷 이미지 준비 중</div></div><button class="alternate-cover">${m === ravines ? '얼굴이 공개되어있습니다 스포일러 주의!' : 'B컷 이미지 입니다 후방 주의!'}<small>클릭하여 가림막 열기</small></button></div></div></div><div class="flip-tools"><button class="flip-toggle" hidden aria-pressed="false">B컷 보기</button></div></div>`;
}
function buildFaceGallery(content){
 const image = new Image();
 image.className = 'dialog-image';
 let current = 0;
 function show(index){
   current = (index + 2) % 2;
   image.alt = '라비네스 얼굴 일러스트 ' + (current + 1);
   image.src = 'assets/monsters/M21-face-' + (current + 1) + '.webp';
 }
 content.replaceChildren(image);
 for(const [step, label, arrow] of [[-1,'이전 그림','‹'],[1,'다음 그림','›']]){
   const button = document.createElement('button');
   button.className = step < 0 ? 'face-prev' : 'face-next';
   button.type = 'button';
   button.setAttribute('aria-label',label);
   button.textContent = arrow;
   button.onclick = () => show(current + step);
   button.ondblclick = event => event.stopPropagation();
   content.append(button);
 }
 show(0);
}
function bindAlternateArtwork(){
 const root=$('#dialog-body .alternate-art');if(!root)return;
 const front=root.querySelector('.flip-front'),back=root.querySelector('.flip-back'),cover=root.querySelector('.alternate-cover'),content=root.querySelector('.alternate-content'),toggle=root.querySelector('.flip-toggle');let flipped=false;
 function flip(){toggle.hidden=false;flipped=!flipped;root.classList.toggle('is-flipped',flipped);front.inert=flipped;back.inert=!flipped;front.setAttribute('aria-hidden',String(flipped));back.setAttribute('aria-hidden',String(!flipped));cover.hidden=false;content.hidden=true;toggle.setAttribute('aria-pressed',String(flipped));toggle.textContent=flipped?'앞면 보기':'B컷 보기';}
 front.ondblclick=flip;content.ondblclick=flip;toggle.onclick=flip;
 cover.ondblclick=e=>e.stopPropagation();cover.onclick=()=>{
   cover.hidden=true;
   content.hidden=false;
   if(content.dataset.name === '라비네스'){
     if(!content.querySelector('img')) buildFaceGallery(content);
     return;
   }
   if(!content.dataset.src)return;
   const image=new Image();
   image.className='dialog-image';
   image.alt=content.dataset.name+' B컷';
   image.onload=()=>content.replaceChildren(image);
   image.src=content.dataset.src;
   delete content.dataset.src;
 };
}
function openMonster(i){const m=i===monsters.length?ravines:monsters[i];$('#dialog-body').innerHTML=`${monsterArtwork(m)}<div class="dialog-copy"><p class="eyebrow">${(regions[m[2]]?.[0] ?? '왕이 잠든 곳')} / FIELD RECORD ${String(i+1).padStart(2,'0')}</p><h3>${m[0]}</h3><p>${m[4]}</p>${['드라벨코스','에테르젤','크살리드'].includes(m[0])?'<p>이 기록은 종족의 일반 생태입니다. 파트너 개체의 성격과 행동은 별도 소개를 확인하세요.</p>':''}</div>`;bindAlternateArtwork();$('#monster-dialog').showModal();document.body.style.overflow='hidden';}
$('#monster-dialog .dialog-close').onclick=()=>$('#monster-dialog').close();$('#monster-dialog').addEventListener('close',()=>document.body.style.overflow='');$('#monster-dialog').onclick=e=>{if(e.target===$('#monster-dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();}};$('#monster-search').oninput=renderMonsters;
const guides=[
['모험가',`<h3>모험가 등급과 승급 기준</h3><p>승급은 의뢰 성과·탐사 기록·생존과 판단 능력을 바탕으로 길드가 심사합니다. 특정 지역 도달만으로 자동 승급하지 않습니다.</p>${table(['등급','활동 수준','의뢰 보수 기준'],[['E','등록 직후 · 지상 심부름, 회랑 채집·운반','5~15G'],['D','초급 · 청명숲 의뢰','20~40G'],['C','숙련 · 숲과 호수 의뢰','60~110G'],['B','베테랑 · 백색 산맥 의뢰','180~300G'],['A','정예 · 산맥과 습지 초입','600~1,500G'],['S','전설 · 습지와 최하층 근처 조사','개별 협상']])}<p>필요한 임무를 완료한 뒤 길드에서 승급 심사를 받습니다.</p>`],
['장비',`<h3>주무기 · 방어구 · 보조구</h3><p>보조구는 방패·마도구·부적 등 현재 사용하는 보조 장비 한 개입니다. 확인된 장비 특성은 고정됩니다.</p>${table(['등급','특징','무기 / 방어구 기준'],[['일반','일상적인 장비','약 80G / 100G'],['고급','좋은 재료, 단순 특성 1개','약 450G / 550G'],['희귀','특수 소재·마법 가공, 특성 1~2개','약 1,500G / 1,800G + 재료'],['유물','고유 능력 · 탐사·유적·중대한 거래로 획득','경매·교환·개별 거래']])}<p>희귀부터 골드와 재료가 필요합니다. 유물은 일반 상점에서 판매하지 않습니다. 실제 손상이 발생하면 장비 가격의 5~15%가 수리비로 들며, 파손품은 부품·재료 가치로 평가합니다.</p>`],
['골드와 거래',`<h3>생활비와 보급품 시세</h3>${table(['생활·보급','기준 가격'],[['소박한 식사 1회 / 보존식 1일분','1G'],['공동 숙소 / 평범한 여관 1박','3G / 5G'],['응급처치 꾸러미','2G'],['하급 회복약','10G'],['일회용 귀환석','30G']])}<details><summary>전리품 매입가 펼쳐보기 ＋</summary>${table(['물품','매입가 예시'],[['평범한 송곳니·발톱','1G'],['독샘','3G'],['저급 마력석','5G'],['표준 청철광 덩이','8G'],['가죽 한 묶음','10G'],['심층 소재','감정 후 확정']])}</details><p>실제 가치는 희소성·사용처·채취 상태에 따라 달라집니다. 화재·독·파손·부패도 가치에 영향을 줍니다.</p>`],
['보급과 몸 상태',`<h3>보급품의 효과와 몸 상태</h3>${table(['보급품','효과와 한계'],[['식량 1개','인간 1일분. 파트너는 식성과 섭식량이 별도 적용됩니다.'],['하급 회복약','경상 회복. 중상·결손·독·질병은 치료하지 못합니다.'],['귀환석','접촉 중인 동행과 소지품을 포함해 마을로 귀환. 일회용입니다.']])}<details open><summary>피로와 부상은 함께 존재할 수 있습니다</summary>${table(['상태','활동에 미치는 영향'],[['정상 / 피로 / 탈진','지장 없음 / 집중·움직임 저하 / 지속 활동 곤란'],['경상','해당 부위 사용 시 통증·제약'],['중상','전투·이동에 큰 제약. 처치와 안전 확보 필요'],['위독','생명에 직접적인 위험. 즉각 대응 필요']])}</details>`],
['적재와 전리품',`<h3>가방 용량과 전리품 운반</h3><p>기본 가방은 5칸. 칸은 무게·부피·운반 난도를 묶은 단위입니다. 장착 장비·화폐·작은 사적 소지품은 제외합니다.</p><div class="slots">${['식량','회복약','귀환석','독샘','독샘'].map((x,i)=>`<span class="slot ${i>4?'empty':''}">${x}</span>`).join('')}</div><p>예시 · 식량 5개 + 회복약 3개 + 귀환석 1개 + 독샘 6개 = <strong>5 / 5칸</strong></p>${table(['물품','적재 기준'],[['식량','5개당 1칸'],['같은 종류 약병','3개당 1칸'],['귀환석','개당 1칸'],['같은 종류 작은 부산물','최대 5개당 1칸'],['광석 덩이·가죽 묶음','개당 1칸'],['큰 갑각·방어구·대형 뼈','개당 2~3칸']])}<details><summary>초과 적재 · 파트너 운반 · 가방 확장 ＋</summary><p>최대 2칸까지 임시 초과할 수 있지만 이동·전투·행동에 제약이 생깁니다. 그 이상은 일반 가방으로 운반할 수 없습니다. 포기·분담·현장 보관·귀환 중 선택해야 합니다.</p><p>파트너는 운반 가능한 물품 한 개를 맡을 수 있습니다. 동의와 실제 운반 행동을 확인해야 합니다. 사체나 거대 광물은 해체 또는 파트너 운송이 필요합니다.</p><p>10칸 가방 80G / 15칸 가방 250G. 기존 가방을 교체하며 용량은 중첩되지 않습니다.</p></details><p>전리품은 존재 확인 → 채취 → 선택 → 보관 순서로 획득합니다. 발견과 획득, 소지는 서로 다릅니다.</p>`],
['상태창 읽기',`<h3>상태창 항목 안내</h3><p>대화 하단 상태창에서 시간·위치·장비·소지품·동행과 수락한 의뢰를 확인할 수 있습니다. 아래는 형식 설명용 예시입니다.</p><pre>T-1 | 미궁력 482년 | 날짜 | 시간\n위치 · 브란델\n---\n[ 모험가 이름 ]\n등급: E (완료 임무/필요 임무) | 몸 상태: 정상\n소지금: 보유 골드\n\n[ 장비 ]\n무기: 이름 · 등급\n방어구: 이름 · 등급\n보조구: －\n\n[ 소지품 ]\n적재: 사용 칸 / 5칸\n보급: 물건 · 물건\n전리품: 물건\n\n[ 파트너 ]\n선택한 파트너 | 현재 행동\n💭 현재 파트너의 속마음\n\n[ 탐사 목표 ]\n수락한 의뢰</pre><p>시간은 대화·이동·전투·채취·휴식에 따라 흐릅니다. 몸 상태에는 피로와 부상, 독이나 질병이 함께 표시될 수 있습니다.</p>`]
];
function showGuide(i){$('#guide-tabs').innerHTML=guides.map((g,n)=>`<button aria-pressed="${i===n}" data-guide="${n}">${g[0]}</button>`).join('');$('#guide-content').innerHTML=guides[i][1];document.querySelectorAll('[data-guide]').forEach(b=>b.onclick=()=>showGuide(+b.dataset.guide));}
showPartner(0);showRegion(0);renderMonsters();showGuide(0);updateChosen();

const secretGate=document.querySelector(".sealed");
const revealSecret=document.querySelector("#reveal-secret");
revealSecret.onclick=()=>{document.querySelector("#secret-record").hidden=false;revealSecret.hidden=true;revealSecret.setAttribute("aria-expanded","true");};
secretGate.addEventListener("toggle",()=>{if(!secretGate.open){document.querySelector("#secret-record").hidden=true;revealSecret.hidden=false;revealSecret.setAttribute("aria-expanded","false");}});

const music = document.querySelector('#bg-music');
const playMusic = document.querySelector('#music-play');
const musicVolume = document.querySelector('#music-volume');
music.volume = Number(musicVolume.value) / 100;
musicVolume.oninput = () => { music.volume = Number(musicVolume.value) / 100; };
playMusic.onclick = async () => {
  if (!music.paused) { music.pause(); return; }
  try {
    await music.play();
    document.querySelector('#music-status').textContent = '';
  } catch {
    document.querySelector('#music-status').textContent = '음악을 재생하지 못했습니다. 다시 눌러 주세요.';
  }
};
music.onplay = () => { playMusic.textContent = '일시정지'; };
music.onpause = () => { playMusic.textContent = '재생'; };

const autoStartEvents = ['click', 'keydown', 'wheel', 'scroll', 'touchend'];
function stopAutoStart() {
  for (const event of autoStartEvents) document.removeEventListener(event, retryMusic);
}
function retryMusic(event) {
  if (!event.isTrusted || event.target.closest?.('#music-play')) return;
  if (music.paused) music.play().catch(() => {});
}
for (const event of autoStartEvents) document.addEventListener(event, retryMusic);
music.addEventListener('play', stopAutoStart, {once:true});
