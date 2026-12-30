/* 우측 사이드바: 프로필 카드 · 거상 광고 · 리워드 배너 · 추천 상품 */
(function () {
  'use strict';

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function chevron(dir, size) {
    var d = dir === 'left' ? 'M7.5 2 3.5 6l4 4' : 'M4.5 2l4 4-4 4';
    var s = size || 12;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 12 12" aria-hidden="true"><path d="' + d +
      '" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  var toastTimer;
  function toast(msg) {
    var el = document.querySelector('.rc-toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'rc-toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 1800);
  }

  /* ───────── 프로필 카드 ───────── */
  function renderProfile(slot) {
    function loggedIn() {
      return '<div class="rc-card rc-profile">' +
        '<div class="rc-profile__top">' +
          '<div class="rc-avatar">' +
            '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="rcAv"><circle cx="32" cy="32" r="32"/></clipPath></defs>' +
              '<g clip-path="url(#rcAv)"><rect width="64" height="64" fill="#e9ebee"/><circle cx="32" cy="26" r="13" fill="#fff"/><path d="M8 66c0-17 10-25 24-25s24 8 24 25z" fill="#fff"/></g>' +
              '<circle cx="32" cy="32" r="31.5" fill="none" stroke="#dfe2e6"/></svg>' +
            '<button type="button" class="rc-gear" data-act="내 정보 설정" aria-label="내 정보 설정">' +
              '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M10 2h4l.6 3 1.6.7 2.6-1.7 2.8 2.8-1.7 2.6.7 1.6 3 .6v4l-3 .6-.7 1.6 1.7 2.6-2.8 2.8-2.6-1.7-1.6.7-.6 3h-4l-.6-3-1.6-.7-2.6 1.7-2.8-2.8 1.7-2.6-.7-1.6-3-.6v-4l3-.6.7-1.6L2.4 6.8 5.200 4l2.600 1.700L9.400 5zM12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z"/></svg>' +
            '</button>' +
          '</div>' +
          '<div class="rc-profile__info">' +
            '<p class="rc-profile__name"><strong>최고의사...</strong> <b>님</b><span>네이버ID</span>' +
              '<svg width="11" height="13" viewBox="0 0 11 13" aria-hidden="true"><path d="M3 6V4a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="#606060" stroke-width="1.5"/><rect x=".5" y="5.5" width="10" height="7" rx="1" fill="#606060"/></svg></p>' +
            '<p class="rc-profile__mail">lastonetime1@naver.com</p>' +
            '<p class="rc-profile__meta">' +
              '<b class="rc-n">N</b><em class="rc-member">멤버십</em>' +
              '<a href="#" data-act="쪽지">쪽지 <strong>0</strong></a><i class="rc-vbar"></i>' +
              '<a href="#" data-act="해피빈"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="7" fill="#03c75a"/><path d="M4 8c0-4 4-5 6-4 0 4-3 7-6 4z" fill="#fff"/></svg>해피빈</a>' +
            '</p>' +
          '</div>' +
          '<button type="button" class="rc-logout" data-auth="out">로그아웃' +
            '<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M7 1.500H1.500v10H7M5 6.500h7M9.500 4 12 6.500 9.500 9" fill="none" stroke="currentColor" stroke-width="1.300"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="rc-quick">' +
          '<a href="#" data-act="메일">메일 <strong>99+</strong></a>' +
          '<a href="#" data-act="카페">카페</a>' +
          '<a href="#" data-act="블로그">블로그 <strong>3</strong></a>' +
          '<a href="#" data-act="페이">페이</a>' +
        '</div>' +
        '<button type="button" class="rc-quick__next" aria-label="더보기">' + chevron('right') + '</button>' +
      '</div>';
    }
    function loggedOut() {
      return '<div class="rc-card rc-profile rc-profile--out">' +
        '<p>네이버를 더 안전하고 편리하게 이용하세요</p>' +
        '<button type="button" class="rc-login" data-auth="in"><b>N</b> 네이버 로그인</button>' +
      '</div>';
    }
    slot.innerHTML = loggedIn();

    var page = 0;
    var QUICK = [
      ['메일 <strong>99+</strong>', '카페', '블로그 <strong>3</strong>', '페이'],
      ['가계부', '캘린더', 'MYBOX', '메모']
    ];
    slot.addEventListener('click', function (e) {
      var t = e.target.closest('button, a');
      if (!t || !slot.contains(t)) return;
      e.preventDefault();
      if (t.hasAttribute('data-auth')) {
        page = 0;
        slot.innerHTML = t.getAttribute('data-auth') === 'out' ? loggedOut() : loggedIn();
      } else if (t.classList.contains('rc-quick__next')) {
        page = 1 - page;
        slot.querySelector('.rc-quick').innerHTML = QUICK[page].map(function (label) {
          return '<a href="#" data-act="' + label.replace(/\s*<.*$/, '') + '">' + label + '</a>';
        }).join('');
      } else if (t.hasAttribute('data-act')) {
        toast(t.getAttribute('data-act') + ' 화면은 목업입니다.');
      }
    });
  }

  /* ───────── 위젯 3종 ───────── */
  var PRODUCTS = [
    { title: '실리카겔 수납 제습제', price: 12900 },
    { title: '입자세이프 공병 미스트', price: 15900 },
    { title: '패드 컨트롤 미니 가습기', price: 28900 },
    { title: '핸드크림 선물세트', price: 19900 },
    { title: '스텐 텀블러 머그', price: 21900 },
    { title: '무선 이어폰 케이스', price: 34900 }
  ].map(function (p, i) { p.image = 'assets/prod-' + (i + 1) + '.svg'; return p; });

  function renderWidgets(slot) {
    var mock = (window.NAVER_MOCK_DATA || {}).lookingForProducts;
    var products = Array.isArray(mock) && mock.length >= 3 ? mock : PRODUCTS;

    slot.innerHTML =
      '<div class="rc-card rc-game">' +
        '<span class="rc-adbadge">AD</span>' +
        '<h2>2026 거상 겨울 업데이트!</h2>' +
        '<a href="#" class="rc-game__body" data-act="거상 업데이트">' +
          '<span class="rc-game__art"><img src="assets/gersang-art.svg" alt="거상 겨울 업데이트" onerror="this.style.display=\'none\'"></span>' +
          '<span class="rc-game__text">또 다른 심연, 신규 던전<br>심연의 숲 업데이트</span>' +
        '</a>' +
        '<a href="#" class="rc-game__bar" data-act="천하제일상 거상">' +
          '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="#4b5f86"/><path d="M4 14l3-8 3 4 3-5 3 9z" fill="#f0c58a"/></svg>' +
          '<strong>천하제일상 거상</strong><span>더 알아보기</span><i>' + chevron('right', 11) + '</i>' +
        '</a>' +
        '<p class="rc-game__note">확률형 아이템 포함</p>' +
      '</div>' +

      '<a href="#" class="rc-reward" data-act="리워드 이벤트">' +
        '<span class="rc-reward__badge"><b>N+</b>스토어</span>' +
        '<strong>올해 마지막 리워드, 놓치지 마세요</strong>' +
        '<span class="rc-reward__goal">목표 달성하면 <b>최대 3만P</b></span>' +
        '<small>* 네이버페이 포인트 지급 · 구매 금액에 따라 리워드 상이 · 상세 적립 조건은 페이지 확인</small>' +
        '<img src="assets/reward-cart.svg" alt="" onerror="this.style.display=\'none\'">' +
      '</a>' +

      '<div class="rc-card rc-look">' +
        '<h2>이런 상품<br>찾고<br>있나요?</h2>' +
        '<div class="rc-look__view"><ul class="rc-look__track">' +
          products.map(function (p) {
            var price = typeof p.price === 'number' ? p.price.toLocaleString('ko-KR') + '원' : p.price;
            return '<li><a href="#" data-act="상품 상세">' +
              '<span class="rc-look__thumb"><img src="' + esc(p.image || p.imagePath) + '" alt="" onerror="this.style.display=\'none\'"></span>' +
              '<span class="rc-look__name">' + esc(p.title || p.name) + '</span>' +
              '<span class="rc-look__price">' + esc(price) + '</span></a></li>';
          }).join('') +
        '</ul></div>' +
        '<button type="button" class="rc-look__nav rc-look__nav--prev" data-move="-1" aria-label="이전 상품">' + chevron('left') + '</button>' +
        '<button type="button" class="rc-look__nav rc-look__nav--next" data-move="1" aria-label="다음 상품">' + chevron('right') + '</button>' +
      '</div>';

    var index = 0;
    var max = Math.max(0, products.length - 3);
    var track = slot.querySelector('.rc-look__track');
    slot.addEventListener('click', function (e) {
      var t = e.target.closest('button, a');
      if (!t || !slot.contains(t)) return;
      e.preventDefault();
      if (t.hasAttribute('data-move')) {
        index += Number(t.getAttribute('data-move'));
        if (index > max) index = 0;
        if (index < 0) index = max;
        track.style.transform = 'translateX(' + (-98 * index) + 'px)';
      } else if (t.hasAttribute('data-act')) {
        toast(t.getAttribute('data-act') + ' 화면은 목업입니다.');
      }
    });
  }

  function init() {
    var profile = document.getElementById('slot-right-profile');
    var widgets = document.getElementById('slot-right-widgets');
    if (profile) renderProfile(profile);
    if (widgets) renderWidgets(widgets);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
