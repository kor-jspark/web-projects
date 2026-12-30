(function () {
	'use strict';

	var $ = function (sel, root) { return (root || document).querySelector(sel); };
	var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

	var header = $('#header');
	var gnbItems = $$('.gnb .depth1 > li', header);

	/* ---------- 전체메뉴 (PC) ---------- */
	var allBtn = $('.allmenu', header);
	var allGnb = $('.allgnb', header);

	gnbItems.forEach(function (li) {
		var ul = $('.depth2', li).cloneNode(true);
		ul.removeAttribute('class');
		ul.setAttribute('aria-label', $('a', li).textContent);
		$('.menus', allGnb).appendChild(ul);
	});

	function setAllMenu(open) {
		allGnb.hidden = !open;
		header.classList.toggle('is_all', open);
		allBtn.setAttribute('aria-expanded', String(open));
		$('.blind', allBtn).textContent = open ? '전체메뉴 닫기' : '전체메뉴 열기';
	}

	allBtn.addEventListener('click', function () { setAllMenu(allGnb.hidden); });
	document.addEventListener('click', function (e) {
		if (allGnb.hidden || allBtn.contains(e.target)) return;
		if (!allGnb.contains(e.target) || e.target.closest('a')) setAllMenu(false);
	});

	/* ESC로 닫은 드롭다운은 마우스나 포커스가 다시 움직이면 풀어준다 */
	function clearEsc() { header.classList.remove('is_esc'); }
	gnbItems.forEach(function (li) {
		li.addEventListener('mouseenter', clearEsc);
		li.addEventListener('focusin', clearEsc);
	});

	/* ---------- 모바일 메뉴 ---------- */
	var mOpen = $('.m_open');
	var mDim = $('.m_dim');
	var drawer = $('.m_drawer');
	var behind = [$('.skip'), $('.m_bar'), $('#main'), $('#footer')];

	var mList = document.createElement('ul');
	gnbItems.forEach(function (li, i) {
		var item = document.createElement('li');
		var btn = document.createElement('button');
		var sub = $('.depth2', li).cloneNode(true);

		btn.type = 'button';
		btn.textContent = $('a', li).textContent;
		btn.setAttribute('aria-expanded', 'false');
		btn.setAttribute('aria-controls', 'm_sub' + i);
		sub.removeAttribute('class');
		sub.id = 'm_sub' + i;
		sub.hidden = true;

		/* 현재 메뉴는 펼친 상태로 시작 */
		if (li.classList.contains('on')) {
			sub.hidden = false;
			btn.setAttribute('aria-expanded', 'true');
		}

		btn.addEventListener('click', function () {
			var willOpen = sub.hidden;
			$$('button', mList).forEach(function (other) {
				other.setAttribute('aria-expanded', 'false');
				other.nextElementSibling.hidden = true;
			});
			btn.setAttribute('aria-expanded', String(willOpen));
			sub.hidden = !willOpen;
		});

		item.appendChild(btn);
		item.appendChild(sub);
		mList.appendChild(item);
	});
	$('.m_gnb').appendChild(mList);

	function isDrawerOpen() { return drawer.classList.contains('is_open'); }

	function setDrawer(open, restoreFocus) {
		drawer.classList.toggle('is_open', open);
		drawer.inert = !open;
		mDim.hidden = !open;
		mOpen.setAttribute('aria-expanded', String(open));
		document.body.classList.toggle('is_lock', open);
		behind.forEach(function (el) { el.inert = open; });
		if (open) $('.m_close').focus();
		else if (restoreFocus) mOpen.focus();
	}

	mOpen.addEventListener('click', function () { setDrawer(true); });
	$('.m_close').addEventListener('click', function () { setDrawer(false, true); });
	mDim.addEventListener('click', function () { setDrawer(false, true); });
	drawer.addEventListener('click', function (e) {
		if (e.target.closest('a')) setDrawer(false);
	});

	/* 화면 폭이 바뀌어 헤더가 교체되면 열려 있던 메뉴를 닫는다 */
	window.matchMedia('(max-width:840px)').addListener(function (mq) {
		if (mq.matches) setAllMenu(false);
		else if (isDrawerOpen()) setDrawer(false);
	});

	document.addEventListener('keydown', function (e) {
		if (e.key !== 'Escape') return;
		if (isDrawerOpen()) {
			setDrawer(false, true);
		} else if (!allGnb.hidden) {
			setAllMenu(false);
			allBtn.focus();
		} else {
			header.classList.add('is_esc');
		}
	});

	/* ---------- 슬라이더 ---------- */
	if (typeof Swiper === 'undefined') return;

	var a11y = { prevSlideMessage: '이전 슬라이드', nextSlideMessage: '다음 슬라이드', paginationBulletMessage: '{{index}}번 슬라이드 보기' };
	var reduceMotion = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

	/* loop용 복제 슬라이드는 스크린리더와 탭 이동에서 제외 */
	function hideClones(swiper) {
		$$('.swiper-slide-duplicate', swiper.el).forEach(function (el) {
			el.setAttribute('aria-hidden', 'true');
			if (el.tagName === 'A') el.tabIndex = -1;
		});
	}

	var visualSwiper = new Swiper('.swiper1', {
		loop: true,
		speed: 700,
		a11y: a11y,
		autoplay: reduceMotion ? false : { delay: 5000, disableOnInteraction: false },
		navigation: { nextEl: '.nbt1', prevEl: '.pbt1' },
		pagination: { el: '.visual .swiper-pagination', clickable: true }
	});
	hideClones(visualSwiper);

	if (!reduceMotion) {
		var pauseBtn = $('.visual_pause');
		pauseBtn.hidden = false;
		pauseBtn.addEventListener('click', function () {
			var paused = pauseBtn.classList.toggle('is_paused');
			visualSwiper.autoplay[paused ? 'stop' : 'start']();
			$('.blind', pauseBtn).textContent = paused ? '자동 넘김 시작' : '자동 넘김 정지';
		});
	}

	/* Swiper 4의 breakpoints는 "이 폭 이하" 기준 */
	var productSwiper = new Swiper('.swiper2', {
		loop: true,
		slidesPerView: 5,
		spaceBetween: 30,
		a11y: a11y,
		navigation: { nextEl: '.nbt2', prevEl: '.pbt2' },
		breakpoints: {
			480: { slidesPerView: 1, spaceBetween: 20 },
			840: { slidesPerView: 2, spaceBetween: 20 },
			1200: { slidesPerView: 3, spaceBetween: 24 }
		}
	});
	hideClones(productSwiper);
	productSwiper.on('breakpoint', function () {
		setTimeout(function () { hideClones(productSwiper); }, 0);
	});

	/* 키보드로 화면 밖 제품에 이동하면 그 제품이 보이도록 슬라이드를 맞춘다 */
	productSwiper.el.addEventListener('focusin', function (e) {
		var slide = e.target.closest('.swiper-slide');
		if (!slide || !slide.matches(':focus-visible')) return;
		productSwiper.el.scrollLeft = 0;
		productSwiper.slideToLoop(Number(slide.getAttribute('data-swiper-slide-index')));
	});
})();
