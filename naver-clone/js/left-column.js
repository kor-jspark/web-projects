/* 좌측 메인 컬럼: 상단 배너 · 뉴스스탠드 · MY추천 */
(function () {
  'use strict';

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function mock() { return window.NAVER_MOCK_DATA || {}; }
  function $(sel, root) { return root.querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function chevron(dir) {
    var d = dir === 'left' ? 'M7.5 2 3.5 6l4 4' : 'M4.5 2l4 4-4 4';
    return '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="' + d +
      '" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  /* ───────── 1. 다크에덴R 배너 ───────── */
  function renderAd(slot) {
    var artFallback =
      '<svg class="lc-ad__fallback" viewBox="0 0 196 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="lcSky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8d3a3c"/><stop offset=".55" stop-color="#4a1720"/><stop offset="1" stop-color="#1c0b10"/></linearGradient></defs>' +
      '<rect width="196" height="130" fill="url(#lcSky)"/><circle cx="62" cy="34" r="24" fill="#e7b3a8" opacity=".75"/>' +
      '<path d="M0 130V70l8-22 6 26 10-42 8 46 9-20 7 72z" fill="#1a080c"/>' +
      '<path d="M76 130c2-28 14-44 30-50l-6-18c0-18 8-30 21-30s23 12 22 32l-5 17c18 8 30 24 34 49z" fill="#231418"/>' +
      '<path d="M103 58c-2-18 7-30 19-30 14 0 22 12 20 34l-8-18-6 10-4-12-10 20z" fill="#e8e2df"/>' +
      '<ellipse cx="121" cy="60" rx="10" ry="13" fill="#d9b6a8"/>' +
      '<path d="M98 90l22 18 24-20-8 42h-30z" fill="#6d1f27"/></svg>';

    slot.innerHTML =
      '<div class="lc-card lc-ad">' +
        '<div class="lc-ad__art">' + artFallback +
          '<img src="assets/darkeden-banner.svg" alt="" onerror="this.style.display=\'none\'">' +
        '</div>' +
        '<div class="lc-ad__emblem" aria-hidden="true">' +
          '<svg viewBox="0 0 72 72"><circle cx="36" cy="36" r="36" fill="#0d0b0b"/>' +
          '<g fill="none" stroke="#c4141c" stroke-linecap="round">' +
            '<path d="M29 17C28 30 24 46 18 58" stroke-width="5.5"/>' +
            '<path d="M22 24C34 13 53 14 50 25 48 33 37 37 28 37" stroke-width="5"/>' +
            '<path d="M32 37C40 43 45 54 58 54" stroke-width="6"/>' +
            '<path d="M24 29l-7 3M31 19l-3 40M48 56l12-3" stroke-width="1.4" opacity=".7"/>' +
          '</g></svg>' +
        '</div>' +
        '<div class="lc-ad__text"><strong>다크에덴R 정식 오픈</strong><span>서버 전체가 전장이다</span></div>' +
        '<button type="button" class="lc-ad__btn">다운로드 ' + chevron('right') + '</button>' +
        '<span class="lc-adbadge">AD</span>' +
      '</div>';
  }

  /* ───────── 2. 뉴스스탠드 ───────── */
  // [이름, 로고 스타일 클래스]
  var MAIN_PRESS = [
    ['뉴스타파', 'newstapa'], ['시사IN', 'sisain'], ['OSEN', 'osen'], ['KBS NEWS', 'kbs'], ['YTN', 'ytn'], ['OhmyNews', 'ohmy'],
    ['朝鮮日報', 'chosun'], ['The Korea Herald', 'herald'], ['스포츠조선', 'spochosun'], ['국민일보', 'kmib'], ['뉴시스', 'newsis'], ['문화일보', 'munhwa'],
    ['mydaily', 'mydaily'], ['아이뉴스24', 'inews'], ['한국일보', 'hankook'], ['光州日報', 'gwangju'], ['무등일보', 'mudeung'], ['全南日報', 'jeonnam'],
    ['스포츠투데이', 'stoo'], ['arirang', 'arirang'], ['산업일보', 'kidd'], ['IT Chosun', 'itchosun'], ['독서신문', 'reader'], ['ECONOTIMES', 'econo']
  ];
  var MORE_PAGES = [
    ['연합뉴스', 'MBC', 'SBS', 'JTBC', 'MBN', '채널A', '한겨레', '경향신문', '中央日報', '東亞日報', '서울신문', '세계일보',
      '매일경제', '한국경제', '머니투데이', '서울경제', '아시아경제', '헤럴드경제', '이데일리', '파이낸셜뉴스', '전자신문', '디지털타임스', 'ZDNet Korea', '블로터'],
    ['노컷뉴스', '프레시안', '미디어오늘', '데일리안', '쿠키뉴스', '뉴데일리', '釜山日報', '國際新聞', '매일신문', '영남일보', '대전일보', '중도일보',
      '강원일보', '강원도민일보', '경기일보', '중부일보', '인천일보', '경남신문', '경남도민일보', '전북일보', '제주일보', '한라일보', '충청투데이', '광주매일'],
    ['SPOTV', '스포츠서울', '스포츠경향', '일간스포츠', 'MK스포츠', '텐아시아', '엑스포츠뉴스', 'TV리포트', '톱스타뉴스', '점프볼', '골닷컴', '게임메카',
      '디스이즈게임', '인벤', '헬스조선', '코메디닷컴', '청년의사', '법률신문', '교수신문', '한국대학신문', '농민신문', '환경일보', '과학동아', '여성신문']
  ];
  var CATEGORIES = {
    '엔터': ['OSEN', 'mydaily', '텐아시아', '엑스포츠뉴스', 'TV리포트', '톱스타뉴스', '스타뉴스', '마이데일리', '헤럴드POP', '뉴스엔', '싱글리스트', '디스패치',
      '더팩트', '스포츠월드', 'iMBC연예', 'SBS연예', '씨네21', '맥스무비', '빌보드코리아', '하퍼스바자', '코스모폴리탄', '엘르', 'W Korea', 'GQ Korea'],
    '스포츠': ['스포츠조선', '스포츠투데이', '스포츠서울', '스포츠경향', '일간스포츠', 'MK스포츠', 'SPOTV', '점프볼', '골닷컴', '풋볼리스트', '베스트일레븐', '루키',
      'JTBC GOLF', 'SBS Golf', '마니아타임즈', '인터풋볼', '스포탈코리아', '포포투', 'KBS N', '더게이트', '바스켓코리아', '발리볼코리아', '골프다이제스트', '월간탁구'],
    '게임': ['게임메카', '디스이즈게임', '인벤', '게임동아', '게임조선', '게임포커스', '데일리게임', '경향게임스', '게임톡', '게임뷰', '베타뉴스', '포모스',
      '게임플', '게임샷', '루리웹', '게임어바웃', '데일리e스포츠', '게임인사이트', '더게임스', '게임와이', '게임한국', 'PC사랑', '얼리어답터', '전자신문'],
    '경제': ['매일경제', '한국경제', '머니투데이', '서울경제', '아시아경제', '헤럴드경제', '이데일리', '파이낸셜뉴스', 'ECONOTIMES', '산업일보', '조선비즈', '비즈니스워치',
      '비즈니스포스트', '뉴스토마토', '아주경제', '브릿지경제', '이투데이', '더벨', '인포맥스', '한경비즈니스', '매경이코노미', '포춘코리아', '포브스코리아', '머니S']
  };
  var HEADLINES = [
    '코스피 1.16% 내려 5,177로 올해 마감…연간 상승률 22.9%',
    '李대통령, 검찰총장 후보에 이정현 지명…중수청 1년만 연',
    '새해 첫날 전국 맑고 강추위…서울 아침 영하 11도',
    '올해 수출 역대 최대 전망…반도체가 끌었다',
    '제야의 종 타종 행사에 10만 인파 예상…지하철 연장 운행',
    '내년부터 달라지는 것들…최저임금·육아휴직 확대'
  ];

  var NEWS_TABS = ['언론사편집', '엔터', '스포츠', '게임', '경제'];

  function logoHtml(name, style) {
    var n = esc(name);
    var inner = n;
    switch (style) {
      case 'sisain': inner = '시사<i>i</i><b>N</b>'; break;
      case 'ytn': inner = '<i class="d1"></i><i class="d2"></i>YTN'; break;
      case 'herald': inner = '<i>H</i>The Korea Herald'; break;
      case 'kmib': inner = '국민일보<i></i>'; break;
      case 'newsis': inner = '뉴시스<i></i>'; break;
      case 'mydaily': inner = '<i></i><span><small>마이데일리</small>mydaily</span>'; break;
      case 'inews': inner = '아이뉴스<b>24</b>'; break;
      case 'gwangju': inner = '<i></i>光州日報'; break;
      case 'mudeung': inner = '<i></i><span><small>전남광주 대표 정론지</small>무등일보</span>'; break;
      case 'jeonnam': inner = '全<i>·</i>南日報'; break;
      case 'kidd': inner = '<span><small>THE DAILY INDUSTRY</small>산업일보</span><i></i>'; break;
      case 'itchosun': inner = '<i>IT</i>Chosun'; break;
      case 'reader': inner = '<span><small>책과 삶을 잇는</small>독서신문<em>Reader News</em></span>'; break;
      case 'econo': inner = 'E<small>CONO</small>T<small>IMES</small>'; break;
    }
    return '<span class="lc-logo lc-logo--' + esc(style) + '" title="' + n + '">' + inner + '</span>';
  }

  function hashStyle(name) {
    var h = 0;
    for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
    return 'gen' + (h % 8);
  }
  var KNOWN = {};
  MAIN_PRESS.forEach(function (p) { KNOWN[p[0]] = p[1]; });
  function toPress(item) {
    var name = typeof item === 'string' ? item : (item && item.name);
    return name ? [name, KNOWN[name] || hashStyle(name)] : null;
  }

  // mock-data의 추가 페이지(배열의 배열 또는 1차원 배열)를 24개 단위로 정리
  function extraPages() {
    var raw = mock().newsstandExtraPages;
    if (!Array.isArray(raw) || !raw.length) return MORE_PAGES.map(function (p) { return p.map(toPress); });
    var flat = [];
    raw.forEach(function (x) {
      var list = Array.isArray(x) ? x : (x && (x.items || x.press)) || [x];
      list.forEach(function (y) { var p = toPress(y); if (p) flat.push(p); });
    });
    return [0, 1, 2].map(function (i) {
      var page = flat.slice(i * 24, i * 24 + 24);
      return page.length ? page : MORE_PAGES[i].map(toPress);
    });
  }

  function renderNewsstand(slot) {
    var mockTicker = mock().tickerHeadlines;
    var headlines = Array.isArray(mockTicker) && mockTicker.length ? mockTicker : HEADLINES;
    var state = { tab: '뉴스스탠드', page: 0, view: 'grid', tick: 0, subs: {} };
    var allPages = [MAIN_PRESS].concat(extraPages());

    slot.innerHTML =
      '<div class="lc-card lc-news">' +
        '<div class="lc-news__tabs" role="tablist">' +
          '<button type="button" role="tab" class="lc-tab lc-tab--main is-active" data-tab="뉴스스탠드">뉴스스탠드</button>' +
          '<i class="lc-dot"></i>' +
          NEWS_TABS.map(function (t) {
            return '<button type="button" role="tab" class="lc-tab" data-tab="' + t + '">' + t + '</button>';
          }).join('<i class="lc-slash">/</i>') +
        '</div>' +
        '<div class="lc-news__sub">' +
          '<button type="button" class="lc-sub__all">전체언론사 <i class="lc-caret"></i></button>' +
          '<i class="lc-vbar"></i><span class="lc-sub__src">연합뉴스</span><i class="lc-sub__mid">·</i>' +
          '<div class="lc-ticker"><ul></ul></div>' +
          '<a href="#" class="lc-sub__stand">뉴스스탠드</a><i class="lc-vbar"></i><a href="#" class="lc-sub__home">뉴스홈</a>' +
        '</div>' +
        '<div class="lc-news__body"></div>' +
        '<div class="lc-news__foot">' +
          '<button type="button" class="lc-round" data-move="-1" aria-label="이전 페이지">' + chevron('left') + '</button>' +
          '<span class="lc-more"><b>언론사</b> 더보기 <strong></strong><em></em></span>' +
          '<button type="button" class="lc-round" data-move="1" aria-label="다음 페이지">' + chevron('right') + '</button>' +
          '<div class="lc-views">' +
            '<button type="button" data-view="list" aria-label="리스트형 보기"><svg width="18" height="18" viewBox="0 0 18 18"><path fill="currentColor" d="M1 2h2.5v2.5H1zM6 2.3h11v1.9H6zM1 7.750h2.5v2.5H1zM6 8h11v1.9H6zM1 13.500h2.500V16H1zM6 13.800h11v1.9H6z"/></svg></button>' +
            '<button type="button" data-view="grid" aria-label="그리드형 보기"><svg width="18" height="18" viewBox="0 0 18 18"><path fill="currentColor" d="M1.500 1.500h6.500v6.500H1.500zM10 1.500h6.500v6.500H10zM1.500 10h6.500v6.500H1.500zM10 10h6.500v6.500H10z"/></svg></button>' +
          '</div>' +
        '</div>' +
      '</div>';

    var body = $('.lc-news__body', slot);
    var ticker = $('.lc-ticker ul', slot);

    function currentPages() {
      if (state.tab === '뉴스스탠드') return allPages;
      if (state.tab === '언론사편집') {
        var mine = Object.keys(state.subs).map(toPress);
        var pages = [];
        for (var i = 0; i < mine.length; i += 24) pages.push(mine.slice(i, i + 24));
        return pages.length ? pages : [[]];
      }
      return [CATEGORIES[state.tab].map(toPress)];
    }

    function subButton(name) {
      var on = !!state.subs[name];
      return '<button type="button" class="lc-sub-btn' + (on ? ' is-on' : '') + '" data-sub="' + esc(name) + '" aria-pressed="' + on + '">' +
        (on ? '✓ 구독중' : '+ 구독') + '</button>';
    }

    function renderBody() {
      var pages = currentPages();
      state.page = (state.page + pages.length) % pages.length;
      var list = pages[state.page];
      var html;

      if (state.view === 'list') {
        html = '<div class="lc-list">' + (list.length ? list.map(function (p, i) {
          return '<div class="lc-list__row">' + logoHtml(p[0], p[1]) +
            '<a href="#" data-article="' + esc(p[0]) + '">' + esc(headlines[(i + state.page) % headlines.length]) + '</a>' +
            subButton(p[0]) + '</div>';
        }).join('') : '<p class="lc-empty">구독한 언론사가 없습니다.</p>') + '</div>';
      } else {
        var cells = '';
        for (var i = 0; i < 24; i++) {
          var p = list[i];
          cells += p
            ? '<div class="lc-cell" tabindex="0">' + logoHtml(p[0], p[1]) +
                '<div class="lc-cell__over">' + subButton(p[0]) +
                '<button type="button" class="lc-read-btn" data-article="' + esc(p[0]) + '">기사보기</button></div></div>'
            : '<div class="lc-cell lc-cell--empty">' + (!list.length && i === 8 ? '<span>구독한 언론사가 없어요</span>' : '') + '</div>';
        }
        html = '<div class="lc-grid">' + cells + '</div>';
      }
      body.innerHTML = html;

      $('.lc-more strong', slot).textContent = state.page + 1;
      $('.lc-more em', slot).textContent = '/' + pages.length;
      $all('[data-move]', slot).forEach(function (b) { b.disabled = pages.length < 2; });
      $all('[data-view]', slot).forEach(function (b) {
        var on = b.getAttribute('data-view') === state.view;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on);
      });
    }

    /* 티커 */
    function tickerLines() {
      if (!CATEGORIES[state.tab]) return headlines;
      return [
        '[' + state.tab + '] 올해를 빛낸 10대 뉴스 총정리',
        '[' + state.tab + '] 2026년 결산…가장 많이 본 기사는',
        '[' + state.tab + '] 새해 달라지는 점 한눈에 보기'
      ];
    }
    function resetTicker() {
      state.tick = 0;
      ticker.classList.remove('is-moving');
      ticker.innerHTML = '<li>' + esc(tickerLines()[0]) + '</li>';
    }
    function rollTicker() {
      if (document.hidden) return;
      var lines = tickerLines();
      state.tick = (state.tick + 1) % lines.length;
      ticker.classList.remove('is-moving');
      while (ticker.children.length > 1) ticker.removeChild(ticker.firstChild);
      var li = document.createElement('li');
      li.textContent = lines[state.tick];
      ticker.appendChild(li);
      void ticker.offsetHeight;
      ticker.classList.add('is-moving');
    }

    slot.addEventListener('click', function (e) {
      var t = e.target.closest('button, a');
      if (!t || !slot.contains(t)) return;
      if (t.tagName === 'A') e.preventDefault();

      if (t.hasAttribute('data-tab')) {
        state.tab = t.getAttribute('data-tab');
        state.page = 0;
        $all('[data-tab]', slot).forEach(function (b) {
          b.classList.toggle('is-active', b === t);
          b.setAttribute('aria-selected', b === t);
        });
        resetTicker();
        renderBody();
      } else if (t.hasAttribute('data-move')) {
        state.page += Number(t.getAttribute('data-move'));
        renderBody();
      } else if (t.hasAttribute('data-view')) {
        state.view = t.getAttribute('data-view');
        renderBody();
      } else if (t.hasAttribute('data-sub')) {
        var name = t.getAttribute('data-sub');
        if (state.subs[name]) delete state.subs[name]; else state.subs[name] = true;
        if (state.tab === '언론사편집') { renderBody(); return; }
        var on = !!state.subs[name];
        t.classList.toggle('is-on', on);
        t.setAttribute('aria-pressed', on);
        t.textContent = on ? '✓ 구독중' : '+ 구독';
      } else if (t.hasAttribute('data-article')) {
        toast(t.getAttribute('data-article') + ' 기사 보기는 목업 화면입니다.');
      }
    });

    resetTicker();
    renderBody();
    setInterval(rollTicker, 4000);
  }

  var toastTimer;
  function toast(msg) {
    var el = document.querySelector('.lc-toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'lc-toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 1800);
  }

  /* ───────── 3. MY추천 / 쇼핑 ───────── */
  var SHOP_TABS = ['MY추천', '지금뜨는', 'N+스토어 혜택', '쇼핑라이브'];
  // [상품명, 판매가, 할인율, 이미지 번호]
  var PRODUCTS = [
    ['대용량 실리카겔 제습제 3개입', 12900, 31, 1],
    ['투명 미스트 분무 공병 2종', 8900, 25, 2],
    ['무선 미니 가습기 화이트', 24900, 42, 3],
    ['보습 핸드크림 선물세트', 19800, 18, 4],
    ['스텐 텀블러 머그 세트', 22500, 37, 5],
    ['노이즈캔슬링 무선 이어폰', 39900, 52, 6],
    ['옷장용 습기제거제 대용량', 15900, 22, 1],
    ['여행용 리필 스프레이 용기', 6500, 15, 2],
    ['탁상용 무드등 가습기', 29000, 33, 3],
    ['시어버터 바디 스킨케어', 27600, 28, 4],
    ['보온보냉 손잡이 텀블러', 18900, 40, 5],
    ['초경량 블루투스 이어버드', 32800, 45, 6],
    ['신발장 탈취 제습 용기', 9900, 20, 1]
  ];

  function fromMock(tab) {
    var data = mock().myRecommendItems;
    if (!data) return null;
    var list = Array.isArray(data)
      ? data.filter(function (d) { return d && d.tab === tab; })
      : data[tab] || data[['my', 'trending', 'nplus', 'live'][SHOP_TABS.indexOf(tab)]];
    if (!Array.isArray(list) || !list.length) return null;
    return list.map(function (d, i) {
      var price = d.price;
      var rate = d.discount != null ? d.discount : (d.discountRate != null ? d.discountRate : d.rate);
      return [
        d.title || d.name || '추천 상품',
        price,
        rate == null ? 0 : parseInt(rate, 10) || 0,
        d.image || d.img || ('assets/prod-' + (i % 6 + 1) + '.svg')
      ];
    });
  }

  function productsFor(tabIndex) {
    var list = fromMock(SHOP_TABS[tabIndex]);
    if (list) {
      // 10칸을 채우고 페이지마다 다른 순서가 되도록 내장 상품으로 보강
      return list.concat(PRODUCTS.slice(0, Math.max(0, 13 - list.length)));
    }
    var shift = tabIndex * 3;
    return PRODUCTS.slice(shift).concat(PRODUCTS.slice(0, shift));
  }

  function renderShopping(slot) {
    var state = { tab: 0, page: 0 };
    var TOTAL = 9;

    slot.innerHTML =
      '<div class="lc-card lc-shop">' +
        '<div class="lc-shop__head">' +
          '<div class="lc-shop__tabs" role="tablist">' +
            SHOP_TABS.map(function (t, i) {
              var label = t === 'N+스토어 혜택' ? '<span class="lc-nstore"><b>N+</b>스토어</span> 혜택' : t;
              return '<button type="button" role="tab" class="lc-tab' + (i ? '' : ' lc-tab--main is-active') + '" data-shoptab="' + i + '" aria-label="' + t + '">' + label + '</button>';
            }).join('<i class="lc-slash">/</i>') +
          '</div>' +
          '<span class="lc-pageno"><b>1</b>/' + TOTAL + '</span>' +
          '<div class="lc-pager">' +
            '<button type="button" data-shopmove="-1" aria-label="이전">' + chevron('left') + '</button>' +
            '<button type="button" data-shopmove="1" aria-label="다음">' + chevron('right') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="lc-shop__grid"></div>' +
      '</div>';

    var grid = $('.lc-shop__grid', slot);

    function render() {
      var list = productsFor(state.tab);
      var html = '';
      for (var i = 0; i < 10; i++) {
        var p = list[(state.page * 10 + i) % list.length];
        var src = typeof p[3] === 'number' ? 'assets/prod-' + p[3] + '.svg' : p[3];
        var price = typeof p[1] === 'number' ? p[1].toLocaleString('ko-KR') + '원' : String(p[1] || '').replace(/원?$/, '원');
        html +=
          '<a href="#" class="lc-prod">' +
            '<span class="lc-prod__thumb lc-prod__thumb--' + (i % 5) + '">' +
              '<img src="' + esc(src) + '" alt="" onerror="this.style.display=\'none\'">' +
              (state.tab === 3 ? '<span class="lc-prod__live">LIVE</span>' : '') +
              (state.tab === 2 ? '<span class="lc-prod__plus">N+ 적립</span>' : '') +
            '</span>' +
            '<span class="lc-prod__name">' + esc(p[0]) + '</span>' +
            '<span class="lc-prod__price">' + (p[2] ? '<em>' + p[2] + '%</em>' : '') + '<strong>' + esc(price) + '</strong></span>' +
            '<span class="lc-prod__ship">' + (i % 3 === 0 ? '오늘출발' : '무료배송') + '</span>' +
          '</a>';
      }
      grid.innerHTML = html;
      $('.lc-pageno b', slot).textContent = state.page + 1;
    }

    slot.addEventListener('click', function (e) {
      var t = e.target.closest('button, a');
      if (!t || !slot.contains(t)) return;
      if (t.tagName === 'A') {
        e.preventDefault();
        toast('상품 상세는 목업 화면입니다.');
        return;
      }
      if (t.hasAttribute('data-shoptab')) {
        state.tab = Number(t.getAttribute('data-shoptab'));
        state.page = 0;
        $all('[data-shoptab]', slot).forEach(function (b) {
          b.classList.toggle('is-active', b === t);
          b.setAttribute('aria-selected', b === t);
        });
        render();
      } else if (t.hasAttribute('data-shopmove')) {
        state.page = (state.page + Number(t.getAttribute('data-shopmove')) + TOTAL) % TOTAL;
        render();
      }
    });

    render();
  }

  function init() {
    [['slot-left-ad', renderAd], ['slot-newsstand', renderNewsstand], ['slot-shopping-rec', renderShopping]]
      .forEach(function (pair) {
        var slot = document.getElementById(pair[0]);
        if (slot) pair[1](slot);
      });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
