# 공간을 걷다 (Walk the Space)

한국에서 건축상을 받은 건물들의 **위치 · 사진 · 해설**을 한눈에 보고, **방문 체크·찜·한 줄 메모**를 남길 수 있는 모바일 친화형 웹앱입니다.

A mobile-friendly field guide to award-winning architecture in Korea—featuring photos, Google Maps locations, architectural stories, visit checklists, field notes, and KO/EN support.

## 주요 기능 / Features
- **카드 보기 / 지도 보기** (Google Maps 임베드 + 길찾기)
- **멀티 사진 갤러리** (모바일 좌우 스와이프 · 썸네일 · 키보드 방향키)
- **방문 체크 · 가보고 싶음(찜) · 방문 날짜 · 한 줄 메모** (`localStorage` 자동 저장 + JSON 백업/복원)
- **내 주변 가까운 순 정렬 (GPS)**
- **건축상 · 지역 · 방문 여부 필터 & 검색 & 정렬**
- **한국어 / 영어 전환** (`EN` / `한국어`)
- **다크 / 라이트 테마**
- **🏆 건축상 안내 팝업 & 오프라인 캐시 (PWA / Service Worker)**

## 포함된 건축상
- 한국건축문화대상 (2010–2026 주요/대상 수상작)
- 한국건축가협회상
- 서울특별시 건축상
- 김수근건축상
- 부산다운 건축상

## 건물 추가 방법
[buildings.js](buildings.js) 배열에 같은 형식으로 항목을 추가하고, 영문 번역은 [i18n.js](i18n.js)의 `BUILDING_EN`에 추가하면 됩니다.

## 호스팅
정적 HTML/CSS/JS 앱이므로 **GitHub Pages** (`Settings → Pages → Deploy from a branch → main / (root)`)에서 별도 빌드 없이 바로 호스팅됩니다.
