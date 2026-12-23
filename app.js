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
const fields=['이름','나이','출신지','거주지','외모','성격','가족관계','연애 경험','취미와 생활','추가 설정'];
function build(head){
 const opts=Object.entries(places).map(([n,v])=>'<option value="'+n+'" '+(form['거주지']===v?'selected':'')+'>'+v+'</option>').join('');
 page.innerHTML=head+'<p>벨몬트 헤리티지의 신입사원으로 첫 출근을 준비하세요. 빈칸은 복사할 때 빠집니다.</p><details><summary>추천 설정 6가지</summary><p class="hint">예시를 고르면 거주지와 취미·생활 두 항목이 바뀝니다.</p><div class="actions">'+presets.map(([n],i)=>'<button class="plain" data-example="'+i+'">'+n+'</button>').join('')+'</div></details>'+
 '<div class="fields">'+fields.map((n,i)=>'<label class="'+(i===3||i>7?'wide':'')+'">'+n+
 (i===3?'<select id="location" aria-label="동네 고르기"><option value="">동네 고르기 또는 아래에 직접 입력</option>'+opts+'</select>':'')+
 (i>7?'<textarea data-field="'+n+'">'+esc(form[n]||'')+'</textarea>':'<input autocomplete="off" data-field="'+n+'" placeholder="'+['영문명 또는 한글명','예) 27세','예) 펜실베이니아','예) 맨해튼 어퍼웨스트사이드','인상, 헤어스타일, 옷차림','말투, 습관, 버릇','가족 구성과 관계','과거의 연애, 이상형'][i]+'" value="'+esc(form[n]||'')+'">')+'</label>').join('')+'</div>'+
 '<h3>채팅용 미리보기</h3><div id="preview"></div><p class="hint">작성 내용은 이 브라우저에만 자동 저장됩니다.</p><div class="actions"><button id="copyForm" class="primary">'+svg('copy')+'페르소나 복사</button><button class="plain" id="clear">초기화</button></div>';
 preview()
}
function preview(){
 $('#preview').textContent=['직장: 벨몬트 헤리티지 신입사원',...fields.filter(n=>form[n]?.trim()).map(n=>n+': '+form[n].trim())].join('\n')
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
 let [,town,hobby]=presets[d.example];form['거주지']=places[town];form['취미와 생활']=hobby;save('profile',form);openPage('persona',true);toast(town+' 설정을 적용했어요.');return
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
