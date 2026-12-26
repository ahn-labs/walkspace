// 한국어 / 영어 UI 번역 및 건물 데이터 영문 사전
const UI_TEXT = {
  ko: {
    pageTitle: "공간을 걷다",
    appTitle: "공간을 걷다",
    appSubtitle: "수상 건축물의 위치 · 사진 · 해설을 한눈에 보는 답사 가이드",
    themeDark: "🌙 다크",
    themeLight: "☀️ 라이트",
    awardsGuideBtn: "🏆 상 안내",
    langToggle: "EN",
    viewGrid: "카드 보기",
    viewMap: "지도 보기",
    searchPlaceholder: "건물명, 설계자, 지역, 수상명 검색...",
    clearSearch: "검색어 지우기",
    allAwards: "모든 건축상",
    allRegions: "모든 지역",
    visitedAll: "전체",
    visitedOnly: "방문 완료",
    wishlistOnly: "가보고 싶음",
    unvisitedOnly: "미방문",
    sortAwardYear: "수상 최신순",
    sortCompletedYear: "준공 최신순",
    sortName: "이름순",
    sortDistance: "가까운 순 (GPS)",
    btnNearby: "📍 내 주변",
    btnNearbyOn: "📍 위치 기준 ON",
    btnBackup: "백업",
    btnRestore: "복원",
    gpsLoading: "현재 위치를 확인하는 중...",
    gpsError: "위치 정보를 가져올 수 없습니다.",
    gpsReady: "가까운 순으로 정렬했습니다.",
    backupDone: "답사 기록을 JSON으로 저장했습니다.",
    restoreDone: "답사 기록을 복원했습니다.",
    restoreError: "올바른 백업 파일이 아닙니다.",
    wishAdd: "☆ 가보고 싶음",
    wishDone: "★ 찜 완료",
    wishTitleAdd: "가고 싶은 곳으로 찜하기",
    wishTitleRemove: "찜 해제",
    noteHeading: "내 답사 기록",
    notePlaceholder: "한 줄 감상을 남겨보세요...",
    guideTitle: "한국의 주요 건축상 안내",
    guideSubtitle: "이 앱에 수록된 대표 건축상들을 간단히 소개합니다.",
    resultCount: (n) => `총 ${n}개 건축물`,
    visitedProgress: (done, total, pct) => `방문 ${done} / ${total} (${pct}%)`,
    resetFilters: "필터 초기화",
    emptyTitle: "조건에 맞는 건축물이 없습니다.",
    emptyDesc: "검색어나 필터를 초기화해 다시 확인해 보세요.",
    mapSidebarTitle: "목록에서 건물 선택",
    mapDetailBtn: "상세 보기",
    mapOpenGoogle: "카카오맵 열기",
    mapKakaoView: "카카오맵 위치 보기",
    mapKakaoDir: "카카오맵 길찾기",
    mapKakaoNote: "카카오 개발자센터에서 무료 JavaScript 앱 키를 발급받아 알려주시면, 이 화면 안에 66곳 핀이 찍힌 실시간 카카오맵을 바로 넣어드립니다.",
    visitCheck: "방문 체크",
    visitDone: "✓ 방문 완료",
    visitShort: "✓ 방문",
    visitTitleAdd: "방문 완료로 표시",
    visitTitleRemove: "방문 완료 취소",
    photoSearch: "사진 검색 ↗",
    labelArchitect: "설계자",
    labelCompleted: "준공",
    labelLocation: "위치",
    labelFromHere: "현재 위치에서",
    btnCalcDistance: "📍 거리 · 소요시간 확인",
    driveEstimate: (km, timeText) => `약 ${km} km · 차로 ${timeText}`,
    driveNote: "(직선·도로 계수 추정)",
    hourUnit: (h) => `${h}시간`,
    minUnit: (m) => `${m}분`,
    labelDescription: "건물 설명",
    labelHighlight: "관람 포인트",
    yearSuffix: (y) => `${y}년`,
    btnShowOnMap: "구글맵에서 보기",
    btnMorePhotos: "사진 더 보기",
    btnGoogleDir: "구글맵 길찾기",
    btnNaver: "네이버 지도",
    btnKakao: "카카오맵",
    mapLang: "ko"
  },
  en: {
    pageTitle: "Walk the Space",
    appTitle: "Walk the Space",
    appSubtitle: "A field guide to award-winning buildings, locations, photos & stories",
    themeDark: "🌙 Dark",
    themeLight: "☀️ Light",
    awardsGuideBtn: "🏆 Awards",
    langToggle: "한국어",
    viewGrid: "Grid",
    viewMap: "Map",
    searchPlaceholder: "Search building, architect, region, award...",
    clearSearch: "Clear search",
    allAwards: "All Awards",
    allRegions: "All Regions",
    visitedAll: "All",
    visitedOnly: "Visited",
    wishlistOnly: "Wishlist",
    unvisitedOnly: "Not Visited",
    sortAwardYear: "Latest Award",
    sortCompletedYear: "Newest Built",
    sortName: "Name (A–Z)",
    sortDistance: "Nearest First (GPS)",
    btnNearby: "📍 Nearby",
    btnNearbyOn: "📍 GPS On",
    btnBackup: "Backup",
    btnRestore: "Restore",
    gpsLoading: "Getting your location...",
    gpsError: "Unable to access your location.",
    gpsReady: "Sorted by distance.",
    backupDone: "Records exported as JSON.",
    restoreDone: "Records restored.",
    restoreError: "Invalid backup file.",
    wishAdd: "☆ Wishlist",
    wishDone: "★ Saved",
    wishTitleAdd: "Save to wishlist",
    wishTitleRemove: "Remove from wishlist",
    noteHeading: "My Field Notes",
    notePlaceholder: "Write a short impression...",
    guideTitle: "Korean Architecture Awards Guide",
    guideSubtitle: "A quick overview of the awards featured in this app.",
    resultCount: (n) => `${n} building${n === 1 ? "" : "s"}`,
    visitedProgress: (done, total, pct) => `Visited ${done} / ${total} (${pct}%)`,
    resetFilters: "Reset Filters",
    emptyTitle: "No buildings match your filters.",
    emptyDesc: "Try clearing your search or changing the filters.",
    mapSidebarTitle: "Select a building",
    mapDetailBtn: "View Details",
    mapOpenGoogle: "Open Kakao Map",
    mapKakaoView: "View on Kakao Map",
    mapKakaoDir: "Kakao Directions",
    mapKakaoNote: "Share a free Kakao Developers JavaScript App Key to enable an interactive embedded Kakao Map with all 66 pins right here.",
    visitCheck: "Mark Visited",
    visitDone: "✓ Visited",
    visitShort: "✓ Visited",
    visitTitleAdd: "Mark as visited",
    visitTitleRemove: "Remove visited mark",
    photoSearch: "Search Photos ↗",
    labelArchitect: "Architect",
    labelCompleted: "Completed",
    labelLocation: "Address",
    labelFromHere: "From My Location",
    btnCalcDistance: "📍 Check Distance & Drive Time",
    driveEstimate: (km, timeText) => `~${km} km · ${timeText} by car`,
    driveNote: "(estimated)",
    hourUnit: (h) => `${h}h`,
    minUnit: (m) => `${m}m`,
    labelDescription: "Overview",
    labelHighlight: "Highlights",
    yearSuffix: (y) => `${y}`,
    btnShowOnMap: "View on Map",
    btnMorePhotos: "More Photos",
    btnGoogleDir: "Google Maps",
    btnNaver: "Naver Map",
    btnKakao: "Kakao Map",
    mapLang: "en"
  }
};

const REGION_EN = {
  "서울": "Seoul",
  "인천": "Incheon",
  "경기": "Gyeonggi",
  "세종": "Sejong",
  "부산": "Busan",
  "충북": "Chungbuk",
  "경남": "Gyeongnam",
  "제주": "Jeju",
  "전북": "Jeonbuk",
  "강원": "Gangwon",
  "충남": "Chungnam",
  "전남": "Jeonnam",
  "대구": "Daegu",
  "경북": "Gyeongbuk"
};

const REGION_GROUPS = [
  { key: "서울", label: "서울", en: "Seoul", members: ["서울"], center: { lat: 37.5519, lng: 126.9918, level: 8 } },
  { key: "인천·경기", label: "인천 · 경기", en: "Incheon · Gyeonggi", members: ["인천", "경기"], center: { lat: 37.4138, lng: 126.9500, level: 10 } },
  { key: "부산·경남", label: "부산 · 경남", en: "Busan · Gyeongnam", members: ["부산", "경남"], center: { lat: 35.1500, lng: 128.9200, level: 10 } },
  { key: "대구·경북", label: "대구 · 경북", en: "Daegu · Gyeongbuk", members: ["대구", "경북"], center: { lat: 36.1200, lng: 128.7500, level: 11 } },
  { key: "충청·세종", label: "충청 · 세종", en: "Chungcheong · Sejong", members: ["세종", "충북", "충남"], center: { lat: 36.4500, lng: 127.0500, level: 10 } },
  { key: "강원", label: "강원", en: "Gangwon", members: ["강원"], center: { lat: 37.7955, lng: 128.9189, level: 9 } },
  { key: "전북·전남", label: "전북 · 전남", en: "Jeonbuk · Jeonnam", members: ["전북", "전남"], center: { lat: 35.3000, lng: 126.9000, level: 11 } },
  { key: "제주", label: "제주", en: "Jeju", members: ["제주"], center: { lat: 33.3617, lng: 126.5292, level: 10 } }
];

const AWARD_CAT_EN = {
  "한국건축문화대상": "Korea Architecture Award",
  "한국건축가협회상": "KIA Prize",
  "서울특별시 건축상": "Seoul Architecture Award",
  "김수근건축상": "Kim Swoo Geun Prize",
  "부산다운 건축상": "Busan Architecture Award",
  "제주건축문화대상": "Jeju Architecture Award",
  "대구광역시 건축상": "Daegu Architecture Award",
  "경상북도 건축문화상": "Gyeongbuk Architecture Award"
};

const BUILDING_EN = {
  "amorepacific-hq": {
    name: "Amorepacific Headquarters",
    architect: "David Chipperfield Architects · Haeahn Architecture",
    address: "100 Hangang-daero, Yongsan-gu, Seoul",
    summary: "A calm cubic headquarters inspired by Korean white porcelain moon jars, carved with three urban hanging gardens.",
    description: "Instead of a reflective glass tower, the building adopts a poised white aluminum-fin volume. A generous central courtyard and three sky gardens bring daylight, wind, and surrounding views of Yongsan deep inside, while opening the atrium, art museum, and library to the public.",
    highlight: "Experience the open ground-floor atrium, the Amorepacific Museum of Art (APMA), and the airy 5th-floor roof garden."
  },
  "oil-tank-culture-park": {
    name: "Oil Tank Culture Park",
    architect: "Heo Seo-gu (RoA Architects)",
    address: "87 Jeungsan-ro, Mapo-gu, Seoul",
    summary: "An industrial regeneration landmark transforming a 1970s restricted oil depot into an eco-friendly cultural park.",
    description: "Closed off for over 40 years as a high-security fuel reserve, five giant steel oil tanks were carefully preserved rather than demolished. By retaining weathering marks and concrete retaining walls, the project reimagines industrial heritage as exhibition halls, stages, and community spaces.",
    highlight: "Each tank offers a distinct light and acoustic mood—especially the glass pavilion T1 and the cavernous T4."
  },
  "mmca-seoul": {
    name: "MMCA Seoul",
    architect: "Min Hyun-jun (MPArt Architects · SIAPLAN)",
    address: "30 Samcheong-ro, Jongno-gu, Seoul",
    summary: "An open urban museum weaving Gyeongbokgung Palace, heritage structures, and modern galleries around shared courtyards.",
    description: "Rather than imposing a single monumental block, the museum sits low and breaks down into interconnected volumes linked by traditional 'madang' courtyards. Historic Jongchinbu, the former Defense Security Command building, and contemporary galleries flow seamlessly into the surrounding Bukchon alleys.",
    highlight: "Stroll through the museum's linked courtyards connecting directly to the stone walls of Gyeongbokgung Palace."
  },
  "ewha-ecc": {
    name: "Ewha Campus Complex (ECC)",
    architect: "Dominique Perrault",
    address: "52 Ewhayeodae-gil, Seodaemun-gu, Seoul",
    summary: "A monumental canyon-like subterranean campus uniting green hillside landscaping with contemporary architecture.",
    description: "By tucking massive academic facilities underground beneath a landscaped roof, the project preserves campus greenery while carving a dramatic central valley lined with mirrored glass. The valley invites daylight underground and frames striking reflections of sky and seasons.",
    highlight: "Compare the grand axial view looking down from the main entrance with looking skyward from the valley floor."
  },
  "seonyudo-park": {
    name: "Seonyudo Park",
    architect: "Cho Sung-ryong (Architecture) · Jung Young-sun (Landscape)",
    address: "343 Seonyu-ro, Yeongdeungpo-gu, Seoul",
    summary: "Korea's pioneering ecological regeneration park turning a former Han River water filtration plant into a living garden.",
    description: "Rather than clearing the abandoned filtration facility on Seonyudo Island, concrete columns and basins were left in place for vines and aquatic plants to reclaim over time. The seamless blend of architecture and landscape profoundly shaped Korea's urban regeneration movement.",
    highlight: "Walk through the 'Garden of Green Columns' wrapped in ivy and take in the Han River viewing deck."
  },
  "tri-bowl": {
    name: "Tri-bowl",
    architect: "Yoo Kerl (iArc Architects)",
    address: "250 Incheontower-daero, Yeonsu-gu, Incheon",
    summary: "Three silver bowl-like inverted shells floating effortlessly over a reflecting pool in Songdo.",
    description: "Widening upward from narrow bases resting in water, the three curved shells symbolize sky, sea, and land—as well as Incheon's Free Economic Zone districts. The world's first inverted-shell structure creates an iconic silhouette that glows dramatically at dusk.",
    highlight: "Visit around sunset to see the metallic facade mirrored across the surrounding water plaza."
  },
  "national-library-sejong": {
    name: "National Library of Korea, Sejong",
    architect: "Samoo Architects & Engineers",
    address: "48 Dasom 3-ro, Sejong",
    summary: "A poetic public library whose softly curving roof evokes turning the pages of an open book.",
    description: "Translating the analog warmth of paper pages into a sweeping contemporary roof curve, the library faces Sejong Lake Park through broad glazed facades. Readers enjoy abundant daylight and panoramic water views inside a welcoming civic landmark.",
    highlight: "View the undulating facade from the lakeside park and experience the bright central atrium inside."
  },
  "busan-cinema-center": {
    name: "Busan Cinema Center",
    architect: "Coop Himmelb(l)au · Heerim Architects",
    address: "120 Suyeonggangbyeon-daero, Haeundae-gu, Busan",
    summary: "Home of the Busan International Film Festival, crowned by a Guinness-record 85 m cantilevered roof.",
    description: "Supported dramatically by a single sculptural double-cone pillar, the soaring Big Roof shelters an open civic plaza that transforms into an outdoor theater. At night, tens of thousands of LED lights ripple across its underside.",
    highlight: "Stand beneath the illuminated LED canopy after dark and admire the bold diagonal lines of the Double Cone."
  },
  "seoseoul-museum-of-art": {
    name: "SeMA, West Seoul",
    architect: "Lee Chung-ryul (The System Lab)",
    address: "Geumnarae Central Park area, Geumcheon-gu, Seoul",
    summary: "A public contemporary art museum tucked gently into the terrain and trees of Geumnarae Central Park.",
    description: "Designed to merge seamlessly with the surrounding park rather than divide it, the museum features an open, flowing lobby and layered circulation paths that bring everyday art closer to residents of southwest Seoul.",
    highlight: "Follow the gentle entry promenade extending straight from the park walking paths into sunlit galleries."
  },
  "jurye-open-library": {
    name: "Jurye Open Library",
    architect: "Lee Dong-gyu (Studio BA) · Jeong Dae-gyo (Jain Architects)",
    address: "Jurye-dong, Sasang-gu, Busan",
    summary: "A beloved neighborhood library transforming a steep hillside into stepped terraces and sunlit reading ramps.",
    description: "Built on a steeply sloped lot originally zoned for apartments, the library turns challenging topography into an asset. Stepped terraces and continuous ramps weave reading zones and community lounges into a warm hillside anchor.",
    highlight: "Explore the cascading terrace reading levels and the outdoor plaza meeting the surrounding neighborhood."
  },
  "white-stripe-kyochon": {
    name: "WHITE STRIPE (Kyochon 1991 Building)",
    architect: "In Ui-sik (Yonmi Architects)",
    address: "Pangyo 2nd Techno Valley, Sujeong-gu, Seongnam, Gyeonggi",
    summary: "A restrained white headquarters creating rhythmic light and shadow with crisp vertical louvers and printed glass.",
    description: "Standing out against cold glass neighbors in Pangyo, this office building softens reflections with finely patterned printed glass and rhythmic white vertical louvers, connecting interior workspaces with a central patio garden and green roof.",
    highlight: "Watch how sunlight shifts crisp linear shadows across the white louver facade throughout the day."
  },
  "seoheejae": {
    name: "Seoheejae Hanok",
    architect: "Seoheejae Design Team",
    address: "Jingwan-dong (Eunpyeong Hanok Village), Eunpyeong-gu, Seoul",
    summary: "A refined modern hanok harmonizing traditional timber eaves and courtyards with contemporary living comfort.",
    description: "Set beneath Bukhansan Mountain in Eunpyeong Hanok Village, Seoheejae honors the spatial grace of Korean timber architecture while refining insulation, flow, and comfort for modern everyday life.",
    highlight: "Notice how the curved tiled roofline echoes the Bukhansan ridge and opens warmly toward the inner yard."
  },
  "jangji-hana-daycare": {
    name: "Jangji Hana Daycare Center",
    architect: "Lim Jae-yong (OCA Architects)",
    address: "Jangji-dong, Dongtan, Hwaseong, Gyeonggi",
    summary: "A warm public daycare built to children's scale with bright courtyards, terraces, and natural light.",
    description: "Breaking away from rigid institutional nurseries, this project arranges cozy rooms around sunny courtyards and safe outdoor terraces. Warm wood tones and child-height windows create a calm, joyful learning environment.",
    highlight: "Look for the low windows calibrated to children's eye level and seamless indoor–outdoor play yards."
  },
  "pole-factory": {
    name: "POLE Factory",
    architect: "Kim Su-young (Sumbi Architects)",
    address: "Cheongwon-gu, Cheongju, Chungbuk",
    summary: "A sustainable factory conceived as a cluster of varied volumes harmoniously nestled in nature.",
    description: "Instead of a monolithic industrial box, functions are broken into varied building masses aligned with the site's natural landscape, giving workers generous daylight and outdoor views while redefining industrial architecture.",
    highlight: "Observe how the segmented masses soften the typical industrial-complex silhouette."
  },
  "jingwansa-hanmunhwa": {
    name: "Jingwansa Korean Culture Center",
    architect: "Jingwansa Design Team",
    address: "73 Jingwan-gil, Eunpyeong-gu, Seoul",
    summary: "A serene public hanok pavilion echoing the heritage of thousand-year-old Jingwansa Temple.",
    description: "Designed with quiet proportion and natural materials to sit gracefully within Bukhansan's valley and temple precinct, this cultural center adapts traditional hanok craftsmanship into a welcoming public experience space.",
    highlight: "Appreciate the crisp timber joinery and framed seasonal views along the quiet temple approach."
  },
  "fun-ground-jinjeop": {
    name: "FUN GROUND Jinjeop",
    architect: "Shin Ho-seop (Architecture Office Shin)",
    address: "Jinjeop-eup, Namyangju, Gyeonggi",
    summary: "A lively, multi-level public cultural hub designed freely for teenagers to gather, create, and rest.",
    description: "Moving beyond stiff community center layouts, the building stacks open lounges and activity zones across varied floor heights so young visitors can claim and reinterpret spaces spontaneously.",
    highlight: "Notice the playful vertical sightlines replacing conventional enclosed corridors."
  },
  "comfort-seoul": {
    name: "COMFORT SEOUL",
    architect: "Moon Joo-ho (Boundless Workshop)",
    address: "45 Duteopbawi-ro 60-gil, Yongsan-gu, Seoul",
    summary: "A hillside cultural complex bridging two disconnected Huam-dong alleys with open cafes, galleries, and rooftop views.",
    description: "Positioned on the steep slope below Namsan, this commercial complex generously serves as a public pedestrian link between upper and lower streets, earning acclaim for its open urban attitude.",
    highlight: "Walk through the public passage connecting the alleys and enjoy panoramic Seoul views from the rooftop."
  },
  "naver-1784": {
    name: "NAVER 1784",
    architect: "Park Do-kwon (Samoo Architects & Engineers)",
    address: "95 Jeongjail-ro, Bundang-gu, Seongnam, Gyeonggi",
    summary: "The world's first robot-friendly building integrating AI, cloud, and autonomous robots into its architecture.",
    description: "Built as a living tech testbed, NAVER 1784 embeds dedicated robot elevators (Roboport), private 5G, and smart climate systems right into the building's core while meeting strict sustainability standards.",
    highlight: "Watch service robots navigate smoothly through the open ground-floor lobby alongside visitors."
  },
  "singil-middle-school": {
    name: "Singil Middle School",
    architect: "Lee Hyun-woo (Ezip Architects)",
    address: "Singil-dong, Yeongdeungpo-gu, Seoul",
    summary: "An open, daylight-filled neighborhood school replacing rigid corridor blocks with shared courtyards.",
    description: "Reimagining Korea's conventional school layout, classrooms open onto friendly yards, terraces, and bright communal spaces—linking learning smoothly with the surrounding community.",
    highlight: "Notice the intimate human scale where classrooms directly face sunlit outdoor courtyards."
  },
  "je-jeong-gu-center": {
    name: "Je Jeong-gu Community Center",
    architect: "EM Architects · IROJE",
    address: "Daega-myeon, Goseong, Gyeongnam",
    summary: "A humble, contemplative rural community center honoring local life through brick, concrete, and light.",
    description: "Dedicated to social activist Je Jeong-gu, this civic space strips away ornament in favor of quiet courtyards, brick, exposed concrete, and framed views of the surrounding Goseong fields.",
    highlight: "Take in the calm horizontal vistas framed like paintings from the interior hall."
  },
  "mangrove-sungin": {
    name: "Mangrove Sungin",
    architect: "Cho Sung-ik (TRU Architects)",
    address: "20 Jibong-ro 12-gil, Jongno-gu, Seoul",
    summary: "A thoughtful co-living residence pairing compact private rooms with vibrant shared lounges and rooftops.",
    description: "On a tight urban plot, Mangrove Sungin elevates shared kitchens, workspaces, and rooftop terraces to offer young single-person households a connected and airy way of living in central Seoul.",
    highlight: "Contrast the restrained brick-and-concrete exterior with the lively communal interior spaces."
  },
  "national-assembly-sotonggwan": {
    name: "National Assembly Communication Center",
    architect: "Yoon Se-han (Haeahn Architecture)",
    address: "1 Uisadang-daero, Yeongdeungpo-gu, Seoul",
    summary: "A transparent, low-slung civic press building symbolizing openness within the National Assembly grounds.",
    description: "Kept deliberately low to respect the axis of the main Assembly Hall, the building uses clear curtain-wall glass and a bright atrium to express transparency and public dialogue.",
    highlight: "Observe its calm horizontal proportion and open lower level connecting toward Yeouido Park."
  },
  "gapado-air": {
    name: "Gapado Artist in Residence",
    architect: "Hwang Sun-young · Choi Wook (ONE O ONE Architects)",
    address: "Gapado Island, Daejeong-eup, Seogwipo, Jeju",
    summary: "Low-slung artist studios and galleries echoing Gapado Island's horizon and stone walls.",
    description: "Instead of building tall, the project respects the island's gentle terrain and basalt walls, adapting an existing concrete frame into humble studios and exhibition spaces.",
    highlight: "Feel the sea breeze and sunlight drifting between low walls framing barley fields and ocean."
  },
  "incheon-t2": {
    name: "Incheon International Airport Terminal 2",
    architect: "Chung Young-kyun (Heerim) · Gensler",
    address: "446 Je2terminal-daero, Jung-gu, Incheon",
    summary: "Korea's soaring gateway crowned by a sweeping phoenix-wing roof and sunlit green interiors.",
    description: "Spanning a vast column-free hall, Terminal 2 draws soft daylight through skylights and blends indoor landscaping with contemporary art for a calm travel experience.",
    highlight: "Look up beneath the central skylight where daylight washes across the sweeping roof ribs."
  },
  "jeonbuk-science-edu": {
    name: "Jeonbuk Science Education Center",
    architect: "Lee Gil-hwan (Gil Architects)",
    address: "836-2 Seonhwa-ro, Iksan, Jeonbuk",
    summary: "A playful public science center expressing cosmic curves and flowing park circulation.",
    description: "Curving masses weave seamlessly with surrounding park paths so students encounter science through curiosity and movement rather than rigid classrooms.",
    highlight: "Notice how the gentle curved facade opens generously onto the public plaza."
  },
  "seamark-hotel": {
    name: "SEAMARQ Hotel",
    architect: "Richard Meier",
    address: "2 Haean-ro 406beon-gil, Gangneung, Gangwon",
    summary: "Pritzker laureate Richard Meier's luminous white geometry overlooking the East Sea.",
    description: "Set between Gyeongpo Beach and Lake, this pure white modernist landmark creates dramatic light-and-shadow contrast against Korea's deep blue coastline.",
    highlight: "Visit in bright afternoon sun to enjoy crisp geometric shadows and sweeping sea horizons."
  },
  "pangyo-startup-campus": {
    name: "Pangyo Startup Campus",
    architect: "Kim Hyun-soo (Haeahn) · DA Group",
    address: "20 Pangyo-ro 289beon-gil, Bundang-gu, Seongnam, Gyeonggi",
    summary: "Three interconnected buildings linked by bridges and courtyards designed for serendipitous collaboration.",
    description: "Bridges unite distinct blocks while an open ground plaza welcomes the surrounding tech district, fostering creative encounters across startups.",
    highlight: "Walk across the suspended connecting bridges and the open central courtyard."
  },
  "snu-kwanjeong-library": {
    name: "SNU Kwanjeong Library",
    architect: "Yoo Tae-yong (Tese Architects)",
    address: "1 Gwanak-ro, Gwanak-gu, Seoul",
    summary: "A luminous glass extension floating gracefully above Seoul National University's historic library.",
    description: "Preserving the campus's beloved older library rather than demolishing it, the airy contemporary addition wraps overhead with fine louvers and panoramic Gwanaksan views.",
    highlight: "View the layered dialogue between old and new facades from the central campus lawn."
  },
  "jeonbuk-clubhouse": {
    name: "Jeonbuk Hyundai Motors Clubhouse",
    architect: "Cho Byung-wook (Seo Architects)",
    address: "932 Gwahak-ro, Bongdong-eup, Wanju, Jeonbuk",
    summary: "An internationally acclaimed sports facility opening horizontally toward lush pitches and hills.",
    description: "Conceived for athlete recovery and team culture, crisp vertical louvers soften daylight while broad glazing connects interiors straight to the training fields.",
    highlight: "Admire the calm minimalist facade harmonized with the surrounding green valley."
  },
  "jeju-black-house": {
    name: "Black House Art & Culture Space",
    architect: "Anytecture Architects",
    address: "Jeju City, Jeju",
    summary: "A contemplative Jeju cultural space crafted from charred timber, concrete, light, and shadow.",
    description: "Interpreting Jeju's volcanic landscape and memory through raw textures, restrained black timber and crisp concrete frame quiet shafts of daylight inside.",
    highlight: "Notice the striking tactile contrast between charred wood and smooth concrete walls."
  },
  "jeju-janwol": {
    name: "Janwol",
    architect: "Kang Hae-cheon (Z_Lab)",
    address: "Myeongwol-ri, Hallim-eup, Jeju City, Jeju",
    summary: "A poetic Jeju village house that carves open its roof to preserve centuries-old hackberry trees.",
    description: "Built gently around ancient trees and stone walls in Myeongwol-ri, Janwol exemplifies architecture that defers to nature with quiet grace.",
    highlight: "Look up where the trimmed roofline invites sky and tree branches directly into the courtyard."
  },
  "core-disassembly": {
    name: "Core Disassembly System",
    architect: "Yoon Han-jin · Han Seung-jae · Han Yang-gyu (FHHH Friends)",
    address: "Seongsu-dong, Seongdong-gu, Seoul",
    summary: "A bold Seongsu office that breaks open its central core to weave street vitality throughout the building.",
    description: "Reinventing the typical enclosed office core by dispersing circulation along the perimeter, this headquarters turns everyday movement into lively architectural expression.",
    highlight: "Notice how open stairways and activity animate the facade from the Seongsu street."
  },
  "hannam-cloud": {
    name: "CLOUD Hannam",
    architect: "Wi Jin-bok · Hong Seok-gyu (SI Group)",
    address: "Hannam-dong, Yongsan-gu, Seoul",
    summary: "Layered, cloud-like terraces opening light, air, and views across a dense Hannam hillside.",
    description: "Through thoughtful voids and overlapping planes, CLOUD creates calm breathing room inside a bustling Seoul neighborhood.",
    highlight: "Observe the delicate rhythm of stacked terraces catching changing daylight."
  },
  "lg-arts-center-seoul": {
    name: "LG Arts Center Seoul",
    architect: "Tadao Ando · Kim Tae-jip (Gansam)",
    address: "136 Magokjungang-ro, Gangseo-gu, Seoul",
    summary: "An 80-meter exposed concrete Tube by Tadao Ando uniting subway, park, and theater.",
    description: "Cutting diagonally across the complex, the dramatic oval concrete corridor invites visitors and everyday strollers alike into a soaring play of light and perspective.",
    highlight: "Walk the full length of the 80 m concrete Tube to feel its shifting geometry and light."
  },
  "seoul-seojin-school": {
    name: "Seoul Seojin School",
    architect: "Yoo Jong-soo · Kim Bin (SI Group)",
    address: "64 Yangcheon-ro 55-gil, Gangseo-gu, Seoul",
    summary: "A deeply humane special-needs school proving quiet dignity and warmth on a modest budget.",
    description: "Filled with soft daylight, clear circulation, and calm materials, the school creates an inviting everyday home for students and teachers.",
    highlight: "Experience the gentle proportions and sunlit courtyards along the main corridor."
  },
  "clio-hq": {
    name: "CLIO Cosmetics HQ",
    architect: "Lim Jae-yong (OCA Architects)",
    address: "66 Wangsimni-ro, Seongdong-gu, Seoul",
    summary: "A refined brick-and-glass headquarters opening generously toward Seoul Forest.",
    description: "Reinterpreting Seongsu's brick industrial heritage in crisp contemporary lines, the building balances solid craft with airy park-facing lounges.",
    highlight: "View the clean brick facade from Seoul Forest as warm evening light glows inside."
  },
  "busan-bukhang-marina": {
    name: "Busan North Port Marina",
    architect: "Junglim Architecture",
    address: "24 Chungjang-daero area, Jung-gu, Busan",
    summary: "An open waterfront landmark reconnecting Busan's historic harbor back to citizens.",
    description: "Transforming a once-restricted port edge into a welcoming civic marina, sweeping horizontal decks maximize panoramic sea and bridge views.",
    highlight: "Take in the waterfront facade paired with evening views of the Busan Harbor Bridge."
  },
  "bongsan-center": {
    name: "Berry Very Good Bongsan Center",
    architect: "Flo Architects",
    address: "Bongsan Village, Yeongdo-gu, Busan",
    summary: "A neighborhood regeneration hub breathing creative life into Yeongdo's hillside alleys.",
    description: "Woven sensitively into steep village steps and overlooking Busan Harbor, the center invites residents and makers to share views and stories.",
    highlight: "Look out over harbor cranes and cascading hillside roofs from the open terraces."
  },
  "millac-the-market": {
    name: "Millac The Market",
    architect: "LJL Architects · Ekwon Architects",
    address: "56 Millaksubyeon-ro 17beon-gil, Suyeong-gu, Busan",
    summary: "A vibrant cultural wharf framing Gwangan Bridge behind tiered indoor ocean-view seating.",
    description: "Combining breezy warehouse steel and brick with expansive glazing, Millac The Market turns Busan's seafront into a year-round civic living room.",
    highlight: "Sit on the wide stepped theater seating facing Gwangan Bridge at sunset."
  },
  "aloysius-base-1968": {
    name: "Aloysius Base 1968",
    architect: "Kim Hyung-jong",
    address: "11 Gamcheon-ro, Seo-gu, Busan",
    summary: "A beloved 1968 school reborn as a warm hub for education, culture, and community.",
    description: "Preserving the original school frame while weaving in timber interiors, terraces, and urban gardens creates an inspiring model of adaptive reuse.",
    highlight: "Notice the gentle dialogue between historic concrete corridors and warm new wood inserts."
  },
  "daum-space-dot-one": {
    name: "Daum Space.1",
    architect: "Cho Min-suk (Mass Studies)",
    address: "242 Cheomdan-ro, Jeju City, Jeju",
    summary: "An iconic Jeju headquarters crafted in volcanic-red exposed concrete evoking island oreums.",
    description: "Blended with local volcanic scoria, the sweeping low-slung campus flows across the hillside like a natural geological formation.",
    highlight: "Admire the sculpted red-toned concrete arches framed against Hallasan Mountain."
  },
  "lee-ungno-house": {
    name: "Lee Ungno's House",
    architect: "Cho Sung-ryong",
    address: "61-7 Leeungno-ro, Hongbuk-eup, Hongseong, Chungnam",
    summary: "A serene memorial museum translating master painter Lee Ungno's abstract spirit into quiet planes.",
    description: "Rather than a loud monument, crisp white walls, lotus ponds, and the restored thatched birthplace rest harmoniously across rural fields.",
    highlight: "Enjoy the calm reflection of white gallery walls across the lotus pond."
  },
  "gosan-yoon-seondo": {
    name: "Gosan Yun Seondo Museum",
    architect: "Kim Sang-sik",
    address: "130 Nokudang-gil, Haenam-eup, Haenam, Jeonnam",
    summary: "A restrained, half-buried heritage museum deferring gracefully to historic Nokudang.",
    description: "Tucked beneath turf roofs and stone walls to protect the views of the historic residence and nutmeg grove, the museum exemplifies quiet reverence.",
    highlight: "Walk the stone-walled approach linking the museum directly to traditional Nokudang."
  },
  "seocheon-spring-village": {
    name: "Seocheon Spring Village",
    architect: "Lee Heung-jae (VID Architects)",
    address: "23 Guncheong-ro, Seocheon-eup, Seocheon, Chungnam",
    summary: "A town-scale civic complex uniting library, welfare, and youth spaces around a sunny plaza.",
    description: "Replacing scattered municipal buildings with one warm brick-and-timber village, the complex anchors everyday community life in Seocheon.",
    highlight: "Notice the welcoming human scale and lively central plaza connecting every building."
  },
  "daegu-kansong": {
    name: "Daegu Kansong Art Museum",
    architect: "Choi Moon-kyu (Yonsei Univ.) · Gaa Architects",
    address: "70 Misulgwan-ro, Suseong-gu, Daegu",
    summary: "Daegu's first Grand Prize winner in six years, preserving pine forests and terrain as 'a museum embracing nature'.",
    description: "Sitting gently along the slopes of Daedeoksan Mountain, the museum preserves existing pines while weaving stepped water courts and stone-paved madangs into a serene cultural sanctuary.",
    highlight: "Walk the pine-lined approach into the calm stone courtyard mirrored by shallow water."
  },
  "sangju-fish-center": {
    name: "Sangju Ornamental Fish Business Center",
    architect: "Design Team",
    address: "Nakdong-myeon, Sangju, Gyeongbuk",
    summary: "A calm, low-slung brick and concrete civic center honoring the sloping terrain near the Nakdong River.",
    description: "Responding gently to its riverside hillside, crisp horizontal proportions and warm brick paired with raw concrete elevate everyday regional public architecture.",
    highlight: "Admire the grounded horizontal brick-and-concrete facade following the site contour."
  },
  "yeongdeok-stay-roow": {
    name: "Stay Roow Yeongdeok",
    architect: "Design Team",
    address: "Coastal Road, Yeongdeok-eup, Yeongdeok, Gyeongbuk",
    summary: "A refined East Sea coastal retreat balancing expansive ocean horizons with calm geometry.",
    description: "Carefully placed walls and openings frame dramatic sea views while offering quiet privacy along Korea's scenic Route 7 coast.",
    highlight: "Notice how crisp vertical masses contrast peacefully with the endless sea horizon."
  },
  "gimcheon-innovation-center": {
    name: "Gimcheon Complex Innovation Center",
    architect: "D&B Architects",
    address: "Yulgok-dong Innovation City, Gimcheon, Gyeongbuk",
    summary: "An open civic hub bringing library, exhibition, and community programs together for Gimcheon.",
    description: "Layering vibrant public programs around bright communal spaces, the center acts as an inviting social anchor for the innovation district.",
    highlight: "Explore the sunlit central atrium flowing seamlessly into the park plaza."
  },
  "yeongdeok-health-center": {
    name: "Yeongdeok Public Health Center",
    architect: "Design Team",
    address: "Deokgok-ri, Yeongdeok-eup, Yeongdeok, Gyeongbuk",
    summary: "A friendly civic health center expressing Yeongdeok's sea heritage through a graceful curved roof.",
    description: "Replacing rigid institutional design with abundant daylight and sweeping curves inspired by whales and waves, the center feels warm and welcoming to residents.",
    highlight: "Look up at the playful curved roofline evoking Yeongdeok's coastal identity."
  },
  "place-1-samseong": {
    name: "PLACE 1 Samseong",
    architect: "Kim Chan-joong (The System Lab)",
    address: "26 Yeongdong-daero 96-gil, Gangnam-gu, Seoul",
    summary: "A crystalline glass headquarters bringing crisp geometry and open public lounges to Samseong-dong.",
    description: "Opening up the conventional closed bank-office typology with transparent facades, layered courtyards, and generous civic seating.",
    highlight: "Notice the refined curtain-wall rhythm and inviting ground-floor plaza."
  },
  "hannae-forest-wisdom": {
    name: "Hannae Forest of Wisdom",
    architect: "Jang Yoon-gyoo (Unsangdong Architects)",
    address: "86-17 Madeul-ro, Nowon-gu, Seoul",
    summary: "A cluster of gabled timber roofs nestled like a village among neighborhood park trees.",
    description: "Modest in scale yet rich in warmth, the rhythmic peaked roofs invite park strollers and children into a beloved community reading refuge.",
    highlight: "Admire the playful skyline of repeating gables mingling with mature park foliage."
  },
  "gusan-library-village": {
    name: "Gusan-dong Library Village",
    architect: "Choi Jae-won (Design Group OZ)",
    address: "29-23 Yeonseo-ro 13-gil, Eunpyeong-gu, Seoul",
    summary: "Three aging brick houses stitched together with their alleyways to form a village-scale library.",
    description: "Born from a grassroots resident petition, the project keeps original brick walls and narrow alleys intact, turning the whole neighborhood into a shared reading room.",
    highlight: "Walk down the former outdoor alley now reborn as a sunlit bookshelf corridor."
  },
  "yoon-dongju-museum": {
    name: "Yun Dong-ju Literature House",
    architect: "Lee So-jin (Atelier Liyeo Seoul)",
    address: "119 Changuimun-ro, Jongno-gu, Seoul",
    summary: "An abandoned water-pressure station reborn as a poetic museum honoring poet Yun Dong-ju.",
    description: "Preserving two concrete water tanks beneath Inwangsan Mountain, the museum transforms them into an open sky-framed 'Open Well' and a silent 'Closed Well' gallery.",
    highlight: "Stand in the Open Well gallery where the sky is framed above raw concrete walls."
  },
  "sema-bukseoul": {
    name: "SeMA, Buk-Seoul Museum of Art",
    architect: "Han Jong-ryul (Samoo Architects)",
    address: "1238 Dongil-ro, Nowon-gu, Seoul",
    summary: "A park-integrated museum whose sweeping green roof flows continuously with the hillside.",
    description: "Blurring the line between park and building, visitors stroll freely across its landscaped roof even without entering the galleries.",
    highlight: "Follow the gentle landscaped ramp connecting the park straight to the museum rooftop."
  },
  "ssu-student-union": {
    name: "Soongsil University Student Union",
    architect: "Choi Moon-kyu (Gaa Architects)",
    address: "369 Sangdo-ro, Dongjak-gu, Seoul",
    summary: "A lively stepped street and terraced plaza carved across a steep campus slope.",
    description: "Turning elevation change into architectural delight, brick, glass, and an expansive outdoor stair connect upper and lower campus life seamlessly.",
    highlight: "Climb the dramatic open stair cutting through the building for sweeping campus views."
  },
  "times-square-seoul": {
    name: "Times Square Seoul",
    architect: "Lee Pil-hoon (Junglim Architecture)",
    address: "15 Yeongjung-ro, Yeongdeungpo-gu, Seoul",
    summary: "A sunlit five-story glass atrium revitalizing a historic textile mill site in Yeongdeungpo.",
    description: "Flooding a massive urban shopping complex with daylight while preserving the adjacent historic Gyeongseong Spinning office building.",
    highlight: "Look up beneath the soaring glass roof and spot the preserved heritage office next door."
  },
  "daegu-samsung-creative": {
    name: "Daegu Samsung Creative Campus",
    architect: "Samoo Architects & Engineers",
    address: "51 Hoam-ro, Buk-gu, Daegu",
    summary: "Historic red-brick Cheil Industries mill buildings reborn as a lively civic and creative park.",
    description: "Preserving industrial heritage dormitories and factories alongside expansive lawns and modern cultural pavilions in central Daegu.",
    highlight: "Enjoy the contrast between vintage red-brick halls, open lawns, and crisp modern pavilions."
  },
  "kiswire-center": {
    name: "Kiswire Center (F1963)",
    architect: "Cho Byung-soo (BCHO Architects)",
    address: "20 Gurak-ro 123beon-gil, Suyeong-gu, Busan",
    summary: "A daring steel-and-wire structure hovering over bamboo groves next to Busan's F1963 cultural complex.",
    description: "Celebrating Kiswire's steel-cable engineering by suspending the roof for column-free interior spans harmoniously integrated into nature.",
    highlight: "Admire the taut steel cables suspending the gallery mass above serene bamboo gardens."
  },
  "namyang-cathedral": {
    name: "Namyang Shrine Cathedral",
    architect: "Mario Botta · Basilio Schira",
    address: "112 Namyangseongji-ro, Namyang-eup, Hwaseong, Gyeonggi",
    summary: "A monumental red-brick sanctuary by Mario Botta crowned with two sculpted light towers.",
    description: "Two slanted skylight towers pour dramatic daylight across the curved sanctuary altar, creating a deeply moving space of silence and light.",
    highlight: "Pause inside beneath the shifting shafts of natural light descending from the twin towers."
  },
  "leeahn-gallery-daegu": {
    name: "Leeahn Gallery Daegu",
    architect: "Kim Chan-joong (The System Lab) · Design Team",
    address: "2051 Dalgubeol-daero, Jung-gu, Daegu",
    summary: "A poised concrete contemporary art gallery shaped for quiet immersion in central Daegu.",
    description: "Carefully calibrated natural light and austere concrete proportions offer a calm refuge steps from a bustling boulevard.",
    highlight: "Experience the serene gallery lighting and restrained concrete facade."
  },
  "hd-hyundai-grc": {
    name: "HD Hyundai Global R&D Center",
    architect: "Nikken Sekkei · Heerim Architects",
    address: "477 Bundangsuseo-ro, Bundang-gu, Seongnam, Gyeonggi",
    summary: "A bold cubic R&D headquarters anchored by an exposed structural grid and soaring atrium.",
    description: "Connecting research teams around an expansive daylight atrium while creating an unmistakable geometric presence along Pangyo's skyline.",
    highlight: "Take in the crisp structural grid rhythm and monumental interior atrium."
  },
  "yoo-dongryong-museum": {
    name: "Itami Jun Museum",
    architect: "Yoo Ehwa (ITM Architects)",
    address: "35 Jeoji 14-gil, Hangyeong-myeon, Jeju City, Jeju",
    summary: "A soulful Jeju museum honoring 'Architect of the Wind' Itami Jun in board-formed concrete.",
    description: "Designed by his daughter Yoo Ehwa in Jeoji Art Village, dark pine-textured concrete curves gently around light, wind, and quiet courtyards.",
    highlight: "Feel the quiet textures of pine-imprinted concrete framing Jeju's sky and breeze."
  },
  "odong-forest-library": {
    name: "Odong Forest Library",
    architect: "Jang Yoon-gyoo (Unsangdong Architects)",
    address: "110-10 Hwarang-ro 13ga-gil, Seongbuk-gu, Seoul",
    summary: "A warm timber-and-glass public library overlooking forest slopes in Odong Park.",
    description: "Replacing an old industrial depot with rhythmic wood louvers and panoramic glazing so readers relax amid four-season woodland views.",
    highlight: "Walk along the long timber bookshelf corridor framed entirely by forest windows."
  },
  "space-k-seoul": {
    name: "Space K Seoul",
    architect: "Cho Min-suk (Mass Studies)",
    address: "32 Magokjungang 8-ro, Gangseo-gu, Seoul",
    summary: "A sculptural contemporary art museum introducing rolling hills and arches into flat Magok.",
    description: "Blending raw concrete and warm brick in sweeping curved forms, the museum carves calm breathing space amid dense urban blocks.",
    highlight: "Follow the graceful arched entry and gently contoured facade facing the park."
  },
  "inwang-shelter": {
    name: "Inwangsan Forest Shelter",
    architect: "Cho Nam-ho (Soltozibin Architects)",
    address: "172 Inwangsan-ro, Jongno-gu, Seoul",
    summary: "A former military guard post reborn as a tranquil timber reading shelter overlooking Seoul.",
    description: "Keeping the original concrete base intact rather than demolishing it, a crisp wooden pavilion invites hikers to pause with books and panoramic views.",
    highlight: "Appreciate the quiet dialogue between historic bunker concrete and warm new timber."
  },
  "sinheung-market": {
    name: "Sinheung Market Regeneration",
    architect: "Sinheung Market Design Team",
    address: "95-9 Sinheung-ro, Yongsan-gu, Seoul",
    summary: "A beloved Haebangchon market revitalized beneath a luminous cloud-like translucent canopy.",
    description: "Preserving the intimate traditional market alleys while replacing dark aging roofs with a light-filtering canopy full of air and sky.",
    highlight: "Stroll through the revitalized alleys glowing beneath the translucent arched roof."
  }
};

function translateAwardLabel(label, lang) {
  if (lang !== "en") return label;
  return label
    .replace("한국건축문화대상", "Korea Architecture Award")
    .replace("한국건축가협회상", "KIA Prize")
    .replace("서울특별시 건축상", "Seoul Architecture Award")
    .replace("김수근문화상 (건축 부문)", "Kim Swoo Geun Cultural Prize (Architecture)")
    .replace("부산다운 건축상", "Busan Architecture Award")
    .replace("제주건축문화대상", "Jeju Architecture Award")
    .replace("대구광역시 건축상", "Daegu Architecture Award")
    .replace("경상북도 건축문화상", "Gyeongbuk Architecture Award")
    .replace("공공 대상 (대통령상)", "Public Grand Prize (Presidential Award)")
    .replace("민간 대상 (대통령상)", "Private Grand Prize (Presidential Award)")
    .replace("일반주거 대상 (대통령상)", "Residential Grand Prize (Presidential Award)")
    .replace("한옥 대상 (장관상)", "Hanok Grand Prize (Ministerial Award)")
    .replace("한옥 대상", "Hanok Grand Prize")
    .replace("대상 (대통령상)", "Grand Prize (Presidential Award)")
    .replace("최우수상", "Excellence Award")
    .replace("우수상", "Merit Award")
    .replace("대상", "Grand Prize")
    .replace("본상", "Main Prize");
}

function getBuildingText(building, lang) {
  if (lang === "en" && BUILDING_EN[building.id]) {
    const tr = BUILDING_EN[building.id];
    return {
      name: tr.name,
      subtitle: building.name,
      region: REGION_EN[building.region] || building.region,
      architect: tr.architect,
      address: tr.address,
      summary: tr.summary,
      description: tr.description,
      highlight: tr.highlight
    };
  }
  return {
    name: building.name,
    subtitle: building.englishName,
    region: building.region,
    architect: building.architect,
    address: building.address,
    summary: building.summary,
    description: building.description,
    highlight: building.highlight
  };
}
