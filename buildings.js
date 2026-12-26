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
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F018%2F2024%2F08%2F22%2F0005816953_001_20240822111611002.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F018%2F2024%2F08%2F22%2F0005816953_001_20240822111611002.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMDA3MDFfMjI3%2FMDAxNTkzNTc2MjMwMDI0.fTiGGqKzhO9cVJVDLaGyBQzIq2BwsDAC4cLxoPjSS9cg.3X3ElaRdkBXkVIcWHnkOTUn-T1yUJkn4_WElPqYHvVEg.PNG.hkc0929%2F202006301334247230227-2-144159.png&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F5138%2F2021%2F09%2F27%2F0000321477_001_20210927142012944.png&type=sc960_832"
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
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA3MzFfMTQg%2FMDAxNzUzOTM1ODA1MTA4.G8s4x5w-VyAGeEaNR1tOpIPxbAAVuXZU6QLYyER-oJwg.s1-3U3haXgLm8i-rE0Ylc2faHj2cVGr4_YgQ8nORVcUg.JPEG%2FKakaoTalk_20250614_230119945.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA3MzFfMTQg%2FMDAxNzUzOTM1ODA1MTA4.G8s4x5w-VyAGeEaNR1tOpIPxbAAVuXZU6QLYyER-oJwg.s1-3U3haXgLm8i-rE0Ylc2faHj2cVGr4_YgQ8nORVcUg.JPEG%2FKakaoTalk_20250614_230119945.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTA4MDhfODIg%2FMDAxNzU0NjIwOTM3Mjc2.qrqfQW23xLQE_HKe_537dsz8TA6dJOJLYxToOwNKQBwg.ey3ZEzyTya1wDX4FMwDe3fuUO_g4c3atxorO90Jl-94g.JPEG%2F20250529_163754.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F001%2F2024%2F10%2F29%2FAKR20241029056000003_01_i_P4_20241029110124962.jpg&type=sc960_832"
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
    photo: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMzEyMjZfMTkw%2FMDAxNzAzNTYzNDcyMDAw.b84Z1CkwNJGn2gjCRO1Gcp7fPXuaUC3fH4y3n5oJGOAg.PTkIC6hi5umEqTqlxc1q5GlaUJl6jqhVKQMnqHNngQIg.JPEG.designpress2016%2F2-07_%25C0%25AF%25B7%25A6%252B%25B0%25AD%25B9%25CE%25B1%25B8.jpg&type=sc960_832",
    photos: [
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMzEyMjZfMTkw%2FMDAxNzAzNTYzNDcyMDAw.b84Z1CkwNJGn2gjCRO1Gcp7fPXuaUC3fH4y3n5oJGOAg.PTkIC6hi5umEqTqlxc1q5GlaUJl6jqhVKQMnqHNngQIg.JPEG.designpress2016%2F2-07_%25C0%25AF%25B7%25A6%252B%25B0%25AD%25B9%25CE%25B1%25B8.jpg&type=sc960_832",
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMzAxMDRfMTE1%2FMDAxNjcyODI5NjUzMTE5.1fdidhBFu_KbyYNbicd0oBuDcKmhu8gmnzePxXzut0kg.WOk9QTyP0BUnkVAe1Ux9r5-AsiRLCsBhe5ir3DycTPgg.JPEG.scv5319%2FK-042.jpg&type=sc960_832"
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
  }
];
