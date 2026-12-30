(function () {
	'use strict';

	var $ = function (sel, root) { return (root || document).querySelector(sel); };
	var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

	/* ---------- 시공갤러리 ---------- */
	function initGallery(gallery) {
		var info = JSON.parse($('#case_data').textContent);
		var cards = $$('.case_list > li', gallery);
		var buttons = $$('.filter button');
		var view = $('.case_view');
		var productLink = $('.cv_txt a', view);
		var productBase = productLink.getAttribute('href').replace('index.html', '');
		var current;

		function shown() { return cards.filter(function (li) { return !li.hidden; }); }
		function idOf(li) { return $('a', li).hash.slice(1); }

		buttons.forEach(function (btn) {
			btn.addEventListener('click', function () {
				var cat = btn.getAttribute('data-filter');
				buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
				cards.forEach(function (li) { li.hidden = !!cat && li.getAttribute('data-cat') !== cat; });
				$('#filter_status').textContent = btn.textContent + ' 시공사례 ' + shown().length + '건';
			});
		});

		function show(li) {
			var id = idOf(li);
			var img = $('img', li);
			var big = $('img', view);
			current = li;
			big.src = img.src;
			big.alt = img.alt;
			$('.category', view).textContent = $('.txt p', li).textContent;
			$('h2', view).textContent = $('.subject', li).textContent;
			$('.desc', view).textContent = info[id].desc;
			productLink.hidden = !info[id].product;
			productLink.href = productBase + info[id].product + '.html';
			if (!view.open) view.showModal();
			history.replaceState(null, '', '#' + id);
		}

		function move(step) {
			var list = shown();
			show(list[(list.indexOf(current) + step + list.length) % list.length]);
		}

		cards.forEach(function (li) {
			$('a', li).addEventListener('click', function (e) {
				e.preventDefault();
				show(li);
			});
		});
		$('.cv_prev', view).addEventListener('click', function () { move(-1); });
		$('.cv_next', view).addEventListener('click', function () { move(1); });
		$('.cv_close', view).addEventListener('click', function () { view.close(); });
		view.addEventListener('click', function (e) { if (e.target === view) view.close(); });
		view.addEventListener('keydown', function (e) {
			if (e.key === 'ArrowLeft') move(-1);
			if (e.key === 'ArrowRight') move(1);
		});
		view.addEventListener('close', function () {
			history.replaceState(null, '', location.pathname + location.search);
			$('a', current).focus();
		});

		/* gallery.html#case01 처럼 들어오면 해당 사례를 바로 연다 */
		function openFromHash() {
			var li = cards.filter(function (c) { return '#' + idOf(c) === location.hash; })[0];
			if (li) show(li);
		}
		window.addEventListener('hashchange', openFromHash);
		openFromHash();
	}

	/* ---------- 견적문의 ----------
	   서버가 없으므로 입력 내용을 정리해 메일로 보내게 한다.
	   접수 서버가 생기면 submit 처리에서 showResult 대신 전송하도록 바꾸면 된다. */
	function initInquiry(form) {
		var done = $('.inq_done');
		var text = $('#inq_text');
		var status = $('.inq_status');
		var mail = $('#inq_mail');
		var product = $('#f_product');
		var fields = $$('[data-msg]', form);
		var MAILTO_LIMIT = 1900; // 윈도우에서 이보다 긴 mailto 주소는 잘리거나 열리지 않음

		/* 제품 상세에서 넘어온 경우 해당 제품을 선택 */
		var wanted = new URLSearchParams(location.search).get('product');
		if (wanted && $$('option', product).some(function (o) { return o.value === wanted; })) product.value = wanted;

		function check(el) {
			var ok = el.checkValidity() && (el.type === 'checkbox' || el.value.trim() !== '');
			var id = el.id + '_err';
			var err = document.getElementById(id);
			if (ok) {
				if (err) err.remove();
				el.removeAttribute('aria-invalid');
				el.removeAttribute('aria-describedby');
			} else if (!err) {
				err = document.createElement('p');
				err.className = 'err';
				err.id = id;
				err.textContent = el.getAttribute('data-msg');
				(el.type === 'checkbox' ? el.closest('.agree') : el.parentNode).appendChild(err);
				el.setAttribute('aria-invalid', 'true');
				el.setAttribute('aria-describedby', id);
			}
			return ok;
		}

		fields.forEach(function (el) {
			el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', function () {
				if (el.hasAttribute('aria-invalid')) check(el);
			});
		});

		function compose() {
			return $$('input[name], select[name], textarea[name]', form).map(function (el) {
				var value = el.tagName === 'SELECT' ? (el.value && el.options[el.selectedIndex].text) : el.value.trim();
				if (!value) return '';
				return el.tagName === 'TEXTAREA' ? '\n[' + el.name + ']\n' + value : el.name + ': ' + value;
			}).filter(Boolean).join('\n');
		}

		function copy() {
			var fallback = function () {
				text.focus();
				text.select();
				return document.execCommand('copy');
			};
			if (!navigator.clipboard) return Promise.resolve(fallback());
			return navigator.clipboard.writeText(text.value).then(function () { return true; }, fallback);
		}

		form.addEventListener('submit', function (e) {
			e.preventDefault();
			var bad = fields.filter(function (el) { return !check(el); });
			if (bad.length) { bad[0].focus(); return; }
			text.value = compose();
			status.textContent = '';
			form.hidden = true;
			done.hidden = false;
			done.focus();
			done.scrollIntoView({ block: 'center' });
		});

		mail.addEventListener('click', function (e) {
			var base = 'mailto:' + form.getAttribute('data-email') + '?subject=' + encodeURIComponent('[견적문의] ' + $('#f_name').value.trim());
			var full = base + '&body=' + encodeURIComponent(text.value.replace(/\n/g, '\r\n'));
			if (full.length <= MAILTO_LIMIT) {
				mail.href = full;
				status.textContent = '메일 앱에서 보내기를 눌러야 접수됩니다.';
				return;
			}
			/* 내용이 길면 복사해 두고, 메일 본문에 붙여넣도록 안내 */
			e.preventDefault();
			copy().then(function (ok) {
				status.textContent = ok ? '내용이 길어 복사해 두었습니다. 메일 본문에 붙여넣은 뒤 보내주세요.' : '내용이 길어 메일에 담지 못했습니다. 위 내용을 직접 복사해 메일 본문에 붙여넣어 주세요.';
				location.href = base;
			});
		});

		$('#inq_copy').addEventListener('click', function () {
			copy().then(function (ok) {
				status.textContent = ok ? '내용을 복사했습니다.' : '복사하지 못했습니다. 위 내용을 직접 선택해 복사해 주세요.';
			});
		});
		$('#inq_edit').addEventListener('click', function () {
			done.hidden = true;
			form.hidden = false;
			$('#f_name').focus();
		});
	}

	var gallery = $('.gallery');
	var form = $('.inq_form');
	if (gallery) initGallery(gallery);
	if (form) initInquiry(form);
})();
