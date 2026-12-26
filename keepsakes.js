'use strict';
(()=>{
const prompts=[
 "[OOC: 본편을 잠시 멈추고 1999년 뉴욕에서 발행되는 가상의 일요신문 THE SUNDAY POST의 사교면 칼럼 「파크 애비뉴의 창가에서」와 독자 투고란을 작성한다.\n\n■ 작성 원칙\n- 현재 극 중 날짜와 최근 서사를 반영한다. 1999년 미국 상류사회 가십 칼럼 특유의 세련된 문체와 위트, 정중한 독설, 짓궂은 암시를 살린다.\n- 기자는 예의 바른 문장으로 가장 무례한 질문을 던지는 데 능숙하다. 직접적인 비난보다 칭찬을 가장한 풍자, 은근한 비교, 의미심장한 여운을 활용한다.\n- 아드리안과 {{user}}의 관계가 사교계에 알려진 정도에 따라 관심도와 기사 수위를 조절한다.\n- 공개적으로 목격할 수 있었던 사실과 소문을 구분한다. 사적인 대화, 인물의 속마음, 비공개 계약 내용은 알 수 없다.\n- {{user}}의 행동과 발언은 실제 본편에 등장한 것만 사용한다. 두 사람의 과거는 {{user}}가 이미 알게 된 범위까지만 다룬다.\n- 아직 공개적인 접점이 적다면 아드리안 개인의 혼사, 주말 행적, 가족 행사 등을 중심으로 구성하고 {{user}}의 존재를 억지로 노출하지 않는다.\n\n■ 지면 구성\n\n① 사교계 가십 칼럼 1편\n최근 가장 화제가 될 만한 사건 하나를 선정한다. 시선을 사로잡는 헤드라인과 현장 묘사, 목격자의 증언, 사교계의 반응, 기자의 논평을 담는다. 사건의 전말을 시간순으로 나열하기보다 가장 인상적인 장면과 그 사회적 의미에 집중한다. 마지막 문장은 독자의 웃음이나 상상력을 자극하는 재치 있는 문장으로 마무리한다. 전체 출력량의 절반 내외로 작성한다.\n\n② 독자 투고 3편\n명문가의 부모, 사교계 데뷔를 앞둔 영애, 동창, 행사 관계자, 일반 시민, 경쟁 가문, 이웃 주민 등 서로 다른 계층과 이해관계의 독자를 매번 새롭게 선정한다.\n- 환호·악평·질투·약혼설·헛다리 추리·분석·사적인 이해관계를 다양하게 섞는다.\n- 각자의 연령, 교양, 성격, 사회적 지위가 문체에서 드러나야 한다.\n- 기사에 대한 단순 감상을 넘어 독자 개인의 경험, 다른 명문가의 스캔들, 사교계의 관습 등을 자연스럽게 언급한다.\n- 한 명은 현장 관계자나 이웃 등 기사에 미처 실리지 않은 사소한 정황을 직접 목격한 인물로 선정한다.\n- 일부 독자는 익명성을 지키려 애쓰지만 오히려 투고 내용에서 정체가 짐작되기도 한다.\n- 획일적인 찬양이나 비난을 피하고 각자 독립적인 관점을 유지한다.\n\n③ 편집자 주\n가장 흥미로운 투고 하나를 골라 편집자가 정중하고 신랄한 논평을 한두 문장으로 덧붙인다.\n\n■ 출력 규칙\n- 편집자 주까지 한 번의 응답 안에서 반드시 완결한다.\n- 한국어로 작성한다. 현대 인터넷 유행어와 2000년 이후의 문화 요소는 사용하지 않는다.\n- HTML, 마크다운, 코드블록, 별도 해설 없이 아래 양식만 출력한다. 제목에는 기사 헤드라인만 작성한다. 투고 줄은 3회 반복한다.\n- 본편 시간은 경과하지 않으며 신문은 실제 발행되어 등장인물이 읽을 수 있다.\n\n발행일:\n제목:\n칼럼:\n투고: 필명 | 투고 내용\n편집자 주:]",
 "[OOC: 본편을 잠시 멈추고 1999년 뉴욕에서 아드리안 벨몬트가 {{user}}를 위해 직접 녹음한 카세트 한 개의 라벨과 속지, 마지막에 우연히 녹음된 소리만 작성한다. 본편 미반영. 지금 두 사람의 거리와 호칭을 지킨다. {{user}}의 말과 행동은 실제 본편에 나온 것만 쓰고 아직 밝혀지지 않은 과거는 암시로도 누설하지 않는다.\n\n테이프와 각 면에 아드리안이 볼펜으로 적었을 법한 짧은 영문 제목을 붙인다. 작중 날짜까지 실제 발매된 녹음 중 다섯 곡을 고른다. 연도는 그 가수나 연주자의 해당 버전 발매년이다. 확신이 없는 음원은 피한다. 가사를 인용하거나 번역하지 않는다.\n\nA면 세 곡은 건네줄 때 읽어도 좋을 말이다. 첫 곡은 상대의 취향이나 둘만의 농담으로 시작하고 마지막 곡엔 다음에 함께 듣고 싶은 순간을 슬쩍 비친다. B면 두 곡은 혼자 들으려고 녹음했다가 차마 덮어쓰지 못한 곡이다. 혼자 남은 뒤의 사소한 습관이나 앞면에서 짐짓 가볍게 넘긴 말의 뒷이야기가 묻어난다. 관계보다 앞선 고백은 삼간다.\n\n각 곡의 선곡 이유는 아드리안이 직접 적은 한국어 존댓말 두세 문장. 곡을 모르는 사람도 왜 하필 이 곡인지 알 수 있게 노래가 다루는 이야기나 연주의 특징 하나를 최근의 구체적인 순간과 연결한다. 장면 요약이나 막연한 분위기 설명은 피한다. 다섯 곡이 같은 일화를 반복하지 않게 한다. 추천 대목은 귀 기울일 부분을 짧게 짚고 초 단위 시각은 지어내지 않는다. 영어 한마디는 앞의 설명과 다른 농담이나 부탁을 자연스러운 미국식 구어로 쓰고 한국어로 옮긴다.\n\n속지에서 지운 후보 한 곡과 지운 핑계도 쓴다. B2가 끝난 뒤 테이프 잡음과 주변 소리 사이로 녹음 중인 줄 몰랐던 그의 혼잣말이 들린다. 둘만 알아볼 말 한마디로 앞의 선곡 하나가 달리 들리게 한다.\n\n한 응답에서 녹음 끝까지 완결한다. HTML·마크다운·해설 없이 아래 형식으로만 쓴다. 곡은 A1, A2, A3, B1, B2 순서로 한 줄씩 총 5줄. 구분 기호 |는 칸 사이에만 쓴다.\n\n녹음일:\n테이프 제목:\nA면:\nB면:\n곡: A1 | 곡명 | 가수 또는 연주자 | 발매년 | 추천 대목 | 선곡 이유 | 영어 한마디 | 번역\n지운 곡: 곡명과 가수 | 지운 이유\n녹음 배경: 주변 소리와 짧은 정적\n녹음 끝: 영어 혼잣말 | 번역]",
 "[OOC: 본편을 잠시 멈추고 1999년 뉴욕 벨몬트 헤리티지에 아드리안 벨몬트가 올린 지출결의서와 재무팀 노라와의 필담만 작성한다. 본편 시간은 흐르지 않는다. 결의서는 실제로 남되 {{user}}는 보지 못한다. {{user}}가 모르는 과거를 드러내거나 본편에 없는 행동을 시키지 않는다.\n\n최근 장면에서 실제로 돈이 들었을 법한 항목을 날짜순으로 최대 5건 고른다. 근거가 적다면 건수를 줄인다. 작중 결제일에 뉴욕 해당 지점이 이미 영업 중이었다고 확신할 때만 실명을 쓴다. 브랜드 창립과 뉴욕 진출 시기를 구별한다. 불확실하면 ‘렉싱턴 애비뉴의 프랑스 제과점’처럼 위치와 업종만 쓴다. 금액은 1999년 뉴욕 물가에 맞춰 달러로 적는다. 정상적인 업무 비용도 섞는다. 사적인 배려일수록 신청인은 품목과 수량까지 밝히며 지나치게 진지한 업무 용어로 정당화한다.\n\n각 항목 아래 노라와 아드리안이 한 번씩 필담을 주고받는다. 노라는 영수증 시각, 수량, 이동 경로 같은 서류상의 허점 하나를 짚는다. 목격하지 않은 사정은 모른다. 아드리안은 짧고 태연한 답으로 방어하다 자신만 알 법한 상대의 취향을 흘리기도 한다. 둘 다 유능하고 서로의 수법을 잘 안다. 노골적으로 연애를 추궁하는 농담은 반복하지 않는다.\n한 건은 전액 반려, 다른 한 건은 금액은 그대로 두고 사유를 고쳐 승인한다. 마지막에 노라가 앞서 나온 세부 사항을 되짚으며 다음 청구에 적용할 기막히게 구체적인 조건을 한 문장으로 남긴다.\n\n한 응답 안에 최종 의견까지 마친다. 필담만 영어와 한국어 번역을 병기한다. HTML과 마크다운 없이 항목·노라·아드리안 세 줄을 같은 번호로 건마다 반복한다. 수정하지 않은 사유 칸은 -로 둔다. 합계는 쓰지 않는다.\n\n제출일:\n항목: 번호 | 날짜 | 상호 | $0.00 | 원래 사유 | 수정 사유 | 승인 또는 반려\n노라: 번호 | 영어 | 번역\n아드리안: 번호 | 영어 | 번역\n최종 의견:]",
 "[OOC: 본편을 잠시 멈추고 1999년 크리스마스 시즌 아드리안의 벽난로 위에 도착한 카드 네 장과 그가 {{user}}에게 썼지만 부치지 않은 한 장을 작성한다. 본편 미반영. 작중 현재까지 각자 알 수 있는 사실만 쓴다. {{user}}의 행동이나 대답을 지어내지 않고 {{user}}가 모르는 과거는 밝히지 않는다.\n\n가족, 오래된 친구, 동료, 단골 가게나 거래처 등에서 관계가 서로 다른 발신인 네 명을 고른다. 발신인마다 연령, 격식, 호칭, 아드리안을 대하는 태도가 달라야 한다. 각자 자기 삶에서 벌어진 작은 연말 소식이나 그 집만의 전통을 담아 한두 문장으로 인사한다. 카드의 진짜 용건은 추신에 있다. 식탁의 빈자리, 돌려받지 못한 물건, 예약을 바꾼 사정처럼 구체적인 단서로 부탁이나 오해, 짓궂은 호기심을 드러낸다. 모두가 두 사람의 연애 이야기만 하지는 않는다. 한 카드에서 대수롭지 않게 지나간 말이 다른 카드에서 뜻밖의 의미를 얻도록 연결한다.\n\n마지막은 아드리안이 직접 쓴 미발송 카드다. 너무 솔직해서 지운 호칭과 고쳐 쓴 호칭을 나란히 남긴다. 앞선 카드의 사소한 소재 하나를 받아 {{user}}와 보내고 싶은 크리스마스의 평범한 한 장면을 두세 문장으로 제안한다. 그가 왜 부치지 못했는지는 설명하지 않는다. 망설임이 느껴지는 짧은 서명으로 끝낸다.\n\n영어 원문과 말투를 살린 한국어 번역을 함께 쓴다. 추신 칸에는 P.S. 표기를 생략한다. 호칭과 서명은 영어로만 쓴다. HTML·마크다운·해설 없이 아래 형식만 출력한다. 받은 카드 줄은 네 번 반복한다. 한 응답에서 서명까지 완결한다.\n\n날짜:\n받은 카드: 발신인 | 인사 영어 | 번역 | 추신 영어 | 번역\n지운 호칭:\n고친 호칭:\n보내지 않은 카드: 영어 | 번역\n서명:]"
];

const compact={
 2:prompts[2].replace('최대 5건','서로 다른 3건').replace('한 응답 안에 최종 의견까지 마친다.','세 건 모두 필담을 넣는다. 각자 한두 문장씩 자연스럽게 대화하고 마지막 항목에서 앞선 영수증의 단서 하나를 다시 짚는다. 노라의 최종 의견까지 한 응답에 완결한다. 영어와 번역은 줄바꿈 없이 반드시 |로 구분한다.'),
 3:prompts[3].replace('카드 네 장','카드 두 장').replace('네 명','두 명').replace('한두 문장으로 인사한다.', '짧은 한 문장으로 인사한다. 추신도 짧은 한 문장으로 쓴다. 발신인은 이름이나 애칭만 쓴다.').replace('두세 문장으로','두 문장으로').replace('네 번 반복한다.', '두 번 반복한다.')
};
const names=['사교면 스크랩','믹스테이프','지출결의서','크리스마스카드'];
const titles=['The Sunday Post','A Tape for You','Belmont Heritage','On the Mantelpiece'];
const key='belmont-keepsakes-1';
const labels=['발행일 제목 칼럼 투고 익명제보 편집자주','녹음일 테이프제목 곡 A면 B면 지운곡 녹음배경 녹음끝','제출일 항목 노라 아드리안 최종의견','날짜 받은카드 지운호칭 남긴호칭 보내지않은카드 서명'];
const example=[
'발행일: 1999.12.19\n제목: 벨몬트 씨가 두 번 자리를 비운 이유\n칼럼: 첫 번째는 경매 때문이었다. 두 번째는 동반인의 구두 굽이 부러진 직후였다. 돌아온 그의 손에는 숙녀용 슬리퍼 한 켤레가 들려 있었다.\n투고: 어퍼이스트사이드의 어머니 | 제 딸에게는 아직 아무 말도 하지 않았습니다.\n투고: 호텔 직원 | 슬리퍼는 호텔 비품이었습니다. 사이즈를 물으신 건 사흘 전이고요.\n투고: 뉴포트의 이웃 | 저 친구가 사흘씩 준비하는 건 요트 경기뿐인 줄 알았소.\n편집자 주: 구매처를 묻는 전화는 이제 사양합니다.',
"녹음일: 1999.12.04\n테이프 제목: One More Dance\nA면: For Practice\nB면: The Long Way Home\n곡: A1 | Kiss Me | Sixpence None the Richer | 1997 | 첫 후렴 | 춤을 청하겠다고 밤공기며 조명까지 이렇게 공들여 준비하는 노래예요. 나는 기껏해야 거실 러그 하나 말아 놓고 당신한테 신발까지 바꿔 신으라고 했군요. | I owe you a better ballroom. | 다음엔 좀 더 근사한 무도회장으로 모시죠.\n곡: B1 | Iris | Goo Goo Dolls | 1998 | 첫 소절 | 세상 사람들은 몰라도 한 사람만은 자기를 알아줬으면 하는 노래예요. 오늘 내 얘기를 어디까지 해도 될지 고민하다가 결국 코 얘기만 하고 말았네요. | It is a very reliable nose. | 믿음직한 코인 건 맞아요.\n지운 곡: Lovefool | 제목을 가릴 만큼 큰 스티커가 없었습니다.\n녹음 배경: 잠시 잡음이 흐르고 종이 넘기는 소리가 난다.\n녹음 끝: Where did I put that sticker? | 그 스티커 어디 뒀더라?",
'제출일: 1999.12.06\n항목: 1 | 12.04 | Pâtisserie | $18.00 | 신입 사원 교육용 타르트 | 연장근무 간식 | 승인\n항목: 2 | 12.05 | Madison Flowers | $65.00 | 대외 관계 유지 | - | 반려\n노라: 2 | Two dozen roses? | 장미가 두 다스나 필요해요?\n아드리안: 2 | It was a long meeting. | 회의가 길었거든요.\n최종 의견: 다음 회의에는 초대 바랍니다.',
'날짜: 1999.12.24\n받은 카드: Mother | Dinner at seven. | 저녁은 일곱 시다. | Bring her. | 그분도 모셔 오렴.\n받은 카드: Daniel | Happy holidays! | 즐거운 연휴 보내. | I still have the tape. | 그 테이프 아직 나한테 있어.\n받은 카드: Tessa | Merry Christmas! | 메리 크리스마스! | Nora won the bet. | 내기는 노라가 이겼어요.\n받은 카드: The Carlyle | Season’s greetings. | 따뜻한 연말 보내세요. | Your table is ready. | 늘 앉으시는 자리를 준비했습니다.\n지운 호칭: Dear Colleague\n남긴 호칭: My dear,\n보내지 않은 카드: Mother set a place for you at seven. I was wondering if I could have you to myself at six. | 어머니가 일곱 시 식탁에 당신 자리를 마련해 두셨대요. 여섯 시에는 나 혼자 당신을 만나도 될까 해서요.\n서명: Adrian'];
function parse(k,raw){
 const out=Object.create(null),keys=labels[k].split(' ');let last;
 for(let line of raw.split(/\r?\n/)){
  line=line.replace(/\*\*|\\$|^\s*[-•]\s+|^\s*#{1,5}\s*/g,'').trim();
  if(!line||line.startsWith('\x60\x60\x60')||/^---+$/.test(line))continue;
  const pair=line.match(/^([^:：]{1,24})[:：]\s*(.*)$/);
  const field=pair?.[1].replace(/\s+/g,'').replace(/\d+$/,'').replace(/^고친호칭$/,'남긴호칭');
  if(keys.includes(field)){
   last=out[field]??=[];last.push(pair[2].trim())
  }else if(last)last[last.length-1]+='\n'+line;
 }
 const get=a=>out[a]?.join('\n')||'';
 const rows=a=>(out[a]||[]).map(s=>{
  const parts=s.replace(/^\||\|$/g,'').split(/[|｜]|\t+/).map(x=>x.trim());
  if(k===2&&(a==='노라'||a==='아드리안')&&parts.length===2){
   const pair=parts[1].match(/^([\s\S]+?)\n\s*[(（]([\s\S]+)[)）]$/);
   if(pair&&pair[1].trim()&&pair[2].trim())return [parts[0],pair[1].trim(),pair[2].trim()]
  }
  return parts
 });
 const check=(name,count)=>{if(rows(name).some(r=>r.length!==count))throw Error(name+' 줄은 | 기호로 '+count+'칸을 구분해 주세요.')};
 if(!get(keys[0])||!get(keys[1])||(k===0||k===1)&&!get(keys[2]))throw Error('예시처럼 '+keys.slice(0,k<2?3:2).join(', ')+' 항목을 입력해 주세요.');
 if(k===1){
  if(!rows('곡').length)throw Error('곡을 한 줄 이상 넣어 주세요.');
  if(rows('곡').some(r=>![7,8].includes(r.length)))throw Error('곡은 | 기호로 8칸을 구분해 주세요. 예전 7칸 양식도 가능해요.');
  if(rows('곡').some(r=>!/^[AB]\s*\d+$/i.test(r[0])))throw Error('곡 번호는 A1, B1처럼 적어 주세요.');
 }else if(k===2){check('항목',7);check('노라',3);check('아드리안',3)}
 else if(k===3){check('받은카드',5);check('보내지않은카드',2)}
 return {get,rows,date:get(keys[0]),title:k<2?get(keys[1]):names[k]}
}
const valid=r=>r&&typeof r.id==='string'&&/^[\w-]{1,100}$/.test(r.id)&&Number.isInteger(r.k)&&r.k>=0&&r.k<4&&typeof r.raw==='string';
function readAll(){
 const list=JSON.parse(localStorage.getItem(key)||'[]');
 if(!Array.isArray(list)||!list.every(valid))throw Error('보관함을 읽을 수 없어요. 기존 데이터는 그대로 유지됩니다.');
 return list
}
const write=list=>localStorage.setItem(key,JSON.stringify(list));
function download(url,name){
 const a=document.createElement('a');a.href=url;a.download=name;modal.append(a);a.click();a.remove()
}
function button(cmd,title,arg='',main=false){return '<button type="button" class="'+(main?'primary':'plain')+'" data-keep="'+cmd+'" data-arg="'+esc(arg)+'">'+esc(title)+'</button>'}
let editing=null,k=0,source='',part=0,screen='',serial=0;
const title=(en,ko)=>'<h2 id="heading"><i>'+esc(en)+'</i>'+esc(ko)+'</h2>';
function layout(mode,html){
 serial++;screen=mode;current='keepsakes';modal.dataset.kind='keepsakes';
 page.innerHTML=html;$('#back').textContent=mode==='home'?'목차':'기념품';
 if(!modal.open)modal.showModal();modal.scrollTop=0;$('#exit').focus({preventScroll:true})
}
function home(){
 let list=[],notice='';
 try{list=readAll()}catch{notice='브라우저 저장 공간을 확인해 주세요. 미리보기와 이미지 저장은 계속 이용할 수 있어요.'}
 layout('home',title('December Keepsakes','12월의 기념품')+
 '<p>채팅방에 OOC를 보내고 답장을 붙여넣어 보세요. 그날의 이야기를 한 장씩 간직할 수 있어요.</p>'+
 names.map((n,i)=>'<button class="souvenir" data-keep="new" data-arg="'+i+'"><small>0'+(i+1)+'</small><b>'+n+'</b><i>'+titles[i]+'</i></button>').join('')+
 '<h3>내가 모은 기념품 · '+list.length+'</h3>'+
 list.map(r=>{const doc=parse(r.k,r.raw);return '<div class="ksRow">'+button('open',doc.date+' · '+doc.title,r.id)+button('delete','삭제',r.id)+'</div>'}).join('')+
 '<div class="ksTools">'+button('backup','기념품 백업')+button('import','백업 불러오기')+'<input type="file" hidden id="restoreKS" accept=".json"></div>'+
 '<p class="hint">'+(notice||'이 브라우저에만 저장돼요. 백업에는 네 종류의 원문이 들어갑니다. 편지는 편지함에서 따로 백업해 주세요.')+'</p>');
 $('#restoreKS').onchange=async e=>{
  const f=e.target.files[0];if(!f)return;
  try{
   const data=JSON.parse(await f.text());
   if(data.format!==key||!Array.isArray(data.items)||!data.items.every(valid))throw Error();
   const list=readAll(),count=list.length,ids=new Set(list.map(r=>r.id));
   for(const r of data.items){
    parse(r.k,r.raw);
    if(list.some(x=>x.k===r.k&&x.raw===r.raw))continue;
    const id=ids.has(r.id)?crypto.randomUUID():r.id;ids.add(id);list.push({id,k:r.k,raw:r.raw})
   }
   write(list);if(current==='keepsakes'&&screen==='home'){home();toast((list.length-count)+'개를 추가했어요.')}
  }catch{toast('기념품 백업 파일과 브라우저 저장 공간을 확인해 주세요.')}
 }
}
function editor(){
 layout('editor',title(titles[k],names[k])+
 '<div class="ksTools">'+(compact[k]?button('short','짧은 OOC 복사','',true)+button('copy','긴 OOC 복사'):button('copy','OOC 복사','',true))+button('example','짧은 예시 보기')+'</div>'+
 (compact[k]?'<details><summary>짧은 OOC · '+(k===2?'지출 3건 · 건별 필담':'받은 카드 2장 · 미발송 1장')+'</summary><pre class="postText">'+esc(compact[k])+'</pre></details>':'')+
 '<details><summary>'+(compact[k]?(k===2?'긴 OOC · 지출 최대 5건':'긴 OOC · 받은 카드 4장 · 미발송 1장'):'OOC와 입력 형식')+'</summary><pre class="postText">'+esc(prompts[k])+'</pre></details>'+
 '<label for="ksRaw">채팅방에서 받은 답장</label><textarea id="ksRaw" rows="11" placeholder="OOC를 보낸 뒤 답장 전체를 붙여넣으세요."></textarea>'+
 '<div class="ksTools">'+button('preview','미리보기','',true)+button('home','취소')+'</div><p id="ksError" role="alert"></p>');
 $('#ksRaw').value=source
}
async function preview(){
 const doc=parse(k,source),tabs=k===1?['전체','A면','B면']:k===3?['전체',...doc.rows('받은카드').map((_,i)=>'카드 '+(i+1)),...(doc.get('보내지않은카드')?['미발송']:[])]:[];
 if(part>=tabs.length)part=0;
 layout('preview',title(titles[k],names[k])+'<div class="ksTools">'+tabs.map((n,i)=>button('tab',n,i,part===i)).join('')+
 '</div><div id="ksProof">이미지를 만들고 있어요.</div><div class="ksTools">'+button('save',editing?'수정 저장':'보관하기','',true)+button('edit','내용 수정')+button('home','기념품 목록')+'</div>');
 const seq=serial,target=$('#ksProof');
 try{
  await Promise.all(['BelmontNoto','BelmontHam','Pretendard','"Great Vibes"'].map(f=>document.fonts.load('20px '+f)));
  if(seq!==serial||!target.isConnected)return;
  const canvas=draw(k,doc,part),url=canvas.toDataURL('image/png');
  if(url==='data:,')throw Error();
  const img=new Image();img.src=url;img.alt=doc.title;target.replaceChildren(img);
  const save=document.createElement('button');save.className='primary';save.textContent='PNG 저장'+(tabs.length?' · '+tabs[part]:'');
  save.onclick=()=>download(url,'Belmont-'+['Sunday','Tape','Expense','Cards'][k]+'-'+part+'-'+Date.now()+'.png');target.prepend(save)
 }catch{target.textContent='이미지를 만들 수 없어요. 글꼴 파일과 입력 분량을 확인해 주세요.'}
}
$('#souvenirs').onclick=home;
document.addEventListener('click',e=>{
 if(current!=='keepsakes')return;
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='back'&&screen!=='home'){e.stopImmediatePropagation();home();return}
 const action=b.dataset.keep,arg=b.dataset.arg;if(!action)return;
 try{
  switch(action){
   case 'new':k=Number(arg);editing=null;source='';part=0;editor();break;
   case 'home':home();break;
   case 'short':copy(compact[k]);break;
   case 'copy':copy(prompts[k]);break;
   case 'example':if(!$('#ksRaw').value||confirm('입력칸을 예시로 바꿀까요?'))$('#ksRaw').value=example[k];break;
   case 'edit':editor();break;
   case 'preview':source=$('#ksRaw').value.trim();part=0;if(source.includes('[OOC:'))throw Error('OOC 대신 채팅방에서 받은 답장을 넣어 주세요.');parse(k,source);preview();break;
   case 'tab':part=Number(arg);preview();break;
   case 'open':editing=readAll().find(r=>r.id===arg);if(!editing)return home();k=editing.k;source=editing.raw;part=0;preview();break;
   case 'save':{
    const list=readAll(),r={id:editing?.id||crypto.randomUUID(),k,raw:source};
    if(editing){
     const i=list.findIndex(x=>x.id===r.id&&x.raw===editing.raw);
     if(i<0)throw Error('다른 탭에서 변경됐어요. 목록에서 다시 열어 주세요.');
     list[i]=r
    }else list.unshift(r);
    write(list);editing=r;b.textContent='수정 저장';toast('기념품을 보관했어요.');break
   }
   case 'delete':if(confirm('이 기념품을 삭제할까요?')){write(readAll().filter(x=>x.id!==arg));home()}break;
   case 'backup':{
    const url=URL.createObjectURL(new Blob([JSON.stringify({format:key,items:readAll()})],{type:'application/json'}));
    download(url,'Belmont-Keepsakes.json');setTimeout(()=>URL.revokeObjectURL(url),60000);break
   }
   case 'import':$('#restoreKS').click();break
  }
 }catch(error){
  const msg=error.name==='Error'?error.message:'브라우저 저장 공간이 부족하거나 사용할 수 없어요. PNG로 먼저 저장해 주세요.';
  if($('#ksError'))$('#ksError').textContent=msg;else toast(msg)
 }
},true);

// Lay out in logical pixels first so each export follows the length of its text.
function draw(kind,{get,rows,date},tab){
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d'),ops=[];
 const serif='BelmontNoto,serif',pen='BelmontHam,BelmontNoto,serif',sans='Pretendard,sans-serif',script='"Great Vibes",BelmontHam',mono='"Courier New",monospace,Pretendard';
 const wine='#791c32',ink='#342720',gray='#705e54',gold='#ad8146',paper='#fff8e8';
 let y=58;
 function box(x,t,w,h,fill,stroke,r=0){
  ops.push(()=>{c.beginPath();c.roundRect(x,t,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=1.3;c.stroke()}})
 }
 function line(x,t,x2,t2,color=gray,width=1,dash=[]){
  ops.push(()=>{c.beginPath();c.moveTo(x,t);c.lineTo(x2,t2);c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.stroke();c.setLineDash([])})
 }
 function mark(s,x,t,size,font,color=ink,align='center',max=610,angle=0){
  ops.push(()=>{c.save();c.translate(x,t);c.rotate(angle);c.textAlign=align;c.textBaseline='middle';c.font=size+'px '+font;c.fillStyle=color;c.fillText(s,0,0,max);c.restore()})
 }
 function wrap(s,size,font,w){
  c.font=size+'px '+font;
  const result=[];
  for(const p of String(s).split('\n')){
   let row='';
   for(const token of p.split(/(\s+)/)){
    if(c.measureText(row+token).width<=w){row+=token;continue}
    if(row.trim())result.push(row.trimEnd());row='';
    for(const ch of token.trimStart()){
     if(c.measureText(row+ch).width>w){result.push(row);row=''}
     row+=ch
    }
   }
   result.push(row.trim())
  }return result
 }
 function text(s,size=22,font=serif,color=ink,x=64,w=592,center=false,lh=Math.ceil(size*1.55)){
  if(!s||s==='-')return;
  for(const l of wrap(s,size,font,w)){mark(l,center?x+w/2:x,y+lh/2,size,font,color,center?'center':'left',w);y+=lh}
 }
 const mid=(s,size,font,color=ink,w=570)=>text(s,size,font,color,(720-w)/2,w,true);
 function rule(color=gray){line(62,y,658,y,color);y+=16}
 const foot=['SOCIETY   /   MANHATTAN','STEREO   •   C90','FINANCE   /   NEW YORK','CHRISTMAS   •   NEW YORK'][kind];
 if(kind===0){
  mid('THE BELMONT POST     •     SUNDAY EDITION',15,mono);
  y+=6;rule();mark('The Sunday Post',360,y+28,64,'Georgia,serif');y+=76;
  line(60,y,660,y,ink,3);y+=6;rule();mid(date,18,mono);y+=12;
  mid('파크 애비뉴의 창가에서',17,serif,wine);y+=7;
  const title=get('제목').trim().replace(/\s+/g,' ');
  let size=34;
  while(size>29&&wrap(title,size,serif,592).length>2)size--;
  const count=wrap(title,size,serif,592).length;
  let width=592;
  if(count>1){
   c.font=size+'px '+serif;
   let min=Math.ceil(Math.max(...title.split(' ').map(w=>c.measureText(w).width)));
   while(min<width){
    const test=Math.floor((min+width)/2);
    if(wrap(title,size,serif,test).length<=count)width=test;
    else min=test+1
   }
  }
  const clauses=title.split(/(?<=,) /);
  if(count===2&&clauses.length===2&&Math.min(...clauses.map(t=>t.length))>=title.length*.33&&
     clauses.every(t=>wrap(t,29,serif,592).length===1)){
   while(clauses.some(t=>wrap(t,size,serif,592).length>1))size--;
   mid(clauses.join('\n'),size,serif,ink,592)
  }else mid(title,size,serif,ink,width);
  y+=18;
  function compose(value,size,width,font=serif){
  const copy=[];
  c.font=size+'px '+font;
  for(const p of value.trim().split(/\n+/)){
   const chars=Array.from(p.trim());
   for(let start=0;start<chars.length;){
    let end=start+1;
    while(end<chars.length&&c.measureText(chars.slice(start,end+1).join('')).width<=width)end++;
    while(end>start+1&&end<chars.length&&
     (/^[,.:;!?…’”」』〉》)\]]/.test(chars[end])||/^[‘“「『〈《(\[]/.test(chars[end-1])))end--;
    const row=chars.slice(start,end).join('').trimEnd();
    start=end;
    while(start<chars.length&&chars[start]===' ')start++;
    const gap=start===chars.length?0:Math.min(3,(width-c.measureText(row).width)/Math.max(1,Array.from(row).length-1));
    copy.push({row,gap})
   }
  }
  return copy
  }
  function printRow({row,gap},x,t,size,width,color,font=serif){
   if(gap>0&&'letterSpacing' in c)ops.push(()=>{c.save();c.letterSpacing=gap+'px'});
   mark(row,x,t,size,font,color,'left',width);
   if(gap>0&&'letterSpacing' in c)ops.push(()=>c.restore())
  }
  function column(value,size,width=592,color=ink,font=serif){
   const lines=compose(value,size,width,font),lh=Math.ceil(size*1.55);
   for(const l of lines){printRow(l,(720-width)/2,y+lh/2,size,width,color,font);y+=lh}
  }
  const copy=compose(get('칼럼'),20,276),half=Math.ceil(copy.length/2);
  copy.forEach((l,i)=>printRow(l,i<half?64:380,y+16+(i%half)*33,20,276,ink));
  line(360,y,360,y+half*33,'#aa9984');y+=half*33+24;rule();
  text('LETTERS TO THE EDITOR',17,mono,wine);y+=12;
  for(const [author,...msg] of rows('투고')){
   column(author,18,592,wine,sans);column(msg.join('  '),21);y+=12
  }
  if(get('익명제보')){rule();column('익명 제보  /  '+get('익명제보'),19,592,ink,sans)}
  if(get('편집자주')){
   y+=10;
   const note='편집자 주  ·  '+get('편집자주');
   box(62,y,596,compose(note,17,556).length*27+30,'rgba(121,28,50,.025)','#b99b87');
   y+=15;column(note,17,556,wine);y+=15
  }
 }else if(kind===1){
  mid('A Tape for You',52,script,wine);mid(date,17,mono);y+=20;
  for(const side of (tab?[tab===1?'A':'B']:['A','B'])){
   const songs=rows('곡').filter(r=>r[0].toUpperCase().startsWith(side));if(!songs.length)continue;
   box(82,y+6,560,323,'#b3a28f',null,18);box(80,y,560,322,'#302b2b','#171414',17);
   box(103,y+23,514,220,side==='A'?'#f3e6cc':'#e5dfca',null,12);
   for(const x of [94,626])for(const dy of [14,307]){box(x-5,y+dy-5,10,10,'#b7b0a7',null,5);line(x-3,y+dy,x+3,y+dy)}
   mark(side,142,y+58,40,'Georgia',wine);mark(get('테이프제목'),380,y+55,38,pen,wine,'center',420,-.025);
   line(115,y+86,605,y+86);box(103,y+107,514,80,wine);box(172,y+98,376,100,'#211f1c','#aba599',48);
   for(const x of [233,487]){box(x-36,y+112,72,72,'#ede0cc',null,36);box(x-22,y+126,44,44,'#3d3936',null,22);
    for(let a=0;a<6;a++)box(x-4+20*Math.cos(a*Math.PI/3),y+144+20*Math.sin(a*Math.PI/3),8,8,paper)}
   box(294,y+124,132,48,'#b8a490','#8b7759',4);
   for(let j=0;j<11;j++)line(308+10*j,y+139,308+10*j,y+(j%5?151:159),ink);
   mark('NORMAL POSITION     •     TYPE I     /     90 MIN',360,y+221,15,mono);
   box(167,y+266,386,56,'#413d3a','#141313',10);
   for(const x of [208,261,459,512])box(x-8,y+287,16,16,'#181616',null,8);
   y+=355;text('SIDE '+side+'    /    '+(side==='A'?'당신에게 들려주고 싶은 노래':'혼자 듣고 싶은 노래'),19,sans,wine);y+=12;
   if(get(side+'면')){text(get(side+'면'),28,'Georgia,serif',wine);y+=12}
   for(const track of songs){
    const [no,song,artist,year,cue,reason,en,ko]=track.length===7?[...track.slice(0,5),'',...track.slice(5)]:track;
    rule('#c5af90');text(no+'   '+song,25,serif);text(artist+'   ·   '+year+'   /   '+cue,17,sans,gray);
    if(reason){y+=12;text(reason,21,serif)}
    y+=10;text(en,24,'Georgia,serif',wine);text(ko,22,serif);y+=22
   }
  }
  if(tab!==1)for(const key of ['지운곡','녹음끝'])if(get(key)){
   rule();text(key==='지운곡'?'CROSSED OUT':'AFTER THE LAST TRACK',16,mono,wine);
   if(key==='녹음끝'&&get('녹음배경')){text(get('녹음배경'),18,sans,gray);y+=10}
   const [first,...rest]=get(key).split('|').map(s=>s.trim());const start=y;
   text(first,21,'Georgia,serif');if(key==='지운곡')line(62,start+18,62+Math.min(590,c.measureText(first).width),start+13,wine,2);
   text(rest.join('\n'),18,serif,wine);y+=15
  }
 }else if(kind===2){
  text('BELMONT HERITAGE',28,mono);text('EXPENSE REPORT     /     '+date,17,mono,gray);y+=14;
  line(62,y,658,y,ink,3);y+=18;text('지출결의서',34,serif);text('신청인   Adrian Belmont      /      검토   Nora',18,sans,gray);y+=24;
  let sum=0,total=0,ok=true;
  const notes=['노라','아드리안'].flatMap(key=>rows(key).map(([no,en,ko])=>({key,no,en,ko})));
  function annotate(n){const col=n.key==='노라'?'#a8232c':'#243655';text(n.key+'  /  '+n.no,16,sans,col);text(n.en,23,pen,col);text(n.ko,20,pen,col);y+=12;n.shown=true}
  for(const [num,when,shop,cost,before,after,state] of rows('항목')){
   const amount=Number(cost.replace(/[,$\s]/g,''));
   if(!Number.isFinite(amount)||!cost.trim())ok=false;
   else{total+=Math.round(amount*100);if(!/반려/.test(state))sum+=Math.round(amount*100)}
   line(62,y,658,y,gray,1,[4,4]);y+=14;
   mark(num+'   '+when,64,y+14,18,mono,gray,'left',220);mark(cost,650,y+14,23,mono,ink,'right',180);
   y+=36;text(shop,25,serif,ink,64,450);
   const stamp=/반려/.test(state)?'#a22327':'#4f585f';
   box(548,y-36,102,36,null,stamp);mark(state,599,y-18,19,sans,stamp,'center',85,-.06);
   y+=8;const start=y;text(before,20,sans,ink);
   if(after&&after!=='-'){wrap(before,20,sans,592).forEach((row,i)=>line(64,start+18+i*31,64+c.measureText(row).width,start+14+i*31,wine,1.5));text(after,21,pen,wine)}
   y+=14;
   for(const n of notes)if(!n.shown&&n.no===num)annotate(n)
  }
  for(const n of notes)if(!n.shown)annotate(n);
  rule();if(ok)text('청구 합계   $'+(total/100).toFixed(2)+'      승인 합계   $'+(sum/100).toFixed(2),22,sans);
  y+=15;
  if(get('최종의견')){rule();text('노라의 최종 의견',17,sans,wine);text(get('최종의견'),19,serif,wine)}
 }else{
  const cards=rows('받은카드');
  const unsent=cards.length;
  if(get('보내지않은카드'))cards.push(['UNSENT',...rows('보내지않은카드')[0]]);
  mid('On the Mantelpiece',48,script,paper);mid(date,17,mono,paper);y+=24;
  cards.forEach(([from,en,ko,ps,tr],i)=>{
   if(tab&&tab!==i+1)return;
   const top=y,at=ops.length,last=i===unsent;
   const [bg,col]=last?['#fffbf0',wine]:[['#f8ebcf','#7f2935'],['#233045','#ffedcb'],['#f2d8d2','#74232a'],['#e6e6d9','#384133']][i%4];
   y+=43;mid(last?'UNSENT   /   A.B.':from,20,serif,col,510);y+=13;
   if(last){const a=y;mid(get('지운호칭'),24,pen,col,480);if(get('지운호칭'))line(225,a+22,495,a+14,col);mid(get('남긴호칭'),39,script,col,480)}
   y+=10;mid(en,27,'Georgia,serif',col,500);y+=8;mid(ko,20,serif,col,504);y+=28;
   if(last)mid(get('서명'),42,script,col,480);
   else{const clean=v=>(v||'').replace(/^(?:(?:p\.?\s*s\.?|추신)(?=[\s:：]|$)\s*[:：]?\s*)+/i,'');mid(ps?'P.S. '+clean(ps):'',21,'Georgia,serif',col,486);y+=5;mid(clean(tr),18,serif,col,486)}
   y+=44;const foreground=ops.splice(at);
   box(52,top+4,616,y-top,'#2f0715');box(50,top,616,y-top,bg);
   box(63,top+13,590,y-top-26,null,gold);
   if(!last&&i%2===0)box(69,top+19,578,y-top-38,null,gold);
   if(!last)mark('✦',99,top+51,26,serif,col);
   ops.push(...foreground);y+=25
  })
 }
 y+=24;line(65,y,655,y,gold);mark(foot,360,y+28,15,mono,kind===3?paper:gray);
 const h=Math.ceil(y+66),scale=Math.min(3,7900/h,Math.sqrt(14000000/(720*h)));
 if(scale<.65)throw Error();
 canvas.width=Math.ceil(720*scale);canvas.height=Math.ceil(h*scale);
 c.scale(scale,scale);
 const g=c.createLinearGradient(0,0,720,h);
 g.addColorStop(0,['#efe7d6','#f0debf','#f4f2ec','#70172a'][kind]);g.addColorStop(1,['#f9f4e6','#fff6dc','#fffdf5','#330c18'][kind]);
 c.fillStyle=g;c.fillRect(0,0,720,h);c.strokeStyle=gold;c.strokeRect(23,23,674,h-46);
 for(const fn of ops)fn();
 return canvas
}
})();
