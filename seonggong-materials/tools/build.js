// src/ 의 틀과 데이터로 정적 HTML을 만듭니다. 사용법: node tools/build.js
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const data = require('../src/data.js');
const { company, menu, categories, products, gallery, performance, history, notice, press } = data;

const read = f => fs.readFileSync(path.join(ROOT, 'src', f), 'utf8').trimEnd();
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const layout = read('layout.html');
const catName = id => categories.find(c => c.id === id).name;
const written = [];

const vars = Object.assign({ addressUrl: encodeURIComponent(company.address) },
	Object.fromEntries(Object.entries(company).map(([k, v]) => [k, esc(v)])));

// {{이름}} 치환. 정의되지 않은 이름이 있으면 빌드를 멈춥니다
function fill(tpl, v) {
	return tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => {
		if (!(k in v)) throw new Error('정의되지 않은 치환 항목: ' + k);
		return v[k];
	});
}

/* ---------- 공통 조각 ---------- */
const sectionUrl = m => m.url || m.items[0][1];

function gnb(section, current) {
	const lis = menu.map(m => {
		const subs = m.items.map(([n, u]) => `<li><a href="{{root}}${u}"${u === current ? ' aria-current="page"' : ''}>${n}</a></li>`).join('\n\t\t\t\t\t\t\t');
		return `<li${m.id === section ? ' class="on"' : ''}>
						<a href="{{root}}${sectionUrl(m)}">${m.name}</a>
						<ul class="depth2">
							${subs}
						</ul>
					</li>`;
	}).join('\n\t\t\t\t\t');
	return `<ul class="depth1">\n\t\t\t\t\t${lis}\n\t\t\t\t</ul>`;
}

const productCards = list => `<ul class="case_list">\n${list.map(p => `	<li>
		<a href="{{root}}product/${p.id}.html">
			<img class="imgs" src="{{root}}assets/img/product/${p.id}.webp" width="295" height="295" loading="lazy" alt="">
			<div class="txt"><p>${catName(p.cat)}</p><b class="subject">${esc(p.name)}</b></div>
		</a>
	</li>`).join('\n')}\n</ul>`;

// 갤러리 카드. 갤러리 페이지에서는 #id로 상세 창이 열립니다
const caseCards = (list, inGallery) => `<ul class="case_list">\n${list.map(c => `	<li${inGallery ? ` data-cat="${c.cat}"` : ''}>
		<a href="${inGallery ? '' : '{{root}}case/gallery.html'}#${c.id}">
			<img class="imgs" src="{{root}}assets/img/${c.id}.webp" width="295" height="295" loading="lazy" alt="${esc(c.alt)}">
			<div class="txt"><p>${c.cat}</p><b class="subject">${esc(c.name)}</b></div>
		</a>
	</li>`).join('\n')}\n</ul>`;

/* ---------- 페이지 출력 ---------- */
function write(file, o) {
	const root = '../'.repeat(file.split('/').length - 1);
	const isMain = file === 'index.html';
	const css = ['swiper', 'common', 'main'].filter(n => isMain || n === 'common').concat(isMain ? [] : 'sub');
	const js = isMain ? ['swiper.min', 'script'] : ['script'].concat(o.js || []);
	const v = Object.assign({}, vars, o.vars, {
		root,
		title: isMain ? `${company.name} | 벽면·바닥·도어·몰딩·시트·가구` : `${esc(o.title)} | ${company.name}`,
		description: esc(o.description),
		logoTag: isMain ? 'h1' : 'div',
		styles: css.map(n => `<link rel="stylesheet" href="${root}assets/css/${n}.css">`).join('\n'),
		scripts: js.map(n => `<script src="${root}assets/js/${n}.js" defer></script>`).join('\n')
	});
	v.gnb = fill(gnb(o.section, o.current || file), v);
	v.main = fill(o.main, v);
	const out = path.join(ROOT, file);
	fs.mkdirSync(path.dirname(out), { recursive: true });
	fs.writeFileSync(out, fill(layout, v) + '\n');
	written.push(file);
}

// 서브 페이지: 상단 배경 + 탭 + 본문
function sub(file, o) {
	const m = menu.find(x => x.id === o.section);
	const current = o.current || file;
	let tabs = o.tabs || m.items;
	if (m.id === 'product') tabs = [['전체', 'product/index.html']].concat(m.items);
	const nav = tabs.length < 2 ? '' : `
	<nav class="sub_top" aria-label="${m.name} 메뉴">
		<ul class="size">
			${tabs.map(([n, u]) => `<li><a href="{{root}}${u}"${u === current ? ' class="on"' + (u === file ? ' aria-current="page"' : '') : ''}>${n}</a></li>`).join('\n\t\t\t')}
		</ul>
	</nav>`;
	const main = `	<div class="sub_visual ${m.id}">
		<p class="sub_name">${m.name}</p>
		<p>${m.desc}</p>
	</div>${nav}
	<div class="sub_con">
		<div class="size">
			${o.heading === false ? '' : `<h1 class="con_title">${esc(o.title)}</h1>`}
${o.main}
		</div>
	</div>${o.after || ''}`;
	write(file, Object.assign({}, o, { main, current }));
}

/* ---------- 메인 ---------- */
write('index.html', {
	description: '성공건축자재는 벽면재, 바닥재, 도어, 몰딩, 시트, 가구까지 공간에 필요한 건축자재를 제공합니다. 제품과 시공사례를 확인하고 견적을 문의하세요.',
	main: read('pages/index.html')
		.replace('{{mainCases}}', caseCards(gallery.slice(0, 4)))
		.replace('{{mainNotices}}', `<ul>\n${notice.slice(0, 3).map(n => `						<li><a href="{{root}}cscenter/${n.id}.html"><span class="subject">${n.top ? '<img src="{{root}}assets/img/ico_top.png" width="43" height="22" alt="중요 공지">' : ''}${esc(n.title)}</span><time datetime="${n.date}">${n.date}</time></a></li>`).join('\n')}\n					</ul>`)
});

/* ---------- 회사소개 ---------- */
sub('company/greeting.html', { section: 'company', title: '인사말', description: '성공건축자재 대표이사 인사말입니다.', main: read('pages/company/greeting.html') });
sub('company/history.html', {
	section: 'company', title: '연혁', description: '성공건축자재가 걸어온 길을 소개합니다.',
	main: `<ol class="history">\n${history.map(([y, list]) => `	<li>
		<h2>${y}</h2>
		<ul>${list.map(([mm, t]) => `<li><b>${mm}월</b>${esc(t)}</li>`).join('')}</ul>
	</li>`).join('\n')}\n</ol>`
});
sub('company/organization.html', { section: 'company', title: '조직도', description: '성공건축자재의 조직 구성을 안내합니다.', main: read('pages/company/organization.html') });
sub('company/location.html', { section: 'company', title: '오시는길', description: '성공건축자재의 위치와 연락처를 안내합니다.', main: read('pages/company/location.html') });

/* ---------- 제품소개 ---------- */
sub('product/index.html', { section: 'product', title: '전체 제품', description: '성공건축자재의 벽면, 바닥, 도어, 몰딩, 시트, 가구 제품을 모두 확인하세요.', main: productCards(products) });
for (const c of categories) {
	const list = products.filter(p => p.cat === c.id);
	sub(`product/${c.id}.html`, { section: 'product', title: c.name, description: `성공건축자재 ${c.name} 제품입니다. ${c.desc}`, main: `<p class="con_desc">${c.desc}</p>\n${productCards(list)}` });

	for (const p of list) {
		const related = gallery.filter(g => g.product === p.id);
		const shown = related.length ? related : gallery.filter(g => g.cat === c.name);
		const others = list.filter(x => x !== p);
		sub(`product/${p.id}.html`, {
			section: 'product', current: `product/${c.id}.html`, title: p.name, heading: false,
			description: `${p.name}. ${p.desc}`,
			main: `<div class="view">
	<img class="view_img" src="{{root}}assets/img/product/${p.id}.webp" width="460" height="460" alt="${esc(p.name)}">
	<div class="info">
		<p class="category">${c.name}</p>
		<h1>${esc(p.name)}</h1>
		<p class="desc">${esc(p.desc)}</p>
		<table class="info_tb">
			<caption class="blind">제품 정보</caption>
			<tbody>
				<tr><th scope="row">소재</th><td>${esc(p.material)}</td></tr>
				<tr><th scope="row">용도</th><td>${esc(p.use)}</td></tr>
				<tr><th scope="row">색상</th><td>${esc(p.color)}</td></tr>
				<tr><th scope="row">규격 및 가격</th><td>견적문의 시 안내해 드립니다</td></tr>
			</tbody>
		</table>
		<div class="view_btns">
			<a class="btn_point" href="{{root}}inquiry/index.html?product=${p.id}">이 제품 견적문의</a>
			<a class="btn_line" href="{{root}}product/${c.id}.html">목록</a>
		</div>
	</div>
</div>
<section class="view_more">
	<h2>${c.name} 다른 제품</h2>
	${productCards(others)}
</section>`,
			after: !shown.length ? '' : `
	<section class="relation_case">
		<div class="size">
			<h2>${related.length ? '이 제품의 시공사례' : c.name + ' 시공사례'}</h2>
			${caseCards(shown)}
			<div class="btns"><a class="btn_line" href="{{root}}case/gallery.html">시공갤러리 전체 보기</a></div>
		</div>
	</section>`
		});
	}
}

/* ---------- 시공사례 ---------- */
sub('case/performance.html', {
	section: 'case', title: '시공실적', description: '성공건축자재의 연도별 시공실적입니다.',
	main: `<table class="board perf">
	<caption class="blind">연도별 시공실적</caption>
	<thead><tr><th scope="col">연도</th><th scope="col">공사명</th><th scope="col">지역</th><th scope="col">시공 분야</th></tr></thead>
	<tbody>
${performance.map(r => `		<tr><td>${r[0]}</td><td class="subject">${esc(r[1])}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('\n')}
	</tbody>
</table>`
});
const galleryCats = [...new Set(gallery.map(g => g.cat))];
sub('case/gallery.html', {
	section: 'case', title: '시공갤러리', description: '바닥, 벽면, 도어, 외관별 시공사례 사진을 확인하세요.', js: ['sub'],
	main: `<div class="filter" role="group" aria-label="시공 분야 선택">
	${['전체'].concat(galleryCats).map((c, i) => `<button type="button" data-filter="${i ? c : ''}" aria-pressed="${!i}">${c}</button>`).join('\n\t')}
</div>
<p class="blind" role="status" id="filter_status"></p>
<div class="gallery">
${caseCards(gallery, true)}
</div>
<dialog class="case_view" aria-labelledby="cv_title">
	<img src="{{root}}assets/img/${gallery[0].id}.webp" width="295" height="295" alt="">
	<div class="cv_txt">
		<p class="category"></p>
		<h2 id="cv_title"></h2>
		<p class="desc"></p>
		<a class="btn_line" href="{{root}}product/index.html">사용한 제품 보기</a>
	</div>
	<button type="button" class="cv_prev"><span class="blind">이전 사례</span></button>
	<button type="button" class="cv_next"><span class="blind">다음 사례</span></button>
	<button type="button" class="cv_close"><span class="blind">닫기</span></button>
</dialog>
<script type="application/json" id="case_data">${JSON.stringify(Object.fromEntries(gallery.map(g => [g.id, { desc: g.desc, product: g.product || '' }]))).replace(/</g, '\\u003c')}</script>`
});

/* ---------- 견적문의 ---------- */
sub('inquiry/index.html', {
	section: 'inquiry', title: '견적문의', description: '필요한 제품과 시공 지역, 면적을 알려주시면 견적을 안내해 드립니다.', js: ['sub'],
	vars: {
		productSelect: `<select id="f_product" name="관심 제품">
			<option value="">선택 안 함</option>
			${categories.map(c => `<optgroup label="${c.name}">${products.filter(p => p.cat === c.id).map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}</optgroup>`).join('\n\t\t\t')}
		</select>`
	},
	main: read('pages/inquiry/index.html')
});

/* ---------- 고객센터 ---------- */
function board(name, title, list, description) {
	const listUrl = `cscenter/${name}.html`;
	sub(listUrl, {
		section: 'cscenter', title, description,
		main: `<table class="board">
	<caption class="blind">${title} 목록</caption>
	<thead><tr><th scope="col">번호</th><th scope="col">제목</th><th scope="col">등록일</th></tr></thead>
	<tbody>
${list.map((n, i) => `		<tr><td>${n.top ? '<img src="{{root}}assets/img/ico_top.png" width="43" height="22" alt="중요 공지">' : list.length - i}</td><td class="subject"><a href="{{root}}cscenter/${n.id}.html">${esc(n.title)}</a></td><td><time datetime="${n.date}">${n.date}</time></td></tr>`).join('\n')}
	</tbody>
</table>`
	});
	list.forEach((n, i) => {
		const link = (x, label) => !x ? '' : `<li><span>${label}</span><a href="{{root}}cscenter/${x.id}.html">${esc(x.title)}</a></li>`;
		sub(`cscenter/${n.id}.html`, {
			section: 'cscenter', current: listUrl, title: n.title, heading: false, description: n.body[0] + ' ' + n.title,
			main: `<article class="post">
	<header><p class="category">${title}</p><h1>${esc(n.title)}</h1><time datetime="${n.date}">${n.date}</time></header>
	<div class="post_body">${n.body.map(t => `<p>${esc(t)}</p>`).join('')}</div>
</article>
<ul class="post_nav">${link(list[i - 1], '이전 글')}${link(list[i + 1], '다음 글')}</ul>
<div class="btns"><a class="btn_line" href="{{root}}${listUrl}">목록</a></div>`
		});
	});
}
board('notice', '성공소식', notice, '성공건축자재의 공지사항과 새 소식입니다.');
board('press', '보도자료', press, '성공건축자재 보도자료입니다.');
sub('cscenter/privacy.html', { section: 'cscenter', title: '개인정보처리방침', description: '성공건축자재 개인정보처리방침입니다.', main: read('pages/cscenter/privacy.html') });

/* ---------- 결과 ---------- */
console.log(`${written.length}개 페이지를 만들었습니다.`);
for (const dir of menu.map(m => m.id)) {
	for (const f of fs.readdirSync(path.join(ROOT, dir))) {
		if (!written.includes(`${dir}/${f}`)) console.warn(`더 이상 쓰이지 않는 파일입니다. 확인 후 지우세요: ${dir}/${f}`);
	}
}
