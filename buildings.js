// 한국의 주요 건축상 수상 건축물 데이터
// 새 건물을 추가하려면 아래 배열에 같은 형식으로 항목을 추가하면 됩니다.
const BUILDINGS = [
  {
    id: "amorepacific-hq",
    name: "아모레퍼시픽 본사",
    englishName: "Amorepacific Headquarters",
    region: "서울",
    address: "서울특별시 용산구 한강대로 100",
    lat: 37.5289,
    lng: 126.9685,
    architect: "데이비드 치퍼필드 · 해안종합건축사사무소",
    completedYear: 2017,
    awards: [
      { category: "한국건축문화대상", label: "2018 한국건축문화대상 대상" },
      { category: "한국건축가협회상", label: "2018 한국건축가협회상" },
      { category: "서울특별시 건축상", label: "2019 서울특별시 건축상 최우수상" }
    ],
    photo: "https://en.wikipedia.org/wiki/Special:FilePath/Amore_Pacific_HQ,_Seoul.png?width=960",
    summary: "백자 달항아리에서 영감을 받은 단정한 정방형 매스와 3개의 대형 공중정원이 돋보이는 도심 사옥.",
    description:
      "거대한 유리 빌딩 대신 차분한 백색 알루미늄 핀으로 둘러싸인 단정한 정육면체 형태로 설계되었습니다. 건물 중앙에 크게 비워둔 중정과 세 개의 공중정원(어반 가든)은 내부에 자연광과 바람을 끌어들이고, 주변의 용산 도시 풍경을 건물 안으로 품습니다. 저층부 아트리움과 미술관·도서관 등을 시민에게 열어 공공성을 높인 점이 큰 호평을 받았습니다.",
    highlight: "1층 개방형 아트리움과 아모레퍼시픽미술관(APMA), 5층 루프가든의 개방감을 함께 느껴보세요."
  },
  {
    id: "oil-tank-culture-park",
    name: "문화비축기지",
    englishName: "Oil Tank Culture Park",
    region: "서울",
    address: "서울특별시 마포구 증산로 87",
    lat: 37.5711,
    lng: 126.8942,
    architect: "허서구 (알오에이건축사사무소)",
    completedYear: 2017,
    awards: [
      { category: "서울특별시 건축상", label: "2019 서울특별시 건축상 대상" },
      { category: "한국건축가협회상", label: "2018 한국건축가협회상" },
      { category: "한국건축문화대상", label: "2018 한국건축문화대상 본상" }
    ],
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Oil-tank-culture-park.jpg?width=960",
    summary: "40년간 출입이 통제되던 옛 석유비축기지를 친환경 복합문화공간으로 되살린 도시재생 대표작.",
    description:
      "1970년대 석유파동 이후 1급 보안시설로 묶여 있던 마포 석유비축기지의 거대한 탱크 5기를 허물지 않고 재생했습니다. 철판과 콘크리트 옹벽에 남은 시간의 흔적을 최대한 살리면서 전시관, 공연장, 커뮤니티 공간으로 재해석해 산업유산 보존과 친환경 공공건축의 모범 사례로 평가받습니다.",
    highlight: "탱크마다 빛과 울림이 완전히 다릅니다. 특히 T1(유리 파빌리온)과 T4(복합문화공간) 내부의 공기를 꼭 경험해 보세요."
  },
  {
    id: "mmca-seoul",
    name: "국립현대미술관 서울관",
    englishName: "MMCA Seoul",
    region: "서울",
    address: "서울특별시 종로구 삼청로 30",
    lat: 37.5789,
    lng: 126.9804,
    architect: "민현준 (건축사사무소 엠피아트 · 시아플랜)",
    completedYear: 2013,
    awards: [
      { category: "한국건축문화대상", label: "2014 한국건축문화대상 대상 (대통령상)" }
    ],
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/MMCA_Seoul.jpg?width=960",
    summary: "경복궁·종친부·옛 기무사 건물과 현대 건축이 ‘마당’을 중심으로 조화를 이루는 열린 미술관.",
    description:
      "조선시대 종친부, 근대 건축물인 옛 국군기무사령부 본관, 현대식 전시동을 하나의 덩어리로 압도하지 않고 낮은 높이와 여러 개의 ‘마당’으로 엮어냈습니다. 북촌과 삼청동, 경복궁으로 이어지는 골목길의 흐름이 미술관 내부로 자연스럽게 이어지도록 설계되어 일상 속 열린 문화공간을 구현했습니다.",
    highlight: "전시 관람 전후로 미술관의 여러 마당과 경복궁 돌담길이 맞닿는 동선을 천천히 걸어보세요."
  },
  {
    id: "ewha-ecc",
    name: "이화여자대학교 ECC",
    englishName: "Ewha Campus Complex",
    region: "서울",
    address: "서울특별시 서대문구 이화여대길 52",
    lat: 37.5618,
    lng: 126.9468,
    architect: "도미니크 페로 (Dominique Perrault)",
    completedYear: 2008,
    awards: [
      { category: "서울특별시 건축상", label: "2008 서울특별시 건축상 대상" }
    ],
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Ewha_Campus_Complex.jpg?width=960",
    summary: "언덕을 가르는 협곡형 지하 캠퍼스로 자연 녹지와 건축을 하나로 결합한 랜드마크.",
    description:
      "캠퍼스 중앙의 넓은 녹지를 지키는 대신 건물을 지하로 품고, 중앙을 길게 가르는 계곡(캠퍼스 밸리)을 만들어 빛과 사람을 끌어들인 혁신적인 설계입니다. 양옆을 채운 거울 같은 유리벽이 계절의 하늘과 주변 나무, 오가는 사람들의 모습을 반사하며 극적인 원근감을 만들어 냅니다.",
    highlight: "정문 쪽에서 아래로 내려다보는 축선과, 계곡 바닥에서 하늘을 올려다보는 구도 모두 인상적입니다."
  },
  {
    id: "seonyudo-park",
    name: "선유도공원",
    englishName: "Seonyudo Park",
    region: "서울",
    address: "서울특별시 영등포구 선유로 343",
    lat: 37.5435,
    lng: 126.8998,
    architect: "조성룡 (건축) · 정영선 (조경)",
    completedYear: 2002,
    awards: [
      { category: "한국건축가협회상", label: "2003 한국건축가협회상 본상" },
      { category: "김수근건축상", label: "2003 김수근문화상 (건축 부문)" },
      { category: "서울특별시 건축상", label: "2003 서울특별시 건축상" }
    ],
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Seonyudo_Park.jpg?width=960",
    summary: "옛 선유정수장의 콘크리트 기둥과 수조를 정원으로 바꾼 한국 생태·재생 건축의 출발점.",
    description:
      "한강 위 작은 섬에 있던 옛 정수장 시설을 철거하지 않고, 낡은 콘크리트 구조물 위에 수생식물과 덩굴이 자라게 해 시간과 자연이 함께 만드는 공원을 완성했습니다. 건축과 조경이 경계 없이 어우러진 이 프로젝트는 이후 한국 도시재생 건축에 큰 영향을 미쳤습니다.",
    highlight: "콘크리트 기둥 사이로 덩굴이 감겨 있는 ‘녹색기둥의 정원’과 한강 조망 데크가 핵심입니다."
  },
  {
    id: "tri-bowl",
    name: "트라이보울",
    englishName: "Tri-bowl",
    region: "인천",
    address: "인천광역시 연수구 인천타워대로 250",
    lat: 37.3924,
    lng: 126.6345,
    architect: "유걸 (아이아크건축사사무소)",
    completedYear: 2010,
    awards: [
      { category: "한국건축문화대상", label: "2010 한국건축문화대상 대상 (대통령상)" }
    ],
    photo: "https://en.wikipedia.org/wiki/Special:FilePath/Songdo_IBD_Tri-Bowl.jpg?width=960",
    summary: "물 위에 떠 있는 세 개의 은빛 그릇 형태가 인상적인 세계 최초 역쉘(Inverted Shell) 구조 건축물.",
    description:
      "아래로 좁고 위로 넓어지는 세 개의 그릇 모양 구조물이 수공간 위에 가볍게 얹힌 듯한 독창적인 형태를 지녔습니다. 인천경제자유구역(송도·청라·영종)과 하늘·바다·땅의 조화를 상징하며, 곡면으로 솟아오른 구조와 매끈한 알루미늄 패널이 야간 조명과 만나 송도의 상징적인 풍경을 만듭니다.",
    highlight: "해 질 녘 수면에 반사되는 건물 실루엣과 야경이 가장 아름답습니다."
  },
  {
    id: "national-library-sejong",
    name: "국립세종도서관",
    englishName: "National Library of Korea, Sejong",
    region: "세종",
    address: "세종특별자치시 다솜3로 48",
    lat: 36.4981,
    lng: 127.2692,
    architect: "삼우종합건축사사무소",
    completedYear: 2013,
    awards: [
      { category: "한국건축문화대상", label: "2014 한국건축문화대상 본상" }
    ],
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Sejong_National_Library.jpg?width=960",
    summary: "바람에 책장이 부드럽게 넘어가는 순간을 형상화한 우아한 곡선 지붕의 공공도서관.",
    description:
      "종이책이 한 장씩 넘어가는 장면을 감성적인 지붕 곡선으로 표현해 ‘아날로그의 따뜻함’을 현대 건축으로 풀어냈습니다. 세종호수공원과 맞닿은 넓은 유리면 덕분에 실내 열람실에서도 시원한 풍경과 자연광을 누릴 수 있으며, 시민이 머무는 열린 문화 랜드마크 역할을 하고 있습니다.",
    highlight: "호수공원 쪽에서 바라보는 곡선 파사드와 실내 중앙 아트리움의 부드러운 채광을 비교해 보세요."
  },
  {
    id: "busan-cinema-center",
    name: "영화의전당",
    englishName: "Busan Cinema Center",
    region: "부산",
    address: "부산광역시 해운대구 수영강변대로 120",
    lat: 35.1710,
    lng: 129.1271,
    architect: "쿱 힘멜브라우 (Coop Himmelb(l)au) · 희림건축",
    completedYear: 2011,
    awards: [
      { category: "부산다운 건축상", label: "2012 부산다운 건축상 대상" },
      { category: "한국건축문화대상", label: "2012 한국건축문화대상 우수상" }
    ],
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Busan_Cinema_Center.jpg?width=960",
    summary: "기네스 기록에 등재된 초대형 캔틸레버 지붕(빅루프)이 하늘에 떠 있는 부산의 상징.",
    description:
      "단 하나의 원뿔형 기둥(더블콘)으로 길이 85m에 달하는 거대한 지붕을 떠받친 역동적인 해체주의 건축물입니다. 부산국제영화제의 메인 무대로, 거대한 지붕 아래 광장이 도시의 열린 극장 역할을 하며 밤이 되면 수만 개의 LED 조명이 지붕 하부를 물들입니다.",
    highlight: "밤에 빅루프 아래 서서 펼쳐지는 LED 미디어파사드와 더블콘의 역동적인 사선을 감상해 보세요."
  },
  // === 2020~2026 한국건축문화대상 대상 수상작 ===
  {
    id: "seoseoul-museum-of-art",
    name: "서울시립 서서울미술관",
    englishName: "SeMA, West Seoul",
    region: "서울",
    address: "서울특별시 금천구 시흥대로 73길 일대 (금나래중앙공원)",
    lat: 37.4568,
    lng: 126.8961,
    architect: "이충렬 (더시스템랩 건축사사무소)",
    completedYear: 2025,
    awards: [
      { category: "한국건축문화대상", label: "2026 한국건축문화대상 공공 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjEwMjhfNjcg%2FMDAxNzkzMTgyODc3OTQ1.topwADP3u1g0BB3YhBzJfEzmZPHBjLOG1O5bJ2_FNWsg.s7Avx2VLK6UMco3P7mSuJPyFFd30wIhNg7vO5WGBEbUg.JPEG%2FKakaoTalk_20261028_191806328_06.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjEwMjhfNjcg%2FMDAxNzkzMTgyODc3OTQ1.topwADP3u1g0BB3YhBzJfEzmZPHBjLOG1O5bJ2_FNWsg.s7Avx2VLK6UMco3P7mSuJPyFFd30wIhNg7vO5WGBEbUg.JPEG%2FKakaoTalk_20261028_191806328_06.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjEwMjhfMTIw%2FMDAxNzkzMTgyODgwMjA4.88VFgj_UFYucDLj48mOk7CU8GELf0vksoY7WhZwyFBcg.0e1Uvb33ZAjfl6XM4rUoUFZPmKHitbU5cpDtS3D8VZUg.JPEG%2FKakaoTalk_20261028_191806328_01.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F629%2F2026%2F03%2F12%2F202667331773300302_20260312170510458.jpg&type=sc960_832"
    ],
    summary: "금나래중앙공원의 지형과 수목을 품고 서남권 시민과 소통하는 열린 미술관.",
    description:
      "공원과 단절되지 않도록 지형에 부드럽게 스며드는 공간 구성을 취한 서남권 대표 공공미술관입니다. 내·외부를 자연스럽게 연결하는 개방형 로비와 입체적 동선으로 일상 속 예술 경험을 확장했습니다.",
    highlight: "공원 산책로에서 자연스럽게 이어지는 미술관 진입 동선과 전시실의 채광을 함께 살펴보세요."
  },
  {
    id: "jurye-open-library",
    name: "주례열린도서관",
    englishName: "Jurye Open Library",
    region: "부산",
    address: "부산광역시 사상구 주례동",
    lat: 35.1506,
    lng: 129.0038,
    architect: "이동규 (스튜디오바건축사사무소) · 정대교 (자인건축사사무소)",
    completedYear: 2024,
    awards: [
      { category: "한국건축문화대상", label: "2025 한국건축문화대상 공공 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTExMDVfMjE4%2FMDAxNzYyMjk5MDYyNzAx.O7joEO8SALhxd3tg2bGevSXa4YKNOoLAji_x1jxpA98g.mB2ZRLxnzoKrGq_I6VvnXcK6XizfLCa2oKLlolJfHLAg.JPEG%2F%25C7%25D1%25B1%25B9%25B0%25C7%25C3%25E0%25B9%25AE%25C8%25AD%25B4%25EB%25BB%25F3%25BF%25A1%25BC%25AD_%25B0%25F8%25B0%25F8%25BA%25D0%25BE%25DF_%25B4%25EB%25BB%25F3%25C0%25BB_%25B9%25DE%25C0%25BA_%25A1%25AE%25C1%25D6%25B7%25CA%25BF%25AD%25B8%25B0%25B5%25B5%25BC%25AD%25B0%25FC%25A1%25AF_%25B0%25E6%25B0%25FC._%25BB%25E7%25C1%25F8_%25C1%25A6%25B0%25F8%253D%25BA%25CE%25BB%25EA_%25BB%25E7%25BB%25F3%25B1%25B8%25A1%25A4%25BB%25E7%25C1%25F8%25C0%25DB%25B0%25A1_%25BD%25C5%25B0%25E6%25BC%25B7.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTExMDVfMjE4%2FMDAxNzYyMjk5MDYyNzAx.O7joEO8SALhxd3tg2bGevSXa4YKNOoLAji_x1jxpA98g.mB2ZRLxnzoKrGq_I6VvnXcK6XizfLCa2oKLlolJfHLAg.JPEG%2F%25C7%25D1%25B1%25B9%25B0%25C7%25C3%25E0%25B9%25AE%25C8%25AD%25B4%25EB%25BB%25F3%25BF%25A1%25BC%25AD_%25B0%25F8%25B0%25F8%25BA%25D0%25BE%25DF_%25B4%25EB%25BB%25F3%25C0%25BB_%25B9%25DE%25C0%25BA_%25A1%25AE%25C1%25D6%25B7%25CA%25BF%25AD%25B8%25B0%25B5%25B5%25BC%25AD%25B0%25FC%25A1%25AF_%25B0%25E6%25B0%25FC._%25BB%25E7%25C1%25F8_%25C1%25A6%25B0%25F8%253D%25BA%25CE%25BB%25EA_%25BB%25E7%25BB%25F3%25B1%25B8%25A1%25A4%25BB%25E7%25C1%25F8%25C0%25DB%25B0%25A1_%25BD%25C5%25B0%25E6%25BC%25B7.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA4MjNfMjQ1%2FMDAxNzU1OTMxMjk5MDEx.QuGlEsdMgyNfVDpnyRaq3zZ4BefecEfdxellvy9r49Eg.K_nUyntuB8z0GKr4B4iu1vn6sDi3Hkoo97yuOt1RwvYg.PNG%2F12.png&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA4MjNfMTY4%2FMDAxNzU1OTMxNDM1NzI0.bpKPZUTW90jrAUY0tVEgCx2nrniFXYSSO8o9Qe4VQHIg.X2FV8gHByGbIdAUDKMxKf8j3RGV3uOEsQkORUsQ2_oYg.PNG%2F75.png&type=sc960_832"
    ],
    summary: "급경사지를 계단형 테라스와 램프로 풀어내 지역 커뮤니티의 중심으로 만든 공공도서관.",
    description:
      "아파트가 들어설 예정이던 급경사 부지를 지자체가 매입해 조성한 공공도서관입니다. 대지의 단차를 한계로 삼지 않고 계단형 테라스와 경사로(램프)를 활용해 누구나 머물고 오갈 수 있는 열린 열람 공간과 쉼터를 완성했습니다.",
    highlight: "경사를 따라 층층이 열리는 테라스형 열람실과 주변 주거지와 만나는 외부 광장이 핵심입니다."
  },
  {
    id: "white-stripe-kyochon",
    name: "WHITE STRIPE (교촌 1991 빌딩)",
    englishName: "WHITE STRIPE (Kyochon 1991 Building)",
    region: "경기",
    address: "경기도 성남시 수정구 판교 일대",
    lat: 37.4106,
    lng: 127.0991,
    architect: "인의식 (종합건축사사무소 연미건축)",
    completedYear: 2024,
    awards: [
      { category: "한국건축문화대상", label: "2025 한국건축문화대상 민간 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTEyMjlfMzUg%2FMDAxNzY2OTkyMDIxNzU5.V-G_SampW2M-pnUwHQlpEPrTq0x2NTkUd7qdJW5x-tog.vsU2oiyNrWBbiPsAjoshnGN2ApoWqAd-EC-Xd-Mc_0og.JPEG%2F03.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTEyMjlfMzUg%2FMDAxNzY2OTkyMDIxNzU5.V-G_SampW2M-pnUwHQlpEPrTq0x2NTkUd7qdJW5x-tog.vsU2oiyNrWBbiPsAjoshnGN2ApoWqAd-EC-Xd-Mc_0og.JPEG%2F03.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTEyMjlfMTU3%2FMDAxNzY2OTkyMDI2NTI0.wf9fsTE2ZoJ1JgL2JWqqmWsuhMrEhA2a8Yw22WATe4gg.mV8KGwV3QTcy4qP-pLlZGqvLtf7xHX5RvBQKbkc1thYg.PNG%2F9.png&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTEyMjlfMTEw%2FMDAxNzY2OTkyMDMxMTk4.kUCI10slBbQVeluMt_5X1fpib5xKySf5lHenvvzQzgUg.Bzo8_oabHTL7HdLaWNdMHFCnp1lBJ8xp2bciPcJwxXgg.PNG%2F16.png&type=sc960_832"
    ],
    summary: "수직 루버 패턴과 커튼월의 조합으로 절제되면서도 리듬감 있는 외관을 구현한 사옥.",
    description:
      "강렬한 색채 대신 백색 수직 루버의 간격과 깊이로 빛과 그림자의 리듬을 만들어낸 업무·근린생활시설입니다. 시간대에 따라 달라지는 입면의 표정과 간결한 구조미가 돋보입니다.",
    highlight: "햇빛이 비치는 각도에 따라 변하는 백색 수직 루버의 음영을 감상해 보세요."
  },
  {
    id: "seoheejae",
    name: "서희재",
    englishName: "Seoheejae Hanok",
    region: "서울",
    address: "서울특별시 은평구 진관동 (은평한옥마을)",
    lat: 37.6416,
    lng: 126.9394,
    architect: "서희재 설계팀",
    completedYear: 2024,
    awards: [
      { category: "한국건축문화대상", label: "2025 한국건축문화대상 한옥 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F003%2F2022%2F01%2F13%2FNISI20220113_0000912635_web_20220113100343_20220113111608174.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F003%2F2022%2F01%2F13%2FNISI20220113_0000912635_web_20220113100343_20220113111608174.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMjAxMTdfODkg%2FMDAxNjQyMzg5NzgxODQy.3MaIkAarwdjqROtxzuswCNFv2cpbSS06T2UbBbaTwuMg.x3WVuiXKFyTl3YvTegdX_UPSR-dYh2f0_Zppoi7jZ3og.PNG.120seoulcall%2F12.PNG&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5613%2F2022%2F01%2F13%2F0000068848_001_20220113172203059.png&type=sc960_832"
    ],
    summary: "전통 한옥의 품격과 현대 주거의 쾌적함을 조화롭게 담아낸 은평한옥마을 주택.",
    description:
      "북한산 자락 은평한옥마을에 자리한 한옥주택으로, 전통 목구조와 처마·마당의 공간감을 계승하면서도 현대인의 생활 방식에 맞는 단열과 동선을 세심하게 풀어냈습니다.",
    highlight: "북한산 능선과 어우러지는 지붕선과 안마당을 향한 개방감을 눈여겨보세요."
  },
  {
    id: "jangji-hana-daycare",
    name: "시립장지하나어린이집",
    englishName: "Jangji Hana Daycare Center",
    region: "경기",
    address: "경기도 화성시 동탄 장지동",
    lat: 37.1631,
    lng: 127.1072,
    architect: "임재용 (건축사사무소 오씨에이)",
    completedYear: 2023,
    awards: [
      { category: "한국건축문화대상", label: "2024 한국건축문화대상 공공 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDEwMzBfMTcy%2FMDAxNzMwMjU0MzYwNzE2.5Jd12_4_QFp-nixHwQYvP7xVxYFus-nghLrkaKcOkEAg.NMoXjUcuntHwHEeS7d8_8LVIDKxBwKFQjK3zoI3SFh0g.JPEG%2F1%25A3%25AD1._%25BD%25C3%25B8%25B3%25C0%25E5%25C1%25F6%25C7%25CF%25B3%25AA%25BE%25EE%25B8%25B0%25C0%25CC%25C1%25FD%25A3%25A8%25BB%25E7%25C1%25F8%25C0%25DB%25B0%25A1_%25B3%25EB%25B0%25E6_%25C3%25D4%25BF%25B5%25A3%25A9.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDEwMzBfMTcy%2FMDAxNzMwMjU0MzYwNzE2.5Jd12_4_QFp-nixHwQYvP7xVxYFus-nghLrkaKcOkEAg.NMoXjUcuntHwHEeS7d8_8LVIDKxBwKFQjK3zoI3SFh0g.JPEG%2F1%25A3%25AD1._%25BD%25C3%25B8%25B3%25C0%25E5%25C1%25F6%25C7%25CF%25B3%25AA%25BE%25EE%25B8%25B0%25C0%25CC%25C1%25FD%25A3%25A8%25BB%25E7%25C1%25F8%25C0%25DB%25B0%25A1_%25B3%25EB%25B0%25E6_%25C3%25D4%25BF%25B5%25A3%25A9.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F011%2F2024%2F10%2F30%2F0004408874_001_20241030110313385.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA4MjJfMjg4%2FMDAxNzU1ODM0Mzk4MTkz.osUpT3R7pRQtJZm0boGPdZwBt7ORbC1DpGB0azSRwhsg.dCp1yto_6aUX07yIyo2_wf9tkP3kVor65OlBDC3aLRkg.JPEG%2F20250206_140337.jpg&type=sc960_832"
    ],
    summary: "아이들의 눈높이에 맞춘 아늑한 규모와 밝은 마당·테라스로 어린이집 설계의 새 기준을 제시.",
    description:
      "획일적인 보육시설을 벗어나 아이들이 자연광을 받으며 안전하게 뛰어놀 수 있는 중정과 테라스를 곳곳에 배치했습니다. 목재와 따뜻한 마감재, 낮은 창호 비례로 아이들에게 정서적 안정감을 주는 공간입니다.",
    highlight: "아이들의 시선 높이에 맞춘 창과 내·외부가 부드럽게 이어지는 놀이 마당이 인상적입니다."
  },
  {
    id: "pole-factory",
    name: "POLE Factory (폴 팩토리)",
    englishName: "POLE Factory",
    region: "충북",
    address: "충청북도 청주시 청원구",
    lat: 36.7160,
    lng: 127.5152,
    architect: "김수영 (숨비건축사사무소)",
    completedYear: 2023,
    awards: [
      { category: "한국건축문화대상", label: "2024 한국건축문화대상 민간 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA5MTVfMTcz%2FMDAxNzU3OTAxMzI1MDM5.NB2dV5oG9GM0rLEvVCXo_PaR-O4xu4z2Qklipid56rYg.cKlrky2eXXi4A7fnQ-cknxv52XqWz3UroqtPPbS0HT8g.JPEG%2F08.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA5MTVfMTcz%2FMDAxNzU3OTAxMzI1MDM5.NB2dV5oG9GM0rLEvVCXo_PaR-O4xu4z2Qklipid56rYg.cKlrky2eXXi4A7fnQ-cknxv52XqWz3UroqtPPbS0HT8g.JPEG%2F08.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA3MzFfMTQg%2FMDAxNzUzOTM1ODA1MTA4.G8s4x5w-VyAGeEaNR1tOpIPxbAAVuXZU6QLYyER-oJwg.s1-3U3haXgLm8i-rE0Ylc2faHj2cVGr4_YgQ8nORVcUg.JPEG%2FKakaoTalk_20250614_230119945.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA4MDhfODIg%2FMDAxNzU0NjIwOTM3Mjc2.qrqfQW23xLQE_HKe_537dsz8TA6dJOJLYxToOwNKQBwg.ey3ZEzyTya1wDX4FMwDe3fuUO_g4c3atxorO90Jl-94g.JPEG%2F20250529_163754.jpg&type=sc960_832"
    ],
    summary: "크고 작은 건축물 군집이 자연환경과 조화를 이루며 지속가능성을 담아낸 공장 건축.",
    description:
      "거대한 단일 박스형 공장 대신 기능별로 나눈 매스들을 주변 지형과 어울리게 배치했습니다. 작업자에게 쾌적한 자연 채광과 외부 조망을 제공하고, 산업시설이 지역 경관과 공존할 수 있음을 보여주었습니다.",
    highlight: "단조로운 산업단지의 공식을 깬 분절된 매스 구성과 자연 친화적 외부 공간을 살펴보세요."
  },
  {
    id: "jingwansa-hanmunhwa",
    name: "진관사 한문화체험관",
    englishName: "Jingwansa Korean Culture Center",
    region: "서울",
    address: "서울특별시 은평구 진관길 73",
    lat: 37.6410,
    lng: 126.9442,
    architect: "진관사 한문화체험관 설계팀",
    completedYear: 2023,
    awards: [
      { category: "한국건축문화대상", label: "2024 한국건축문화대상 한옥 대상 (장관상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA4MjBfMjEg%2FMDAxNzg3MTk2MDc3MjA0.v6vyZ4XADKvYADffeopvXXpGPMZuIoiHlydL9HAjLCAg.mNNzciTWfhevXuPOn6cqS2rb-EcrUXASnOQVmua7nzsg.JPEG%2F%25C1%25F8%25B0%25FC%25BB%25E7_%25C7%25D1%25B9%25AE%25C8%25AD%25C3%25BC%25C7%25E8%25B0%25FC.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA4MjBfMjEg%2FMDAxNzg3MTk2MDc3MjA0.v6vyZ4XADKvYADffeopvXXpGPMZuIoiHlydL9HAjLCAg.mNNzciTWfhevXuPOn6cqS2rb-EcrUXASnOQVmua7nzsg.JPEG%2F%25C1%25F8%25B0%25FC%25BB%25E7_%25C7%25D1%25B9%25AE%25C8%25AD%25C3%25BC%25C7%25E8%25B0%25FC.jpg&type=sc960_832",
      "https://commons.wikimedia.org/wiki/Special:FilePath/Jinkwansa_20220725_025.jpg?width=960"
    ],
    summary: "천년 사찰 진관사의 맥락을 잇고 한국 전통문화를 체험할 수 있는 품격 있는 한옥 공간.",
    description:
      "북한산 계곡과 사찰 경내의 고요한 분위기에 자연스럽게 녹아들도록 비례와 재료를 절제해 설계한 한옥 문화시설입니다. 전통 한옥의 미학을 현대적 공공 체험공간으로 확장했습니다.",
    highlight: "사찰 진입로와 어우러지는 목구조 디테일과 계절감을 담는 창 너머 풍경이 돋보입니다."
  },
  {
    id: "fun-ground-jinjeop",
    name: "펀그라운드 진접",
    englishName: "FUN GROUND Jinjeop",
    region: "경기",
    address: "경기도 남양주시 진접읍",
    lat: 37.7176,
    lng: 127.1815,
    architect: "신호섭 (건축사사무소 신)",
    completedYear: 2022,
    awards: [
      { category: "한국건축문화대상", label: "2023 한국건축문화대상 공공 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F011%2F2023%2F10%2F31%2F0004255881_001_20231031191501021.png&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F011%2F2023%2F10%2F31%2F0004255881_001_20231031191501021.png&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F011%2F2023%2F10%2F31%2F0004255881_003_20231031191501116.png&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTAzMjJfMTMz%2FMDAxNzQyNjA2NzE1MjMz.9DtdYzXX70YM-GxLqGms1wD3hpEZ2c9AZph0bDniWCwg.ibPcJs1uRzblPl868uAADO44donvSbAaEqBTbkg_DScg.JPEG%2F9.jpg&type=sc960_832"
    ],
    summary: "청소년이 자유롭게 머물고 꿈을 키우는 개방적이고 생동감 있는 전용 문화공간.",
    description:
      "기존의 경직된 청소년수련관 이미지를 벗어나, 청소년 스스로 공간을 해석하고 활용할 수 있도록 다양한 높이의 열린 라운지와 활동 공간을 입체적으로 엮었습니다.",
    highlight: "정형화된 복도 대신 자유로운 시선이 오가는 수직적 공간 구성이 매력적입니다."
  },
  {
    id: "comfort-seoul",
    name: "콤포트 서울",
    englishName: "COMFORT SEOUL",
    region: "서울",
    address: "서울특별시 용산구 두텁바위로60길 45",
    lat: 37.5476,
    lng: 126.9820,
    architect: "문주호 (경계없는 작업실)",
    completedYear: 2022,
    awards: [
      { category: "한국건축문화대상", label: "2023 한국건축문화대상 민간 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDA2MTBfMjI1%2FMDAxNzE3OTg5MzY4NTI3.YsXCsxIHvti1M3IgLmYSWZWMPbQM0b4HtPosekO7Fx8g.mAoBnRJUhJtDdSRsxxed3vxUSxbochYhlwsgNIf8Z9wg.JPEG%2F01.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDA2MTBfMjI1%2FMDAxNzE3OTg5MzY4NTI3.YsXCsxIHvti1M3IgLmYSWZWMPbQM0b4HtPosekO7Fx8g.mAoBnRJUhJtDdSRsxxed3vxUSxbochYhlwsgNIf8Z9wg.JPEG%2F01.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA0MTdfNTAg%2FMDAxNzc2NDE0NjA2Mzgy.I-pf6s2mtSOQG0IuBvyPbyoqn3V7pG78vHjrje7c03Mg.8M-C8FrCS0jNVnxAZFConlutvoaadfgGuFpkezeESnQg.JPEG%2Fbatch_2.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMjExMDVfMjk0%2FMDAxNjY3NTc3NjA1NDI5.MrVnTrg_2MBf9x9fGwodT8vUfjKhfzvGe6QQjlf4Hzog.ypAI-Hl61XZLTzhgm8Bpl1-AGxqSa0KjXurGGHir0Awg.JPEG.daramjuo%2F%25C4%25DE%25C6%25F7%25BD%25BA%25BC%25AD%25BF%25EFcomfortseoul%25A3%25DF%25B0%25E6%25B0%25E8%25BE%25F8%25B4%25C2%25C0%25DB%25BE%25F7%25BD%25C7boundless07%25A3%25AD905x747.jpg&type=sc960_832"
    ],
    summary: "남산 자락의 단절된 두 골목길을 잇고 카페·전시·루프탑을 열어둔 도심 복합공간.",
    description:
      "경사가 심한 후암동 골목길 사이에 자리해 위아래 길을 자연스럽게 연결하는 공공적 통로 역할을 합니다. 사적 상업공간이지만 누구나 머물고 남산과 서울 도심의 풍경을 즐길 수 있는 열린 태도가 높은 평가를 받았습니다.",
    highlight: "건물을 관통해 이어지는 골목길 동선과 옥상 테라스에서 내려다보는 서울 전경이 최고입니다."
  },
  {
    id: "naver-1784",
    name: "네이버 1784",
    englishName: "NAVER 1784",
    region: "경기",
    address: "경기도 성남시 분당구 정자일로 95",
    lat: 37.3595,
    lng: 127.1052,
    architect: "박도권 (삼우종합건축사사무소)",
    completedYear: 2021,
    awards: [
      { category: "한국건축문화대상", label: "2022 한국건축문화대상 민간 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMzEyMjZfMjMz%2FMDAxNzAzNTU4NDA2OTU5.sDts3vUDJFjX_dO0ERM-WVj_6DpNR1LaADa3IKuuJf0g.TGty4c-cG-j4oE_iYzeJwUS2GB_WfzcYs43KPGJLqSsg.JPEG.designpress2016%2F1-01_%25BB%25EF%25BF%25EC%252B%25C8%25AB%25BC%25BA%25C1%25D8.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMzEyMjZfMjMz%2FMDAxNzAzNTU4NDA2OTU5.sDts3vUDJFjX_dO0ERM-WVj_6DpNR1LaADa3IKuuJf0g.TGty4c-cG-j4oE_iYzeJwUS2GB_WfzcYs43KPGJLqSsg.JPEG.designpress2016%2F1-01_%25BB%25EF%25BF%25EC%252B%25C8%25AB%25BC%25BA%25C1%25D8.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMjA4MjJfMTg3%2FMDAxNjYxMTc4MTA3NTI2.xXFm9HvwK2hkMaPfJDm5Ej-gVDYDEBtuiq8t2seX4oEg.4-9kw2bDNMt07uso2OwghDgLStrBNuDSq4A6hL3HhpUg.JPEG.artlife%2F23.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMzA0MjBfMTU1%2FMDAxNjgxOTk0OTc1MDcx.dO0W7modRNRD8CSnu1DaIis65wBqvJt1J33bhy_AeUUg.mdjbFJDV8yBt967gv49ahoJVHIR01bvxdwT8XFhTomIg.JPEG.mochajava0%2F20230420%25A3%25DF170310.jpg&type=sc960_832"
    ],
    summary: "로봇·AI·클라우드 기술이 건물 인프라 자체에 녹아든 세계 최초 로봇 친화형 빌딩.",
    description:
      "로봇 전용 엘리베이터(로보포트), 5G 특화망, 스마트 공조 시스템 등을 건축 설계 단계부터 통합한 미래형 업무공간입니다. 기술의 실험장이면서도 임직원의 쾌적함과 친환경 인증까지 동시에 달성했습니다.",
    highlight: "1층 로비의 개방감과 건물 내부를 자유롭게 오가는 서비스 로봇의 동선이 독특합니다."
  },
  {
    id: "singil-middle-school",
    name: "신길중학교",
    englishName: "Singil Middle School",
    region: "서울",
    address: "서울특별시 영등포구 신길동",
    lat: 37.5055,
    lng: 126.9122,
    architect: "이현우 (이집건축사사무소)",
    completedYear: 2021,
    awards: [
      { category: "한국건축문화대상", label: "2022 한국건축문화대상 공공 대상 (대통령상)" },
      { category: "서울특별시 건축상", label: "2022 서울특별시 건축상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMjA5MjVfMjIw%2FMDAxNjY0MDk1NjMxNjM3.X2aDGqvT_05eSlbMah63NuLqIjVJWQLdAGd1lyxNrTsg.C_ACDHdH5OXxZdxUOGLYcbfeTgISnQjtfIuZi6DcHqMg.PNG.oneul88%2Fimage.png&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMjA5MjVfMjIw%2FMDAxNjY0MDk1NjMxNjM3.X2aDGqvT_05eSlbMah63NuLqIjVJWQLdAGd1lyxNrTsg.C_ACDHdH5OXxZdxUOGLYcbfeTgISnQjtfIuZi6DcHqMg.PNG.oneul88%2Fimage.png&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjExMzBfMTkw%2FMDAxNzk2MDQ1MDIzMTMz.PJZ44J32xNQsPr62UvYCNMBTX5D1h01RQqmvEjtMyEsg.09w_DiytOiYYYaAuUB-dbZzhzYd6ZuZr4MDl6Brpps8g.JPEG%2FIMG_1544.JPG&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMzA4MDNfMjc0%2FMDAxNjkxMDYxNDM5OTAw.K0-EuCt942EOat7-8W7mwsSCyVrFq4bGgIaMi4jX_Qcg.k9BEMg8DRklYiN3mb6B7ltqBcRrfMloBYmMf6xr4oVAg.JPEG.tmfq17%2FIMG_8389.jpg&type=sc960_832"
    ],
    summary: "획일적인 복도식 학교를 넘어 마을과 연결되고 빛이 스미는 열린 배움터.",
    description:
      "‘ㄷ’자·‘ㅁ’자 형태의 닫힌 학교 건축에서 벗어나, 학생들이 쉬는 시간에 자유롭게 모일 수 있는 마당과 테라스, 밝은 공용 공간을 적극 배치해 학교 건축의 새로운 가능성을 제시했습니다.",
    highlight: "교실과 마당이 마주 보는 친근한 스케일과 지역사회에 열린 도서관·체육 공간 구성이 특징입니다."
  },
  {
    id: "je-jeong-gu-center",
    name: "제정구 커뮤니티센터",
    englishName: "Je Jeong-gu Community Center",
    region: "경남",
    address: "경상남도 고성군 대가면",
    lat: 35.0195,
    lng: 128.2877,
    architect: "EM건축사사무소 · 종합건축사사무소 이로재",
    completedYear: 2020,
    awards: [
      { category: "한국건축문화대상", label: "2021 한국건축문화대상 공공 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5122%2F2026%2F03%2F18%2F0001040033_001_20261122082615655.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5122%2F2026%2F03%2F18%2F0001040033_001_20261122082615655.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F087%2F2026%2F03%2F19%2F0001180992_003_20260319001314370.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5138%2F2021%2F09%2F05%2F0000317010_001_20210905133011499.png&type=sc960_832"
    ],
    summary: "고성 들녘을 닮은 소박하고 깊은 공간감으로 주민의 일상을 품는 농촌 커뮤니티센터.",
    description:
      "고 제정구 선생의 삶과 정신을 기리며 지역 주민과 방문객이 함께 어울릴 수 있도록 설계된 공공공간입니다. 화려한 장식을 덜어내고 노출 콘크리트와 벽돌, 빛과 마당의 비례로 차분하고 단단한 울림을 전합니다.",
    highlight: "낮은 수평선과 들판의 풍경을 액자처럼 담아내는 내부 창과 고요한 마당을 느껴보세요."
  },
  {
    id: "mangrove-sungin",
    name: "맹그로브 숭인",
    englishName: "Mangrove Sungin",
    region: "서울",
    address: "서울특별시 종로구 지봉로12길 20",
    lat: 37.5762,
    lng: 127.0159,
    architect: "조성익 (TRU 건축사사무소)",
    completedYear: 2020,
    awards: [
      { category: "한국건축문화대상", label: "2021 한국건축문화대상 일반주거 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMzA1MTFfMTcx%2FMDAxNjgzODA3NzczOTg5.67-jP-SUQI4QeMn8uLEZxrJJGTOWwqYeevcNZ7GAsYcg.pkdYPbfBoatO_uuO-l8sMbqSRpbrq35PzHUdLrU4nqYg.JPEG.lee_myoungseob%2F20230503_13%25BD%25C326%25BA%25D010%25C3%25CA_iPhone_13_Pro_Max.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMzA1MTFfMTcx%2FMDAxNjgzODA3NzczOTg5.67-jP-SUQI4QeMn8uLEZxrJJGTOWwqYeevcNZ7GAsYcg.pkdYPbfBoatO_uuO-l8sMbqSRpbrq35PzHUdLrU4nqYg.JPEG.lee_myoungseob%2F20230503_13%25BD%25C326%25BA%25D010%25C3%25CA_iPhone_13_Pro_Max.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMzA1MTFfMTQg%2FMDAxNjgzODA3NzczODQ4.MV-RRi57a6BzJlW4Hod4QmD07fGQFaCQN_Iaq7-MI7gg.JoJcqsp9iS297HTmlBctNnssa7-6dek9m6r4PpqlTMcg.JPEG.lee_myoungseob%2F20230503_13%25BD%25C326%25BA%25D024%25C3%25CA_iPhone_13_Pro_Max.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMzA1MTNfMTA2%2FMDAxNjgzOTM2MTkzNDI2.xajPoZSSLP4FItPlvuBIBkBslUQA9RbbOsxS4L38Tcwg.PtKAuqI7aztU3q8LtGlFlys0qWjUuI_2OgZ-brBj-Yog.JPEG.paju97%2Fa8.9749_342ce72d-520a-4085-bf54-45ab933edc9d.jpg&type=sc960_832"
    ],
    summary: "1인 가구의 삶에 맞춘 공유 라운지와 콤팩트한 개인 공간을 세련되게 결합한 코리빙 하우스.",
    description:
      "좁은 도심 필지에서도 답답하지 않도록 공용 주방, 라운지, 루프탑 등 공유 공간의 비중과 개방감을 키운 새로운 주거 실험입니다. 젊은 세대의 라이프스타일 변화에 건축적으로 응답해 큰 주목을 받았습니다.",
    highlight: "외부의 단정한 벽돌·노출 입면과 내부의 활기찬 공유 공간이 이루는 대비를 살펴보세요."
  },
  {
    id: "national-assembly-sotonggwan",
    name: "국회소통관",
    englishName: "National Assembly Communication Center",
    region: "서울",
    address: "서울특별시 영등포구 의사당대로 1",
    lat: 37.5301,
    lng: 126.9163,
    architect: "윤세한 (해안종합건축사사무소)",
    completedYear: 2019,
    awards: [
      { category: "한국건축문화대상", label: "2020 한국건축문화대상 공공 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5764%2F2020%2F12%2F16%2F0000048514_001_20201216173037552.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5764%2F2020%2F12%2F16%2F0000048514_001_20201216173037552.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5133%2F2020%2F10%2F12%2F0000426254_001_20201012175242906.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5673%2F2020%2F12%2F16%2F0000011362_004_20201216181021838.jpg&type=sc960_832"
    ],
    summary: "권위적인 국회 경내에서 투명한 유리와 열린 마당으로 ‘소통’의 가치를 시각화한 공공건축.",
    description:
      "국회의사당의 엄숙한 축을 방해하지 않도록 낮은 높이로 앉히면서도, 투명한 커튼월과 밝은 아트리움을 통해 개방성과 투명성을 건축 언어로 담아냈습니다. 기자실과 시민 편의시설이 자연스럽게 공존합니다.",
    highlight: "한강변 여의도 공원과 이어지는 열린 저층부와 단정한 수평 비례가 돋보입니다."
  },
  // === 2015~2019 한국건축문화대상 & 제주건축문화대상 대표작 ===
  {
    id: "gapado-air",
    name: "가파도 문화예술창작공간",
    englishName: "Gapado Artist in Residence",
    region: "제주",
    address: "제주특별자치도 서귀포시 대정읍 가파로",
    lat: 33.1684,
    lng: 126.2712,
    architect: "황선영 · 최욱 (원오원아키텍스)",
    completedYear: 2018,
    awards: [
      { category: "한국건축문화대상", label: "2019 한국건축문화대상 공공 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTAxMTBfMTcz%2FMDAxNzM2NDg3NzMwOTk4.AEoZ5-syh4DSlitrXr_JIEzKRBfGO8qxc2WQML6kLlwg.KR7_zd-vbi_R7XN96Y5W6zhxutFp-4mrZyJYW9s-1WYg.JPEG%2FKakaoTalk_20250103_163948554_21.jpg&type=sc960_832",
    summary: "가파도의 낮은 수평선과 돌담을 닮은 나지막한 예술가 레지던스 및 전시 공간.",
    description:
      "높은 건물을 세우는 대신 섬의 지형과 오래된 돌담을 그대로 존중하며, 버려진 콘크리트 골조를 재생해 소박한 창작·전시 공간으로 다듬었습니다. 가파도 프로젝트의 핵심 거점으로 지역 주민과 예술가가 자연스럽게 만납니다.",
    highlight: "바다와 보리밭이 한눈에 펼쳐지는 낮은 담장 사이로 스며드는 바람과 빛이 인상적입니다."
  },
  {
    id: "incheon-t2",
    name: "인천국제공항 제2여객터미널",
    englishName: "Incheon International Airport Terminal 2",
    region: "인천",
    address: "인천광역시 중구 제2터미널대로 446",
    lat: 37.4682,
    lng: 126.4337,
    architect: "정영균 (희림종합건축사사무소) · 겐슬러",
    completedYear: 2017,
    awards: [
      { category: "한국건축문화대상", label: "2018 한국건축문화대상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxNzEyMjBfMjcw%2FMDAxNTEzNzQ2MzcxODIx.oESq7T9Z7vZYFfsnv66kbDlwMm3Ube5cAoPppPJDh5wg.5uCAFdTD1x-7SHykSHogG_iVj__z7FKnkuiUNkbndSsg.JPEG.beyond_2848%2F0008_01.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxNzEyMjBfMjcw%2FMDAxNTEzNzQ2MzcxODIx.oESq7T9Z7vZYFfsnv66kbDlwMm3Ube5cAoPppPJDh5wg.5uCAFdTD1x-7SHykSHogG_iVj__z7FKnkuiUNkbndSsg.JPEG.beyond_2848%2F0008_01.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA0MTBfNjYg%2FMDAxNzc1Nzg5NjU1MjU0.Hl_h7CY7wpKGRFYIAHmjeKpwE9wM5ecGV9e0-WpldjYg.oUq1E9S12YRae1XW0OWotQQAqXGsXSXbYXaRUYE93CAg.JPEG%2FL-23256.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMzExMThfNTcg%2FMDAxNzAwMzE0ODQ3MTcx.BuaCtdz_Pz_0xauYPWbMqlvDnpBaux8P9JM2LU_wuowg.3tIYYKHQQeR-HDlMiBqrboRZ6vICXmWKyqqBkdOT02Yg.JPEG.imeps99bw%2F1.jpg&type=sc960_832"
    ],
    summary: "전통 봉황의 날개를 형상화한 대공간 지붕과 자연 채광이 어우러진 대한민국의 관문.",
    description:
      "거대한 무주(기둥 없는) 대공간을 유지하면서도 천창을 통해 부드러운 자연광을 깊숙이 끌어들이고, 실내 조경과 예술 작품을 배치해 여행객에게 쾌적한 첫인상을 전합니다.",
    highlight: "출국장 중앙 천창 아래로 쏟아지는 자연광과 곡선 지붕의 리듬감을 올려다보세요."
  },
  {
    id: "jeonbuk-science-edu",
    name: "전라북도 과학교육원",
    englishName: "Jeonbuk Science Education Center",
    region: "전북",
    address: "전북특별자치도 익산시 선화로 836-2",
    lat: 35.9636,
    lng: 126.9825,
    architect: "이길환 (길건축사사무소)",
    completedYear: 2016,
    awards: [
      { category: "한국건축문화대상", label: "2017 한국건축문화대상 공공 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5380%2F2017%2F09%2F13%2F0000251538_001_20170913104113636.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5380%2F2017%2F09%2F13%2F0000251538_001_20170913104113636.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMDA3MDZfMjI0%2FMDAxNTk0MDEzODc0ODEx.1pePiCq_da2lSPvivKMQ8DUYtXAZ0FGjgvTsan01NO0g.PfpM5nmrkl45_JR9PHIMOBcNIo3amidxf5nf1-zICEkg.JPEG.museumsu1%2F%25C1%25D6%25B0%25E6%25C5%25F5%25BD%25C3%25B5%25B5-%25BA%25B8%25C1%25A4-3.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F052%2F2017%2F11%2F03%2F201711031403567378_img_0_20171103140701314.jpg&type=sc960_832"
    ],
    summary: "우주의 원리와 자연 지형을 부드러운 곡면과 마당으로 풀어낸 체험형 과학교육 건축.",
    description:
      "호기심을 자극하는 곡선 매스와 외부 공원 동선을 유기적으로 엮어 학생들이 놀이처럼 과학을 접할 수 있도록 설계했습니다. 기능성과 조형미를 균형 있게 구현한 공공건축 대표작입니다.",
    highlight: "전면 광장에서 이어지는 완만한 곡선 외관과 개방감 있는 중앙 홀의 공간감을 살펴보세요."
  },
  {
    id: "seamark-hotel",
    name: "씨마크 호텔",
    englishName: "SEAMARQ Hotel",
    region: "강원",
    address: "강원특별자치도 강릉시 해안로406번길 2",
    lat: 37.7955,
    lng: 128.9189,
    architect: "리처드 마이어 (Richard Meier)",
    completedYear: 2015,
    awards: [
      { category: "한국건축문화대상", label: "2016 한국건축문화대상 민간 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F011%2F2016%2F10%2F24%2F1L2TH47YVP_1_99_20161024132408.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F011%2F2016%2F10%2F24%2F1L2TH47YVP_1_99_20161024132408.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDAyMjJfMTU4%2FMDAxNzA4NTYzNTk3OTcy.nCvq4qN4CBPx_M0PetRpFEfmuvfePrCCN9iyPdrlpVog.A-nVzflSrNHZ_DRnvp7xofmRaw9cUrwaPWTVpCS2nawg.JPEG%2Fimg_2.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDAyMjJfMjgx%2FMDAxNzA4NTYzNTA3MzA3.wcxpWJ7tvPJc6P5aRFC_uO40UBFvmm-gxSJ_EhX225og.y89MHqAyYagH--e4rLrGq-c5OS9lJxgqImbSv_uFsNog.JPEG%2Fimg_3.jpg&type=sc960_832"
    ],
    summary: "프리츠커상 거장 리처드 마이어의 백색 기하학이 동해 바다와 만나는 강릉의 랜드마크.",
    description:
      "경포 해변과 경포호 사이에 자리한 순백의 모더니즘 건축물로, 푸른 동해 바다와 맑은 하늘을 배경 삼아 극적인 명암 대비를 보여줍니다. 로비와 인피니티풀 어디서든 바다가 건축의 일부처럼 펼쳐집니다.",
    highlight: "햇빛이 강한 낮에 백색 벽면에 떨어지는 날카로운 그림자와 동해 수평선의 대비가 압권입니다."
  },
  {
    id: "pangyo-startup-campus",
    name: "판교 스타트업 캠퍼스",
    englishName: "Pangyo Startup Campus",
    region: "경기",
    address: "경기도 성남시 분당구 판교로289번길 20",
    lat: 37.4005,
    lng: 127.1086,
    architect: "김현수 (해안종합건축사사무소) · 디에이그룹",
    completedYear: 2015,
    awards: [
      { category: "한국건축문화대상", label: "2016 한국건축문화대상 공공 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F011%2F2016%2F10%2F24%2F1L2TI3PMEZ_2_99_20161024131702.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F011%2F2016%2F10%2F24%2F1L2TI3PMEZ_2_99_20161024131702.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxNjExMDVfMTUy%2FMDAxNDc4MzI0MzQyMzU1.hfFGj87GaUo0075UvyDnXmav1N0QCCj0eRWO_3xa45Ig.kwRFgNqBoea1cmn4N24XVFbwY4qZWUyXnERFSvN9N8Mg.JPEG.pola-archi%2F%25C6%25C7%25B1%25B3_%25BC%25BE%25C5%25CD7.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxNjExMDVfMjI3%2FMDAxNDc4MzI0MzQxMjE3.fNHul86-Ps7vUQJ8YCcOass9Nb5-Ri8SFtfo_dZUhssg.oT_HIGDD2s1PgZoyZCLQjtphfsC1K_NegvpKwL2mYd8g.JPEG.pola-archi%2F%25C6%25C7%25B1%25B3_%25BC%25BE%25C5%25CD2.jpg&type=sc960_832"
    ],
    summary: "세 개의 건물동이 열린 브리지와 중정으로 연결되어 우연한 만남을 유도하는 창업 플랫폼.",
    description:
      "서로 다른 기업과 창업가가 자연스럽게 교류하도록 수평·수직 브리지로 매스를 엮고, 1층을 열린 광장으로 비워 도시와 소통하게 만들었습니다.",
    highlight: "건물 사이를 공중에서 이어주는 연결 브리지와 개방형 야외 마당을 걸어보세요."
  },
  {
    id: "snu-kwanjeong-library",
    name: "서울대학교 관정도서관",
    englishName: "SNU Kwanjeong Library",
    region: "서울",
    address: "서울특별시 관악구 관악로 1",
    lat: 37.4601,
    lng: 126.9522,
    architect: "유태용 (테제건축사사무소)",
    completedYear: 2014,
    awards: [
      { category: "한국건축문화대상", label: "2015 한국건축문화대상 공공 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F011%2F2015%2F11%2F04%2Fsed012015110421133387_99_20151104221106.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F011%2F2015%2F11%2F04%2Fsed012015110421133387_99_20151104221106.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20141127_206%2Fgortz04_1417034195562VmhEJ_JPEG%2F20141121-_044.JPG&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20150710_280%2Flawyergo_1436470388892unhk7_JPEG%2F20150709_175958.jpg&type=sc960_832"
    ],
    summary: "오래된 중앙도서관 위에 떠 있는 듯 얹힌 유리 매스로 역사와 현대를 공존시킨 증축 건축.",
    description:
      "기존 캠퍼스의 중심인 중앙도서관을 허물지 않고, 그 위와 뒤편을 감싸는 경쾌한 현대식 열람동을 증축해 새로운 상징을 만들었습니다. 햇빛을 조절하는 세밀한 루버와 관악산을 향한 파노라마 조망이 돋보입니다.",
    highlight: "캠퍼스 중앙 잔디광장에서 신·구 도서관이 겹쳐 보이는 극적인 입면 구도가 포인트입니다."
  },
  {
    id: "jeonbuk-clubhouse",
    name: "전북현대 축구단 클럽하우스",
    englishName: "Jeonbuk Hyundai Motors Clubhouse",
    region: "전북",
    address: "전북특별자치도 완주군 봉동읍 과학로 932",
    lat: 35.9554,
    lng: 127.1476,
    architect: "조병욱 (서아키텍스)",
    completedYear: 2013,
    awards: [
      { category: "한국건축문화대상", label: "2015 한국건축문화대상 민간 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5348%2F2015%2F09%2F23%2F2015092310511101585_1_99_20150923105604.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5348%2F2015%2F09%2F23%2F2015092310511101585_1_99_20150923105604.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5119%2F2015%2F04%2F15%2Fjeonbuk_clubhouse-jeonbuk_99_20150415220004.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fcafefiles.naver.net%2FMjAxODA5MjlfMjc1%2FMDAxNTM4MjE1MDA3Mzk4.BgsC1N-9NzwZwSbDHVUhBvi1Hcqb3RA-Lp7awBAO2LAg.Pzgg6qqaLsv_c7hYmVK1vxlpGJGtJA7N-8JIo8r474cg.JPEG.bgp303800%2FexternalFile.jpg&type=sc960_832"
    ],
    summary: "훈련장 잔디와 산세를 향해 시원하게 펼쳐지는 스포츠 건축의 국제적 수작.",
    description:
      "단순한 숙소·훈련 시설을 넘어 선수들의 회복과 집중, 팀 문화를 담는 공간으로 설계되었습니다. 수직 루버가 빛을 정제하고 전면 창이 드넓은 잔디 구장과 주변 산자락을 시원하게 끌어들입니다.",
    highlight: "세계 유수 건축 매체에서도 극찬한 절제된 파사드와 잔디 구장과의 수평적 연계가 인상적입니다."
  },
  {
    id: "jeju-black-house",
    name: "검은집 예술문화공간",
    englishName: "Black House Art & Culture Space",
    region: "제주",
    address: "제주특별자치도 제주시",
    lat: 33.4890,
    lng: 126.4983,
    architect: "건축사사무소 애니텍처",
    completedYear: 2024,
    awards: [
      { category: "제주건축문화대상", label: "2025 제주건축문화대상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5452%2F2025%2F10%2F30%2F0000169598_003_20251030161010184.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5452%2F2025%2F10%2F30%2F0000169598_003_20251030161010184.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTEwMjRfMjgx%2FMDAxNzYxMjk1NjIwMzI0.yKT1VmtDVA21yRQx4d212yFwzq0QDqYAd-Sugk_PW5Yg.l-HraQQGlP3PaowTMx3M2wjsxIAFd9nzQ2YxTiqW1XIg.PNG%2F%253F%258A%25A4%253F%2581%25AC%25EB%25A6%25B0%25EC%2583%25B7_2025-10-24_154056.png&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTEwMjRfOTkg%2FMDAxNzYxMjk1NDc3MDY2.zfAPHqC2M8nv21hNyjAScSE4iG0Bb_w0nBlMzruvbTsg.k_hCmf5csVYIoTEa09Kw6Hm_WC_PDsHimHKMewUKyDYg.PNG%2F%25BD%25BA%25C5%25A9%25B8%25B0%25BC%25A6_2025-10-24_153357.png&type=sc960_832"
    ],
    summary: "검게 그을린 목재와 노출 콘크리트, 빛과 어둠의 대비로 제주의 역사를 사유하는 공간.",
    description:
      "제주의 자연과 시간을 재료의 질감으로 깊이 있게 풀어낸 예술문화공간입니다. 절제된 검은 외피 안으로 스미는 한 줄기 빛이 관람객에게 차분하고 깊은 감각적 경험을 선사합니다.",
    highlight: "탄화 목재의 거친 질감과 반듯한 콘크리트 벽면이 이루는 고요한 대비를 살펴보세요."
  },
  {
    id: "jeju-janwol",
    name: "잔월",
    englishName: "Janwol",
    region: "제주",
    address: "제주특별자치도 제주시 한림읍 명월리",
    lat: 33.3941,
    lng: 126.2647,
    architect: "강해천 (지랩건축사사무소)",
    completedYear: 2021,
    awards: [
      { category: "제주건축문화대상", label: "2021 제주건축문화대상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5255%2F2021%2F10%2F20%2F20_715326_20211021160002140.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5255%2F2021%2F10%2F20%2F20_715326_20211021160002140.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMTEwMjJfMTI2%2FMDAxNjM0OTA5NDYyNjYx.8hk6kWSuFLpq0IbSm-oDdoNCshJaX87NsiqZkkXpPFAg.GxU1Kgc-kBP91umgF031IJm_5Y4xo5NLFSwe3o63CSIg.JPEG.designpress2016%2Fc41cc186056a1.jpeg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMTEwMjJfMTg4%2FMDAxNjM0ODk5OTQ5ODAx.omlKB1lSpwRJWhdiEAYfZU74C1dBy6qn7IZlrzjsjy8g.qmIBJ0qh8azLlDFeuqnCMYDymHrtARA4CI-m0MR5iAYg.PNG.designpress2016%2Fimage.png&type=sc960_832"
    ],
    summary: "오래된 팽나무를 베지 않고 지붕을 비워 자연과 함께 숨 쉬는 제주 마을 건축.",
    description:
      "명월리 마을의 오랜 팽나무와 돌담을 피하고 감싸며 배치된 건축물입니다. ‘나무를 위해 지붕을 잘라냈다’는 평가처럼 자연을 거스르지 않는 태도와 제주의 고요한 정취가 아름답게 담겼습니다.",
    highlight: "처마와 지붕을 비워 하늘과 팽나무 가지가 마당으로 들어오는 장면을 감상해 보세요."
  },
  // === 서울특별시 건축상 대상 (2020~2025) ===
  {
    id: "core-disassembly",
    name: "코어해체시스템",
    englishName: "Core Disassembly System",
    region: "서울",
    address: "서울특별시 성동구 성수동 (디스이즈네버댓 사옥)",
    lat: 37.5446,
    lng: 127.0560,
    architect: "윤한진 · 한승재 · 한양규 (푸하하하프렌즈)",
    completedYear: 2024,
    awards: [
      { category: "서울특별시 건축상", label: "2025 서울특별시 건축상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTExMjBfOTcg%2FMDAxNzYzNjI0NDQwMTY4.SjYm0PyH-W2d96RkuG6Uqb0y2jkPusWcEUrp6LaeKcAg.R1lPaTVhlGcZGbOzH6svWTGhD7DXZnrQuirADvBDM70g.JPEG%2F1.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTExMjBfOTcg%2FMDAxNzYzNjI0NDQwMTY4.SjYm0PyH-W2d96RkuG6Uqb0y2jkPusWcEUrp6LaeKcAg.R1lPaTVhlGcZGbOzH6svWTGhD7DXZnrQuirADvBDM70g.JPEG%2F1.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTExMjBfMTI5%2FMDAxNzYzNjI0NzMyNjA1.P-vPthMLTmu6BtDFdKgfQ65pc3q3UpVAanFgB3aKjDEg.F-wJbZrrFX9ljMOlHEAaFA08xd57ata2JjifrDjfCSIg.JPEG%2F7.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTExMjBfNDAg%2FMDAxNzYzNjI0NzMxNzQ3.rR2m52P0YUlDIxzStBHqdM0P3_cDyNsdN6Gftcy8FWQg.VXLDXbFlAp6tDURehbDTlqxDDzTy9OPhykSJrkb6n-sg.JPEG%2F6.jpg&type=sc960_832"
    ],
    summary: "건물 중앙의 코어를 과감히 해체·분산시켜 성수동 골목의 활기를 내부로 끌어들이는 사옥.",
    description:
      "일반적인 업무용 건물의 닫힌 계단실·엘리베이터 코어 공식을 깨고 동선을 외곽으로 펼쳐, 층간 소통과 거리와의 열린 관계를 실험한 작품입니다. 패션 브랜드 사옥다운 유쾌하고 대담한 공간 해석이 돋보입니다.",
    highlight: "거리에서 내부의 계단과 움직임이 자연스럽게 드러나는 파사드를 살펴보세요."
  },
  {
    id: "hannam-cloud",
    name: "CLOUD (클라우드)",
    englishName: "CLOUD Hannam",
    region: "서울",
    address: "서울특별시 용산구 한남동",
    lat: 37.5364,
    lng: 127.0012,
    architect: "위진복 · 홍석규 (에스아이그룹)",
    completedYear: 2023,
    awards: [
      { category: "서울특별시 건축상", label: "2024 서울특별시 건축상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDEwMTFfMTAx%2FMDAxNzI4NjAzMDk1MTg0.9cinIzAsZG7gDQFXu7PNhYBLrJ9fxErIFwaMtwsPKIgg.zBKwPNaGhW9rgN-x1pUetq4UdWO1WUWnw8jk-i7dU4Ug.JPEG%2F1728602920703.jpeg&type=sc960_832",
    summary: "구름처럼 겹쳐진 테라스와 열린 공간감으로 한남동 경사지에 새 풍경을 더한 건축물.",
    description:
      "고밀도 도심 속에서도 비움과 중첩을 통해 빛·바람·시선을 열어둔 작품으로, 주변 골목의 스케일과 세련되게 조응하며 서울의 새로운 도시 건축 가능성을 보여주었습니다.",
    highlight: "겹겹이 쌓인 발코니와 빛이 스미는 입체적인 매스 구성을 눈여겨보세요."
  },
  {
    id: "lg-arts-center-seoul",
    name: "LG아트센터 서울",
    englishName: "LG Arts Center Seoul",
    region: "서울",
    address: "서울특별시 강서구 마곡중앙로 136",
    lat: 37.5656,
    lng: 126.8271,
    architect: "안도 타다오 · 김태집 (간삼건축)",
    completedYear: 2022,
    awards: [
      { category: "서울특별시 건축상", label: "2023 서울특별시 건축상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTEyMjZfMjkx%2FMDAxNzY2Njc1MjA1MjEx.GSgOLyfG-1iMa1frB5ZqUyqefK-4HNykT09339Q9Ye8g.GuTtDnbvlXGRCTMtRaZDJWsLWvPeo0HaW3FScY9Iocgg.JPEG%2F20251219%25A3%25DF113128.jpg&type=sc960_832",
    summary: "길이 80m의 거대한 콘크리트 튜브가 지하철과 공원, 공연장을 하나로 관통하는 명작.",
    description:
      "프리츠커상 거장 안도 타다오의 대표작으로, 노출 콘크리트로 빚은 거대한 타원형 ‘튜브’가 보행로를 따라 로비와 서울식물원을 연결합니다. 공연 관람객뿐 아니라 시민 누구나 걷고 머무는 열린 문화공간입니다.",
    highlight: "사선으로 뻗은 80m 콘크리트 튜브 내부의 압도적인 빛과 원근감을 직접 걸어보세요."
  },
  {
    id: "seoul-seojin-school",
    name: "서울서진학교",
    englishName: "Seoul Seojin School",
    region: "서울",
    address: "서울특별시 강서구 양천로55길 64",
    lat: 37.5637,
    lng: 126.8482,
    architect: "유종수 · 김빈 (에스아이그룹)",
    completedYear: 2020,
    awards: [
      { category: "서울특별시 건축상", label: "2021 서울특별시 건축상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMjA4MDlfMjk4%2FMDAxNjYwMDE5NjQwNjI3.42_N7N2DP3fJI5igmfgkCakQe89ppUQnzOJeQMlWDYAg.kGYCCdtGyYkfZeh7tFEISVh1CdUufaDMbhrmOptFyYAg.JPEG.kiabiz%2F20220514_141033.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMjA4MDlfMjk4%2FMDAxNjYwMDE5NjQwNjI3.42_N7N2DP3fJI5igmfgkCakQe89ppUQnzOJeQMlWDYAg.kGYCCdtGyYkfZeh7tFEISVh1CdUufaDMbhrmOptFyYAg.JPEG.kiabiz%2F20220514_141033.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5846%2F2021%2F05%2F11%2F1163P6_20210511161414869.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5364%2F2021%2F08%2F10%2F0000530019_001_20210810104223436.jpg&type=sc960_832"
    ],
    summary: "적은 공사비로도 품격 있고 따뜻한 특수학교 공간을 완성한 공공건축의 귀감.",
    description:
      "단순하고 밝은 구조와 세심한 배려가 담긴 동선으로 ‘보통의 학교’처럼 편안한 공간을 구현했습니다. 학생들의 감각과 안전을 존중하면서도 뛰어난 건축적 완성도로 큰 울림을 주었습니다.",
    highlight: "절제된 재료와 따뜻한 자연광이 어우러지는 열린 중정과 복도 공간을 살펴보세요."
  },
  {
    id: "clio-hq",
    name: "클리오 사옥",
    englishName: "CLIO Cosmetics HQ",
    region: "서울",
    address: "서울특별시 성동구 왕십리로 66",
    lat: 37.5435,
    lng: 127.0448,
    architect: "임재용 (건축사사무소 오씨에이)",
    completedYear: 2019,
    awards: [
      { category: "서울특별시 건축상", label: "2020 서울특별시 건축상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMDExMTFfMTcy%2FMDAxNjA1MDg1MjYzNzAz.Iw3ZNzq6v5vA1NOyILv8ET6HqyvfasdEMSNiSYlTkE4g.MtioT6T7Uu-kffHQM8vN4Pn4zR5Q6M2pA0EX7NmoNvQg.JPEG.thgml_fjqm%2F5.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMDExMTFfMTcy%2FMDAxNjA1MDg1MjYzNzAz.Iw3ZNzq6v5vA1NOyILv8ET6HqyvfasdEMSNiSYlTkE4g.MtioT6T7Uu-kffHQM8vN4Pn4zR5Q6M2pA0EX7NmoNvQg.JPEG.thgml_fjqm%2F5.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5254%2F2019%2F01%2F28%2F0000075266_001_20190128110105609.jpg&type=sc960_832"
    ],
    summary: "서울숲 맞은편에서 붉은 벽돌과 투명한 유리를 세련되게 대비시킨 성수동의 대표 사옥.",
    description:
      "성수동 특유의 붉은 벽돌 맥락을 현대적으로 재해석해, 견고한 외피와 서울숲을 향해 시원하게 열린 내부 라운지를 균형 있게 담아냈습니다.",
    highlight: "서울숲 산책로에서 바라보는 정돈된 벽돌 매스와 저녁 무렵의 따뜻한 조명 효과가 매력적입니다."
  },
  // === 부산다운 건축상 대상 (2021~2024) ===
  {
    id: "busan-bukhang-marina",
    name: "부산항 북항 마리나",
    englishName: "Busan North Port Marina",
    region: "부산",
    address: "부산광역시 중구 충장대로 24 일원",
    lat: 35.1116,
    lng: 129.0439,
    architect: "정림건축종합건축사사무소",
    completedYear: 2023,
    awards: [
      { category: "부산다운 건축상", label: "2024 부산다운 건축상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDAxMDZfMTE3%2FMDAxNzA0NDk4NTM3NjM2.GXJkgDX5FvMaDlAKyJEPlzFIhVhaMPb0tljHS_RSfJ8g.HfFd0AFsI2Gn_nJF8tRO5qh5eaWO5DwBsEyMMbh1fQUg.JPEG.hyechon49%2F1704498537849.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDAxMDZfMTE3%2FMDAxNzA0NDk4NTM3NjM2.GXJkgDX5FvMaDlAKyJEPlzFIhVhaMPb0tljHS_RSfJ8g.HfFd0AFsI2Gn_nJF8tRO5qh5eaWO5DwBsEyMMbh1fQUg.JPEG.hyechon49%2F1704498537849.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA1MTBfMTAw%2FMDAxNzQ2ODYxOTQwMTUw.CvfcfVmVB10gYlbPx97DB9rXcvwdqtmdtUFJFtaVESgg.I1dMDJVP0XK-K4jSuxedldsN89d2QfMXlyW9cUoWrrYg.JPEG%2F20.12p6.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5017%2F2024%2F10%2F17%2F0000387899_002_20241017132007636.jpg&type=sc960_832"
    ],
    summary: "부산항의 바다와 도시를 다시 이어주는 열린 수변 랜드마크.",
    description:
      "오랜 기간 항만 시설로 닫혀 있던 북항 수변을 시민에게 돌려주는 재개발 사업의 상징 건축물입니다. 부드러운 수평 지붕과 개방형 테라스로 바다 조망을 극대화했습니다.",
    highlight: "북항친수공원에서 바라보는 시원한 파사드와 부산항대교 야경이 어우러지는 풍경을 감상해 보세요."
  },
  {
    id: "bongsan-center",
    name: "베리베리굿 봉산센터",
    englishName: "Berry Very Good Bongsan Center",
    region: "부산",
    address: "부산광역시 영도구 봉산마을",
    lat: 35.0958,
    lng: 129.0510,
    architect: "플로건축사사무소",
    completedYear: 2022,
    awards: [
      { category: "부산다운 건축상", label: "2023 부산다운 건축상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5002%2F2023%2F09%2F01%2F0002417149_001_20230901082601582.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5002%2F2023%2F09%2F01%2F0002417149_001_20230901082601582.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDExMDZfMTMw%2FMDAxNzMwODU4ODIwNDQx.3MdxDnQn8acUQPdOdZRfxhy8eiz9iArlzpntKMTEcgcg.uKc2nWIL4SLUhXB93L5GriFgOeW8V2o5KLM1J-f_1Esg.JPEG%2F%25BF%25CD%25C0%25CE%25B5%25E5_5.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5291%2F2022%2F12%2F06%2F0001683295_001_20221206164804552.jpg&type=sc960_832"
    ],
    summary: "영도 산복도로 빈집 골목에 새로운 활기를 불어넣은 도시재생 코워킹 스페이스.",
    description:
      "가파른 영도 봉산마을의 골목길과 부산항 조망을 살려, 주민과 창작자가 자연스럽게 어울리는 소규모 거점 공간을 섬세하게 엮었습니다.",
    highlight: "테라스와 창문 너머로 펼쳐지는 부산항과 영도 지붕들의 파노라마가 매력적입니다."
  },
  {
    id: "millac-the-market",
    name: "밀락더마켓",
    englishName: "Millac The Market",
    region: "부산",
    address: "부산광역시 수영구 민락수변로17번길 56",
    lat: 35.1544,
    lng: 129.1286,
    architect: "엘제이엘건축사사무소 · 이권건축사사무소",
    completedYear: 2022,
    awards: [
      { category: "부산다운 건축상", label: "2022 부산다운 건축상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA4MDlfMjM1%2FMDAxNzU0NzIwMzM0ODUz.7p1fEiKt-6wqCzaPEVVCzWCIbNphdeNlf2Z70-_ZLY0g.8Hcaf-ItOAjI4fH0hzMvRFQgPZLCnKFm-qdzq37TPjkg.JPEG%2F41-%25C1%25D6%25C3%25E2%25C0%25D4%25B1%25B8.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA4MDlfMjM1%2FMDAxNzU0NzIwMzM0ODUz.7p1fEiKt-6wqCzaPEVVCzWCIbNphdeNlf2Z70-_ZLY0g.8Hcaf-ItOAjI4fH0hzMvRFQgPZLCnKFm-qdzq37TPjkg.JPEG%2F41-%25C1%25D6%25C3%25E2%25C0%25D4%25B1%25B8.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMjExMjlfMjEz%2FMDAxNjY5NzEzMTEyNzI5.6Lz6NfLq-JvhWFU7doUyX7QI92sdSsLI2UIZaUNYxhMg.Tt84mC-4f7Xeq_E8kt--EO6Yk5DKHy3x8X8YNhmW50Ig.JPEG.haein7779%2F20221127%25A3%25DF123759.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMzA0MTFfMjM4%2FMDAxNjgxMjE4OTM3ODYw.h-B3kTnqpJf5qe-U9fmFh-JGNZzWMvwSoyN3UYLA-bcg.US7jdFUafR_d9m8CrKw8wWlZ5Xuz3v8h0Kz5xfLe3u8g.JPEG.hjarsr%2Foutput_245090356.jpg&type=sc960_832"
    ],
    summary: "광안대교를 실내 스탠드 좌석으로 품은 ‘문화의 부두’형 복합문화공간.",
    description:
      "항구의 창고 같은 시원한 철골·벽돌 공간과 대형 통창을 결합해, 사계절 내내 광안대교와 바다를 감상하며 머물 수 있는 새로운 수변 커뮤니티 거점을 만들었습니다.",
    highlight: "바다를 향해 계단식으로 펼쳐진 오션뷰 스탠드와 해 질 녘 광안대교 야경이 압권입니다."
  },
  {
    id: "aloysius-base-1968",
    name: "알로이시오기지 1968",
    englishName: "Aloysius Base 1968",
    region: "부산",
    address: "부산광역시 서구 감천로 11",
    lat: 35.0933,
    lng: 129.0135,
    architect: "김형종",
    completedYear: 2020,
    awards: [
      { category: "부산다운 건축상", label: "2021 부산다운 건축상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5538%2F2021%2F11%2F03%2F0000024970_001_20211103111203152..jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5538%2F2021%2F11%2F03%2F0000024970_001_20211103111203152..jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMjEwMjVfMjY5%2FMDAxNjY2NjY5NDAyMDI2.Yp4h9d7yx5bQUakVldpWXXRKP5AZxXvuR0YvSfHEUqcg.WRgGyuzYx0TK9J6x5Aj8As4_2ZxesrdoZybW8OgB5TQg.JPEG.www1007%2FKakaoTalk_20221017_092622258_26.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5551%2F2021%2F11%2F03%2F0000152125_001_20211103151203150.jpg&type=sc960_832"
    ],
    summary: "1968년 폐교를 따뜻한 교육·문화·텃밭 기지로 되살린 부산 리모델링 대표작.",
    description:
      "오래된 학교의 골조와 기억을 존중하면서도 목재와 열린 테라스, 스마트팜 등을 더해 아이들과 지역 주민이 함께 배우고 어울리는 활기찬 공간으로 재생했습니다.",
    highlight: "옛 학교 복도의 질감과 새로 더해진 따뜻한 목조 공간이 만드는 시간의 층위를 느껴보세요."
  },
  // === 2011~2014 한국건축문화대상 대표 대상 ===
  {
    id: "daum-space-dot-one",
    name: "다음 스페이스닷원",
    englishName: "Daum Space.1",
    region: "제주",
    address: "제주특별자치도 제주시 첨단로 242",
    lat: 33.4507,
    lng: 126.5707,
    architect: "조민석 (매스스터디스)",
    completedYear: 2012,
    awards: [
      { category: "한국건축문화대상", label: "2012 한국건축문화대상 민간 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20140610_229%2Fzijix_1402362806940Oq8cB_JPEG%2F24.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20140610_229%2Fzijix_1402362806940Oq8cB_JPEG%2F24.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxNzAzMTFfMjcx%2FMDAxNDg5MjM5Njc5OTA2.Goa_MSRc6g2S2Gpn7plj7dzFaa4SknqRAjzGMduI8JAg.u5R9iKIzYPUfVCNOVJlmBEdNlW9qLZ3A6xV_oEDvQ3Yg.JPEG.archmadang%2FRESIZE-00483.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxNzAzMTFfMjg2%2FMDAxNDg5MjM5NjgwODgx.BxoQ6qWkhd4mGT1RqQyA65S3LjKC7lKCRz7pASFEOU4g.FWa1Vycs9p6_LbyW7h6F15Nm0R9gri3pFhdegBqjpRYg.JPEG.archmadang%2FRESIZE-00492.jpg&type=sc960_832"
    ],
    summary: "제주 오름과 화산동굴을 모티브로 한 붉은 송이색 노출 콘크리트 사옥.",
    description:
      "제주의 자연색인 붉은 화산송이를 콘크리트에 섞어 오름처럼 굽이치는 대지 위에 부드럽게 앉힌 한국 현대건축의 아이콘입니다. 외부와 내부가 유연하게 이어지며 창의적인 업무 문화를 담았습니다.",
    highlight: "한라산을 향해 열린 붉은빛 노출 콘크리트 파사드와 유기적인 아치형 필로티가 인상적입니다."
  },
  {
    id: "lee-ungno-house",
    name: "이응노의 집",
    englishName: "Lee Ungno's House",
    region: "충남",
    address: "충청남도 홍성군 홍북읍 이응노로 61-7",
    lat: 36.6470,
    lng: 126.6787,
    architect: "조성룡",
    completedYear: 2011,
    awards: [
      { category: "한국건축문화대상", label: "2013 한국건축문화대상 공공 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20131105_136%2Fhsgstory_13836393458781KBgv_JPEG%2F4%25B0%25A1%25C0%25BB%25BB%25F6_%25BF%25C0%25B8%25A5_%25C0%25CC%25C0%25C0%25B3%25EB%25C0%25C7_%25C1%25FD_%25282%2529.JPG&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20131105_136%2Fhsgstory_13836393458781KBgv_JPEG%2F4%25B0%25A1%25C0%25BB%25BB%25F6_%25BF%25C0%25B8%25A5_%25C0%25CC%25C0%25C0%25B3%25EB%25C0%25C7_%25C1%25FD_%25282%2529.JPG&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5101%2F2013%2F11%2F04%2F2013110501000144500000001_59_20131104104203.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20141101_24%2Fmyy71_1414849715469JbKSw_JPEG%2FIMG_6768.JPG&type=sc960_832"
    ],
    summary: "고암 이응노 화백의 문자추상처럼 간결하고 고요하게 들판에 앉힌 생가기념관.",
    description:
      "거창한 기념비 대신 나지막한 백색 볼륨과 연꽃지, 흙담, 옛 초가 생가를 조용히 엮어내어 한국 추상미술 거장의 예술정신을 건축으로 번역했습니다.",
    highlight: "기념관 앞 연못에 비치는 단정한 백색 벽면과 복원된 초가 생가의 대비가 아름답습니다."
  },
  {
    id: "gosan-yoon-seondo",
    name: "고산 윤선도 유물전시관",
    englishName: "Gosan Yun Seondo Museum",
    region: "전남",
    address: "전라남도 해남군 해남읍 녹우당길 130",
    lat: 34.5614,
    lng: 126.6152,
    architect: "김상식",
    completedYear: 2010,
    awards: [
      { category: "한국건축문화대상", label: "2011 한국건축문화대상 공공 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F011%2F2011%2F10%2F26%2Fl391204201110261655120.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F011%2F2011%2F10%2F26%2Fl391204201110261655120.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20111007_194%2Fseraphim5_1317965502464xjPun_JPEG%2F20110925-%25C0%25B1%25BC%25B1%25B5%25B5_%25C0%25AF%25B9%25B0%25C0%25FC%25BD%25C3%25B0%25FC_%25B3%25AA%25BF%25CD%25BC%25AD.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F011%2F2011%2F10%2F26%2Fl391204201110261654502.jpg&type=sc960_832"
    ],
    summary: "녹우당의 고즈넉한 품격을 해치지 않도록 땅속으로 낮게 스며든 역사 전시관.",
    description:
      "해남 윤씨 종가 녹우당과 비자나무 숲의 경관을 지키기 위해 전시 공간을 반지하로 배치하고 잔디 지붕과 돌담으로 마무리한 절제미의 극치입니다.",
    highlight: "전통 한옥 녹우당으로 이어지는 조용한 돌담 진입로와 자연 속 지붕 경관을 함께 둘러보세요."
  },
  {
    id: "seocheon-spring-village",
    name: "서천 봄의 마을",
    englishName: "Seocheon Spring Village",
    region: "충남",
    address: "충청남도 서천군 서천읍 군청로 23",
    lat: 36.0772,
    lng: 126.6915,
    architect: "이흥재 (비드종합건축사사무소)",
    completedYear: 2011,
    awards: [
      { category: "한국건축문화대상", label: "2012 한국건축문화대상 공공 대상 (대통령상)" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20121108_60%2Fwoorikangsan_1352373917825XY3i4_JPEG%2F2230_10_03.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20121108_60%2Fwoorikangsan_1352373917825XY3i4_JPEG%2F2230_10_03.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxNzAyMDdfOTYg%2FMDAxNDg2NDQ2NjA4NzYw.FqrptGHab6ee3it_XGU1JIOFBu1vawo0og2D52LrDHcg.BuoKBWsKfxNzXxJf2i65GVHceYChXX_MpMhrN5EsKiIg.JPEG.vide21%2Fseo6.jpg&type=sc960_832"
    ],
    summary: "도서관·복지관·청소년센터·광장을 하나의 열린 마을로 엮어낸 지방 공공복합건축 모범작.",
    description:
      "흩어져 있던 군민 편의시설을 한곳에 모아 낮은 처마와 넓은 중앙 광장으로 연결했습니다. 소도시 공공건축이 어떻게 일상의 중심이 될 수 있는지 보여주었습니다.",
    highlight: "따뜻한 벽돌과 목재, 열린 광장으로 이어지는 친근한 마을형 배치를 살펴보세요."
  },
  // === 대구광역시 건축상 & 경상북도 건축문화상 대상 ===
  {
    id: "daegu-kansong",
    name: "대구간송미술관",
    englishName: "Daegu Kansong Art Museum",
    region: "대구",
    address: "대구광역시 수성구 미술관로 70",
    lat: 35.8294,
    lng: 128.6743,
    architect: "최문규 (연세대) · 가아건축사사무소",
    completedYear: 2024,
    awards: [
      { category: "대구광역시 건축상", label: "2025 대구광역시 건축상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTEyMDJfNDgg%2FMDAxNzY0NjUxMzY4OTA2.KBMrBsY2TDATV44N1l5BJs11xSdYTL8D0ilmFxhWPSog.Ehavq6pFa7e6scxzeKQnK_u-TIFs1HuJg_niezriZNkg.JPEG%2F%253F_%25B4%25EB%25B1%25B8%25B0%25A3%25BC%25DB%25B9%25CC%25BC%25FA%25B0%25FC.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTEyMDJfNDgg%2FMDAxNzY0NjUxMzY4OTA2.KBMrBsY2TDATV44N1l5BJs11xSdYTL8D0ilmFxhWPSog.Ehavq6pFa7e6scxzeKQnK_u-TIFs1HuJg_niezriZNkg.JPEG%2F%253F_%25B4%25EB%25B1%25B8%25B0%25A3%25BC%25DB%25B9%25CC%25BC%25FA%25B0%25FC.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTEyMDJfMTc2%2FMDAxNzY0NjUwMjkzNjE3.6WCELsyWAg01JUPmQfgYP2ZEOwQOE5vc1I-2xZWAMfQg.t3HnHXJ40bhd5_sAgYiEegFM1Ueo0qN22hqxUe8WVJ0g.JPEG%2F16.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTAyMTBfMjA3%2FMDAxNzM5MTk3Mzg0MTk1.2RGltmGqmTiHBNrZ8eH1S0skEa062xij3eFhR8c_lvog.h7bAd-Q9ib-ZRzr4nAEmlMeYwGEV0RLA0voZCiFEROsg.JPEG%2F900%25A3%25DFAddText%25A3%25DF02%25A3%25AD10%25A3%25AD11.22.33.jpg&type=sc960_832"
    ],
    summary: "원지형과 소나무 숲을 보존하며 ‘자연을 담는 미술관’으로 완성된 6년 만의 대구시 건축상 대상작.",
    description:
      "대덕산 자락의 경사와 기존 수목을 최대한 지키며 전시실을 지형 속에 차분히 앉혔습니다. 소나무 숲 진입로와 열린 박석 마당, 계단식 수공간이 한국 전통 공간의 정취를 현대적으로 되살립니다.",
    highlight: "소나무 사이로 이어지는 완만한 진입로와 수공간에 비친 박석 마당의 단정한 비례를 느껴보세요."
  },
  {
    id: "sangju-fish-center",
    name: "상주 내수면관상어비즈니스센터",
    englishName: "Sangju Ornamental Fish Business Center",
    region: "경북",
    address: "경상북도 상주시 낙동면",
    lat: 36.4472,
    lng: 128.2735,
    architect: "내수면관상어비즈니스센터 설계팀",
    completedYear: 2024,
    awards: [
      { category: "경상북도 건축문화상", label: "2025 경상북도 건축문화상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA1MDhfMTMx%2FMDAxNzc4MjAyMzM0ODY1.v34hcYwcR_Dlc6n31V9t8zGxzSWg-dnrdIruS8JT6VMg.48JglTboeCNIGm6GE3hOLzvMEY4dEiItCKYG0hYflMwg.JPEG%2F900_20260503_121529.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNjA1MDhfMTMx%2FMDAxNzc4MjAyMzM0ODY1.v34hcYwcR_Dlc6n31V9t8zGxzSWg-dnrdIruS8JT6VMg.48JglTboeCNIGm6GE3hOLzvMEY4dEiItCKYG0hYflMwg.JPEG%2F900_20260503_121529.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimage.nmv.naver.net%2Fcafe_2026_02_25_1177%2F37cYVPMWgi_03.jpg&type=sc960_832"
    ],
    summary: "낙동강 인근 경사 지형을 살린 수평적 저층 매스와 벽돌·노출 콘크리트 조화가 돋보이는 공공건축.",
    description:
      "산지와 낙동강변 경관에 순응하는 낮은 수평 비례로 설계되어 자연 속에 단정하게 자리 잡았습니다. 붉은 벽돌과 노출 콘크리트의 차분한 대비가 지역 공공시설의 품격을 높였습니다.",
    highlight: "경사지를 따라 안정감 있게 펼쳐지는 벽돌·콘크리트 입면의 수평선을 감상해 보세요."
  },
  {
    id: "yeongdeok-stay-roow",
    name: "영덕 스테이 로오우",
    englishName: "Stay Roow Yeongdeok",
    region: "경북",
    address: "경상북도 영덕군 영덕읍 해안도로 일대",
    lat: 36.4150,
    lng: 129.4060,
    architect: "스테이 로오우 설계팀",
    completedYear: 2024,
    awards: [
      { category: "경상북도 건축문화상", label: "2024 경상북도 건축문화상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F421%2F2024%2F08%2F28%2F0007754135_001_20240828091810024.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F421%2F2024%2F08%2F28%2F0007754135_001_20240828091810024.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDEwMDdfMTYy%2FMDAxNzI4MjkwNDg3Mzky.NAczlABcC4VQNk9dlSK4t3pNhCzqVRmtMkzTxiGERkEg.RD-nJ9dGi9DQp7RBEAO0FnRoJlXT_62ZlMCgxlIN22gg.JPEG%2F20240828185226_b9995e607ab2ca859871774747ca03f3_qy7b_%25281%2529.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5656%2F2024%2F08%2F28%2F0000145743_001_20240828095407824.png&type=sc960_832"
    ],
    summary: "영덕 동해안 7번 국도변에 바다 조망을 극대화한 수평·수직 비례의 숙박 건축물.",
    description:
      "거친 동해 바다를 향한 시선을 막지 않으면서 프라이버시를 지키는 정교한 창과 벽의 배치가 돋보이는 작품입니다. 절제된 재료로 바다 풍경을 온전히 돋보이게 합니다.",
    highlight: "수평의 바다와 대비되는 단정한 수직 매스 및 프레임 너머 오션뷰 구도가 매력적입니다."
  },
  {
    id: "gimcheon-innovation-center",
    name: "김천복합혁신센터",
    englishName: "Gimcheon Complex Innovation Center",
    region: "경북",
    address: "경상북도 김천시 율곡동 혁신도시",
    lat: 36.1136,
    lng: 128.1820,
    architect: "디앤비건축사사무소",
    completedYear: 2022,
    awards: [
      { category: "경상북도 건축문화상", label: "2022 경상북도 건축문화상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5533%2F2022%2F10%2F26%2F0000188703_001_20221026163006434.JPG&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5533%2F2022%2F10%2F26%2F0000188703_001_20221026163006434.JPG&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5321%2F2018%2F07%2F16%2F0000109843_001_20180716030524409.jpg&type=sc960_832"
    ],
    summary: "김천혁신도시 주민을 위한 문화·소통·창업 기능을 하나로 엮은 열린 복합 공공건축.",
    description:
      "도서관, 전시, 커뮤니티 공간을 입체적으로 결합해 혁신도시의 활력 거점 역할을 하는 건축물입니다. 밝은 개방감과 명쾌한 동선 계획으로 높은 평가를 받았습니다.",
    highlight: "열린 중앙 아트리움과 주변 공원 녹지로 자연스럽게 이어지는 전면 광장을 살펴보세요."
  },
  {
    id: "yeongdeok-health-center",
    name: "영덕군 보건소 (고래의 꿈)",
    englishName: "Yeongdeok Public Health Center",
    region: "경북",
    address: "경상북도 영덕군 영덕읍 덕곡리",
    lat: 36.4158,
    lng: 129.3652,
    architect: "영덕군 보건소 설계팀",
    completedYear: 2020,
    awards: [
      { category: "경상북도 건축문화상", label: "2020 경상북도 건축문화상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5377%2F2020%2F11%2F01%2F0000160419_001_20201101173731079.jpg&type=sc960_832",
    summary: "영덕의 바다와 고래 이미지를 밝고 친근한 곡선 지붕에 담아낸 지역 공공 보건 건축.",
    description:
      "딱딱하고 권위적인 보건소 이미지를 벗어나 지역민이 편안하게 드나들 수 있도록 밝은 채광과 역동적인 곡선 조형미를 결합해 지역 정체성을 살렸습니다.",
    highlight: "파도와 고래를 연상시키는 경쾌한 지붕선과 따뜻한 진입 마당을 감상해 보세요."
  },
  // === 2010~2018 서울특별시 건축상 대상 & 대구광역시 건축상 대상 ===
  {
    id: "place-1-samseong",
    name: "PLACE 1 (플레이스 1)",
    englishName: "PLACE 1 Samseong",
    region: "서울",
    address: "서울특별시 강남구 영동대로96길 26",
    lat: 37.5094,
    lng: 127.0642,
    architect: "김찬중 (더시스템랩 건축사사무소)",
    completedYear: 2017,
    awards: [
      { category: "서울특별시 건축상", label: "2018 서울특별시 건축상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxOTAxMzFfMjk4%2FMDAxNTQ4ODkxMDgzNTM1.QtTmKUjsDCSlFFz3Cu6mDk_ci3mkFpH0dhpp-aJ0g_og.WA301bYLCiF4DhZlPxE-svUBZyHifwgbIQd0V3TAdHQg.JPEG.laquint%2F_DSC0908ec.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxOTAxMzFfMjk4%2FMDAxNTQ4ODkxMDgzNTM1.QtTmKUjsDCSlFFz3Cu6mDk_ci3mkFpH0dhpp-aJ0g_og.WA301bYLCiF4DhZlPxE-svUBZyHifwgbIQd0V3TAdHQg.JPEG.laquint%2F_DSC0908ec.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxOTAxMzFfMjM0%2FMDAxNTQ4ODkxMDgzODYw.6hIkX5WRVsBviJlTBYUhFPWtQGkaVgy25VR8yK5Ob3gg.7tsM8hYTD2P4J6bI3jzCUqwhjzgtFFCF1hEzpuA-Qmcg.JPEG.laquint%2F_DSC0913ec.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxOTAxMzFfMzUg%2FMDAxNTQ4ODkxMDgyNTA3.oorS-Q8i1HuDScd8uGqNBcuzJVFCrJSMqK-rbj4J91wg.KhI0ra1cSxOqpQa7rYyvQgP6-6adYNrJcB7dCVBiDmAg.JPEG.laquint%2F_DSC0905ec.jpg&type=sc960_832"
    ],
    summary: "삼성동 도심에 맑은 유리 프리즘과 정교한 수직 프레임으로 열린 공간감을 만든 복합 사옥.",
    description:
      "일반적인 닫힌 은행·오피스 빌딩과 달리, 투명한 유리 외피와 층층이 열리는 중정, 공공 휴게 공간을 결합해 도심의 가로 풍경을 시원하게 바꿔 놓았습니다.",
    highlight: "정교한 커튼월 디테일과 저층부에 열린 도심형 광장 구성을 살펴보세요."
  },
  {
    id: "hannae-forest-wisdom",
    name: "한내 지혜의 숲",
    englishName: "Hannae Forest of Wisdom",
    region: "서울",
    address: "서울특별시 노원구 마들로 86-17",
    lat: 37.6251,
    lng: 127.0642,
    architect: "장윤규 (운생동건축사사무소)",
    completedYear: 2016,
    awards: [
      { category: "서울특별시 건축상", label: "2017 서울특별시 건축상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxNzA5MDlfNzEg%2FMDAxNTA0OTUxODMzNzA5.8m_IKqdlZKjaeN7WjFPcvCIeeSTrDiEbMtyzwUTAWrEg.g8WIdOFASdeSbOtmUrWFmIvlX0lbZ_7lbHuP-j81H4Eg.JPEG.yamako05%2F2016-08-09_105806.jpg&type=sc960_832",
    summary: "한내근린공원의 나무를 닮은 박공지붕 군집으로 동네 주민의 책 쉼터를 빚은 공공건축.",
    description:
      "작은 규모지만 박공지붕을 리드미컬하게 겹쳐 숲속 마을 같은 풍경을 만들었습니다. 공원을 찾은 주민과 아이들이 자연스럽게 드나드는 따뜻한 동네 도서관입니다.",
    highlight: "연속된 삼각 박공지붕이 공원의 수목과 만들어내는 경쾌한 스카이라인을 감상해 보세요."
  },
  {
    id: "gusan-library-village",
    name: "구산동도서관마을",
    englishName: "Gusan-dong Library Village",
    region: "서울",
    address: "서울특별시 은평구 연서로13길 29-23",
    lat: 37.6119,
    lng: 126.9125,
    architect: "최재원 (디자인그룹오즈)",
    completedYear: 2015,
    awards: [
      { category: "서울특별시 건축상", label: "2016 서울특별시 건축상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMTEwMTVfODMg%2FMDAxNjM0MjUzNzIzNTA3.7LPQmO0U_OtZwDjCiD5uzC82G-9OwZd2yNx156NxEKsg.Eawnk0mRJ1b2V2clIZeXY4u1KYnhDLWb2CEhON4Pz5Mg.JPEG.geou%2F20211014_162156.jpg&type=sc960_832",
    summary: "오래된 다세대 주택 3채를 허물지 않고 골목째 이어 붙여 만든 독창적인 마을형 도서관.",
    description:
      "주민들의 서명으로 탄생한 도서관으로, 기존 주택의 벽돌과 골목길을 내부 서가·열람실로 그대로 살려 ‘마을 전체가 도서관’이 되는 감동적인 재생 건축을 완성했습니다.",
    highlight: "옛 골목길이 실내 서가 복도로 바뀌어 있는 독특한 공간 경험을 직접 걸어보세요."
  },
  {
    id: "yoon-dongju-museum",
    name: "윤동주문학관",
    englishName: "Yun Dong-ju Literature House",
    region: "서울",
    address: "서울특별시 종로구 창의문로 119",
    lat: 37.5924,
    lng: 126.9669,
    architect: "이소진 (아뜰리에 리옹 서울)",
    completedYear: 2012,
    awards: [
      { category: "서울특별시 건축상", label: "2014 서울특별시 건축상 대상" }
    ],
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/%EC%9C%A4%EB%8F%99%EC%A3%BC%EB%AC%B8%ED%95%99%EA%B4%80_180707_01.jpg?width=960",
    photos: [
      "https://commons.wikimedia.org/wiki/Special:FilePath/%EC%9C%A4%EB%8F%99%EC%A3%BC%EB%AC%B8%ED%95%99%EA%B4%80_180707_01.jpg?width=960",
      "https://commons.wikimedia.org/wiki/Special:FilePath/%EC%9C%A4%EB%8F%99%EC%A3%BC_%EB%AC%B8%ED%95%99%EA%B4%80_180707_02.jpg?width=960",
      "https://commons.wikimedia.org/wiki/Special:FilePath/Yoon_Dongju_02_(7869285798).jpg?width=960"
    ],
    summary: "버려진 청운수도가압장의 물탱크를 ‘열린 우물’과 사색의 방으로 바꾼 시적인 재생 건축.",
    description:
      "인왕산 자락의 폐쇄된 물탱크 2개를 허물지 않고, 천장을 튼 ‘열린 우물’과 어두운 ‘닫힌 우물’ 전시실로 되살려 윤동주 시인의 시 세계를 공간으로 빚어냈습니다.",
    highlight: "물탱크 천장이 뚫려 하늘만 네모나게 보이는 제2전시실(열린 우물)의 고요한 울림이 압권입니다."
  },
  {
    id: "sema-bukseoul",
    name: "서울시립 북서울미술관",
    englishName: "SeMA, Buk-Seoul Museum of Art",
    region: "서울",
    address: "서울특별시 노원구 동일로 1238",
    lat: 37.6407,
    lng: 127.0668,
    architect: "한종률 (삼우종합건축사사무소)",
    completedYear: 2013,
    awards: [
      { category: "서울특별시 건축상", label: "2013 서울특별시 건축상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5090%2F2013%2F09%2F10%2F20130910000126_0_59_20130910094805.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5090%2F2013%2F09%2F10%2F20130910000126_0_59_20130910094805.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20131116_171%2Fksjnn_1384606661014fgFXn_JPEG%2FIMG_2257.JPG&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20160903_276%2Fmshmsc_1472879339639ku8Cr_JPEG%2F%25BC%25AD%25BF%25EF%25BD%25C3%25B8%25B3_%25BA%25CF%25BC%25AD%25BF%25EF%25B9%25CC%25BC%25FA%25B0%25FC_%25282%2529.JPG&type=sc960_832"
    ],
    summary: "공원의 지형을 그대로 타고 흐르는 지붕과 열린 마당으로 일상 속 미술관을 구현한 수작.",
    description:
      "등나무근린공원과 경계 없이 어우러지도록 지형을 따라 부드럽게 내려앉은 저층 미술관입니다. 전시를 보지 않더라도 산책하며 오르내릴 수 있는 열린 지붕 정원이 사랑받습니다.",
    highlight: "공원에서 미술관 옥상 잔디로 이어지는 완만한 경사로와 밝은 로비를 걸어보세요."
  },
  {
    id: "ssu-student-union",
    name: "숭실대학교 학생회관",
    englishName: "Soongsil University Student Union",
    region: "서울",
    address: "서울특별시 동작구 상도로 369",
    lat: 37.4963,
    lng: 126.9572,
    architect: "최문규 (가아건축사사무소)",
    completedYear: 2011,
    awards: [
      { category: "서울특별시 건축상", label: "2012 서울특별시 건축상 대상" },
      { category: "한국건축문화대상", label: "2013 한국건축문화대상 민간 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5035%2F2012%2F08%2F25%2F2012082525546715.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5035%2F2012%2F08%2F25%2F2012082525546715.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxODAxMjBfMjAy%2FMDAxNTE2MzgzNDY5Mzc0.608rx_hvaUl9yDb-ZOfNEN6rgyQOpKKTRfWzuVDb2Ykg.snyNnt0g0NaLsQ1Gv3fayiFETWjUbyTQhM9geE5JYoIg.JPEG.laquint%2F_DSC5961.JPG&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20130204_20%2Fviewpt_1359954600047vyiyb_JPEG%2FSPACE_SU_201106_035.jpg&type=sc960_832"
    ],
    summary: "경사진 캠퍼스 지형 속에 거대한 계단식 거리와 테라스를 품어낸 학생들의 열린 광장.",
    description:
      "숭실대의 가파른 단차를 건축적 즐거움으로 바꾼 대표작입니다. 붉은 벽돌과 투명한 유리, 길게 이어지는 외부 계단이 캠퍼스의 위아래를 자연스럽게 이어줍니다.",
    highlight: "건물을 관통해 오르는 거대한 외부 계단과 층층이 열리는 테라스에서 캠퍼스를 내려다보세요."
  },
  {
    id: "times-square-seoul",
    name: "영등포 타임스퀘어",
    englishName: "Times Square Seoul",
    region: "서울",
    address: "서울특별시 영등포구 영중로 15",
    lat: 37.5170,
    lng: 126.9032,
    architect: "이필훈 (정림건축종합건축사사무소)",
    completedYear: 2009,
    awards: [
      { category: "서울특별시 건축상", label: "2010 서울특별시 건축상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20101014_173%2Fawaromi_1287044488872RTOR5_JPEG%2F%25C5%25B8%25C0%25D3%25BD%25BA%25C4%25F9%25BE%25EE-01.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20101014_173%2Fawaromi_1287044488872RTOR5_JPEG%2F%25C5%25B8%25C0%25D3%25BD%25BA%25C4%25F9%25BE%25EE-01.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20101014_246%2Fawaromi_1287044489852A7AX3_JPEG%2F%25C5%25B8%25C0%25D3%25BD%25BA%25C4%25F9%25BE%25EE-06.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20101014_53%2Fawaromi_1287041854564ss4qm_JPEG%2FIMG_9666.jpg&type=sc960_832"
    ],
    summary: "거대한 유리 아트리움으로 영등포 도심에 빛과 활력을 불어넣은 복합쇼핑공간.",
    description:
      "옛 방직공장 부지를 복합문화공간으로 재생하며, 5층 높이의 투명한 중앙 아트리움을 통해 실내에서도 하늘과 자연광을 온전히 느끼게 설계했습니다.",
    highlight: "중앙 아트리움의 압도적인 유리 지붕과 옛 경성방직 사무동 보존 건물의 대비를 살펴보세요."
  },
  {
    id: "daegu-samsung-creative",
    name: "대구삼성창조캠퍼스",
    englishName: "Daegu Samsung Creative Campus",
    region: "대구",
    address: "대구광역시 북구 호암로 51",
    lat: 35.8857,
    lng: 128.5964,
    architect: "삼우종합건축사사무소",
    completedYear: 2017,
    awards: [
      { category: "대구광역시 건축상", label: "2018 대구광역시 건축상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDExMjBfMjY4%2FMDAxNzMyMDg5MzAxNDA4.0_exd35x1bGryaysmPC5LqFtjHp2DOLOR4lkDh81yh4g.jsx4swZbctC05e-TihXWowXWM03ajcbDw8kPCSNb3cwg.JPEG%2Finside_1_middle_img.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDExMjBfMjY4%2FMDAxNzMyMDg5MzAxNDA4.0_exd35x1bGryaysmPC5LqFtjHp2DOLOR4lkDh81yh4g.jsx4swZbctC05e-TihXWowXWM03ajcbDw8kPCSNb3cwg.JPEG%2Finside_1_middle_img.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMTExMTJfNzYg%2FMDAxNjM2NzEwOTU3MDA1.pkC4iFsKvS935kupq2dA_xonYrTcz8KLkJdS4RttLiog.h3txZH-AwDQzjmrHzlUiE7c96CJU5-HdAjM5bJZUe8Qg.JPEG.hohong21%2FIMG_2608.JPG&type=sc960_832"
    ],
    summary: "옛 제일모직 공장의 근대 붉은 벽돌 유산을 시민 문화·창업 공간으로 되살린 대구 대표 재생 건축.",
    description:
      "오랜 산업 유산인 제일모직 기숙사와 공장 건물을 보존·리모델링하고 넓은 잔디광장과 현대적 문화시설을 결합해 대구 도심의 활기찬 명소로 탈바꿈시켰습니다.",
    highlight: "고풍스러운 붉은 벽돌 건물들과 넓은 잔디광장, 현대식 파빌리온이 어우러지는 풍경이 매력적입니다."
  },
  // === 부산다운 건축상 대상 (2014) & 한국건축가협회상 베스트7 (2021~2024) ===
  {
    id: "kiswire-center",
    name: "부산 키스와이어센터 (F1963)",
    englishName: "Kiswire Center",
    region: "부산",
    address: "부산광역시 수영구 구락로123번길 20",
    lat: 35.1763,
    lng: 129.1147,
    architect: "조병수 (BCHO Architects)",
    completedYear: 2013,
    awards: [
      { category: "부산다운 건축상", label: "2014 부산다운 건축상 대상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2F20141204_170%2Fksunguni_1417673846878xqo32_JPEG%2FDSC_0581.JPG&type=sc960_832",
    summary: "고려제강의 와이어 기술을 구조 미학으로 승화시킨 부산 수영구의 대표 현대건축.",
    description:
      "철사(와이어)로 지붕을 공중에 매단 듯 띄워 기둥 없는 대공간을 구현하고, 주변 대나무 숲과 옛 공장 부지(F1963)가 어우러져 부산만의 산업·문화 재생 축을 형성합니다.",
    highlight: "대나무 숲 사이로 드러나는 공중에 뜬 강철 매스와 가느다란 와이어의 긴장감이 압권입니다."
  },
  {
    id: "namyang-cathedral",
    name: "남양성모성지 대성당",
    englishName: "Namyang Shrine Cathedral",
    region: "경기",
    address: "경기도 화성시 남양읍 남양성지로 112",
    lat: 37.2116,
    lng: 126.8294,
    architect: "마리오 보타 (Mario Botta) · 바실리오 스키라",
    completedYear: 2021,
    awards: [
      { category: "한국건축가협회상", label: "2024 한국건축가협회상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTEwMTNfMjM5%2FMDAxNzYwMzE5NzA0Mjk1.pk4BwcGZsdEnK8KotYiNGhhsxCKc4CbXR_N3P5pOTIIg.qBsqgntopmNJrAvgscOriCEvjsJnGEe6HZE5cW355Ogg.JPEG%2FIMG_1813.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTEwMTNfMjM5%2FMDAxNzYwMzE5NzA0Mjk1.pk4BwcGZsdEnK8KotYiNGhhsxCKc4CbXR_N3P5pOTIIg.qBsqgntopmNJrAvgscOriCEvjsJnGEe6HZE5cW355Ogg.JPEG%2FIMG_1813.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMjA4MTNfMjMw%2FMDAxNjYwMzc3MDg2Mzk4.t_tTyN98jkqADrs181P7qBagsfva0ApPC7VCP6uASc4g.mX53vcaouttqOm9nzdkcfMrbmp65mCaKVhA5eX6jnX8g.JPEG.bver1112%2FIMG%25A3%25DF20220810%25A3%25DF183134453.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5691%2F2023%2F07%2F01%2F0000007685_001_20230701002206424.jpg&type=sc960_832"
    ],
    summary: "세계적 거장 마리오 보타가 붉은 벽돌과 두 개의 빛의 탑으로 빚어낸 경건한 대성당.",
    description:
      "거대한 원통형 적벽돌 매스 위로 비스듬히 솟아오른 두 개의 채광탑이 실내 제대 위로 숭고한 자연광을 쏟아냅니다. 침묵과 빛의 건축이 선사하는 깊은 울림을 경험할 수 있습니다.",
    highlight: "예배당 천창에서 시시각각 내려오는 빛의 기둥과 붉은 벽돌의 압도적인 질감을 느껴보세요."
  },
  {
    id: "leeahn-gallery-daegu",
    name: "리안갤러리 본관",
    englishName: "Leeahn Gallery Daegu",
    region: "대구",
    address: "대구광역시 중구 달구벌대로 2051",
    lat: 35.8648,
    lng: 128.5906,
    architect: "김찬중 (더시스템랩) · 리안갤러리 설계팀",
    completedYear: 2023,
    awards: [
      { category: "한국건축가협회상", label: "2024 한국건축가협회상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDA1MjBfMjYw%2FMDAxNzE2MTc5ODc0NzQ0.zAhCNuCmbm7KTMg9OH4twpJzo2KR2uIiAgJqJuzOSfwg.sADli1DwS4sZYsTDF9o0kHMBOUnFPNWou0w_1yhuj-Ig.JPEG%2F1.JPG&type=sc960_832",
    summary: "절제된 콘크리트와 정교한 자연광 유입으로 작품에 몰입하게 만드는 대구 대표 갤러리.",
    description:
      "분주한 도심 대로변에서 한 걸음 들어와 고요한 예술의 시간을 누릴 수 있도록 비례와 빛을 치밀하게 다듬은 현대미술 갤러리입니다.",
    highlight: "단정한 노출 콘크리트 파사드와 층고 높은 전시실의 차분한 자연광을 감상해 보세요."
  },
  {
    id: "hd-hyundai-grc",
    name: "HD현대 글로벌 R&D센터 (GRC)",
    englishName: "HD Hyundai Global R&D Center",
    region: "경기",
    address: "경기도 성남시 분당구 분당수서로 477",
    lat: 37.3679,
    lng: 127.1072,
    architect: "니켄 세케이 (Nikken Sekkei) · 희림건축",
    completedYear: 2022,
    awards: [
      { category: "한국건축가협회상", label: "2024 한국건축가협회상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F003%2F2024%2F12%2F13%2FNISI20241213_0001728119_web_20241213142200_20241213142616069.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F003%2F2024%2F12%2F13%2FNISI20241213_0001728119_web_20241213142200_20241213142616069.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA5MDVfMTA0%2FMDAxNzU3MDYyMzkwNDUw.XXAZpli9KYJ2L1pJct99CTBsnoYfRVqWleWVm4NHHEog.EmDzWmyexBuNGabBAdjR4xP0PT_sXIlc0CuMlC-4Hogg.JPEG%2FKakaoTalk_20250629_010504596_08.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA5MDNfMTc3%2FMDAxNzU2OTAzMjY5MjU2.2xe-Ijoy5bkDj2CANr2DwKeN-WfVQxVddkETxDH6Cu8g.Bhzmn6BBUTZtIyM8vGEtnbpI5CCHvkl8I8TUYcKorr0g.JPEG%2FKakaoTalk_20250629_010504596_24.jpg&type=sc960_832"
    ],
    summary: "거대한 정방형 큐브 안팎으로 노출된 강렬한 구조 격자가 돋보이는 미래형 R&D 사옥.",
    description:
      "거대한 중앙 아트리움을 중심으로 연구·업무 공간이 유연하게 연결되며, 묵직하면서도 정교한 그리드 파사드로 강렬한 도시적 존재감을 드러냅니다.",
    highlight: "정교한 철골·유리 그리드가 빚어내는 원근감과 압도적인 중앙 아트리움을 살펴보세요."
  },
  {
    id: "yoo-dongryong-museum",
    name: "유동룡 미술관 (이타미 준 미술관)",
    englishName: "Itami Jun Museum",
    region: "제주",
    address: "제주특별자치도 제주시 한경면 저지14길 35",
    lat: 33.3375,
    lng: 126.2591,
    architect: "유이화 (ITM건축사사무소)",
    completedYear: 2022,
    awards: [
      { category: "한국건축가협회상", label: "2023 한국건축가협회상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMzA0MjJfMTUg%2FMDAxNjgyMTMxMjQwNTEx.CgfeSd3UuoOwKeE26mHlqyFZLi12o_u0e-52FHiLj8Ig.Z8ekfbI7btqiD_-J1jEfc0bPmZjd43l3hd0FklSyG3Eg.JPEG.wingsnote2020%2Foutput_2709242174.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMzA0MjJfMTUg%2FMDAxNjgyMTMxMjQwNTEx.CgfeSd3UuoOwKeE26mHlqyFZLi12o_u0e-52FHiLj8Ig.Z8ekfbI7btqiD_-J1jEfc0bPmZjd43l3hd0FklSyG3Eg.JPEG.wingsnote2020%2Foutput_2709242174.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMjEyMjhfMjU2%2FMDAxNjcyMjExOTQ2Njcy.3WA8d3SrjDFbSUs4C4RIelSdrDXsO4UDCqtPE0GIG1gg.td6dhbmB5mSQ8T-1xeU9ErZ2D64NB-WQH6hIPYUgQTEg.JPEG.tmzktl07%2F1672183171284.jpg&type=sc960_832"
    ],
    summary: "‘바람의 건축가’ 이타미 준의 정신을 먹빛 소나무 송판 콘크리트와 곡선으로 기린 미술관.",
    description:
      "제주 저지문화예술인마을에 자리해 바람과 빛, 흙과 돌의 온기를 섬세하게 담아낸 공간입니다. 이타미 준의 건축 여정을 그의 딸 유이화 건축가가 감동적으로 풀어냈습니다.",
    highlight: "송판 무늬가 찍힌 어두운 곡선 외피와 하늘을 향해 열린 고요한 중정을 감상해 보세요."
  },
  {
    id: "odong-forest-library",
    name: "오동 숲속도서관",
    englishName: "Odong Forest Library",
    region: "서울",
    address: "서울특별시 성북구 화랑로13가길 110-10",
    lat: 37.6064,
    lng: 127.0398,
    architect: "장윤규 (운생동건축사사무소)",
    completedYear: 2023,
    awards: [
      { category: "한국건축가협회상", label: "2023 한국건축가협회상" },
      { category: "서울특별시 건축상", label: "2024 서울특별시 건축상 최우수상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMzExMDZfMjQ2%2FMDAxNjk5Mjc3NDA3MTM2.3NTgQd9isi_za_ldVL1CVn5BBnVwJIGejrzfn1RAFEAg.j3F-rso0Fie3x9BXE_YiomLbxSWhD19QlBYM0f-48Pgg.JPEG.eyeshim%2FIMG_5679.JPG&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMzExMDZfMjQ2%2FMDAxNjk5Mjc3NDA3MTM2.3NTgQd9isi_za_ldVL1CVn5BBnVwJIGejrzfn1RAFEAg.j3F-rso0Fie3x9BXE_YiomLbxSWhD19QlBYM0f-48Pgg.JPEG.eyeshim%2FIMG_5679.JPG&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F277%2F2024%2F07%2F31%2F0005453014_001_20240731071113814.jpg&type=sc960_832"
    ],
    summary: "오동근린공원의 낡은 파쇄장 부지를 따뜻한 목조 지붕과 통창의 숲속 도서관으로 재생.",
    description:
      "산책로를 따라 길게 이어지는 목재 루버와 전면 유리창 덕분에 사계절 숲 풍경 속에서 책을 읽을 수 있는 서울 대표 힐링 공공도서관입니다.",
    highlight: "길게 뻗은 내부 목재 서가와 통창 너머로 펼쳐지는 사계절 숲 풍경이 매력적입니다."
  },
  {
    id: "space-k-seoul",
    name: "스페이스 K 서울",
    englishName: "Space K Seoul",
    region: "서울",
    address: "서울특별시 강서구 마곡중앙8로 32",
    lat: 37.5625,
    lng: 126.8261,
    architect: "조민석 (매스스터디스)",
    completedYear: 2020,
    awards: [
      { category: "한국건축가협회상", label: "2021 한국건축가협회상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMDEwMDZfNTMg%2FMDAxNjAxOTY2NzEyNjIz._6H6v4NL12nfNrVVYUOTRvNa5_dmlz0CPJVVn3Zz-Uog.lTA08orQ5kLo6DawFGV59h9aK62jt0Q1G7qABfvV9tcg.PNG.designpress2016%2FspaceK_010.png&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMDEwMDZfNTMg%2FMDAxNjAxOTY2NzEyNjIz._6H6v4NL12nfNrVVYUOTRvNa5_dmlz0CPJVVn3Zz-Uog.lTA08orQ5kLo6DawFGV59h9aK62jt0Q1G7qABfvV9tcg.PNG.designpress2016%2FspaceK_010.png&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F008%2F2020%2F09%2F15%2F0004471100_001_20200916041824820.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F469%2F2020%2F09%2F21%2F0000537547_001_20200922061055415.jpg&type=sc960_832"
    ],
    summary: "평평한 마곡지구에 4개의 언덕과 3개의 아치로 새로운 지형을 빚어낸 현대미술관.",
    description:
      "거대한 빌딩들 사이에서 공원과 어우러지는 부드러운 곡선 매스로 숨 쉴 틈을 만들어 주며, 노출 콘크리트와 벽돌이 조화를 이루는 공간입니다.",
    highlight: "공원과 이어지는 유려한 곡선 입면과 아치형 진입구의 시원한 개방감을 느껴보세요."
  },
  {
    id: "inwang-shelter",
    name: "인왕 3분초 숲속쉼터",
    englishName: "Inwangsan Forest Shelter",
    region: "서울",
    address: "서울특별시 종로구 인왕산로 172",
    lat: 37.5882,
    lng: 126.9605,
    architect: "조남호 (솔토지빈건축사사무소)",
    completedYear: 2020,
    awards: [
      { category: "한국건축가협회상", label: "2021 한국건축가협회상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5784%2F2022%2F01%2F06%2F0000002687_002_20220106091203447.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5784%2F2022%2F01%2F06%2F0000002687_002_20220106091203447.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDEyMTJfMjM1%2FMDAxNzMzOTk1OTUyNDI1.9b8daV7ELdObIzo4-9x7HklzpeMbyRcPW74-woPk2fMg.JhSe4njLwRtK1_EvN2Gyt58rXiYpL0GM7W3Uz3tn2mEg.JPEG%2FSE-ba60c2e7-5d7d-48de-9d4d-7804c8f89708_%25281%2529.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMTEyMzBfMTkw%2FMDAxNjQwODUwNTEwOTU0.LFJYNPDPGRYG2XdnSADkJGAJCFYtkRSWXrEKz9pw0_4g.Vn2AoPUIa5kVxSgStpfe-54AX-iHwsSUGAhggv_MfiUg.JPEG.youngbly%2FIMG_0648.jpg&type=sc960_832"
    ],
    summary: "군사 초소였던 콘크리트 벙커 위에 따뜻한 목조 서재를 얹어 서울을 내려다보는 숲속 쉼터.",
    description:
      "분단과 통제의 흔적이었던 인왕산 3분초를 철거하는 대신, 그 위에 정교한 목조 지붕과 열린 창을 더해 시민들이 사색하고 쉬는 공간으로 재생했습니다.",
    highlight: "옛 군사 초소의 콘크리트 기단과 새로 얹은 경쾌한 목구조 지붕의 대비를 살펴보세요."
  },
  {
    id: "sinheung-market",
    name: "해방촌 신흥시장",
    englishName: "Sinheung Market Regeneration",
    region: "서울",
    address: "서울특별시 용산구 신흥로 95-9",
    lat: 37.5433,
    lng: 126.9854,
    architect: "신흥시장 환경개선 설계팀",
    completedYear: 2021,
    awards: [
      { category: "한국건축가협회상", label: "2022 한국건축가협회상" }
    ],
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F003%2F2025%2F05%2F14%2FNISI20250514_0001841972_web_20250514114734_20250514142031333.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F003%2F2025%2F05%2F14%2FNISI20250514_0001841972_web_20250514114734_20250514142031333.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTAzMThfMjQx%2FMDAxNzQyMjc2NzkxMjIw.Rt_nk-mZe7SHTk7FFP0KCH0nSm1nLTIjOtJlKCk5zlwg.UNRFuwvBxYij-Ia94J4qsYtyPv3hpbaVDBgoeWk1-Vwg.JPEG%2FIMG_1076.JPG&type=sc960_832"
    ],
    summary: "낡은 슬레이트 지붕을 반투명 구름 지붕(캐노피)으로 교체해 시장 골목을 되살린 도시재생.",
    description:
      "어둡고 낡았던 해방촌 전통시장의 골격은 지키면서도 가볍고 투명한 지붕을 얹어 빛과 바람이 통하는 활기찬 골목 공간으로 거듭났습니다.",
    highlight: "하늘빛이 은은하게 투과되는 반투명 캐노피 아래의 활기찬 골목 풍경을 걸어보세요."
  }
];
