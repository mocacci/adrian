const noteLines=["[1999년 뉴욕 즐길 거리]","관계와 날짜, 취향, 최근 사건과 기존 약속에 맞춰 아드리안과 주변 인물도 먼저 초대하거나 약속을 잡는다. 계약 중인 아드리안은 연인 연습이 필요하다는 핑계로 사적인 데이트를 계획하기도 한다. 날짜가 다가오면 초대장·드레스 준비·예약부터 진행한다. 목록 밖의 장소도 자유롭게 창작하고 특별한 일정 사이에 평범한 일상을 섞는다.","사교 행사: 자선무도회, 블랙타이 갈라, 샴페인 리셉션, 소더비·크리스티 경매, 갤러리 오프닝, 회원제 클럽, 본가 정찬과 티타임, 크리스마스 홈파티","식사: Le Cirque 2000·Daniel(프렌치), The Four Seasons Restaurant(비즈니스 점심), 21 Club(유력 인사의 단골집), Russian Tea Room(화려한 정찬), 플라자 호텔 애프터눈 티, 동네 다이너, 늦은 밤 피자, 길거리 핫도그","밤: Rainbow Room(야경·프라이빗 파티), Café Carlyle(재즈 카바레), Swing 46(스윙댄스), Twilo(클럽)","공연·전시: 뉴욕 시티 발레의 호두까기 인형, 메트로폴리탄 오페라, 카네기홀, 브로드웨이, 라디오 시티 크리스마스 쇼, 메트로폴리탄 미술관","겨울 산책: 록펠러 센터 트리와 스케이트, 5번가 쇼윈도, 센트럴 파크","쇼핑: Bergdorf Goodman(버그도프 굿맨), Barneys(바니스), Saks(삭스), Tiffany(티파니), 매디슨 애비뉴 부티크","패션: 이브닝 가운, 실크 슬립 드레스, 파시미나 숄, 캐시미어 코트, 진주, 샤넬 트위드, 펜디 바게트, 에르메스 켈리, 마놀로 블라닉","취미: 왈츠 등 사교댄스, 와인 테이스팅, 첼로, 스쿼시, 테니스, 골프, 승마, 폴로 관람, 세일링","겨울 여행: 턱시도 파크, 애스펀, 팜비치, 생바르텔레미, 생모리츠, 파리","여름 약속: 뉴포트, 햄프턴스","일정 후보: 12/6 메트 갈라(Rock Style), 12/18 벨몬트 재단 자선무도회, 12/24~25 크리스마스와 턱시도 파크 가족 모임, 12/31 밀레니엄 송년 파티"];
function notesView(){
 page.innerHTML='<h2 id="heading"><i>User Notes</i>유저노트 · 1999년 뉴욕 즐길 거리</h2>'+
 '<p>전체를 복사해 유저노트에 붙여 넣거나 필요한 줄만 고르세요. 나중에 /요약을 사용할 때는 이 내용을 지우고 그 자리에 요약을 넣으세요.</p><button class="primary" id="copyNotes">유저노트 전체 복사</button><p class="hint">12월 6일 메트 갈라는 실제 행사예요. 18일 벨몬트 재단 자선무도회와 가족 일정은 작품 속 약속이에요.</p>'+noteLines.slice(1).map((s,i)=>'<div class="row"><p>'+esc(s)+'</p><button class="plain" data-clip="'+(i+1)+'">복사</button></div>').join('')+'<button class="primary" data-open="calendar">12월 달력 열기</button>';
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='copyNotes')copy(noteLines.join('\n'));
 if(b.dataset.clip)copy(noteLines[b.dataset.clip]);
});
function notesSearch(q){
 let result=[];
  noteLines.forEach((n,i)=>{if(norm(n).includes(q))result.push('<button class="found" data-open="notes" data-note="'+i+'"><b>유저노트</b>'+esc(n)+'</button>')});
 return result
}
