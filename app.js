'use strict';
const $=s=>document.querySelector(s), page=$('article'), modal=$('dialog'), keys=Object.keys(sections);
const svg=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem('belmont-'+k))??f}catch{return f}};
function save(k,v){try{localStorage.setItem('belmont-'+k,JSON.stringify(v))}catch{toast('이 브라우저에서는 창을 닫기 전까지만 유지돼요.')}}
const data={},items={},places={};
for(let k of keys.slice(0,-1)){
 data[k]=sections[k][4].trim().slice(1).split('\n#').map((s,i)=>{
 const [group,...rows]=s.split('\n');
 return {group,rows:rows.map((r,j)=>{
 const [name,body]=r.split('|'),id=k+'-'+i+'-'+j;
 if(k==='city')places[name]=group.split(' ·')[0]+' '+name;
 return items[id]={id,k,group,name,body}
 })};
 });
}
let saved=read('saved',[]).filter(id=>items[id]), form=read('profile',{}),current='',stack=[],timer;
if(!read('expanded',false)){
 const previous={'culture-1-0':[0,1,2],'culture-1-1':[3,4,5,6],'culture-1-2':[7,8],'culture-2-0':[0,1,2,6],'culture-2-1':[3,4,5]};
 saved=saved.flatMap(id=>previous[id]?.map(index=>id.slice(0,-1)+index)||[id]);
 save('saved',saved);save('expanded',true);
}
const updateCount=()=>$('#count').textContent=saved.length||'';
updateCount();
$('#nav').innerHTML=keys.slice(0,6).map(k=>'<button data-open="'+k+'">'+sections[k][0]+'<span lang="en">'+sections[k][1]+'</span></button>').join('');
let reduced=matchMedia('(prefers-reduced-motion: reduce)'),opening=false;
function enter(letter){
 if(opening)return; opening=true;
 if(letter)$('#gate').classList.add('unseal');
 setTimeout(()=>{
 const origin=letter&&!reduced.matches?$('#envelope').getBoundingClientRect():null;
 $('#gate').hidden=true;$('#guide').hidden=false;window.scrollTo(0,0);
 try{localStorage.setItem('belmont-entered','yes')}catch{}
 opening=false;
 if(letter)openPage('letter');
 if(origin)drawLetter(origin)
 },letter&&!reduced.matches?790:0)
}
function drawLetter(origin){
 const packet=$('.packet'),paper=$('.stationery'),pocket=$('.pocket');
 if(!packet.animate)return;
 const end=packet.getBoundingClientRect(),scale=origin.width/end.width;
 const dx=origin.left+origin.width/2-end.left-end.width/2,dy=origin.bottom-end.bottom;
 const motion={duration:880,easing:'cubic-bezier(.22,.72,.2,1)'};
 packet.animate([{transform:`translate(${dx}px,${dy}px) scale(${scale})`},{transform:'none'}],motion);
 const lift=pocket.offsetTop-paper.offsetTop+end.width*.035;
 paper.animate([{transform:`translateY(${lift}px)`},{transform:'none'}],motion);
 const flapHeight=origin.height/scale*.6+pocket.offsetHeight;
 $('.lining').animate([{transform:`scaleY(${flapHeight/end.height})`},{transform:'none'}],motion);
}
$('#envelope').onclick=$('#open').onclick=()=>enter(true);
$('#skip').onclick=()=>enter(false);
$('#replay').onclick=()=>{$('#guide').hidden=true;$('#gate').classList.remove('unseal');$('#gate').hidden=false;window.scrollTo(0,0)};
try{if(localStorage.getItem('belmont-entered'))enter(false)}catch{}
const norm=s=>s.toLowerCase().normalize('NFC').replace(/[^가-힣a-z0-9]/g,'');
const aliases={'로코':'로맨틱코미디','로코영화':'로맨틱코미디','첫데이트':'데이트코스','크리스마스영화':'크리스마스특선','노래':'side','가격':'물가','퀸즈':'퀸스','영화':'영화','전화비':'전화','립스틱':'화장','올드머니':'사교계','교통비':'물가','파티':'무도회','커피':'커피','유행':'패션'};
function search(){
 const q=norm($('#q').value),match=aliases[q]||q;
 $('.home').classList.toggle('searching',!!q);$('#results').hidden=!q;
 if(!q)return;
 const hits=Object.values(items).map(x=>{
 const extra=extras[x.id]||[];
 const list=[x.name,places[x.name]||'',...extra,x.body,x.group,sections[x.k][0]].map(norm);
 return {x,n:list.findIndex(t=>t.includes(match)||t.includes(q))}
 }).filter(v=>v.n>=0).sort((a,b)=>a.n-b.n);
 const more=notesSearch(q);$('#matches').textContent='검색 결과 '+(hits.length+more.length)+'건';
 $('#hits').innerHTML=hits.length+more.length?more.join('')+hits.map(({x})=>'<div class="group">'+sections[x.k][0]+' · '+x.group+'</div>'+row(x)).join(''):'<p>다른 단어로 찾아보세요. ‘지하철’, ‘휴 그랜트’, ‘왈츠’는 어때요?</p>'
}
$('#q').oninput=search;$('#reset').onclick=()=>{$('#q').value='';search();$('#q').focus()};
$('#suggest').onclick=e=>{if(e.target.tagName==='BUTTON'){$('#q').value=e.target.textContent;search()}};


function toast(msg){clearTimeout(timer);let n=$('#notice');(modal.open?modal:document.body).append(n);n.textContent=msg;timer=setTimeout(()=>n.textContent='',2200)}
async function copy(value){
 try{await navigator.clipboard.writeText(value)}catch{
 const t=document.createElement('textarea');(modal.open?modal:document.body).append(t);t.value=value;t.focus();t.select();
 let done=false;try{done=document.execCommand('copy')}catch{}
 if(!done){t.onblur=()=>t.remove();toast('선택된 문장을 길게 눌러 복사하세요.');return}t.remove()}
 toast('복사했어요. 채팅창에 붙여 넣어 보세요.')
}
function row({name,body,k,id}){
 const add=k==='city'?'<button data-place="'+name+'">거주지 선택</button>':'';

 const [sub,line]=extras[id]||[];
 return '<div class="row"><div><strong>'+name+'</strong>'+(sub?'<div class="hint">'+sub+'</div>':'')+body+(line?'<button class="line" data-copy="'+id+'" aria-label="대사 복사">'+line+svg('copy')+'</button>':'')+'</div><div class="tools">'+add+
 (k==='play'?'<button data-copy="'+id+'" aria-label="'+name+' 복사">'+svg('copy')+'</button>':'')+
 '<button aria-label="'+name+' 보관" data-save="'+id+'" aria-pressed="'+saved.includes(id)+'">'+svg('mark')+'</button></div></div>'
}
function openPage(k,back=false){
 if(!back&&modal.open)stack.push([current,modal.scrollTop,[...page.querySelectorAll('details')].map(d=>d.open)]);
 current=k;modal.dataset.kind=k;
 $('#back').textContent=stack.length?'이전':'목차';
 const [label,en,title,intro]=sections[k]||[];
 const i=keys.indexOf(k);
 const head='<h2 id="heading"><i>'+en+'</i>'+title+'</h2>';
 if(k==='post')Post.home();
 else if(k==='letter')page.innerHTML=`<div class="letter">
 <div class="packet">
 <div class="lining" aria-hidden="true"></div>
 <div class="stationery">
 <small lang="en">BELMONT HERITAGE &nbsp; · &nbsp; DEC 1, 1999</small>
 <h2 id="heading" lang="en">Dear New Yorker,</h2>
 <p>오늘 저녁, 시간 괜찮아요?</p>
 <p>록펠러 센터 트리에 불이 들어오는 날이에요.<br>마침 회사에서 걸어갈 만한 거리기도 하고.</p>
 <p>여섯 시에 로비에서 기다릴게요.<br>내가 늦으면 먼저 가도 좋아요.</p>
 <p>그런데 그쪽이 늦으면 나는 좀 기다리죠.</p>
 <p class="sign" lang="en">Adrian Belmont</p>
 <div class="hint">P.S. 이건 추가 근무로 쳐주기 어려워요.</div>
 </div>
 <div class="pocket" aria-hidden="true"><div class="folds"></div><div class="lap"></div><img src="wax.png" alt=""></div>
 </div>
 <button class="primary" id="enterGuide">뉴욕 생활사전 열기</button></div>`;
 else if(k==='persona')build(head);
 else if(k==='calendar')calendarView();
 else if(k==='notes')notesView();
 else if(k==='saved'){
 page.innerHTML='<h2 id="heading"><i>Bookmarks</i>보관함</h2><p>이 브라우저에 보관한 항목입니다.</p>'+
 (saved.length?keys.map(a=>{let rows=saved.map(id=>items[id]).filter(x=>x.k===a);return rows.length?'<h3>'+sections[a][2]+'</h3>'+rows.map(row).join(''):''}).join(''):'<p>아직 보관한 항목이 없어요. 가이드에서 '+svg('mark')+' 표시를 눌러 모아 보세요.</p><button class="primary" data-open="city">동네 둘러보기</button>');
 }else{
 page.innerHTML=head+(i<4?'<div class="pic p'+i+'"></div>':'')+'<p>'+intro+'</p>'+
 (k==='city'?'<p class="hint">아래 생활상은 페르소나 예시입니다. 거주지를 선택해도 나머지 설정은 그대로 유지됩니다.</p>':'')+
 (k==='play'?'<button class="primary" id="shuffle">오늘의 장면 뽑기</button><div id="pick"></div>':'')+
 (k==='culture'?'<div class="tabs">'+['로맨틱 코미디','크리스마스 영화','TV','캐럴','90년대 팝'].map((t,j)=>'<button class="'+(j?'':'active')+'" data-tab="'+j+'">'+t+'</button>').join('')+'</div><div id="shelf">'+data.culture[0].rows.map(row).join('')+'</div>':data[k].map(({group,rows},idx)=>'<details '+(!idx&&k!=='city'?'open':'')+'><summary>'+group+'</summary>'+rows.map(row).join('')+'</details>').join(''))+
 '<div class="actions"><button data-open="persona" class="primary">'+svg('pen')+'페르소나 만들기</button><button class="plain" data-open="'+(k==='play'?'city':'play')+'">'+(k==='play'?'뉴욕 거주지 보기':'추천 플레이 보기')+'</button></div>';
 }
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;$('#exit').focus({preventScroll:true})
}
const profileGroups=[
 ['About You','당신에 대해 알려 주세요.',[
  ['이름','영문명 또는 한글명, 미들네임 추천'],
  ['나이','설정상 24세 이상 추천'],
  ['생일','12월생 추천','생일'],
  ['거주지','예) 맨해튼 어퍼웨스트사이드','거주지'],
  ['외모','인상, 옷차림, 자주 쓰는 향수','외모',true],
  ['성격','엉뚱한 농담을 주고받을수록 아드리안의 매력이 살아나요.','성격',true],
  ['부서','홍보·인테리어·설계·재무 등'],
  ['버릇','예) 긴장하면 귀걸이를 만진다.'],
  ['친구','이름, 친해진 계기, 요즘 관심사'],
  ['추가 설정','고향, 가족, 가족만 부르는 애칭, 성장 과정, 전공, 이전 직장 등','배경',true]
 ]],
 ['The Little Things','누군가는 당신의 사소한 취향까지 기억하고 있을지도 몰라요.',[
  ['好','좋아하는 음식, 물건, 행동 등','好 · 좋아하는 것'],
  ['嫌','싫어하는 음식, 물건, 행동 등','嫌 · 싫어하는 것'],
  ['취미와 생활','평소의 일과, 주말을 보내는 방법','취미와 생활',true]
 ]],
 ['The Missing Years','그가 모르는 당신의 3년.',[
  ['사고 후 3년간 있었던 일','이직, 이사, 여행, 새로 만난 사람들, 예전과 달라진 취향, 새로 생긴 습관','사고 후 3년간 있었던 일',true],
 ]]
];
const profileFields=profileGroups.flatMap(g=>g[2]);
const sampleProfiles=[
 ['Lucy May Bennett','24세','12월 8일','갈색 단발에 옅은 주근깨. 늘 감귤 향이 난다.','붙임성이 좋고 긴장할수록 농담이 늘어난다.','홍보팀','빨대 포장지를 돌돌 만다.','룸메이트 조. 다이너에서 함께 일했다.','오하이오 출신. 부모님은 철물점을 운영한다. 집에서는 메이라고 부른다. 신문방송학 전공.','갓 구운 베이글, 낱말 퍼즐','눅눅한 감자튀김, 새치기','복학 후 교지 광고를 맡으며 첫 월급을 벌었다. 겁내던 지하철도 이제는 노선도 없이 탄다.'],
 ['Vivian Rose Hayes','27세','12월 16일','어깨에 닿는 밤색 웨이브, 붉은 립스틱과 장미 향수.','엉뚱한 가정을 진지하게 묻고 뻔뻔한 대답에 잘 웃는다.','홍보팀','마음에 드는 대사를 수첩에 적는다.','비디오 가게 점원 니나. 영화 결말을 두고 자주 다툰다.','보스턴에서 영사 기사의 딸로 자랐다. 가족은 로지라고 부른다. 영문학을 전공하고 광고 회사에서 일했다.','해피 엔딩, 눈 오는 밤의 산책','스포일러, 일방적인 약속 취소','혼자 뉴욕으로 돌아와 처음으로 집을 구했다. 예전에는 질색하던 극장 맨 앞줄을 요즘은 일부러 고른다.'],
 ['June Elizabeth Park','26세','12월 11일','긴 생머리와 은테 안경. 회색 코트에 은은한 비누 향.','차분하게 듣다가 뜻밖의 순간에 짓궂은 한마디를 던진다.','설계팀','냅킨에 건물 평면도를 그린다.','기차에서 친해진 간호사 리사. 서로 잡지를 바꿔 읽는다.','롱아일랜드에서 부모님과 남동생 곁에서 자랐다. 건축학을 전공하고 소규모 설계 사무소에서 일했다.','창가 자리, 직접 녹음한 테이프','이어폰을 허락 없이 빼는 사람','재활을 마치고 역 근처로 독립했다. 늘 조용히 다니던 출근길에 이젠 음악을 틀고 지나가는 집의 지붕을 센다.'],
 ['Rita Isabel Costa','28세','12월 3일','짙은 곱슬머리를 높게 묶고 금빛 링 귀걸이를 한다.','생활력이 강하고 남에게 받은 호의는 꼭 돌려준다.','재무팀','영수증 뒷면에 합계를 다시 써 본다.','사촌이자 절친 소피아. 주말마다 함께 벼룩시장을 돈다.','뉴어크의 포르투갈계 가정에서 자란 장녀. 회계학을 전공하고 호텔 경리로 일했다.','따뜻한 에그타르트, 가격 흥정','음식 낭비, 생색내기','새벽 빵집 일을 도우며 병원비를 갚았다. 돈이 아까워 사지 않던 생화를 금요일마다 한 송이씩 산다.'],
 ['Ivy Jean Mercer','25세','12월 29일','짧은 검은 머리에 색이 다른 귀걸이 한 쌍. 삼나무 향이 난다.','호기심이 많고 마음에 든 상대에게 장난을 건다.','인테리어팀','두 손으로 네모를 만들어 구도를 잡는다.','암실을 같이 쓰는 사진가 루. 심야 영화 단골이다.','산타페에서 도예가 어머니와 자랐다. 집에서는 지니라고 불린다. 미대 졸업 후 무대 미술을 도왔다.','낡은 간판, 첫눈 내린 골목','사진 찍을 때 웃으라는 말','사고 뒤 처음 산 카메라로 매일 한 장씩 찍었다. 인물은 피했는데 요즘은 웃기 직전의 얼굴을 오래 기다린다.'],
 ['Eleanor Frances Whitmore','29세','12월 22일','단정하게 틀어 올린 금발, 진주 귀걸이와 아이리스 향수.','정중한 얼굴로 상대의 농담을 두 배로 돌려준다.','행사·운영팀','곤란한 질문을 받으면 반지를 돌린다.','기숙학교 동창 블레어. 지루한 만찬에서 서로를 구해 준다.','샌즈포인트의 오래된 금융가 집안에서 자랐다. 가족만 넬이라고 부른다. 미술사 전공 후 경매 회사에서 일했다.','복식 테니스, 빈 무도회장','부모님이 주선한 우연한 만남','가족이 잡아 준 일정을 거절하고 직접 일자리를 구했다. 한때는 첫 춤을 기다렸지만 지금은 먼저 손을 내민다.']
];
function sampleProfile(i){
 const [,town,hobby]=presets[i];
 const [이름,나이,생일,외모,성격,부서,버릇,친구,background,likes,dislikes,recent]=sampleProfiles[i];
 return {이름,나이,생일,거주지:places[town],외모,성격,부서,버릇,친구,'추가 설정':background,好:likes,嫌:dislikes,'취미와 생활':hobby,'사고 후 3년간 있었던 일':recent}
}
function mergeProfileFields(target,keys){
 const values=[form[target]||''];
 for(const key of keys){
  if(form[key]?.trim())values.push(key+': '+form[key].trim());
  delete form[key]
 }
 if(values.length>1)form[target]=values.filter(Boolean).join('\n')
}
mergeProfileFields('추가 설정',['출신지','가족관계','미들네임·애칭','연애 경험']);
mergeProfileFields('취미와 생활',['못 해 본 것','배우고 싶은 것']);
mergeProfileFields('사고 후 3년간 있었던 일',['예전과 달라진 취향','새로 생긴 습관']);
function build(head){
 const opts=Object.entries(places).map(([n,v])=>'<option value="'+esc(n)+'" '+(form['거주지']===v?'selected':'')+'>'+esc(v)+'</option>').join('');
 function field([key,hint,label=key,long]){
  const value=esc(form[key]||''),id='pf-'+profileFields.findIndex(f=>f[0]===key);
  const attrs=' id="'+id+'" data-field="'+key+'" placeholder="'+esc(hint)+'"';
  const select=key==='거주지'?'<select id="location" aria-label="동네 고르기"><option value="">동네 고르기 또는 아래에 직접 입력</option>'+opts+'</select>':'';
  return '<div class="pfField '+(long||select?'wide':'')+'"><label for="'+id+'">'+label+'</label>'+select+
    (long?'<textarea rows="3"'+attrs+'>'+value+'</textarea>':'<input autocomplete="off"'+attrs+' value="'+value+'">')+'</div>'
 }
 page.innerHTML=head+'<p>벨몬트 헤리티지의 신입사원으로 첫 출근을 준비하세요. 작성한 내용만 복사돼요.</p><details><summary>추천 설정 6가지</summary><p class="hint">예시를 고르면 모든 칸이 채워져요. 마음에 드는 부분만 남겨도 좋아요.</p><div class="actions">'+presets.map(([n],i)=>'<button class="plain" data-example="'+i+'">'+n+'</button>').join('')+'</div></details>'+
 profileGroups.map(([title,desc,list],i)=>'<section class="pfSection"><h3><span>0'+(i+1)+'</span> '+title+'</h3><p class="hint">'+desc+'</p><div class="fields">'+list.map(field).join('')+'</div></section>').join('')+
 '<h3>채팅용 미리보기</h3><div id="preview"></div><p class="hint">작성 내용은 이 브라우저에만 자동 저장됩니다.</p><div class="actions"><button id="copyForm" class="primary">'+svg('copy')+'페르소나 복사</button><button class="plain" id="clear">초기화</button></div>';
 preview()
}
function preview(){
 const output=profileFields.filter(([key])=>form[key]?.trim()).map(([key,,label=key])=>
  (key==='好'||key==='嫌'?key:label)+': '+form[key].trim()).join('\n');
 $('#preview').textContent=output;
 $('#copyForm').disabled=!output
}
page.addEventListener('input',e=>{
 const n=e.target.dataset.field;if(!n)return;
 form[n]=e.target.value;if(n==='거주지')$('#location').value=Object.keys(places).find(p=>places[p]===form[n])||'';
 save('profile',form);preview()
});
page.addEventListener('change',e=>{
 if(e.target.id!=='location')return;
 form['거주지']=places[e.target.value]||'';$('[data-field="거주지"]').value=form['거주지'];save('profile',form);preview()
});
let prev=-1;
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(b.id==='enterGuide')return modal.close();
 if(d.tab!==undefined){
 page.querySelectorAll('[data-tab]').forEach(t=>t.classList.toggle('active',t===b));
 $('#shelf').innerHTML=data.culture[+d.tab].rows.map(row).join('');return
 }
 if(d.open){openPage(d.open);let anchor;if(d.note>0)anchor=page.querySelector('[data-clip="'+d.note+'"]');if(anchor)anchor.scrollIntoView({block:"center"});return}
 if(b.id==='exit'||b.id==='back'&&!stack.length)return modal.close();
 if(b.id==='back'){let [k,y,o]=stack.pop();openPage(k,true);page.querySelectorAll('details').forEach((t,i)=>t.open=o[i]);modal.scrollTop=y;return}
 if(d.copy){const x=items[d.copy];return copy(extras[x.id]?.[1]||x.body)}
 if(d.save){
 const id=d.save;
 saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];save('saved',saved);updateCount();
 if(current==='saved'){let y=modal.scrollTop;openPage('saved',true);modal.scrollTop=y}
 else document.querySelectorAll('[data-save="'+id+'"]').forEach(t=>t.setAttribute('aria-pressed',saved.includes(id)));
 toast(saved.includes(id)?'보관함에 담았어요.':'보관함에서 뺐어요.');return
 }
 if(d.place){form['거주지']=places[d.place];save('profile',form);openPage('persona');toast('거주지를 선택했어요.');return}
 if(d.example!==undefined){
 const [name]=presets[d.example];
  if(profileFields.some(([key])=>form[key]?.trim())&&!confirm('작성한 내용을 모두 ‘'+name+'’ 예시로 바꿀까요? 취소하면 기존 내용이 유지돼요.'))return;
  form=sampleProfile(d.example);save('profile',form);openPage('persona',true);toast(name+' 설정을 적용했어요.');return
 }
 if(b.id==='copyForm')return copy($('#preview').textContent);
 if(b.id==='clear'){b.textContent='정말 지우기';b.id='confirmClear';setTimeout(()=>{b.id='clear';b.textContent='초기화'},3500);return}
 if(b.id==='confirmClear'){form={};save('profile',form);openPage('persona',true);return}
 if(b.id==='shuffle'){let a=data.play.flatMap(g=>g.rows);prev=(prev+1+Math.floor(Math.random()*(a.length-1)))%a.length;$('#pick').innerHTML=row(a[prev])}
});
modal.addEventListener('close',()=>{stack=[];current='';page.innerHTML='';if($('#q').value)search();$('#notice').textContent='';document.body.append($('#notice'))});
modal.addEventListener('click',e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});


document.querySelectorAll('[data-find]').forEach(b=>b.onclick=()=>{$('#q').focus({preventScroll:true});$('.lookup').scrollIntoView({block:'start'})});

document.querySelectorAll('[data-when]').forEach(el=>el.onclick=()=>{openPage('calendar');choose(+el.dataset.when)});
