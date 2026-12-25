const palette=[['체리','#9e2731'],['전나무','#165a41'],['금빛','#a76b0a'],['겨우살이','#497273'],['자두','#803c63'],['계피','#a94a29']];
const occasions=[[1,'록펠러 트리 점등식'],[6,'메트 갈라 · Rock Style'],[18,'벨몬트 재단 자선무도회'],[24,'턱시도 파크 이브'],[25,'벨몬트 하우스 크리스마스'],[31,'밀레니엄 송년 파티']];
const suggestions=['첫 출근','왈츠 레슨','드레스 피팅','센트럴 파크 산책','본가 정찬','호두까기 인형','5번가 쇼핑','플라자 호텔 티타임','친구와 저녁','스케이트','첫 키스','눈 오는 날 피자','재즈 카바레','야근','선물 교환'];
let journal=read('december99',[]),day=1,tint=0,done=false,editing=-1,backup=null;
const week='일월화수목금토',two=n=>String(n).padStart(2,'0'),dateString=n=>'12월 '+n+'일 ('+week[(n+2)%7]+')';
const days=Array.from({length:31},(_,i)=>i+1);
function calendarView(){
 editing=-1;
 page.innerHTML=`<div id="month"><div class="calhead"><div><small>NEW YORK &nbsp; / &nbsp; 1999</small><h2 id="heading">December</h2></div><div><button id="png" class="primary"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>이미지로 저장</button> <button class="plain" id="wipe">초기화</button></div></div>
 <div id="confirm" hidden>12월 전체 기록을 지울까요? <button id="erase">모두 지우기</button> <button id="cancel">취소</button></div>
 <div class="layout"><div><div id="dates"></div><div class="legend"><span>○ 약속</span><span>✓ 추억</span><span>✦ 주요 일정</span></div>
 <details><summary>주요 일정 후보</summary><p class="hint">원하는 일정만 골라 담으세요. 6일은 실제 메트 갈라, 18일과 크리스마스 가족 모임은 작품 일정이에요.</p><div class="suggest">${occasions.map(([d,s],i)=>'<button data-fixed="'+i+'">12.'+two(d)+' '+s+'</button>').join('')}</div><button id="fill" class="plain">주요 일정 모두 추가</button></details></div>
 <section id="editor"><form id="form99"><div class="editorHead"><label><select id="move" aria-label="일정 날짜">${days.map(d=>'<option value="'+d+'">'+dateString(d)+'</option>').join('')}</select></label><div id="statuses"><button type="button" data-status="0">○ 약속</button><button type="button" data-status="1">✓ 추억</button></div></div><div id="today"></div>
 <input id="event" maxlength="64" aria-label="약속이나 추억" placeholder="내용을 적고 Enter" required autocomplete="off"><div id="colors" aria-label="일정 색상">${palette.map(([name,color],i)=>'<button type="button" data-tint="'+i+'" style="--c:'+color+'" aria-label="'+name+'"></button>').join('')}</div>
 <button id="submit99" class="primary">일정 추가</button> <button type="button" id="stopEdit" hidden>수정 취소</button></form>
 <h3>추천 일정</h3><div class="suggest">${suggestions.map((s,i)=>'<button data-suggest="'+i+'">'+s+'</button>').join('')}</div>
 <p class="hint">날짜를 누르고 입력하세요. 기록을 누르면 날짜·내용·색을 바꿀 수 있어요. 이 브라우저에만 자동 저장돼요.</p></section></div><div id="download"></div></div>`;
 paint();
 $('#form99').onsubmit=e=>{e.preventDefault();let name=$('#event').value.trim();if(!name)return;putEvent(+$('#move').value,name,editing)};
 $('#move').onchange=()=>{if(editing<0){day=+$('#move').value;paint()}};
}
function putEvent(d,name,idx=-1){
 let entry={d,name,tint,done};
 if(idx>=0)journal[idx]=entry;else journal.push(entry);
 tint=(tint+1)%palette.length;choose(d);persist()
}
function choose(d){day=d;editing=-1;$('#event').value='';paint()}
function persist(){save('december99',journal);paint();$('#download').replaceChildren()}
function chip(x,i,large=false){
 let c=palette[x.tint][1];
 return '<span class="chip" style="--c:'+c+'"><button data-edit="'+i+'" title="'+esc(x.name)+'">'+(x.done?'✓ ':'○ ')+esc(x.name)+'</button><button aria-label="'+esc(x.name)+' 삭제" data-del="'+i+'">×</button></span>'
}
function colors(){
 page.querySelectorAll('[data-status]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.status===+done));
 page.querySelectorAll('[data-tint]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tint===tint))
}
function paint(){
 $('#dates').innerHTML=Array.from(week,w=>'<div class="wd">'+w+'</div>').join('')+'<div class="filler"></div>'+days.map(d=>{
 let list=journal.map((x,i)=>x.d===d?chip(x,i):'').join('');
 const mail=typeof Post!=='undefined'?Post.badge(d):'';
 return '<div class="datebox '+(d===day?'selected':'')+'"><button class="day" aria-pressed="'+(d===day)+'" aria-label="'+dateString(d)+'" data-day="'+d+'">'+d+(occasions.some(o=>o[0]===d)?'<i>✦</i>':'')+'</button>'+mail+list+'</div>'
 }).join('')+'<div class="last"></div>';
 $('#move').value=day;
 $('#today').innerHTML=journal.map((x,i)=>x.d===day?chip(x,i,true):'').join('')||'';
 $('#submit99').textContent=editing<0?'일정 추가':'수정 저장';$('#stopEdit').hidden=editing<0;
 $('#wipe').disabled=!journal.length;colors()
}
function fixed(i){
 const [d,name]=occasions[i];if(!journal.some(e=>e.d===d&&e.name===name))journal.push({d,name,tint:i,done:false});
}
page.addEventListener('click',e=>{
 if(current!=='calendar')return;
 let b=e.target.closest('button');if(!b)return;
 let z=b.dataset;
 if(z.day||z.edit!==undefined){
 if(z.day)choose(+z.day);
 else {editing=+z.edit;const x=journal[editing];day=x.d;tint=x.tint;done=x.done;$('#event').value=x.name;paint()}
 if(matchMedia('(max-width:850px)').matches)$('#editor').scrollIntoView({block:'start'});else $('#event').focus()
 }
 if(z.del!==undefined){journal.splice(+z.del,1);choose(day);persist()}
 if(z.tint!==undefined){tint=+z.tint;colors()}
 if(z.status!==undefined){done=!!+z.status;colors()}
 if(z.suggest!==undefined)putEvent(day,suggestions[z.suggest]);
 if(z.fixed!==undefined||b.id==='fill'){
 if(b.id==='fill')occasions.forEach((_,i)=>fixed(i));else fixed(+z.fixed);
 choose(z.fixed!==undefined?occasions[+z.fixed][0]:day);persist();toast('달력에 반영했어요.')
 }
 if(b.id==='stopEdit')choose(day);
 if(b.id==='wipe')$('#confirm').hidden=false;
 if(b.id==='cancel')$('#confirm').hidden=true;
 if(b.id==='erase'){$('#undo99')?.remove();backup=journal;journal=[];choose(1);persist();$('#confirm').hidden=true;$('#download').innerHTML='<button class="plain" id="undo99">초기화 되돌리기</button>';$('#wipe').insertAdjacentElement('afterend',$('#undo99'))}
 if(b.id==='undo99'){journal=[...backup,...journal];backup=null;b.remove();persist()}
 if(b.id==='png')makeImage()
});
function makeImage(){
 const cv=document.createElement('canvas'),c=cv.getContext('2d'),w=224,g=16;
 const font='21px Pretendard,sans-serif';c.font=font;
 const rows=Array.from({length:5},()=>165),cells=days.map(d=>{
 let a=journal.filter(x=>x.d===d).map(x=>{
 let lines=[''];for(let ch of (x.done?'✓ ':'○ ')+x.name){if(c.measureText(lines.at(-1)+ch).width>w-34)lines.push('');lines[lines.length-1]+=ch}
 return {lines,color:palette[x.tint][1]}});
 let i=Math.floor((d+2)/7);rows[i]=Math.max(rows[i],65+a.reduce((n,x)=>n+x.lines.length*29+19,0));return a});
 const h=365+rows.reduce((s,n)=>s+n,0);
 cv.width=1600;cv.height=h;c.fillStyle='#fcfaf7';c.fillRect(0,0,1600,h);
 const print=(txt,x,y,f,color='#661827')=>{c.fillStyle=color;c.font=f;c.fillText(txt,x,y)};
 print('December',36,138,'92px Georgia,serif');print('NEW YORK   /   1999',1310,124,'23px Pretendard,sans-serif');
 c.fillStyle='#956b705c';c.fillRect(g,184,1568,1);
 Array.from('일월화수목금토').forEach((v,i)=>print(v,g+102+w*i,238,'24px Pretendard,sans-serif',i?'#706661':'#873347'));
 let top=267;
 rows.forEach((rh,r)=>{c.fillStyle='#dcd4cf';c.fillRect(g,top,1568,1);for(let col=0;col<7;col++){
 let x=g+col*w,d=r*7+col-2;
 if(!cells[d-1])continue;
 const num=String(d),nf='31px Pretendard,sans-serif';c.font=nf;
 print(num,x+w/2-c.measureText(num).width/2,top+41,nf,col?'#382f30':'#8b3646');
 if(occasions.some(o=>o[0]===d))print('✦',x+w/2+27,top+31,'17px serif','#9b5c58');
 let y=top+50;for(let a of cells[d-1]){let height=a.lines.length*29+11;c.fillStyle=a.color+'2e';c.beginPath();c.roundRect(x+7,y,w-14,height,8);c.fill();a.lines.forEach((line,j)=>print(line,x+16,y+27+j*29,font,'#302620'));y+=height+8}
 }top+=rh});
 c.fillStyle='#dcd4cf';c.fillRect(g,top,1568,1);print('The Belmont Post',37,h-36,'italic 30px Georgia');print('○ 약속      ✓ 추억      ✦ 주요 일정',1280,h-36,font);
 const link=document.createElement('a');link.href=cv.toDataURL('image/png');link.download='Belmont-December-1999.png';link.textContent='PNG 다시 다운로드';const img=new Image;img.src=link.href;img.alt='저장한 12월 달력';$('#download').replaceChildren(link,img);link.click();toast('달력 아래에서도 이미지를 저장할 수 있어요.')
}
