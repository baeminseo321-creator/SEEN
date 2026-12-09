const dayStories = {
  morning: {
    number: '01', kicker: 'YOUR MORNING, MADE EASIER', title: '아침을 준비하는<br />시간부터 가볍게.', text: '냉장고 속 재료와 오늘의 일정을 살펴<br />아침 식사와 외출 준비를 도와줘요.', rows: [['08:00','요거트 볼 추천','냉장고'],['08:10','오늘의 날씨 확인','월패드'],['08:20','셔츠 스팀 케어','스타일러']], progress: '64%'
  },
  afternoon: {
    number: '02', kicker: 'YOUR HOME, ALWAYS IN REACH', title: '집을 비운 순간에도<br />안심할 수 있게.', text: '워치의 활동 리듬과 집 안의 상태를<br />살펴 필요한 케어를 이어줘요.', rows: [['12:30','실내 공기 순환','월패드'],['13:10','냉장 보관 확인','냉장고'],['14:00','컨디션 리포트 전달','워치']], progress: '72%'
  },
  evening: {
    number: '03', kicker: 'A GENTLER END TO YOUR DAY', title: '하루의 끝이 편안하도록<br />집이 먼저 준비해요.', text: '오늘의 컨디션을 살피고 조명과 공기,<br />의류 케어를 저녁 루틴에 맞춰요.', rows: [['19:00','저녁 메뉴 제안','냉장고'],['21:00','포근한 조명 설정','월패드'],['21:30','의류 케어 완료','스타일러']], progress: '88%'
  }
};

const dayTabs = [...document.querySelectorAll('.day-tab')];
const story = document.querySelector('.day-story');

function updateStory(key) {
  const item = dayStories[key];
  if (!item) return;
  story.querySelector('.story-number').innerHTML = `${item.number} <span>/ 03</span>`;
  story.querySelector('.story-kicker').textContent = item.kicker;
  story.querySelector('.story-copy h3').innerHTML = item.title;
  story.querySelector('.story-text').innerHTML = item.text;
  story.querySelectorAll('.routine-line').forEach((row, index) => {
    const [time, label, tag] = item.rows[index];
    row.querySelector('.routine-time').textContent = time;
    row.children[2].textContent = label;
    row.querySelector('.routine-tag').textContent = tag;
  });
  story.querySelector('.routine-progress span').style.width = item.progress;
}

dayTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    dayTabs.forEach((button) => {
      const selected = button === tab;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    updateStory(tab.dataset.day);
  });
});

const outfits = [
  { title: '비즈니스 미팅 룩', description: '단정한 실루엣으로 전문적인 인상을 줘요.', tags: ['10:00 미팅','스팀 리프레시 추천'], jacket: '#dce0e0', pants: '#263449', accent: '#f3f3ee' },
  { title: '가벼운 데일리 룩', description: '움직임이 편안한 소재로 산뜻하게 시작해요.', tags: ['외출 일정','섬세 케어 추천'], jacket: '#d2e4df', pants: '#526b72', accent: '#f5f0e4' },
  { title: '편안한 주말 룩', description: '부드러운 니트와 여유로운 핏을 추천해요.', tags: ['주말 산책','저온 건조 추천'], jacket: '#d9d3e7', pants: '#4a4963', accent: '#ece5d9' },
];
let outfitIndex = 0;

function showOutfit(index) {
  outfitIndex = (index + outfits.length) % outfits.length;
  const outfit = outfits[outfitIndex];
  const card = document.querySelector('.styler-ui');
  card.querySelector('.styler-count b').textContent = String(outfitIndex + 1);
  card.querySelector('.outfit-info h4').textContent = outfit.title;
  card.querySelector('.outfit-info p').textContent = outfit.description;
  card.querySelectorAll('.outfit-tags span').forEach((tag, i) => { tag.textContent = outfit.tags[i]; });
  card.querySelector('.shirt').style.fill = outfit.jacket;
  card.querySelector('.pants').style.fill = outfit.pants;
  card.querySelector('.shirt-collar').style.fill = outfit.accent;
  card.querySelector('.outfit-illustration').setAttribute('aria-label', `${outfit.title} 의상 일러스트`);
  card.querySelectorAll('.outfit-dots span').forEach((dot, i) => {
    dot.classList.toggle('active', i === outfitIndex);
    dot.parentElement.setAttribute('aria-label', `추천 3개 중 ${outfitIndex + 1}번째`);
  });
}

document.querySelector('.carousel-prev').addEventListener('click', () => showOutfit(outfitIndex - 1));
document.querySelector('.carousel-next').addEventListener('click', () => showOutfit(outfitIndex + 1));

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

