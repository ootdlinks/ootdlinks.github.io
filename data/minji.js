// 민지(minji) 코디 데이터 — 옛 GitHub 백업에서 EP011~EP015를 복구(2026-11-12). 복구 대상: 인스타에 게시된 5개 릴스.
// 탭 표시 이름은 label(없으면 tab). EP011~EP015 = LOOK 01~05, 앞으로 새 편은 label을 OOTD 01, OOTD 02 … 로 시작한다(사용자 지시 2026-11-12). 이후 편 추가: EPISODES 배열 끝에 객체를 넣고 img/minji/ 에 사진을 올린 뒤 python build.py
const IMGS = {};
const PLINK = {};
const P = (name, price, id, item, vendor, img, ok, hide) => {
  const long = "https://www.coupang.com/vp/products/" + id + "?itemId=" + item + "&vendorItemId=" + vendor;
  return { name, price, ok, hide: !!hide, url: PLINK[long] || long, img };
};
const EPISODES = [
{
    tab: "EP011",
    label: "LOOK 01",
    pov: "전남친도 오는 결혼식, 인생 하객룩 찾아냄",
    looks: [
      { name: "시스루 리본 블라우스 하객룩", imgs: ["ep11s_l1_1.jpg"], items: [
        {name:"블랙 퍼프소매 리본 블라우스", price:23780, ok:true, hide:false, url:"https://link.coupang.com/a/igrVuMy7Oe", img:"ep11s2_sheer_ribbon.jpg"},
        {name:"와인 끈나시 이너", price:14800, ok:true, hide:false, url:"https://link.coupang.com/a/igmHDAySOG", img:"ep11v2_burg_cami.jpg"},
        {name:"그레이 미디 플리츠 스커트", price:16400, ok:true, hide:false, url:"https://link.coupang.com/a/igmIewjghE", img:"ep11v2_gray_pleat.jpg"},
        {name:"블랙 메리제인 플랫슈즈", price:19520, ok:true, hide:false, url:"https://link.coupang.com/a/igsb3ZONiK", img:"ep11s2_mary_jane.jpg"},
        {name:"진주 목걸이", price:5400, ok:true, hide:false, url:"https://link.coupang.com/a/igmIPyKQxg", img:"ep11v2_pearl_nk.jpg"}
      ]},
      { name: "네이비 트위드 자켓 하객룩", imgs: ["ep11s_l2_1.jpg"], items: [
        {name:"네이비 트위드 노카라 자켓", price:29900, ok:true, hide:false, url:"https://link.coupang.com/a/igmKtEjn4e", img:"ep11v2_navy_tweed.jpg"},
        {name:"그레이 골지 니트 이너", price:13900, ok:true, hide:false, url:"https://link.coupang.com/a/igmK4wP1Do", img:"ep11v2_gray_knit.jpg"},
        {name:"다크그레이 티어드 니트 스커트", price:41200, ok:true, hide:false, url:"https://link.coupang.com/a/igmLFzL6bs", img:"ep11v2_char_tiered.jpg"},
        {name:"블랙 퀼팅 체인 숄더백", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/igrQ4B6bPU", img:"ep11s2_chain_bag.jpg"},
        {name:"블랙 페니 로퍼", price:29700, ok:true, hide:false, url:"https://link.coupang.com/a/h866f6wnuK", img:"ep11n_blk_loafer.jpg"}
      ]},
      { name: "러스트 프릴 블라우스 하객룩", imgs: ["ep11s_l3_1.jpg"], items: [
        {name:"러스트 브라운 프릴 카라 블라우스", price:18800, ok:true, hide:false, url:"https://link.coupang.com/a/igmNX27KMu", img:"ep11v2_burg_frill.jpg"},
        {name:"브라운 플리츠 롱스커트", price:20710, ok:true, hide:false, url:"https://link.coupang.com/a/igrRFr3qmG", img:"ep11s2_brown_pleat.jpg"},
        {name:"와인 벨벳 리본 헤어핀", price:9900, ok:true, hide:false, url:"https://link.coupang.com/a/igrSgmliBU", img:"ep11s2_ribbon_pin.jpg"},
        {name:"블랙 메리제인 플랫슈즈", price:19520, ok:true, hide:false, url:"https://link.coupang.com/a/igsb3ZONiK", img:"ep11s2_mary_jane.jpg"}
      ]},
      { name: "딥퍼플 니트 원피스 하객룩", imgs: ["ep11s_l4_1.jpg"], items: [
        {name:"딥퍼플 니트 롱원피스", price:12800, ok:true, hide:false, url:"https://link.coupang.com/a/h83fQkLyk8", img:"ep11n_purple_dress.jpg"},
        {name:"블랙 시스루 크롭 볼레로", price:9900, ok:true, hide:false, url:"https://link.coupang.com/a/igmPKFZw8i", img:"ep11v2_sheer_bolero.jpg"},
        {name:"블랙 가죽 클러치", price:11900, ok:true, hide:false, url:"https://link.coupang.com/a/igmRYOGiOW", img:"ep11v2_clutch.jpg"},
        {name:"진주 귀걸이", price:10520, ok:true, hide:false, url:"https://link.coupang.com/a/igmRnX6lAP", img:"ep11v2_pearl_ear.jpg"},
        {name:"블랙 메리제인 플랫슈즈", price:19520, ok:true, hide:false, url:"https://link.coupang.com/a/igsb3ZONiK", img:"ep11s2_mary_jane.jpg"}
      ]},
      { name: "그레이 울 셋업 하객룩", imgs: ["ep11s_l5_1.jpg"], items: [
        {name:"그레이 울 더블 셋업", price:53460, ok:true, hide:false, url:"https://link.coupang.com/a/h83gr8hGeG", img:"ep11n_check_set.jpg"},
        {name:"블랙 레이스 캐미 이너", price:10400, ok:true, hide:false, url:"https://link.coupang.com/a/igmSzHY1OC", img:"ep11v2_lace_cami.jpg"},
        {name:"블랙 가죽 클러치", price:11900, ok:true, hide:false, url:"https://link.coupang.com/a/igmRYOGiOW", img:"ep11v2_clutch.jpg"},
        {name:"블랙 페니 로퍼", price:29700, ok:true, hide:false, url:"https://link.coupang.com/a/h866f6wnuK", img:"ep11n_blk_loafer.jpg"}
      ]}
    ]
  },
  {
    tab: "EP012",
    label: "LOOK 02",
    pov: "소개팅 1트에 고백 받는 가을 코디 찾아냄",
    looks: [
      { name: "걸리시 소개팅 룩", imgs: ["ep12s_l1_1.jpg"], items: [
        {name:"아이보리 오프숄더 루즈핏 니트", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/im0E4WDNSK", img:"ep12_L1_00.jpg"},
        {name:"화이트 레이스 캉캉 밴딩 미니스커트", price:14800, ok:true, hide:false, url:"https://link.coupang.com/a/im0FXJZZLg", img:"ep12_L1_01.jpg"},
        {name:"베이지 웨지굽 슬라우치 니하이부츠", price:64200, ok:true, hide:false, url:"https://link.coupang.com/a/im0GMzRqMu", img:"ep12_L1_02.jpg"},
        {name:"버건디 가죽 토트 숄더백", price:26970, ok:true, hide:false, url:"https://link.coupang.com/a/im0HAuqkPQ", img:"ep12_L1_03.jpg"}
      ]},
      { name: "프레피 시크 룩", imgs: ["ep12s_l2_1.jpg"], items: [
        {name:"버건디 라운드넥 니트", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/im0Jn04Rpt", img:"ep12_L2_04.jpg"},
        {name:"화이트 쉬폰 롱스카프", price:9900, ok:true, hide:false, url:"https://link.coupang.com/a/im0Ym2wq6e", img:"ep12_L2_05.jpg"},
        {name:"화이트 캉캉 플레어 미니스커트", price:13000, ok:true, hide:false, url:"https://link.coupang.com/a/im1adJbNYa", img:"ep12_L2_06.jpg"}
      ]},
      { name: "걸리시 고프코어 룩", imgs: ["ep12s_l3_1.jpg"], items: [
        {name:"카키 크롭 후드집업", price:38480, ok:true, hide:false, url:"https://link.coupang.com/a/im0LO8jYZM", img:"ep12_L3_07.jpg"},
        {name:"화이트 2단 프릴 레이어드 나시", price:15980, ok:true, hide:false, url:"https://link.coupang.com/a/im0NRBVg7g", img:"ep12_L3_08.jpg"},
        {name:"브라운 셔링 버클 바이커 롱부츠", price:31900, ok:true, hide:false, url:"https://link.coupang.com/a/im0OG0sdjw", img:"ep12_L3_09.jpg"}
      ]},
      { name: "락시크 룩", imgs: ["ep12s_l4_1.jpg"], items: [
        {name:"베이지 오프숄더 긴팔 블라우스", price:9600, ok:true, hide:false, url:"https://link.coupang.com/a/im0PvhZxL2", img:"ep12_L4_10.jpg"},
        {name:"브라운 레더 가죽 미니스커트", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/im1i9hnn5w", img:"ep12_L4_11.jpg"},
        {name:"블랙 버클 청키 미들 바이커 부츠", price:42200, ok:true, hide:false, url:"https://link.coupang.com/a/im0R3EswZF", img:"ep12_L4_12.jpg"},
        {name:"블랙 소가죽 미니 토트백", price:45800, ok:true, hide:false, url:"https://link.coupang.com/a/im0SR3arg4", img:"ep12_L4_13.jpg"}
      ]},
      { name: "로맨틱 플라워 룩", imgs: ["ep12s_l5_1.jpg"], items: [
        {name:"아이보리 잔골지 립넥 니트", price:15500, ok:true, hide:false, url:"https://link.coupang.com/a/im04BHjboW", img:"ep12_L5_14.jpg"},
        {name:"퍼플 빈티지 플라워 쉬폰 롱스커트", price:29800, ok:true, hide:false, url:"https://link.coupang.com/a/im09ptr8qO", img:"ep12_L5_15.jpg"},
        {name:"아이보리 미니 바게트백", price:14900, ok:true, hide:false, url:"https://link.coupang.com/a/im0WbOIRem", img:"ep12_L5_16.jpg"}
      ]}
    ]
  },
  {
    tab: "EP013",
    label: "LOOK 03",
    pov: "영하 되자마자 장원영핏 겨울 코디 찾아냄",
    looks: [
      { name: "걸리시 무난 퍼 재킷 룩", imgs: ["ep13s_l1_1.jpg"], items: [
        {name:"라뷰드 루즈핏 페이크 퍼 숏자켓", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/isx3QWOtie", img:"ep13n_ivory_fur_jkt.jpg"},
        {name:"여성용 코듀로이 플리츠 미니 스커트", price:14890, ok:true, hide:false, url:"https://link.coupang.com/a/isyw5hNd7s", img:"ep13n_blk_pleat_mini.jpg"},
        {name:"플라틴베이지 빅사이즈 스퀘어토 롱부츠 여성 가죽 부츠 (발볼넓은/다리얇아보이는)", price:42800, ok:true, hide:false, url:"https://link.coupang.com/a/isxMv3J9Eq", img:"ep13n_blk_longboots.jpg"},
        {name:"쓰리마인즈 TRM 리사이클 나일론 미니 로우백 T24W", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/isxNHSzvFs", img:"ep13n_blk_mini_bag.jpg"}
      ]},
      { name: "프레피 머플러 룩", imgs: ["ep13s_l2_1.jpg"], items: [
        {name:"남녀공용 울 100 머플러 양말 세트 여성 남성 목도리 겨울 선물 5컬러", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/isxOJjVWmG", img:"ep13n_camel_muffler.jpg"},
        {name:"여성용 울코트 크롭 카라 더블 자켓 숏기장 오피스룩", price:47000, ok:true, hide:false, url:"https://link.coupang.com/a/isxPFVmCrc", img:"ep13n_navy_wool_jkt.jpg"},
        {name:"여리진 여성용 포근 따뜻! 니트 스판 목폴라 터틀넥 골지 긴소매 티셔츠", price:13700, ok:true, hide:false, url:"https://link.coupang.com/a/isxQtNxCjk", img:"ep13n_white_knit.jpg"},
        {name:"메이첼 포히 캐주얼 플리츠 스커트 12326", price:15740, ok:true, hide:false, url:"https://link.coupang.com/a/isxRiLMYyi", img:"ep13n_gray_pleat_mini.jpg"},
        {name:"ZIVIA 여성 V컷 롱부츠 가을겨울 중굽 단색 하이부츠 굽 5cm", price:20330, ok:true, hide:false, url:"https://link.coupang.com/a/isxUmLPNhQ", img:"ep13n_brown_longboots.jpg"}
      ]},
      { name: "걸리시 고프코어 룩", imgs: ["ep13s_l3_1.jpg"], items: [
        {name:"[루엘라]여성 파스텔 글로시 크롭 숏패딩", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/isxU9Q1iNw", img:"ep13n_cream_crop_padding.jpg"},
        {name:"ELLE PARIS 세미 크롭 베이직 후디", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/isxVY23TgW", img:"ep13n_gray_hood_crop.jpg"},
        {name:"여성 니트 레그워머 발토시 종아리커버 니트 삭스 무지 TTW001", price:8640, ok:true, hide:false, url:"https://link.coupang.com/a/isxXBa3cnQ", img:"ep13n_white_legwarmer.jpg"},
        {name:"슈레나 여성용 마로 가보시 통굽 키높이 워커 부츠 6cm", price:17140, ok:true, hide:false, url:"https://link.coupang.com/a/isxYo1DICi", img:"ep13n_blk_chunky_boots.jpg"}
      ]},
      { name: "락시크 룩", imgs: ["ep13s_l4_1.jpg"], items: [
        {name:"구디프 여성용 페이크레더 크롭 라이더 자켓", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/isxZdBmsw0", img:"ep13n_blk_leather_crop.jpg"},
        {name:"셀루앙드 데일리 끈조절 캡내장 레이스 민소매 나시", price:10500, ok:true, hide:false, url:"https://link.coupang.com/a/isx1nFif2i", img:"ep13n_white_lace_cami.jpg"},
        {name:"여리진 여성용 쫀쫀 스판 슬림 H라인 레더 가죽 미니스커트 빅사이즈까지", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/isycPAWd3I", img:"ep13n_blk_leather_mini.jpg"},
        {name:"플라틴베이지 빅사이즈 스퀘어토 롱부츠 여성 가죽 부츠 (발볼넓은/다리얇아보이는)", price:42800, ok:true, hide:false, url:"https://link.coupang.com/a/isxMv3J9Eq", img:"ep13n_blk_longboots.jpg"},
        {name:"마리하우스 체인 크로스 미니 숄더백", price:9800, ok:true, hide:false, url:"https://link.coupang.com/a/isx22PD6nk", img:"ep13n_blk_chain_bag.jpg"}
      ]},
      { name: "포근 마무리 룩", imgs: ["ep13s_l5_1.jpg"], items: [
        {name:"cammello 브이넥 슬림핏 골지 플레어 미니원피스 긴팔 A라인 드레스 하객룩", price:29200, ok:true, hide:false, url:"https://link.coupang.com/a/isx4IXzZts", img:"ep13n_beige_knit_mini_op.jpg"},
        {name:"라블 통 큰 웨스턴 스타일 스웨이드 롱부츠 미들부츠 시리즈", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/isx5ybTmZo", img:"ep13n_beige_longboots.jpg"},
        {name:"미니 바게트백 데일리 숄더백 여성 미니가방", price:14900, ok:true, hide:false, url:"https://link.coupang.com/a/isx6l2tTdQ", img:"ep13n_white_mini_bag.jpg"}
      ]}
    ]
  },
  {
    tab: "EP014",
    label: "LOOK 04",
    pov: "오늘 코디 ㄹㅈㄷ라서 약속 없어도 일단 나감",
    looks: [
      { name: "다크 로맨틱 버건디 룩", imgs: ["ep14s_l1_1.jpg"], items: [
        {name:"버건디 크롭 브이넥 니트 가디건", price:15430, ok:true, hide:false, url:"https://link.coupang.com/a/iu3aVxoV0m", img:"ep14n_burgundy_cardi.jpg"},
        {name:"블랙 레이어드 레이스 나시", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/iu3bxMnMRM", img:"ep14n_lace_tank.jpg"},
        {name:"여성용 코듀로이 플리츠 미니 스커트", price:14890, ok:true, hide:false, url:"https://link.coupang.com/a/isyw5hNd7s", img:"ep14n_blk_pleat_mini.jpg"},
        {name:"블랙 벨벳 리본 헤어핀", price:8900, ok:true, hide:false, url:"https://link.coupang.com/a/iu3ewFyOES", img:"ep14n_ribbon_pin.jpg"},
        {name:"플라틴베이지 빅사이즈 스퀘어토 롱부츠 여성 가죽 부츠 (발볼넓은/다리얇아보이는)", price:42800, ok:true, hide:false, url:"https://link.coupang.com/a/isxMv3J9Eq", img:"ep14n_blk_longboots.jpg"}
      ]},
      { name: "타탄 체크 걸리시 룩", imgs: ["ep14s_l2_1.jpg"], items: [
        {name:"버건디 타탄체크 크롭 셔츠 자켓", price:35100, ok:true, hide:false, url:"https://link.coupang.com/a/iu3veaFnoG", img:"ep14n_tartan_jkt.jpg"},
        {name:"레드 타탄 체크 미니 스커트", price:15800, ok:true, hide:false, url:"https://link.coupang.com/a/iu3fxYmLSK", img:"ep14n_tartan_skirt.jpg"},
        {name:"블랙 골지 터틀넥", price:7490, ok:true, hide:false, url:"https://link.coupang.com/a/iu3fWKOWku", img:"ep14n_elle_turtle_blk.jpg"},
        {name:"블랙 레이스업 통굽 워커부츠", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/iu3gtt9r9o", img:"ep14n_boots_sn601.jpg"}
      ]},
      { name: "코발트 포인트 룩", imgs: ["ep14s_l3_1.jpg"], items: [
        {name:"코발트블루 브이넥 니트 가디건", price:18890, ok:true, hide:false, url:"https://link.coupang.com/a/iu3nAuP0F2", img:"ep14n_cobalt_cardi.jpg"},
        {name:"아이보리 골지 터틀넥", price:7490, ok:true, hide:false, url:"https://link.coupang.com/a/iu3gatQSVo", img:"ep14n_elle_turtle_ivory.jpg"},
        {name:"화이트 하이웨스트 플리츠 미니스커트", price:9350, ok:true, hide:false, url:"https://link.coupang.com/a/iu3CTdDrs4", img:"ep14n_elle_pleat_white.jpg"},
        {name:"블랙 메리제인 통굽 로퍼", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/iu3gMltFaS", img:"ep14n_maryjane.jpg"},
        {name:"여성 니트 레그워머 발토시 종아리커버 니트 삭스 무지 TTW001", price:8640, ok:true, hide:false, url:"https://link.coupang.com/a/isxXBa3cnQ", img:"ep14n_white_legwarmer.jpg"}
      ]},
      { name: "와인 벨벳 파티 룩", imgs: ["ep14s_l4_1.jpg"], items: [
        {name:"와인 벨벳 미니원피스", price:22910, ok:true, hide:false, url:"https://link.coupang.com/a/iu4AgmuiyW", img:"ep14n_wine_velvet.jpg"},
        {name:"블랙 페이크 퍼 크롭 자켓", price:41800, ok:true, hide:false, url:"https://link.coupang.com/a/iu3hiFLiCq", img:"ep14n_fur_crop_blk.jpg"},
        {name:"플라틴베이지 빅사이즈 스퀘어토 롱부츠 여성 가죽 부츠 (발볼넓은/다리얇아보이는)", price:42800, ok:true, hide:false, url:"https://link.coupang.com/a/isxMv3J9Eq", img:"ep14n_blk_longboots.jpg"},
        {name:"마리하우스 체인 크로스 미니 숄더백", price:9800, ok:true, hide:false, url:"https://link.coupang.com/a/isx22PD6nk", img:"ep14n_blk_chain_bag.jpg"}
      ]},
      { name: "포근 크림 퍼 룩", imgs: ["ep14s_l5_1.jpg"], items: [
        {name:"아이보리 하이넥 크롭 퍼 자켓", price:49800, ok:true, hide:false, url:"https://link.coupang.com/a/iu3hsGloT6", img:"ep14n_cream_fur_jkt.jpg"},
        {name:"블랙 골지 터틀넥", price:7490, ok:true, hide:false, url:"https://link.coupang.com/a/iu3fWKOWku", img:"ep14n_elle_turtle_blk.jpg"},
        {name:"화이트 하이웨스트 플리츠 미니스커트", price:9350, ok:true, hide:false, url:"https://link.coupang.com/a/iu3CTdDrs4", img:"ep14n_elle_pleat_white.jpg"},
        {name:"라블 통 큰 웨스턴 스타일 스웨이드 롱부츠 미들부츠 시리즈", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/isx5ybTmZo", img:"ep14n_beige_longboots.jpg"},
        {name:"미니 바게트백 데일리 숄더백 여성 미니가방", price:14900, ok:true, hide:false, url:"https://link.coupang.com/a/isx6l2tTdQ", img:"ep14n_white_mini_bag.jpg"}
      ]}
    ]
  },
  {
    tab: "EP015",
    label: "LOOK 05",
    pov: "추운데 롱패딩 말고 예쁘게 입고 싶은 사람",
    looks: [
      { name: "네이비 블랙 숏패딩 룩", imgs: ["ep15s_l1_1.jpg"], items: [
        {name:"다크 슬림 숏패딩 하이넥(블랙·다크네이비)", price:42760, ok:true, hide:false, url:"https://link.coupang.com/a/iwwx0i60YK", img:"ep15n_blk_padding.jpg"},
        {name:"진그레이 골지 슬림 터틀넥", price:12800, ok:true, hide:false, url:"https://link.coupang.com/a/iwvRFEjEkK", img:"ep15n_gray_rib_turtle.jpg"},
        {name:"여성용 코듀로이 플리츠 미니 스커트", price:14890, ok:true, hide:false, url:"https://link.coupang.com/a/isyw5hNd7s", img:"ep13n_blk_pleat_mini.jpg"},
        {name:"플라틴베이지 빅사이즈 스퀘어토 롱부츠 여성 가죽 부츠 (발볼넓은/다리얇아보이는)", price:42800, ok:true, hide:false, url:"https://link.coupang.com/a/isxMv3J9Eq", img:"ep14n_blk_longboots.jpg"}
      ]},
      { name: "카멜 스웨이드 자켓 룩", imgs: ["ep15s_l2_1.jpg"], items: [
        {name:"카멜 스웨이드 카라 세미크롭 자켓", price:38500, ok:true, hide:false, url:"https://link.coupang.com/a/iwvSDpp4SG", img:"ep15n_brown_suede_jkt.jpg"},
        {name:"블루 데님 A라인 미니 스커트", price:20900, ok:true, hide:false, url:"https://link.coupang.com/a/iww6Oq0PJc", img:"ep15n_denim_mini.jpg"},
        {name:"아이보리 골지 터틀넥", price:7490, ok:true, hide:false, url:"https://link.coupang.com/a/iu3gatQSVo", img:"ep14n_elle_turtle_ivory.jpg"},
        {name:"ZIVIA 여성 V컷 롱부츠 가을겨울 중굽 단색 하이부츠 굽 5cm", price:20330, ok:true, hide:false, url:"https://link.coupang.com/a/isxUmLPNhQ", img:"ep13n_brown_longboots.jpg"}
      ]},
      { name: "초코 퍼 자켓 룩", imgs: ["ep15s_l3_1.jpg"], items: [
        {name:"브라운(밤색) 페이크퍼 숏 자켓", price:54680, ok:true, hide:false, url:"https://link.coupang.com/a/iwvUyiOP2i", img:"ep15n_choco_fur_jkt.jpg"},
        {name:"화이트 골지 슬림 세미크롭 티", price:10900, ok:true, hide:false, url:"https://link.coupang.com/a/iwyapbubM4", img:"ep15n_white_rib_tee.jpg"},
        {name:"여성용 코듀로이 플리츠 미니 스커트", price:14890, ok:true, hide:false, url:"https://link.coupang.com/a/isyw5hNd7s", img:"ep14n_blk_pleat_mini.jpg"},
        {name:"플라틴베이지 빅사이즈 스퀘어토 롱부츠 여성 가죽 부츠 (발볼넓은/다리얇아보이는)", price:42800, ok:true, hide:false, url:"https://link.coupang.com/a/isxMv3J9Eq", img:"ep14n_blk_longboots.jpg"}
      ]},
      { name: "베이지 머스탱 룩", imgs: ["ep15s_l4_1.jpg"], items: [
        {name:"베이지 양털 카라 크롭 스웨이드 무스탕", price:64900, ok:true, hide:false, url:"https://link.coupang.com/a/iwvVvPBPuS", img:"ep15n_beige_mustang.jpg"},
        {name:"화이트 슬림핏 세미크롭 티", price:12230, ok:true, hide:false, url:"https://link.coupang.com/a/iwvWtlfsLA", img:"ep15n_white_crop_tee.jpg"},
        {name:"메이첼 포히 캐주얼 플리츠 스커트 12326", price:15740, ok:true, hide:false, url:"https://link.coupang.com/a/isxRiLMYyi", img:"ep13n_gray_pleat_mini.jpg"},
        {name:"플라틴베이지 빅사이즈 스퀘어토 롱부츠 여성 가죽 부츠 (발볼넓은/다리얇아보이는)", price:42800, ok:true, hide:false, url:"https://link.coupang.com/a/isxMv3J9Eq", img:"ep14n_blk_longboots.jpg"},
        {name:"마리하우스 체인 크로스 미니 숄더백", price:9800, ok:true, hide:false, url:"https://link.coupang.com/a/isx22PD6nk", img:"ep14n_blk_chain_bag.jpg"}
      ]},
      { name: "크림 숏패딩 룩", imgs: ["ep15s_l5_1.jpg"], items: [
        {name:"[루엘라]여성 파스텔 글로시 크롭 숏패딩", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/isxU9Q1iNw", img:"ep13n_cream_crop_padding.jpg"},
        {name:"아이보리 골지 터틀넥", price:7490, ok:true, hide:false, url:"https://link.coupang.com/a/iu3gatQSVo", img:"ep14n_elle_turtle_ivory.jpg"},
        {name:"화이트 하이웨스트 플리츠 미니스커트", price:9350, ok:true, hide:false, url:"https://link.coupang.com/a/iu3CTdDrs4", img:"ep14n_elle_pleat_white.jpg"},
        {name:"라블 통 큰 웨스턴 스타일 스웨이드 롱부츠 미들부츠 시리즈", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/isx5ybTmZo", img:"ep14n_beige_longboots.jpg"},
        {name:"미니 바게트백 데일리 숄더백 여성 미니가방", price:14900, ok:true, hide:false, url:"https://link.coupang.com/a/isx6l2tTdQ", img:"ep14n_white_mini_bag.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD01",
    label: "OOTD 01",
    pov: "패딩 벗는 순간 니트가 예뻐야 하는 겨울 데이트",
    looks: [
      { name: "아이보리 케이블 니트 룩", imgs: ["ep16s_l1_1.jpg"], items: [
        {name:"아이보리 케이블 크롭 니트 가디건", price:23750, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGPbHbHw", img:"ootd1_ivory_b.jpg"},
        {name:"블랙 밴딩 플리츠 A라인 미니스커트", price:13400, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGPht0ou", img:"ootd1_blk_pleat.jpg"},
        {name:"블랙 스퀘어 통굽 롱부츠", price:31900, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGPmp61A", img:"ootd1_blk_long_b.jpg"}
      ]},
      { name: "버건디 가디건 타탄 룩", imgs: ["ep16s_l2_1.jpg"], items: [
        {name:"버건디와인 브이넥 루즈핏 크롭 니트 가디건", price:17310, ok:true, hide:false, url:"https://link.coupang.com/a/iDoxMpA9CK", img:"ootd2_burg2.jpg"},
        {name:"화이트 프릴 칼라 블라우스", price:17500, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGPxyiIu", img:"ep16n_white_frill_blouse.jpg"},
        {name:"레드 체크 하이웨이스트 플리츠 미니스커트", price:21000, ok:true, hide:false, url:"https://link.coupang.com/a/iDoxMvE4xU", img:"ootd2_tartan2.jpg"},
        {name:"블랙 V컷 메리제인 플랫슈즈", price:29900, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGPIhd2y", img:"ootd1_maryjane_chakhan.jpg"}
      ]},
      { name: "그레이 니트 데님 룩", imgs: ["ep16s_l3_1.jpg"], items: [
        {name:"그레이 오픈 카라넥 크롭 니트", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGPMS8DQ", img:"ep16n_gray_collar_knit.jpg"},
        {name:"블루 데님 투톤 청치마 미니스커트", price:12000, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGPSg1dc", img:"ootd1_blue_denim.jpg"},
        {name:"여성 니트 레그워머 발토시", price:8640, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGPW6Hka", img:"ep13n_white_legwarmer.jpg"},
        {name:"블랙 통굽 키높이 워커 부츠 6cm", price:17140, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGSoveQm", img:"ep13n_blk_chunky_boots.jpg"}
      ]},
      { name: "블랙 레이스 레더 룩", imgs: ["ep16s_l4_1.jpg"], items: [
        {name:"블랙 스퀘어넥 세미크롭 니트 조끼", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGStrlts", img:"ep16n_black_knit_vest.jpg"},
        {name:"블랙 H라인 레더 미니스커트", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGSyINwG", img:"ep13n_blk_leather_mini.jpg"},
        {name:"블랙 스판 니하이 롱부츠", price:47880, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGSEd6pU", img:"ootd1_kneehigh_a.jpg"}
      ]},
      { name: "핑크 가디건 화이트 룩", imgs: ["ep16s_l5_1.jpg"], items: [
        {name:"핑크 꽈배기 크롭 니트 가디건", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/iDoxMHAd0C", img:"ootd2_pink2.jpg"},
        {name:"아이보리 골지 터틀넥", price:7490, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGSPs8cu", img:"ep14n_elle_turtle_ivory.jpg"},
        {name:"화이트 하이웨스트 플리츠 미니스커트", price:9350, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGSV6PBY", img:"ep14n_elle_pleat_white.jpg"},
        {name:"베이지 스웨이드 롱부츠", price:35900, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGS4o10e", img:"ootd1_beige_b.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD02",
    label: "OOTD 02",
    pov: "약속 12분 전인데 가디건만 4벌째 갈아입는 데이트날",
    looks: [
      { name: "블랙 트위드 그레이 스커트 룩", imgs: ["ep17s_l1_1.jpg"], items: [
        {name:"블랙 금장버튼 트위드 크롭 자켓", price:35640, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGS9JzQ4", img:"ootd1_tweed_blk.jpg"},
        {name:"화이트 골지 슬림 세미크롭 티", price:10900, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGTfbMWG", img:"ep15n_white_rib_tee.jpg"},
        {name:"그레이 A라인 플리츠 미니스커트", price:11320, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGVXvU4W", img:"ep12n_pleat_mini.jpg"},
        {name:"블랙 슬림핏 앵클부츠", price:42800, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGV3iJLU", img:"ep12n_ankle_boots.jpg"}
      ]},
      { name: "베이지 트위드 카멜 스커트 룩", imgs: ["ep17s_l2_1.jpg"], items: [
        {name:"베이지 트위드 크롭 자켓 금장버튼", price:23250, ok:true, hide:false, url:"https://link.coupang.com/a/iDoxMNm71U", img:"ootd2_beige_jk.jpg"},
        {name:"아이보리 골지 라운드넥 슬림 니트", price:14900, ok:true, hide:false, url:"https://link.coupang.com/a/iDoxMRY2Dc", img:"ootd2_cream_knit.jpg"},
        {name:"카멜 스웨이드 플리츠 로우 미니스커트", price:22800, ok:true, hide:false, url:"https://link.coupang.com/a/iDoxMXmVcy", img:"ootd2_camel_pleat.jpg"},
        {name:"크림 아이보리 골지 오버니 삭스", price:8900, ok:true, hide:false, url:"https://link.coupang.com/a/iDoxM2AxDo", img:"ootd2_cream_socks.jpg"},
        {name:"다크브라운 통굽 페니 로퍼", price:22300, ok:true, hide:false, url:"https://link.coupang.com/a/iDoxM7e28q", img:"ootd2_brown_loafer.jpg"}
      ]},
      { name: "네이비 재킷 타탄 룩", imgs: ["ep17s_l3_1.jpg"], items: [
        {name:"네이비 금장버튼 트위드 크롭 자켓", price:46340, ok:true, hide:false, url:"https://link.coupang.com/a/iDoxMz5Oxg", img:"ootd2_navy2.jpg"},
        {name:"화이트 프릴 칼라 블라우스", price:17500, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGPxyiIu", img:"ep16n_white_frill_blouse.jpg"},
        {name:"레드 체크 하이웨이스트 플리츠 미니스커트", price:21000, ok:true, hide:false, url:"https://link.coupang.com/a/iDoxMvE4xU", img:"ootd2_tartan2.jpg"},
        {name:"블랙 클래식 로퍼", price:14240, ok:true, hide:false, url:"https://link.coupang.com/a/iDl7JKjavs", img:"ootd1_loafer.jpg"}
      ]},
      { name: "핑크 가디건 화이트 룩", imgs: ["ep17s_l4_1.jpg"], items: [
        {name:"핑크 꽈배기 크롭 니트 가디건", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/iDoxMHAd0C", img:"ootd2_pink2.jpg"},
        {name:"화이트 골지 슬림 세미크롭 티", price:10900, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGTfbMWG", img:"ep15n_white_rib_tee.jpg"},
        {name:"화이트 하이웨스트 플리츠 미니스커트", price:9350, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGSV6PBY", img:"ep14n_elle_pleat_white.jpg"},
        {name:"화이트 스니커즈", price:14990, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGWpPYs0", img:"ep12n_white_snk.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD03",
    label: "OOTD 03",
    pov: "전남친이 못 잊는 2000년대 드라마 여주 코디",
    looks: [
      { name: "카멜 코듀로이 브런치 룩", imgs: ["ootd3d_l1_1.jpg"], items: [
        {name:"카멜 크롭 코듀로이 자켓", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/iFo6RyLQ1k", img:"ootd3d_n_1_1.jpg"},
        {name:"아이보리 꽈배기 세미크롭 니트", price:17400, ok:true, hide:false, url:"https://link.coupang.com/a/iFo6TWJKpg", img:"ootd3d_n_1_2.jpg"},
        {name:"체크 플리츠 미니스커트", price:21390, ok:true, hide:false, url:"https://link.coupang.com/a/iFo6TQ6irs", img:"ootd3d_n_1_3.jpg"},
        {name:"브라운 통굽 로퍼", price:31900, ok:true, hide:false, url:"https://link.coupang.com/a/iFo6RjyVfE", img:"ootd3d_n_1_4.jpg"}
      ]},
      { name: "딥그린 가디건 캠퍼스 룩", imgs: ["ootd3d_l2_1.jpg"], items: [
        {name:"딥그린 케이블 크롭 가디건", price:26900, ok:true, hide:false, url:"https://link.coupang.com/a/iFo6QJostE", img:"ootd3d_n_2_1.jpg"},
        {name:"화이트 프릴 리본 블라우스", price:29900, ok:true, hide:false, url:"https://link.coupang.com/a/iFo6Q8arpA", img:"ootd3d_n_2_2.jpg"},
        {name:"커피색 플리츠 미니스커트", price:18720, ok:true, hide:false, url:"https://link.coupang.com/a/iFo6UdOcQC", img:"ootd3d_n_2_3.jpg"},
        {name:"브라운 더블버클 메리제인", price:17640, ok:true, hide:false, url:"https://link.coupang.com/a/iFo6RqyDDM", img:"ootd3d_n_2_4.jpg"}
      ]},
      { name: "버건디 가디건 영화관 룩", imgs: ["ootd3d_l3_1.jpg"], items: [
        {name:"버건디 케이블 크롭 브이넥 가디건", price:20020, ok:true, hide:false, url:"https://link.coupang.com/a/iFo6TGdhDw", img:"ootd3d_n_3_1.jpg"},
        {name:"화이트 골지 베이직 나시", price:13900, ok:true, hide:false, url:"https://link.coupang.com/a/iFo6QWbyIS", img:"ootd3d_n_3_2.jpg"},
        {name:"블랙 모직 플리츠 미니스커트", price:13900, ok:true, hide:false, url:"https://link.coupang.com/a/iFo6REQP0u", img:"ootd3d_n_3_3.jpg"},
        {name:"블랙 소프트 레더 메리제인", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/iFo6RdMGMS", img:"ootd3d_n_3_4.jpg"},
        {name:"블랙 골지 오버니삭스", price:9990, ok:true, hide:false, url:"https://link.coupang.com/a/iFo6TLR6Qu", img:"ootd3d_n_3_5.jpg"}
      ]},
      { name: "차콜 자켓 밤산책 룩", imgs: ["ootd3d_l4_1.jpg"], items: [
        {name:"차콜 숏 버튼 울 자켓", price:59800, ok:true, hide:false, url:"https://link.coupang.com/a/iFo6Q2OAzQ", img:"ootd3d_n_4_1.jpg"},
        {name:"화이트 리본타이 블라우스", price:34710, ok:true, hide:false, url:"https://link.coupang.com/a/iFo6T70OZw", img:"ootd3d_n_4_2.jpg"},
        {name:"블랙 울터치 A라인 미니스커트", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/iFo6T0VZ8e", img:"ootd3d_n_4_3.jpg"},
        {name:"블랙 벨 메리제인 플랫", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/iFo6QQBPY4", img:"ootd3d_n_4_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD04",
    label: "OOTD 04",
    pov: "미니에 롱부츠 신고 레이스까지 하면 폼 미친 소녀 코디",
    looks: [
      { name: "크림 니트 프릴 미니 룩", imgs: ["ootd4d_l1_1.jpg"], items: [
        {name:"리쉬 브이넥 니트", price:15580, ok:true, hide:false, url:"https://link.coupang.com/a/iGzWo76peS", img:"ootd4d_n_1_1.jpg"},
        {name:"레이스 프릴 티어드 미니스커트", price:16130, ok:true, hide:false, url:"https://link.coupang.com/a/iGzWpkxewu", img:"ootd4d_n_1_2.jpg"},
        {name:"스웨이드 슬라우치 롱부츠", price:39200, ok:true, hide:false, url:"https://link.coupang.com/a/iGzWpcNboq", img:"ootd4d_n_1_3.jpg"},
        {name:"레더 호보 숄더백", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/iGzWpVDNWC", img:"ootd4d_n_1_4.jpg"}
      ]},
      { name: "카키 점퍼 레이스 룩", imgs: ["ootd4d_l2_1.jpg"], items: [
        {name:"루즈핏 하프 야상 자켓", price:32800, ok:true, hide:false, url:"https://link.coupang.com/a/iGzWpMF22m", img:"ootd4d_n_2_1.jpg"},
        {name:"레이스 브이넥 캐미솔", price:12920, ok:true, hide:false, url:"https://link.coupang.com/a/iGzWsaJfGe", img:"ootd4d_n_2_2.jpg"},
        {name:"기모 울터치 A라인 미니스커트", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/iGzWsqCMXQ", img:"ootd4d_n_2_3.jpg"},
        {name:"버클 통굽 롱부츠", price:28900, ok:true, hide:false, url:"https://link.coupang.com/a/iGzWpvnvUa", img:"ootd4d_n_2_4.jpg"}
      ]},
      { name: "볼레로 카고 룩", imgs: ["ootd4d_l3_1.jpg"], items: [
        {name:"크롭 볼레로 가디건", price:18810, ok:true, hide:false, url:"https://link.coupang.com/a/iGzWpQW1M4", img:"ootd4d_n_3_1.jpg"},
        {name:"레이스 브이넥 슬리브리스 탑", price:17500, ok:true, hide:false, url:"https://link.coupang.com/a/iGzWr6i4Q0", img:"ootd4d_n_3_2.jpg"},
        {name:"카키 와이드 카고 팬츠", price:33100, ok:true, hide:false, url:"https://link.coupang.com/a/iGzWpBLSP6", img:"ootd4d_n_3_3.jpg"},
        {name:"청키 레이스업 운동화", price:24860, ok:true, hide:false, url:"https://link.coupang.com/a/iGzWsmcB8C", img:"ootd4d_n_3_4.jpg"}
      ]},
      { name: "노르딕 가디건 체크 미니 룩", imgs: ["ootd4d_l4_1.jpg"], items: [
        {name:"노르딕 크롭 니트 가디건", price:25440, ok:true, hide:false, url:"https://link.coupang.com/a/iGzWpGFWFw", img:"ootd4d_n_4_1.jpg"},
        {name:"체크 플리츠 미니스커트", price:21390, ok:true, hide:false, url:"https://link.coupang.com/a/iGzWshCvp6", img:"ootd4d_n_4_2.jpg"},
        {name:"스웨이드 슬라우치 미들 부츠", price:42500, ok:true, hide:false, url:"https://link.coupang.com/a/iGzWpqfJLg", img:"ootd4d_n_4_3.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD05",
    label: "OOTD 05",
    pov: "낙엽 밟고 걷기만 해도 화보 되는 늦가을 코디",
    looks: [
      { name: "핑크베이지 가디건 레이스 미니 룩", imgs: ["ootd5m_l1_1.jpg"], items: [
        {name:"꽈배기 크롭 니트 가디건", price:18800, ok:true, hide:false, url:"https://link.coupang.com/a/iGDfqZdDFY", img:"ootd5m_n_1_1.jpg"},
        {name:"레이스 브이넥 캐미솔", price:12920, ok:true, hide:false, url:"https://link.coupang.com/a/iGDftnnfLU", img:"ootd5m_n_1_2.jpg"},
        {name:"레이스 캉캉 플레어 미니스커트", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/iGDfq9Fg28", img:"ootd5m_n_1_3.jpg"},
        {name:"스판 니하이 롱부츠", price:47880, ok:true, hide:false, url:"https://link.coupang.com/a/iGDfqCMkA8", img:"ootd5m_n_1_4.jpg"}
      ]},
      { name: "카키 후드집업 쇼츠 룩", imgs: ["ootd5m_l2_1.jpg"], items: [
        {name:"기모 후드집업", price:14900, ok:true, hide:false, url:"https://link.coupang.com/a/iGDfqxgxR6", img:"ootd5m_n_2_1.jpg"},
        {name:"레이스 브이넥 캐미솔", price:12920, ok:true, hide:false, url:"https://link.coupang.com/a/iGDftnnfLU", img:"ootd5m_n_2_2.jpg"},
        {name:"하이웨이스트 블랙 데님 반바지", price:18700, ok:true, hide:false, url:"https://link.coupang.com/a/iGDfqUCw9I", img:"ootd5m_n_2_3.jpg"},
        {name:"8cm 키높이 통굽 스니커즈", price:21000, ok:true, hide:false, url:"https://link.coupang.com/a/iGDftyYhs4", img:"ootd5m_n_2_4.jpg"}
      ]},
      { name: "베이지 트렌치 플로럴 롱스커트 룩", imgs: ["ootd5m_l3_1.jpg"], items: [
        {name:"크롭 숏트렌치 자켓", price:44190, ok:true, hide:false, url:"https://link.coupang.com/a/iGDftbbuYT", img:"ootd5m_n_3_1.jpg"},
        {name:"레이스 브이넥 슬리브리스 탑", price:17500, ok:true, hide:false, url:"https://link.coupang.com/a/iGDfthigML", img:"ootd5m_n_3_2.jpg"},
        {name:"꽃무늬 밴딩 롱스커트", price:21100, ok:true, hide:false, url:"https://link.coupang.com/a/iGDfqOY5bU", img:"ootd5m_n_3_3.jpg"},
        {name:"V컷 키높이 통굽 미들부츠", price:35500, ok:true, hide:false, url:"https://link.coupang.com/a/iGDfs5EIr6", img:"ootd5m_n_3_4.jpg"}
      ]},
      { name: "레더 재킷 데님 미니 룩", imgs: ["ootd5m_l4_1.jpg"], items: [
        {name:"크롭 레더 라이더 재킷", price:34800, ok:true, hide:false, url:"https://link.coupang.com/a/iGDfqJTiEu", img:"ootd5m_n_4_1.jpg"},
        {name:"슬림핏 라운드넥 니트", price:12900, ok:true, hide:false, url:"https://link.coupang.com/a/iGDfregnzo", img:"ootd5m_n_4_2.jpg"},
        {name:"A라인 데님 미니스커트", price:22100, ok:true, hide:false, url:"https://link.coupang.com/a/iGDfq4LddI", img:"ootd5m_n_4_3.jpg"},
        {name:"니트 레그워머", price:9800, ok:true, hide:false, url:"https://link.coupang.com/a/iGDfts4eaW", img:"ootd5m_n_4_4.jpg"},
        {name:"통굽 에나멜 로퍼힐", price:40900, ok:true, hide:false, url:"https://link.coupang.com/a/iGDfqHyZaK", img:"ootd5m_n_4_5.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD06",
    label: "OOTD 06",
    pov: "블프 시즌이라 겨울옷 장바구니 터졌는데 코디가 너무 예쁨",
    looks: [
      { name: "시어링 자켓 체크 미니 룩", imgs: ["ootd6m_l1_1.jpg"], items: [
        {name:"아이보리 뽀글이 시어링 숏 자켓", price:42800, ok:true, hide:false, url:"https://link.coupang.com/a/iJjf82WNYO", img:"ootd6m_n_1_1.jpg"},
        {name:"화이트 케이블 터틀넥 니트", price:15600, ok:true, hide:false, url:"https://link.coupang.com/a/iJjf8QBppB", img:"ootd6m_n_1_2.jpg"},
        {name:"체크 울 A라인 미니스커트", price:18580, ok:true, hide:false, url:"https://link.coupang.com/a/iJjgbXq94m", img:"ootd6m_n_1_3.jpg"},
        {name:"브라운 라운드토 롱부츠", price:41890, ok:true, hide:false, url:"https://link.coupang.com/a/iJjgbHiyia", img:"ootd6m_n_1_4.jpg"}
      ]},
      { name: "크림 숏패딩 와이드 데님 룩", imgs: ["ootd6m_l2_1.jpg"], items: [
        {name:"크림 하이넥 크롭 숏패딩", price:48000, ok:true, hide:false, url:"https://link.coupang.com/a/iJjgbDhDPM", img:"ootd6m_n_2_1.jpg"},
        {name:"블랙 하이넥 폴라티", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/iJjf9pEInY", img:"ootd6m_n_2_2.jpg"},
        {name:"라이트 와이드 데님 롱팬츠", price:17440, ok:true, hide:false, url:"https://link.coupang.com/a/iJjf8GN5PM", img:"ootd6m_n_2_3.jpg"},
        {name:"카멜 스웨이드 털부츠", price:18890, ok:true, hide:false, url:"https://link.coupang.com/a/iJjf8LSlxs", img:"ootd6m_n_2_4.jpg"}
      ]},
      { name: "가디건 레이어드 미니 룩", imgs: ["ootd6m_l3_1.jpg"], items: [
        {name:"베이지 오버핏 브이넥 니트 가디건", price:58700, ok:true, hide:false, url:"https://link.coupang.com/a/iJjf9jh8gK", img:"ootd6m_n_3_1.jpg"},
        {name:"핑크 슬림핏 목폴라티", price:12050, ok:true, hide:false, url:"https://link.coupang.com/a/iJjgbSfu6S", img:"ootd6m_n_3_2.jpg"},
        {name:"블랙 기모 울 A라인 미니스커트", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/iJjgbMPSU0", img:"ootd6m_n_3_3.jpg"},
        {name:"니트 골지 레그워머", price:7900, ok:true, hide:false, url:"https://link.coupang.com/a/iJjf889scK", img:"ootd6m_n_3_4.jpg"},
        {name:"블랙 통굽 메리제인 슈즈", price:21730, ok:true, hide:false, url:"https://link.coupang.com/a/iJjf9uIX5E", img:"ootd6m_n_3_5.jpg"}
      ]},
      { name: "후드 니트 와이드 팬츠 룩", imgs: ["ootd6m_l4_1.jpg"], items: [
        {name:"브라운 후드 단추 니트", price:31170, ok:true, hide:false, url:"https://link.coupang.com/a/iJjf9e0UA8", img:"ootd6m_n_4_1.jpg"},
        {name:"아이보리 와이드 밴딩 팬츠", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/iJjf8WAdRA", img:"ootd6m_n_4_2.jpg"},
        {name:"블랙 털안감 통굽 로퍼", price:44000, ok:true, hide:false, url:"https://link.coupang.com/a/iJjgbxOnKe", img:"ootd6m_n_4_3.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD07",
    label: "OOTD 07",
    pov: "가디건 걸치고 나갔더니 늦가을 길거리가 화보 됨",
    looks: [
      { name: "크림 가디건 블라우스 플리츠 룩", imgs: ["ootd7m_l1_1.jpg"], items: [
        {name:"아이보리 케이블 크롭 니트 가디건", price:21370, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGPbHbHw", img:"ootd7m_n_1_1.jpg"},
        {name:"화이트 프릴 칼라 블라우스", price:17500, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGPxyiIu", img:"ootd7m_n_1_2.jpg"},
        {name:"블랙 밴딩 플리츠 미니스커트", price:9630, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGPht0ou", img:"ootd7m_n_1_3.jpg"},
        {name:"블랙 V컷 메리제인 플랫슈즈", price:38900, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGPIhd2y", img:"ootd7m_n_1_4.jpg"},
        {name:"아이보리 미니 바게트백", price:14900, ok:true, hide:false, url:"https://link.coupang.com/a/isx6l2tTdQ", img:"ootd7m_n_1_5.jpg"}
      ]},
      { name: "카멜 스웨이드 자켓 데님 미니 룩", imgs: ["ootd7m_l2_1.jpg"], items: [
        {name:"카멜 스웨이드 카라 세미크롭 자켓", price:28500, ok:true, hide:false, url:"https://link.coupang.com/a/iwvSDpp4SG", img:"ootd7m_n_2_1.jpg"},
        {name:"화이트 골지 슬림 세미크롭 티", price:10900, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGTfbMWG", img:"ootd7m_n_2_2.jpg"},
        {name:"블루 데님 투톤 미니스커트", price:11500, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGPSg1dc", img:"ootd7m_n_2_3.jpg"},
        {name:"니트 레그워머", price:8940, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGPW6Hka", img:"ootd7m_n_2_4.jpg"},
        {name:"블랙 통굽 워커 부츠 6cm", price:45000, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGSoveQm", img:"ootd7m_n_2_5.jpg"},
        {name:"블랙 나일론 미니 로우백", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/isxNHSzvFs", img:"ootd7m_n_2_6.jpg"}
      ]},
      { name: "핑크 꽈배기 가디건 화이트 플리츠 룩", imgs: ["ootd7m_l3_1.jpg"], items: [
        {name:"핑크 꽈배기 크롭 니트 가디건", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/iDoxMHAd0C", img:"ootd7m_n_3_1.jpg"},
        {name:"화이트 골지 슬림 세미크롭 티", price:10900, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGTfbMWG", img:"ootd7m_n_3_2.jpg"},
        {name:"화이트 하이웨스트 플리츠 미니스커트", price:9350, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGSV6PBY", img:"ootd7m_n_3_3.jpg"},
        {name:"베이지 스웨이드 롱부츠", price:35900, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGS4o10e", img:"ootd7m_n_3_4.jpg"},
        {name:"브라운 스웨이드 숄더백", price:17000, ok:true, hide:false, url:"https://link.coupang.com/a/iL6Os5Sd1U", img:"ootd7m_n_3_5.jpg"}
      ]},
      { name: "블랙 레이스 레더 미니 룩", imgs: ["ootd7m_l4_1.jpg"], items: [
        {name:"블랙 레이스 캐미 이너", price:10500, ok:true, hide:false, url:"https://link.coupang.com/a/igmSzHY1OC", img:"ootd7m_n_4_1.jpg"},
        {name:"블랙 H라인 레더 미니스커트", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGSyINwG", img:"ootd7m_n_4_2.jpg"},
        {name:"블랙 스판 니하이 롱부츠", price:47880, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGSEd6pU", img:"ootd7m_n_4_3.jpg"},
        {name:"블랙 체인 마름모 숄더백", price:20120, ok:true, hide:false, url:"https://link.coupang.com/a/iL6OtaEwea", img:"ootd7m_n_4_4.jpg"},
        {name:"블랙 스퀘어넥 세미크롭 니트 조끼", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/iDkGStrlts", img:"ootd7m_n_4_5.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD08",
    label: "OOTD 08",
    pov: "패딩 꺼낼 날씨인데 미니스커트는 포기 못함",
    looks: [
      { name: "화이트 숏패딩 그레이 미니 룩", imgs: ["ootd8m_l1_1.jpg"], items: [
        {name:"화이트 크롭 숏패딩", price:50800, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZMjI1FQ", img:"ootd8m_n_1_1.jpg"},
        {name:"크림 골지 반폴라 니트", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/iXmHWc1ElM", img:"ootd8m_n_1_2.jpg"},
        {name:"그레이 울 플리츠 미니스커트", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZMqmH1g", img:"ootd8m_n_1_3.jpg"},
        {name:"블랙 스판 니하이 롱부츠", price:51900, ok:true, hide:false, url:"https://link.coupang.com/a/iXmIiaQRUa", img:"ootd8m_n_1_4.jpg"},
        {name:"블랙 미니 숄더백", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZMwjdGC", img:"ootd8m_n_1_5.jpg"}
      ]},
      { name: "버건디 가디건 레더 미니 룩", imgs: ["ootd8m_l2_1.jpg"], items: [
        {name:"버건디 꽈배기 크롭 가디건", price:22500, ok:true, hide:false, url:"https://link.coupang.com/a/iXmIEj8dci", img:"ootd8m_n_2_1.jpg"},
        {name:"블랙 하이넥 목폴라 이너", price:11900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZMCi7gG", img:"ootd8m_n_2_2.jpg"},
        {name:"블랙 스판 레더 미니스커트", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/iXmI0GUzeu", img:"ootd8m_n_2_3.jpg"},
        {name:"블랙 메리제인 슈즈", price:35980, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZMHQVJk", img:"ootd8m_n_2_4.jpg"},
        {name:"블랙 체인 미니 크로스백", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZMNVpOC", img:"ootd8m_n_2_5.jpg"}
      ]},
      { name: "그레이 코트 체크 미니 룩", imgs: ["ootd8m_l3_1.jpg"], items: [
        {name:"그레이 울 하프코트", price:125700, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZMSakHA", img:"ootd8m_n_3_1.jpg"},
        {name:"아이보리 크롭 니트", price:21200, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZMYrPpI", img:"ootd8m_n_3_2.jpg"},
        {name:"브라운 체크 플리츠 미니스커트", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZM4he0q", img:"ootd8m_n_3_3.jpg"},
        {name:"브라운 스웨이드 롱부츠", price:35900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZNaDkdM", img:"ootd8m_n_3_4.jpg"},
        {name:"브라운 숄더백", price:35900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZP6AcA8", img:"ootd8m_n_3_5.jpg"}
      ]},
      { name: "블랙 퍼 자켓 보디콘 룩", imgs: ["ootd8m_l4_1.jpg"], items: [
        {name:"블랙 페이크퍼 크롭 자켓", price:25520, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZQbXv0m", img:"ootd8m_n_4_1.jpg"},
        {name:"블랙 골지 니트 보디콘 미니원피스", price:25400, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZQhodki", img:"ootd8m_n_4_2.jpg"},
        {name:"블랙 청키 레이스업 워커", price:26400, ok:true, hide:false, url:"https://link.coupang.com/a/i0zHX7oeey", img:"ootd8m_n_4_3.jpg"},
        {name:"크림 아이보리 골지 레그워머", price:7900, ok:true, hide:false, url:"https://link.coupang.com/a/i0zHYd7eTY", img:"ootd8m_n_4_4.jpg"},
        {name:"블랙 퍼 미니백", price:25950, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZQl5eoK", img:"ootd8m_n_4_5.jpg"}
      ]},
      { name: "네이비 더블 재킷 플리츠 룩", imgs: ["ootd8m_l5_1.jpg"], items: [
        {name:"네이비 크롭 더블 울 재킷", price:25410, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZQt8Uou", img:"ootd8m_n_5_1.jpg"},
        {name:"화이트 슬림 터틀넥", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZQzNOVM", img:"ootd8m_n_5_2.jpg"},
        {name:"아이보리 플리츠 미니스커트", price:27860, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZQFv7nM", img:"ootd8m_n_5_3.jpg"},
        {name:"블랙 스웨이드 앵클부츠", price:36110, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZQKuJAi", img:"ootd8m_n_5_4.jpg"},
        {name:"블랙 숄더백", price:19000, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZQSP0H6", img:"ootd8m_n_5_5.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD09",
    label: "OOTD 09",
    pov: "12월에도 치마냐 청바지냐 고민하는 나",
    looks: [
      { name: "핑크 가디건 아이보리 미니 룩", imgs: ["ootd9m_l1_1.jpg"], items: [
        {name:"연핑크 크롭 니트 가디건", price:17800, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZQXVIZg", img:"ootd9m_n_1_1.jpg"},
        {name:"아이보리 A라인 미니스커트", price:23590, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZTMv52W", img:"ootd9m_n_1_2.jpg"},
        {name:"흰 골지 롱 레그워머", price:9900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZTQtpNQ", img:"ootd9m_n_1_3.jpg"},
        {name:"블랙 메리제인 슈즈", price:29790, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZTULIBw", img:"ootd9m_n_1_4.jpg"},
        {name:"아이보리 미니 숄더백", price:15180, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZTX2J1E", img:"ootd9m_n_1_5.jpg"}
      ]},
      { name: "브라운 무스탕 부츠컷 데님 룩", imgs: ["ootd9m_l2_1.jpg"], items: [
        {name:"브라운 크롭 숏 무스탕", price:38500, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZT172cu", img:"ootd9m_n_2_1.jpg"},
        {name:"아이보리 골지 터틀넥", price:22610, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZT6V9lA", img:"ootd9m_n_2_2.jpg"},
        {name:"중청 부츠컷 데님", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZUber9g", img:"ootd9m_n_2_3.jpg"},
        {name:"브라운 앞코 롱부츠", price:30500, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZUeM4Hs", img:"ootd9m_n_2_4.jpg"},
        {name:"브라운 숄더백", price:27400, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZUjJagu", img:"ootd9m_n_2_5.jpg"}
      ]},
      { name: "그레이 반집업 차콜 플리츠 룩", imgs: ["ootd9m_l3_1.jpg"], items: [
        {name:"라이트그레이 크롭 반집업 니트", price:19160, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZUnoSTk", img:"ootd9m_n_3_1.jpg"},
        {name:"차콜 플리츠 미니스커트", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZW6tX7Q", img:"ootd9m_n_3_2.jpg"},
        {name:"라이트그레이 니삭스", price:7900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZXef2Zw", img:"ootd9m_n_3_3.jpg"},
        {name:"밤색 숏 어그 부츠", price:17760, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZXjDmoK", img:"ootd9m_n_3_4.jpg"},
        {name:"그레이 퍼 미니백", price:13800, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZXqLEu4", img:"ootd9m_n_3_5.jpg"}
      ]},
      { name: "아이보리 더플코트 레드 체크 룩", imgs: ["ootd9m_l4_1.jpg"], items: [
        {name:"아이보리 크롭 더플코트", price:34900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZXwA35M", img:"ootd9m_n_4_1.jpg"},
        {name:"블랙 슬림 터틀넥", price:36800, ok:true, hide:true, url:"https://link.coupang.com/a/i4wQA1vApo", img:"ootd9m_n_4_2.jpg"},
        {name:"레드 타탄 체크 미니스커트", price:26800, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZXDNWHk", img:"ootd9m_n_4_3.jpg"},
        {name:"블랙 가죽 니하이 부츠", price:34120, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZXJbf6y", img:"ootd9m_n_4_4.jpg"},
        {name:"블랙 숄더백", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZXPsKOG", img:"ootd9m_n_4_5.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD10",
    label: "OOTD 10",
    pov: "아침마다 옷장 앞에서 뭐 입지만 반복하는 나",
    looks: [
      { name: "스카이블루 가디건 플리츠 미니 룩", imgs: ["ootd10m_l1_1.jpg"], items: [
        {name:"스카이블루 크롭 니트 가디건", price:14680, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZXU0zhk", img:"ootd10m_n_1_1.jpg"},
        {name:"아이보리 플리츠 미니스커트", price:18220, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ0xEIOi", img:"ootd10m_n_1_2.jpg"},
        {name:"아이보리 퍼 숏부츠", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ0D0N1E", img:"ootd10m_n_1_3.jpg"},
        {name:"아이보리 미니 숄더백", price:19700, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ0Ixj2G", img:"ootd10m_n_1_4.jpg"}
      ]},
      { name: "카키 항공점퍼 데님 미니 룩", imgs: ["ootd10m_l2_1.jpg"], items: [
        {name:"카키 크롭 항공점퍼", price:20800, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ0OfCuG", img:"ootd10m_n_2_1.jpg"},
        {name:"연청 A라인 데님 미니스커트", price:18000, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ0UVPtA", img:"ootd10m_n_2_2.jpg"},
        {name:"라이트 그레이 니트 레그워머", price:9800, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ0ZRU2C", img:"ootd10m_n_2_3.jpg"},
        {name:"블랙 레이스업 워커", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ04XDjM", img:"ootd10m_n_2_4.jpg"},
        {name:"블랙 숄더백", price:18200, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ1aFVLM", img:"ootd10m_n_2_5.jpg"}
      ]},
      { name: "레드 체크 자켓 블랙 미니 룩", imgs: ["ootd10m_l3_1.jpg"], items: [
        {name:"레드 타탄 체크 크롭 자켓", price:22070, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ1fV86m", img:"ootd10m_n_3_1.jpg"},
        {name:"블랙 H라인 미니스커트", price:15310, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ1k9PNs", img:"ootd10m_n_3_2.jpg"},
        {name:"블랙 통굽 로퍼", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ35auD6", img:"ootd10m_n_3_3.jpg"},
        {name:"블랙 미니백", price:19500, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ4aSM56", img:"ootd10m_n_3_4.jpg"}
      ]},
      { name: "아이보리 니트 원피스 롱부츠 룩", imgs: ["ootd10m_l4_1.jpg"], items: [
        {name:"아이보리 골지 니트 미니 원피스", price:8800, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ4fRpiC", img:"ootd10m_n_4_1.jpg"},
        {name:"다크브라운 롱부츠", price:25800, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ4mduvY", img:"ootd10m_n_4_2.jpg"},
        {name:"다크브라운 숄더백", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ4qspoW", img:"ootd10m_n_4_3.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD11",
    label: "OOTD 11",
    pov: "연말 약속이 다섯 개라 코디도 다섯 벌 짜는 나",
    looks: [
      { name: "버터옐로 니트 롱 플리츠 룩", imgs: ["ootd11m_l1_1.jpg"], items: [
        {name:"버터옐로 꽈배기 브이넥 크롭 니트", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ4wsiY0", img:"ootd11m_n_1_1.jpg"},
        {name:"아이보리 플리츠 롱스커트", price:26800, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ4BZ7rE", img:"ootd11m_n_1_2.jpg"},
        {name:"베이지 퍼 숏부츠", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ4HvpgO", img:"ootd11m_n_1_3.jpg"},
        {name:"아이보리 퀼팅 미니 토트백", price:15500, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ4NajN6", img:"ootd11m_n_1_4.jpg"}
      ]},
      { name: "레드 니트 체크 미니 룩", imgs: ["ootd11m_l2_1.jpg"], items: [
        {name:"레드 브이넥 니트", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ4Tadoa", img:"ootd11m_n_2_1.jpg"},
        {name:"베이지 체크 플리츠 미니스커트", price:22000, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ7AU9gi", img:"ootd11m_n_2_2.jpg"},
        {name:"아이보리 골지 롱양말", price:8900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ7G19Y4", img:"ootd11m_n_2_3.jpg"},
        {name:"블랙 통굽 메리제인", price:25060, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ7M6D4m", img:"ootd11m_n_2_4.jpg"}
      ]},
      { name: "브라운 레더 자켓 아이보리 미니 룩", imgs: ["ootd11m_l3_1.jpg"], items: [
        {name:"다크브라운 크롭 레더 자켓", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ7UbyfY", img:"ootd11m_n_3_1.jpg"},
        {name:"아이보리 코듀로이 플리츠 미니", price:19460, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ7ZTQHY", img:"ootd11m_n_3_2.jpg"},
        {name:"다크브라운 앵클부츠", price:25500, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ75rFaC", img:"ootd11m_n_3_3.jpg"},
        {name:"브라운 스웨이드 숄더백", price:21800, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ8bNKnY", img:"ootd11m_n_3_4.jpg"}
      ]},
      { name: "블랙 숏패딩 와이드 데님 룩", imgs: ["ootd11m_l4_1.jpg"], items: [
        {name:"블랙 크롭 숏패딩", price:9990, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ8gVMvQ", img:"ootd11m_n_4_1.jpg"},
        {name:"중청 와이드 데님 팬츠", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ8o1Y84", img:"ootd11m_n_4_2.jpg"},
        {name:"화이트 통굽 스니커즈", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jbGZ8uOR6i", img:"ootd11m_n_4_3.jpg"}
      ]},
      { name: "블랙 벨벳 원피스 퍼 볼레로 룩", imgs: ["ootd11m_l5_1.jpg"], items: [
        {name:"블랙 벨벳 미니 원피스", price:24800, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0a6U49Q", img:"ootd11m_n_5_1.jpg"},
        {name:"화이트 퍼 볼레로", price:38720, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0bbTHmm", img:"ootd11m_n_5_2.jpg"},
        {name:"블랙 니하이 롱부츠", price:30600, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0bBgUh2", img:"ootd11m_n_5_3.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD12",
    label: "OOTD 12",
    pov: "월화수목금 다르게 입으려고 미리 짜 보는 나",
    looks: [
      { name: "라벤더 가디건 크림 미니 룩", imgs: ["ootd12m_l1_1.jpg"], items: [
        {name:"라벤더 꽈배기 크롭 니트 가디건", price:19700, ok:true, hide:false, url:"https://link.coupang.com/a/i77NNAJ36W", img:"ootd12m_n_1_1.jpg"},
        {name:"크림 트위드 H라인 미니스커트", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/i78dyXcYwK", img:"ootd12m_n_1_2.jpg"},
        {name:"아이보리 메리제인", price:20130, ok:true, hide:false, url:"https://link.coupang.com/a/i77NNN2Wzs", img:"ootd12m_n_1_3.jpg"}
      ]},
      { name: "크림 니트 데님 롱부츠 룩", imgs: ["ootd12m_l2_1.jpg"], items: [
        {name:"크림 부클 크롭 니트", price:15730, ok:true, hide:false, url:"https://link.coupang.com/a/i77NNSAcpg", img:"ootd12m_n_2_1.jpg"},
        {name:"진청 H라인 데님 미니스커트", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/i77NNXXZEj", img:"ootd12m_n_2_2.jpg"},
        {name:"카멜 스웨이드 셔링 롱부츠", price:37240, ok:true, hide:false, url:"https://link.coupang.com/a/i77NN3ESI0", img:"ootd12m_n_2_3.jpg"}
      ]},
      { name: "블랙 니트 그린 체크 미니 룩", imgs: ["ootd12m_l3_1.jpg"], items: [
        {name:"블랙 슬림 골지 니트", price:17400, ok:true, hide:false, url:"https://link.coupang.com/a/i77NN8KKAK", img:"ootd12m_n_3_1.jpg"},
        {name:"그린 체크 플리츠 미니스커트", price:8000, ok:true, hide:false, url:"https://link.coupang.com/a/i77NOecjbU", img:"ootd12m_n_3_2.jpg"},
        {name:"블랙 페니 로퍼", price:19990, ok:true, hide:false, url:"https://link.coupang.com/a/i77NOjxvxc", img:"ootd12m_n_3_3.jpg"}
      ]},
      { name: "차콜 니트 원피스 롱부츠 룩", imgs: ["ootd12m_l4_1.jpg"], items: [
        {name:"차콜 브이넥 니트 미니 원피스", price:13500, ok:true, hide:false, url:"https://link.coupang.com/a/i77NOoWNtR", img:"ootd12m_n_4_1.jpg"},
        {name:"블랙 니하이 롱부츠", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/i77NOunrBA", img:"ootd12m_n_4_2.jpg"}
      ]},
      { name: "와인 숏패딩 블랙 미니 룩", imgs: ["ootd12m_l5_1.jpg"], items: [
        {name:"와인 크롭 숏패딩", price:20700, ok:true, hide:false, url:"https://link.coupang.com/a/i77NOAhQc0", img:"ootd12m_n_5_1.jpg"},
        {name:"블랙 H라인 밴딩 미니스커트", price:7900, ok:true, hide:false, url:"https://link.coupang.com/a/i77NOE7VTw", img:"ootd12m_n_5_2.jpg"},
        {name:"블랙 통굽 앵클부츠", price:24760, ok:true, hide:false, url:"https://link.coupang.com/a/i77NOJHMC4", img:"ootd12m_n_5_3.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD13",
    label: "OOTD 13",
    pov: "소개팅 앞두고 다섯 벌 입어 보다 시간 다 간 나",
    looks: [
      { name: "아이보리 니트 회색 플리츠 룩", imgs: ["ootd13m_l1_1.jpg"], items: [
        {name:"아이보리 케이블 크롭 니트", price:16000, ok:true, hide:false, url:"https://link.coupang.com/a/i9aKV6Vmcm", img:"ootd13m_n_1_1.jpg"},
        {name:"연회색 플리츠 미니스커트", price:13310, ok:true, hide:false, url:"https://link.coupang.com/a/i9aKWcSlHw", img:"ootd13m_n_1_2.jpg"},
        {name:"화이트 스니커즈", price:14500, ok:true, hide:false, url:"https://link.coupang.com/a/i9aKWillN6", img:"ootd13m_n_1_3.jpg"}
      ]},
      { name: "연청 셔츠 크림 미니 룩", imgs: ["ootd13m_l2_1.jpg"], items: [
        {name:"연청 데님 크롭 셔츠", price:21550, ok:true, hide:false, url:"https://link.coupang.com/a/i9aKWoOVBA", img:"ootd13m_n_2_1.jpg"},
        {name:"크림 H라인 미니스커트", price:18500, ok:true, hide:false, url:"https://link.coupang.com/a/i9aKWtDgBx", img:"ootd13m_n_2_2.jpg"},
        {name:"브라운 로퍼", price:12580, ok:true, hide:false, url:"https://link.coupang.com/a/i9aKWA4Som", img:"ootd13m_n_2_3.jpg"}
      ]},
      { name: "코발트 니트 블랙 미니 룩", imgs: ["ootd13m_l3_1.jpg"], items: [
        {name:"코발트 블루 크롭 니트", price:22090, ok:true, hide:false, url:"https://link.coupang.com/a/i9aKWGp3FA", img:"ootd13m_n_3_1.jpg"},
        {name:"블랙 H라인 미니스커트", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/i9aKWKnBhk", img:"ootd13m_n_3_2.jpg"},
        {name:"블랙 앵클부츠", price:24590, ok:true, hide:false, url:"https://link.coupang.com/a/i9aKWQTM2C", img:"ootd13m_n_3_3.jpg"}
      ]},
      { name: "카키 봄버 블랙 플리츠 룩", imgs: ["ootd13m_l4_1.jpg"], items: [
        {name:"올리브 카키 크롭 블루종", price:19100, ok:true, hide:false, url:"https://link.coupang.com/a/i9aKWWmM9c", img:"ootd13m_n_4_1.jpg"},
        {name:"블랙 플리츠 미니스커트", price:21220, ok:true, hide:false, url:"https://link.coupang.com/a/i9aKW2haGy", img:"ootd13m_n_4_2.jpg"},
        {name:"브라운 롱부츠", price:25600, ok:true, hide:false, url:"https://link.coupang.com/a/i9aKW6NUyq", img:"ootd13m_n_4_3.jpg"}
      ]},
      { name: "블랙 원피스 화이트 퍼 룩", imgs: ["ootd13m_l5_1.jpg"], items: [
        {name:"블랙 니트 미니 원피스", price:18500, ok:true, hide:false, url:"https://link.coupang.com/a/i9aKXc67O0", img:"ootd13m_n_5_1.jpg"},
        {name:"화이트 크롭 퍼 재킷", price:29000, ok:true, hide:false, url:"https://link.coupang.com/a/i9aKXi1vmm", img:"ootd13m_n_5_2.jpg"},
        {name:"블랙 메리제인 힐", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/i9aKXoYeSy", img:"ootd13m_n_5_3.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD14",
    label: "OOTD 14",
    pov: "산타 코디 해 보려다 빨간 옷만 쌓인 나",
    looks: [
      { name: "산타 포인트 레드 가디건 룩", imgs: ["ootd14m_l1_1.jpg"], items: [
        {name:"화이트 터틀넥 이너", price:39800, ok:true, hide:false, url:"https://link.coupang.com/a/jaiZrSLaCa", img:"ootd14m_n_1_1.jpg"},
        {name:"레드 숏 니트 가디건(퍼 트림)", price:31300, ok:true, hide:false, url:"https://link.coupang.com/a/jagsPvpXXM", img:"ootd14m_n_1_2.jpg"},
        {name:"블랙 플리츠 미니스커트", price:21500, ok:true, hide:false, url:"https://link.coupang.com/a/jagsPBlClU", img:"ootd14m_n_1_3.jpg"},
        {name:"블랙 롱부츠", price:50000, ok:true, hide:false, url:"https://link.coupang.com/a/jagsPHfcSi", img:"ootd14m_n_1_4.jpg"},
        {name:"루돌프 머리띠", price:6740, ok:true, hide:false, url:"https://link.coupang.com/a/jagsPMaiDA", img:"ootd14m_n_1_5.jpg"}
      ]},
      { name: "레드 체크 겹침 룩", imgs: ["ootd14m_l2_1.jpg"], items: [
        {name:"화이트 블라우스 이너", price:21860, ok:true, hide:false, url:"https://link.coupang.com/a/jagsPTFd4S", img:"ootd14m_n_2_1.jpg"},
        {name:"레드 체크 셔츠", price:16800, ok:true, hide:false, url:"https://link.coupang.com/a/jagsP2A6P6", img:"ootd14m_n_2_2.jpg"},
        {name:"크림 니트 조끼", price:13800, ok:true, hide:false, url:"https://link.coupang.com/a/jagsP7Vu6m", img:"ootd14m_n_2_3.jpg"},
        {name:"그린 체크 미니스커트", price:27060, ok:true, hide:false, url:"https://link.coupang.com/a/jagsQchoBw", img:"ootd14m_n_2_4.jpg"},
        {name:"블랙 레그워머", price:8300, ok:true, hide:false, url:"https://link.coupang.com/a/jagsQjc7MG", img:"ootd14m_n_2_5.jpg"},
        {name:"블랙 메리제인 슈즈", price:34900, ok:true, hide:false, url:"https://link.coupang.com/a/jagsSuBMPs", img:"ootd14m_n_2_6.jpg"}
      ]},
      { name: "레드 벨벳 파티 룩", imgs: ["ootd14m_l3_1.jpg"], items: [
        {name:"레드 벨벳 미니 원피스", price:24800, ok:true, hide:false, url:"https://link.coupang.com/a/jagsSzzhLM", img:"ootd14m_n_3_1.jpg"},
        {name:"화이트 퍼 케이프 볼레로", price:16200, ok:true, hide:false, url:"https://link.coupang.com/a/jagsSFhbIi", img:"ootd14m_n_3_2.jpg"},
        {name:"블랙 오버니삭스(스타킹 대용)", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jagsSNljpI", img:"ootd14m_n_3_3.jpg"},
        {name:"블랙 앵클부츠", price:40640, ok:true, hide:false, url:"https://link.coupang.com/a/jagsSSiOl2", img:"ootd14m_n_3_4.jpg"},
        {name:"산타 모자 헤어핀", price:3500, ok:true, hide:false, url:"https://link.coupang.com/a/jagsSYtZ0u", img:"ootd14m_n_3_5.jpg"}
      ]},
      { name: "딥그린 와인 룩", imgs: ["ootd14m_l4_1.jpg"], items: [
        {name:"화이트 캐미솔 이너", price:9490, ok:true, hide:false, url:"https://link.coupang.com/a/jagsS2PTvE", img:"ootd14m_n_4_1.jpg"},
        {name:"딥그린 오프숄더 니트", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/jagsS8UPiC", img:"ootd14m_n_4_2.jpg"},
        {name:"와인 H라인 미니스커트", price:15450, ok:true, hide:false, url:"https://link.coupang.com/a/jagsTe0ILc", img:"ootd14m_n_4_3.jpg"},
        {name:"크림 니삭스", price:4900, ok:true, hide:false, url:"https://link.coupang.com/a/jagsTkk61s", img:"ootd14m_n_4_4.jpg"},
        {name:"블랙 로퍼", price:39900, ok:true, hide:false, url:"https://link.coupang.com/a/jagsVtsY1I", img:"ootd14m_n_4_5.jpg"},
        {name:"레드 리본 헤어핀", price:9900, ok:true, hide:false, url:"https://link.coupang.com/a/jagsVx6tEW", img:"ootd14m_n_4_6.jpg"}
      ]},
      { name: "화이트 퍼 레드 니트 룩", imgs: ["ootd14m_l5_1.jpg"], items: [
        {name:"레드 니트", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jagsVEs0zY", img:"ootd14m_n_5_1.jpg"},
        {name:"화이트 퍼 크롭 재킷", price:39800, ok:true, hide:false, url:"https://link.coupang.com/a/jagsVH0vRY", img:"ootd14m_n_5_2.jpg"},
        {name:"블랙 숏팬츠", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/jagsVNkT8e", img:"ootd14m_n_5_3.jpg"},
        {name:"블랙 레그워머", price:8900, ok:true, hide:false, url:"https://link.coupang.com/a/jagsVRYoLs", img:"ootd14m_n_5_4.jpg"},
        {name:"블랙 롱부츠", price:43920, ok:true, hide:false, url:"https://link.coupang.com/a/jagsVXt8ii", img:"ootd14m_n_5_5.jpg"},
        {name:"레드 베레모", price:8900, ok:true, hide:false, url:"https://link.coupang.com/a/jagsV1SqYu", img:"ootd14m_n_5_6.jpg"},
        {name:"레드 체크 머플러", price:25880, ok:true, hide:false, url:"https://link.coupang.com/a/jagsV6Vd6G", img:"ootd14m_n_5_7.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD15",
    label: "OOTD 15",
    pov: "카리나 산타복 따라 입었더니 연말 여신 된 나",
    looks: [
      { name: "레드 오프숄더 토끼 머리띠 룩", imgs: ["ootd15m_l1_1.jpg"], items: [
        {name:"레드 오프숄더 니트 미니 원피스", price:20280, ok:true, hide:false, url:"https://link.coupang.com/a/jaR6iH1iRo", img:"ootd15m_n_1_1.jpg"},
        {name:"레드 토끼 귀 산타 머리띠", price:11900, ok:true, hide:false, url:"https://link.coupang.com/a/jaQKlvz0mG", img:"ootd15m_n_1_2.jpg"},
        {name:"레드 케이블 니트 암워머", price:4980, ok:true, hide:false, url:"https://link.coupang.com/a/jaQKlAMHf2", img:"ootd15m_n_1_3.jpg"},
        {name:"블랙 앵클부츠", price:36720, ok:true, hide:false, url:"https://link.coupang.com/a/jaQKlHy82m", img:"ootd15m_n_1_4.jpg"}
      ]},
      { name: "벨벳 미니 퍼 볼레로 룩", imgs: ["ootd15m_l2_1.jpg"], items: [
        {name:"레드 벨벳 파티 미니 원피스", price:34200, ok:true, hide:false, url:"https://link.coupang.com/a/jaQKlOA740", img:"ootd15m_n_2_1.jpg"},
        {name:"화이트 퍼 볼레로", price:9900, ok:true, hide:false, url:"https://link.coupang.com/a/jaQKlVlaGi", img:"ootd15m_n_2_2.jpg"},
        {name:"블랙 오버니삭스", price:6800, ok:true, hide:false, url:"https://link.coupang.com/a/jaQKmpMz7s", img:"ootd15m_n_2_3.jpg"},
        {name:"블랙 니하이 롱부츠", price:47900, ok:true, hide:false, url:"https://link.coupang.com/a/jaQKmvgR8S", img:"ootd15m_n_2_4.jpg"},
        {name:"산타 모자 헤어핀", price:4300, ok:true, hide:false, url:"https://link.coupang.com/a/jaQKmCcBj2", img:"ootd15m_n_2_5.jpg"}
      ]},
      { name: "레드 새틴 드레스 룩", imgs: ["ootd15m_l3_1.jpg"], items: [
        {name:"레드 새틴 V넥 슬립 드레스", price:26510, ok:true, hide:false, url:"https://link.coupang.com/a/jaR6nth7ls", img:"ootd15m_n_3_1.jpg"},
        {name:"아이보리 니하이 롱부츠", price:39670, ok:true, hide:false, url:"https://link.coupang.com/a/jaS0iJ49FA", img:"ootd15m_n_3_2.jpg"}
      ]},
      { name: "와인 벨벳 레드 미니 룩", imgs: ["ootd15m_l4_1.jpg"], items: [
        {name:"와인 벨벳 목폴라 탑", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/jaQKpa9Yaa", img:"ootd15m_n_4_1.jpg"},
        {name:"레드 미니 스커트(스커트 팬츠형)", price:23000, ok:true, hide:false, url:"https://link.coupang.com/a/jaSSEgsLEy", img:"ootd15m_n_4_2.jpg"},
        {name:"화이트 페이크 퍼 목도리", price:14800, ok:true, hide:false, url:"https://link.coupang.com/a/jaQKpn595w", img:"ootd15m_n_4_3.jpg"},
        {name:"레드 니삭스", price:9900, ok:true, hide:false, url:"https://link.coupang.com/a/jaQKptTuKq", img:"ootd15m_n_4_4.jpg"},
        {name:"블랙 메리제인", price:17820, ok:true, hide:false, url:"https://link.coupang.com/a/jaQKpBloEm", img:"ootd15m_n_4_5.jpg"}
      ]},
      { name: "체크 케이프 레드 니트 룩", imgs: ["ootd15m_l5_1.jpg"], items: [
        {name:"레드 체크 퍼 후드 케이프", price:39900, ok:true, hide:false, url:"https://link.coupang.com/a/jaR6FURZcq", img:"ootd15m_n_5_1.jpg"},
        {name:"레드 니트 미니 원피스", price:19260, ok:true, hide:false, url:"https://link.coupang.com/a/jaQKpNkxj2", img:"ootd15m_n_5_2.jpg"},
        {name:"블랙 삭스 앵클부츠", price:39800, ok:true, hide:false, url:"https://link.coupang.com/a/jaQKr8nyM0", img:"ootd15m_n_5_3.jpg"},
        {name:"레드 리본 머리띠", price:12800, ok:true, hide:false, url:"https://link.coupang.com/a/jaQKsdZybk", img:"ootd15m_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD16",
    label: "OOTD 16",
    pov: "지하철 시간은 다 됐는데 옷은 못 고른 나",
    looks: [
      { name: "브라운 블레이저 레이스 캐미 룩", imgs: ["ootd16m_l1_1.jpg"], items: [
        {name:"카멜·브라운 블레이저", price:69920, ok:true, hide:false, url:"https://link.coupang.com/a/jaM1cNjXTU", img:"ootd16m_n_1_1.jpg"},
        {name:"화이트 레이스 캐미솔", price:9900, ok:true, hide:false, url:"https://link.coupang.com/a/jaLiUZSS4W", img:"ootd16m_n_1_2.jpg"},
        {name:"연청 플레어 청바지", price:22170, ok:true, hide:false, url:"https://link.coupang.com/a/jaLiU6FkRg", img:"ootd16m_n_1_3.jpg"},
        {name:"블랙 로퍼", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jaLiVdpILQ", img:"ootd16m_n_1_4.jpg"}
      ]},
      { name: "베이지 후드 니트 숏팬츠 룩", imgs: ["ootd16m_l2_1.jpg"], items: [
        {name:"다크브라운 후드 니트", price:22750, ok:true, hide:false, url:"https://link.coupang.com/a/jaM3gzezng", img:"ootd16m_n_2_1.jpg"},
        {name:"블랙 숏팬츠", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/jaLiVpoRrw", img:"ootd16m_n_2_2.jpg"},
        {name:"블랙 레그워머", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jaLiVvFXEa", img:"ootd16m_n_2_3.jpg"},
        {name:"블랙 롱부츠", price:47920, ok:true, hide:false, url:"https://link.coupang.com/a/jaLiVCspqu", img:"ootd16m_n_2_4.jpg"}
      ]},
      { name: "크림 니트 와인 새틴 룩", imgs: ["ootd16m_l3_1.jpg"], items: [
        {name:"그레이 셔츠", price:22800, ok:true, hide:false, url:"https://link.coupang.com/a/jaLiVIlZWS", img:"ootd16m_n_3_1.jpg"},
        {name:"크림 니트", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jaLiVN7S6m", img:"ootd16m_n_3_2.jpg"},
        {name:"와인 새틴 롱스커트", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jaM1jH9Seq", img:"ootd16m_n_3_3.jpg"},
        {name:"니트 머플러", price:20500, ok:true, hide:false, url:"https://link.coupang.com/a/jaLiYiE1U4", img:"ootd16m_n_3_4.jpg"},
        {name:"블랙 메리제인", price:36880, ok:true, hide:false, url:"https://link.coupang.com/a/jaLiYoYxiK", img:"ootd16m_n_3_5.jpg"}
      ]},
      { name: "카멜 롱코트 블랙 터틀 룩", imgs: ["ootd16m_l4_1.jpg"], items: [
        {name:"카멜 더블 롱코트", price:28710, ok:true, hide:false, url:"https://link.coupang.com/a/jaLiYu9nDU", img:"ootd16m_n_4_1.jpg"},
        {name:"블랙 터틀넥", price:24300, ok:true, hide:false, url:"https://link.coupang.com/a/jaLiYATGLs", img:"ootd16m_n_4_2.jpg"},
        {name:"연청 스트레이트 데님", price:10900, ok:true, hide:false, url:"https://link.coupang.com/a/jaLiYFOMwK", img:"ootd16m_n_4_3.jpg"},
        {name:"화이트 스니커즈", price:14990, ok:true, hide:false, url:"https://link.coupang.com/a/jaLiYLTIjI", img:"ootd16m_n_4_4.jpg"}
      ]},
      { name: "블랙 카디건 플리츠 미니 룩", imgs: ["ootd16m_l5_1.jpg"], items: [
        {name:"블랙 니트 가디건", price:13980, ok:true, hide:false, url:"https://link.coupang.com/a/jaLiYQ8On6", img:"ootd16m_n_5_1.jpg"},
        {name:"블랙 레이스 캐미솔", price:11100, ok:true, hide:false, url:"https://link.coupang.com/a/jaLiYWKNMq", img:"ootd16m_n_5_2.jpg"},
        {name:"그레이 플리츠 미니스커트", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/jaLiY2wGVU", img:"ootd16m_n_5_3.jpg"},
        {name:"블랙 오버니삭스(스타킹 대용)", price:6900, ok:true, hide:false, url:"https://link.coupang.com/a/jaLi1dl9Iy", img:"ootd16m_n_5_4.jpg"},
        {name:"블랙 롱부츠", price:54900, ok:true, hide:false, url:"https://link.coupang.com/a/jaLi1i9uns", img:"ootd16m_n_5_5.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD17",
    label: "OOTD 17",
    pov: "송년회는 청순, 회식은 악마, 소개팅은 풀세팅일 때",
    looks: [
      { name: "청순 오프숄더 원피스 룩", imgs: ["ootd17m_l1_1.jpg"], items: [
        {name:"아이보리 오프숄더 니트 미니 원피스", price:21390, ok:true, hide:false, url:"https://link.coupang.com/a/jcsyQyG1qm", img:"ootd17m_n_1_1.jpg"},
        {name:"살구핑크 니트 가디건", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jcsyQGaq5Y", img:"ootd17m_n_1_2.jpg"},
        {name:"화이트 메리제인 플랫슈즈", price:28900, ok:true, hide:false, url:"https://link.coupang.com/a/jcsyQNsabI", img:"ootd17m_n_1_3.jpg"}
      ]},
      { name: "블랙 블레이저 회식 룩", imgs: ["ootd17m_l2_1.jpg"], items: [
        {name:"블랙 오버핏 싱글 블레이저", price:24200, ok:true, hide:false, url:"https://link.coupang.com/a/jcsyQTwEg0", img:"ootd17m_n_2_1.jpg"},
        {name:"블랙 A라인 모직 미니스커트", price:19600, ok:true, hide:false, url:"https://link.coupang.com/a/jcsyQ0mhbg", img:"ootd17m_n_2_2.jpg"},
        {name:"블랙 기모 보온 타이즈", price:7370, ok:true, hide:false, url:"https://link.coupang.com/a/jcKlYfkovY", img:"ootd17m_n_2_3.jpg"},
        {name:"블랙 삭스 앵클부츠", price:39800, ok:true, hide:false, url:"https://link.coupang.com/a/jcsyQ7BGqi", img:"ootd17m_n_2_4.jpg"}
      ]},
      { name: "맨투맨 데님 집들이 룩", imgs: ["ootd17m_l3_1.jpg"], items: [
        {name:"모카 오버핏 맨투맨", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jcwvYJPAOa", img:"ootd17m_n_3_1.jpg"},
        {name:"연청 데님 미니스커트", price:19600, ok:true, hide:false, url:"https://link.coupang.com/a/jcsyRhEyku", img:"ootd17m_n_3_2.jpg"},
        {name:"화이트 스니커즈", price:14990, ok:true, hide:false, url:"https://link.coupang.com/a/jcsyRoLMmO", img:"ootd17m_n_3_3.jpg"}
      ]},
      { name: "레이스 프릴 블라우스 베스트 소개팅 룩", imgs: ["ootd17m_l4_1.jpg"], items: [
        {name:"화이트 레이스 프릴넥 블라우스", price:14990, ok:true, hide:false, url:"https://link.coupang.com/a/jcEe7Gv5eS", img:"ootd17m_n_4_1.jpg"},
        {name:"크림 브이넥 니트 조끼", price:11520, ok:true, hide:false, url:"https://link.coupang.com/a/jcsyTDzCYm", img:"ootd17m_n_4_2.jpg"},
        {name:"진베이지 코듀로이 플리츠 미니스커트", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/jcsyTJdhIW", img:"ootd17m_n_4_3.jpg"},
        {name:"브라운 투스트랩 통굽 메리제인", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jcIRk144u4", img:"ootd17m_n_4_4.jpg"}
      ]},
      { name: "베이지 코트 데이트 룩", imgs: ["ootd17m_l5_1.jpg"], items: [
        {name:"베이지 클래식 싱글 피코트", price:60300, ok:true, hide:false, url:"https://link.coupang.com/a/jcx6ZaP3pQ", img:"ootd17m_n_5_1.jpg"},
        {name:"블랙 골지 터틀넥", price:7490, ok:true, hide:false, url:"https://link.coupang.com/a/jcsyTTCBfo", img:"ootd17m_n_5_2.jpg"},
        {name:"그레이 체크 모직 A라인 미니스커트", price:17390, ok:true, hide:false, url:"https://link.coupang.com/a/jcHiXVXczI", img:"ootd17m_n_5_3.jpg"},
        {name:"브라운 슬림핏 롱부츠", price:37900, ok:true, hide:false, url:"https://link.coupang.com/a/jcsyT3Fs9A", img:"ootd17m_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD18",
    label: "OOTD 18",
    pov: "친구는 후드 입고 나왔는데 나만 풀세팅일 때",
    looks: [
      { name: "와인 오프숄더 블랙 가죽 미니 룩", imgs: ["ootd18m_l1_1.jpg"], items: [
        {name:"와인 레드 오프숄더 골지 티셔츠", price:24100, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt1LDrOe", img:"ootd18m_n_1_1.jpg"},
        {name:"블랙 가죽 미니 스커트", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt1QIKvQ", img:"ootd18m_n_1_2.jpg"},
        {name:"골지 니삭스 3켤레", price:14900, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt1Xb4km", img:"ootd18m_n_1_3.jpg"},
        {name:"블랙 더블 버클 라이더 롱부츠", price:33960, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt12DTYy", img:"ootd18m_n_1_4.jpg"}
      ]},
      { name: "아이보리 퍼 집업 블랙 플레어 원피스 룩", imgs: ["ootd18m_l2_1.jpg"], items: [
        {name:"아이보리 퍼 집업 자켓", price:31800, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt18lmdo", img:"ootd18m_n_2_1.jpg"},
        {name:"블랙 브이넥 골지 플레어 미니 원피스", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt2dLId2", img:"ootd18m_n_2_2.jpg"},
        {name:"웜 베이지 머플러", price:14900, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt2hDbG0", img:"ootd18m_n_2_3.jpg"},
        {name:"블랙 스퀘어 앵클 삭스부츠", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt2mNqc8", img:"ootd18m_n_2_4.jpg"}
      ]},
      { name: "그린 가디건 그레이 플리츠 룩", imgs: ["ootd18m_l3_1.jpg"], items: [
        {name:"그린 퍼프숄더 니트 가디건", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt2rmtVI", img:"ootd18m_n_3_1.jpg"},
        {name:"그레이 모직 플리츠 스커트", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt2w4q4q", img:"ootd18m_n_3_2.jpg"},
        {name:"블랙 쿠션 통굽 페니로퍼", price:31400, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt4rTsdw", img:"ootd18m_n_3_3.jpg"},
        {name:"화이트 니삭스", price:4410, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt4vDG5k", img:"ootd18m_n_3_4.jpg"}
      ]},
      { name: "초코브라운 폴라 레드 체크 미니 룩", imgs: ["ootd18m_l4_1.jpg"], items: [
        {name:"초코브라운 반목폴라 골지 니트", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt4zU9FQ", img:"ootd18m_n_4_1.jpg"},
        {name:"레드 체크 주름 미니 스커트", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt4G26sS", img:"ootd18m_n_4_2.jpg"},
        {name:"블랙·그레이 스트라이프 니트 레그워머", price:5680, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt4LLnj2", img:"ootd18m_n_4_3.jpg"},
        {name:"블랙 메리제인 플랫슈즈", price:26600, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt4RdcYe", img:"ootd18m_n_4_4.jpg"}
      ]},
      { name: "브라운 테디 자켓 블랙 오프숄더 룩", imgs: ["ootd18m_l5_1.jpg"], items: [
        {name:"브라운 테디 퍼 카라 숏 자켓", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt4VuFyK", img:"ootd18m_n_5_1.jpg"},
        {name:"블랙 오프숄더 니트 미니 원피스", price:21450, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt40U1zo", img:"ootd18m_n_5_2.jpg"},
        {name:"블랙 스티치 베레모", price:11400, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt45lHiu", img:"ootd18m_n_5_3.jpg"},
        {name:"브라운 스퀘어 롱부츠", price:40920, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt5aekGy", img:"ootd18m_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD19",
    label: "OOTD 19",
    pov: "약속 없는 주말인데 코디만 소개팅급일 때",
    looks: [
      { name: "차콜 리본 가디건 아이보리 플리츠 룩", imgs: ["ootd19m_l1_1.jpg"], items: [
        {name:"메이킹유 리본 배색 니트 스웨터 WC2789벨즈가디건", price:26900, ok:true, hide:false, url:"https://link.coupang.com/a/jepEDB7JD2", img:"ootd19m_n_1_1.jpg"},
        {name:"[Bahn] 제나 니트 플리츠 테니스 스커트", price:17800, ok:true, hide:false, url:"https://link.coupang.com/a/jepEDHKf4m", img:"ootd19m_n_1_2.jpg"},
        {name:"화이트 니삭스", price:4410, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt4vDG5k", img:"ootd19m_n_1_3.jpg"},
        {name:"블랙 메리제인 플랫슈즈", price:26600, ok:true, hide:false, url:"https://link.coupang.com/a/jdzt4RdcYe", img:"ootd19m_n_1_4.jpg"}
      ]},
      { name: "화이트 블라우스 브라운 조끼 룩", imgs: ["ootd19m_l2_1.jpg"], items: [
        {name:"아베온 링클프리 실크 슬림핏 긴팔 블라우스", price:24800, ok:true, hide:false, url:"https://link.coupang.com/a/jepEDMSv24", img:"ootd19m_n_2_1.jpg"},
        {name:"수수스 양털 후리스 브이넥 조끼", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/jepEDS9FrU", img:"ootd19m_n_2_2.jpg"},
        {name:"투디 세미 A라인 울 모직 미니스커트", price:26380, ok:true, hide:false, url:"https://link.coupang.com/a/jepEDXAla0", img:"ootd19m_n_2_3.jpg"},
        {name:"라블 쿠션 클래식 로퍼", price:35900, ok:true, hide:false, url:"https://link.coupang.com/a/jepED2sYy4", img:"ootd19m_n_2_4.jpg"}
      ]},
      { name: "아이보리 오프숄더 원피스 퍼 목도리 룩", imgs: ["ootd19m_l3_1.jpg"], items: [
        {name:"구디프 셔링 오프숄더 슬림핏 미니 니트 원피스", price:22560, ok:true, hide:false, url:"https://link.coupang.com/a/jepED7BexM", img:"ootd19m_n_3_1.jpg"},
        {name:"고급스러운 우아한 볼륨 퍼 목도리", price:14590, ok:true, hide:false, url:"https://link.coupang.com/a/jepEEdjbGu", img:"ootd19m_n_3_2.jpg"},
        {name:"착한구두 샤르망 니하이 삭스 롱부츠", price:39670, ok:true, hide:false, url:"https://link.coupang.com/a/jepEEhaE9s", img:"ootd19m_n_3_3.jpg"}
      ]},
      { name: "화이트 셔츠 데님 남방 플리츠 룩", imgs: ["ootd19m_l4_1.jpg"], items: [
        {name:"캐럿 여성 옥스퍼드 컴포트핏 셔츠", price:13900, ok:true, hide:false, url:"https://link.coupang.com/a/jepEEmkTFA", img:"ootd19m_n_4_1.jpg"},
        {name:"NUNUHANA 루즈핏 데님 긴소매 남방", price:17580, ok:true, hide:false, url:"https://link.coupang.com/a/jepEGszkce", img:"ootd19m_n_4_2.jpg"},
        {name:"유니크스퀘어 하이웨이스트 플리츠 스커트", price:6200, ok:true, hide:false, url:"https://link.coupang.com/a/jepEGzKegm", img:"ootd19m_n_4_3.jpg"}
      ]},
      { name: "아이보리 트위드 자켓 블랙 미니 룩", imgs: ["ootd19m_l5_1.jpg"], items: [
        {name:"vosim 트위드 프린지 골드버튼 크롭 자켓 투피스 세트", price:33200, ok:true, hide:false, url:"https://link.coupang.com/a/jepEGFCSbc", img:"ootd19m_n_5_1.jpg"},
        {name:"페이릿 앞트임 A라인 모직 미니 스커트", price:18800, ok:true, hide:false, url:"https://link.coupang.com/a/jepEGMezZc", img:"ootd19m_n_5_2.jpg"},
        {name:"렌느 스퀘어 통굽 롱부츠(6cm)", price:31900, ok:true, hide:false, url:"https://link.coupang.com/a/jepEGSvJn2", img:"ootd19m_n_5_3.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD20",
    label: "OOTD 20",
    pov: "편의점 가는 길인데 코디는 촬영장일 때",
    looks: [
      { name: "베이지 케이블 니트 연청 데님 미니 룩", imgs: ["ootd20m_l1_1.jpg"], items: [
        {name:"Yellow Peach 여성 꽈배기 니트 케이블 라운드넥 가을 겨울 긴팔 스웨터", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jfeU5jIXMO", img:"ootd20m_n_1_1.jpg"},
        {name:"베럴이너 고탄력 스판 여성용 끈나시 4P", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jfeU5uKNdQ", img:"ootd20m_n_1_2.jpg"},
        {name:"제너럴아이디어 여성용 로우라이즈 컷팅 데님 미니스커트 WBE3L13504", price:33920, ok:true, hide:false, url:"https://link.coupang.com/a/jfeU5EJhpA", img:"ootd20m_n_1_3.jpg"},
        {name:"시너싹스 여성용 클래식 무지 니삭스 2켤레", price:4410, ok:true, hide:false, url:"https://link.coupang.com/a/jfeVdaVxls", img:"ootd20m_n_1_4.jpg"},
        {name:"빅고웰 플랫슈즈 메리제인플랫슈즈 여성플랫슈즈 여성단화", price:26900, ok:true, hide:false, url:"https://link.coupang.com/a/jfeU5ZrZUi", img:"ootd20m_n_1_5.jpg"}
      ]},
      { name: "레드 체크 셔츠 크림 플리츠 룩", imgs: ["ootd20m_l2_1.jpg"], items: [
        {name:"앤드스타일 여성용 겉기모 빅체크 겨울 데일리 플란넬 셔츠 남방 264963", price:19890, ok:true, hide:false, url:"https://link.coupang.com/a/jfeU7SoJuS", img:"ootd20m_n_2_1.jpg"},
        {name:"데이그린 여성 골지 나시 스판 민소매 나시티 3장 세트 DGT011", price:9890, ok:true, hide:false, url:"https://link.coupang.com/a/jfeU72iapE", img:"ootd20m_n_2_2.jpg"},
        {name:"피어니스트 플리츠 심플 주름 밴딩 미니 스커트", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jfeU8f0Ttc", img:"ootd20m_n_2_3.jpg"},
        {name:"착한구두 피가로 첼시 부츠 BSLTR4c186", price:36900, ok:true, hide:false, url:"https://link.coupang.com/a/jfeU8lATf2", img:"ootd20m_n_2_4.jpg"}
      ]},
      { name: "커피 브라운 숏 자켓 블랙 미니 룩", imgs: ["ootd20m_l3_1.jpg"], items: [
        {name:"NUNUHANA 여성 캐주얼 카라 남방 숏 자켓", price:14680, ok:true, hide:false, url:"https://link.coupang.com/a/jfeU8BApl6", img:"ootd20m_n_3_1.jpg"},
        {name:"다예코 여성 슬림핏 골지 긴팔 목폴라 니트 티 1+1", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jfeVaAgzIW", img:"ootd20m_n_3_2.jpg"},
        {name:"가비진 여성용 도톰 A라인 모직 미니스커트 안감 속치마 데일리 겨울 치마", price:19600, ok:true, hide:false, url:"https://link.coupang.com/a/jfeVaEpEjY", img:"ootd20m_n_3_3.jpg"},
        {name:"렌느 스퀘어 통굽 롱부츠(6cm)", price:31900, ok:true, hide:false, url:"https://link.coupang.com/a/jfeVaNshQy", img:"ootd20m_n_3_4.jpg"}
      ]},
      { name: "차콜 리본 가디건 그레이 플리츠 룩", imgs: ["ootd20m_l4_1.jpg"], items: [
        {name:"메이킹유 리본 배색 니트 스웨터 WC2789벨즈가디건", price:26900, ok:true, hide:false, url:"https://link.coupang.com/a/jfeVaXuedg", img:"ootd20m_n_4_1.jpg"},
        {name:"베럴이너 고탄력 스판 여성용 끈나시 4P", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jfeU5uKNdQ", img:"ootd20m_n_4_2.jpg"},
        {name:"아이캔심플 여성용 포근발랄 A라인 모직 플리츠 스커트", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/jfeVcVcGPY", img:"ootd20m_n_4_3.jpg"},
        {name:"3켤레 세트 세로 스트라이프 두툼한 니트 레그워머(상품명은 화이트, 이 옵션은 블랙+그레이)", price:6280, ok:true, hide:false, url:"https://link.coupang.com/a/jfeVc4OwCG", img:"ootd20m_n_4_4.jpg"},
        {name:"렌느 로퍼(12-05 확인분)", price:35900, ok:true, hide:false, url:"https://link.coupang.com/a/jepED2sYy4", img:"ootd20m_n_4_5.jpg"}
      ]},
      { name: "버건디 숏패딩 블랙 가죽 미니 룩", imgs: ["ootd20m_l5_1.jpg"], items: [
        {name:"엘쏘 여성용 매트한 무광 크롭 숏 패딩 점퍼", price:22520, ok:true, hide:false, url:"https://link.coupang.com/a/jfeVdoIYmG", img:"ootd20m_n_5_1.jpg"},
        {name:"더반디 여성 베이직 긴팔 라운드 니트", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jfeVdyT0pw", img:"ootd20m_n_5_2.jpg"},
        {name:"비비에모 마넬스 셔링 사선 가죽 미니 스커트 13340", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jfeVfshL7A", img:"ootd20m_n_5_3.jpg"},
        {name:"여성 롱부츠 더블 버클 스트랩 라이더 부츠 스퀘어토 청키힐", price:33960, ok:true, hide:false, url:"https://link.coupang.com/a/jfeVfCrSCW", img:"ootd20m_n_5_4.jpg"},
        {name:"코코린느 클래식 스티치 베레모 모자", price:11400, ok:true, hide:false, url:"https://link.coupang.com/a/jfeVfNh5Km", img:"ootd20m_n_5_5.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD21",
    label: "OOTD 21",
    pov: "한강 바람 때문에 패딩 입으라는데 코디가 더 중요할 때",
    looks: [
      { name: "아이보리 케이블 카디건 연청 와이드 데님 룩", imgs: ["ootd21m_l1_1.jpg"], items: [
        {name:"조안스 여성 라운드넥 케이블 니트 가디건 뿔단추 디자인 가을겨울 데일리 따뜻한 아우터", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jfNlUyJyOi", img:"ootd21m_n_1_1.jpg"},
        {name:"베럴이너 고탄력 스판 여성용 끈나시 4P", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jfNlUG55IO", img:"ootd21m_n_1_2.jpg"},
        {name:"엘블로썸 여성 [숏,기본,롱] 스판 와이드 허리편한 히든밴드 청바지 3단기장", price:22800, ok:true, hide:false, url:"https://link.coupang.com/a/jfNlURSQFg", img:"ootd21m_n_1_3.jpg"},
        {name:"슈리오 여성용 통굽 키높이 가죽 스니커즈 5cm", price:50900, ok:true, hide:false, url:"https://link.coupang.com/a/jfNlU2LAqa", img:"ootd21m_n_1_4.jpg"}
      ]},
      { name: "와인 레드 니트 네이비 플리츠 룩", imgs: ["ootd21m_l2_1.jpg"], items: [
        {name:"더반디 여성 베이직 긴팔 라운드 니트", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jfNlVbQKAe", img:"ootd21m_n_2_1.jpg"},
        {name:"티엔시아 여성 베이직 카라 긴팔 블라우스 셔츠", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jfNlW8IpOK", img:"ootd21m_n_2_2.jpg"},
        {name:"큐니걸스 여성용 메리미2 플리츠 미니 스커트", price:13380, ok:true, hide:false, url:"https://link.coupang.com/a/jfNlXjKffM", img:"ootd21m_n_2_3.jpg"},
        {name:"시너싹스 여성용 클래식 무지 니삭스 2켤레", price:4410, ok:true, hide:false, url:"https://link.coupang.com/a/jfNlXtGcN2", img:"ootd21m_n_2_4.jpg"},
        {name:"라블 여성용 착화감 좋은 쿠션 클래식 로퍼", price:35900, ok:true, hide:false, url:"https://link.coupang.com/a/jfNlXE78O4", img:"ootd21m_n_2_5.jpg"}
      ]},
      { name: "올리브 카키 워크 자켓 블랙 슬랙스 룩", imgs: ["ootd21m_l3_1.jpg"], items: [
        {name:"비바프 퍼티그 올리브 자켓", price:52000, ok:true, hide:false, url:"https://link.coupang.com/a/jfNlXQfW4y", img:"ootd21m_n_3_1.jpg"},
        {name:"허블리 여성 베이직 면 스판 무지 라운드넥 긴팔 티셔츠 LT", price:10000, ok:true, hide:false, url:"https://link.coupang.com/a/jfNlZ8pw3U", img:"ootd21m_n_3_2.jpg"},
        {name:"여성 겨울 기모 스판 모엔 핀턱 와이드 슬랙스 빅사이즈여성의류 데일리 오피스룩 팬츠 하객룩 유니폼 모직 여성 겨울바지", price:39800, ok:true, hide:false, url:"https://link.coupang.com/a/jfNl0jOWrs", img:"ootd21m_n_3_3.jpg"},
        {name:"착한구두 피가로 첼시 부츠 BSLTR4c186", price:36900, ok:true, hide:false, url:"https://link.coupang.com/a/jfNl0vi3MG", img:"ootd21m_n_3_4.jpg"}
      ]},
      { name: "핑크 앙고라 카디건 그레이 스웨트 팬츠 룩", imgs: ["ootd21m_l4_1.jpg"], items: [
        {name:"우니크 여성 보송보송 앙고라 라운드넥 니트 가디건", price:18800, ok:true, hide:false, url:"https://link.coupang.com/a/jfNl03sUcS", img:"ootd21m_n_4_1.jpg"},
        {name:"허블리 1+1 여성 기모 라운드 긴팔 티셔츠", price:14580, ok:true, hide:false, url:"https://link.coupang.com/a/jfNl0928nk", img:"ootd21m_n_4_2.jpg"},
        {name:"잇진 여성 3단기장 숏/기본/롱 빅사이즈 겨울 융털기모 사이드 폴딩 벌룬 와이드 트레이닝 팬츠 츄리닝 바지", price:15920, ok:true, hide:false, url:"https://link.coupang.com/a/jfNl3b1zW0", img:"ootd21m_n_4_3.jpg"},
        {name:"디아망 노엘 여성 가벼운 숏 양털부츠 겨울 방한 어그부츠", price:12900, ok:true, hide:false, url:"https://link.coupang.com/a/jfNl3nE8hE", img:"ootd21m_n_4_4.jpg"}
      ]},
      { name: "카멜 더블 코트 블랙 울 미니 룩", imgs: ["ootd21m_l5_1.jpg"], items: [
        {name:"더시럽 여성용 프 트렌치 정장 모직 데일리 보온 코트 B", price:17550, ok:true, hide:false, url:"https://link.coupang.com/a/jfNl3GCNO0", img:"ootd21m_n_5_1.jpg"},
        {name:"다예코 여성 슬림핏 골지 긴팔 목폴라 니트 티 1+1", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jfNl3LM2k8", img:"ootd21m_n_5_2.jpg"},
        {name:"가비진 여성용 도톰 A라인 모직 미니스커트 안감 속치마 데일리 겨울 치마", price:19600, ok:true, hide:false, url:"https://link.coupang.com/a/jfNl3XcrIG", img:"ootd21m_n_5_3.jpg"},
        {name:"렌느 스퀘어 통굽 롱부츠(6cm)", price:31900, ok:true, hide:false, url:"https://link.coupang.com/a/jfNl5WhrOK", img:"ootd21m_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD22",
    label: "OOTD 22",
    pov: "공강 시간에 은행나무길 걷는데 코디는 레드카펫일 때",
    looks: [
      { name: "아이보리 니트 베스트 화이트 셔츠 룩", imgs: ["ootd22m_l1_1.jpg"], items: [
        {name:"소니오 여성용 클래식 꽈배기 니트 조끼", price:17800, ok:true, hide:false, url:"https://link.coupang.com/a/jgVm4Hw6vI", img:"ootd22m_n_1_1.jpg"},
        {name:"티엔시아 여성 베이직 카라 긴팔 블라우스 셔츠", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jgVm4Q11Wu", img:"ootd22m_n_1_2.jpg"},
        {name:"여성 메이라드 브라운 카멜 울 플리츠 스커트 가을 겨울 하이웨이스트 힙라인 미니스커트", price:32120, ok:true, hide:false, url:"https://link.coupang.com/a/jgVm41zIom", img:"ootd22m_n_1_3.jpg"},
        {name:"더트렌드데일리 국산 노디자인 니삭스 무릅양말  5개 세트", price:2290, ok:true, hide:false, url:"https://link.coupang.com/a/jgVm5gkQ9I", img:"ootd22m_n_1_4.jpg"},
        {name:"JLVJ 여성 메리제인슈즈 통굽 펌프스 여성 단화 발편한 여성구두", price:38980, ok:true, hide:false, url:"https://link.coupang.com/a/jgVm5kPUBg", img:"ootd22m_n_1_5.jpg"}
      ]},
      { name: "아이보리 양털 라이더 인디고 데님 룩", imgs: ["ootd22m_l2_1.jpg"], items: [
        {name:"Timepure 여성 오버핏 캐주얼 양털 라이더 자켓 겨울 가죽 플리스 일체형 재킷 패션 양털 후드집업", price:28880, ok:true, hide:false, url:"https://link.coupang.com/a/jgVm7EyVem", img:"ootd22m_n_2_1.jpg"},
        {name:"허블리 여성 베이직 면 스판 무지 라운드넥 긴팔 티셔츠 LT", price:10000, ok:true, hide:false, url:"https://link.coupang.com/a/jgVm7QfVJY", img:"ootd22m_n_2_2.jpg"},
        {name:"버커루 여성용 슬림 스트레이트 M L톤 청바지", price:22630, ok:true, hide:false, url:"https://link.coupang.com/a/jgVm7ZQPZc", img:"ootd22m_n_2_3.jpg"},
        {name:"(국내매장판)정품 컨버스 척테일러 올스타 클래식 화이트 하이+고무끈", price:75000, ok:true, hide:false, url:"https://link.coupang.com/a/jgVm8aG26C", img:"ootd22m_n_2_4.jpg"}
      ]},
      { name: "레드 타탄 체크 미니 크림 가디건 룩", imgs: ["ootd22m_l3_1.jpg"], items: [
        {name:"[Bahn,3컬러] 레트로 타탄 체크 미니 스커트", price:15800, ok:true, hide:false, url:"https://link.coupang.com/a/jgVm8khXlQ", img:"ootd22m_n_3_1.jpg"},
        {name:"다예코 여성 슬림핏 골지 긴팔 목폴라 니트 티 1+1", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jgVnaxrFlY", img:"ootd22m_n_3_2.jpg"},
        {name:"여성 골드버튼 라운드넥 니트 가디건 긴팔", price:18200, ok:true, hide:false, url:"https://link.coupang.com/a/jgVnaIszfw", img:"ootd22m_n_3_3.jpg"},
        {name:"AJZ 여성 가을 겨울 3단 버클 미들부츠 빈티지 라운드토 낮은굽 바이커 부츠", price:30220, ok:true, hide:false, url:"https://link.coupang.com/a/jgVnaT2Fpc", img:"ootd22m_n_3_4.jpg"},
        {name:"시너싹스 여성용 클래식 무지 니삭스 2켤레", price:4410, ok:true, hide:false, url:"https://link.coupang.com/a/jgVm5cbMyG", img:"ootd22m_n_3_5.jpg"}
      ]},
      { name: "커피 브라운 골덴 자켓 카키 카고 룩", imgs: ["ootd22m_l4_1.jpg"], items: [
        {name:"와스프세라트 여성용 골덴 카라 자켓 기모 안감 버튼 여밈 긴팔 디자인 배색 털안감 루즈핏 가을 겨울 데일리 캐주얼 아우터 RU0773", price:19000, ok:true, hide:false, url:"https://link.coupang.com/a/jgVna3EvbU", img:"ootd22m_n_4_1.jpg"},
        {name:"허블리 1+1 여성 기모 라운드 긴팔 티셔츠", price:14580, ok:true, hide:false, url:"https://link.coupang.com/a/jgVnbdCZnE", img:"ootd22m_n_4_2.jpg"},
        {name:"라라온 여성용 숏/기본/롱 기모안감 카고 와이드 팬츠 26TSP4570", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jgVndiBMMS", img:"ootd22m_n_4_3.jpg"},
        {name:"ANYOU 여성 데일리 스니커즈 운동화 가벼운 런닝화 캐주얼 패션 통굽 발편한", price:23600, ok:true, hide:false, url:"https://link.coupang.com/a/jgVndsLTie", img:"ootd22m_n_4_4.jpg"}
      ]},
      { name: "카키 후드 트렌치 블랙 울 미니 룩", imgs: ["ootd22m_l5_1.jpg"], items: [
        {name:"봄 가을 여성 베이직 후드 집업 트렌치 얇은 롱 아우터 캐주얼 엘레강스 간절기용 아우터 포켓 빅사이즈", price:35900, ok:true, hide:false, url:"https://link.coupang.com/a/jgVndB5cpo", img:"ootd22m_n_5_1.jpg"},
        {name:"티데일리 여성용 보카시 울 소프트 오버핏 라운드넥 니트", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jgVndMVpwO", img:"ootd22m_n_5_2.jpg"},
        {name:"가비진 여성용 도톰 A라인 모직 미니스커트 안감 속치마 데일리 겨울 치마", price:19600, ok:true, hide:false, url:"https://link.coupang.com/a/jgVndWNUT6", img:"ootd22m_n_5_3.jpg"},
        {name:"메이프린 포근한 니트 목도리 머플러", price:6900, ok:true, hide:false, url:"https://link.coupang.com/a/jgVnga51qu", img:"ootd22m_n_5_4.jpg"},
        {name:"렌느 스퀘어 통굽 롱부츠(6cm)", price:31900, ok:true, hide:false, url:"https://link.coupang.com/a/jgVngljz6O", img:"ootd22m_n_5_5.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD23",
    label: "OOTD 23",
    pov: "월급날 쇼핑하러 나왔는데 이미 풀세팅일 때",
    looks: [
      { name: "아이보리 니트 블루 셔츠 연청 데님 미니 룩", imgs: ["ootd23m_l1_1.jpg"], items: [
        {name:"Y.EDEN 멜로우 포근 라운드 니트", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/jiCUN2Zwbc", img:"ootd23m_n_1_1.jpg"},
        {name:"[1+1] 여성 슬림핏 스판 셔츠 구김없는 블라우스 화이트 블랙 하늘색 핑크 와이셔츠", price:24800, ok:true, hide:false, url:"https://link.coupang.com/a/jiCUQPzDgq", img:"ootd23m_n_1_2.jpg"},
        {name:"[추천]브러쉬 워싱 컷 A라인 데님 미니 스커트", price:15700, ok:true, hide:false, url:"https://link.coupang.com/a/jiCUTRt5m8", img:"ootd23m_n_1_3.jpg"},
        {name:"온더프 니트 골지 발토시 레그워머", price:6900, ok:true, hide:false, url:"https://link.coupang.com/a/jiCUWWNI2C", img:"ootd23m_n_1_4.jpg"},
        {name:"라블 여성용 착화감 좋은 쿠션 클래식 로퍼", price:35900, ok:true, hide:false, url:"https://link.coupang.com/a/jiyR4fh1MG", img:"ootd23m_n_1_5.jpg"}
      ]},
      { name: "그레이 울 숄카라 코트 아이보리 터틀 룩", imgs: ["ootd23m_l2_1.jpg"], items: [
        {name:"루어스룸 핸드메이드 마노아 울 후드 숄카라 루즈핏 벨티드 하프 코트 울소재 오버핏코트 겨울코트 겨울 아우터 하객룩 출근룩 데일리코트", price:69900, ok:true, hide:false, url:"https://link.coupang.com/a/jiCUZ5Nh7I", img:"ootd23m_n_2_1.jpg"},
        {name:"다예코 여성 슬림핏 골지 긴팔 목폴라 니트 티 1+1", price:19600, ok:true, hide:false, url:"https://link.coupang.com/a/jiCU2P9wfk", img:"ootd23m_n_2_2.jpg"},
        {name:"여성 겨울 기모 스판 모엔 핀턱 와이드 슬랙스 빅사이즈여성의류 데일리 오피스룩 팬츠 하객룩 유니폼 모직 여성 겨울바지", price:39800, ok:true, hide:false, url:"https://link.coupang.com/a/jiyR6xw6KG", img:"ootd23m_n_2_3.jpg"},
        {name:"착한구두 피가로 첼시 부츠 BSLTR4c186", price:36900, ok:true, hide:false, url:"https://link.coupang.com/a/jiyR6Hqad2", img:"ootd23m_n_2_4.jpg"}
      ]},
      { name: "레드 니트 후드 집업 블랙 테니스 스커트 룩", imgs: ["ootd23m_l3_1.jpg"], items: [
        {name:"와스프세라트 여성 가을겨울 니트 후드 집업 가디건 숏기장 긴팔 지퍼 여밈 루즈핏 데일리 캐주얼 DE0472", price:21400, ok:true, hide:false, url:"https://link.coupang.com/a/jiCU5oUGxE", img:"ootd23m_n_3_1.jpg"},
        {name:"허블리 여성 베이직 면 스판 무지 라운드넥 긴팔 티셔츠 LT", price:10000, ok:true, hide:false, url:"https://link.coupang.com/a/jiyR65x4hw", img:"ootd23m_n_3_2.jpg"},
        {name:"하이틴 플리츠 테니스 미니 스커트 주름 치마", price:18840, ok:true, hide:false, url:"https://link.coupang.com/a/jiyR9dofiC", img:"ootd23m_n_3_3.jpg"},
        {name:"시너싹스 여성용 클래식 무지 니삭스 2켤레", price:4410, ok:true, hide:false, url:"https://link.coupang.com/a/jiCU7ZaBEa", img:"ootd23m_n_3_4.jpg"},
        {name:"슈리오 여성용 통굽 키높이 가죽 스니커즈 5cm", price:50900, ok:true, hide:false, url:"https://link.coupang.com/a/jiyR9riAFM", img:"ootd23m_n_3_5.jpg"}
      ]},
      { name: "네이비 블레이저 베이지 치노 룩", imgs: ["ootd23m_l4_1.jpg"], items: [
        {name:"YOUKEYI 여성 오버사이즈 봄 가을 캐주얼 더블 버튼 블레이저 정장재킷", price:20580, ok:true, hide:false, url:"https://link.coupang.com/a/jiyR9IcdOv", img:"ootd23m_n_4_1.jpg"},
        {name:"티엔시아 여성 베이직 카라 긴팔 블라우스 셔츠", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jiyR9N0u4W", img:"ootd23m_n_4_2.jpg"},
        {name:"포플러앤씨 여성용 비토미나 와이드 밴딩 팬츠 P26FP070955", price:24100, ok:true, hide:false, url:"https://link.coupang.com/a/jiySbRsotU", img:"ootd23m_n_4_3.jpg"},
        {name:"디아쿠아 티파 부드럽고 발편한 4.5cm 청키 키높이 로퍼", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jiySb1xEu4", img:"ootd23m_n_4_4.jpg"},
        {name:"울 니트 여성 베레모 빵모자 화가모자", price:10090, ok:true, hide:false, url:"https://link.coupang.com/a/jiyScdNjaK", img:"ootd23m_n_4_5.jpg"}
      ]},
      { name: "블랙 숏 패딩 핑크 니트 룩", imgs: ["ootd23m_l5_1.jpg"], items: [
        {name:"숏패딩 여성 여학생 루즈핏", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jiyScoisY8", img:"ootd23m_n_5_1.jpg"},
        {name:"소프트터치 여성 라운드넥 긴팔 니트 데일리 비스코스 니트", price:16830, ok:true, hide:false, url:"https://link.coupang.com/a/jiySczTYv6", img:"ootd23m_n_5_2.jpg"},
        {name:"여성 회색 울 혼방 반신형 가을 겨울 하이웨이스트 롱 스커트 버클리 스타일 플리츠 중기장", price:32390, ok:true, hide:false, url:"https://link.coupang.com/a/jiySeNQase", img:"ootd23m_n_5_3.jpg"},
        {name:"지존보 여성 레이스업 통굽 숏부츠 가을겨울 데일리 캐주얼 워커화", price:23600, ok:true, hide:false, url:"https://link.coupang.com/a/jiySeX6Dds", img:"ootd23m_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD24",
    label: "OOTD 24",
    pov: "낙엽 보러 산책 나왔는데 내 코디가 더 가을일 때",
    looks: [
      { name: "화이트 케이블 니트 연청 와이드 데님 룩", imgs: ["ootd24m_l1_1.jpg"], items: [
        {name:"ZOMVIA 여성 가을겨울 라운드넥 케이블 루즈핏 니트 베이스", price:17120, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFnwXJoy", img:"ootd24m_n_1_1.jpg"},
        {name:"루엘릭 여성 허리밴딩 스판 슬림 청바지 와이드 데님 팬츠", price:30800, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFnHKuk0", img:"ootd24m_n_1_2.jpg"},
        {name:"슈리오 여성용 통굽 키높이 가죽 스니커즈 5cm", price:50900, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFnS3xsG", img:"ootd24m_n_1_3.jpg"}
      ]},
      { name: "블랙 롱 울 코트 브라운 체크 미니 룩", imgs: ["ootd24m_l2_1.jpg"], items: [
        {name:"타니즈 카넬 더블버튼 로브 울 롱코트", price:39510, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFn4JZSe", img:"ootd24m_n_2_1.jpg"},
        {name:"다예코 여성 슬림핏 골지 긴팔 목폴라 니트 티 1+1", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFofOlWK", img:"ootd24m_n_2_2.jpg"},
        {name:"지존보 여성 A라인 체크무늬 플리츠 미니 스커트 봄가을 데일리 캐주얼 스쿨룩 유니폼 하의", price:23640, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFqmFqUu", img:"ootd24m_n_2_3.jpg"},
        {name:"렌느 스퀘어 통굽 롱부츠(6cm)", price:31900, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFwPZkKO", img:"ootd24m_n_2_4.jpg"}
      ]},
      { name: "레드 니트 가디건 블랙 울 미니 룩", imgs: ["ootd24m_l3_1.jpg"], items: [
        {name:"미사813 여성 부드러운 모달 라운드넥 니트 가디건 베이직 무지 긴팔 스웨터", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFqHXlFk", img:"ootd24m_n_3_1.jpg"},
        {name:"허블리 여성 베이직 면 스판 무지 라운드넥 긴팔 티셔츠 LT", price:10000, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFqTQskm", img:"ootd24m_n_3_2.jpg"},
        {name:"가비진 여성용 도톰 A라인 모직 미니스커트 안감 속치마 데일리 겨울 치마", price:19600, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFq4DdgO", img:"ootd24m_n_3_3.jpg"},
        {name:"시너싹스 여성용 클래식 무지 니삭스 2켤레", price:4410, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFtdSwE0", img:"ootd24m_n_3_4.jpg"},
        {name:"라블 여성용 착화감 좋은 쿠션 클래식 로퍼", price:35900, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFto62tE", img:"ootd24m_n_3_5.jpg"}
      ]},
      { name: "아이보리 양털 후리스 커피 코듀로이 미니 룩", imgs: ["ootd24m_l4_1.jpg"], items: [
        {name:"남녀공용 인조양털 집업 후리스 플리스 루즈핏 뽀글이 빅사이즈 ~2XL까지", price:29800, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFtAdrlQ", img:"ootd24m_n_4_1.jpg"},
        {name:"페이퍼먼츠 모이르 코듀로이 옆 트임 미니스커트 15179", price:22780, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFtLWogK", img:"ootd24m_n_4_2.jpg"},
        {name:"착한구두 피가로 첼시 부츠 BSLTR4c186", price:36900, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFtZqPQG", img:"ootd24m_n_4_3.jpg"}
      ]},
      { name: "블랙 라이더 자켓 베이지 플리츠 미니 룩", imgs: ["ootd24m_l5_1.jpg"], items: [
        {name:"여성 라이더 가죽 자켓 슬림핏 바이커 숏재킷 pok94iXd", price:32650, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFwezbFc", img:"ootd24m_n_5_1.jpg"},
        {name:"허블리 1+1 여성 기모 라운드 긴팔 티셔츠", price:14580, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFwkMjIW", img:"ootd24m_n_5_2.jpg"},
        {name:"여성 모직 플리츠 소재의 가을 겨울 하이웨이스트 슬림핏 스커트 그레이 힙라인 미니스커트", price:31410, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFwwOUzA", img:"ootd24m_n_5_3.jpg"},
        {name:"타니즈 루리 절개가죽 둥근코 미들힐 롱부츠 ( 4.5cm )", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/jjkFwKkdqK", img:"ootd24m_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD25",
    label: "OOTD 25",
    pov: "고궁 나들이 왔는데 오늘만 시대를 앞서간 사람일 때",
    looks: [
      { name: "인디고 데님 크롭 자켓 화이트 플리츠 룩", imgs: ["ootd25m_l1_1.jpg"], items: [
        {name:"자칠 가을 여성용 데님 자켓 한스타일 루즈핏 크롭 데님 자켓", price:29800, ok:true, hide:false, url:"https://link.coupang.com/a/jkdx9S6nvM", img:"ootd25m_n_1_1.jpg"},
        {name:"벨에라 빅사이즈 여성 소프트 하이넥 터틀넥 목폴라 스웨터 긴팔 니트", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jkdx94uYOi", img:"ootd25m_n_1_2.jpg"},
        {name:"루에브 하이웨이스트 플리츠 미니 스커트", price:23000, ok:true, hide:false, url:"https://link.coupang.com/a/jkdyaeoigC", img:"ootd25m_n_1_3.jpg"},
        {name:"슈리오 여성용 통굽 키높이 가죽 스니커즈 5cm", price:50900, ok:true, hide:false, url:"https://link.coupang.com/a/jkdyapk8GW", img:"ootd25m_n_1_4.jpg"}
      ]},
      { name: "카멜 블루종 블랙 첼시 룩", imgs: ["ootd25m_l2_1.jpg"], items: [
        {name:"노버크 블루종 데일리 자켓 간절기 봄가을", price:26900, ok:true, hide:false, url:"https://link.coupang.com/a/jkdyaAzEvA", img:"ootd25m_n_2_1.jpg"},
        {name:"허블리 여성 베이직 면 스판 무지 라운드넥 긴팔 티셔츠 LT", price:10000, ok:true, hide:false, url:"https://link.coupang.com/a/jkdycAiPSu", img:"ootd25m_n_2_2.jpg"},
        {name:"조이메리 여자 블랙 사계절 숏 롱 기장선택 스판 일자 히든밴딩 바지 케이트일자블랙팬츠", price:23800, ok:true, hide:false, url:"https://link.coupang.com/a/jkdycJOXTM", img:"ootd25m_n_2_3.jpg"},
        {name:"착한구두 피가로 첼시 부츠 BSLTR4c186", price:36900, ok:true, hide:false, url:"https://link.coupang.com/a/jkdycVCFYy", img:"ootd25m_n_2_4.jpg"}
      ]},
      { name: "레드 울 숏 코트 블랙 미니 룩", imgs: ["ootd25m_l3_1.jpg"], items: [
        {name:"TKX 여성 더블버튼 울코트 오피스 캐주얼 숏자켓 정장 모던 겨울 신상", price:18340, ok:true, hide:false, url:"https://link.coupang.com/a/jkdyc5eoiO", img:"ootd25m_n_3_1.jpg"},
        {name:"티엔시아 여성 베이직 카라 긴팔 블라우스 셔츠", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jkdydhSPvw", img:"ootd25m_n_3_2.jpg"},
        {name:"가비진 여성용 도톰 A라인 모직 미니스커트 안감 속치마 데일리 겨울 치마", price:19600, ok:true, hide:false, url:"https://link.coupang.com/a/jkdyfl34UK", img:"ootd25m_n_3_3.jpg"},
        {name:"렌느 스퀘어 통굽 롱부츠(6cm)", price:31900, ok:true, hide:false, url:"https://link.coupang.com/a/jkdyfwxjnU", img:"ootd25m_n_3_4.jpg"}
      ]},
      { name: "라일락 모헤어 가디건 체크 미니 룩", imgs: ["ootd25m_l4_1.jpg"], items: [
        {name:"[컴젠] 여성 모헤어 크롭가디건 LILAC", price:47800, ok:true, hide:false, url:"https://link.coupang.com/a/jkdyfHlZFA", img:"ootd25m_n_4_1.jpg"},
        {name:"샤일리 모직 체크 A라인 하이웨이스트 미니 스커트", price:15800, ok:true, hide:false, url:"https://link.coupang.com/a/jkdyfSoqoS", img:"ootd25m_n_4_2.jpg"},
        {name:"시너싹스 여성용 클래식 무지 니삭스 2켤레", price:4410, ok:true, hide:false, url:"https://link.coupang.com/a/jkdyf3uHOC", img:"ootd25m_n_4_3.jpg"},
        {name:"JLVJ 여성 메리제인슈즈 통굽 펌프스 여성 단화 발편한 여성구두", price:38980, ok:true, hide:false, url:"https://link.coupang.com/a/jkdyh5OcHk", img:"ootd25m_n_4_4.jpg"}
      ]},
      { name: "카멜 무스탕 브라운 코듀로이 룩", imgs: ["ootd25m_l5_1.jpg"], items: [
        {name:"SAHINER 여성 숏기장 무스탕 자켓 퍼안감 캐주얼 겨울 아우터 DYRF16", price:34900, ok:true, hide:false, url:"https://link.coupang.com/a/jkdyifIeUm", img:"ootd25m_n_5_1.jpg"},
        {name:"티데일리 여성용 보카시 울 소프트 오버핏 라운드넥 니트", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jkdyipXIVU", img:"ootd25m_n_5_2.jpg"},
        {name:"1+1 여성 코듀로이 포근한 기모 겨울 와이드 밴딩 골덴 방한 바지", price:40300, ok:true, hide:false, url:"https://link.coupang.com/a/jkdyiBhKNg", img:"ootd25m_n_5_3.jpg"},
        {name:"AJZ 여성 가을 겨울 3단 버클 미들부츠 빈티지 라운드토 낮은굽 바이커 부츠", price:30220, ok:true, hide:false, url:"https://link.coupang.com/a/jkdyiNePBc", img:"ootd25m_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD26",
    label: "OOTD 26",
    pov: "언덕 계단 올라가는데 코디만 먼저 정상 찍었을 때",
    looks: [
      { name: "하늘색 카디건 데님 미니 룩", imgs: ["ootd26m_l1_1.jpg"], items: [
        {name:"Beelski 여성  라운드넥 니트 가디건  봄 가을 간절기 스판 스웨터 아우터", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jkLVSgis5k", img:"ootd26m_n_1_1.jpg"},
        {name:"허블리 여성 베이직 면 스판 무지 라운드넥 긴팔 티셔츠 LT", price:10000, ok:true, hide:false, url:"https://link.coupang.com/a/jkLVSmohdA", img:"ootd26m_n_1_2.jpg"},
        {name:"젬블링 여성용 면 데님 커버 미니 팬츠 스커트", price:12190, ok:true, hide:false, url:"https://link.coupang.com/a/jkOXhpiEge", img:"ootd26m_n_1_3.jpg"},
        {name:"슈리오 여성용 통굽 키높이 가죽 스니커즈 5cm", price:50900, ok:true, hide:false, url:"https://link.coupang.com/a/jkLVSMm8MC", img:"ootd26m_n_1_4.jpg"}
      ]},
      { name: "네이비 더플코트 블랙 와이드 룩", imgs: ["ootd26m_l2_1.jpg"], items: [
        {name:"호미존 후드 떡볶이코트 누빔 안감 더플코트 베이직 루즈핏 데일리 방한 도톰한 하프 아우터", price:69990, ok:true, hide:false, url:"https://link.coupang.com/a/jkLVS0rDTV", img:"ootd26m_n_2_1.jpg"},
        {name:"피스위딘 따갑지 않고 부드러운 여성 골지 목폴라 터틀넥", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jkLVVxY05I", img:"ootd26m_n_2_2.jpg"},
        {name:"허블리 여성 숏/롱 기장 핀턱 와이드팬츠 골덴기모 밴딩 슬랙스 겨울바지", price:11800, ok:true, hide:false, url:"https://link.coupang.com/a/jkOXkbSLlt", img:"ootd26m_n_2_3.jpg"},
        {name:"메르나뛰 자체제작 심플 민자 부드럽고 발편한 통굽 로퍼 키높이 청키 여성 단화 ME601", price:29900, ok:true, hide:false, url:"https://link.coupang.com/a/jkLVVVxIS4", img:"ootd26m_n_2_4.jpg"}
      ]},
      { name: "레드 타탄 미니 블랙 니트 룩", imgs: ["ootd26m_l3_1.jpg"], items: [
        {name:"레드 타탄 체크 플리츠 미니 스커트", price:56630, ok:true, hide:false, url:"https://link.coupang.com/a/jkLVWdPuA8", img:"ootd26m_n_3_1.jpg"},
        {name:"화지나무 여자 슬림핏 골지 라운드넥 긴팔 니트 티셔츠", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jkOXmU1LwG", img:"ootd26m_n_3_2.jpg"},
        {name:"시너싹스 여성용 클래식 무지 니삭스 2켤레", price:4410, ok:true, hide:false, url:"https://link.coupang.com/a/jkOXqcz48a", img:"ootd26m_n_3_3.jpg"},
        {name:"착한구두 피가로 첼시 부츠 BSLTR4c186", price:36900, ok:true, hide:false, url:"https://link.coupang.com/a/jkLVZnfKuq", img:"ootd26m_n_3_4.jpg"}
      ]},
      { name: "핑크 후리스 그레이 니트 미니 룩", imgs: ["ootd26m_l4_1.jpg"], items: [
        {name:"슈페르바 여성용 보송보송 무지 베이직 후리스 집업 재킷", price:15800, ok:true, hide:false, url:"https://link.coupang.com/a/jkLVZEq21s", img:"ootd26m_n_4_1.jpg"},
        {name:"니드잇 여성 기모 라운드 긴팔 티셔츠 2종 세트", price:9900, ok:true, hide:false, url:"https://link.coupang.com/a/jkLVZKOshM", img:"ootd26m_n_4_2.jpg"},
        {name:"Vzela 여성 봄가을 하이웨이스트 미니 스커트 브레이디드 니트 핏", price:13610, ok:true, hide:false, url:"https://link.coupang.com/a/jkLVZ3gnJY", img:"ootd26m_n_4_3.jpg"},
        {name:"디아망 노엘 여성 가벼운 숏 양털부츠 겨울 방한 어그부츠", price:12900, ok:true, hide:false, url:"https://link.coupang.com/a/jkOXsZY4gm", img:"ootd26m_n_4_4.jpg"}
      ]},
      { name: "브라운 블루종 카키 플리츠 룩", imgs: ["ootd26m_l5_1.jpg"], items: [
        {name:"cammello 슬리브 지퍼 디테일 루즈핏 블루종 레더 자켓 스트링 가죽 점퍼", price:36950, ok:true, hide:false, url:"https://link.coupang.com/a/jkLV2wh6bY", img:"ootd26m_n_5_1.jpg"},
        {name:"Yellow Peach 여성 꽈배기 니트 케이블 라운드넥 가을 겨울 긴팔 스웨터", price:16830, ok:true, hide:false, url:"https://link.coupang.com/a/jkOXwBfWfc", img:"ootd26m_n_5_2.jpg"},
        {name:"NEW 여성 테니스스커트/플리츠스커트/미니니트스커트/트위드미니스커트/여자 겨울골프치마/프리미엄 원단 하이웨이스트 핏 플리츠 미니스커트/키가 커 보이고 날씬해 보임 모직미니스커트", price:12990, ok:true, hide:false, url:"https://link.coupang.com/a/jkOXzUBmFM", img:"ootd26m_n_5_3.jpg"},
        {name:"렌느 스퀘어 통굽 롱부츠(6cm)", price:31900, ok:true, hide:false, url:"https://link.coupang.com/a/jkOXDo24v6", img:"ootd26m_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD27",
    label: "OOTD 27",
    pov: "바닷가 바람 때문에 겹겹이 입었는데 코디는 더 예쁠 때",
    looks: [
      { name: "아이보리 니트 베스트 그레이 플리츠 룩", imgs: ["ootd27m_l1_1.jpg"], items: [
        {name:"아이캔심플 여성용 포근발랄 A라인 모직 플리츠 스커트", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/jlahYUlp80", img:"ootd27m_n_1_1.jpg"},
        {name:"라블 여성용 착화감 좋은 쿠션 클래식 로퍼", price:35900, ok:true, hide:false, url:"https://link.coupang.com/a/jlah11cVum", img:"ootd27m_n_1_2.jpg"},
        {name:"티엔시아 여성 베이직 카라 긴팔 블라우스 셔츠", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jlah48FuaO", img:"ootd27m_n_1_3.jpg"},
        {name:"더트렌드데일리 국산 노디자인 니삭스 무릅양말  5개 세트", price:2290, ok:true, hide:false, url:"https://link.coupang.com/a/jlah8BvxU4", img:"ootd27m_n_1_4.jpg"},
        {name:"소니오 여성용 클래식 꽈배기 니트 조끼", price:17800, ok:true, hide:false, url:"https://link.coupang.com/a/jlaibNFQqG", img:"ootd27m_n_1_5.jpg"}
      ]},
      { name: "레드 가디건 블랙 레더 미니 룩", imgs: ["ootd27m_l2_1.jpg"], items: [
        {name:"코코린느 클래식 스티치 베레모 모자", price:11400, ok:true, hide:false, url:"https://link.coupang.com/a/jlaie1QlIy", img:"ootd27m_n_2_1.jpg"},
        {name:"비비에모 마넬스 셔링 사선 가죽 미니 스커트 13340", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jlaihVbxkW", img:"ootd27m_n_2_2.jpg"},
        {name:"렌느 스퀘어 통굽 롱부츠(6cm)", price:31900, ok:true, hide:false, url:"https://link.coupang.com/a/jlaik5see4", img:"ootd27m_n_2_3.jpg"},
        {name:"미사813 여성 부드러운 모달 라운드넥 니트 가디건 베이직 무지 긴팔 스웨터", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jlaiozsYea", img:"ootd27m_n_2_4.jpg"},
        {name:"벨에라 빅사이즈 여성 소프트 하이넥 터틀넥 목폴라 스웨터 긴팔 니트", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jlairQ6NSm", img:"ootd27m_n_2_5.jpg"}
      ]},
      { name: "오프숄더 니트 레드 타탄 미니 룩", imgs: ["ootd27m_l3_1.jpg"], items: [
        {name:"시너싹스 여성용 클래식 무지 니삭스 2켤레", price:4410, ok:true, hide:false, url:"https://link.coupang.com/a/jlaivA0484", img:"ootd27m_n_3_1.jpg"},
        {name:"시크블랙 여성용 수사그 쫀쫀 슬림 레이스 캡내장 끈나시 cpns1282k64", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jlaizJqrUi", img:"ootd27m_n_3_2.jpg"},
        {name:"빅고웰 플랫슈즈 메리제인플랫슈즈 여성플랫슈즈 여성단화", price:26900, ok:true, hide:false, url:"https://link.coupang.com/a/jlaiCoUAJU", img:"ootd27m_n_3_3.jpg"},
        {name:"릴리제인 여성용 스퀘어넥 오프숄더 골지 니트", price:14700, ok:true, hide:false, url:"https://link.coupang.com/a/jlaiE75wgm", img:"ootd27m_n_3_4.jpg"},
        {name:"레드 타탄 체크 플리츠 미니 스커트", price:56630, ok:true, hide:false, url:"https://link.coupang.com/a/jlaiIpwkdF", img:"ootd27m_n_3_5.jpg"}
      ]},
      { name: "카멜 토글 숏코트 핑크 니트 룩", imgs: ["ootd27m_l4_1.jpg"], items: [
        {name:"올리 레이나 스퀘어 롱 부츠 6.5cm", price:59000, ok:true, hide:false, url:"https://link.coupang.com/a/jlaiLp24oC", img:"ootd27m_n_4_1.jpg"},
        {name:"AOKADA 여성 토글버튼 울 숏코트 빅카라 롤업 커프스 루즈핏 히든 여밈 클래식 더플 재킷", price:39310, ok:true, hide:false, url:"https://link.coupang.com/a/jlaiORUTmK", img:"ootd27m_n_4_2.jpg"},
        {name:"온더프 니트 골지 발토시 레그워머", price:6900, ok:true, hide:false, url:"https://link.coupang.com/a/jlaiSItn0S", img:"ootd27m_n_4_3.jpg"},
        {name:"소프트터치 여성 라운드넥 긴팔 니트 데일리 비스코스 니트", price:16830, ok:true, hide:false, url:"https://link.coupang.com/a/jlaiWXBxAG", img:"ootd27m_n_4_4.jpg"},
        {name:"티엔시아 여성 베이직 카라 긴팔 블라우스 셔츠", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jlai0aFV4S", img:"ootd27m_n_4_5.jpg"},
        {name:"루에브 하이웨이스트 플리츠 미니 스커트", price:23000, ok:true, hide:false, url:"https://link.coupang.com/a/jlai3I8FP2", img:"ootd27m_n_4_6.jpg"}
      ]},
      { name: "블랙 라이더 니트 베스트 데님 미니 룩", imgs: ["ootd27m_l5_1.jpg"], items: [
        {name:"[추천]브러쉬 워싱 컷 A라인 데님 미니 스커트", price:15700, ok:true, hide:false, url:"https://link.coupang.com/a/jlajb95nJQ", img:"ootd27m_n_5_1.jpg"},
        {name:"Jerac 봄가을 여성 버튼 니트 베스트 브이넥 니트 조끼 레이어드 데일리룩 오피스룩", price:14340, ok:true, hide:false, url:"https://link.coupang.com/a/jlajfD2O8y", img:"ootd27m_n_5_2.jpg"},
        {name:"온더프 니트 골지 발토시 레그워머", price:6900, ok:true, hide:false, url:"https://link.coupang.com/a/jlajjcSKkK", img:"ootd27m_n_5_3.jpg"},
        {name:"여성 라이더 가죽 자켓 슬림핏 바이커 숏재킷 pok94iXd", price:32650, ok:true, hide:false, url:"https://link.coupang.com/a/jlajn2Ss6m", img:"ootd27m_n_5_4.jpg"},
        {name:"허블리 여성 베이직 면 스판 무지 라운드넥 긴팔 티셔츠 LT", price:10000, ok:true, hide:false, url:"https://link.coupang.com/a/jlajrE7zRk", img:"ootd27m_n_5_5.jpg"},
        {name:"지존보 여성 레이스업 통굽 숏부츠 가을겨울 데일리 캐주얼 워커화", price:23600, ok:true, hide:false, url:"https://link.coupang.com/a/jlajuZcmia", img:"ootd27m_n_5_6.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD29",
    label: "OOTD 29",
    pov: "미술관 갔는데 작품보다 내 겹쳐 입기가 눈에 띌 때",
    looks: [
      { name: "아이보리 니트 조끼 화이트 셔츠 그레이 플리츠 룩", imgs: ["ootd29m_l1_1.jpg"], items: [
        {name:"소니오 여성용 클래식 꽈배기 니트 조끼", price:17800, ok:true, hide:false, url:"https://link.coupang.com/a/jlaxjUushM", img:"ootd29m_n_1_1.jpg"},
        {name:"티엔시아 여성 베이직 카라 긴팔 블라우스 셔츠", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jlaxmRRkjs", img:"ootd29m_n_1_2.jpg"},
        {name:"아이캔심플 여성용 포근발랄 A라인 모직 플리츠 스커트", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/jlaxo3ig4O", img:"ootd29m_n_1_3.jpg"},
        {name:"시너싹스 여성용 클래식 무지 니삭스 2켤레", price:4410, ok:true, hide:false, url:"https://link.coupang.com/a/jlaxrllz8C", img:"ootd29m_n_1_4.jpg"},
        {name:"빅고웰 플랫슈즈 메리제인플랫슈즈 여성플랫슈즈 여성단화", price:26900, ok:true, hide:false, url:"https://link.coupang.com/a/jlaxtNMaZg", img:"ootd29m_n_1_5.jpg"}
      ]},
      { name: "카멜 짧은 코트 커피 체크 미니 룩", imgs: ["ootd29m_l2_1.jpg"], items: [
        {name:"더시럽 여성용 프 트렌치 정장 모직 데일리 보온 코트 B", price:17550, ok:true, hide:false, url:"https://link.coupang.com/a/jlaxwibXKm", img:"ootd29m_n_2_1.jpg"},
        {name:"피스위딘 따갑지 않고 부드러운 여성 골지 목폴라 터틀넥", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jlaxBp17Zs", img:"ootd29m_n_2_2.jpg"},
        {name:"지존보 여성 A라인 체크무늬 플리츠 미니 스커트 봄가을 데일리 캐주얼 스쿨룩 유니폼 하의", price:23640, ok:true, hide:false, url:"https://link.coupang.com/a/jlaxGjZdIa", img:"ootd29m_n_2_3.jpg"},
        {name:"메이프린 포근한 니트 목도리 머플러", price:6900, ok:true, hide:false, url:"https://link.coupang.com/a/jlaxINekeq", img:"ootd29m_n_2_4.jpg"},
        {name:"렌느 스퀘어 통굽 롱부츠(6cm)", price:31900, ok:true, hide:false, url:"https://link.coupang.com/a/jlaxLnpFTM", img:"ootd29m_n_2_5.jpg"}
      ]},
      { name: "블랙 레더 라이더 그레이 니트 블랙 미니 룩", imgs: ["ootd29m_l3_1.jpg"], items: [
        {name:"여성 라이더 가죽 자켓 슬림핏 바이커 숏재킷 pok94iXd", price:32650, ok:true, hide:false, url:"https://link.coupang.com/a/jlaxNJvvz2", img:"ootd29m_n_3_1.jpg"},
        {name:"EKEDO 여성 후드 반집업 크롭핏 긴팔 골지시보리 베이직 풀오버 니트", price:19160, ok:true, hide:false, url:"https://link.coupang.com/a/jlaxQg5auq", img:"ootd29m_n_3_2.jpg"},
        {name:"이푼아이 H라인 스판 기본 미니 스커트", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/jlaxSWhIbY", img:"ootd29m_n_3_3.jpg"},
        {name:"베이스알파에센셜 여성용 엑스트라히트 기모 보온 타이즈", price:7370, ok:true, hide:false, url:"https://link.coupang.com/a/jlaxVyZajk", img:"ootd29m_n_3_4.jpg"},
        {name:"착한구두 피가로 첼시 부츠 BSLTR4c186", price:36900, ok:true, hide:false, url:"https://link.coupang.com/a/jlaxXNY1JY", img:"ootd29m_n_3_5.jpg"}
      ]},
      { name: "버건디 꽈배기 가디건 네이비 플리츠 룩", imgs: ["ootd29m_l4_1.jpg"], items: [
        {name:"해피유통 여성 꽈배기 니트 가디건 숏 크롭 라운드넥 도톰 긴팔 가을 겨울 아우터", price:22500, ok:true, hide:false, url:"https://link.coupang.com/a/jlaxZ5WKuO", img:"ootd29m_n_4_1.jpg"},
        {name:"데일로엔 여성 긴팔 셔츠 레이스 프릴 넥 봄 가을 데일리 블라우스", price:14990, ok:true, hide:false, url:"https://link.coupang.com/a/jlax2lBouy", img:"ootd29m_n_4_2.jpg"},
        {name:"울 니트 여성 베레모 빵모자 화가모자", price:10090, ok:true, hide:false, url:"https://link.coupang.com/a/jlax4R8fbE", img:"ootd29m_n_4_3.jpg"},
        {name:"큐니걸스 여성용 메리미2 플리츠 미니 스커트", price:13380, ok:true, hide:false, url:"https://link.coupang.com/a/jlax68NpF6", img:"ootd29m_n_4_4.jpg"},
        {name:"시너싹스 여성용 클래식 무지 니삭스 2켤레", price:4410, ok:true, hide:false, url:"https://link.coupang.com/a/jlax9pVlUy", img:"ootd29m_n_4_5.jpg"},
        {name:"디아쿠아 티파 부드럽고 발편한 4.5cm 청키 키높이 로퍼", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jlaybNfap2", img:"ootd29m_n_4_6.jpg"}
      ]},
      { name: "아이보리 양털 라이더 블랙 플레어 원피스 룩", imgs: ["ootd29m_l5_1.jpg"], items: [
        {name:"Timepure 여성 오버핏 캐주얼 양털 라이더 자켓 겨울 가죽 플리스 일체형 재킷 패션 양털 후드집업", price:28880, ok:true, hide:false, url:"https://link.coupang.com/a/jlayeqpdCK", img:"ootd29m_n_5_1.jpg"},
        {name:"ELLE PARIS 여성용 데일리 긴팔 터틀넥 골지 티셔츠", price:7490, ok:true, hide:false, url:"https://link.coupang.com/a/jlayhhuC4q", img:"ootd29m_n_5_2.jpg"},
        {name:"cammello 브이넥 슬림핏 골지 플레어 미니원피스 긴팔 A라인", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jlayjHYjJc", img:"ootd29m_n_5_3.jpg"},
        {name:"렌느 스퀘어 통굽 롱부츠(6cm)", price:31900, ok:true, hide:false, url:"https://link.coupang.com/a/jlaymtp2ia", img:"ootd29m_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD28",
    label: "OOTD 28",
    pov: "철길 산책 나왔는데 겹쳐 입은 옷이 한 겹 두 겹 세 겹일 때",
    looks: [
      { name: "터틀넥 스트라이프 셔츠 니트 베스트 플리츠 룩", imgs: ["ootd28m_l1_1.jpg"], items: [
        {name:"제르논 반목폴라 골지 니트 긴팔", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jlcz348tOe", img:"ootd28m_n_1_1.jpg"},
        {name:"피어니스트 여성용 카라넥 스트라이프 오버핏 셔츠", price:11150, ok:true, hide:false, url:"https://link.coupang.com/a/jlcz7ocJKm", img:"ootd28m_n_1_2.jpg"},
        {name:"여성 니트 베스트 [1016]", price:8810, ok:true, hide:false, url:"https://link.coupang.com/a/jlcAaBozCu", img:"ootd28m_n_1_3.jpg"},
        {name:"티류으스 여성 가을 겨울 플리츠 스커트 하이웨이스트 슬림핏 A라인 미니", price:11470, ok:true, hide:false, url:"https://link.coupang.com/a/jlcAdrTLWe", img:"ootd28m_n_1_4.jpg"},
        {name:"구냥씩 여성용 무지 반장목 니삭스", price:5000, ok:true, hide:false, url:"https://link.coupang.com/a/jlcAgSvkmy", img:"ootd28m_n_1_5.jpg"},
        {name:"지고다그 여성 겨울 로퍼 도톰한 털 안감 라운드토 리본 장식 단화", price:36000, ok:true, hide:false, url:"https://link.coupang.com/a/jlcAjMStY4", img:"ootd28m_n_1_6.jpg"}
      ]},
      { name: "블랙 이너 오프숄더 니트 레더 미니 룩", imgs: ["ootd28m_l2_1.jpg"], items: [
        {name:"에버라스트 여성 목폴라 터틀넥 폴라티", price:17800, ok:true, hide:false, url:"https://link.coupang.com/a/jlcAmMlZi8", img:"ootd28m_n_2_1.jpg"},
        {name:"릴리제인 여성용 스퀘어넥 오프숄더 골지 니트", price:14700, ok:true, hide:false, url:"https://link.coupang.com/a/jlcAqeWJDU", img:"ootd28m_n_2_2.jpg"},
        {name:"블랙 밀착 PU 가죽 하프스커트 여성 하이웨이스트 슬림핏 미니 스커트", price:42000, ok:true, hide:false, url:"https://link.coupang.com/a/jlcAtB86vs", img:"ootd28m_n_2_3.jpg"},
        {name:"노베루아 여성 레그워머 니트 방한 롱 다리토시", price:5500, ok:true, hide:false, url:"https://link.coupang.com/a/jlcAwcTEqW", img:"ootd28m_n_2_4.jpg"},
        {name:"착한구두 노엘 미들힐 앵클 삭스부츠 BSLTS4a999c1", price:43900, ok:true, hide:false, url:"https://link.coupang.com/a/jlcAznymZg", img:"ootd28m_n_2_5.jpg"}
      ]},
      { name: "터틀넥 케이블 가디건 헤링본 코트 룩", imgs: ["ootd28m_l3_1.jpg"], items: [
        {name:"에버라스트 여성 목폴라 터틀넥 폴라티", price:17800, ok:true, hide:false, url:"https://link.coupang.com/a/jlcABPpLzM", img:"ootd28m_n_3_1.jpg"},
        {name:"조안스 여성 라운드넥 케이블 니트 가디건 뿔단추", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jlcAFhrjEq", img:"ootd28m_n_3_2.jpg"},
        {name:"삼제태전 여성 헤링본 모직코트 겨울 더블버튼 숏코트 키작녀 하프 코트", price:32880, ok:true, hide:false, url:"https://link.coupang.com/a/jlcAHw5XEa", img:"ootd28m_n_3_3.jpg"},
        {name:"티류으스 여성 가을 겨울 블랙 플리츠 스커트 하이웨이스트 슬림핏 A라인 미니", price:11470, ok:true, hide:false, url:"https://link.coupang.com/a/jlcALDXsJw", img:"ootd28m_n_3_4.jpg"},
        {name:"어바웃슈 여성용 스웨이드 니하이 부츠 워커스타일 롱부츠 TSP1321", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jlcAOJVSX6", img:"ootd28m_n_3_5.jpg"}
      ]},
      { name: "프릴 블라우스 니트 베스트 체크 미니 룩", imgs: ["ootd28m_l4_1.jpg"], items: [
        {name:"(도도한걸)카라프릴블라우스 여성 레이스 블라우스 긴팔", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jlcASctkIu", img:"ootd28m_n_4_1.jpg"},
        {name:"마이보조개 포근한 여성 브이넥 니트 조끼", price:13320, ok:true, hide:false, url:"https://link.coupang.com/a/jlcAUTUnJY", img:"ootd28m_n_4_2.jpg"},
        {name:"닷이프 여성용 루아 체크 미니 스커트 P25FW1-A2274", price:27240, ok:true, hide:false, url:"https://link.coupang.com/a/jlcAXXGAnc", img:"ootd28m_n_4_3.jpg"},
        {name:"무이무이 남녀공용 부드러운 양모 목도리", price:29600, ok:true, hide:false, url:"https://link.coupang.com/a/jlcA1jUhO0", img:"ootd28m_n_4_4.jpg"},
        {name:"핵폭신 레그워머 여성 발토시 다리 니트 골지 종아리", price:9800, ok:true, hide:false, url:"https://link.coupang.com/a/jlcA3AE2Cq", img:"ootd28m_n_4_5.jpg"},
        {name:"슈즈앤 여성용 둥근코 메리제인 플랫슈즈 sn298", price:20330, ok:true, hide:false, url:"https://link.coupang.com/a/jlcA6g2gyO", img:"ootd28m_n_4_6.jpg"}
      ]},
      { name: "터틀넥 니트 원피스 퍼 후리스 룩", imgs: ["ootd28m_l5_1.jpg"], items: [
        {name:"에버라스트 여성 목폴라 터틀넥 폴라티", price:17800, ok:true, hide:false, url:"https://link.coupang.com/a/jlcA9iZ1fU", img:"ootd28m_n_5_1.jpg"},
        {name:"포플러앤씨 여성용 니벨라노 니트 미니 원피스 P26FOPS072005", price:28900, ok:true, hide:false, url:"https://link.coupang.com/a/jlcBcMFRwy", img:"ootd28m_n_5_2.jpg"},
        {name:"피어니스트 크롭 뽀글이 후리스 점퍼", price:10000, ok:true, hide:false, url:"https://link.coupang.com/a/jlcBgLCSGG", img:"ootd28m_n_5_3.jpg"},
        {name:"라핑 울 꼭지 베레모 무지 겨울 여성 빵모자", price:9900, ok:true, hide:false, url:"https://link.coupang.com/a/jlcBjKHluK", img:"ootd28m_n_5_4.jpg"},
        {name:"착한구두 샤르망 니하이 삭스 롱부츠 BLSDS4b96140", price:56900, ok:true, hide:false, url:"https://link.coupang.com/a/jlcBmVpmDs", img:"ootd28m_n_5_5.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD30",
    label: "OOTD 30",
    pov: "패딩 입으라는데 코디가 먼저인 나",
    looks: [
      { name: "블랙 니트 그레이 베스트 레드 체크 미니 룩", imgs: ["ootd30m_l1_1.jpg"], items: [
        {name:"Y.EDEN 구름 포근 반목 니트", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pNjmqQe", img:"ootd30m_n_1_1.jpg"},
        {name:"애니파니 데일리 베이직 브이넥 니트 조끼 베스트", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pNthTuC", img:"ootd30m_n_1_2.jpg"},
        {name:"포플러앤씨 비스포 체크 스커트", price:26800, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pNEwuDA", img:"ootd30m_n_1_3.jpg"},
        {name:"위더스 여성용 심플무드핏 니삭스 3켤레 세트 S13", price:5990, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pNOzOfs", img:"ootd30m_n_1_4.jpg"},
        {name:"디아망 비주 리본 에나멜 태슬 3cm 로퍼", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pOhfNhQ", img:"ootd30m_n_1_5.jpg"}
      ]},
      { name: "레이스 블라우스 크림 크롭 가디건 레더 미니 룩", imgs: ["ootd30m_l2_1.jpg"], items: [
        {name:"나바바 NB395 샤비 하프하이넥 레이스 블라우스", price:25400, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pQs6hs4", img:"ootd30m_n_2_1.jpg"},
        {name:"네모엔룩 캔디퍼프숄더 여성용 도톰 긴팔 라운드넥 골드버튼 세미 크롭 니트 가디건", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pQE8N3t", img:"ootd30m_n_2_2.jpg"},
        {name:"어썸풀 여성용 알파테온 플리츠 레더 스커트 A26SPSK123002", price:28900, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pQWskZo", img:"ootd30m_n_2_3.jpg"},
        {name:"온더프 니트 골지 발토시 레그워머", price:6900, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pQ8PjAy", img:"ootd30m_n_2_4.jpg"},
        {name:"착한구두 여성용 치버 퍼안감 메리제인 플랫 슈즈 WTACR4g154", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pRqOU0q", img:"ootd30m_n_2_5.jpg"}
      ]},
      { name: "하이넥 케이블 니트 코듀로이 재킷 브라운 미니 룩", imgs: ["ootd30m_l3_1.jpg"], items: [
        {name:"Toruva 여성 골지 니트 티셔츠 하이넥 손가락 구멍 긴팔 슬림핏 가을 겨울 이너", price:14450, ok:true, hide:false, url:"https://link.coupang.com/a/jm4QDjO8l2", img:"ootd30m_n_3_1.jpg"},
        {name:"Yellow Peach 여성 꽈배기 니트 케이블 라운드넥 가을 겨울 긴팔 스웨터", price:16830, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pTKkALs", img:"ootd30m_n_3_2.jpg"},
        {name:"페이준 여성 빈티지 코듀로이 숏 재킷 도트 프린트 두꺼운 루즈핏 아우터 313LN1252", price:20840, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pTQ9rIO", img:"ootd30m_n_3_3.jpg"},
        {name:"cammello 여성 코듀로이 플리츠 미니스커트 가을 겨울 골덴 치마", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pT7j6iG", img:"ootd30m_n_3_4.jpg"},
        {name:"어바웃슈 여성용 스웨이드 니하이 부츠 워커스타일 롱부츠 TSP1321", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pUbY2rk", img:"ootd30m_n_3_5.jpg"}
      ]},
      { name: "칼라 셔츠 버건디 니트 원피스 머플러 룩", imgs: ["ootd30m_l4_1.jpg"], items: [
        {name:"조이메리 여성 링클프리 구김없는 긴팔 셔츠 14컬러 프라하 블라우스", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pWe2suq", img:"ootd30m_n_4_1.jpg"},
        {name:"포플러앤씨 여성용 케르티나 하프넥 니트 원피스 P26WOPS101627", price:47900, ok:true, hide:false, url:"https://link.coupang.com/a/jm4QDpEQ7U", img:"ootd30m_n_4_2.jpg"},
        {name:"[엠플레이그라운드] 캐시라이크 베이직 머플러 남여공용 소프트 겨울 목도리", price:9900, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pWArfs4", img:"ootd30m_n_4_3.jpg"},
        {name:"착한구두 보던 미들힐 통굽 앵클부츠 레더", price:36720, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pWMwD0e", img:"ootd30m_n_4_4.jpg"}
      ]},
      { name: "핑크 니트 퍼 재킷 화이트 플리츠 룩", imgs: ["ootd30m_l5_1.jpg"], items: [
        {name:"와스프세라트 1+1 여성 가을겨울 기모 레이스 자카드 반폴라 긴팔 슬림핏 이너웨어 플라워 패턴 부드러운 보온 안감 니트 레이어드 출근룩 VJ0715", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pWYy9wy", img:"ootd30m_n_5_1.jpg"},
        {name:"소프트터치 여성 라운드넥 긴팔 니트 데일리 비스코스 니트", price:16830, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pZmkOey", img:"ootd30m_n_5_2.jpg"},
        {name:"라뷰드 페이크 퍼 부클 카라 숏자켓", price:24500, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pZt0sz6", img:"ootd30m_n_5_3.jpg"},
        {name:"페이퍼먼츠 류벤 플리츠 A라인 미니 스커트 롱 11292", price:20770, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pZM06sC", img:"ootd30m_n_5_4.jpg"},
        {name:"코지라벨 여성용 스커트에 잘어울리는 베이직 니삭스", price:3400, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pZQZX7k", img:"ootd30m_n_5_5.jpg"},
        {name:"POMTOR 여성 구두 통굽 로퍼 메리제인슈즈 여성하이힐", price:32580, ok:true, hide:false, url:"https://link.coupang.com/a/jm3pZ89OBE", img:"ootd30m_n_5_6.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD31",
    label: "OOTD 31",
    pov: "기차역에서 누가 내 코디 예쁘게 찍어주면 좋겠다",
    looks: [
      { name: "화이트 레이어드 이너 크림 오프숄더 니트 연청 데님 미니 룩", imgs: ["ootd31m_l1_1.jpg"], items: [
        {name:"자칠 레이스 얇은 이너티 고급 레이스 미들터틀넥 긴팔 이너 2P", price:31000, ok:true, hide:false, url:"https://link.coupang.com/a/jnAkSLA3pc", img:"ootd31m_n_1_1.jpg"},
        {name:"티티웍스 여성 홀터넥 오프숄더 골지 슬림 크롭 니트", price:29900, ok:true, hide:false, url:"https://link.coupang.com/a/jnAkSVYP5U", img:"ootd31m_n_1_2.jpg"},
        {name:"제너럴아이디어 여성용 로우라이즈 컷팅 데님 미니스커트 WBE3L13504", price:42240, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrzsMf9w", img:"ootd31m_n_1_3.jpg"},
        {name:"코지라벨 여성용 다리가 얇아보이는 베이직 오버니삭스", price:8000, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrzwy87g", img:"ootd31m_n_1_4.jpg"},
        {name:"와폰 여성용 클래식 페니 라운드 통굽 로퍼 ZTC251", price:15500, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrEN4oxg", img:"ootd31m_n_1_5.jpg"}
      ]},
      { name: "블랙 하프넥 화이트 트위드 크롭 자켓 블랙 플리츠 미니 룩", imgs: ["ootd31m_l2_1.jpg"], items: [
        {name:"여성 겨울 가을 캐시미어 라이크 하프넥 라운드 긴팔티", price:23500, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrBznZzE", img:"ootd31m_n_2_1.jpg"},
        {name:"cammello 여성 파스텔 트위드 자켓 봄가을 부클 텍스쳐 자켓", price:32900, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrBKO4js", img:"ootd31m_n_2_2.jpg"},
        {name:"BiYiou 가을 여성 골지 플리츠 니트 스커트 미니 A라인 캐주얼 데일리룩 캠퍼스룩", price:21500, ok:true, hide:false, url:"https://link.coupang.com/a/jnAkSQGyTA", img:"ootd31m_n_2_3.jpg"},
        {name:"슈디 여성용 미들힐 소가죽 앵클부츠", price:59800, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrCckS4W", img:"ootd31m_n_2_4.jpg"}
      ]},
      { name: "레이스 이너 카멜 꽈배기 니트 베스트 브라운 체크 플리츠 룩", imgs: ["ootd31m_l3_1.jpg"], items: [
        {name:"라라티나 여성용 재스터 브이넥 레이스 골지 이너 브라패드포함 끈나시", price:12330, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrCnAJ0C", img:"ootd31m_n_3_1.jpg"},
        {name:"소니오 여성용 클래식 꽈배기 니트 조끼", price:43200, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrEbKxYy", img:"ootd31m_n_3_2.jpg"},
        {name:"여성용 하이웨이스트 체크 플리츠 스커트 가을 겨울 시즌 심플 슬림핏 A라인 미니스커트", price:23600, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrEoBCmG", img:"ootd31m_n_3_3.jpg"},
        {name:"시너싹스 여성용 클래식 링글 니삭스 2켤레", price:9800, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrHgQrcq", img:"ootd31m_n_3_4.jpg"},
        {name:"와폰 여성용 클래식 페니 라운드 통굽 로퍼 ZTC251", price:15500, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrEN4oxg", img:"ootd31m_n_3_5.jpg"}
      ]},
      { name: "화이트 칼라 셔츠 레드 꽈배기 크롭 가디건 레더 미니 룩", imgs: ["ootd31m_l4_1.jpg"], items: [
        {name:"루나걸 심플 베이직 셔츠", price:39500, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrETZIGa", img:"ootd31m_n_4_1.jpg"},
        {name:"플랜와이 여성 크롭 꽈배기 라운드 니트 가디건 PFS1", price:20900, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrGRcrdI", img:"ootd31m_n_4_2.jpg"},
        {name:"어썸풀 여성용 알파테온 플리츠 레더 스커트 A26SPSK123002", price:43400, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrG0nHEG", img:"ootd31m_n_4_3.jpg"},
        {name:"시너싹스 여성용 클래식 링글 니삭스 2켤레", price:9800, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrHgQrcq", img:"ootd31m_n_4_4.jpg"},
        {name:"디아망 보테 다리 길어보이는 키높이 메리제인 통굽 플랫폼 힐", price:49900, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrHlTmQ8", img:"ootd31m_n_4_5.jpg"}
      ]},
      { name: "하이넥 연그레이 니트 블랙 퍼 점퍼 네이비 플리츠 룩", imgs: ["ootd31m_l5_1.jpg"], items: [
        {name:"[1+1 2장]스타일아유 봄 가을 겨울 여성 고급 비스코사 레이온 원단 하이넥 이너티 슬림 긴팔 티셔츠 자체 제작 [TS2045]", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrHysP7c", img:"ootd31m_n_5_1.jpg"},
        {name:"로하담 여성 포근한 데일리 겨울 라운드넥 니트 가디건", price:30000, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrJycFYy", img:"ootd31m_n_5_2.jpg"},
        {name:"휠렉스 여성 페이크퍼 자켓 와이드 카라 벨트 숏코트 겨울 인조밍크 아우터 DJ104", price:43000, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrJIBJv2", img:"ootd31m_n_5_3.jpg"},
        {name:"티류으스 여성 가을겨울 울혼방 하이웨이스트 플리츠 스커트 신축성 허리라인 슬림핏 보온 두께 Lyw", price:36200, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrJUhxq8", img:"ootd31m_n_5_4.jpg"},
        {name:"온더프 니트 골지 발토시 레그워머", price:39900, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrJ2SCSi", img:"ootd31m_n_5_5.jpg"},
        {name:"여성 사계절 베이직 로우탑 통굽 키높이 통기성 미끄럼방지 데일리 캐주얼 스니커즈", price:53000, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrJ8xkCO", img:"ootd31m_n_5_6.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD32",
    label: "OOTD 32",
    pov: "엄마한테 감기 걸린다고 등짝 맞아도 미니스커트는 포기 못함",
    looks: [
      { name: "화이트 빅카라 블라우스 핑크 크롭 가디건 크림 플리츠 미니 룩", imgs: ["ootd32m_l1_1.jpg"], items: [
        {name:"더플로우 패션 세련된 심플 빅카라 블라우스", price:7500, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RpNT0bk", img:"ootd32m_n_1_1.jpg"},
        {name:"쉐르비 지퍼 숏 크롭 라운드넥 가을 겨울 간절기 긴팔 니트 가디건", price:27000, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RpSvqWO", img:"ootd32m_n_1_2.jpg"},
        {name:"여성용 캐치 플리츠 주름 테니스 스커트 CH-2319917", price:6970, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RvgCzTx", img:"ootd32m_n_1_3.jpg"},
        {name:"더시럽 여성용 메쉬 얇은 레이스 발목 양말 3켤레", price:7500, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RqdNlHE", img:"ootd32m_n_1_4.jpg"},
        {name:"디아쿠아 유나 심플 스퀘어 3cm 키높이 메리제인 펌프스", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RqnbnQy", img:"ootd32m_n_1_5.jpg"}
      ]},
      { name: "화이트 티 연청 크롭 데님 재킷 블랙 A라인 미니 룩", imgs: ["ootd32m_l2_1.jpg"], items: [
        {name:"허블리 여성 베이직 면 스판 무지 라운드넥 긴팔 티셔츠 LT", price:9800, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RsgYUPl", img:"ootd32m_n_2_1.jpg"},
        {name:"피어니스트 여성용 플로럴 크롭 라이트데님 자켓 R", price:29510, ok:true, hide:false, url:"https://link.coupang.com/a/jn6Rssu52i", img:"ootd32m_n_2_2.jpg"},
        {name:"이푼아이 플레어 스판 A라인 미니 스커트 13COLOR", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RsCbH2W", img:"ootd32m_n_2_3.jpg"},
        {name:"[프리스킨] 유발 기모 레깅스 FST3702", price:4900, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RxOka5I", img:"ootd32m_n_2_4.jpg"},
        {name:"디와이 발편한 여성 키높이 스판 통굽 앵클부츠 9cm", price:42800, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RsThuxg", img:"ootd32m_n_2_5.jpg"}
      ]},
      { name: "크림 터틀넥 브라운 스웨이드 크롭 자켓 카키베이지 테니스 미니 룩", imgs: ["ootd32m_l3_1.jpg"], items: [
        {name:"제르논 반목폴라 골지 니트 긴팔", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jn6Rs3X9cO", img:"ootd32m_n_3_1.jpg"},
        {name:"예쁨시전 뽀글이 안감 기모 스웨이드 크롭 무스탕 자켓", price:40410, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RuZ9QlM", img:"ootd32m_n_3_2.jpg"},
        {name:"피핀 여성용 더블 플리츠 미니스커트 #53175", price:19080, ok:true, hide:false, url:"https://link.coupang.com/a/jn6Rva6PiC", img:"ootd32m_n_3_3.jpg"},
        {name:"타니즈 데어 버클 투웨이 통굽 여성 롱 부츠", price:38900, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RvmhhD2", img:"ootd32m_n_3_4.jpg"}
      ]},
      { name: "화이트 카라 이너 딥그린 꽈배기 가디건 하운드투스 미니 룩", imgs: ["ootd32m_l4_1.jpg"], items: [
        {name:"에르모소 남녀공용 레이어드 이너 페이크 셔츠 카라 2P 세트 공갈 넥케이프 넥카라 블라우스 HA-Z072", price:15500, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RvwXWjA", img:"ootd32m_n_4_1.jpg"},
        {name:"제니트 여성 기본핏 라운드넥 세로 꽈배기 데일리 니트 가디건 아유꽈가디건", price:19000, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RxvZCLc", img:"ootd32m_n_4_2.jpg"},
        {name:"하운드 체크 스커트 미니 A라인 허리 밴딩으로 편함 mod*781lZ", price:10590, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RxBVVDM", img:"ootd32m_n_4_3.jpg"},
        {name:"[프리스킨] 유발 기모 레깅스 FST3702", price:4900, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RxOka5I", img:"ootd32m_n_4_4.jpg"},
        {name:"착한구두 여성용 샌더슨 페니 레더 로퍼 LFLTR3e851", price:38410, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RxTykyy", img:"ootd32m_n_4_5.jpg"}
      ]},
      { name: "블랙 홀터 이너 아이보리 뽀글이 자켓 블랙 울 미니 룩", imgs: ["ootd32m_l5_1.jpg"], items: [
        {name:"비키 여성용 홀터끈 보트넥 긴소매 니트 스웨터 TIUCC2913", price:25020, ok:true, hide:false, url:"https://link.coupang.com/a/jn6Rx46LlY", img:"ootd32m_n_5_1.jpg"},
        {name:"여성 스트랩 리본 카라 뽀글이 자켓 크롭 양털 페이크퍼 겨울 숏 점퍼", price:45000, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RyhSIcS", img:"ootd32m_n_5_2.jpg"},
        {name:"어썸풀 여성용 데라모 모직 스커트 A24WSK093029", price:21500, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RAk7700", img:"ootd32m_n_5_3.jpg"},
        {name:"온더프 니트 골지 발토시 레그워머", price:6900, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RAvyaia", img:"ootd32m_n_5_4.jpg"},
        {name:"큐엔유 여성 트렌드 통굽 키높이 운동화 (굽6cm)", price:27070, ok:true, hide:false, url:"https://link.coupang.com/a/jn6RAEpz0C", img:"ootd32m_n_5_5.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD33",
    label: "OOTD 33",
    pov: "연말 모임 인생샷 건지러 갔다가 코디만 풀세팅일 때",
    looks: [
      { name: "블랙 벨벳 원피스 아이보리 퍼 볼레로 메리제인 룩", imgs: ["ootd33m_l1_1.jpg"], items: [
        {name:"비비에모 샤벳 진주 블링 벨벳 햅번 원피스 11033", price:35900, ok:true, hide:false, url:"https://link.coupang.com/a/jqzd8XwaKO", img:"ootd33m_n_1_1.jpg"},
        {name:"릴리드레스 퍼 가디건 볼레로 LABL01", price:20400, ok:true, hide:false, url:"https://link.coupang.com/a/jqzd88vph6", img:"ootd33m_n_1_2.jpg"},
        {name:"디멜디 여성용 싸이하이 레이스 무릎 양말", price:11430, ok:true, hide:false, url:"https://link.coupang.com/a/jqzd9g6uJg", img:"ootd33m_n_1_3.jpg"},
        {name:"디아망 보테 다리 길어보이는 키높이 메리제인 통굽 플랫폼 힐", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jqzeblzpwO", img:"ootd33m_n_1_4.jpg"}
      ]},
      { name: "와인 오프숄더 니트 원피스 블랙 라이더 롱부츠 룩", imgs: ["ootd33m_l2_1.jpg"], items: [
        {name:"구디프 여성용 슬림핏 미니 파티 데이트 오프숄더 니트 원피스", price:17830, ok:true, hide:false, url:"https://link.coupang.com/a/jqzd5FZMuy", img:"ootd33m_n_2_1.jpg"},
        {name:"[프리스킨] 유발 기모 레깅스 FST3702", price:4900, ok:true, hide:false, url:"https://link.coupang.com/a/jqzd5PD8UK", img:"ootd33m_n_2_2.jpg"},
        {name:"지고다그 여성 가을 겨울 기모 유무 선택 레더 자켓 스탠드카라 디자인 버튼 여밈 포켓 장식 슬림핏 크롭 숏기장 캐주얼 라이더 아우터 BY0008", price:25500, ok:true, hide:false, url:"https://link.coupang.com/a/jqzd5U1fxc", img:"ootd33m_n_2_3.jpg"},
        {name:"타니즈 루리 절개가죽 둥근코 미들힐 롱부츠 ( 4.5cm )", price:30000, ok:true, hide:false, url:"https://link.coupang.com/a/jqzd56g6sS", img:"ootd33m_n_2_4.jpg"}
      ]},
      { name: "크림 케이블 터틀넥 카멜 롱스커트 체크 머플러 룩", imgs: ["ootd33m_l3_1.jpg"], items: [
        {name:"레몬소울 여성용 헤클리 꽈배기 폴라 니트 티셔츠", price:24140, ok:true, hide:false, url:"https://link.coupang.com/a/jqzd6gSmya", img:"ootd33m_n_3_1.jpg"},
        {name:"페이퍼먼츠 여성스러운 겨울 모직 A라인 플레어 롱 스커트 00840", price:41750, ok:true, hide:false, url:"https://link.coupang.com/a/jqzd6sHpJY", img:"ootd33m_n_3_2.jpg"},
        {name:"슈디 여성용 미들힐 소가죽 앵클부츠", price:26660, ok:true, hide:false, url:"https://link.coupang.com/a/jqzd8DEfEi", img:"ootd33m_n_3_3.jpg"},
        {name:"위더스 빅사이즈 도톰이 롱체크 머플러", price:10900, ok:true, hide:false, url:"https://link.coupang.com/a/jqzd8N4hVs", img:"ootd33m_n_3_4.jpg"}
      ]},
      { name: "화이트 레이스 이너 라벤더 모헤어 가디건 크림 새틴 미니 룩", imgs: ["ootd33m_l4_1.jpg"], items: [
        {name:"라라티나 여성용 재스터 브이넥 레이스 골지 이너 브라패드포함 끈나시", price:12330, ok:true, hide:false, url:"https://link.coupang.com/a/jqzd2Os64y", img:"ootd33m_n_4_1.jpg"},
        {name:"라벤더 퍼플 모헤어 숏 가디건 여성 V넥 펀칭 니트 재킷", price:31500, ok:true, hide:false, url:"https://link.coupang.com/a/jqzd2YML1M", img:"ootd33m_n_4_2.jpg"},
        {name:"부루앤쥬디 글로우 새틴 미니스커트  BOSHMNE01B", price:29400, ok:true, hide:false, url:"https://link.coupang.com/a/jqzd29ANO0", img:"ootd33m_n_4_3.jpg"},
        {name:"온더프 니트 골지 발토시 레그워머", price:39900, ok:true, hide:false, url:"https://link.coupang.com/a/jqzd3oP1jg", img:"ootd33m_n_4_4.jpg"},
        {name:"708090 여성용 뒷지퍼 굽높은 숏부츠", price:36900, ok:true, hide:false, url:"https://link.coupang.com/a/jqzd3ub9b2", img:"ootd33m_n_4_5.jpg"}
      ]},
      { name: "화이트 셔츠 네이비 베스트 플리츠 미니 오버니 룩", imgs: ["ootd33m_l5_1.jpg"], items: [
        {name:"루나걸 심플 베이직 셔츠", price:39500, ok:true, hide:false, url:"https://link.coupang.com/a/jqzebvS4t2", img:"ootd33m_n_5_1.jpg"},
        {name:"턴키 니트 솔리드 조끼 FT-1215", price:25800, ok:true, hide:false, url:"https://link.coupang.com/a/jqzebIQwb6", img:"ootd33m_n_5_2.jpg"},
        {name:"큐니걸스 여성용 메리미2 플리츠 미니 스커트", price:40800, ok:true, hide:false, url:"https://link.coupang.com/a/jqzeb0tTQy", img:"ootd33m_n_5_3.jpg"},
        {name:"코지라벨 여성용 다리가 얇아보이는 베이직 오버니삭스", price:8000, ok:true, hide:false, url:"https://link.coupang.com/a/jqzeb5yqBg", img:"ootd33m_n_5_4.jpg"},
        {name:"러블리디 루비 청키 스쿨룩 페니 로퍼", price:29900, ok:true, hide:false, url:"https://link.coupang.com/a/jqzed5A8rs", img:"ootd33m_n_5_5.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD34",
    label: "OOTD 34",
    pov: "서순라길 간다니까 코디부터 풀세팅한 나",
    looks: [
      { name: "베이지 숏 트렌치 브라운 터틀 블랙 미니 롱부츠 룩", imgs: ["ootd34m_l1_1.jpg"], items: [
        {name:"제르논 반목폴라 골지 니트 긴팔", price:23000, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpvGfAm4", img:"ootd34m_n_1_1.jpg"},
        {name:"AJZ 여성 더블 브레스티드 트렌치코트 아우터 고급스러움 크롭트렌치 재킷", price:29840, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpvY3j08", img:"ootd34m_n_1_2.jpg"},
        {name:"Makone 여성 가을 겨울 H라인 모직 힙업 미니스커트", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpv4WGGG", img:"ootd34m_n_1_3.jpg"},
        {name:"[프리스킨] 유발 기모 레깅스 FST3702", price:4900, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpwhthZY", img:"ootd34m_n_1_4.jpg"},
        {name:"착한구두 조이슨 삭스 롱부츠 BLLTS4d248", price:50900, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpwpe2Cq", img:"ootd34m_n_1_5.jpg"}
      ]},
      { name: "브라운 퍼 재킷 코듀로이 미니 브라운 롱부츠 룩", imgs: ["ootd34m_l2_1.jpg"], items: [
        {name:"데일리앤 뮤즐리 여성 골지 목폴라", price:22610, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpwBCOey", img:"ootd34m_n_2_1.jpg"},
        {name:"라오진 여성 겨울 인조밍크털 숏 아우터 노카라 보온 퍼 코트", price:41000, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpza67Km", img:"ootd34m_n_2_2.jpg"},
        {name:"COSYEVNO 여성 미니 스커트 가을 겨울 빈티지 골덴 A라인 스커트 SS1730", price:25800, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpzihi3M", img:"ootd34m_n_2_3.jpg"},
        {name:"스타일닥터 여성용 스판 가죽 롱부츠", price:52890, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpztURoq", img:"ootd34m_n_2_4.jpg"}
      ]},
      { name: "차콜 숏코트 아가일 체크 미니 롱부츠 룩", imgs: ["ootd34m_l3_1.jpg"], items: [
        {name:"ANYOU 여자 무봉제 니트 스웨터 골지 목폴라티", price:9990, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpzFlrem", img:"ootd34m_n_3_1.jpg"},
        {name:"ZAJA 여성 모직 코트 겨울 카라 숏코트 캐주얼 아우터", price:57420, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpzSz0eG", img:"ootd34m_n_3_2.jpg"},
        {name:"샐리 배색 체크 울 블렌드 미니 스커트 I6C-CSK013", price:19400, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpChDmZU", img:"ootd34m_n_3_3.jpg"},
        {name:"착한구두 레이크 베이직 롱부츠 BLSDR4e251", price:54900, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpwu7ZIq", img:"ootd34m_n_3_4.jpg"}
      ]},
      { name: "그레이 퍼 가디건 핑크 터틀 레더 미니 룩", imgs: ["ootd34m_l4_1.jpg"], items: [
        {name:"라라티나 여성용 주노아 베이직 슬림 골지 긴목폴라 니트 이너 긴팔티", price:14990, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpCuCHU4", img:"ootd34m_n_4_1.jpg"},
        {name:"데일로엔 여성 보송 퍼 브이넥 버튼 루즈핏 겨울 니트 가디건", price:15120, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpCFG3ZA", img:"ootd34m_n_4_2.jpg"},
        {name:"비키(VIKI) 여성용 페이크 레더 미니 스커트 THSZI2306", price:21100, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpCQPC7U", img:"ootd34m_n_4_3.jpg"},
        {name:"지시크릿 스웨이드 롱부츠", price:14800, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpC1kMWi", img:"ootd34m_n_4_4.jpg"}
      ]},
      { name: "블랙 케이프 니트 니트 미니원피스 롱부츠 룩", imgs: ["ootd34m_l5_1.jpg"], items: [
        {name:"나인웨스트 여성용 하이넥 케이프 니트 NIDCNT018", price:19730, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpFiG1Iq", img:"ootd34m_n_5_1.jpg"},
        {name:"심플 넥 트임 골지 니트 원피스", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpFuGNOu", img:"ootd34m_n_5_2.jpg"},
        {name:"착한구두 조이슨 삭스 롱부츠 BLLTS4d249", price:62900, ok:true, hide:false, url:"https://link.coupang.com/a/jrDpFHBv6i", img:"ootd34m_n_5_3.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD35",
    label: "OOTD 35",
    pov: "꽃 사러 나왔는데 꽃보다 코디에 진심인 나",
    looks: [
      { name: "화이트 레이스 이너 스카이블루 오프숄더 니트 플리츠 미니 룩", imgs: ["ootd35m_l1_1.jpg"], items: [
        {name:"자칠 레이스 얇은 이너티 고급 레이스 미들터틀넥 긴팔 이너 2P", price:20500, ok:true, hide:false, url:"https://link.coupang.com/a/js4StmOPIa", img:"ootd35m_n_1_1.jpg"},
        {name:"메이킹유 스웨터 오프숄더 무지 여친룩 여리핏 JY12996라이린니트", price:13900, ok:true, hide:false, url:"https://link.coupang.com/a/js4SqnNXBA", img:"ootd35m_n_1_2.jpg"},
        {name:"에이투도어 A라인 모직 플리츠 주름 미니 스커트", price:13530, ok:true, hide:false, url:"https://link.coupang.com/a/js4SqEBzNI", img:"ootd35m_n_1_3.jpg"},
        {name:"코지라벨 여성용 다리가 얇아보이는 베이직 오버니삭스", price:3400, ok:true, hide:false, url:"https://link.coupang.com/a/js4SxdA4NU", img:"ootd35m_n_1_4.jpg"},
        {name:"착한구두 시앤 V컷 메리제인 플랫슈즈 PMLTS3f197", price:26930, ok:true, hide:false, url:"https://link.coupang.com/a/js4SqXk6nY", img:"ootd35m_n_1_5.jpg"}
      ]},
      { name: "레드 트위드 크롭 자켓 블랙 트위드 미니 앵클부츠 룩", imgs: ["ootd35m_l2_1.jpg"], items: [
        {name:"자칠 레이스 얇은 이너티 고급 레이스 미들터틀넥 긴팔 이너 2P", price:20500, ok:true, hide:false, url:"https://link.coupang.com/a/js4StmOPIa", img:"ootd35m_n_2_1.jpg"},
        {name:"해피유통 여성 가을 겨울 클래식 트위드 자켓 금장 버튼 장식 크롭 스타일 아우터 lmy", price:23310, ok:true, hide:false, url:"https://link.coupang.com/a/js4StxKIsS", img:"ootd35m_n_2_2.jpg"},
        {name:"[데이트룩]모직펄미니스커트/펄스커트, 트위드스커트, A라인스커트, 반짝이스커트", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/js4StHxycS", img:"ootd35m_n_2_3.jpg"},
        {name:"[프리스킨] 유발 기모 레깅스 FST3702", price:4900, ok:true, hide:false, url:"https://link.coupang.com/a/js4StTwim4", img:"ootd35m_n_2_4.jpg"},
        {name:"착한구두 조이슨 앵클 삭스부츠 BSLTS4c206", price:47120, ok:true, hide:false, url:"https://link.coupang.com/a/js4StZqhoW", img:"ootd35m_n_2_5.jpg"}
      ]},
      { name: "아이보리 폴라 베이지 더플 숏코트 네이비 플리츠 룩", imgs: ["ootd35m_l3_1.jpg"], items: [
        {name:"화지나무 여자 목폴라 긴팔티 폴라 골지 오버핏 니트티", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/js4SubL9NY", img:"ootd35m_n_3_1.jpg"},
        {name:"숏떡볶이 코트 하프 더플 카멜색 아이보리 스모크그레이커피 S", price:54300, ok:true, hide:false, url:"https://link.coupang.com/a/js4SwOHUs0", img:"ootd35m_n_3_2.jpg"},
        {name:"큐니걸스 여성용 메리미2 플리츠 미니 스커트", price:13380, ok:true, hide:false, url:"https://link.coupang.com/a/js4SwXDWOO", img:"ootd35m_n_3_3.jpg"},
        {name:"여성 골지 니삭스 롱양말 무릎양말 장목 양말 데일리 패션삭스", price:7800, ok:true, hide:false, url:"https://link.coupang.com/a/js4Sw8zPzw", img:"ootd35m_n_3_4.jpg"},
        {name:"착한구두 여성용 샌더슨 페니 로퍼 LFSDR3g140", price:40900, ok:true, hide:false, url:"https://link.coupang.com/a/js4Sxju3PM", img:"ootd35m_n_3_5.jpg"}
      ]},
      { name: "화이트 셔츠 네이비 크롭 가디건 그레이 플리츠 룩", imgs: ["ootd35m_l4_1.jpg"], items: [
        {name:"릴리제인 여성용 카라넥 히든 단추 기본 셔츠 블라우스", price:16700, ok:true, hide:false, url:"https://link.coupang.com/a/js4SxuIxIy", img:"ootd35m_n_4_1.jpg"},
        {name:"타니즈 여성용 코렌 브이넥 팬던트 긴팔 크롭 가디건", price:18610, ok:true, hide:false, url:"https://link.coupang.com/a/js4Sz21bbM", img:"ootd35m_n_4_2.jpg"},
        {name:"아이캔심플 여성용 포근발랄 A라인 모직 플리츠 스커트", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/js4SAd8OMC", img:"ootd35m_n_4_3.jpg"},
        {name:"시너싹스 여성용 클래식 무지 니하이 삭스 2켤레", price:5900, ok:true, hide:false, url:"https://link.coupang.com/a/js4SAoDYA0", img:"ootd35m_n_4_4.jpg"},
        {name:"라블 여성용 착화감 좋은 쿠션 클래식 로퍼", price:35900, ok:true, hide:false, url:"https://link.coupang.com/a/js4SACSaGG", img:"ootd35m_n_4_5.jpg"}
      ]},
      { name: "블랙 오프숄더 아이보리 퍼 코트 레더 미니 롱부츠 룩", imgs: ["ootd35m_l5_1.jpg"], items: [
        {name:"비비에모 여성용 드레시 오프숄더 니트 티셔츠 06033", price:18440, ok:true, hide:false, url:"https://link.coupang.com/a/js4SAHkdEW", img:"ootd35m_n_5_1.jpg"},
        {name:"루키업 여성 페이크퍼 자켓 겨울 숏 퍼코트 하이넥 에코퍼 털자켓 3컬러", price:36800, ok:true, hide:false, url:"https://link.coupang.com/a/js4SDnKGZw", img:"ootd35m_n_5_2.jpg"},
        {name:"비키(VIKI) 여성용 페이크 레더 미니 스커트 THSZI2306", price:21100, ok:true, hide:false, url:"https://link.coupang.com/a/js4SDAe2Im", img:"ootd35m_n_5_3.jpg"},
        {name:"착한구두 조이슨 삭스 롱부츠 BLLTS4d248", price:50900, ok:true, hide:false, url:"https://link.coupang.com/a/js4SDKZx4m", img:"ootd35m_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD36",
    label: "OOTD 36",
    pov: "송년회에서 주인공 할 거냐는 말 듣는 코디",
    looks: [
      { name: "와인 니트 미니원피스 아이보리 퍼 자켓 롱부츠 룩", imgs: ["ootd36m_l1_1.jpg"], items: [
        {name:"글램디브 에칸비 니트 골지 셔링 미니원피스 AG1261", price:37300, ok:true, hide:false, url:"https://link.coupang.com/a/jtAPZlfgRw", img:"ootd36m_n_1_1.jpg"},
        {name:"루키업 여성 페이크퍼 자켓 겨울 숏 퍼코트 하이넥 에코퍼 털자켓 3컬러", price:36800, ok:true, hide:false, url:"https://link.coupang.com/a/jtAPZvqzXo", img:"ootd36m_n_1_2.jpg"},
        {name:"착한구두 조이슨 삭스 롱부츠 BLLTS4d248", price:50900, ok:true, hide:false, url:"https://link.coupang.com/a/jtAPZE4WnA", img:"ootd36m_n_1_3.jpg"}
      ]},
      { name: "화이트 레이스 이너 블랙 오프숄더 새틴 롱스커트 룩", imgs: ["ootd36m_l2_1.jpg"], items: [
        {name:"자칠 레이스 얇은 이너티 고급 레이스 미들터틀넥 긴팔 이너 2P", price:20500, ok:true, hide:false, url:"https://link.coupang.com/a/jtAP9FTVq8", img:"ootd36m_n_2_1.jpg"},
        {name:"비비에모 여성용 드레시 오프숄더 니트 티셔츠 06033", price:18440, ok:true, hide:false, url:"https://link.coupang.com/a/jtAPZY5V6a", img:"ootd36m_n_2_2.jpg"},
        {name:"린다샵 헤이니 허리 뒷밴딩 새틴 플레어 롱 스커트 cpsk5768k38", price:21610, ok:true, hide:false, url:"https://link.coupang.com/a/jtAP2DkRnU", img:"ootd36m_n_2_3.jpg"},
        {name:"착한구두 시앤 V컷 메리제인 플랫슈즈 PMLTS3f197", price:26930, ok:true, hide:false, url:"https://link.coupang.com/a/jtAP2NWQdU", img:"ootd36m_n_2_4.jpg"}
      ]},
      { name: "크림 꽈배기 니트 네이비 더플 데님 미니 룩", imgs: ["ootd36m_l3_1.jpg"], items: [
        {name:"cammello 루즈핏 케이블 크롭 니트 베이직 긴팔 스웨터", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/jtAP2ZrjWu", img:"ootd36m_n_3_1.jpg"},
        {name:"ZAJA 여성 떡볶이 모직코트 루즈핏 후드 빅포켓 하프 코트 겨울 아우터 꾸안꾸룩", price:65530, ok:true, hide:false, url:"https://link.coupang.com/a/jtAP3dnUT6", img:"ootd36m_n_3_2.jpg"},
        {name:"허얇골넓 골반패드 데님 스커트 4COLOR", price:23500, ok:true, hide:false, url:"https://link.coupang.com/a/jtAP3o1teK", img:"ootd36m_n_3_3.jpg"},
        {name:"여성 골지 니삭스 롱양말 무릎양말 장목 양말 데일리 패션삭스", price:7800, ok:true, hide:false, url:"https://link.coupang.com/a/jtAP53t2zI", img:"ootd36m_n_3_4.jpg"},
        {name:"착한구두 여성용 샌더슨 페니 로퍼 LFSDR3g140", price:40900, ok:true, hide:false, url:"https://link.coupang.com/a/jtAP6dywDY", img:"ootd36m_n_3_5.jpg"}
      ]},
      { name: "프릴 블라우스 그레이 가디건 블랙 플리츠 룩", imgs: ["ootd36m_l4_1.jpg"], items: [
        {name:"PETITBATH여성 심플 블라우스 프릴넥 퍼프 소매 데일리 스타일WZS60301", price:24020, ok:true, hide:false, url:"https://link.coupang.com/a/jtAP6nU9Wm", img:"ootd36m_n_4_1.jpg"},
        {name:"타니즈 마이엔 여성 팬던트 크롭 니트 긴팔 가디건", price:22010, ok:true, hide:false, url:"https://link.coupang.com/a/jtAP6xZD0C", img:"ootd36m_n_4_2.jpg"},
        {name:"여성용 캐치 플리츠 주름 테니스 스커트 CH-2319917", price:6970, ok:true, hide:false, url:"https://link.coupang.com/a/jtAP6JuFPg", img:"ootd36m_n_4_3.jpg"},
        {name:"[프리스킨] 유발 기모 레깅스 FST3702", price:4900, ok:true, hide:false, url:"https://link.coupang.com/a/jtAP9gsQKW", img:"ootd36m_n_4_4.jpg"},
        {name:"착한구두 조이슨 앵클 삭스부츠 BSLTS4c206", price:47120, ok:true, hide:false, url:"https://link.coupang.com/a/jtAP9j2Oqa", img:"ootd36m_n_4_5.jpg"}
      ]},
      { name: "베이지 트위드 셋업 화이트 앵클부츠 룩", imgs: ["ootd36m_l5_1.jpg"], items: [
        {name:"앤드스타일 여성용 린부클 트위드 크롭 자켓 261687", price:38800, ok:true, hide:false, url:"https://link.coupang.com/a/jtAP9uGrym", img:"ootd36m_n_5_1.jpg"},
        {name:"자칠 레이스 얇은 이너티 고급 레이스 미들터틀넥 긴팔 이너 2P", price:20500, ok:true, hide:false, url:"https://link.coupang.com/a/jtAP9FTVq8", img:"ootd36m_n_5_2.jpg"},
        {name:"플랜데이 여성용 여성스러운 트위드 A라인 미디움 스커트", price:32870, ok:true, hide:false, url:"https://link.coupang.com/a/jtAP9Qxyzk", img:"ootd36m_n_5_3.jpg"},
        {name:"단골언니 모어댄 쫀쫀핏 스판 앵클부츠 7cm", price:37800, ok:true, hide:false, url:"https://link.coupang.com/a/jtAP91trj2", img:"ootd36m_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD37",
    label: "OOTD 37",
    pov: "소개팅 상대보다 내 코디에 더 설레는 나",
    looks: [
      { name: "화이트 오프숄더 핑크 새틴 미니 메리제인 룩", imgs: ["ootd37m_l1_1.jpg"], items: [
        {name:"메이킹유 스웨터 오프숄더 무지 여친룩 여리핏 JY12996라이린니트", price:13900, ok:true, hide:false, url:"https://link.coupang.com/a/jtPok7Qm0y", img:"ootd37m_n_1_1.jpg"},
        {name:"슈가펀 블리나 새틴 미디 스커트", price:27500, ok:true, hide:false, url:"https://link.coupang.com/a/jtCs4R134m", img:"ootd37m_n_1_2.jpg"},
        {name:"여성 골지 니삭스 롱양말 무릎양말 장목 양말 데일리 패션삭스", price:7800, ok:true, hide:false, url:"https://link.coupang.com/a/jtPolcQg7U", img:"ootd37m_n_1_3.jpg"},
        {name:"슈리오 여성 셔링스트랩 발편한 골드링 메리제인 단화 4cm", price:36880, ok:true, hide:false, url:"https://link.coupang.com/a/jtPolhDN2O", img:"ootd37m_n_1_4.jpg"}
      ]},
      { name: "스카이블루 셔츠 니트 조끼 그레이 롱스커트 룩", imgs: ["ootd37m_l2_1.jpg"], items: [
        {name:"셀러크루 여성 스판 오피스 셔츠 블라우스 데일리 출근룩 S- L", price:26400, ok:true, hide:false, url:"https://link.coupang.com/a/jtPolmDLmm", img:"ootd37m_n_2_1.jpg"},
        {name:"레이디스룸 무지 박시 레이어드 오버핏 니트 조끼 베스트 국산 남녀공용", price:19000, ok:true, hide:false, url:"https://link.coupang.com/a/jtCs77HJJY", img:"ootd37m_n_2_2.jpg"},
        {name:"여성 니트 롱스커트 플리츠 플레어스커트 밴딩 가울 겨을 CPQZ2602", price:36900, ok:true, hide:false, url:"https://link.coupang.com/a/jtCs8iDCuG", img:"ootd37m_n_2_3.jpg"},
        {name:"러블리디 에이미 발편한 청키 키높이 4.5cm 로퍼", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jtCs8rzEQu", img:"ootd37m_n_2_4.jpg"}
      ]},
      { name: "브라운 니트 원피스 카멜 숏코트 롱부츠 룩", imgs: ["ootd37m_l3_1.jpg"], items: [
        {name:"역시즌 특가할인 라벤더헤이즈 여성 겨울 니트 원피스 긴팔 골지 스판 반폴라 미니 하객룩", price:9900, ok:true, hide:false, url:"https://link.coupang.com/a/jtCs8CM8Jg", img:"ootd37m_n_3_1.jpg"},
        {name:"플로우폼 여성용 소프트 라운드넥 루즈핏 숏코트", price:35900, ok:true, hide:false, url:"https://link.coupang.com/a/jtCs8QgK96", img:"ootd37m_n_3_2.jpg"},
        {name:"스타일닥터 여성용 스판 가죽 롱부츠", price:52890, ok:true, hide:false, url:"https://link.coupang.com/a/jtCtbpUcua", img:"ootd37m_n_3_3.jpg"}
      ]},
      { name: "라벤더 가디건 화이트 레이스 미니 룩", imgs: ["ootd37m_l4_1.jpg"], items: [
        {name:"자칠 레이스 얇은 이너티 고급 레이스 미들터틀넥 긴팔 이너 2P", price:20500, ok:true, hide:false, url:"https://link.coupang.com/a/jtCtbz90KW", img:"ootd37m_n_4_1.jpg"},
        {name:"린다샵 여성용 냉감 통기성 시나리 린넨 세미 크롭 브이넥 가디건 cpcd3437k52", price:26400, ok:true, hide:false, url:"https://link.coupang.com/a/jtCtbKFazk", img:"ootd37m_n_4_2.jpg"},
        {name:"와스프세라트 여성용 레이스 플레어 스커트 밴딩 허리 레이어드 디자인 플라워 레이스 밑단 프릴 포인트 데일리 미니스커트 RU0805", price:17500, ok:true, hide:false, url:"https://link.coupang.com/a/jtCtb0FwSy", img:"ootd37m_n_4_3.jpg"},
        {name:"단골언니 모어댄 쫀쫀핏 스판 앵클부츠 7cm", price:37800, ok:true, hide:false, url:"https://link.coupang.com/a/jtCtb5MjdI", img:"ootd37m_n_4_4.jpg"}
      ]},
      { name: "블랙 오프숄더 레드 자켓 레더 미니 룩", imgs: ["ootd37m_l5_1.jpg"], items: [
        {name:"비비에모 여성용 드레시 오프숄더 니트 티셔츠 06033", price:18440, ok:true, hide:false, url:"https://link.coupang.com/a/jtPolrqGY0", img:"ootd37m_n_5_1.jpg"},
        {name:"신상 여성 자켓 레드 숏 크롭 클래식 고급스러운 세련된 단정한 허리 라인 키작녀 설날 하객룩 초봄", price:40070, ok:true, hide:false, url:"https://link.coupang.com/a/jtCtetP55M", img:"ootd37m_n_5_2.jpg"},
        {name:"비키(VIKI) 여성용 페이크 레더 미니 스커트 THSZI2306", price:21100, ok:true, hide:false, url:"https://link.coupang.com/a/jtPolvzNIa", img:"ootd37m_n_5_3.jpg"},
        {name:"시너싹스 여성용 클래식 무지 니하이 삭스 2켤레", price:5900, ok:true, hide:false, url:"https://link.coupang.com/a/jtCteOFDB6", img:"ootd37m_n_5_4.jpg"},
        {name:"착한구두 조이슨 앵클 삭스부츠 BSLTS4c206", price:47120, ok:true, hide:false, url:"https://link.coupang.com/a/jtCte0cmU8", img:"ootd37m_n_5_5.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD38",
    label: "OOTD 38",
    pov: "데이트 30분 전인데 다섯 벌 갈아입는 나",
    looks: [
      { name: "크림 니트 원피스 브라운 스웨이드 자켓 롱부츠 룩", imgs: ["ootd38m_l1_1.jpg"], items: [
        {name:"심플 넥 트임 골지 니트 원피스", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/jtCujaPGTc", img:"ootd38m_n_1_1.jpg"},
        {name:"어반라인 여성용 모릿 크롭 자켓", price:32210, ok:true, hide:false, url:"https://link.coupang.com/a/jtCujn1Loa", img:"ootd38m_n_1_2.jpg"},
        {name:"스타일닥터 여성용 스판 가죽 롱부츠", price:52890, ok:true, hide:false, url:"https://link.coupang.com/a/jtCukjNppk", img:"ootd38m_n_1_3.jpg"}
      ]},
      { name: "블랙 터틀넥 카멜 체크 플리츠 아이보리 가디건 룩", imgs: ["ootd38m_l2_1.jpg"], items: [
        {name:"라라온 여성용 슬림핏 골지 목폴라 티셔츠 TSP2942", price:12900, ok:true, hide:false, url:"https://link.coupang.com/a/jtCukCgY9I", img:"ootd38m_n_2_1.jpg"},
        {name:"COSYEVNO  여성 숏 스커트 겨울 플리츠 체크 패션 스커트 TKKbsdq-39", price:26500, ok:true, hide:false, url:"https://link.coupang.com/a/jtCukHwTi8", img:"ootd38m_n_2_2.jpg"},
        {name:"스카이코코 여성 도톰니트 아우터 뽀글펜던트크롭가디건", price:26800, ok:true, hide:false, url:"https://link.coupang.com/a/jtPolBoT7I", img:"ootd38m_n_2_3.jpg"},
        {name:"러블리디 에이미 발편한 청키 키높이 4.5cm 로퍼", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jtCunEbrgq", img:"ootd38m_n_2_4.jpg"}
      ]},
      { name: "핑크 오프숄더 그레이 플리츠 롱스커트 룩", imgs: ["ootd38m_l3_1.jpg"], items: [
        {name:"자칠 레이스 얇은 이너티 고급 레이스 미들터틀넥 긴팔 이너 2P", price:20500, ok:true, hide:false, url:"https://link.coupang.com/a/jtCuuHjHzM", img:"ootd38m_n_3_1.jpg"},
        {name:"더시럽 여성용 잘록 시보리 오프숄더 긴팔니트", price:36800, ok:true, hide:false, url:"https://link.coupang.com/a/jtPolGmyEC", img:"ootd38m_n_3_2.jpg"},
        {name:"위시드 니트 꽈배기 플리츠 롱 스커트 WIADSK005", price:21190, ok:true, hide:false, url:"https://link.coupang.com/a/jtCuohkqU8", img:"ootd38m_n_3_3.jpg"},
        {name:"착한구두 라피네 메리제인 라운드 플랫슈즈 PLLTR1e013", price:21540, ok:true, hide:false, url:"https://link.coupang.com/a/jtCuq1uGlM", img:"ootd38m_n_3_4.jpg"}
      ]},
      { name: "화이트 셔츠 딥그린 가디건 데님 미니 룩", imgs: ["ootd38m_l4_1.jpg"], items: [
        {name:"릴리제인 여성용 카라넥 히든 단추 기본 셔츠 블라우스", price:16700, ok:true, hide:false, url:"https://link.coupang.com/a/jtCureYT4S", img:"ootd38m_n_4_1.jpg"},
        {name:"달콩 여성 간절기 크롭가디건 캐처브이넥니트가디건", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/jtCurpCApg", img:"ootd38m_n_4_2.jpg"},
        {name:"비욘드스타일 여성 언발컷팅 데님 스판 미니스커트 1008952", price:17280, ok:true, hide:false, url:"https://link.coupang.com/a/jtCurBPkZ2", img:"ootd38m_n_4_3.jpg"},
        {name:"[프리스킨] 유발 기모 레깅스 FST3702", price:4900, ok:true, hide:false, url:"https://link.coupang.com/a/jtCurOlWjk", img:"ootd38m_n_4_4.jpg"},
        {name:"착한구두 조이슨 앵클 삭스부츠 BSLTS4c206", price:47120, ok:true, hide:false, url:"https://link.coupang.com/a/jtCurTSM6m", img:"ootd38m_n_4_5.jpg"}
      ]},
      { name: "아이보리 트위드 자켓 블랙 벨벳 미니 룩", imgs: ["ootd38m_l5_1.jpg"], items: [
        {name:"자칠 레이스 얇은 이너티 고급 레이스 미들터틀넥 긴팔 이너 2P", price:20500, ok:true, hide:false, url:"https://link.coupang.com/a/jtCuuHjHzM", img:"ootd38m_n_5_1.jpg"},
        {name:"타니즈 여성용 데일리 뽀글이 자켓", price:29610, ok:true, hide:false, url:"https://link.coupang.com/a/jtCuuQvJXE", img:"ootd38m_n_5_2.jpg"},
        {name:"besteffie 여성용 블랙 벨벳 하이웨이스트 A라인 스커트 황금 단추 장식 가을 겨울 K18", price:19450, ok:true, hide:false, url:"https://link.coupang.com/a/jtCuu0kPh6", img:"ootd38m_n_5_3.jpg"},
        {name:"착한구두 조이슨 삭스 롱부츠 BLLTS4d248", price:50900, ok:true, hide:false, url:"https://link.coupang.com/a/jtCuu8qIKa", img:"ootd38m_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD39",
    label: "OOTD 39",
    pov: "흐린 날 한옥 골목 가는데 코디만 쨍한 나",
    looks: [
      { name: "화이트 터틀넥 글렌체크 미니 블랙 롱코트 룩", imgs: ["ootd39m_l1_1.jpg"], items: [
        {name:"제이앤데일리 여성 골지 목폴라티 슬림 터틀넥 니트 티셔츠", price:19500, ok:true, hide:false, url:"https://link.coupang.com/a/jvOAcSuJDo", img:"ootd39m_n_1_1.jpg"},
        {name:"시크블랙 어추머 글렌 체크 맞주름 플리츠 미니 스커트 cpsk6836k4a", price:34150, ok:true, hide:false, url:"https://link.coupang.com/a/jvOEiaEkUK", img:"ootd39m_n_1_2.jpg"},
        {name:"죠니제리 여성 겨울 카라넥 롱 코트 울혼방 카라넥 루즈핏", price:49800, ok:true, hide:false, url:"https://link.coupang.com/a/jvOAdelQEm", img:"ootd39m_n_1_3.jpg"},
        {name:"착한구두 레이크 베이직 롱부츠 BLSDR4e251", price:58160, ok:true, hide:false, url:"https://link.coupang.com/a/jvOEizNMkK", img:"ootd39m_n_1_4.jpg"}
      ]},
      { name: "옐로우 가디건 네이비 플리츠 니삭스 룩", imgs: ["ootd39m_l2_1.jpg"], items: [
        {name:"앤드스타일 여성용 엔시크 레터링 꽈배기 크롭 니트 긴팔 가디건 264185", price:39900, ok:true, hide:false, url:"https://link.coupang.com/a/jvOEiJITFQ", img:"ootd39m_n_2_1.jpg"},
        {name:"지앤와이 패션 골지 프릴 레이어드 목폴라", price:8700, ok:true, hide:false, url:"https://link.coupang.com/a/jvOEkZXz8S", img:"ootd39m_n_2_2.jpg"},
        {name:"큐니걸스 여성용 메리미2 플리츠 미니 스커트", price:40800, ok:true, hide:false, url:"https://link.coupang.com/a/jvOElj8vKK", img:"ootd39m_n_2_3.jpg"},
        {name:"구냥씩 여성용 무지 반장목 니삭스", price:2900, ok:true, hide:false, url:"https://link.coupang.com/a/jvOAgiGZyK", img:"ootd39m_n_2_4.jpg"},
        {name:"착한구두 시앤 V컷 메리제인 플랫슈즈 PMLTS3f197", price:38900, ok:true, hide:false, url:"https://link.coupang.com/a/jvOAgumNtQ", img:"ootd39m_n_2_5.jpg"}
      ]},
      { name: "스모크그레이 니트 원피스 블랙 숏코트 룩", imgs: ["ootd39m_l3_1.jpg"], items: [
        {name:"포플러앤씨 여성용 레아 터틀넥 니트 원피스 P25FOPS072515", price:11860, ok:true, hide:false, url:"https://link.coupang.com/a/jvOElMt9aK", img:"ootd39m_n_3_1.jpg"},
        {name:"[ 2color / 겨울템 ] 더블버튼 카라 울 숏 코트", price:69800, ok:true, hide:false, url:"https://link.coupang.com/a/jvOEowx7FQ", img:"ootd39m_n_3_2.jpg"},
        {name:"[프리스킨] 유발 기모 레깅스 FST3702", price:4900, ok:true, hide:false, url:"https://link.coupang.com/a/jvOAjb5tLw", img:"ootd39m_n_3_3.jpg"},
        {name:"착한구두 조이슨 앵클 삭스부츠 BSLTS4c206", price:51900, ok:true, hide:false, url:"https://link.coupang.com/a/jvOAjhc6jQ", img:"ootd39m_n_3_4.jpg"}
      ]},
      { name: "블랙 크롭 가디건 진주 이너 레드 타탄 미니 룩", imgs: ["ootd39m_l4_1.jpg"], items: [
        {name:"앨오앤지 여성 진주 소매 반목 골지 니트 긴팔 슬림핏 가을 겨울 레이어드 이너티", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jvOEoRgQay", img:"ootd39m_n_4_1.jpg"},
        {name:"로하담 여성 세미크롭 더블 집업 니트 가디건 아우터", price:40000, ok:true, hide:false, url:"https://link.coupang.com/a/jvOAjwVTC8", img:"ootd39m_n_4_2.jpg"},
        {name:"[Bahn,3컬러] 레트로 타탄 체크 미니 스커트", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jvOAjHUNVc", img:"ootd39m_n_4_3.jpg"},
        {name:"시너싹스 여성용 클래식 무지 니하이 삭스 2켤레", price:5900, ok:true, hide:false, url:"https://link.coupang.com/a/jvOAmbsnUO", img:"ootd39m_n_4_4.jpg"},
        {name:"착한구두 여성용 샌더슨 페니 로퍼 LFSDR3g140", price:48900, ok:true, hide:false, url:"https://link.coupang.com/a/jvOAmplS4O", img:"ootd39m_n_4_5.jpg"}
      ]},
      { name: "데님 자켓 프릴 이너 오트밀 미니 아이보리 메리제인 룩", imgs: ["ootd39m_l5_1.jpg"], items: [
        {name:"자칠 가을 여성용 데님 자켓 한스타일 루즈핏 크롭 데님 자켓", price:39800, ok:true, hide:false, url:"https://link.coupang.com/a/jvOErPzXmS", img:"ootd39m_n_5_1.jpg"},
        {name:"타니즈 여성용 라블 프릴 러플 물결 폴라 티셔츠", price:9810, ok:true, hide:false, url:"https://link.coupang.com/a/jvOAmGHFBc", img:"ootd39m_n_5_2.jpg"},
        {name:"티류으스 여성 가을 코듀로이 미니 스커트 카키색 A라인 하이웨이스트 밴딩 힙업 반스커트 WY", price:17190, ok:true, hide:false, url:"https://link.coupang.com/a/jvOEucvjAy", img:"ootd39m_n_5_3.jpg"},
        {name:"여성 골지 니삭스 롱양말 무릎양말 장목 양말 데일리 패션삭스", price:7800, ok:true, hide:false, url:"https://link.coupang.com/a/jvOApevexM", img:"ootd39m_n_5_4.jpg"},
        {name:"아피나르_라운드토 골든 메리제인 플랫 슈즈", price:14990, ok:true, hide:false, url:"https://link.coupang.com/a/jvOEuqeUZo", img:"ootd39m_n_5_5.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD40",
    label: "OOTD 40",
    pov: "청계천 야경 보러 가는데 옷 다섯 번 갈아입은 나",
    looks: [
      { name: "차콜 롱코트 레드 체크 미니 니하이부츠 룩", imgs: ["ootd40m_l1_1.jpg"], items: [
        {name:"차콜 롱 울 코트", price:185680, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJiOZbdA", img:"ootd40m_n_1_1.jpg"},
        {name:"아이보리 골지 터틀넥 니트", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJiT7mV2", img:"ootd40m_n_1_2.jpg"},
        {name:"레드 체크 플리츠 미니스커트", price:21000, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJiZtuOO", img:"ootd40m_n_1_3.jpg"},
        {name:"블랙 니하이 스웨이드 부츠", price:55900, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJi4qnoO", img:"ootd40m_n_1_4.jpg"}
      ]},
      { name: "베이지 니트 원피스 무스탕 니삭스 메리제인 룩", imgs: ["ootd40m_l2_1.jpg"], items: [
        {name:"베이지 골지 니트 미니원피스", price:19990, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJjayG6u", img:"ootd40m_n_2_1.jpg"},
        {name:"브라운 양털 무스탕 숏 자켓", price:189800, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJjfGSOW", img:"ootd40m_n_2_2.jpg"},
        {name:"블랙 니삭스", price:3600, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJjk20HI", img:"ootd40m_n_2_3.jpg"},
        {name:"블랙 플랫폼 메리제인", price:26440, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJjpZThI", img:"ootd40m_n_2_4.jpg"}
      ]},
      { name: "아이보리 퀼팅 숏패딩 라벤더 니트 그레이 플리츠 룩", imgs: ["ootd40m_l3_1.jpg"], items: [
        {name:"아이보리 퀼팅 숏 점퍼", price:26400, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJjviOYu", img:"ootd40m_n_3_1.jpg"},
        {name:"라벤더 라운드넥 니트", price:21800, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJjAEWRg", img:"ootd40m_n_3_2.jpg"},
        {name:"그레이 플리츠 미니스커트", price:17000, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJlGdJxA", img:"ootd40m_n_3_3.jpg"},
        {name:"화이트 레그워머", price:20000, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJlLvfQ4", img:"ootd40m_n_3_4.jpg"},
        {name:"블랙 통굽 로퍼", price:34000, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJlRrZng", img:"ootd40m_n_3_5.jpg"}
      ]},
      { name: "블랙 라이더 레이스 이너 데님 미니 룩", imgs: ["ootd40m_l4_1.jpg"], items: [
        {name:"블랙 숏 라이더 자켓", price:33000, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJlVgtq0", img:"ootd40m_n_4_1.jpg"},
        {name:"화이트 레이스 이너", price:16300, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJl07b0C", img:"ootd40m_n_4_2.jpg"},
        {name:"연청 데님 미니스커트", price:15500, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJl6fnI4", img:"ootd40m_n_4_3.jpg"},
        {name:"블랙 통굽 앵클부츠", price:43620, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJmbBvBQ", img:"ootd40m_n_4_4.jpg"}
      ]},
      { name: "카키 하프코트 크림 니트 브라운 플리츠 룩", imgs: ["ootd40m_l5_1.jpg"], items: [
        {name:"올리브 카키 모직 하프 코트", price:109000, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJmfpZFA", img:"ootd40m_n_5_1.jpg"},
        {name:"크림 라운드넥 니트", price:28900, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJmkY668", img:"ootd40m_n_5_2.jpg"},
        {name:"브라운 플리츠 미니스커트", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJmrfHlQ", img:"ootd40m_n_5_3.jpg"},
        {name:"브라운 페니 로퍼", price:21790, ok:true, hide:false, url:"https://link.coupang.com/a/jvPJoEB8VM", img:"ootd40m_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD41",
    label: "OOTD 41",
    pov: "광화문 마켓 구경 간다더니 롱코트 속은 미니인 나",
    looks: [
      { name: "화이트 케이블 니트 카멜 롱코트 블랙 플리츠 미니 룩", imgs: ["ootd41m_l1_1.jpg"], items: [
        {name:"화이트 하이넥 케이블 니트", price:32950, ok:true, hide:false, url:"https://link.coupang.com/a/jvPDIIXHoa", img:"ootd41m_n_1_1.jpg"},
        {name:"카멜 울 롱코트", price:88200, ok:true, hide:false, url:"https://link.coupang.com/a/jvP7ygxaeG", img:"ootd41m_n_1_2.jpg"},
        {name:"블랙 플리츠 미니스커트", price:21930, ok:true, hide:false, url:"https://link.coupang.com/a/jvPDIUvNWm", img:"ootd41m_n_1_3.jpg"},
        {name:"블랙 스웨이드 롱부츠", price:41000, ok:true, hide:false, url:"https://link.coupang.com/a/jvPDIZAkG4", img:"ootd41m_n_1_4.jpg"}
      ]},
      { name: "블랙 터틀 와인 원피스 블랙 볼레로 앵클부츠 룩", imgs: ["ootd41m_l2_1.jpg"], items: [
        {name:"블랙 반목 터틀넥 이너", price:9900, ok:true, hide:false, url:"https://link.coupang.com/a/jvPDI3X00W", img:"ootd41m_n_2_1.jpg"},
        {name:"와인 골지 니트 미니원피스", price:21160, ok:true, hide:false, url:"https://link.coupang.com/a/jvPDI96kIC", img:"ootd41m_n_2_2.jpg"},
        {name:"블랙 인조퍼 볼레로", price:46200, ok:true, hide:false, url:"https://link.coupang.com/a/jvPDJeWVi0", img:"ootd41m_n_2_3.jpg"},
        {name:"블랙 레이스업 앵클부츠", price:31710, ok:true, hide:false, url:"https://link.coupang.com/a/jvQBdEXSFw", img:"ootd41m_n_2_4.jpg"}
      ]},
      { name: "핑크 꽈배기 가디건 체크 미니 메리제인 룩", imgs: ["ootd41m_l3_1.jpg"], items: [
        {name:"화이트 골지 터틀넥", price:32000, ok:true, hide:false, url:"https://link.coupang.com/a/jvPDJqhs8i", img:"ootd41m_n_3_1.jpg"},
        {name:"핑크 크롭 꽈배기 가디건", price:30000, ok:true, hide:false, url:"https://link.coupang.com/a/jvPDJuQsAC", img:"ootd41m_n_3_2.jpg"},
        {name:"그레이 체크 모직 미니스커트", price:17390, ok:true, hide:false, url:"https://link.coupang.com/a/jvPDLRyPfw", img:"ootd41m_n_3_3.jpg"},
        {name:"블랙 스트랩 메리제인", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jvPDLVWvzo", img:"ootd41m_n_3_4.jpg"}
      ]},
      { name: "차콜 롱코트 아이보리 플리츠 미니 화이트 부츠 룩", imgs: ["ootd41m_l4_1.jpg"], items: [
        {name:"차콜 울 롱코트", price:179000, ok:true, hide:false, url:"https://link.coupang.com/a/jvPDL1d1SS", img:"ootd41m_n_4_1.jpg"},
        {name:"블랙 골지 목폴라 이너", price:23500, ok:true, hide:false, url:"https://link.coupang.com/a/jvPDL6VpRs", img:"ootd41m_n_4_2.jpg"},
        {name:"화이트 니트 플리츠 미니스커트", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jvPDMeykMK", img:"ootd41m_n_4_3.jpg"},
        {name:"화이트 청키힐 앵클부츠", price:58000, ok:true, hide:false, url:"https://link.coupang.com/a/jvPDMkDBS0", img:"ootd41m_n_4_4.jpg"}
      ]},
      { name: "베이지 보아 후리스 데님 미니 아이보리 삭스 로퍼 룩", imgs: ["ootd41m_l5_1.jpg"], items: [
        {name:"베이지 보아 후리스 숏자켓", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jvPDMquksC", img:"ootd41m_n_5_1.jpg"},
        {name:"아이보리 골지 터틀넥", price:21800, ok:true, hide:false, url:"https://link.coupang.com/a/jvPDMvCwa4", img:"ootd41m_n_5_2.jpg"},
        {name:"중청 데님 미니스커트", price:31400, ok:true, hide:false, url:"https://link.coupang.com/a/jvPDMBxQjY", img:"ootd41m_n_5_3.jpg"},
        {name:"브라운 청키 로퍼", price:49000, ok:true, hide:false, url:"https://link.coupang.com/a/jvQtC8wJ6y", img:"ootd41m_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD42",
    label: "OOTD 42",
    pov: "해 지는 낙산 성곽길에서 바람에 머리만 날리는 나",
    looks: [
      { name: "화이트 이너 크림 니트 연그레이 롱가디건 브라운 레더 미니 룩", imgs: ["ootd42_l1_1.jpg"], items: [
        {name:"모던바이브 여성 반목티 반목 폴라 긴팔 티셔츠 2종세트", price:29900, ok:true, hide:false, url:"https://link.coupang.com/a/jxykNsARMW", img:"ootd42_n_1_1.jpg"},
        {name:"허블리 여성 부드러운 베이직 라운드넥 긴팔 니트티", price:28900, ok:true, hide:false, url:"https://link.coupang.com/a/jxykNC0OJM", img:"ootd42_n_1_2.jpg"},
        {name:"기획생산 여성 캐시미어 울 반목 니트 집업 가디건 2L-JGC 1001W", price:26300, ok:true, hide:false, url:"https://link.coupang.com/a/jxykNQ0mYu", img:"ootd42_n_1_3.jpg"},
        {name:"엘쏘 여성용 에이치 라인 슬림 인조 레더 미니 스커트", price:21300, ok:true, hide:false, url:"https://link.coupang.com/a/jxykN1Zwbs", img:"ootd42_n_1_4.jpg"},
        {name:"여성 롱부츠 가을 겨울 더블 버클 스트랩 라이더 부츠 스퀘어토 청키힐 빈티지 데일리", price:20000, ok:true, hide:false, url:"https://link.coupang.com/a/jxykOehtDM", img:"ootd42_n_1_5.jpg"}
      ]},
      { name: "화이트 셔츠 머스타드 조끼 레드 타탄 미니 룩", imgs: ["ootd42_l2_1.jpg"], items: [
        {name:"릴리제인 여성용 카라넥 히든 단추 기본 셔츠 블라우스", price:26000, ok:true, hide:false, url:"https://link.coupang.com/a/jxykQNkJX2", img:"ootd42_n_2_1.jpg"},
        {name:"메이킹유 브이넥 투버튼 앞트임 7990헤니아니트조끼", price:15470, ok:true, hide:false, url:"https://link.coupang.com/a/jxykQ1OhBk", img:"ootd42_n_2_2.jpg"},
        {name:"[Bahn,3컬러] 레트로 타탄 체크 미니 스커트", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jxykQ61yIS", img:"ootd42_n_2_3.jpg"},
        {name:"시너싹스 여성용 클래식 무지 니삭스 2켤레", price:9800, ok:true, hide:false, url:"https://link.coupang.com/a/jxykXio8FE", img:"ootd42_n_2_4.jpg"},
        {name:"디아망 리엘 클래식 페니 3.5cm 로퍼", price:39900, ok:true, hide:false, url:"https://link.coupang.com/a/jxykRqkhzg", img:"ootd42_n_2_5.jpg"}
      ]},
      { name: "화이트 하이넥 블랙 벨벳 원피스 연청 크롭 자켓 룩", imgs: ["ootd42_l3_1.jpg"], items: [
        {name:"니드오브 여성 부드러운 목폴라티 얇은 이너 목티 긴팔 2종세트", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jxykTVARIy", img:"ootd42_n_3_1.jpg"},
        {name:"천하오 여성 가을겨울 블랙 벨벳 허리밴딩 원피스 X965", price:48000, ok:true, hide:false, url:"https://link.coupang.com/a/jxykT2iJ3I", img:"ootd42_n_3_2.jpg"},
        {name:"자칠 가을 여성용 데님 자켓 한스타일 루즈핏 크롭 데님 자켓", price:39800, ok:true, hide:false, url:"https://link.coupang.com/a/jxykT9ApXg", img:"ootd42_n_3_3.jpg"},
        {name:"착한구두 피가로 첼시 부츠 BSLTR4c186", price:44900, ok:true, hide:false, url:"https://link.coupang.com/a/jxykUeTAyW", img:"ootd42_n_3_4.jpg"}
      ]},
      { name: "레드 꽈배기 크롭 가디건 차콜 플리츠 미니 룩", imgs: ["ootd42_l4_1.jpg"], items: [
        {name:"이너핏웨어 [1+1] 여성 데일리 폴라티 터틀넥 반폴라 긴팔 이너 티셔츠 2매 세트", price:39800, ok:true, hide:false, url:"https://link.coupang.com/a/jxykUldYhU", img:"ootd42_n_4_1.jpg"},
        {name:"플랜와이 여성 크롭 꽈배기 라운드 니트 가디건 PFS1", price:20900, ok:true, hide:false, url:"https://link.coupang.com/a/jxykWVewMK", img:"ootd42_n_4_2.jpg"},
        {name:"페이퍼먼츠 류벤 플리츠 A라인 미니 스커트 11292", price:19780, ok:true, hide:false, url:"https://link.coupang.com/a/jxykW6n5IO", img:"ootd42_n_4_3.jpg"},
        {name:"코지라벨 여성용 다리가 얇아보이는 베이직 오버니삭스", price:8000, ok:true, hide:false, url:"https://link.coupang.com/a/jxykXfKQ0W", img:"ootd42_n_4_4.jpg"},
        {name:"디아망 보테 다리 길어보이는 키높이 메리제인 통굽 플랫폼 힐", price:49900, ok:true, hide:false, url:"https://link.coupang.com/a/jxykXm3dw4", img:"ootd42_n_4_5.jpg"}
      ]},
      { name: "화이트 프릴 블라우스 샌드 트렌치 블랙 미니 룩", imgs: ["ootd42_l5_1.jpg"], items: [
        {name:"포플러앤씨 캘런 프릴 블라우스", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/jxykZopqfc", img:"ootd42_n_5_1.jpg"},
        {name:"아이캔심플 여성용 베이직 미디 트렌치 코트 가을 아우터", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jxyk1wlfPw", img:"ootd42_n_5_2.jpg"},
        {name:"티류으스 여성 가을 겨울 블랙 플리츠 스커트 하이웨이스트 슬림핏 A라인 미니 Lyw", price:12690, ok:true, hide:false, url:"https://link.coupang.com/a/jxyk1J1DYi", img:"ootd42_n_5_3.jpg"},
        {name:"구냥씩 여성용 무지 반장목 니삭스", price:5000, ok:true, hide:false, url:"https://link.coupang.com/a/jxyk1RULIq", img:"ootd42_n_5_4.jpg"},
        {name:"여성 키높이 뮬 통굽 단화 캐주얼 슬립온 스니커즈 데일리 플랫폼", price:30740, ok:true, hide:false, url:"https://link.coupang.com/a/jxyk10jham", img:"ootd42_n_5_5.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD43",
    label: "OOTD 43",
    pov: "DDP 서울라이트 가는 길에 추워도 미니는 못 포기한 나",
    looks: [
      { name: "베이지 케이프 니트 베이지 플리츠 아이보리 앵클부츠 룩", imgs: ["ootd43_l1_1.jpg"], items: [
        {name:"여성 챠챠 데일리 케이프 레이어드 폴라 하이넥 니트 스웨터", price:19200, ok:true, hide:false, url:"https://link.coupang.com/a/jxycEsSmQK", img:"ootd43_n_1_1.jpg"},
        {name:"[Bahn,4컬러] 제나 니트 플리츠 테니스 스커트", price:23800, ok:true, hide:false, url:"https://link.coupang.com/a/jxycEPe2ea", img:"ootd43_n_1_2.jpg"},
        {name:"어바웃슈 여성용 스퀘어 토 앵클부츠 TSP1136", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jxycEVamm4", img:"ootd43_n_1_3.jpg"}
      ]},
      { name: "블루 노르딕 가디건 블랙 플리츠 롱부츠 룩", imgs: ["ootd43_l2_1.jpg"], items: [
        {name:"가디건 가을 파란색 간절기 니트 코발트블루 노르딕 가디건 TS708", price:38900, ok:true, hide:false, url:"https://link.coupang.com/a/jxycFczMM8", img:"ootd43_n_2_1.jpg"},
        {name:"BiYiou 가을 여성 골지 플리츠 니트 스커트 미니 A라인 캐주얼 데일리룩 캠퍼스룩", price:21500, ok:true, hide:false, url:"https://link.coupang.com/a/jxBhnxVdjU", img:"ootd43_n_2_2.jpg"},
        {name:"besteffie 여성 가을 겨울 심플 스타일 슬림라인 레더 롱 부츠 기모안감 데일리", price:35100, ok:true, hide:false, url:"https://link.coupang.com/a/jxycIJEtjg", img:"ootd43_n_2_3.jpg"}
      ]},
      { name: "연청 크롭 트러커 라이트퍼플 니트 아이보리 미니 룩", imgs: ["ootd43_l3_1.jpg"], items: [
        {name:"버튼 크롭 청자켓 데님 트러커 점퍼 워싱 캐주얼 스타일링 아우터", price:41700, ok:true, hide:false, url:"https://link.coupang.com/a/jxycIWLFbU", img:"ootd43_n_3_1.jpg"},
        {name:"핑크셀럽 여성용 베이직 보들 라운드 니트 티셔츠", price:21800, ok:true, hide:false, url:"https://link.coupang.com/a/jxBhnDyWkK", img:"ootd43_n_3_2.jpg"},
        {name:"[Bahn,3컬러] 어반 울 A라인 오피스룩 미니 스커트", price:30800, ok:true, hide:false, url:"https://link.coupang.com/a/jxBhnIcpTU", img:"ootd43_n_3_3.jpg"}
      ]},
      { name: "블랙 벨벳 원피스 밀크베이지 퍼 자켓 메리제인 룩", imgs: ["ootd43_l4_1.jpg"], items: [
        {name:"천하오 여성 가을겨울 블랙 벨벳 허리밴딩 원피스 X965", price:48000, ok:true, hide:false, url:"https://link.coupang.com/a/jxycMYQgMK", img:"ootd43_n_4_1.jpg"},
        {name:"CHENDA 여성 겨울 부드러운 퍼 숏자켓 고급진 퍼코트", price:125620, ok:true, hide:false, url:"https://link.coupang.com/a/jxycM7xWkC", img:"ootd43_n_4_2.jpg"},
        {name:"ZeroBaby 여성 통굽 마리제인 로퍼 키높이 메리제인 여성 로퍼", price:49800, ok:true, hide:false, url:"https://link.coupang.com/a/jxycQxiHmK", img:"ootd43_n_4_3.jpg"}
      ]},
      { name: "그레이 숏코트 버건디 터틀 블랙 플리츠 미니 룩", imgs: ["ootd43_l5_1.jpg"], items: [
        {name:"비아이와이 여성 봄겨울 럭셔리 모직 숏코트 DH1225", price:45000, ok:true, hide:false, url:"https://link.coupang.com/a/jxBhnNpG1s", img:"ootd43_n_5_1.jpg"},
        {name:"여유있게 66 size까지 입는 부드러운 기모 겨울 자가드 여성 반목폴라", price:10900, ok:true, hide:false, url:"https://link.coupang.com/a/jxycQL55Iy", img:"ootd43_n_5_2.jpg"},
        {name:"티류으스 여성 가을 겨울 블랙 플리츠 스커트 하이웨이스트 슬림핏 A라인 미니 Lyw", price:12690, ok:true, hide:false, url:"https://link.coupang.com/a/jxBhnVcjZc", img:"ootd43_n_5_3.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD44",
    label: "OOTD 44",
    pov: "서울인데 뉴욕 골목 한가운데서 뉴요커인 척 서 있는 나",
    looks: [
      { name: "크림 니트 조끼 레드 타탄 미니 블랙 로퍼 룩", imgs: ["ootd44_l1_1.jpg"], items: [
        {name:"바바 여성 브이넥 반버튼 루즈핏 니트 조끼", price:30000, ok:true, hide:false, url:"https://link.coupang.com/a/jxydP9ojS0", img:"ootd44_n_1_1.jpg"},
        {name:"레드 타탄 체크 플리츠 미니 스커트", price:56630, ok:true, hide:false, url:"https://link.coupang.com/a/jxydQm3jIy", img:"ootd44_n_1_2.jpg"},
        {name:"디아망 리엘 클래식 페니 3.5cm 로퍼", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jxydQrg244", img:"ootd44_n_1_3.jpg"}
      ]},
      { name: "아이보리 골지 터틀 블랙 라이더 자켓 그레이 플리츠 미니 룩", imgs: ["ootd44_l2_1.jpg"], items: [
        {name:"ELLE PARIS 여성용 데일리 긴팔 터틀넥 골지 티셔츠", price:7490, ok:true, hide:false, url:"https://link.coupang.com/a/jxydTwvtS0", img:"ootd44_n_2_1.jpg"},
        {name:"디얼제이 여성용 아방핏 무지 심플 데일리 크롭 투웨이 집업 지퍼 가죽 숏자켓", price:20400, ok:true, hide:false, url:"https://link.coupang.com/a/jxydTJVPRA", img:"ootd44_n_2_2.jpg"},
        {name:"여성 플리츠 반신형 가을 겨울 하이웨이스트 중기장 스커트 버클리 회색 울 미니스커트", price:31370, ok:true, hide:false, url:"https://link.coupang.com/a/jxydTVzoce", img:"ootd44_n_2_3.jpg"}
      ]},
      { name: "연청 데님 트러커 블랙 A라인 미니 화이트 스니커즈 룩", imgs: ["ootd44_l3_1.jpg"], items: [
        {name:"버튼 크롭 청자켓 데님 트러커 점퍼 워싱 캐주얼 스타일링 아우터", price:37500, ok:true, hide:false, url:"https://link.coupang.com/a/jxydW8KADY", img:"ootd44_n_3_1.jpg"},
        {name:"다미타니 밴딩 캉캉 미니 스커트 A라인 플레어 치마 OCZ1076", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/jxydXk2x6i", img:"ootd44_n_3_2.jpg"},
        {name:"SNRD 캔버스 스니커즈 SN152", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jxydXwATzo", img:"ootd44_n_3_3.jpg"}
      ]},
      { name: "아이보리 케이블 니트 원피스 카멜 더블 코트 브라운 롱부츠 룩", imgs: ["ootd44_l4_1.jpg"], items: [
        {name:"페이퍼먼츠 여성용 라운드넥 슬림핏 꽈배기 미니 니트 원피스 03543", price:15560, ok:true, hide:false, url:"https://link.coupang.com/a/jxydXSr0Am", img:"ootd44_n_4_1.jpg"},
        {name:"ELFREN 여성 울 캐시미어 혼방 더블 하프코트", price:43900, ok:true, hide:false, url:"https://link.coupang.com/a/jxyd0JYLkG", img:"ootd44_n_4_2.jpg"},
        {name:"타니즈 데어 버클 투웨이 통굽 여성 롱 부츠", price:38900, ok:true, hide:false, url:"https://link.coupang.com/a/jxyd0SgL0e", img:"ootd44_n_4_3.jpg"}
      ]},
      { name: "라이트핑크 케이블 니트 블랙 크롭 패딩 아이보리 울 미니 룩", imgs: ["ootd44_l5_1.jpg"], items: [
        {name:"ELLE PARIS 베이직 꽈배기 니트 스웨터", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/jxyd04Y4Xs", img:"ootd44_n_5_1.jpg"},
        {name:"아방핏 크롭 볼륨 하이넥 숏패딩", price:29900, ok:true, hide:false, url:"https://link.coupang.com/a/jxyd1iLXSC", img:"ootd44_n_5_2.jpg"},
        {name:"[Bahn,3컬러] 어반 울 A라인 오피스룩 미니 스커트", price:24800, ok:true, hide:false, url:"https://link.coupang.com/a/jxyd1pW8ZM", img:"ootd44_n_5_3.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD45",
    label: "OOTD 45",
    pov: "별마당 트리 앞 데이트인데 패딩 벗어도 되나?",
    looks: [
      { name: "화이트 리본 블라우스 블랙 가디건 헤링본 미니 룩", imgs: ["ootd45_l1_1.jpg"], items: [
        {name:"포플러앤씨 여성용 리슈라미 플리츠 리본 블라우스 P26FBL061916", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jy9IPfZATA", img:"ootd45_n_1_1.jpg"},
        {name:"여성 골드버튼 라운드넥 니트 가디건 긴팔", price:18200, ok:true, hide:false, url:"https://link.coupang.com/a/jy9IPpcD9g", img:"ootd45_n_1_2.jpg"},
        {name:"예쁜핏 여성 겨울 클레어 헤링본 기모 치마바지 미니스커트 랩/베이직 2디자인 55~100 빅사이즈", price:36800, ok:true, hide:false, url:"https://link.coupang.com/a/jy9IPz5TR6", img:"ootd45_n_1_3.jpg"},
        {name:"아피나르_라운드토 골든 메리제인 플랫 슈즈", price:14990, ok:true, hide:false, url:"https://link.coupang.com/a/jy9IPOk3Do", img:"ootd45_n_1_4.jpg"},
        {name:"시너싹스 여성용 클래식 무지 니삭스 2켤레", price:4900, ok:true, hide:false, url:"https://link.coupang.com/a/jy9IPRYC4a", img:"ootd45_n_1_5.jpg"}
      ]},
      { name: "블랙 하이넥 아이보리 케이프 티어드 미니 롱부츠 룩", imgs: ["ootd45_l2_1.jpg"], items: [
        {name:"위시드 여성용 베이직 하이넥 슬림 니트 WICDNT013", price:12470, ok:true, hide:false, url:"https://link.coupang.com/a/jy9ISzFLr2", img:"ootd45_n_2_1.jpg"},
        {name:"여성 챠챠 데일리 케이프 레이어드 폴라 하이넥 니트 스웨터", price:19200, ok:true, hide:false, url:"https://link.coupang.com/a/jy9ISMJjq0", img:"ootd45_n_2_2.jpg"},
        {name:"다미타니 밴딩 캉캉 미니 스커트 A라인 플레어 치마 OCZ1076", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/jy9ISRCh8m", img:"ootd45_n_2_3.jpg"},
        {name:"여성용 스판 레더 가보시 통굽 오버니 롱부츠 스퀘어토 싸이하이 부츠 블랙ZCBV", price:34000, ok:true, hide:false, url:"https://link.coupang.com/a/jy9IS0DEOa", img:"ootd45_n_2_4.jpg"}
      ]},
      { name: "차콜 니트 원피스 베이지 보아 숏자켓 스니커즈 룩", imgs: ["ootd45_l3_1.jpg"], items: [
        {name:"피어니스트 퍼프소매 니트 골지 미니원피스", price:12300, ok:true, hide:false, url:"https://link.coupang.com/a/jy9ITaDpQG", img:"ootd45_n_3_1.jpg"},
        {name:"스토리원 여성 양털안감 플리스 자켓 점퍼 후리스 WM-FWOT022", price:9970, ok:true, hide:false, url:"https://link.coupang.com/a/jy9IVIoAGi", img:"ootd45_n_3_2.jpg"},
        {name:"SNRD 캔버스 스니커즈 SN152", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jy9IVT5Wvc", img:"ootd45_n_3_3.jpg"},
        {name:"레이스장식 니삭스 여성용 편안한 일상복 캐주얼 양말 실내외 활동복 그레이 블랙", price:14520, ok:true, hide:false, url:"https://link.coupang.com/a/jy9IV6wuJM", img:"ootd45_n_3_4.jpg"}
      ]},
      { name: "크림 케이블 블랙 퀼팅 코듀로이 미니 룩", imgs: ["ootd45_l4_1.jpg"], items: [
        {name:"[엔젤디] 여성 꽈배기 케이블 볼륨 소매 니트", price:13570, ok:true, hide:false, url:"https://link.coupang.com/a/jy9IWhWfqC", img:"ootd45_n_4_1.jpg"},
        {name:"와스프세라트 여성용 퀼팅 자켓 라운드넥 숏기장 다이아 누빔 패턴 앞지퍼 여밈 양쪽 포켓 긴팔 가을 겨울 데일리 캐주얼 아우터 RU0781", price:21000, ok:true, hide:false, url:"https://link.coupang.com/a/jy9IWsFcSO", img:"ootd45_n_4_2.jpg"},
        {name:"어썸풀 여성용 텐헬 코듀로이 스커트 A24FSK080209", price:14300, ok:true, hide:false, url:"https://link.coupang.com/a/jy9IY6hayi", img:"ootd45_n_4_3.jpg"},
        {name:"슈즈앤 폭스나인 여성용 포인트 장식 앵클부츠 sn547", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jy9IZfLOV2", img:"ootd45_n_4_4.jpg"}
      ]},
      { name: "아이보리 터틀 카멜 코트 브라운 스웨이드 미니 룩", imgs: ["ootd45_l5_1.jpg"], items: [
        {name:"ELLE PARIS 여성용 데일리 긴팔 터틀넥 골지 티셔츠", price:7490, ok:true, hide:false, url:"https://link.coupang.com/a/jy9IZkKIbA", img:"ootd45_n_5_1.jpg"},
        {name:"신상 여성 숏코트 테일러드카라 블랙 브라운 카멜 캐주얼 오버핏 허리조임 가을겨울 데일리 출근룩", price:27870, ok:true, hide:false, url:"https://link.coupang.com/a/jy9IZvFmdE", img:"ootd45_n_5_2.jpg"},
        {name:"스웨이드 H라인 미니스커트 짧은 치마 몸매 보정 여리핏 러블리룩 가을 겨울 치마", price:18600, ok:true, hide:false, url:"https://link.coupang.com/a/jy9IZJoBe8", img:"ootd45_n_5_3.jpg"},
        {name:"페이퍼플레인 방한화 겨울신발 앵클 털 숏부츠 PP1546", price:17280, ok:true, hide:false, url:"https://link.coupang.com/a/jy9I2h7Adg", img:"ootd45_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD46",
    label: "OOTD 46",
    pov: "성수 데이트인데 붉은 벽돌 앞에서 포즈만 열 번 잡음",
    looks: [
      { name: "아이보리 하이넥 블랙 레더 크롭 자켓 체크 미니 앵클부츠 룩", imgs: ["ootd46_l1_1.jpg"], items: [
        {name:"핑크셀럽 여성용 비스코스 포근 목 폴라 니트 티셔츠", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/jAN1gKMyVU", img:"ootd46_n_1_1.jpg"},
        {name:"디얼제이 여성용 아방핏 무지 심플 데일리 크롭 투웨이 집업 지퍼 가죽 숏자켓", price:20400, ok:true, hide:false, url:"https://link.coupang.com/a/jAN1gVvwn6", img:"ootd46_n_1_2.jpg"},
        {name:"샤일리 모직 체크 A라인 하이웨이스트 미니 스커트", price:15800, ok:true, hide:false, url:"https://link.coupang.com/a/jAN1hbWc8a", img:"ootd46_n_1_3.jpg"},
        {name:"슈즈앤 폭스나인 여성용 포인트 장식 앵클부츠 sn547", price:15990, ok:true, hide:false, url:"https://link.coupang.com/a/jAN1hmfB6q", img:"ootd46_n_1_4.jpg"}
      ]},
      { name: "화이트 셔츠 그레이 베스트 카멜 롱코트 블랙 미니 로퍼 룩", imgs: ["ootd46_l2_1.jpg"], items: [
        {name:"핫스윗 히든버튼 화이트 셔츠 가슴벌어짐 방지 긴팔 블라우스(귀걸이+헤어밴드 포함)", price:16500, ok:true, hide:false, url:"https://link.coupang.com/a/jAN1hqpKLs", img:"ootd46_n_2_1.jpg"},
        {name:"바바 여성 브이넥 케이블 니트조끼 레이어드 베스트", price:12800, ok:true, hide:false, url:"https://link.coupang.com/a/jAN1ka0FWe", img:"ootd46_n_2_2.jpg"},
        {name:"여성 울혼방 더블 버튼 롱코트 누빔 안감 오버핏 겨울 아우터 애프리콧카멜", price:31500, ok:true, hide:false, url:"https://link.coupang.com/a/jAN1kkyrbE", img:"ootd46_n_2_3.jpg"},
        {name:"시크블랙 레브미 A라인 미니 스커트 팬츠 + 벨트 세트 cpsk7624k61", price:30180, ok:true, hide:false, url:"https://link.coupang.com/a/jAN1ksTo8i", img:"ootd46_n_2_4.jpg"},
        {name:"와폰 여성용 클래식 페니 라운드 통굽 로퍼 ZTC251", price:15500, ok:true, hide:false, url:"https://link.coupang.com/a/jAN1kDhXLU", img:"ootd46_n_2_5.jpg"}
      ]},
      { name: "차콜 니트 원피스 크림 보아 자켓 앵클부츠 룩", imgs: ["ootd46_l3_1.jpg"], items: [
        {name:"바나나2 연말 볼륨업 겨울 골지 니트 목폴라 터틀넥 플레어 미니 원피스", price:28610, ok:true, hide:false, url:"https://link.coupang.com/a/jAN1nkb6fQ", img:"ootd46_n_3_1.jpg"},
        {name:"스토리원 여성 양털안감 플리스 자켓 점퍼 후리스 WM-FWOT022", price:9970, ok:true, hide:false, url:"https://link.coupang.com/a/jAN1noEwFw", img:"ootd46_n_3_2.jpg"}
      ]},
      { name: "블랙 터틀 그레이 가디건 베이지 플리츠 스니커즈 룩", imgs: ["ootd46_l4_1.jpg"], items: [
        {name:"양놀 여자 터틀넥 목폴라 니트티 오버핏 니트 티셔츠 폴라", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jAN1nIqBt6", img:"ootd46_n_4_1.jpg"},
        {name:"모이로브 니트 가디건 여성 브이넥 오버핏 루즈핏 간절기", price:23800, ok:true, hide:false, url:"https://link.coupang.com/a/jAN1nSxyZE", img:"ootd46_n_4_2.jpg"},
        {name:"메이첼 포히 캐주얼 플리츠 스커트 12326", price:15740, ok:true, hide:false, url:"https://link.coupang.com/a/jAN1qddPFc", img:"ootd46_n_4_3.jpg"}
      ]},
      { name: "아이보리 와인 가디건 블랙 미니 메리제인 룩", imgs: ["ootd46_l5_1.jpg"], items: [
        {name:"핑크셀럽 여성용 비스코스 포근 목 폴라 니트 티셔츠", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/jAN1gKMyVU", img:"ootd46_n_5_1.jpg"},
        {name:"하바우 여성 루즈핏 베이직 라운드 니트가디건", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/jAN1qUQdpc", img:"ootd46_n_5_2.jpg"},
        {name:"시크블랙 레브미 A라인 미니 스커트 팬츠 + 벨트 세트 cpsk7624k61", price:30180, ok:true, hide:false, url:"https://link.coupang.com/a/jAN1ksTo8i", img:"ootd46_n_5_3.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD47",
    label: "OOTD 47",
    pov: "뚝섬 빛의 캔버스 앞인데 겨울 데이트룩이 너무 추울 때",
    looks: [
      { name: "크림 하이넥 블랙 롱 울코트 카키 체크 미니 오버니 롱부츠 룩", imgs: ["ootd47_l1_1.jpg"], items: [
        {name:"핑크셀럽 여성용 비스코스 포근 목 폴라 니트 티셔츠", price:29000, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZuCd46S", img:"ootd47_n_1_1.jpg"},
        {name:"죠니제리 여성 겨울 카라넥 롱 코트 울혼방 카라넥 루즈핏", price:56000, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZuMk2Cq", img:"ootd47_n_1_2.jpg"},
        {name:"샤일리 모직 체크 A라인 하이웨이스트 미니 스커트", price:15800, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZuWK2Ls", img:"ootd47_n_1_3.jpg"},
        {name:"어바웃슈 여성용 스웨이드 니하이 부츠 워커스타일 롱부츠 TSP1321", price:17910, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZu82W1A", img:"ootd47_n_1_4.jpg"}
      ]},
      { name: "화이트 리본 블라우스 아이보리 숏패딩 블랙 A라인 미니 앵클부츠 룩", imgs: ["ootd47_l2_1.jpg"], items: [
        {name:"포플러앤씨 여성용 리슈라미 플리츠 리본 블라우스 P26FBL061916", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZvkvvoW", img:"ootd47_n_2_1.jpg"},
        {name:"와폰 여성용 스탠드카라 루즈핏 숏 패딩 점퍼 ZTC257", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZxueCs0", img:"ootd47_n_2_2.jpg"},
        {name:"KDNC 여성 인조스웨이드 PU 하이웨이스트 A라인 미니스커트", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZxDnz7k", img:"ootd47_n_2_3.jpg"},
        {name:"어바웃슈 여성용 스퀘어 토 앵클부츠 TSP1136", price:16910, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZxPeV5M", img:"ootd47_n_2_4.jpg"}
      ]},
      { name: "버건디 니트 미니원피스 블랙 레더 숏자켓 스웨이드 롱부츠 룩", imgs: ["ootd47_l3_1.jpg"], items: [
        {name:"포플러앤씨 여성용 케르티나 하프넥 니트 원피스 P26WOPS101627", price:30300, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZxYW50e", img:"ootd47_n_3_1.jpg"},
        {name:"마켓피아 여성용 봄가을 가죽 레더 숏 자켓", price:26800, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZx9oskm", img:"ootd47_n_3_2.jpg"},
        {name:"지시크릿 스웨이드 롱부츠", price:14800, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZAhwSXY", img:"ootd47_n_3_3.jpg"}
      ]},
      { name: "베이지 케이블 니트 카멜 숏코트 브라운 체크 미니 앵클부츠 룩", imgs: ["ootd47_l4_1.jpg"], items: [
        {name:"Yellow Peach 여성 꽈배기 니트 케이블 라운드넥 가을 겨울 긴팔 스웨터", price:16830, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZApAfMy", img:"ootd47_n_4_1.jpg"},
        {name:"더시럽 여성용 프 트렌치 정장 모직 데일리 보온 코트 B", price:17550, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZAAx0Gi", img:"ootd47_n_4_2.jpg"},
        {name:"안다로미 윈터헤비체크 미니 스커트", price:12920, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZAK9LFs", img:"ootd47_n_4_3.jpg"},
        {name:"플로우폼 여성용 스퀘어토 슬림핏 미들힐 앵클부츠", price:39900, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZATQJwG", img:"ootd47_n_4_4.jpg"}
      ]},
      { name: "블랙 터틀 화이트 에코퍼 숏자켓 차콜 플리츠 미니 스니커즈 룩", imgs: ["ootd47_l5_1.jpg"], items: [
        {name:"양놀 여자 터틀넥 목폴라 니트티 오버핏 니트 티셔츠 폴라", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZDi9JWC", img:"ootd47_n_5_1.jpg"},
        {name:"cheibear 여성 겨울 크롭 인조퍼 자켓 라펠칼라 긴팔 퍼 코트", price:52360, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZDr3T9o", img:"ootd47_n_5_2.jpg"},
        {name:"르샵 핀턱 플리츠 밴딩 미니 스커트 DP4WH002A", price:14900, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZDD93zo", img:"ootd47_n_5_3.jpg"},
        {name:"SNRD 캔버스 스니커즈 SN152", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZDQbOcS", img:"ootd47_n_5_4.jpg"},
        {name:"레이스장식 니삭스 여성용 편안한 일상복 캐주얼 양말 실내외 활동복 그레이 블랙", price:14520, ok:true, hide:false, url:"https://link.coupang.com/a/jAOZD0vda8", img:"ootd47_n_5_5.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD48",
    label: "OOTD 48",
    pov: "예술의전당 트리 앞인데 친구가 "그 치마 안 추워?" 하는 순간",
    looks: [
      { name: "크림 숏패딩 블랙 터틀 그레이 체크 플리츠 미니 앵클부츠 룩", imgs: ["ootd48_l1_1.jpg"], items: [
        {name:"슈즈앤 폭스나인 여성용 포인트 장식 앵클부츠 sn547", price:15990, ok:true, hide:false, url:"https://link.coupang.com/a/jCtySBPFPU", img:"ootd48_n_1_1.jpg"},
        {name:"양놀 여자 터틀넥 목폴라 니트티 오버핏 니트 티셔츠 폴라", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jCtySbh1Ai", img:"ootd48_n_1_2.jpg"},
        {name:"와폰 여성용 스탠드카라 루즈핏 숏 패딩 점퍼 ZTC257", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jCtyR0y376", img:"ootd48_n_1_3.jpg"},
        {name:"여성용 하이웨이스트 체크 플리츠 스커트 가을 겨울 시즌 심플 슬림핏 A라인 미니스커트", price:23600, ok:true, hide:false, url:"https://link.coupang.com/a/jCtySmHMg8", img:"ootd48_n_1_4.jpg"}
      ]},
      { name: "차콜 울 롱코트 화이트 케이블 터틀 블랙 A라인 미니 스웨이드 롱부츠 룩", imgs: ["ootd48_l2_1.jpg"], items: [
        {name:"KDNC 여성 인조스웨이드 PU 하이웨이스트 A라인 미니스커트", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/jCtyVcG4U8", img:"ootd48_n_2_1.jpg"},
        {name:"지시크릿 스웨이드 롱부츠", price:14800, ok:true, hide:false, url:"https://link.coupang.com/a/jCtyVnp2nk", img:"ootd48_n_2_2.jpg"},
        {name:"타니즈 카넬 더블버튼 로브 울 롱코트", price:39510, ok:true, hide:false, url:"https://link.coupang.com/a/jCtySMI1W8", img:"ootd48_n_2_3.jpg"},
        {name:"DADADA 여성 목폴라 세미크롭 꽈배기 니트티 케이블 여성긴팔니트티 터틀넥 스웨터", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jCtyU177Cu", img:"ootd48_n_2_4.jpg"}
      ]},
      { name: "브라운 스웨이드 숏자켓 크림 케이블 니트 브라운 플리츠 미니 로퍼 룩", imgs: ["ootd48_l3_1.jpg"], items: [
        {name:"스타일닥터 여성 로퍼 발편한 소프트 레더 슬립온 라운드토 리본 장식 데일리 단화 모카신", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/jCtyX8RKWi", img:"ootd48_n_3_1.jpg"},
        {name:"여성 메이라드 브라운 카멜 울 플리츠 스커트 가을 겨울 하이웨이스트 힙라인 미니스커트", price:32120, ok:true, hide:false, url:"https://link.coupang.com/a/jCtyXYqoCa", img:"ootd48_n_3_2.jpg"},
        {name:"vosim가을 여성 스웨이드 숏 자켓 포라칼라 지퍼 오버핏 브라운 캐주얼 아우터 데일리룩", price:31160, ok:true, hide:false, url:"https://link.coupang.com/a/jCtyVwQA9I", img:"ootd48_n_3_3.jpg"},
        {name:"앤드스타일 여성용 스퀘어넥 케이블 니트 258961", price:16000, ok:true, hide:false, url:"https://link.coupang.com/a/jCtyVNF5uS", img:"ootd48_n_3_4.jpg"}
      ]},
      { name: "연핑크 니트 가디건 화이트 블라우스 그레이 플리츠 미니 스니커즈 룩", imgs: ["ootd48_l4_1.jpg"], items: [
        {name:"여성 플리츠 반신형 가을 겨울 하이웨이스트 중기장 스커트 버클리 회색 울 미니스커트", price:31370, ok:true, hide:false, url:"https://link.coupang.com/a/jCty0EnTpY", img:"ootd48_n_4_1.jpg"},
        {name:"CBHV 여성 여리핏 펀칭 니트 가디건 라운드넥 긴팔 데일리 상의", price:15800, ok:true, hide:false, url:"https://link.coupang.com/a/jCtyYtAtq0", img:"ootd48_n_4_2.jpg"},
        {name:"SNRD 캔버스 스니커즈 SN152", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jCty0QLDX2", img:"ootd48_n_4_3.jpg"}
      ]},
      { name: "블랙 퀼팅 숏자켓 아이보리 하프넥 니트 브라운 체크 울 미니 메리제인 룩", imgs: ["ootd48_l5_1.jpg"], items: [
        {name:"타니즈 로메아 리본 스트랩 메리제인 플랫슈즈 여성 단화 1cm", price:17010, ok:true, hide:false, url:"https://link.coupang.com/a/jCty3v6PD2", img:"ootd48_n_5_1.jpg"},
        {name:"클로즈 여성 라운드넥 퀼팅 숏패딩 스냅 단추 이너 패딩 자켓", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jCty1dtync", img:"ootd48_n_5_2.jpg"},
        {name:"안다로미 윈터헤비체크 미니 스커트", price:14070, ok:true, hide:false, url:"https://link.coupang.com/a/jCty3meFz2", img:"ootd48_n_5_3.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD49",
    label: "OOTD 49",
    pov: "신세계 미디어파사드 앞인데 치마가 이렇게 추웠나?",
    looks: [
      { name: "화이트 셔츠 그레이 조끼 네이비 롱코트 블랙 플리츠 미니 롱부츠 룩", imgs: ["ootd49_l1_1.jpg"], items: [
        {name:"루나걸 심플 베이직 셔츠", price:19200, ok:true, hide:false, url:"https://link.coupang.com/a/jCvoPLV0Vw", img:"ootd49_n_1_1.jpg"},
        {name:"뜨개진 여성용 울 꽈배기 스칼럽 니트 조끼 나르셀베스트", price:9470, ok:true, hide:false, url:"https://link.coupang.com/a/jCvoPXeaDQ", img:"ootd49_n_1_2.jpg"},
        {name:"Verveallse 가을겨울 여성 도톰한 루즈핏 모직 롱코트 더블버튼 카라 데일리 아우터 ZY21026", price:26430, ok:true, hide:false, url:"https://link.coupang.com/a/jCvoP6EJqe", img:"ootd49_n_1_3.jpg"},
        {name:"블랙101 여성용 제원드 플리츠 주름 테니스 스커트 CH-2319756", price:11920, ok:true, hide:false, url:"https://link.coupang.com/a/jCvoQhDfcO", img:"ootd49_n_1_4.jpg"},
        {name:"지시크릿 스웨이드 롱부츠", price:14800, ok:true, hide:false, url:"https://link.coupang.com/a/jCvoWBI77Q", img:"ootd49_n_1_5.jpg"}
      ]},
      { name: "아이보리 가디건 핑크 퀼팅 숏패딩 그레이 플리츠 미니 스니커즈 룩", imgs: ["ootd49_l2_1.jpg"], items: [
        {name:"세컨핑크 여성용 더 플라워 꽈배기 울 니트 가디건", price:28460, ok:true, hide:false, url:"https://link.coupang.com/a/jCvoTdtwpo", img:"ootd49_n_2_1.jpg"},
        {name:"Veoiay 여성 퀼팅 숏 패딩 심플 디자인 편안한 방풍 겨울 아우터", price:24500, ok:true, hide:false, url:"https://link.coupang.com/a/jCvoTmWSSi", img:"ootd49_n_2_2.jpg"},
        {name:"여성 플리츠 반신형 가을 겨울 하이웨이스트 중기장 스커트 버클리 회색 울 미니스커트", price:31370, ok:true, hide:false, url:"https://link.coupang.com/a/jCvoTrN6S4", img:"ootd49_n_2_3.jpg"},
        {name:"SNRD 캔버스 스니커즈 SN152", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jCvoTEgpOe", img:"ootd49_n_2_4.jpg"}
      ]},
      { name: "올리브 니트 원피스 크림 무스탕 블랙 니하이 부츠 룩", imgs: ["ootd49_l3_1.jpg"], items: [
        {name:"포플러앤씨 여성용 케르티나 하프넥 니트 원피스 P26WOPS101627", price:31900, ok:true, hide:false, url:"https://link.coupang.com/a/jCvoWqQwTs", img:"ootd49_n_3_1.jpg"},
        {name:"여성 양털 무스탕 코트 겨울 페이크 퍼 아우터 루즈핏 도톰한 보온성 데일리 캐주얼 오버핏", price:56800, ok:true, hide:false, url:"https://link.coupang.com/a/jCvoWvp9Ma", img:"ootd49_n_3_2.jpg"},
        {name:"어바웃슈 여성용 스웨이드 니하이 부츠 워커스타일 롱부츠 TSP1321", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jCvoWFTgMS", img:"ootd49_n_3_3.jpg"}
      ]},
      { name: "블랙 레이스 블라우스 그레이 헤링본 자켓 레드 타탄 미니 메리제인 룩", imgs: ["ootd49_l4_1.jpg"], items: [
        {name:"포플러앤씨 여성용 미스글렌 레이스 블라우스 P26SPBL010911", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jCvoWJTHps", img:"ootd49_n_4_1.jpg"},
        {name:"AOKADA 여성 가을 겨울 루즈핏 카라넥 더블버튼 헤링본 모직 자켓 숏코트 아우터", price:26610, ok:true, hide:false, url:"https://link.coupang.com/a/jCvoWSFdDM", img:"ootd49_n_4_2.jpg"},
        {name:"[Bahn,3컬러] 레트로 타탄 체크 미니 스커트", price:15800, ok:true, hide:false, url:"https://link.coupang.com/a/jCvoZNNlqC", img:"ootd49_n_4_3.jpg"},
        {name:"타니즈 로메아 리본 스트랩 메리제인 플랫슈즈 여성 단화 1cm", price:17010, ok:true, hide:false, url:"https://link.coupang.com/a/jCvoZXvvk4", img:"ootd49_n_4_4.jpg"}
      ]},
      { name: "크림 터틀 블랙 벨티드 퀼팅 패딩 코트 화이트 울 미니 앵클부츠 룩", imgs: ["ootd49_l5_1.jpg"], items: [
        {name:"제르논 반목폴라 골지 니트 긴팔", price:23000, ok:true, hide:false, url:"https://link.coupang.com/a/jCvo0e6Do4", img:"ootd49_n_5_1.jpg"},
        {name:"ZAJA 가을 겨울 여성 블랙 패딩 점퍼 더블 퀼팅 벨티드 보온 기질 패딩 코트", price:49530, ok:true, hide:false, url:"https://link.coupang.com/a/jCvo0pPARg", img:"ootd49_n_5_2.jpg"},
        {name:"[Bahn,3컬러] 어반 울 A라인 오피스룩 미니 스커트", price:21680, ok:true, hide:false, url:"https://link.coupang.com/a/jCvo3tAATY", img:"ootd49_n_5_3.jpg"},
        {name:"어바웃슈 여성용 스퀘어 토 앵클부츠 TSP1136", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jCvo3BDXIy", img:"ootd49_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD51",
    label: "OOTD 51",
    pov: "서울광장 트리 앞인데 친구가 "그 코트 어디 거야?" 하는 순간",
    looks: [
      { name: "아이보리 케이블 니트 화이트 셔츠 카멜 하프코트 데님 미니 로퍼 룩", imgs: ["ootd51_l1_1.jpg"], items: [
        {name:"SOSISI 여성 케이블 니트 스웨터 클래식 베이직 꽈배기 라운드 긴팔 니트 H41617", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jD7Y9eZn88", img:"ootd51_n_1_1.jpg"},
        {name:"루나걸 심플 베이직 셔츠", price:16760, ok:true, hide:false, url:"https://link.coupang.com/a/jD7Zi5TXye", img:"ootd51_n_1_2.jpg"},
        {name:"vosim 여성 겨울 모직 와이드카라 더블버튼 하프코트 루즈핏 빅포켓 데일리 아우터", price:35420, ok:true, hide:false, url:"https://link.coupang.com/a/jD7Y9y6Rz2", img:"ootd51_n_1_3.jpg"},
        {name:"제너럴아이디어 여성용 로우라이즈 컷팅 데님 미니스커트 WBE3L13504", price:33920, ok:true, hide:false, url:"https://link.coupang.com/a/jD7Y9Id4xM", img:"ootd51_n_1_4.jpg"},
        {name:"스타일닥터 여성 로퍼 발편한 소프트 레더 슬립온 라운드토 리본 장식 데일리 단화 모카신", price:26900, ok:true, hide:false, url:"https://link.coupang.com/a/jD7Y9SHbyu", img:"ootd51_n_1_5.jpg"}
      ]},
      { name: "레드 터틀넥 크림 시어링 숏 무스탕 블랙 미니 스웨이드 롱부츠 룩", imgs: ["ootd51_l2_1.jpg"], items: [
        {name:"패션고리 여성 데일리 스판 목폴라 니트티 H954", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/jD7ZcCfyuW", img:"ootd51_n_2_1.jpg"},
        {name:"플레이스 스튜디오 여성 시어링 퍼 카라 인시전 레더 숏 무스탕 집업 자켓 크림", price:61700, ok:true, hide:false, url:"https://link.coupang.com/a/jD7ZcKFF6W", img:"ootd51_n_2_2.jpg"},
        {name:"블랙101 여성용 제원드 플리츠 주름 테니스 스커트 CH-2319756", price:23640, ok:true, hide:false, url:"https://link.coupang.com/a/jD7ZcVcSI0", img:"ootd51_n_2_3.jpg"},
        {name:"지시크릿 스웨이드 롱부츠", price:14800, ok:true, hide:false, url:"https://link.coupang.com/a/jD7Zc4fZ5o", img:"ootd51_n_2_4.jpg"}
      ]},
      { name: "아이보리 니트 가디건 다크 그레이 롱코트 진회색 플리츠 미니 스니커즈 룩", imgs: ["ootd51_l3_1.jpg"], items: [
        {name:"세컨핑크 여성용 더 플라워 꽈배기 울 니트 가디건", price:28460, ok:true, hide:false, url:"https://link.coupang.com/a/jD7ZfgM3Eq", img:"ootd51_n_3_1.jpg"},
        {name:"여성 가을 겨울 클래식 롱코트 오버핏 루즈핏 빅사이즈 두꺼운 모직 코트", price:55900, ok:true, hide:false, url:"https://link.coupang.com/a/jD7Zfrn3KK", img:"ootd51_n_3_2.jpg"},
        {name:"여성 반신 치마 봄가을 시즌 하이웨이스트 슬림핏 울 소재 반치마 화이트 니트 플리츠 미니스커트", price:32060, ok:true, hide:false, url:"https://link.coupang.com/a/jD7ZfAEYKW", img:"ootd51_n_3_3.jpg"},
        {name:"에버라스트 남성 여성 스니커즈 캐주얼 로우컷 단화 운동화 레이시스 신발 EY 에드스타", price:34500, ok:true, hide:false, url:"https://link.coupang.com/a/jD7ZfLCJEG", img:"ootd51_n_3_4.jpg"}
      ]},
      { name: "와인 니트 미니 원피스 아이보리 퍼 숏 자켓 브라운 첼시 앵클부츠 룩", imgs: ["ootd51_l4_1.jpg"], items: [
        {name:"글램디브 에칸비 니트 골지 셔링 미니원피스 AG1261", price:37300, ok:true, hide:false, url:"https://link.coupang.com/a/jD7Zit5vLo", img:"ootd51_n_4_1.jpg"},
        {name:"여성 PU 재킷 A라인 스커트 겨울 아이보리색 양털 숏 자켓 퍼 상의", price:48640, ok:true, hide:false, url:"https://link.coupang.com/a/jD7ZiDSPlc", img:"ootd51_n_4_2.jpg"},
        {name:"레트로무드 여성용 첼시 앵클 부츠 RW-4308", price:59900, ok:true, hide:false, url:"https://link.coupang.com/a/jD7ZiNFPJQ", img:"ootd51_n_4_3.jpg"}
      ]},
      { name: "옐로그린 니트 조끼 화이트 셔츠 블랙 롱패딩 블루 체크 미니 메리제인 룩", imgs: ["ootd51_l5_1.jpg"], items: [
        {name:"바바 여성 브이넥 반버튼 루즈핏 니트 조끼", price:12800, ok:true, hide:false, url:"https://link.coupang.com/a/jD7ZiXbybA", img:"ootd51_n_5_1.jpg"},
        {name:"루나걸 심플 베이직 셔츠", price:16760, ok:true, hide:false, url:"https://link.coupang.com/a/jD7Zi5TXye", img:"ootd51_n_5_2.jpg"},
        {name:"[순이야] C.여성 빅사이즈 기본 롱 패딩", price:26700, ok:true, hide:false, url:"https://link.coupang.com/a/jD7ZlvoIOi", img:"ootd51_n_5_3.jpg"},
        {name:"더시럽 여성용 체크 리본 벌룬 밴딩 미니 스커트", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/jD7ZlGD4P6", img:"ootd51_n_5_4.jpg"},
        {name:"디아망 스티치 소프트 레더 메리제인 플랫", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/jD7ZlQMtQ4", img:"ootd51_n_5_5.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD50",
    label: "OOTD 50",
    pov: "롯데월드몰 크리스마스 마켓인데 패딩 입을까 코트 입을까?",
    looks: [
      { name: "아이보리 숏패딩 블랙 터틀 레드 체크 미니 블랙 앵클부츠 룩", imgs: ["ootd50_l1_1.jpg"], items: [
        {name:"착한구두 나디아 미들힐 앵클부츠 BSSDS4b96100", price:37900, ok:true, hide:false, url:"https://link.coupang.com/a/jD9avm99Iy", img:"ootd50_n_1_1.jpg"},
        {name:"구디프 여성용 루즈핏 터틀넥 니트 티셔츠", price:39800, ok:true, hide:false, url:"https://link.coupang.com/a/jD9au1ErjU", img:"ootd50_n_1_2.jpg"},
        {name:"와폰 여성용 스탠드카라 루즈핏 숏 패딩 점퍼 ZTC257", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jD9auR5ey4", img:"ootd50_n_1_3.jpg"},
        {name:"샤일리 모직 체크 A라인 하이웨이스트 미니 스커트", price:15800, ok:true, hide:false, url:"https://link.coupang.com/a/jD9avbuyAe", img:"ootd50_n_1_4.jpg"}
      ]},
      { name: "베이지 울 롱코트 크림 케이블 터틀 브라운 플리츠 미니 스웨이드 롱부츠 룩", imgs: ["ootd50_l2_1.jpg"], items: [
        {name:"루에브 하이웨이스트 플리츠 미니 스커트", price:23000, ok:true, hide:false, url:"https://link.coupang.com/a/jD9ax95Fp6", img:"ootd50_n_2_1.jpg"},
        {name:"지시크릿 스웨이드 롱부츠", price:14800, ok:true, hide:false, url:"https://link.coupang.com/a/jD9aykFYTQ", img:"ootd50_n_2_2.jpg"},
        {name:"ALLHAVE 여성 겨울 울 혼방 롱 코트", price:78800, ok:true, hide:false, url:"https://link.coupang.com/a/jD9avycsZo", img:"ootd50_n_2_3.jpg"},
        {name:"레몬소울 여성용 헤클리 꽈배기 폴라 니트 티셔츠", price:24140, ok:true, hide:false, url:"https://link.coupang.com/a/jD9aD0mY3M", img:"ootd50_n_2_4.jpg"}
      ]},
      { name: "블랙 후드 숏패딩 화이트 셔츠 블랙 로퍼 룩", imgs: ["ootd50_l3_1.jpg"], items: [
        {name:"착한구두 여성용 샌더슨 페니 레더 로퍼 LFLTR3e851", price:39900, ok:true, hide:false, url:"https://link.coupang.com/a/jD9aBc4IyO", img:"ootd50_n_3_1.jpg"},
        {name:"[영스토어 정품] 가성비 최고 후드 숏패딩 여성 오버핏 푸퍼 점퍼 겨울 숏패딩 하나면 끝 겨울 데일리 아우터", price:28900, ok:true, hide:false, url:"https://link.coupang.com/a/jD9ayypkjI", img:"ootd50_n_3_2.jpg"},
        {name:"루나걸 심플 베이직 셔츠", price:16760, ok:true, hide:false, url:"https://link.coupang.com/a/jD9ayBk9Ui", img:"ootd50_n_3_3.jpg"}
      ]},
      { name: "베이지 울 숏코트 라이트 그레이 하프넥 그레이 플리츠 미니 메리제인 룩", imgs: ["ootd50_l4_1.jpg"], items: [
        {name:"루즈핏 여성 울 벨티드 숏 하프 코트", price:46500, ok:true, hide:false, url:"https://link.coupang.com/a/jD9aBmR18C", img:"ootd50_n_4_1.jpg"},
        {name:"디아망 스티치 소프트 레더 메리제인 플랫", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/jD9aDC0II8", img:"ootd50_n_4_2.jpg"},
        {name:"르샵 핀턱 플리츠 밴딩 미니 스커트 DP4WH002A", price:14790, ok:true, hide:false, url:"https://link.coupang.com/a/jD9aDs9UQe", img:"ootd50_n_4_3.jpg"},
        {name:"SONOVA 소노바 부드러운 무지 반폴라 니트 18컬러 여성 데일리 기본핏 쫀쫀한 신축성 슬림핏 이너 긴팔티", price:29800, ok:true, hide:false, url:"https://link.coupang.com/a/jD9aBwE2xg", img:"ootd50_n_4_4.jpg"}
      ]},
      { name: "올리브 퀼팅 숏패딩 크림 하프넥 아이보리 울 미니 브라운 첼시 앵클부츠 룩", imgs: ["ootd50_l5_1.jpg"], items: [
        {name:"레트로무드 여성용 첼시 앵클 부츠 RW-4308", price:43900, ok:true, hide:false, url:"https://link.coupang.com/a/jD9aGumdxc", img:"ootd50_n_5_1.jpg"},
        {name:"제르논 반목폴라 골지 니트 긴팔", price:23000, ok:true, hide:false, url:"https://link.coupang.com/a/jD9aDVsEbk", img:"ootd50_n_5_2.jpg"},
        {name:"[Bahn,3컬러] 어반 울 A라인 오피스룩 미니 스커트", price:21680, ok:true, hide:false, url:"https://link.coupang.com/a/jD9aD4Jzbw", img:"ootd50_n_5_3.jpg"},
        {name:"iDEAER 여성 겨울 패딩 점퍼 루즈핏 다이아몬드 퀼팅 보온 누빔 숏 재킷 아우터", price:18000, ok:true, hide:false, url:"https://link.coupang.com/a/jD9aDNSDkW", img:"ootd50_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD52",
    label: "OOTD 52",
    pov: "남산타워 전망 테라스에서 껴입고 인생샷 노린 낮",
    looks: [
      { name: "브라운 스웨이드 숏자켓 플래드 플리츠 미니 브라운 롱부츠 룩", imgs: ["ootd52_l1_1.jpg"], items: [
        {name:"타니즈 데어 버클 투웨이 통굽 여성 롱 부츠", price:28900, ok:true, hide:false, url:"https://link.coupang.com/a/jFNQ3NBgjc", img:"ootd52_n_1_1.jpg"},
        {name:"style dr 여성 가을 스웨이드 터치 숏 자켓 캐주얼 카라 아우터", price:20900, ok:true, hide:false, url:"https://link.coupang.com/a/jFNQ3i5xpQ", img:"ootd52_n_1_2.jpg"},
        {name:"신축성 있는 허리 디자인의 체크 모직 스커트, 가을과 겨울을 위한 새로운 만능 하이웨이스트 스커트, 프레피 플리츠 스커트, 골프 스커트", price:18300, ok:true, hide:false, url:"https://link.coupang.com/a/jFNQ3IJ2iq", img:"ootd52_n_1_3.jpg"},
        {name:"포플러앤씨 여성용 모모아비 반폴라 니트 P25WKN101402", price:23760, ok:true, hide:false, url:"https://link.coupang.com/a/jFNQ3sAWGq", img:"ootd52_n_1_4.jpg"}
      ]},
      { name: "베이지 더블 롱코트 그레이 플리츠 미니 흰 니삭스 블랙 로퍼 룩", imgs: ["ootd52_l2_1.jpg"], items: [
        {name:"착한구두 여성용 샌더슨 페니 레더 로퍼 LFLTR3e851", price:39900, ok:true, hide:false, url:"https://link.coupang.com/a/jFNQ6YaDts", img:"ootd52_n_2_1.jpg"},
        {name:"젬블링 테니스 플리츠 스커트", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/jFNQ6HyWL6", img:"ootd52_n_2_2.jpg"},
        {name:"Xiyuliman 여성용 더블 롱 코트", price:20090, ok:true, hide:false, url:"https://link.coupang.com/a/jFNQ3Y00Z2", img:"ootd52_n_2_3.jpg"},
        {name:"DADADA 여성 목폴라 세미크롭 꽈배기 니트티 케이블 여성긴팔니트티 터틀넥 스웨터", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jFNQ6w7ArY", img:"ootd52_n_2_4.jpg"},
        {name:"구냥씩 여성용 무지 반장목 니삭스", price:2900, ok:true, hide:false, url:"https://link.coupang.com/a/jFNQ6PtFCe", img:"ootd52_n_2_5.jpg"}
      ]},
      { name: "크림 양털 숏자켓 블랙 터틀넥 블랙 가죽 미니 블랙 니하이 부츠 룩", imgs: ["ootd52_l3_1.jpg"], items: [
        {name:"SONOVA 소노바 부드러운 무지 반폴라 니트 18컬러 여성 데일리 기본핏 쫀쫀한 신축성 슬림핏 이너 긴팔티", price:29800, ok:true, hide:false, url:"https://link.coupang.com/a/jFNQ9CCYXA", img:"ootd52_n_3_1.jpg"},
        {name:"모노소울 뮤이 5.5cm 싸이하이 롱부츠 쫀쫀 스웨이드 니하이 삭스 옆지퍼 부츠", price:39800, ok:true, hide:false, url:"https://link.coupang.com/a/jFNQ9WdiV2", img:"ootd52_n_3_2.jpg"},
        {name:"어썸풀 여성용 레오넬로 절개 라인 슬림 미니 스커트 A26FSK070911", price:26900, ok:true, hide:false, url:"https://link.coupang.com/a/jFNQ9NabzE", img:"ootd52_n_3_3.jpg"},
        {name:"여성 PU 재킷 A라인 스커트 겨울 아이보리색 양털 숏 자켓 퍼 상의", price:48640, ok:true, hide:false, url:"https://link.coupang.com/a/jFNQ67VA4q", img:"ootd52_n_3_4.jpg"}
      ]},
      { name: "버건디 롱코트 베이지 플리츠 미니 블랙 앵클부츠 룩", imgs: ["ootd52_l4_1.jpg"], items: [
        {name:"클래식 모직 플리츠 미니스커트 2553", price:13900, ok:true, hide:false, url:"https://link.coupang.com/a/jFNRcFQPxQ", img:"ootd52_n_4_1.jpg"},
        {name:"착한구두 나디아 미들힐 앵클부츠 BSSDS4b96100", price:37900, ok:true, hide:false, url:"https://link.coupang.com/a/jFNRcOQP2y", img:"ootd52_n_4_2.jpg"},
        {name:"엘라코닉 여성 캐시미어 울 핸드메이드 롱코트 겨울 울코트 버건디", price:118900, ok:true, hide:false, url:"https://link.coupang.com/a/jFNRachQaW", img:"ootd52_n_4_3.jpg"},
        {name:"Y.EDEN 멜로우 포근 라운드 니트", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/jFNRagEqiG", img:"ootd52_n_4_4.jpg"}
      ]},
      { name: "카키 파카 데님 미니 화이트 스니커즈 룩", imgs: ["ootd52_l5_1.jpg"], items: [
        {name:"제너럴아이디어 여성용 로우라이즈 컷팅 데님 미니스커트 WBE3L13504", price:33920, ok:true, hide:false, url:"https://link.coupang.com/a/jFNRdlzRFk", img:"ootd52_n_5_1.jpg"},
        {name:"더시럽 여성용 내추럴 루즈핏 스탠드넥 싱글 롱 야상 점퍼", price:35800, ok:true, hide:false, url:"https://link.coupang.com/a/jFNRc0hWUu", img:"ootd52_n_5_2.jpg"},
        {name:"에버라스트 남성 여성 스니커즈 캐주얼 로우컷 단화 운동화 레이시스 신발 EY 에드스타", price:34500, ok:true, hide:false, url:"https://link.coupang.com/a/jFNRfK5jxY", img:"ootd52_n_5_3.jpg"},
        {name:"몰토벨리노 로스엔젤리스 소프트 특양면 맨투맨N", price:23680, ok:true, hide:false, url:"https://link.coupang.com/a/jFNRc9zyxg", img:"ootd52_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD53",
    label: "OOTD 53",
    pov: "롯데 불빛 정원 앞에서 안 추운 척하며 사진 찍음",
    looks: [
      { name: "아이보리 니트 베이지 롱코트 블랙 체크 미니 브라운 롱부츠 룩", imgs: ["ootd53_l1_1.jpg"], items: [
        {name:"Y.EDEN 구름 포근 반목 니트", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jFMN7NQqbc", img:"ootd53_n_1_1.jpg"},
        {name:"ALLHAVE 여성 겨울 울 혼방 롱 코트", price:78800, ok:true, hide:false, url:"https://link.coupang.com/a/jFMN7ZoOQu", img:"ootd53_n_1_2.jpg"},
        {name:"샤일리 모직 체크 A라인 하이웨이스트 미니 스커트", price:15800, ok:true, hide:false, url:"https://link.coupang.com/a/jFMN79Hxca", img:"ootd53_n_1_3.jpg"},
        {name:"타니즈 데어 버클 투웨이 통굽 여성 롱 부츠", price:28900, ok:true, hide:false, url:"https://link.coupang.com/a/jFMN8lfVRs", img:"ootd53_n_1_4.jpg"}
      ]},
      { name: "블랙 니트 핑크 퍼 집업 자켓 아이보리 미니 블랙 로퍼 룩", imgs: ["ootd53_l2_1.jpg"], items: [
        {name:"SONOVA 소노바 부드러운 무지 반폴라 니트 18컬러 여성 데일리 기본핏 쫀쫀한 신축성 슬림핏 이너 긴팔티", price:29800, ok:true, hide:false, url:"https://link.coupang.com/a/jFMN8u75Vs", img:"ootd53_n_2_1.jpg"},
        {name:"더시럽 여성용 루즈핏 버니 포근 퍼 집업 자켓", price:36800, ok:true, hide:false, url:"https://link.coupang.com/a/jFMOaO6wmq", img:"ootd53_n_2_2.jpg"},
        {name:"[Bahn,3컬러] 어반 울 A라인 오피스룩 미니 스커트", price:21680, ok:true, hide:false, url:"https://link.coupang.com/a/jFMOaYyrjU", img:"ootd53_n_2_3.jpg"},
        {name:"착한구두 여성용 샌더슨 페니 레더 로퍼 LFLTR3e851", price:39900, ok:true, hide:false, url:"https://link.coupang.com/a/jFMObhoy4W", img:"ootd53_n_2_4.jpg"}
      ]},
      { name: "화이트 셔츠 블랙 니트 조끼 블랙 바이커 자켓 타탄 미니 블랙 앵클부츠 룩", imgs: ["ootd53_l3_1.jpg"], items: [
        {name:"루나걸 심플 베이직 셔츠", price:16760, ok:true, hide:false, url:"https://link.coupang.com/a/jFMObtlLlk", img:"ootd53_n_3_1.jpg"},
        {name:"바바 여성 브이넥 케이블 니트조끼 레이어드 베스트", price:12350, ok:true, hide:false, url:"https://link.coupang.com/a/jFMOdAL2zc", img:"ootd53_n_3_2.jpg"},
        {name:"여성용 소프트한 가죽 카라넥 라이더자켓 숏 자켓 PU자켓 Women's Jacket", price:8800, ok:true, hide:false, url:"https://link.coupang.com/a/jFMOdKXyrQ", img:"ootd53_n_3_3.jpg"},
        {name:"[Bahn,3컬러] 레트로 타탄 체크 미니 스커트", price:15800, ok:true, hide:false, url:"https://link.coupang.com/a/jFMOdXliZU", img:"ootd53_n_3_4.jpg"},
        {name:"착한구두 나디아 미들힐 앵클부츠 BSSDS4b96100", price:37900, ok:true, hide:false, url:"https://link.coupang.com/a/jFMOd53Imy", img:"ootd53_n_3_5.jpg"}
      ]},
      { name: "모카 니트 베이지 양털 테디 자켓 진밤색 플리츠 미니 브라운 앵클부츠 룩", imgs: ["ootd53_l4_1.jpg"], items: [
        {name:"디커스텀 여성용 라운드넥 니트 티셔츠", price:15890, ok:true, hide:false, url:"https://link.coupang.com/a/jFMOehuPeu", img:"ootd53_n_4_1.jpg"},
        {name:"여성 양털 무스탕 코트 겨울 페이크 퍼 아우터 루즈핏 도톰한 보온성 데일리 캐주얼 오버핏", price:56800, ok:true, hide:false, url:"https://link.coupang.com/a/jFMOgwRR6a", img:"ootd53_n_4_2.jpg"},
        {name:"여성 모헤어 플리츠 반신형 가을 하이웨이스트 미니스커트 아이보리 컬러로 슬림핏 5부 스커트", price:31370, ok:true, hide:false, url:"https://link.coupang.com/a/jFMOgFiGkK", img:"ootd53_n_4_3.jpg"},
        {name:"올리 소가죽 양모 앵클부츠 3cm", price:35900, ok:true, hide:false, url:"https://link.coupang.com/a/jFMOgOW2KW", img:"ootd53_n_4_4.jpg"}
      ]},
      { name: "화이트 보우 가디건 블랙 숏패딩 데님 미니 화이트 스니커즈 룩", imgs: ["ootd53_l5_1.jpg"], items: [
        {name:"파라다이소 여성용 가을 니트 레이지 스타일 가디건", price:26520, ok:true, hide:false, url:"https://link.coupang.com/a/jFMOg9FLfF", img:"ootd53_n_5_1.jpg"},
        {name:"루미아드 여성 집업 자켓 숏 패딩", price:30380, ok:true, hide:false, url:"https://link.coupang.com/a/jFMOjiNDfU", img:"ootd53_n_5_2.jpg"},
        {name:"제너럴아이디어 여성용 로우라이즈 컷팅 데님 미니스커트 WBE3L13504", price:33920, ok:true, hide:false, url:"https://link.coupang.com/a/jFMOjsDKwe", img:"ootd53_n_5_3.jpg"},
        {name:"에버라스트 남성 여성 스니커즈 캐주얼 로우컷 단화 운동화 레이시스 신발 EY 에드스타", price:34500, ok:true, hide:false, url:"https://link.coupang.com/a/jFMOjDsygm", img:"ootd53_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD54",
    label: "OOTD 54",
    pov: "광화문 마켓 트리 앞인데 이 치마 입고 올 날씨 맞나?",
    looks: [
      { name: "아이보리 부클 퍼 숏자켓 화이트 하프넥 카멜 플리츠 미니 블랙 앵클부츠 룩", imgs: ["ootd54_l1_1.jpg"], items: [
        {name:"슈즈앤 폭스나인 여성용 포인트 장식 앵클부츠 sn547", price:15990, ok:true, hide:false, url:"https://link.coupang.com/a/jHsEFRFvIy", img:"ootd54_n_1_1.jpg"},
        {name:"페이퍼먼츠 스완 A라인 플리츠 미니 스커트 11294", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jHsEFGHKOO", img:"ootd54_n_1_2.jpg"},
        {name:"라뷰드 페이크 퍼 부클 카라 숏자켓", price:24500, ok:true, hide:false, url:"https://link.coupang.com/a/jHsEFnq4L6", img:"ootd54_n_1_3.jpg"},
        {name:"가을 겨울 따뜻한 여성 반목 니트 하프넥 긴팔 데일리 베이직 모크넥니트", price:21800, ok:true, hide:false, url:"https://link.coupang.com/a/jHsEFwFb5M", img:"ootd54_n_1_4.jpg"}
      ]},
      { name: "블랙 숏패딩 레드 케이블 니트 그레이 플리츠 미니 블랙 첼시 부츠 룩", imgs: ["ootd54_l2_1.jpg"], items: [
        {name:"레트로무드 여성용 첼시 앵클 부츠 RW-4308", price:43900, ok:true, hide:false, url:"https://link.coupang.com/a/jHsEI2E7Zk", img:"ootd54_n_2_1.jpg"},
        {name:"루미아드 여성 집업 자켓 숏 패딩", price:30380, ok:true, hide:false, url:"https://link.coupang.com/a/jHsEF0zFVk", img:"ootd54_n_2_2.jpg"},
        {name:"COSYEVNO 여성용 미니스커트 가을 겨울 빈티지 울 플리츠 스커트 A라인 스커트", price:32600, ok:true, hide:false, url:"https://link.coupang.com/a/jHsEISiB9o", img:"ootd54_n_2_3.jpg"},
        {name:"아이니 여성 케이블 라운드 도톰 니트 스웨터", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jHsEIG0sq4", img:"ootd54_n_2_4.jpg"}
      ]},
      { name: "브라운 코듀로이 패딩 숏자켓 크림 터틀넥 라이트블루 데님 미니 화이트 니삭스 화이트 스니커즈 룩", imgs: ["ootd54_l3_1.jpg"], items: [
        {name:"[토바] 코듀로이 패딩 숏자켓 하이넥 오버핏 겨울 아우터 따뜻한 기본점퍼 캐주얼룩 TVC116", price:29900, ok:true, hide:false, url:"https://link.coupang.com/a/jHsEJcZhQq", img:"ootd54_n_3_1.jpg"},
        {name:"더시럽 여성용 로열 소프트 터치 슬림핏 골지 터틀넥 긴팔 니트", price:21800, ok:true, hide:false, url:"https://link.coupang.com/a/jHsEJoeDSe", img:"ootd54_n_3_2.jpg"},
        {name:"여성 쿨톤 포인트 차분한 워싱 데님 미니 스커트 라이트블루 1P A라인", price:37430, ok:true, hide:false, url:"https://link.coupang.com/a/jHsELMj56y", img:"ootd54_n_3_3.jpg"},
        {name:"구냥씩 여성용 무지 반장목 니삭스", price:2900, ok:true, hide:false, url:"https://link.coupang.com/a/jHsELYq0po", img:"ootd54_n_3_4.jpg"},
        {name:"어바웃슈 여성용 로우탑 가벼운 스니커스 TSP1131", price:8850, ok:true, hide:false, url:"https://link.coupang.com/a/jHsEL4L1yK", img:"ootd54_n_3_5.jpg"}
      ]},
      { name: "차콜 롱 가디건 화이트 셔츠 블랙 울 미니 블랙 로퍼 룩", imgs: ["ootd54_l4_1.jpg"], items: [
        {name:"착한구두 여성용 샌더슨 페니 레더 로퍼 LFLTR3e851", price:39900, ok:true, hide:false, url:"https://link.coupang.com/a/jHsEPeDfjg", img:"ootd54_n_4_1.jpg"},
        {name:"[Bahn,3컬러] 어반 울 A라인 오피스룩 미니 스커트", price:24780, ok:true, hide:false, url:"https://link.coupang.com/a/jHsEO1NuX6", img:"ootd54_n_4_2.jpg"},
        {name:"KDNC 여성 니트 가디건 롱가디건 루즈핏 빅사이즈 스웨터 코트", price:29800, ok:true, hide:false, url:"https://link.coupang.com/a/jHsEMd4ZmC", img:"ootd54_n_4_3.jpg"},
        {name:"셀러크루 여성 스판 오피스 셔츠 블라우스 데일리 출근룩 S- L", price:26400, ok:true, hide:false, url:"https://link.coupang.com/a/jHsEMmm9CK", img:"ootd54_n_4_4.jpg"}
      ]},
      { name: "아이보리 롱패딩 블랙 하프넥 그레이 글렌체크 미니 베이지 양털 부츠 룩", imgs: ["ootd54_l5_1.jpg"], items: [
        {name:"트리샤 여성용 타미나 천연가죽 천연양모 통굽 미니 어그 털부츠 UG-K381", price:38200, ok:true, hide:false, url:"https://link.coupang.com/a/jHsESqLf6i", img:"ootd54_n_5_1.jpg"},
        {name:"Y.EDEN 구름 포근 반목 니트", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jHsEPE654C", img:"ootd54_n_5_2.jpg"},
        {name:"시크블랙 어추머 글렌 체크 맞주름 플리츠 미니 스커트 cpsk6836k4a", price:20830, ok:true, hide:false, url:"https://link.coupang.com/a/jHtKP02NwG", img:"ootd54_n_5_3.jpg"},
        {name:"Vigik 여성 가을 겨울 캐주얼 슬림핏 데일리룩 스텐드넥 후드 집업 허리 스트랩 방풍 보온 누빔 웰톤 롱 패딩 아우터", price:31000, ok:true, hide:false, url:"https://link.coupang.com/a/jHuex92bxQ", img:"ootd54_n_5_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD55",
    label: "OOTD 55",
    pov: "호텔 로비 트리 앞에서 숙박객인 척 사진 찍을 때",
    looks: [
      { name: "화이트 리본 블라우스 연핑크 카디건 크림 트위드 자켓 블랙 플리츠 미니 메리제인 룩", imgs: ["ootd55_l1_1.jpg"], items: [
        {name:"케익 왕리본 하객룩 페미닌 고급 쉬폰 블라우스 S93", price:68900, ok:true, hide:false, url:"https://link.coupang.com/a/jHtB8K92LA", img:"ootd55_n_1_1.jpg"},
        {name:"페이퍼먼츠 여성용 소브 단추 라운드 보솜 니트 가디건 15771", price:29610, ok:true, hide:false, url:"https://link.coupang.com/a/jHtB8RvONM", img:"ootd55_n_1_2.jpg"},
        {name:"라운드 트위드 자켓 봄 가을 노카라 포켓 여성 하객룩", price:42500, ok:true, hide:false, url:"https://link.coupang.com/a/jHtB88PlJI", img:"ootd55_n_1_3.jpg"},
        {name:"르샵 핀턱 플리츠 밴딩 미니 스커트 DP4WH002A", price:14790, ok:true, hide:false, url:"https://link.coupang.com/a/jHtB9eOYgK", img:"ootd55_n_1_4.jpg"},
        {name:"디아망 스티치 소프트 레더 메리제인 플랫", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/jHtB9ps5eK", img:"ootd55_n_1_5.jpg"}
      ]},
      { name: "레드 하프넥 블랙 벨트 하프코트 블랙 A라인 미니 스타킹 앵클부츠 룩", imgs: ["ootd55_l2_1.jpg"], items: [
        {name:"더시럽 여성용 모던 숄더버튼 하프넥 슬림 니트", price:23800, ok:true, hide:false, url:"https://link.coupang.com/a/jHtCb8KBVY", img:"ootd55_n_2_1.jpg"},
        {name:"미스손 여자 가을겨울 모직코트 벨트 하프코트 스탠드카라 루즈핏 포켓 데일리 울코트 MQ26CX1510", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jHtCckcpqv", img:"ootd55_n_2_2.jpg"},
        {name:"[Bahn,3컬러] 어반 울 A라인 오피스룩 미니 스커트", price:24780, ok:true, hide:false, url:"https://link.coupang.com/a/jHtCcttkqG", img:"ootd55_n_2_3.jpg"},
        {name:"슈즈앤 폭스나인 여성용 포인트 장식 앵클부츠 sn547", price:15990, ok:true, hide:false, url:"https://link.coupang.com/a/jHtCcFcI3g", img:"ootd55_n_2_4.jpg"}
      ]},
      { name: "화이트 티 그레이 니트 조끼 차콜 블레이저 연청 데님 미니 스니커즈 룩", imgs: ["ootd55_l3_1.jpg"], items: [
        {name:"허블리 여성 슬림 베이직 면 스판 유넥 긴팔 티셔츠 LT", price:10000, ok:true, hide:false, url:"https://link.coupang.com/a/jHtCfmXEVo", img:"ootd55_n_3_1.jpg"},
        {name:"셀러크루 여성 브이넥 니트조끼 간절기 레이어드 베스트", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jHtCfvWYNw", img:"ootd55_n_3_2.jpg"},
        {name:"미쏘 여성용 테일러드 세미 오버핏 자켓 MIWJKGTB02", price:39920, ok:true, hide:false, url:"https://link.coupang.com/a/jHtCfFMla0", img:"ootd55_n_3_3.jpg"},
        {name:"여성 쿨톤 포인트 차분한 워싱 데님 미니 스커트 라이트블루 1P A라인", price:37430, ok:true, hide:false, url:"https://link.coupang.com/a/jHtCfOMlFI", img:"ootd55_n_3_4.jpg"},
        {name:"어바웃슈 여성용 로우탑 가벼운 스니커스 TSP1131", price:8850, ok:true, hide:false, url:"https://link.coupang.com/a/jHtCiBD3S0", img:"ootd55_n_3_5.jpg"}
      ]},
      { name: "차콜 니트 미니원피스 아이보리 페이크퍼 숏코트 블랙 니하이 부츠 룩", imgs: ["ootd55_l4_1.jpg"], items: [
        {name:"제이유미 여성 반목 긴팔 허리라인을 잡아주는 무지 니트 미니 원피스", price:37260, ok:true, hide:false, url:"https://link.coupang.com/a/jHtCiLNO44", img:"ootd55_n_4_1.jpg"},
        {name:"여성 아이보리 페이크퍼 자켓 루즈핏 숏 보온 인조퍼 코트 겨울 아우터 TS1018", price:29500, ok:true, hide:false, url:"https://link.coupang.com/a/jHtCiYlYia", img:"ootd55_n_4_2.jpg"},
        {name:"모노소울 뮤이 5.5cm 싸이하이 롱부츠 쫀쫀 스웨이드 니하이 삭스 옆지퍼 부츠", price:39800, ok:true, hide:false, url:"https://link.coupang.com/a/jHtCi46xVs", img:"ootd55_n_4_3.jpg"}
      ]},
      { name: "라벤더 니트 화이트 티 크림 숏패딩 다크그레이 플리츠 미니 로퍼 룩", imgs: ["ootd55_l5_1.jpg"], items: [
        {name:"샤일리 여성 라운드넥 루즈핏 니트 스웨터", price:21800, ok:true, hide:false, url:"https://link.coupang.com/a/jHtCjgeHue", img:"ootd55_n_5_1.jpg"},
        {name:"라라온 여성용 슬림핏 기본 라운드넥 긴팔 무지 티셔츠 TSP2867", price:6900, ok:true, hide:false, url:"https://link.coupang.com/a/jHtClJ5hZc", img:"ootd55_n_5_2.jpg"},
        {name:"[루엘라]여성 파스텔 글로시 크롭 숏패딩", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jHtClU5Qzs", img:"ootd55_n_5_3.jpg"},
        {name:"COSYEVNO 여성용 미니스커트 가을 겨울 빈티지 울 플리츠 스커트 A라인 스커트", price:32600, ok:true, hide:false, url:"https://link.coupang.com/a/jHtCl8uNaK", img:"ootd55_n_5_4.jpg"},
        {name:"착한구두 여성용 샌더슨 페니 레더 로퍼 LFLTR3e851", price:39900, ok:true, hide:false, url:"https://link.coupang.com/a/jHtCmuRiXA", img:"ootd55_n_5_5.jpg"}
      ]}
    ]
  }
];
