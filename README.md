# 테라코타 랜딩 페이지

인천 송도 이탈리안 레스토랑 테라코타의 홍보 페이지입니다. 빌드 과정이 없는 정적 사이트입니다.

- `index.html` 문구, 메뉴, 가격
- `main.js` 인원별 추천 조합(`sets`), 영업 상태 표시. 가격을 바꿀 때는 이 파일의 `sets`도 함께 고칩니다.
- `style.css` 디자인
- `assets/pizza` 피자 9종 이미지
- `assets/photo` 매장이 공개한 사진
- `assets/career` 셰프 경력 레스토랑의 공식 홈페이지 사진과 로고. 출처는 페이지에 표시
- 인스타그램 최신 글: `index.html`의 `#insta` 구역 `data-feed`에 Behold(behold.so) JSON 피드 주소를 넣으면 최신 글 3개가 보입니다. 비어 있거나 불러오지 못하면 구역이 숨겨집니다. 피드 주소는 공개되어도 되는 값이며, 인스타그램 토큰은 이 저장소에 넣지 않습니다.

글꼴은 페이지에 쓰인 글자만 남긴 부분 글꼴입니다. 새 글자가 들어가면 기본 글꼴로 보일 수 있습니다.
Hahmlet, Pretendard (SIL Open Font License 1.1)
