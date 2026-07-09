/* 공통 인터랙션: 모바일 햄버거 드로어, 탐색 드롭다운, 검색 */
(function(){
  // ---------- 모바일 드로어 ----------
  const drawer = document.createElement('div');
  drawer.className = 'm-drawer';
  drawer.innerHTML =
    '<div class="m-panel" role="dialog" aria-label="메뉴">' +
      '<button class="m-close" aria-label="닫기">&times;</button>' +
      '<a href="courses.html?cat=초등학교">초등학교 수학</a>' +
      '<a href="courses.html?cat=중학교">중학교 수학</a>' +
      '<a href="courses.html?cat=고등학교">고등학교 수학</a>' +
      '<hr>' +
      '<a href="login.html">로그인</a>' +
      '<a href="signup.html">가입하기</a>' +
      '<a href="#">기부하기</a>' +
    '</div>';
  document.body.appendChild(drawer);
  const openDrawer  = () => drawer.classList.add('open');
  const closeDrawer = () => drawer.classList.remove('open');
  document.querySelectorAll('.hamburger').forEach(h => h.addEventListener('click', openDrawer));
  drawer.addEventListener('click', e => {
    if (e.target === drawer || e.target.classList.contains('m-close')) closeDrawer();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

  // ---------- 탐색 드롭다운 (menu-btn) ----------
  document.querySelectorAll('.menu-btn').forEach(btn => {
    const dd = document.createElement('div');
    dd.className = 'm-dropdown';
    dd.innerHTML =
      '<a href="courses.html?cat=초등학교">초등학교 수학</a>' +
      '<a href="courses.html?cat=중학교">중학교 수학</a>' +
      '<a href="courses.html?cat=고등학교">고등학교 수학</a>';
    btn.style.position = 'relative';
    btn.appendChild(dd);
    btn.addEventListener('click', e => { e.stopPropagation(); dd.classList.toggle('open'); });
    document.addEventListener('click', () => dd.classList.remove('open'));
  });

  // ---------- 검색 ----------
  document.querySelectorAll('.search').forEach(box => {
    const input = box.querySelector('input');
    const go = () => {
      const q = (input && input.value || '').trim();
      location.href = 'courses.html' + (q ? ('?q=' + encodeURIComponent(q)) : '');
    };
    if (input) input.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); go(); }
    });
    const icon = box.querySelector('.search-ic');
    if (icon) { icon.style.cursor = 'pointer'; icon.addEventListener('click', go); }
  });
})();
