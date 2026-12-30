// 사이트 내용 데이터. 수정한 뒤 node tools/build.js 를 실행하면 모든 페이지에 반영됩니다.
// [임시] 표시가 있는 항목은 실제 내용으로 바꿔야 합니다.

exports.company = {
	name: '성공건축자재',
	ceo: '서민구',
	address: '인천시 계양구 동양동', // [임시] 번지까지 넣으면 지도도 정확해집니다
	tel: '02-1234-5678', // [임시]
	fax: '02-1234-5678', // [임시]
	email: 'codro.ceo@codro.it', // [임시] 견적문의 메일을 받을 주소
	bizNo: '123-45-67890' // [임시]
};

// GNB, 전체메뉴, 모바일 메뉴, 서브 탭이 모두 이 목록을 사용합니다
exports.menu = [
	{ id: 'company', name: '회사소개', desc: '최고의 제품과 서비스로 고객만족을 실현합니다', items: [
		['인사말', 'company/greeting.html'],
		['연혁', 'company/history.html'],
		['조직도', 'company/organization.html'],
		['오시는길', 'company/location.html']
	] },
	{ id: 'product', name: '제품소개', url: 'product/index.html', desc: '공간의 시작부터 마감까지, 필요한 자재를 한곳에서', items: [
		['벽면', 'product/wall.html'],
		['바닥', 'product/floor.html'],
		['도어', 'product/door.html'],
		['몰딩', 'product/molding.html'],
		['시트', 'product/sheet.html'],
		['가구', 'product/furniture.html']
	] },
	{ id: 'case', name: '시공사례', desc: '성공건축자재와 함께한 공간을 소개합니다', items: [
		['시공실적', 'case/performance.html'],
		['시공갤러리', 'case/gallery.html']
	] },
	{ id: 'inquiry', name: '견적문의', desc: '필요한 자재와 공간을 알려주시면 안내해 드립니다', items: [
		['견적문의', 'inquiry/index.html']
	] },
	{ id: 'cscenter', name: '고객센터', desc: '성공건축자재의 새로운 소식을 전해드립니다', items: [
		['성공소식', 'cscenter/notice.html'],
		['보도자료', 'cscenter/press.html']
	] }
];

exports.categories = [
	{ id: 'wall', name: '벽면', desc: '공간의 인상을 결정하는 벽면 마감재입니다.' },
	{ id: 'floor', name: '바닥', desc: '매일 밟고 생활하는 바닥을 위한 마감재입니다.' },
	{ id: 'door', name: '도어', desc: '공간을 나누고 이어주는 도어 제품입니다.' },
	{ id: 'molding', name: '몰딩', desc: '벽과 천장, 문틀의 경계를 정돈하는 마감재입니다.' },
	{ id: 'sheet', name: '시트', desc: '표면의 색과 무늬를 바꿔주는 인테리어 시트입니다.' },
	{ id: 'furniture', name: '가구', desc: '마감재와 어울리는 수납과 가구입니다.' }
];

// [임시] 제품명, 설명, 소재, 용도, 색상
// 이미지는 assets/img/product/{id}.webp
exports.products = [
	{ id: 'wall-wood', cat: 'wall', name: '목질벽면재 우드', desc: '나뭇결을 살린 세로 패널로 따뜻한 벽면을 만듭니다.', material: '목질 패널', use: '거실, 로비, 상업공간 벽면', color: '내추럴 베이지' },
	{ id: 'wall-point', cat: 'wall', name: '우드 포인트 벽면재', desc: '밝은 바탕에 우드 포인트를 더해 단조로움을 줄였습니다.', material: '석재 무늬 패널, 우드 포인트', use: '거실 아트월, 응접실', color: '아이보리, 다크 브라운' },
	{ id: 'wall-siding', cat: 'wall', name: '우드 사이딩', desc: '세로로 길게 이어지는 목재 사이딩으로 외벽에 깊이를 더합니다.', material: '목재 사이딩', use: '주택 외벽, 테라스', color: '레드 브라운' },
	{ id: 'floor-herringbone', cat: 'floor', name: '헤링본 우드 바닥재', desc: '사선으로 맞물린 헤링본 배열이 공간에 리듬을 줍니다.', material: '우드 바닥재', use: '주방, 다이닝룸, 카페', color: '다크 브라운' },
	{ id: 'floor-white', cat: 'floor', name: '화이트 우드 바닥재', desc: '밝은 색감으로 공간이 넓고 환해 보입니다.', material: '우드 바닥재', use: '거실, 침실, 사무공간', color: '화이트 오크' },
	{ id: 'floor-brown', cat: 'floor', name: '빈티지 우드 바닥재', desc: '색이 다른 나뭇결을 섞어 자연스러운 바닥을 연출합니다.', material: '우드 바닥재', use: '거실, 매장', color: '그레이 브라운' },
	{ id: 'door-white', cat: 'door', name: '화이트 패널 도어', desc: '패널 장식을 더한 기본형 실내 도어입니다.', material: '도장 마감 도어', use: '침실, 서재', color: '화이트' },
	{ id: 'door-folding', cat: 'door', name: '폴딩 유리 도어', desc: '넓게 열려 실내와 외부 공간을 자연스럽게 이어줍니다.', material: '프레임, 유리', use: '거실, 테라스, 카페', color: '화이트' },
	{ id: 'door-shutter', cat: 'door', name: '셔터 도어', desc: '출입문을 함께 낸 넓은 폭의 셔터형 도어입니다.', material: '금속 패널', use: '창고, 차고, 작업장', color: '네이비' },
	{ id: 'molding-white', cat: 'molding', name: '화이트 문틀 몰딩', desc: '문 둘레를 단정하게 감싸는 클래식 몰딩입니다.', material: '도장 마감 몰딩', use: '문틀, 벽 모서리', color: '화이트' },
	{ id: 'molding-wood', cat: 'molding', name: '우드 라인 몰딩', desc: '천장과 벽의 경계를 우드 라인으로 정리합니다.', material: '우드 몰딩', use: '천장, 경사 지붕, 창틀', color: '라이트 브라운' },
	{ id: 'molding-window', cat: 'molding', name: '라운드 창호 몰딩', desc: '둥근 모서리로 창 주변을 부드럽게 마감합니다.', material: '도장 마감 몰딩', use: '창틀, 개구부', color: '화이트' },
	{ id: 'sheet-triangle', cat: 'sheet', name: '트라이앵글 패턴 시트', desc: '삼각 패턴이 반복되는 포인트 벽 시트입니다.', material: '인테리어 시트', use: '포인트 벽, 매장', color: '그레이 민트' },
	{ id: 'sheet-stone', cat: 'sheet', name: '스톤 패턴 시트', desc: '석재 질감을 표현한 시트입니다.', material: '인테리어 시트', use: '아트월, 로비', color: '라이트 그레이' },
	{ id: 'sheet-green', cat: 'sheet', name: '그린 스트라이프 시트', desc: '세로 줄무늬와 산뜻한 색으로 분위기를 바꿉니다.', material: '인테리어 시트', use: '주방, 아이방', color: '라이트 그린' },
	{ id: 'furniture-closet', cat: 'furniture', name: '우드 붙박이장', desc: '나뭇결 도어와 긴 손잡이로 구성한 붙박이장입니다.', material: '우드 도어', use: '침실, 드레스룸', color: '내추럴 우드' },
	{ id: 'furniture-cabinet', cat: 'furniture', name: '화이트 수납장', desc: '벽면에 맞춰 깔끔하게 정리되는 수납장입니다.', material: '도장 마감 도어', use: '거실, 사무공간', color: '화이트' },
	{ id: 'furniture-sofa', cat: 'furniture', name: '라운지 소파', desc: '낮고 넓은 좌석의 라운지형 소파입니다.', material: '패브릭, 금속 다리', use: '거실, 라운지', color: '샌드 베이지' }
];

// [임시] 시공갤러리. 앞의 4건은 메인에도 표시됩니다. 이미지는 assets/img/{id}.webp
exports.gallery = [
	{ id: 'case01', cat: '바닥', name: '헤링본 우드 바닥재', alt: '헤링본 무늬 우드 바닥을 시공한 다이닝룸', desc: '사선 배열의 우드 바닥으로 다이닝룸에 활기를 더했습니다.', product: 'floor-herringbone' },
	{ id: 'case02', cat: '바닥', name: '화이트 우드 바닥재', alt: '밝은 우드 바닥을 시공한 실내', desc: '밝은 바닥재로 실내를 넓고 환하게 정리했습니다.', product: 'floor-white' },
	{ id: 'case03', cat: '벽면', name: '우드 포인트 벽면재', alt: '우드 포인트를 넣은 밝은 벽면의 거실', desc: '밝은 벽면에 우드 포인트를 넣어 거실의 중심을 잡았습니다.', product: 'wall-point' },
	{ id: 'case04', cat: '벽면', name: '목질벽면재 우드', alt: '목질 벽면재로 마감한 벽과 나무 벤치', desc: '세로 패널로 벽 전체를 마감해 휴식 공간을 만들었습니다.', product: 'wall-wood' },
	{ id: 'case05', cat: '외관', name: '화이트 외벽 단독주택', alt: '흰 외벽과 곡면 창이 있는 단독주택', desc: '흰 외벽과 짙은 색 마감을 대비시킨 주택 외관입니다.' },
	{ id: 'case06', cat: '도어', name: '폴딩 유리 도어 거실', alt: '폴딩 유리 도어와 우드 바닥이 있는 거실', desc: '폴딩 도어로 거실과 마당을 이어 채광을 넓혔습니다.', product: 'door-folding' },
	{ id: 'case07', cat: '외관', name: '공동주택 외벽 마감', alt: '돌출 창이 있는 밝은 벽돌 외벽의 공동주택', desc: '밝은 외벽과 돌출 창으로 입면에 변화를 준 공동주택입니다.' },
	{ id: 'case08', cat: '도어', name: '창고 셔터 도어', alt: '남색 셔터 도어를 설치한 창고 외부', desc: '넓은 폭의 셔터 도어를 창고 출입구에 설치했습니다.', product: 'door-shutter' }
];

// [임시] 시공실적: 연도, 공사명, 지역, 분야
exports.performance = [
	['2018', '○○아파트 거실 벽면 마감', '인천', '벽면, 몰딩'],
	['2018', '○○카페 바닥재 교체', '인천', '바닥'],
	['2018', '○○빌딩 로비 벽면 마감', '서울', '벽면'],
	['2018', '○○주택 실내 도어 교체', '경기', '도어, 몰딩'],
	['2017', '○○학원 강의실 바닥 시공', '인천', '바닥'],
	['2017', '○○의원 대기실 인테리어', '경기', '벽면, 시트'],
	['2017', '○○오피스텔 붙박이장 설치', '서울', '가구'],
	['2017', '○○물류창고 셔터 도어 설치', '인천', '도어'],
	['2016', '○○빌라 전 세대 바닥재 시공', '경기', '바닥, 몰딩'],
	['2016', '○○매장 포인트 벽 시트 시공', '인천', '시트']
];

// [임시] 연혁
exports.history = [
	['2018', [['08', '성공건축자재 홈페이지 오픈'], ['03', '제품 전시 공간 새 단장']]],
	['2017', [['09', '인테리어 시트 제품군 추가'], ['04', '시공 상담 전담 창구 운영 시작']]],
	['2016', [['10', '가구, 몰딩 제품군 추가'], ['02', '물류 창고 이전']]],
	['2015', [['05', '성공건축자재 설립']]]
];

// 성공소식. 앞의 3건은 메인에도 표시됩니다. 첫 번째 글은 원본, 나머지는 [임시]
exports.notice = [
	{ id: 'notice-1', top: true, title: '성공건축자재 홈페이지를 오픈하였습니다.', date: '2018-08-01', body: ['안녕하세요. 성공건축자재입니다.', '제품과 시공사례를 한곳에서 보실 수 있도록 홈페이지를 오픈하였습니다. 벽면, 바닥, 도어, 몰딩, 시트, 가구 제품을 분류별로 확인하실 수 있습니다.', '앞으로도 최고의 제품과 서비스로 보답하겠습니다. 감사합니다.'] },
	{ id: 'notice-2', title: '견적문의 이용 방법을 안내해 드립니다.', date: '2018-08-01', body: ['견적문의 페이지에서 필요한 제품과 시공 지역, 대략적인 면적을 남겨주시면 더 정확하게 안내해 드릴 수 있습니다.', '작성을 마치면 내용이 정리되어 나오며, 메일로 보내주시면 접수됩니다. 급한 문의는 고객센터로 전화해 주세요.'] },
	{ id: 'notice-3', title: '제품별 시공사례를 확인해 보세요.', date: '2018-08-01', body: ['시공갤러리에서 바닥, 벽면, 도어, 외관별로 시공사례를 골라 보실 수 있습니다.', '사진을 누르면 설명과 함께 사용한 제품을 확인하실 수 있습니다.'] },
	{ id: 'notice-4', title: '제품 색상은 화면과 다를 수 있습니다.', date: '2018-08-01', body: ['모니터와 휴대폰 설정에 따라 제품 색상이 실제와 다르게 보일 수 있습니다.', '정확한 색상은 견본으로 확인하신 뒤 결정하시기를 권해드립니다.'] }
];

// [임시] 보도자료
exports.press = [
	{ id: 'press-1', title: '성공건축자재, 제품과 시공사례를 담은 홈페이지 공개', date: '2018-08-01', body: ['성공건축자재가 건축자재 제품과 시공사례를 소개하는 홈페이지를 공개했다.', '홈페이지에서는 여섯 가지 제품군과 공간별 시공사례를 살펴보고 견적을 문의할 수 있다.'] },
	{ id: 'press-2', title: '성공건축자재, 우드 마감재 제품군 소개', date: '2018-08-01', body: ['성공건축자재가 벽면과 바닥에 쓰이는 우드 마감재 제품군을 소개했다.', '밝은 색부터 짙은 색까지 공간 분위기에 맞춰 고를 수 있다.'] }
];
