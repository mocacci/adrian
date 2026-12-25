'use strict';
const Post=(()=>{
const storeKey='belmont-post-1999-v1';
const first={id:'invitation',day:1,to:'New Yorker',body:`오늘 저녁, 시간 괜찮아요?

록펠러 센터 트리에 불이 들어오는 날이에요.
마침 회사에서 걸어갈 만한 거리기도 하고.

여섯 시에 로비에서 기다릴게요.
내가 늦으면 먼저 가도 좋아요.

그런데 그쪽이 늦으면 나는 좀 기다리죠.`,ps:'이건 추가 근무로 쳐주기 어려워요.',seen:true};
const prompt=`[OOC: 잠시 롤플레잉을 멈추고 아드리안 벨몬트가 오늘 나에게 쓴 사적인 편지만 출력해 주세요. 현재 극 중 날짜와 관계, 그가 직접 아는 최근 사건과 둘만의 농담을 반영하세요. 아드리안 특유의 여유와 다정한 존댓말로, 마음은 사소한 배려와 다음 약속에 담아 주세요. 없는 추억이나 내 반응은 만들지 마세요. 본문은 한국어로 충분히 긴 장문의 편지로 작성하되, 한 번의 응답 안에서 서명과 추신까지 반드시 완결하세요. 문단 사이 한 줄 띄우기. 아래 형식만 출력하고 괄호 속 설명은 실제 내용으로 교체하세요.
날짜: 1999-12-(일)
수신인: (이름 또는 애칭)
본문:
(편지 내용)
Adrian Belmont
P.S. (짧은 추신)]`;
const valid=m=>m&&Number.isInteger(m.day)&&m.day>=1&&m.day<=31&&
 ['id','to','body','ps'].every(k=>typeof m[k]==='string')&&/^[\w-]{1,100}$/.test(m.id)&&m.id!==first.id&&m.to.trim()&&m.to.length<=80&&m.body.trim()&&typeof m.seen==='boolean';
let box=[],snapshot,sessionOnly=false,selected=1,view='home',pending=false;
function load(){
 try{
  const raw=localStorage.getItem(storeKey);
  if(sessionOnly||raw===snapshot)return;
  const items=JSON.parse(raw||'[]');
  if(!Array.isArray(items)||!items.every(valid))throw Error();
  box=items;snapshot=raw;
 }catch{sessionOnly=true}
}
load();
function persist(){
 try{
  if(sessionOnly||localStorage.getItem(storeKey)!==snapshot)throw Error();
  const next=JSON.stringify(box);localStorage.setItem(storeKey,next);snapshot=next;
 }catch{sessionOnly=true;toast('이 탭에만 남아 있어요. 닫기 전에 편지함을 백업하세요.')}
}
const all=()=>[first,...box],on=d=>all().filter(m=>m.day===d),uid=()=>crypto.randomUUID();
function badge(d){
 const n=on(d).length;
 return n?'<button class="postBadge" data-post="date" data-num="'+d+'" aria-label="12월 '+d+'일 편지 '+n+'통">'+svg('mail')+'</button>':''
}
const act=(cmd,title,num='',css='plain')=>'<button type="button" class="'+css+'" data-post="'+cmd+'" data-num="'+num+'">'+title+'</button>';
function layout(state,content,letter=false){
 view=state;modal.dataset.kind=letter?'letter':'post';
 $('#back').textContent=state==='home'?(stack.length?'이전':'목차'):'편지함';
 page.innerHTML=content;modal.scrollTop=0;
 if(modal.open)$('#exit').focus({preventScroll:true});
}
function home(){
 load();
 const windows=days.map(d=>{
  const mail=on(d),status=mail.some(m=>!m.seen)?'new':mail.length?'read':'empty';
  return '<button data-post="date" data-num="'+d+'" class="pane '+status+' pane'+d+'" aria-label="12월 '+d+'일 '+(mail.length?mail.length+'통'+(status==='new'?' 새 편지':' 읽음'):'편지 등록')+'"><span>'+two(d)+'</span>'+
  (status==='new'?'<img src="wax.png" alt="">':status==='read'?'<svg viewBox="0 0 24 22"><path d="M2 9 12 1 22 9v12H2Z M2 9l10 7 10-7 M5 11V6h14v5"/></svg>':'')+'</button>'
 }).join('');
 layout('home',`<section class="postHome"><small>NEW YORK &nbsp; · &nbsp; DECEMBER 1999</small>
 <h2 id="heading" class="postTitle">Letters from Adrian</h2>
 <p>아드리안의 편지함 &nbsp; · &nbsp; ${all().length}통</p>
 ${act('add','＋ 편지 등록','','primary')} ${act('guide','OOC')}
 <div class="town"><div class="roof" aria-hidden="true"><svg viewBox="0 0 500 76"><path d="M3 74H497L250 2Z M370 38V20H386V43" fill="none" stroke="currentColor" stroke-width="1.2"/></svg><span>B</span></div>
 <div class="facade">${windows}<div class="houseName">BELMONT</div><div class="houseYear">NEW YORK</div></div></div>
 <p class="key">버건디 창문은 새 편지, 열린 봉투는 읽은 편지예요.</p>
 <div class="postTools">${act('backup','전체 백업')} ${act('import','백업 불러오기')}<input hidden id="postFile" type="file" accept=".json,application/json"></div>
 <p class="hint">${sessionOnly?'저장 공간을 사용할 수 없어요. 이 탭을 닫기 전에 백업해 주세요.':'이 브라우저에만 저장돼요. 기기를 바꾸거나 사이트 데이터를 지우기 전에 백업해 주세요.'}<br>백업에는 편지 원문이 들어 있어요. 개인적으로 보관해 주세요.</p></section>`);
 $('#postFile').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;e.target.value='';
  try{
   if(file.size>10000000)throw Error();
   const data=JSON.parse(await file.text());
   if(data.format!=='belmont-letters-1'||!Array.isArray(data.letters)||!data.letters.every(valid))throw Error();
   if(!modal.open||current!=='post'||view!=='home')return;
   load();
   const prev=box.length,ids=new Set(box.map(m=>m.id));
   for(const {id,day,to,body,ps,seen} of data.letters){
    if(ids.has(id))continue;
    ids.add(id);box.push({id,day,to,body,ps,seen})
   }
   persist();home();if(!sessionOnly)toast((box.length-prev)+'통을 추가했어요. 기존 편지는 그대로예요.')
  }catch{toast('편지함에서 받은 JSON 백업 파일을 선택해 주세요.')}
 }
}
function instructions(){
 layout('guide',`<h2 id="heading"><i>Private correspondence</i>OOC로 편지 받기</h2>
 <p>아드리안과 대화하다 편지를 받고 싶은 날, 아래 OOC를 채팅방에 보내세요. 아드리안이 보내온 편지를 복사해 편지 등록 칸에 붙여넣으세요.</p>
 <pre class="postText">${esc(prompt)}</pre>
 <p class="hint">홈페이지는 AI를 호출하지 않아요. OOC에 대한 답변에는 이용 중인 채팅 서비스의 요금이 적용돼요.</p>
 ${act('copy','OOC 복사','','primary')} ${act('add','편지 등록')}`)
}
const isTemplate=s=>/^\s*\[?OOC\s*[:：]/i.test(s)&&s.includes('(편지 내용)');
function parse(raw){
 const lines=raw.replace(/\r/g,'').split('\n').map(s=>s.trim().replace(/^\x60\x60\x60.*$|^---+$|^\*+|\*+$/g,'').replace(/\*\*/g,'').trim());
 let d,to='',ps='';
 const trim=()=>{while(lines.length&&!lines[0])lines.shift();while(lines.length&&!lines.at(-1))lines.pop()};
 trim();
 for(let i=0;i<6&&lines.length;i++){
  const line=lines[0],date=line.match(/^(?:(?:날짜|date|일자)\s*[:：]\s*|BELMONT HERITAGE\s*·\s*)?(?:1999\s*[년./-]\s*)?(?:12\s*[월./-]|Dec(?:ember)?\.?)\s*(\d{1,2})(?:일)?(?:[,. ]*1999)?(?:\s*\([^)]+\))?\s*$/i);
  const name=line.match(/^(?:(?:수신인?|받는 사람|To)\s*[:：]\s*|Dear\s+)(.+?)[,，]?$/i);
  if(date&&days.includes(+date[1]))d=+date[1];
  else if(name)to=name[1].replace(/^Dear\s+/i,'').trim();
  else if(/^(편지\s*)?본문\s*[:：]/.test(line)){lines[0]=line.replace(/^(편지\s*)?본문\s*[:：]\s*/,'');trim();continue}
  else if(!/^(발신인?|From)\s*[:：]/i.test(line))break;
  lines.shift();trim()
 }
 const idx=lines.findIndex(l=>/^(?:p\.?\s*s\.?|추신)(?:\s*[:：.]|\s|$)/i.test(l));
 if(idx>=0)ps=lines.splice(idx).join('\n').replace(/^(?:p\.?\s*s\.?|추신)\s*[:：.]?\s*/i,'').trim();
 trim();
 if(/^[-—–\s]*(?:서명\s*[:：]\s*)?(?:Adrian Belmont|아드리안 벨몬트)[.\s]*$/i.test(lines.at(-1)))lines.pop();
 return {day:d,to,body:lines.join('\n').trim(),ps}
}
function cleanLetter(m){
 let body=m.body.trim(),ps=m.ps.trim();
 const signature=/^(?:[-—–]\s*)?(?:서명\s*[:：]\s*)?(?:Adrian Belmont|아드리안 벨몬트)\.?$/i;
 const label=/^(?:p\.?\s*s\.|ps(?=\s|[:：]|$)|추신(?=\s|[:：]|$))\s*[:：]?\s*/i;
 const lines=body.split('\n');
 while(lines.length>1){
  const tail=lines.at(-1).trim().replace(/^\*+|\*+$/g,'').trim();
  if(tail&&!signature.test(tail))break;
  lines.pop()
 }
 body=lines.join('\n').trim();
 ps=ps.replace(/^\*\*([\s\S]+)\*\*$/,'$1').trim();
 while(label.test(ps))ps=ps.replace(label,'');
 return {...m,body,ps}
}
function add(d,original){
 selected=d||selected;
 const editing=!!original;
 layout('add',`<h2 id="heading"><i>Letters from Adrian</i>${editing?'편지 수정':'편지 등록'}</h2>
 <p>${editing?'서명과 P.S.는 자동으로 붙어요. 날짜를 바꾸면 해당 날짜로 편지가 이동해요.':'채팅방에 OOC 입력 → 편지 내용 복사 → 붙여넣기'}</p>
 <form id="postForm" autocomplete="off">
 <label>편지 내용<textarea id="postBody" required rows="7" placeholder="아드리안의 답장을 붙여넣으면 날짜와 수신인, 추신이 각 칸에 채워져요."></textarea></label>
 <div class="hint" id="postInfo" role="status"></div>
 <div class="postPair"><label>날짜<select id="postDay">${days.map(n=>'<option value="'+n+'" '+(n===selected?'selected':'')+'>'+dateString(n)+'</option>').join('')}</select></label>
 <label>수신인<input id="postName" required placeholder="{{user}}" value="${esc(form['이름']||'')}"></label></div>
 <label>추신 · 선택<textarea id="postPS" rows="2" placeholder="P.S."></textarea></label>
 <p class="hint">등록한 편지는 이 브라우저에만 보관돼요. 같은 날 여러 통을 담을 수 있어요.</p>
 <button class="primary">${editing?'수정 저장':'봉투에 담기'}</button> ${editing?act('date','취소',original.day):act('copy','OOC 복사')}</form>`);
 const body=$('#postBody');
 const updateInfo=()=>{
  const template=isTemplate(body.value);
  $('#postInfo').textContent=template?'지금 붙여넣은 건 OOC 양식이에요. 채팅방에 보내고 아드리안이 쓴 답장으로 바꿔 주세요.':
   (body.value?'본문 '+body.value.length.toLocaleString()+'자'+($('#postPS').value?' · 추신 '+$('#postPS').value.length.toLocaleString()+'자':''):'');
  $('#postForm .primary').disabled=template;
 };
 body.oninput=$('#postPS').oninput=updateInfo;
 if(editing){
  const draft=cleanLetter(original);
  body.value=draft.body;$('#postName').value=draft.to;$('#postPS').value=draft.ps;
  updateInfo()
 }
 body.onpaste=e=>{
  const raw=e.clipboardData?.getData('text/plain');if(!raw||body.selectionEnd-body.selectionStart!==body.value.length)return;
  if(isTemplate(raw))return;
  const m=parse(raw);if(!m.body)return;
  e.preventDefault();body.value=m.body;
  if(m.day)$('#postDay').value=m.day;
  if(m.to)$('#postName').value=m.to;
  if(!editing||m.ps||m.day||m.to)$('#postPS').value=m.ps;
  updateInfo();
  toast(m.day?'날짜와 내용을 확인해 주세요.':'편지를 받은 날짜를 선택해 주세요.')
 };
 $('#postForm').onsubmit=e=>{
  e.preventDefault();load();
  const m=cleanLetter({id:original?.id??uid(),day:+$('#postDay').value,to:$('#postName').value.trim(),body:body.value.trim(),ps:$('#postPS').value.trim(),seen:original?.seen??false});
  if(!m.to||!m.body)return toast('수신인과 내용을 입력해 주세요.');
  if(isTemplate(m.body))return updateInfo();
  if(!valid(m))return toast('수신인은 80자 이내로 입력해 주세요.');
  if(editing){
   const i=box.findIndex(item=>item.id===m.id);
   if(i<0||['day','to','body','ps'].some(k=>box[i][k]!==original[k]))return toast('다른 탭에서 편지가 변경됐어요. 내용을 복사하고 다시 열어 주세요.');
   m.seen=box[i].seen;box[i]=m;
  }else box.push(m);
  persist();selected=m.day;dayView(m.day,editing?null:m.id);
  if(editing&&!sessionOnly)toast('12월 '+m.day+'일 편지를 수정했어요.')
 }
}
function dayView(d,focus){
 selected=d;const list=on(d);
 if(!list.length)return add(d);
 layout('day',`<section class="postHome"><small>DECEMBER ${two(d)}, 1999</small><h2 class="postTitle" id="heading">For You</h2>
 <p>${list.length}통의 편지 &nbsp; · &nbsp; 봉투를 눌러 열어 보세요.</p>
 ${list.slice().reverse().map(m=>`<div class="postRow"><button data-post="read" data-num="${m.id}" class="sealed ${m.seen?'seen':''}"><span>${m.seen?'읽은 편지':'새 편지'} &nbsp; · &nbsp; No. ${list.indexOf(m)+1}</span><img src="wax.png" alt=""><b>Dear ${esc(m.to)},</b></button>
 ${m!==first?act('edit','수정',m.id,'delPost')+act('remove','삭제',m.id,'delPost'):''}</div>`).join('')}
 ${act('add','이날 편지 추가',d,'primary')} ${act('home','편지함')}</section>`);
 if(focus&&!sessionOnly)toast('12월 '+d+'일에 편지가 도착했어요.')
}
const styles={noto:['노토 명조','BelmontNoto',18,16],serif:['나눔명조','BelmontSerif',18,16],ham:['함렡','BelmontHam',17,16],sans:['고딕체','Pretendard',17,15]};
const preference=read('letter-style',{})||{};
const face=(k,v)=>Object.hasOwn(styles,preference[k])?preference[k]:v;
let main=face('main','noto'),note=face('note','ham');
function options(k,v){
 return '<label>'+k+'<select>'+Object.entries(styles).map(([key,[name]])=>'<option value="'+key+'" '+(key===v?'selected':'')+'>'+name+'</option>').join('')+'</select></label>'
}
function show(m,button){
 const origin=button.getBoundingClientRect();
 if(!m.seen){m.seen=true;persist()}
 m=cleanLetter(m);
 layout('read',`<div class="letter personal">
 <div id="typePick">${options('본문',main)}${options('추신',note)}</div>
 <div class="packet"><div class="lining"></div><div class="stationery">
 <small>BELMONT HERITAGE &nbsp; · &nbsp; DEC ${m.day}, 1999</small>
 <h2 id="heading">Dear ${esc(m.to)},</h2>
 ${m.body.split(/\n\s*\n/).map(p=>'<p>'+esc(p).replaceAll('\n','<br>')+'</p>').join('')}
 <p class="sign">Adrian Belmont</p>${m.ps?'<div class="hint">P.S. '+esc(m.ps).replaceAll('\n','<br>')+'</div>':''}
 </div><div class="pocket" aria-hidden="true"><div class="folds"></div><div class="lap"></div><img src="wax.png" alt=""></div></div>
 <div class="postActions">${act('png','이미지로 저장',m.id,'primary')} ${m.id!==first.id?act('edit','편지 수정',m.id):''} ${act('date','목록',m.day)} ${act('home','편지함')}</div><div id="prints"></div></div>`,true);
 const picks=page.querySelectorAll('#typePick select'),paper=page.querySelector('.stationery');
 function applyType(){
  paper.dataset.font=main;paper.dataset.note=note;
  $('#prints').replaceChildren();
 }
 applyType();
 $('#typePick').onchange=()=>{
  main=picks[0].value;note=picks[1].value;applyType();save('letter-style',{main,note})
 };
 if(!reduced.matches){
  if($('.packet').offsetHeight<innerHeight*1.35)drawLetter(origin);
  else $('.packet').animate([{opacity:0,transform:'translateY(45px)'},{opacity:1,transform:'none'}],{duration:490})
 }
}
function download(blob,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;modal.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='back'&&current==='post'&&view!=='home'){e.stopImmediatePropagation();home();return}
 const cmd=b.dataset.post;if(!cmd)return;
 const n=b.dataset.num,m=all().find(x=>x.id===n);
 if(cmd==='date'&&current==='calendar'){openPage('post');dayView(+n);return}
 if(current!=='post')return;
 switch(cmd){
  case 'date':dayView(+n);break;
  case 'home':home();break;
  case 'guide':instructions();break;
  case 'copy':copy(prompt);break;
  case 'add':add(+n);break;
  case 'edit':if(m&&m!==first)add(m.day,m);break;
  case 'read':if(m)show(m,b);break;
  case 'remove':if(m&&m!==first&&confirm('이 편지 한 통을 삭제할까요?')){load();box=box.filter(x=>x.id!==n);persist();on(selected).length?dayView(selected):home()}break;
  case 'backup':load();download(new Blob([JSON.stringify({format:'belmont-letters-1',letters:box})],{type:'application/json'}),'Belmont-letters-1999.json');break;
  case 'import':$('#postFile').click();break;
  case 'png':if(m)printLetter(cleanLetter(m),b);break;
 }
},true);
window.addEventListener('storage',e=>{if(e.key===storeKey&&!sessionOnly){load();if(modal.open&&current==='post'&&view==='home')home()}});
function splitText(ctx,value,font,width){
 ctx.font=font;
 const result=[],segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('ko',{granularity:'grapheme'}):null;
 for(const line of value.split('\n')){
  let part='';
  for(const word of line.split(/(\s+)/)){
   if(!word)continue;
   if(ctx.measureText(part+word).width<=width){part+=word;continue}
   if(part.trim())result.push(part.trimEnd());part=word.trimStart();
   if(ctx.measureText(part).width>width){
    const chars=segmenter?Array.from(segmenter.segment(part),s=>s.segment):Array.from(part);
    part='';
    for(const c of chars){if(part&&ctx.measureText(part+c).width>width){result.push(part);part=''}part+=c}
   }
  }
  if(part.trim()||!line.trim())result.push(part.trim())
 }
 return result
}
async function printLetter(m,b){
 const target=$('#prints');if(b.disabled)return;b.disabled=true;b.textContent='이미지 준비 중';
 try{
  const loadImg=async src=>{const i=new Image();i.src=src;await i.decode();return i};
  const regular=styles[main][2]+'px '+styles[main][1]+',BelmontNoto,Pretendard,sans-serif',fine=styles[note][3]+'px '+styles[note][1]+',BelmontNoto,Pretendard,sans-serif';
  const [bg,wax]=await Promise.all([loadImg('velvet.jpg'),loadImg('wax.png'),document.fonts.load('54px "Great Vibes"','Dear'),document.fonts.load('17px Pretendard','편지'),document.fonts.load('18px BelmontNoto','편지'),document.fonts.load(regular,'편지'),document.fonts.load(fine,'추신')]);
  if(!target.isConnected||!regular.startsWith(styles[main][2]+'px '+styles[main][1])||!fine.startsWith(styles[note][3]+'px '+styles[note][1]))return;
  const canvas=document.createElement('canvas'),c=canvas.getContext('2d');
  const script='54px "Great Vibes",Pretendard,sans-serif';
  const header=splitText(c,'Dear '+m.to+',',script,395),body=splitText(c,m.body,regular,392),ps=m.ps?splitText(c,'P.S. '+m.ps,fine,366):[];
  // Grow the paper with the text. Reserve space for the signature and footer.
  const pages=[],limit=7600-205-header.length*65-88-48-260;
  let sheet;
  function addLine(key,line,height){
   if(!sheet||sheet.height+height>limit){
    sheet={lines:[],notes:[],height:0};
    pages.push(sheet);
   }
   sheet[key].push(line);sheet.height+=height;
  }
  for(const line of body)addLine('lines',line,line?31:16);
  sheet.signature=true;
  for(const line of ps)addLine('notes',line,26);
  const showPage=(ix,auto)=>{
   const {lines,notes,signature}=pages[ix],last=ix===pages.length-1;
   const h=205+header.length*65+pages[ix].height+(signature?88:0)+(last?0:48)+260;
   const scale=Math.min(3.5,7600/h,Math.sqrt(14000000/(600*h)));
   canvas.width=Math.ceil(600*scale);canvas.height=Math.ceil(h*scale);
   c.scale(scale,scale);c.save();c.translate(600,0);c.rotate(Math.PI/2);c.drawImage(bg,0,0,h,600);c.restore();
   const grad=(x,y,X,Y,...colors)=>{const g=c.createLinearGradient(x,y,X,Y);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g};
   const shade=(blur,y)=>{c.shadowColor='#30140869';c.shadowBlur=blur*scale;c.shadowOffsetY=y*scale};
   const poly=(points,fill)=>{c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.closePath();c.fillStyle=fill;c.fill()};
   const end=h-54;
   shade(14,9);poly([[40,298],[296,43],[304,43],[560,298],[560,end],[40,end]],grad(0,40,0,end,'#fff7e7','#d3c4aa','#efe5d0'));
   shade(10,4);c.fillStyle=grad(74,0,526,0,'#f7f1e6','#fffdf4','#f7efe0');c.fillRect(74,107,452,end-107);shade(0,0);
   c.textAlign='center';c.textBaseline='middle';
   const text=(s,y,font,color='#622625')=>{c.fillStyle=color;c.font=font;c.fillText(s,300,y)};
   c.letterSpacing='1.7px';text('BELMONT HERITAGE   ·   DEC '+m.day+', 1999',150,'13px Georgia,serif','#78242b');c.letterSpacing='0px';
   let y=208;
   for(const s of header){text(s,y,script,'#861729');y+=65}
   for(const s of lines){text(s,y,regular);y+=s?31:16}
   if(signature){
    c.save();c.translate(300,y+33);c.rotate(-.045);c.translate(-300,0);text('Adrian Belmont',0,'45px "Great Vibes"','#841b29');c.restore();
    y+=82
   }
   for(const s of notes){text(s,y,fine,'#78463d');y+=26}
   if(!last)text('To be continued…',y+20,'27px "Great Vibes"');
   shade(4,-1);
   poly([[40,end-230],[300,end-29],[560,end-230],[560,end],[40,end]],grad(40,0,560,0,'#fff8ea','#e3d9c5','#fff8ea'));
   poly([[40,end],[281,end-148],[319,end-148],[560,end]],grad(70,end-130,535,end,'#e5d7be','#fff9ee','#ecdfc8'));
   shade(5,4);c.drawImage(wax,240,end-163,120,123);shade(0,0);
   if(pages.length>1)text((ix+1)+'  /  '+pages.length,h-27,'15px Georgia','#fff2d7');
   const url=canvas.toDataURL('image/png');if(url==='data:,')throw Error();
   target.innerHTML='<p>이미지를 길게 눌러 저장할 수도 있어요.</p>';
   const img=new Image();img.src=url;img.alt='편지 저장용 이미지';
   const a=document.createElement('a');a.href=url;a.download='Adrian-1999-12-'+two(m.day)+'-'+(ix+1)+'.png';a.textContent='PNG 저장'+(pages.length>1?' · '+(ix+1)+' / '+pages.length:'');
   const row=document.createElement('div');row.className='postActions';
   for(const n of [ix-1,ix+1])if(pages[n]){
    const next=document.createElement('button');next.className='plain';next.textContent=n<ix?'이전 장':'다음 장';next.onclick=()=>showPage(n,false);row.append(next)
   }
   target.append(a,row,img);if(auto)a.click();target.scrollIntoView({block:'start'})
  };
  showPage(0,pages.length===1)
 }catch{toast('이미지를 만들 수 없어요. 브라우저에서 다시 시도해 주세요.')}
 finally{b.disabled=false;b.textContent='이미지로 저장'}
}
return {home,badge}
})();
