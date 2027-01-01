const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const press=(list,on)=>list.forEach(b=>b.setAttribute('aria-pressed',b===on));

// 첫 화면 피자: 스크롤하면 굴러간다
const pie=$('.pie'),bar=$('.bar'),up=$('#up'),hero=$('.hero');let tick=0;
const onScroll=()=>{tick=0;const y=scrollY,h=hero.offsetHeight;
  if(!calm&&y<h*1.1)pie.style.transform=`rotate(${y*.11}deg)`;
  const v=$('#visit').getBoundingClientRect().top<innerHeight*.6;
  bar.classList.toggle('show',y>h*.8&&!v);up.classList.toggle('show',y>h*.6)};
up.onclick=()=>{scrollTo({top:0});$('.skip').focus({preventScroll:true});$('.skip').blur()};
addEventListener('scroll',()=>{tick||=requestAnimationFrame(onScroll)},{passive:true});onScroll();

// 테라코타 파스타: 도우 뚜껑
const dish=$('#dish'),crack=$('#crack');
const lid=shut=>{dish.classList.toggle('shut',shut);crack.textContent=shut?'도우 열기':'도우 덮기'};
if(!calm){lid(true);new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(()=>lid(false),900)}},{threshold:.65}).observe(dish)}
crack.onclick=()=>lid(!dish.classList.contains('shut'));
const sauce=$$('[data-s]');sauce.forEach(b=>b.onclick=()=>{press(sauce,b);const t=b.dataset.s==='t';
  $('#dt').classList.toggle('on',t);$('#dc').classList.toggle('on',!t);
  $('#sauce').textContent=t?'매콤한 토마토소스. 안 맵게도 됩니다.':'해산물을 넣은 부드러운 크림소스.'});

// 피자 고르기
const pz=$$('.pz'),turn=$('.turn');let [a,b]=[$('#pa'),$('#pb')],rot=0,job=0;b.hidden=false;b.style.opacity=0;
pz.forEach(el=>{const src=`assets/pizza/${el.dataset.k}.webp`;
  el.onpointerenter=()=>{new Image().src=src};
  el.onclick=async()=>{press(pz,el);const id=++job;b.src=src;try{await b.decode()}catch{}
    if(id!==job)return;b.style.opacity=1;a.style.opacity=0;[a,b]=[b,a];if(!calm)turn.style.transform=`rotate(${rot+=50}deg)`}});

// 인원별 조합
const won=n=>n.toLocaleString('ko-KR');
const sets={2:[['리코타치즈 샐러드',19000],['테라코타-T',25000],['마르게리따',21000]],
3:[['스테이크 샐러드',26000],['테라코타-C',25000],['듀에',22000],['풍기 리조또',22000]],
4:[['리코타치즈 샐러드',19000],['살치살 스테이크',58000],['테라코타-T',25000],['리코타 루꼴라',25000],['티라미수',8000,2]],
6:[['스테이크 샐러드',26000],['비스떼까',130000],['테라코타-T',25000],['화이트라구 파스타',24000],['옥수수 감베리',26000],['마르게리타 디 루꼴라',23000],['티라미수',8000,3]]};
const nb=$$('[data-n]');const bill=n=>{let s=0;$('#bill').replaceChildren(...sets[n].map(([m,p,q=1])=>{s+=p*q;const li=document.createElement('li');li.innerHTML=`<span>${m}${q>1?' '+q+'개':''}</span><span>${won(p*q)}</span>`;return li}));
  $('#sum').textContent=won(s)+'원';$('#per').textContent=`1인 약 ${won(Math.round(s/n/100)*100)}원`};
nb.forEach(x=>x.onclick=()=>{press(nb,x);bill(+x.dataset.n)});bill(2);

// 지금 영업 중인지 (한국 시간)
const now=()=>{const d=new Date(Date.now()+324e5),t=d.getUTCHours()*60+d.getUTCMinutes(),w=d.getUTCDay()%6===0,br=w?960:930;
  const s=t<660?'오늘은 11:00에 엽니다':t<br?`지금 영업 중, ${w?'16:00':'15:30'}부터 브레이크타임`:t<1020?'브레이크타임, 17:00에 다시 엽니다':t<1260?'지금 영업 중, 21:00까지':'오늘 영업은 끝났습니다. 내일 11:00에 엽니다';
  const n=$('#now');n.textContent=s;n.hidden=false};now();setInterval(now,6e4);

// 인스타그램 최신 글 3개. index.html의 data-feed에 Behold JSON 주소가 있을 때만, 페이지 아래쪽에 왔을 때 불러온다.
// 주소가 없거나 불러오지 못하면 구역을 숨긴 채로 둔다.
const insta=$('#insta');
const loadPosts=async()=>{try{
  const r=await fetch(insta.dataset.feed);if(!r.ok)return;
  const pic=p=>p.sizes?.medium?.mediaUrl||p.thumbnailUrl||(p.mediaType!=='VIDEO'&&p.mediaUrl);
  const posts=(await r.json()).posts.filter(p=>pic(p)&&/^https:\/\/www\.instagram\.com\//.test(p.permalink)).sort((x,y)=>new Date(y.timestamp)-new Date(x.timestamp)).slice(0,3);
  if(!posts.length)return;
  $('#posts').replaceChildren(...posts.map(p=>{
    const li=document.createElement('li'),a=document.createElement('a'),i=new Image(),t=document.createElement('time'),c=document.createElement('p'),d=new Date(p.timestamp);
    a.href=p.permalink;a.target='_blank';a.rel='noopener';
    i.alt=p.altText||'인스타그램 게시물 사진';i.src=pic(p);i.onerror=()=>{li.remove();if(!$('#posts').children.length)insta.hidden=true};
    t.dateTime=p.timestamp;t.textContent=d.toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'long',day:'numeric'});
    c.textContent=(p.prunedCaption??p.caption??'').trim();a.append(i,t,c);li.append(a);return li}));
  insta.hidden=false}catch{}};
if(insta.dataset.feed)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();loadPosts()}},{rootMargin:'300px'}).observe($('#visit'));

// 전화 버튼: 휴대폰은 바로 전화 연결, PC는 버튼에 번호를 크게 보여주고 누르면 번호를 복사한다
const pc=matchMedia('(hover:hover) and (pointer:fine)');
$$('.call').forEach(el=>{const s=$('span',el),label=s.textContent;let job;
  el.addEventListener('click',async e=>{if(!pc.matches||!navigator.clipboard)return;e.preventDefault();
    try{await navigator.clipboard.writeText('032-822-1113');s.textContent='번호를 복사했어요'}catch{location.href=el.href;return}
    clearTimeout(job);job=setTimeout(()=>s.textContent=label,2200)})});
