# 성공건축자재 홈페이지

정적 HTML/CSS/JS 사이트입니다. `index.html`을 브라우저로 열면 바로 볼 수 있습니다.

## 수정 방법

HTML은 `src/`에서 자동으로 만들어지므로 직접 고치지 않습니다. 아래를 수정한 뒤 `node tools/build.js`를 실행하세요.

| 바꿀 내용 | 파일 |
| --- | --- |
| 회사 정보, 메뉴, 제품, 시공사례, 연혁, 공지 | `src/data.js` |
| 헤더, 푸터, 메타 태그 | `src/layout.html` |
| 메인, 인사말, 조직도, 오시는길, 견적문의, 개인정보처리방침 본문 | `src/pages/` |
| 디자인, 동작 | `assets/css/`, `assets/js/` (빌드 불필요) |

- 제품을 추가할 때는 `src/data.js`에 항목을 넣고 `assets/img/product/{id}.webp`를 추가합니다.
- `[임시]`로 표시된 내용은 공개 전에 실제 내용으로 바꿔야 합니다.
- 미리보기 서버: `node tools/serve.js` 실행 후 http://localhost:5510

## 배포

`index.html`, `assets/`, `company/`, `product/`, `case/`, `inquiry/`, `cscenter/`만 올리면 됩니다.
