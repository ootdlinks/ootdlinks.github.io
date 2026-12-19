// 야르(yaar.ootd, 슬롯 nocturne) 코디 데이터. 파트너스 채널 ID yaarootd. 새 편 label은 OOTD 01, OOTD 02 … (2026-11-13 OOTD 01 추가).
// (옛 설명) 서아 채널 코디 데이터. 에피소드 추가: EPISODES 배열 끝에 객체를 넣는다.
// 상품: P(이름, 가격, productId, itemId, vendorItemId, 이미지파일명(img/nocturne/ 안), ok)  ok=true는 색상·사이즈 확인 후에만
// 룩 사진: IMGS 에 넣고 img/nocturne/ 폴더에 파일을 올린다.
const IMGS = {};
const PLINK = {};   // "쿠팡 긴 주소": "https://link.coupang.com/a/..."  (이 채널 ID로 만든 파트너스 링크)
const P = (name, price, id, item, vendor, img, ok, hide) => {
  const long = "https://www.coupang.com/vp/products/" + id + "?itemId=" + item + "&vendorItemId=" + vendor;
  return { name, price, ok, hide: !!hide, url: PLINK[long] || long, img };
};
const EPISODES = [
{
    tab: "OOTD01",
    label: "OOTD 01",
    pov: "검은 옷밖에 없는데 오늘도 입을 게 없는 나",
    looks: [
      { name: "블랙 레더 재킷 룩", imgs: ["noc1_l1_1.jpg"], items: [
        {name:"블랙 슬림핏 크롭 가죽 라이더 자켓", price:30240, ok:true, hide:false, url:"https://link.coupang.com/a/iEgxBW0XNk", img:"noc1_lj1.jpg"},
        {name:"블랙 슬림핏 U넥 골지 니트 긴팔 이너", price:26800, ok:true, hide:false, url:"https://link.coupang.com/a/iEgGJfWX9g", img:"noc1_rib6.jpg"},
        {name:"블랙 하이웨이스트 PU 가죽 A라인 미니스커트", price:19480, ok:true, hide:false, url:"https://link.coupang.com/a/iEgxB2OlEq", img:"noc1_lmini.jpg"},
        {name:"블랙 광택 통굽 청키힐 앵클부츠", price:22700, ok:true, hide:false, url:"https://link.coupang.com/a/iEgxCaSkPk", img:"noc1_boot.jpg"}
      ]},
      { name: "차콜 블레이저 룩", imgs: ["noc1_l2_1.jpg"], items: [
        {name:"차콜 그레이 싱글버튼 블레이저 자켓", price:27800, ok:true, hide:false, url:"https://link.coupang.com/a/iEgxCmhgm4", img:"noc1_blazer9.jpg"},
        {name:"화이트 스판 슬림 셔츠 블라우스", price:26400, ok:true, hide:false, url:"https://link.coupang.com/a/iEgxCrM256", img:"noc1_wshirt2.jpg"},
        {name:"블랙 밴딩 플리츠 미니스커트", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/iEgxCw02Ym", img:"noc1_pleat5.jpg"},
        {name:"블랙 골지 오버니삭스 2족 세트", price:9990, ok:true, hide:false, url:"https://link.coupang.com/a/iEgxCCzN2y", img:"noc1_knsock5.jpg"},
        {name:"블랙 인조가죽 롱부츠 3.5cm", price:65000, ok:true, hide:false, url:"https://link.coupang.com/a/iEgxCH5o2S", img:"noc1_lboot5.jpg"}
      ]},
      { name: "버건디 벨벳 재킷 룩", imgs: ["noc1_l3_1.jpg"], items: [
        {name:"버건디 벨벳 집업 크롭 자켓", price:17500, ok:true, hide:false, url:"https://link.coupang.com/a/iEgxFvdmc8", img:"noc1_velv1.jpg"},
        {name:"블랙 슬림핏 U넥 골지 니트 긴팔 이너", price:26800, ok:true, hide:false, url:"https://link.coupang.com/a/iEgGJfWX9g", img:"noc1_rib6.jpg"},
        {name:"블랙 밴딩 플리츠 미니스커트", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/iEgxCw02Ym", img:"noc1_pleat5.jpg"},
        {name:"블랙 슬림핏 스판 앵클부츠", price:42800, ok:true, hide:false, url:"https://link.coupang.com/a/iEgxFBfgsK", img:"noc1_ankle.jpg"}
      ]},
      { name: "차콜 가디건 룩", imgs: ["noc1_l4_1.jpg"], items: [
        {name:"그레이 라운드넥 오픈 니트 가디건", price:17150, ok:true, hide:false, url:"https://link.coupang.com/a/iEgxFHTrH2", img:"noc1_cardi9.jpg"},
        {name:"화이트 스퀘어넥 골지 나시", price:11800, ok:true, hide:false, url:"https://link.coupang.com/a/iEgxFNnGxg", img:"noc1_tank4.jpg"},
        {name:"블랙 밴딩 플리츠 미니스커트", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/iEgxCw02Ym", img:"noc1_pleat5.jpg"},
        {name:"블랙 골지 니하이 오버니삭스", price:7900, ok:true, hide:false, url:"https://link.coupang.com/a/iEgxFTHbUW", img:"noc1_thigh9.jpg"},
        {name:"블랙 에나멜 통굽 페니 로퍼", price:48850, ok:true, hide:false, url:"https://link.coupang.com/a/iEgxFZMaT6", img:"noc1_loaf3.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD02",
    label: "OOTD 02",
    pov: "올블랙인데 4벌 다 분위기 달라서 기강잡는 코디",
    looks: [
      { name: "블랙 테일러드 고딕 출근 룩", imgs: ["ootd2d_l1_1.jpg"], items: [
        {name:"블랙 싱글버튼 테일러드 자켓", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0ea6ki4", img:"ootd2d_n_1_1.jpg"},
        {name:"화이트 리본타이 시폰 블라우스", price:22000, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0eirzP2", img:"ootd2d_n_1_2.jpg"},
        {name:"블랙 H라인 스판 스커트", price:13900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0enAF1U", img:"ootd2d_n_1_3.jpg"},
        {name:"블랙 니하이 롱부츠", price:47880, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0etHGKG", img:"ootd2d_n_1_4.jpg"}
      ]},
      { name: "버건디 벨벳 디너 룩", imgs: ["ootd2d_l2_1.jpg"], items: [
        {name:"버건디 브이넥 크롭 가디건", price:17310, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0ez3LX3", img:"ootd2d_n_2_1.jpg"},
        {name:"블랙 골지 슬림핏 이너", price:26800, ok:true, hide:true, url:"https://link.coupang.com/a/iFo6ZPG03U", img:"ootd2d_n_2_2.jpg"},
        {name:"블랙 레더 하이웨이스트 미니스커트", price:19480, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0eHKcgu", img:"ootd2d_n_2_3.jpg"},
        {name:"블랙 골지 오버니삭스", price:9990, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0eNzBRc", img:"ootd2d_n_2_4.jpg"},
        {name:"블랙 5cm 앵클부츠", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0eSNiyi", img:"ootd2d_n_2_5.jpg"}
      ]},
      { name: "블랙 하프코트 겨울 룩", imgs: ["ootd2d_l3_1.jpg"], items: [
        {name:"블랙 울 블렌드 핸드메이드 하프코트", price:39000, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0eXS0Ps", img:"ootd2d_n_3_1.jpg"},
        {name:"차콜 세미하이넥 슬림핏 이너", price:15800, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0hGMldQ", img:"ootd2d_n_3_2.jpg"},
        {name:"블랙 와이드 슬랙스", price:17720, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0hNuR3s", img:"ootd2d_n_3_3.jpg"},
        {name:"블랙 첼시 앵클부츠", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0hThK0G", img:"ootd2d_n_3_4.jpg"}
      ]},
      { name: "딥퍼플 가디건 룩", imgs: ["ootd2d_l4_1.jpg"], items: [
        {name:"퍼플 딥브이넥 크롭 니트 가디건", price:29900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0hX5R9M", img:"ootd2d_n_4_1.jpg"},
        {name:"블랙 모직 플리츠 미니스커트", price:13900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0h4nmRU", img:"ootd2d_n_4_2.jpg"},
        {name:"블랙 에나멜 통굽 로퍼", price:14870, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0h9DAcu", img:"ootd2d_n_4_3.jpg"},
        {name:"블랙 골지 오버니삭스", price:9990, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0eNzBRc", img:"ootd2d_n_4_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD03",
    label: "OOTD 03",
    pov: "검은 옷에 레이스 하나 더했더니 밤거리 고스 여주 됨",
    looks: [
      { name: "레더 재킷 레이스 룩", imgs: ["ootd3y_l1_1.jpg"], items: [
        {name:"크롭 레더 라이더 재킷", price:34800, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0ie8R1E", img:"ootd3y_n_1_1.jpg"},
        {name:"레이스 브이넥 캐미솔", price:12920, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0ikNMyW", img:"ootd3y_n_1_2.jpg"},
        {name:"하이웨이스트 PU 레더 스커트", price:19480, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0iqv40W", img:"ootd3y_n_1_3.jpg"},
        {name:"버클 라이더 롱부츠", price:34900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0ivc55o", img:"ootd3y_n_1_4.jpg"}
      ]},
      { name: "블루종 플리츠 니삭스 룩", imgs: ["ootd3y_l2_1.jpg"], items: [
        {name:"오버핏 블루종 점퍼", price:34840, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0lrfOKG", img:"ootd3y_n_2_1.jpg"},
        {name:"레이스 골지 캐미솔", price:17000, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0lwylVY", img:"ootd3y_n_2_2.jpg"},
        {name:"모직 플리츠 미니스커트", price:13900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0lBcQmW", img:"ootd3y_n_2_3.jpg"},
        {name:"클래식 니삭스", price:9800, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0lG9l2i", img:"ootd3y_n_2_4.jpg"},
        {name:"레이스업 청키 워커 부츠", price:20900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0lNAhJQ", img:"ootd3y_n_2_5.jpg"}
      ]},
      { name: "오프숄더 벨벳 롱스커트 룩", imgs: ["ootd3y_l3_1.jpg"], items: [
        {name:"오프숄더 크롭 긴팔 탑", price:20100, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0lTDHK8", img:"ootd3y_n_3_1.jpg"},
        {name:"벨벳 레이스 캉캉 롱스커트", price:20200, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0lZVctg", img:"ootd3y_n_3_2.jpg"},
        {name:"옆지퍼 레이스업 청키 워커 앵클부츠", price:15200, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0l52db2", img:"ootd3y_n_3_3.jpg"}
      ]},
      { name: "볼레로 카고 룩", imgs: ["ootd3y_l4_1.jpg"], items: [
        {name:"크롭 볼레로 가디건", price:18810, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0mcoipo", img:"ootd3y_n_4_1.jpg"},
        {name:"레이스 브이넥 캐미솔", price:12920, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0ikNMyW", img:"ootd3y_n_4_2.jpg"},
        {name:"블랙 청키 레이스업 운동화", price:24860, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0mgUOqq", img:"ootd3y_n_4_3.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD04",
    label: "OOTD 04",
    pov: "밤에만 폼 미치는 올블랙 코디 입고 퇴근한 나",
    looks: [
      { name: "퍼 숏 재킷 레더 미니 룩", imgs: ["ootd4y_l1_1.jpg"], items: [
        {name:"양털 후리스 크롭 후드 집업", price:68370, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0o7tjky", img:"ootd4y_n_1_1.jpg"},
        {name:"하이넥 더블집업 크롭 니트", price:18850, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0peBBqS", img:"ootd4y_n_1_2.jpg"},
        {name:"하이웨이스트 PU 레더 미니스커트", price:20250, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0pkq01A", img:"ootd4y_n_1_3.jpg"},
        {name:"스웨이드 리본 니하이 롱부츠", price:21780, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0pqvu6S", img:"ootd4y_n_1_4.jpg"}
      ]},
      { name: "그레이 후드집업 데님 쇼츠 룩", imgs: ["ootd4y_l2_1.jpg"], items: [
        {name:"오버핏 후드집업", price:30700, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0puKpZQ", img:"ootd4y_n_2_1.jpg"},
        {name:"레이스 브이넥 캐미솔", price:12920, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0pzTwbI", img:"ootd4y_n_2_2.jpg"},
        {name:"하이웨이스트 블랙 데님 숏팬츠", price:18740, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0pFrkEm", img:"ootd4y_n_2_3.jpg"},
        {name:"니트 레그워머", price:8300, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0pLedBA", img:"ootd4y_n_2_4.jpg"},
        {name:"청키 레이스업 운동화", price:24860, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0pPKJCC", img:"ootd4y_n_2_5.jpg"}
      ]},
      { name: "벨티드 트렌치 플레어 미니 룩", imgs: ["ootd4y_l3_1.jpg"], items: [
        {name:"블랙 벨트 숏 트렌치", price:29360, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0pVbqWy", img:"ootd4y_n_3_1.jpg"},
        {name:"크롭 기모 폴라티", price:35440, ok:true, hide:true, url:"https://link.coupang.com/a/iGDfCeiWHc", img:"ootd4y_n_3_2.jpg"},
        {name:"레이어드 플레어 미니스커트", price:18220, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0sDbD52", img:"ootd4y_n_3_3.jpg"},
        {name:"청키 플랫폼 페니 로퍼", price:37000, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0sJbxF6", img:"ootd4y_n_3_4.jpg"}
      ]},
      { name: "크롭 가디건 슬립 원피스 룩", imgs: ["ootd4y_l4_1.jpg"], items: [
        {name:"브이넥 숏 니트 가디건", price:15300, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0sNAXCu", img:"ootd4y_n_4_1.jpg"},
        {name:"레이스 새틴 슬립 캐미솔", price:20580, ok:true, hide:true, url:"https://link.coupang.com/a/iGDfvPxfie", img:"ootd4y_n_4_2.jpg"},
        {name:"벨트 버클 웨스턴 부츠", price:37410, ok:true, hide:true, url:"https://link.coupang.com/a/iGDfvUvCzQ", img:"ootd4y_n_4_3.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD05",
    label: "OOTD 05",
    pov: "블프 시즌 장바구니 털고 퇴근길에 바로 입고 나감",
    looks: [
      { name: "유광 푸퍼 레더 미니 룩", imgs: ["ootd5y_l1_1.jpg"], items: [
        {name:"블랙 유광 크롭 숏패딩", price:40910, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0sXmeoC", img:"ootd5y_n_1_1.jpg"},
        {name:"블랙 골지 터틀넥 니트", price:19600, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0s2JxNQ", img:"ootd5y_n_1_2.jpg"},
        {name:"블랙 레더 기모 A라인 미니스커트", price:20900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0s8jF7c", img:"ootd5y_n_1_3.jpg"},
        {name:"블랙 스판 니하이 롱부츠", price:37880, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0tdfLGe", img:"ootd5y_n_1_4.jpg"}
      ]},
      { name: "블랙 라이더 와이드 슬랙스 룩", imgs: ["ootd5y_l2_1.jpg"], items: [
        {name:"블랙 PU 라이더 자켓", price:35770, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0v0iaFE", img:"ootd5y_n_2_1.jpg"},
        {name:"블랙 골지 하이넥 니트", price:16960, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0v6lAGW", img:"ootd5y_n_2_2.jpg"},
        {name:"블랙 기모 와이드 슬랙스", price:12900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0wbc5KK", img:"ootd5y_n_2_3.jpg"},
        {name:"블랙 통굽 로퍼", price:49000, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0wgti5k", img:"ootd5y_n_2_4.jpg"}
      ]},
      { name: "롱코트 플리츠 롱스커트 룩", imgs: ["ootd5y_l3_1.jpg"], items: [
        {name:"블랙 울 롱코트", price:17010, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0wm6ZqK", img:"ootd5y_n_3_1.jpg"},
        {name:"블랙 반목 골지 니트", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0wrlUjI", img:"ootd5y_n_3_2.jpg"},
        {name:"블랙 기모 플리츠 롱스커트", price:27500, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0wyLNx6", img:"ootd5y_n_3_3.jpg"},
        {name:"블랙 털 7cm 통굽 앵클부츠", price:44900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0wDKpKC", img:"ootd5y_n_3_4.jpg"}
      ]},
      { name: "시어링 보머 카고 룩", imgs: ["ootd5y_l4_1.jpg"], items: [
        {name:"블랙 시어링 카라 가죽 보머", price:22400, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0wJxiHQ", img:"ootd5y_n_4_1.jpg"},
        {name:"블랙 하이넥 골지 니트", price:21730, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0wN3OIS", img:"ootd5y_n_4_2.jpg"},
        {name:"블랙 기모 와이드 카고 팬츠", price:19500, ok:true, hide:true, url:"https://link.coupang.com/a/iJjghVLztA", img:"ootd5y_n_4_3.jpg"},
        {name:"블랙 통굽 가죽 앵클부츠", price:22590, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0zDtU6K", img:"ootd5y_n_4_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD06",
    label: "OOTD 06",
    pov: "거울 앞에서 열 번 갈아입다 약속에 늦음",
    looks: [
      { name: "레드 가디건 브라운 플리츠 룩", imgs: ["ootd6y_l2_1.jpg"], items: [
        {name:"아이보리 미니 바게트백", price:14900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0zJLpOS", img:"ootd6y_n_2_1.jpg"},
        {name:"레드 브이넥 크롭 니트 가디건", price:17310, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0ez3LX3", img:"ootd6y_n_2_2.jpg"},
        {name:"블랙 더블버클 메리제인 로퍼", price:17640, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0zP91FI", img:"ootd6y_n_2_3.jpg"},
        {name:"브라운 모직 플리츠 미니스커트", price:13900, ok:true, hide:false, url:"https://link.coupang.com/a/iXvksM5Xyu", img:"ootd6y_n_2_4.jpg"},
        {name:"화이트 골지 오버니삭스", price:9990, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0eNzBRc", img:"ootd6y_n_2_5.jpg"},
        {name:"블랙 슬림 목폴라 이너", price:21900, ok:true, hide:true, url:"https://link.coupang.com/a/iGiTLnXCSa", img:"ootd6y_n_2_6.jpg"}
      ]},
      { name: "올블랙 레더 라이더 룩", imgs: ["ootd6y_l1_1.jpg"], items: [
        {name:"블랙 체인 미니 크로스백", price:24350, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0zYueJw", img:"ootd6y_n_1_1.jpg"},
        {name:"블랙 스판 니하이 롱부츠", price:39830, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0z3UV3s", img:"ootd6y_n_1_2.jpg"},
        {name:"블랙 하이넥 골지 니트 탑", price:21730, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0wN3OIS", img:"ootd6y_n_1_3.jpg"},
        {name:"블랙 PU 라이더 자켓", price:45770, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0v0iaFE", img:"ootd6y_n_1_4.jpg"},
        {name:"블랙 레더 트임 미니스커트", price:19480, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0z72KRM", img:"ootd6y_n_1_5.jpg"}
      ]},
      { name: "블랙 롱코트 머플러 룩", imgs: ["ootd6y_l3_1.jpg"], items: [
        {name:"블랙 털 7cm 통굽 앵클부츠", price:44900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0wDKpKC", img:"ootd6y_n_3_1.jpg"},
        {name:"블랙 울 롱코트", price:27010, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0wm6ZqK", img:"ootd6y_n_3_2.jpg"},
        {name:"브라운 반목 골지 니트", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0wrlUjI", img:"ootd6y_n_3_3.jpg"},
        {name:"그레이 울혼방 대형 머플러", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0Ad7eW4", img:"ootd6y_n_3_4.jpg"},
        {name:"블랙 기모 플리츠 롱스커트", price:27500, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0wyLNx6", img:"ootd6y_n_3_5.jpg"}
      ]},
      { name: "그레이 후드집업 레이스 캐미 룩", imgs: ["ootd6y_l4_1.jpg"], items: [
        {name:"화이트 레이스 브이넥 캐미솔", price:12920, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0pzTwbI", img:"ootd6y_n_4_1.jpg"},
        {name:"그레이 오버핏 후드집업", price:30700, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0puKpZQ", img:"ootd6y_n_4_2.jpg"},
        {name:"블랙 하이웨이스트 데님 숏팬츠", price:18740, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0pFrkEm", img:"ootd6y_n_4_3.jpg"},
        {name:"블랙 청키 키높이 스니커즈", price:24860, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0pPKJCC", img:"ootd6y_n_4_4.jpg"},
        {name:"블랙 니트 레그워머", price:7900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0pLedBA", img:"ootd6y_n_4_5.jpg"}
      ]},
      { name: "새틴 슬립 숏 가디건 데님 룩", imgs: ["ootd6y_l5_1.jpg"], items: [
        {name:"블랙 웨스턴 버클 롱부츠", price:37410, ok:true, hide:true, url:"https://link.coupang.com/a/iGDfvUvCzQ", img:"ootd6y_n_5_1.jpg"},
        {name:"블랙 브이넥 슬림 숏 니트 가디건", price:15300, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0sNAXCu", img:"ootd6y_n_5_2.jpg"},
        {name:"라이트 와이드 데님 롱팬츠", price:17440, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0AjcXee", img:"ootd6y_n_5_3.jpg"},
        {name:"진주 목걸이", price:5400, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0CWB3Rs", img:"ootd6y_n_5_4.jpg"},
        {name:"블랙 레이스 새틴 슬립 캐미솔", price:20580, ok:true, hide:true, url:"https://link.coupang.com/a/iGDfvPxfie", img:"ootd6y_n_5_5.jpg"}
      ]},
      { name: "트위드 자켓 체크 플리츠 룩", imgs: ["ootd6y_l6_1.jpg"], items: [
        {name:"프릴넥 리본 블라우스", price:29900, ok:true, hide:true, url:"https://link.coupang.com/a/iGiTDndBfg", img:"ootd6y_n_6_1.jpg"},
        {name:"소프트 레더 메리제인 플랫", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0C6EVLE", img:"ootd6y_n_6_2.jpg"},
        {name:"체크 플리츠 미니스커트", price:23640, ok:true, hide:true, url:"https://link.coupang.com/a/iGiTFVszKK", img:"ootd6y_n_6_3.jpg"},
        {name:"클래식 니삭스", price:4900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0Dcl99E", img:"ootd6y_n_6_4.jpg"},
        {name:"트위드 금장 버튼 크롭 자켓", price:58800, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0DhCnue", img:"ootd6y_n_6_5.jpg"}
      ]},
      { name: "퍼 크롭 가디건 랩 미니 첼시 룩", imgs: ["ootd6y_l7_1.jpg"], items: [
        {name:"화이트 퍼 커프스 트위드 크롭 자켓", price:118700, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0Dnpgrs", img:"ootd6y_n_7_1.jpg"},
        {name:"연회색 골지 하프터틀 니트", price:18810, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0DsuYIC", img:"ootd6y_n_7_2.jpg"},
        {name:"블랙 모직 랩 미니스커트", price:26900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0DyMtqK", img:"ootd6y_n_7_3.jpg"},
        {name:"스웨이드 첼시 앵클부츠", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0DEkhTo", img:"ootd6y_n_7_4.jpg"}
      ]},
      { name: "니트 바디콘 원피스 롱부츠 룩", imgs: ["ootd6y_l8_1.jpg"], items: [
        {name:"꽈배기 슬림 바디콘 니트 원피스(색상은 상품 페이지에서 확인)", price:28090, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0GuquTk", img:"ootd6y_n_8_1.jpg"},
        {name:"벨트 버클 웨스턴 롱부츠", price:37410, ok:true, hide:true, url:"https://link.coupang.com/a/iGDfvUvCzQ", img:"ootd6y_n_8_2.jpg"},
        {name:"체인 미니 크로스백", price:24350, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0zYueJw", img:"ootd6y_n_8_3.jpg"}
      ]},
      { name: "슬림 가디건 부츠컷 데님 룩", imgs: ["ootd6y_l9_1.jpg"], items: [
        {name:"차콜 슬림 크롭 니트 가디건", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/iXvkuosqmi", img:"ootd6y_n_9_1.jpg"},
        {name:"블루 슬림 부츠컷 데님", price:22500, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0GAEBGK", img:"ootd6y_n_9_2.jpg"},
        {name:"통굽 가죽 앵클부츠", price:22590, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0zDtU6K", img:"ootd6y_n_9_3.jpg"},
        {name:"나일론 미니 로우백", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0GGEvgO", img:"ootd6y_n_9_4.jpg"}
      ]},
      { name: "후리스 더블집업 레더 미니 룩", imgs: ["ootd6y_l10_1.jpg"], items: [
        {name:"하이넥 더블집업 크롭 니트 가디건", price:21850, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0peBBqS", img:"ootd6y_n_10_1.jpg"},
        {name:"양털 후리스 숏 후드집업", price:68370, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0o7tjky", img:"ootd6y_n_10_2.jpg"},
        {name:"레더 하이웨이스트 미니스커트", price:20250, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0pkq01A", img:"ootd6y_n_10_3.jpg"},
        {name:"청키 키높이 스니커즈", price:24860, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0pPKJCC", img:"ootd6y_n_10_4.jpg"},
        {name:"골지 오버니삭스", price:9990, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0eNzBRc", img:"ootd6y_n_10_5.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD07",
    label: "OOTD 07",
    pov: "연말 약속 잡히자마자 거울 앞에서 열 벌 갈아입는 나",
    looks: [
      { name: "블랙 숏패딩 플리츠 미니 룩", imgs: ["ootd7y_l1_1.jpg"], items: [
        {name:"블랙 크롭 숏패딩", price:24000, ok:true, hide:false, url:"https://link.coupang.com/a/iXmKZAEGUm", img:"ootd7y_n_1_1.jpg"},
        {name:"딥블랙 골지 반폴라 니트", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/iXmK9imBzg", img:"ootd7y_n_1_2.jpg"},
        {name:"블랙 모직 플리츠 미니스커트", price:17780, ok:true, hide:false, url:"https://link.coupang.com/a/iXmLknULHo", img:"ootd7y_n_1_3.jpg"},
        {name:"블랙 스판 니하이 롱부츠", price:39830, ok:true, hide:false, url:"https://link.coupang.com/a/iXmLvjcxky", img:"ootd7y_n_1_4.jpg"},
        {name:"블랙 크로와상 호보 숄더백", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/iXqQOlQ8DQ", img:"ootd7y_n_1_5.jpg"}
      ]},
      { name: "라이더 자켓 레이스 미니 룩", imgs: ["ootd7y_l2_1.jpg"], items: [
        {name:"블랙 레더 라이더 자켓", price:25500, ok:true, hide:false, url:"https://link.coupang.com/a/iXmLGp58JU", img:"ootd7y_n_2_1.jpg"},
        {name:"그레이 골지 반폴라 니트", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/iXmLRC5UES", img:"ootd7y_n_2_2.jpg"},
        {name:"블랙 레이스 밑단 스웨이드 미니스커트", price:22220, ok:true, hide:false, url:"https://link.coupang.com/a/iXmL2tDOkS", img:"ootd7y_n_2_3.jpg"},
        {name:"블랙 통굽 첼시부츠", price:27550, ok:true, hide:false, url:"https://link.coupang.com/a/iXmMdJ6sUu", img:"ootd7y_n_2_4.jpg"},
        {name:"블랙 퀼팅 체인 숄더백", price:20600, ok:true, hide:false, url:"https://link.coupang.com/a/iXmMoJDmdo", img:"ootd7y_n_2_5.jpg"}
      ]},
      { name: "그레이 롱코트 슬랙스 룩", imgs: ["ootd7y_l3_1.jpg"], items: [
        {name:"다크그레이 벨트 롱 울코트", price:47000, ok:true, hide:false, url:"https://link.coupang.com/a/iXmMAhXa1c", img:"ootd7y_n_3_1.jpg"},
        {name:"블랙 목폴라 기모 니트", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/iXmMK1BojI", img:"ootd7y_n_3_2.jpg"},
        {name:"블랙 하이웨이스트 부츠컷 슬랙스", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/iXmMVUOyn7", img:"ootd7y_n_3_3.jpg"},
        {name:"블랙 미들힐 앵클 삭스부츠", price:36000, ok:true, hide:false, url:"https://link.coupang.com/a/iXmM7bhcXI", img:"ootd7y_n_3_4.jpg"},
        {name:"블랙 크로와상 호보 숄더백", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/iXqQOlQ8DQ", img:"ootd7y_n_3_5.jpg"}
      ]},
      { name: "퍼 자켓 벨벳 원피스 룩", imgs: ["ootd7y_l4_1.jpg"], items: [
        {name:"블랙 밍크터치 페이크퍼 숏자켓", price:42200, ok:true, hide:false, url:"https://link.coupang.com/a/iXmNiwO4UC", img:"ootd7y_n_4_1.jpg"},
        {name:"버건디 벨벳 슬림 미니원피스", price:27740, ok:true, hide:false, url:"https://link.coupang.com/a/iXmNtJlO6C", img:"ootd7y_n_4_2.jpg"},
        {name:"블랙 에나멜 리본 메리제인 5.5cm", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/iXmNE1kDRI", img:"ootd7y_n_4_3.jpg"},
        {name:"블랙 미니 숄더 토드백", price:20000, ok:true, hide:false, url:"https://link.coupang.com/a/iXmNQeXi8G", img:"ootd7y_n_4_4.jpg"}
      ]},
      { name: "그레이 꽈배기 니트 투피스 룩", imgs: ["ootd7y_l5_1.jpg"], items: [
        {name:"그레이 꽈배기 니트 투피스", price:34650, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0GMtURw", img:"ootd7y_n_5_1.jpg"},
        {name:"블랙 스판 니하이 롱부츠", price:39830, ok:true, hide:false, url:"https://link.coupang.com/a/iXmLvjcxky", img:"ootd7y_n_5_2.jpg"},
        {name:"블랙 크로와상 호보 숄더백", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/iXqQOlQ8DQ", img:"ootd7y_n_5_3.jpg"}
      ]},
      { name: "스카이블루 오프숄더 미니 룩", imgs: ["ootd7y_l6_1.jpg"], items: [
        {name:"스카이블루 오프숄더 니트", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0GSzEJw", img:"ootd7y_n_6_1.jpg"},
        {name:"블랙 H라인 미니스커트", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0GX7tca", img:"ootd7y_n_6_2.jpg"},
        {name:"블랙 미들힐 앵클 삭스부츠", price:36000, ok:true, hide:false, url:"https://link.coupang.com/a/iXmM7bhcXI", img:"ootd7y_n_6_3.jpg"},
        {name:"블랙 퀼팅 체인 숄더백", price:20600, ok:true, hide:false, url:"https://link.coupang.com/a/iXmMoJDmdo", img:"ootd7y_n_6_4.jpg"}
      ]},
      { name: "브라운 무스탕 스웨이드 미니 룩", imgs: ["ootd7y_l7_1.jpg"], items: [
        {name:"브라운 숏 무스탕", price:32220, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0G3CK1k", img:"ootd7y_n_7_1.jpg"},
        {name:"브라운 H라인 스웨이드 미니스커트", price:20480, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0G8qSaq", img:"ootd7y_n_7_2.jpg"},
        {name:"아이보리 헨리넥 골지 티", price:29180, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0HdRzum", img:"ootd7y_n_7_3.jpg"},
        {name:"블랙 통굽 첼시부츠", price:27550, ok:true, hide:false, url:"https://link.coupang.com/a/iXmMdJ6sUu", img:"ootd7y_n_7_4.jpg"},
        {name:"브라운 스웨이드 호보백", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0Hi7MOW", img:"ootd7y_n_7_5.jpg"}
      ]},
      { name: "아이보리 리본 니트 원피스 룩", imgs: ["ootd7y_l8_1.jpg"], items: [
        {name:"아이보리 리본 오프숄더 니트 원피스", price:49200, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0J1xLe8", img:"ootd7y_n_8_1.jpg"},
        {name:"블랙 스판 니하이 롱부츠", price:39830, ok:true, hide:false, url:"https://link.coupang.com/a/iXmLvjcxky", img:"ootd7y_n_8_2.jpg"},
        {name:"블랙 미니 숄더 토드백", price:20000, ok:true, hide:false, url:"https://link.coupang.com/a/iXmNQeXi8G", img:"ootd7y_n_8_3.jpg"}
      ]},
      { name: "그레이 베스트 플리츠 룩", imgs: ["ootd7y_l9_1.jpg"], items: [
        {name:"그레이 케이블 크롭 니트 베스트", price:12500, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0J5P32O", img:"ootd7y_n_9_1.jpg"},
        {name:"크림 골지 반폴라 니트", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0Kaw47g", img:"ootd7y_n_9_2.jpg"},
        {name:"진그레이 체크 플리츠 미니스커트", price:23280, ok:true, hide:true, url:"https://link.coupang.com/a/iZeq0I3ENV", img:"ootd7y_n_9_3.jpg"},
        {name:"블랙 에나멜 리본 메리제인 5.5cm", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/iXmNE1kDRI", img:"ootd7y_n_9_4.jpg"},
        {name:"블랙 퀼팅 체인 숄더백", price:20600, ok:true, hide:false, url:"https://link.coupang.com/a/iXmMoJDmdo", img:"ootd7y_n_9_5.jpg"}
      ]},
      { name: "블랙 오프숄더 새틴 롱스커트 룩", imgs: ["ootd7y_l10_1.jpg"], items: [
        {name:"블랙 오프숄더 부클 니트", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0KjI9Dg", img:"ootd7y_n_10_1.jpg"},
        {name:"블랙 새틴 레이스 롱스커트", price:26900, ok:true, hide:false, url:"https://link.coupang.com/a/jbG0KoxgMm", img:"ootd7y_n_10_2.jpg"},
        {name:"블랙 미들힐 앵클 삭스부츠", price:36000, ok:true, hide:false, url:"https://link.coupang.com/a/iXmM7bhcXI", img:"ootd7y_n_10_3.jpg"},
        {name:"블랙 미니 숄더 토드백", price:20000, ok:true, hide:false, url:"https://link.coupang.com/a/iXmNQeXi8G", img:"ootd7y_n_10_4.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD08",
    label: "OOTD 08",
    pov: "카페 약속인데 뭐 입을지 한 시간째 고르는 나",
    looks: [
      { name: "아이보리 가디건 블랙 플리츠 룩", imgs: ["ootd8y_l1_1.jpg"], items: [
        {name:"아이보리 케이블 크롭 니트 가디건", price:21370, ok:true, hide:false, url:"https://link.coupang.com/a/i7R18TzPHw", img:"ootd8y_n_1_1.jpg"},
        {name:"블랙 밴딩 플리츠 A라인 미니스커트", price:13400, ok:true, hide:false, url:"https://link.coupang.com/a/i7R18YoGFo", img:"ootd8y_n_1_2.jpg"},
        {name:"블랙 스퀘어 통굽 롱부츠", price:31900, ok:true, hide:false, url:"https://link.coupang.com/a/i7R186kR40", img:"ootd8y_n_1_3.jpg"}
      ]},
      { name: "핑크 가디건 아이보리 미니 룩", imgs: ["ootd8y_l2_1.jpg"], items: [
        {name:"연핑크 크롭 니트 가디건", price:17800, ok:true, hide:false, url:"https://link.coupang.com/a/i7R19e4UFM", img:"ootd8y_n_2_1.jpg"},
        {name:"아이보리 A라인 미니스커트", price:23590, ok:true, hide:false, url:"https://link.coupang.com/a/i7R19k6VjM", img:"ootd8y_n_2_2.jpg"},
        {name:"흰 루즈 니삭스", price:9900, ok:true, hide:false, url:"https://link.coupang.com/a/i7R19pVb3s", img:"ootd8y_n_2_3.jpg"},
        {name:"블랙 메리제인 슈즈", price:29790, ok:true, hide:false, url:"https://link.coupang.com/a/i7R19wsSwm", img:"ootd8y_n_2_4.jpg"},
        {name:"아이보리 미니 숄더백", price:15180, ok:true, hide:false, url:"https://link.coupang.com/a/i7R19AZ8ma", img:"ootd8y_n_2_5.jpg"}
      ]},
      { name: "아이보리 터틀 부츠컷 데님 룩", imgs: ["ootd8y_l3_1.jpg"], items: [
        {name:"아이보리 골지 터틀넥", price:22610, ok:true, hide:false, url:"https://link.coupang.com/a/i7R19Hwj7t", img:"ootd8y_n_3_1.jpg"},
        {name:"중청 부츠컷 데님", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/i7R19N3Gk8", img:"ootd8y_n_3_2.jpg"},
        {name:"브라운 앞코 롱부츠", price:30500, ok:true, hide:false, url:"https://link.coupang.com/a/i7R2bT4h9U", img:"ootd8y_n_3_3.jpg"},
        {name:"브라운 숄더백", price:27400, ok:true, hide:false, url:"https://link.coupang.com/a/i7R2bZaKfQ", img:"ootd8y_n_3_4.jpg"}
      ]},
      { name: "블랙 터틀 레드 타탄 룩", imgs: ["ootd8y_l4_1.jpg"], items: [
        {name:"블랙 슬림 터틀넥", price:36800, ok:true, hide:false, url:"https://link.coupang.com/a/i7R2b4gWmO", img:"ootd8y_n_4_1.jpg"},
        {name:"레드 타탄 체크 미니스커트", price:26800, ok:true, hide:false, url:"https://link.coupang.com/a/i7R2b9Gejs", img:"ootd8y_n_4_2.jpg"},
        {name:"블랙 가죽 니하이 부츠", price:34120, ok:true, hide:false, url:"https://link.coupang.com/a/i7R2ceu5hk", img:"ootd8y_n_4_3.jpg"},
        {name:"블랙 숄더백", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/i7R2cjBhoi", img:"ootd8y_n_4_4.jpg"}
      ]},
      { name: "블랙 니트 조끼 레더 미니 룩", imgs: ["ootd8y_l5_1.jpg"], items: [
        {name:"블랙 스퀘어넥 세미크롭 니트 조끼", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/i7R2ctPKx2", img:"ootd8y_n_5_1.jpg"},
        {name:"블랙 H라인 레더 미니스커트", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/i7R2cym0nQ", img:"ootd8y_n_5_2.jpg"},
        {name:"블랙 스판 니하이 롱부츠", price:45020, ok:true, hide:false, url:"https://link.coupang.com/a/i7R2cBZGpg", img:"ootd8y_n_5_3.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD09",
    label: "OOTD 09",
    pov: "친구랑 약속인데 서로 뭐 입는지부터 묻는 우리",
    looks: [
      { name: "아이보리와 핑크 가디건 미니 룩", imgs: ["ootd9y_l1_1.jpg"], items: [
        {name:"[흑발] 아이보리 케이블 크롭 니트 가디건", price:21370, ok:true, hide:false, url:"https://link.coupang.com/a/i72EVuh3kq", img:"ootd9y_n_1_1.jpg"},
        {name:"[흑발] 블랙 밴딩 플리츠 A라인 미니스커트", price:13400, ok:true, hide:false, url:"https://link.coupang.com/a/i72EODVJRY", img:"ootd9y_n_1_2.jpg"},
        {name:"[흑발] 블랙 스퀘어 통굽 롱부츠", price:31900, ok:true, hide:false, url:"https://link.coupang.com/a/i72EG8HbGe", img:"ootd9y_n_1_3.jpg"},
        {name:"[핑크] 연핑크 크롭 니트 가디건", price:17800, ok:true, hide:false, url:"https://link.coupang.com/a/i72ERV4vwi", img:"ootd9y_n_1_4.jpg"},
        {name:"[핑크] 아이보리 A라인 미니스커트", price:23590, ok:true, hide:false, url:"https://link.coupang.com/a/i72EN0LF9g", img:"ootd9y_n_1_5.jpg"},
        {name:"[핑크] 흰 루즈 니삭스", price:9900, ok:true, hide:false, url:"https://link.coupang.com/a/i72ER6RgsK", img:"ootd9y_n_1_6.jpg"},
        {name:"[핑크] 블랙 메리제인 슈즈", price:29790, ok:true, hide:false, url:"https://link.coupang.com/a/i72EJxrUjs", img:"ootd9y_n_1_7.jpg"},
        {name:"[핑크] 아이보리 미니 숄더백", price:15180, ok:true, hide:false, url:"https://link.coupang.com/a/i72EGbnBIW", img:"ootd9y_n_1_8.jpg"}
      ]},
      { name: "레드 타탄 자켓과 타탄 미니 룩", imgs: ["ootd9y_l2_1.jpg"], items: [
        {name:"[흑발] 레드 타탄 체크 크롭 자켓", price:22070, ok:true, hide:false, url:"https://link.coupang.com/a/i72EViFptc", img:"ootd9y_n_2_1.jpg"},
        {name:"[흑발] 블랙 H라인 미니스커트", price:15310, ok:true, hide:false, url:"https://link.coupang.com/a/i72EGsJJyC", img:"ootd9y_n_2_2.jpg"},
        {name:"[흑발] 블랙 통굽 로퍼", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/i72EJJl9iK", img:"ootd9y_n_2_3.jpg"},
        {name:"[흑발] 블랙 미니백", price:19500, ok:true, hide:false, url:"https://link.coupang.com/a/i72ERFQ6r6", img:"ootd9y_n_2_4.jpg"},
        {name:"[핑크] 블랙 슬림 터틀넥", price:36800, ok:true, hide:false, url:"https://link.coupang.com/a/i72EOMMt1U", img:"ootd9y_n_2_5.jpg"},
        {name:"[핑크] 레드 타탄 체크 미니스커트", price:26800, ok:true, hide:false, url:"https://link.coupang.com/a/i72EGWf05k", img:"ootd9y_n_2_6.jpg"},
        {name:"[핑크] 블랙 가죽 니하이 부츠", price:34120, ok:true, hide:false, url:"https://link.coupang.com/a/i72ENRI6SW", img:"ootd9y_n_2_7.jpg"},
        {name:"[핑크] 블랙 숄더백", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/i72ERKqXbE", img:"ootd9y_n_2_8.jpg"}
      ]},
      { name: "블랙 벨벳 원피스와 니트 조끼 룩", imgs: ["ootd9y_l3_1.jpg"], items: [
        {name:"[흑발] 블랙 벨벳 미니 원피스", price:24800, ok:true, hide:false, url:"https://link.coupang.com/a/i72EUXHmuW", img:"ootd9y_n_3_1.jpg"},
        {name:"[흑발] 화이트 퍼 볼레로", price:38720, ok:true, hide:false, url:"https://link.coupang.com/a/i72ERyKNXg", img:"ootd9y_n_3_2.jpg"},
        {name:"[흑발] 블랙 니하이 롱부츠", price:30600, ok:true, hide:false, url:"https://link.coupang.com/a/i72EN9yEW4", img:"ootd9y_n_3_3.jpg"},
        {name:"[핑크] 블랙 스퀘어넥 세미크롭 니트 조끼", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/i72EJqCCIu", img:"ootd9y_n_3_4.jpg"},
        {name:"[핑크] 블랙 H라인 레더 미니스커트", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/i72EJPBUom", img:"ootd9y_n_3_5.jpg"},
        {name:"[핑크] 블랙 스판 니하이 롱부츠", price:45020, ok:true, hide:false, url:"https://link.coupang.com/a/i72EGiboCi", img:"ootd9y_n_3_6.jpg"}
      ]},
      { name: "스카이블루 가디건과 터틀 부츠컷 룩", imgs: ["ootd9y_l4_1.jpg"], items: [
        {name:"[흑발] 스카이블루 크롭 니트 가디건", price:14680, ok:true, hide:false, url:"https://link.coupang.com/a/i72EJVyTTw", img:"ootd9y_n_4_1.jpg"},
        {name:"[흑발] 아이보리 플리츠 미니스커트", price:18220, ok:true, hide:false, url:"https://link.coupang.com/a/i72EKjYo44", img:"ootd9y_n_4_2.jpg"},
        {name:"[흑발] 아이보리 퍼 숏부츠", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/i72EVoWQY8", img:"ootd9y_n_4_3.jpg"},
        {name:"[흑발] 아이보리 미니 숄더백", price:19700, ok:true, hide:false, url:"https://link.coupang.com/a/i72EOwy4XI", img:"ootd9y_n_4_4.jpg"},
        {name:"[핑크] 아이보리 골지 터틀넥", price:22610, ok:true, hide:false, url:"https://link.coupang.com/a/i72EOVO3ie", img:"ootd9y_n_4_5.jpg"},
        {name:"[핑크] 중청 부츠컷 데님", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/i72ER1HiZE", img:"ootd9y_n_4_6.jpg"},
        {name:"[핑크] 브라운 앞코 롱부츠", price:30500, ok:true, hide:false, url:"https://link.coupang.com/a/i72EVNSXw4", img:"ootd9y_n_4_7.jpg"},
        {name:"[핑크] 브라운 숄더백", price:27400, ok:true, hide:false, url:"https://link.coupang.com/a/i72EJ6X2d2", img:"ootd9y_n_4_8.jpg"}
      ]},
      { name: "레드 니트와 버터옐로 니트 룩", imgs: ["ootd9y_l5_1.jpg"], items: [
        {name:"[흑발] 레드 브이넥 니트", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/i72EG2sA20", img:"ootd9y_n_5_1.jpg"},
        {name:"[흑발] 베이지 체크 플리츠 미니스커트", price:22000, ok:true, hide:false, url:"https://link.coupang.com/a/i72EJDpt2O", img:"ootd9y_n_5_2.jpg"},
        {name:"[흑발] 아이보리 골지 롱양말", price:8900, ok:true, hide:false, url:"https://link.coupang.com/a/i72ENIBF4m", img:"ootd9y_n_5_3.jpg"},
        {name:"[흑발] 블랙 통굽 메리제인", price:25060, ok:true, hide:false, url:"https://link.coupang.com/a/i72EOheJWe", img:"ootd9y_n_5_4.jpg"},
        {name:"[핑크] 버터옐로 꽈배기 브이넥 크롭 니트", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/i72EOomYQm", img:"ootd9y_n_5_5.jpg"},
        {name:"[핑크] 아이보리 코듀로이 플리츠 미니", price:19460, ok:true, hide:false, url:"https://link.coupang.com/a/i72EJ1OZem", img:"ootd9y_n_5_6.jpg"},
        {name:"[핑크] 베이지 퍼 숏부츠", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/i72EShTlSK", img:"ootd9y_n_5_7.jpg"},
        {name:"[핑크] 아이보리 퀼팅 미니 토트백", price:15500, ok:true, hide:false, url:"https://link.coupang.com/a/i72ERs7qfK", img:"ootd9y_n_5_8.jpg"}
      ]},
      { name: "브라운 레더 자켓과 아이보리 원피스 룩", imgs: ["ootd9y_l6_1.jpg"], items: [
        {name:"[흑발] 다크브라운 크롭 레더 자켓", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/i72EVVxxOC", img:"ootd9y_n_6_1.jpg"},
        {name:"[흑발] 아이보리 코듀로이 플리츠 미니", price:19460, ok:true, hide:false, url:"https://link.coupang.com/a/i72EJ1OZem", img:"ootd9y_n_6_2.jpg"},
        {name:"[흑발] 다크브라운 앵클부츠", price:25500, ok:true, hide:false, url:"https://link.coupang.com/a/i72EVaZkt2", img:"ootd9y_n_6_3.jpg"},
        {name:"[흑발] 브라운 스웨이드 숄더백", price:21800, ok:true, hide:false, url:"https://link.coupang.com/a/i72EVHDcrs", img:"ootd9y_n_6_4.jpg"},
        {name:"[핑크] 아이보리 골지 니트 미니 원피스", price:8800, ok:true, hide:false, url:"https://link.coupang.com/a/i72EGn9SO4", img:"ootd9y_n_6_5.jpg"},
        {name:"[핑크] 다크브라운 롱부츠", price:25800, ok:true, hide:false, url:"https://link.coupang.com/a/i72ESct3V6", img:"ootd9y_n_6_6.jpg"},
        {name:"[핑크] 다크브라운 숄더백", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/i72ERQCWU8", img:"ootd9y_n_6_7.jpg"}
      ]},
      { name: "카키 항공점퍼와 블랙 숏패딩 룩", imgs: ["ootd9y_l7_1.jpg"], items: [
        {name:"[흑발] 카키 크롭 항공점퍼", price:20800, ok:true, hide:false, url:"https://link.coupang.com/a/i72EGyEIoe", img:"ootd9y_n_7_1.jpg"},
        {name:"[흑발] 연청 A라인 데님 미니스커트", price:18000, ok:true, hide:false, url:"https://link.coupang.com/a/i72EGFsvhA", img:"ootd9y_n_7_2.jpg"},
        {name:"[흑발] 라이트 그레이 니트 레그워머", price:9800, ok:true, hide:false, url:"https://link.coupang.com/a/i72EU4bxAG", img:"ootd9y_n_7_3.jpg"},
        {name:"[흑발] 블랙 레이스업 워커", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/i72EHeZxFA", img:"ootd9y_n_7_4.jpg"},
        {name:"[핑크] 블랙 크롭 숏패딩", price:9990, ok:true, hide:false, url:"https://link.coupang.com/a/i72EVBrcHY", img:"ootd9y_n_7_5.jpg"},
        {name:"[핑크] 블랙 H라인 미니스커트", price:15310, ok:true, hide:false, url:"https://link.coupang.com/a/i72EGsJJyC", img:"ootd9y_n_7_6.jpg"},
        {name:"[핑크] 화이트 통굽 스니커즈", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/i72EKeABP2", img:"ootd9y_n_7_7.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD10",
    label: "OOTD 10",
    pov: "연말 파티 앞두고 친구랑 다섯 벌 갈아입어 본 우리",
    looks: [
      { name: "파스텔 후드와 라일락 니트 룩", imgs: ["ootd10y_l1_1.jpg"], items: [
        {name:"[흑발] 크림 크롭 후드 집업", price:17340, ok:true, hide:false, url:"https://link.coupang.com/a/i8RL34FlAG", img:"ootd10y_n_1_1.jpg"},
        {name:"[흑발] 그레이 플리츠 미니스커트", price:22500, ok:true, hide:false, url:"https://link.coupang.com/a/i8RL4bs8t2", img:"ootd10y_n_1_2.jpg"},
        {name:"[흑발] 화이트 통굽 스니커즈", price:26500, ok:true, hide:false, url:"https://link.coupang.com/a/i8RL4hJJMO", img:"ootd10y_n_1_3.jpg"},
        {name:"[핑크] 라일락 퍼 크롭 니트", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/i8RL8gJW8W", img:"ootd10y_n_1_4.jpg"},
        {name:"[핑크] 베이지 A라인 미니스커트", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/i8RL8mDus8", img:"ootd10y_n_1_5.jpg"},
        {name:"[핑크] 크림 메리제인", price:29320, ok:true, hide:false, url:"https://link.coupang.com/a/i8RL8skjhA", img:"ootd10y_n_1_6.jpg"}
      ]},
      { name: "프레피 체크 미니 룩", imgs: ["ootd10y_l2_1.jpg"], items: [
        {name:"[흑발] 네이비 브이넥 니트 가디건", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/i8RL4nX4q4", img:"ootd10y_n_2_1.jpg"},
        {name:"[흑발] 레드 타탄 체크 미니스커트", price:15800, ok:true, hide:false, url:"https://link.coupang.com/a/i8RL4uugcm", img:"ootd10y_n_2_2.jpg"},
        {name:"[흑발] 블랙 에나멜 로퍼", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/i8RL4BnfXg", img:"ootd10y_n_2_3.jpg"},
        {name:"[핑크] 화이트 브이넥 니트", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/i8RL8w8Ehw", img:"ootd10y_n_2_4.jpg"},
        {name:"[핑크] 그레이 체크 플리츠 미니스커트", price:15800, ok:true, hide:false, url:"https://link.coupang.com/a/i8RL8DneUK", img:"ootd10y_n_2_5.jpg"},
        {name:"[핑크] 브라운 스트랩 로퍼", price:29900, ok:true, hide:false, url:"https://link.coupang.com/a/i8RMbnoXPo", img:"ootd10y_n_2_6.jpg"}
      ]},
      { name: "블랙 시크 레더와 골지 탑 룩", imgs: ["ootd10y_l3_1.jpg"], items: [
        {name:"[흑발] 블랙 PU 크롭 자켓", price:27800, ok:true, hide:false, url:"https://link.coupang.com/a/i8RL4GIreu", img:"ootd10y_n_3_1.jpg"},
        {name:"[흑발] 블랙 데님 미니스커트", price:16730, ok:true, hide:false, url:"https://link.coupang.com/a/jazw9YK9Se", img:"ootd10y_n_3_2.jpg"},
        {name:"[흑발] 블랙 통굽 워커부츠", price:34700, ok:true, hide:false, url:"https://link.coupang.com/a/i8RL4SUlB6", img:"ootd10y_n_3_3.jpg"},
        {name:"[핑크] 블랙 골지 크롭 긴팔 탑", price:13900, ok:true, hide:false, url:"https://link.coupang.com/a/i8RMbtILka", img:"ootd10y_n_3_4.jpg"},
        {name:"[핑크] 화이트 H라인 미니스커트", price:29800, ok:true, hide:false, url:"https://link.coupang.com/a/i8RMbBCkLY", img:"ootd10y_n_3_5.jpg"},
        {name:"[핑크] 블랙 니하이 삭스 부츠", price:30780, ok:true, hide:false, url:"https://link.coupang.com/a/i8RMbHgSVU", img:"ootd10y_n_3_6.jpg"}
      ]},
      { name: "카키 맨투맨과 데님 룩", imgs: ["ootd10y_l4_1.jpg"], items: [
        {name:"[흑발] 카키 크롭 맨투맨", price:19500, ok:true, hide:false, url:"https://link.coupang.com/a/i8RL40Dyw0", img:"ootd10y_n_4_1.jpg"},
        {name:"[흑발] 연청 스트레이트 데님 팬츠", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jazxcWcmqa", img:"ootd10y_n_4_2.jpg"},
        {name:"[흑발] 블랙 캔버스 스니커즈", price:13900, ok:true, hide:false, url:"https://link.coupang.com/a/i8RL7QyOLQ", img:"ootd10y_n_4_3.jpg"},
        {name:"[핑크] 핑크 크롭 후드 집업", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/i8RMbMJS2u", img:"ootd10y_n_4_4.jpg"},
        {name:"[핑크] 연청 A라인 데님 미니스커트", price:19600, ok:true, hide:false, url:"https://link.coupang.com/a/i8RMbUk084", img:"ootd10y_n_4_5.jpg"},
        {name:"[핑크] 베이지 어그 숏부츠", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/i8RMcw0ve0", img:"ootd10y_n_4_6.jpg"}
      ]},
      { name: "오프숄더와 버건디 파티 룩", imgs: ["ootd10y_l5_1.jpg"], items: [
        {name:"[흑발] 블랙 오프숄더 니트", price:28900, ok:true, hide:false, url:"https://link.coupang.com/a/i8RL7VX2se", img:"ootd10y_n_5_1.jpg"},
        {name:"[흑발] 블랙 미니스커트", price:29800, ok:true, hide:false, url:"https://link.coupang.com/a/i8RL71DaQm", img:"ootd10y_n_5_2.jpg"},
        {name:"[흑발] 블랙 스틸레토 앵클부츠", price:21690, ok:true, hide:false, url:"https://link.coupang.com/a/i8RL8aZlUi", img:"ootd10y_n_5_3.jpg"},
        {name:"[핑크] 버건디 브이넥 니트", price:26100, ok:true, hide:false, url:"https://link.coupang.com/a/i8RMcClGwe", img:"ootd10y_n_5_4.jpg"},
        {name:"[핑크] 블랙 플리츠 미니스커트", price:19450, ok:true, hide:false, url:"https://link.coupang.com/a/i8RMcGRP9U", img:"ootd10y_n_5_5.jpg"},
        {name:"[핑크] 블랙 통굽 메리제인", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/i8RMcQf1To", img:"ootd10y_n_5_6.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD11",
    label: "OOTD 11",
    pov: "월요일부터 일요일까지 친구랑 출근룩 맞춰 입는 우리",
    looks: [
      { name: "블랙 블레이저와 레드 부클 가디건 룩", imgs: ["ootd11y_l1_1.jpg"], items: [
        {name:"[흑발] 블랙 크롭 블레이저", price:22990, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWv1MH7Y", img:"ootd11y_n_1_1.jpg"},
        {name:"[흑발] 핑크 새틴 미니스커트", price:29400, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWv6Eb7I", img:"ootd11y_n_1_2.jpg"},
        {name:"[흑발] 블랙 스웨이드 버클 앵클부츠", price:34800, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWwcCVfo", img:"ootd11y_n_1_3.jpg"},
        {name:"[핑크] 레드 부클 크롭 가디건", price:26800, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWwhlb6y", img:"ootd11y_n_1_4.jpg"},
        {name:"[핑크] 라이트카멜 코듀로이 플리츠 미니", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWwmM1KK", img:"ootd11y_n_1_5.jpg"},
        {name:"[핑크] 블랙 스웨이드 앵클부츠", price:33230, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWwrg9EO", img:"ootd11y_n_1_6.jpg"}
      ]},
      { name: "그레이 울 자켓과 초코브라운 폴라 룩", imgs: ["ootd11y_l2_1.jpg"], items: [
        {name:"[흑발] 그레이 크롭 울 자켓", price:39000, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWwv9M2S", img:"ootd11y_n_2_1.jpg"},
        {name:"[흑발] 블랙 기모 스트레이트 팬츠", price:9700, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWwCaOXc", img:"ootd11y_n_2_2.jpg"},
        {name:"[흑발] 블랙 첼시 앵클부츠", price:34070, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWwGS5Om", img:"ootd11y_n_2_3.jpg"},
        {name:"[핑크] 초코브라운 반목폴라 골지 니트", price:23000, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWwLLJcq", img:"ootd11y_n_2_4.jpg"},
        {name:"[핑크] 크림 플리츠 미니스커트", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWyzVAmy", img:"ootd11y_n_2_5.jpg"},
        {name:"[핑크] 블랙 미들힐 롱부츠", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWyFCIma", img:"ootd11y_n_2_6.jpg"}
      ]},
      { name: "베이지 울 자켓과 블랙 도트 블라우스 룩", imgs: ["ootd11y_l3_1.jpg"], items: [
        {name:"[흑발] 베이지 크롭 울 자켓", price:49000, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWyJcAG4", img:"ootd11y_n_3_1.jpg"},
        {name:"[흑발] 그레이 울 플리츠 미니스커트", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWyNNCW4", img:"ootd11y_n_3_2.jpg"},
        {name:"[흑발] 브라운 쿠션 로퍼", price:35900, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWyTejcW", img:"ootd11y_n_3_3.jpg"},
        {name:"[핑크] 블랙 도트 하트넥 블라우스", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWyYVrcy", img:"ootd11y_n_3_4.jpg"},
        {name:"[핑크] 블랙 H라인 미니스커트", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWy3VjbM", img:"ootd11y_n_3_5.jpg"},
        {name:"[핑크] 블랙 삭스 앵클부츠", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWy8wlrM", img:"ootd11y_n_3_6.jpg"}
      ]},
      { name: "그레이 테일러드와 브라운 블레이저 룩", imgs: ["ootd11y_l4_1.jpg"], items: [
        {name:"[흑발] 그레이 오버핏 테일러드 자켓", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWzcODbo", img:"ootd11y_n_4_1.jpg"},
        {name:"[흑발] 블랙 테이퍼드 슬랙스", price:24200, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWzi4Xq8", img:"ootd11y_n_4_2.jpg"},
        {name:"[흑발] 블랙 미들힐 앵클부츠", price:35230, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWBaBHno", img:"ootd11y_n_4_3.jpg"},
        {name:"[핑크] 브라운 오버핏 블레이저", price:37900, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWBfWCFE", img:"ootd11y_n_4_4.jpg"},
        {name:"[핑크] 블랙 슈링 슬림 미니스커트", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWBkwvxk", img:"ootd11y_n_4_5.jpg"},
        {name:"[핑크] 블랙 스퀘어 통굽 롱부츠", price:31900, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWBq4qU8", img:"ootd11y_n_4_6.jpg"}
      ]},
      { name: "블랙 새틴 블라우스와 새틴 셔츠 룩", imgs: ["ootd11y_l5_1.jpg"], items: [
        {name:"[흑발] 블랙 리본 새틴 블라우스", price:27800, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWBvkpR6", img:"ootd11y_n_5_1.jpg"},
        {name:"[흑발] 크림 레더 미니스커트", price:27310, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWByCG4W", img:"ootd11y_n_5_2.jpg"},
        {name:"[흑발] 블랙 스웨이드 앵클부츠", price:31850, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWBD4wI8", img:"ootd11y_n_5_3.jpg"},
        {name:"[핑크] 블랙 새틴 셔츠", price:10630, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWBIV0IS", img:"ootd11y_n_5_4.jpg"},
        {name:"[핑크] 블랙 슬림 H라인 미니스커트", price:9800, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWBO5qCG", img:"ootd11y_n_5_5.jpg"},
        {name:"[핑크] 블랙 오버니 통굽 부츠", price:34000, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWBURabA", img:"ootd11y_n_5_6.jpg"}
      ]},
      { name: "아이보리 니트와 블랙 트위드 룩", imgs: ["ootd11y_l6_1.jpg"], items: [
        {name:"[흑발] 아이보리 골지 니트", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWDL6iZM", img:"ootd11y_n_6_1.jpg"},
        {name:"[흑발] 블랙 레더 언밸런스 미니스커트", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWDSmDfw", img:"ootd11y_n_6_2.jpg"},
        {name:"[흑발] 블랙 기모 레이스업 앵클부츠", price:27600, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWDVWvAq", img:"ootd11y_n_6_3.jpg"},
        {name:"[핑크] 블랙 트위드 자켓", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWD0fWIm", img:"ootd11y_n_6_4.jpg"},
        {name:"[핑크] 다크그레이 플리츠 미니스커트", price:28900, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWD6fPem", img:"ootd11y_n_6_5.jpg"},
        {name:"[핑크] 블랙 스퀘어 롱부츠", price:52220, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWEbFl5U", img:"ootd11y_n_6_6.jpg"}
      ]},
      { name: "아이보리 케이블 니트와 플라워 블라우스 룩", imgs: ["ootd11y_l7_1.jpg"], items: [
        {name:"[흑발] 아이보리 케이블 크롭 니트", price:19690, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWEfOqGW", img:"ootd11y_n_7_1.jpg"},
        {name:"[흑발] 블랙 기모 일자 팬츠", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWElggk8", img:"ootd11y_n_7_2.jpg"},
        {name:"[흑발] 블랙 기모 앵클부츠", price:23760, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWEp7KkS", img:"ootd11y_n_7_3.jpg"},
        {name:"[핑크] 블랙 플라워 프릴 블라우스", price:18900, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWEuGtOe", img:"ootd11y_n_7_4.jpg"},
        {name:"[핑크] 블랙 슬릿 H라인 미니스커트", price:28000, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWGhyJjw", img:"ootd11y_n_7_5.jpg"},
        {name:"[핑크] 블랙 스판 니하이 롱부츠", price:47900, ok:true, hide:false, url:"https://link.coupang.com/a/jeZWGm0yXI", img:"ootd11y_n_7_6.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD12",
    label: "OOTD 12",
    pov: "호수 산책하다 친구랑 해 질 때까지 사진 찍는 우리",
    looks: [
      { name: "크림 케이블 니트와 핑크 가디건 룩", imgs: ["ootd12y_l1_1.jpg"], items: [
        {name:"[흑발] cammello 루즈핏 케이블 크롭 니트 베이직 긴팔 스웨터", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/jvPsVAUSHc", img:"ootd12y_n_1_1.jpg"},
        {name:"[흑발] 샤일리 모직 체크 A라인 하이웨이스트 미니 스커트", price:15800, ok:true, hide:false, url:"https://link.coupang.com/a/jvPsVK7Bam", img:"ootd12y_n_1_2.jpg"},
        {name:"[흑발] 착한구두 조이슨 삭스 롱부츠 BLLTS4d248", price:61900, ok:true, hide:true, url:"https://link.coupang.com/a/jvPsVVDBbU", img:"ootd12y_n_1_3.jpg"},
        {name:"[핑크] 릴리제인 여성용 데일리 간절기 부드러운 니트 기본 가디건", price:24000, ok:true, hide:false, url:"https://link.coupang.com/a/jvPsV6pvVc", img:"ootd12y_n_1_4.jpg"},
        {name:"[핑크] 하이어리 A라인 플리츠 미니 테니스 스커트", price:17670, ok:true, hide:true, url:"https://link.coupang.com/a/jvPs2g2Nga", img:"ootd12y_n_1_5.jpg"},
        {name:"[핑크] 벨레페 여성용 쇼미앵클 앵클부츠 5cm", price:26410, ok:true, hide:false, url:"https://link.coupang.com/a/jvPsYK46W4", img:"ootd12y_n_1_6.jpg"}
      ]},
      { name: "와인 가디건과 레드 부클 룩", imgs: ["ootd12y_l2_1.jpg"], items: [
        {name:"[흑발] 스카이코코 여성 도톰니트 아우터 뽀글펜던트크롭가디건", price:26800, ok:true, hide:false, url:"https://link.coupang.com/a/jvPsYWN64a", img:"ootd12y_n_2_1.jpg"},
        {name:"[흑발] 시크블랙 에민리 여리핏 쉬폰 레이어드 새틴 미니스커트 cpsk7778k63", price:28400, ok:true, hide:true, url:"https://link.coupang.com/a/jvPsY8mdCm", img:"ootd12y_n_2_2.jpg"},
        {name:"[흑발] 디아망 레이 발편한 키높이 청키 통굽 로퍼 5cm", price:38900, ok:true, hide:false, url:"https://link.coupang.com/a/jvPsZjv1tk", img:"ootd12y_n_2_3.jpg"},
        {name:"[핑크] 뜨개진 여성용 울 숄더퍼프 부클 라운드 크롭 니트 위시아 가디건", price:17110, ok:true, hide:false, url:"https://link.coupang.com/a/jvPsZudkDk", img:"ootd12y_n_2_4.jpg"},
        {name:"[핑크] 페이퍼먼츠 스완 A라인 플리츠 미니 스커트 11294", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jvPtb0gEfI", img:"ootd12y_n_2_5.jpg"},
        {name:"[핑크] 타니즈 가이트 기모안감 버클 스웨이드 앵클부츠 3.5cm", price:34900, ok:true, hide:false, url:"https://link.coupang.com/a/jvPs9llHGe", img:"ootd12y_n_2_6.jpg"}
      ]},
      { name: "데님 크롭 자켓과 블루 니트 룩", imgs: ["ootd12y_l3_1.jpg"], items: [
        {name:"[흑발] 자칠 가을 여성용 데님 자켓 한스타일 루즈핏 크롭 데님 자켓", price:39800, ok:true, hide:false, url:"https://link.coupang.com/a/jvPs2BcjuK", img:"ootd12y_n_3_1.jpg"},
        {name:"[흑발] 아소트 여성 소프트 반목티 반목폴라 얇은 긴팔티 봄가을", price:8890, ok:true, hide:false, url:"https://link.coupang.com/a/jvPs2MQH2y", img:"ootd12y_n_3_2.jpg"},
        {name:"[흑발] 바나나2 국내제작 스판 쫀쫀 슬림핏 베이직 H라인 미니스커트 3color", price:15310, ok:true, hide:false, url:"https://link.coupang.com/a/jvPtfmRzgG", img:"ootd12y_n_3_3.jpg"},
        {name:"[흑발] 타니즈 데어 버클 투웨이 통굽 여성 롱 부츠", price:38900, ok:true, hide:false, url:"https://link.coupang.com/a/jvPs23qiJ2", img:"ootd12y_n_3_4.jpg"},
        {name:"[핑크] 소프트터치 여성 라운드넥 긴팔 니트 데일리 비스코스 니트", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jvPs5zZ1nU", img:"ootd12y_n_3_5.jpg"},
        {name:"[핑크] cheibear 여성 하이웨이스트 신축성 미니 데님 스커트 H라인 펜슬 워싱 포켓 클래식 데일리 주말룩 청치마", price:37840, ok:true, hide:false, url:"https://link.coupang.com/a/jvPs5LKqSi", img:"ootd12y_n_3_6.jpg"},
        {name:"[핑크] 루엔티 따뜻한데 라인까지 커버되는 니트 레그워머", price:6500, ok:true, hide:false, url:"https://link.coupang.com/a/jvPs5Xixqu", img:"ootd12y_n_3_7.jpg"},
        {name:"[핑크] SNRD 캔버스 스니커즈 SN152", price:49900, ok:true, hide:false, url:"https://link.coupang.com/a/jvPs59chvU", img:"ootd12y_n_3_8.jpg"}
      ]},
      { name: "베이지 크롭 자켓과 아이보리 자켓 룩", imgs: ["ootd12y_l4_1.jpg"], items: [
        {name:"[흑발] ZAJA 여성 가을겨울 스탠드카라 캐주얼 크롭 루즈핏 모직 자켓 데일리", price:99000, ok:true, hide:false, url:"https://link.coupang.com/a/jvPs6kxovk", img:"ootd12y_n_4_1.jpg"},
        {name:"[흑발] 제르논 반목폴라 골지 니트 긴팔", price:40000, ok:true, hide:false, url:"https://link.coupang.com/a/jvPs8UmoWO", img:"ootd12y_n_4_2.jpg"},
        {name:"[흑발] 닷이프 A라인 하이웨이스트 핀턱 플리츠 미니 스커트", price:20920, ok:true, hide:false, url:"https://link.coupang.com/a/jvPs86gIcm", img:"ootd12y_n_4_3.jpg"},
        {name:"[흑발] 플로우폼 여성용 스퀘어토 슬림핏 미들힐 앵클부츠", price:39900, ok:true, hide:false, url:"https://link.coupang.com/a/jvPs9hU6Ka", img:"ootd12y_n_4_4.jpg"},
        {name:"[핑크] 가을 가디건 퍼 자켓 여성 모던 프리미엄 버튼 포켓 간절기 아우터 데일리 오버핏 루즈핏 숏 코트 감성", price:59800, ok:true, hide:false, url:"https://link.coupang.com/a/jvPs9qgkFM", img:"ootd12y_n_4_5.jpg"},
        {name:"[핑크] BiYiou 가을 여성 골지 플리츠 니트 스커트 미니 A라인 캐주얼 데일리룩 캠퍼스룩", price:21500, ok:true, hide:false, url:"https://link.coupang.com/a/jvPs9zPfjw", img:"ootd12y_n_4_6.jpg"},
        {name:"[핑크] 어바웃슈 여성용 스웨이드 니하이 부츠 워커스타일 롱부츠 TSP1321", price:16910, ok:true, hide:true, url:"https://link.coupang.com/a/jvPtb7BX2W", img:"ootd12y_n_4_7.jpg"}
      ]},
      { name: "블랙 새틴 베스트와 트위드 리본 룩", imgs: ["ootd12y_l5_1.jpg"], items: [
        {name:"[흑발] 여성 새틴 셔츠 긴팔 정장사의  블라우스 정장 오피스룩", price:25000, ok:true, hide:false, url:"https://link.coupang.com/a/jvPtcipzcy", img:"ootd12y_n_5_1.jpg"},
        {name:"[흑발] 바바 브이넥 버튼 니트조끼 레이어드 니트베스트", price:28900, ok:true, hide:false, url:"https://link.coupang.com/a/jvPtcsChFI", img:"ootd12y_n_5_2.jpg"},
        {name:"[흑발] 비키(VIKI) 여성용 페이크 레더 미니 스커트 THSZI2306", price:37500, ok:true, hide:false, url:"https://link.coupang.com/a/jvPtcC9G4y", img:"ootd12y_n_5_3.jpg"},
        {name:"[흑발] 여성용 스판 레더 가보시 통굽 오버니 롱부츠 스퀘어토 싸이하이 부츠 블랙ZCBV", price:34000, ok:true, hide:false, url:"https://link.coupang.com/a/jvPtcN1TNs", img:"ootd12y_n_5_4.jpg"},
        {name:"[핑크] Manatsulife 여성 리본 넥타이 새틴 블라우스", price:35000, ok:true, hide:false, url:"https://link.coupang.com/a/jvPte2H216", img:"ootd12y_n_5_5.jpg"},
        {name:"[핑크] 패션고리 여성 라운드 데일리 기본 트위드 자켓 H1029", price:42000, ok:true, hide:false, url:"https://link.coupang.com/a/jvPtfdvEbI", img:"ootd12y_n_5_6.jpg"},
        {name:"[핑크] 바나나2 국내제작 스판 쫀쫀 슬림핏 베이직 H라인 미니스커트 3color", price:25600, ok:true, hide:false, url:"https://link.coupang.com/a/jvPtfmRzgG", img:"ootd12y_n_5_7.jpg"},
        {name:"[핑크] 착한구두 시앤 V컷 메리제인 플랫슈즈 PMLTS3f197", price:30900, ok:true, hide:false, url:"https://link.coupang.com/a/jvPtfyNyWy", img:"ootd12y_n_5_8.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD13",
    label: "OOTD 13",
    pov: "덕수궁 돌담길 걷자더니 친구랑 둘 다 포즈만 잡는 우리",
    looks: [
      { name: "아이보리 케이블 니트와 네이비 가디건 룩", imgs: ["ootd13y_l1_1.jpg"], items: [
        {name:"[흑발(G3)] [엔젤디] 여성 꽈배기 케이블 볼륨 소매 니트", price:13700, ok:true, hide:false, url:"https://link.coupang.com/a/jxu3Oodcsu", img:"ootd13y_n_1_1.jpg"},
        {name:"[흑발(G3)] 클래식 모직 플리츠 미니스커트 2553", price:13900, ok:true, hide:false, url:"https://link.coupang.com/a/jxu37rHBi8", img:"ootd13y_n_1_2.jpg"},
        {name:"[흑발(G3)] 여성용 부드럽고 4CM키높이 로퍼 신발 단화 슈즈 구두H118", price:13900, ok:true, hide:false, url:"https://link.coupang.com/a/jxu3OJu7dk", img:"ootd13y_n_1_3.jpg"},
        {name:"[핑크(P3)] 여성 브이넥 긴팔 니트 가디건 부드러운 데일리 아우터 AP001", price:15320, ok:true, hide:false, url:"https://link.coupang.com/a/jxu3OS4gLY", img:"ootd13y_n_1_4.jpg"},
        {name:"[핑크(P3)] 바나나2 국내제작 스판 쫀쫀 슬림핏 베이직 H라인 미니스커트 3color", price:15310, ok:true, hide:false, url:"https://link.coupang.com/a/jxu3O6MdSC", img:"ootd13y_n_1_5.jpg"},
        {name:"[핑크(P3)] 타니즈 가이트 기모안감 버클 스웨이드 앵클부츠 3.5cm", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jxu3SiIw1I", img:"ootd13y_n_1_6.jpg"}
      ]},
      { name: "버건디 니트와 베이지 가디건 룩", imgs: ["ootd13y_l2_1.jpg"], items: [
        {name:"[흑발(G3)] 여유있게 66 size까지 입는 부드러운 기모 겨울 자가드 여성 반목폴라", price:8900, ok:true, hide:false, url:"https://link.coupang.com/a/jxu3SyNLXg", img:"ootd13y_n_2_1.jpg"},
        {name:"[흑발(G3)] KDNC 여성 인조스웨이드 PU 하이웨이스트 A라인 미니스커트", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/jxu3SDrfwq", img:"ootd13y_n_2_2.jpg"},
        {name:"[흑발(G3)] 레트로무드 여성용 첼시 앵클 부츠 RW-4308", price:43900, ok:true, hide:false, url:"https://link.coupang.com/a/jxu3SNSLq8", img:"ootd13y_n_2_3.jpg"},
        {name:"[핑크(P3)] 엘쏘 여성용 베이직 데일리 골지 브이넥 크롭 가디건", price:15370, ok:true, hide:false, url:"https://link.coupang.com/a/jxu3SY7gbI", img:"ootd13y_n_2_4.jpg"},
        {name:"[핑크(P3)] 스토리원 WM-FWSK031 여성 포근 코듀로이 미니 스커트", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jxu3Wg0srA", img:"ootd13y_n_2_5.jpg"},
        {name:"[핑크(P3)] 구냥씩 여성용 무지 반장목 니삭스", price:2900, ok:true, hide:false, url:"https://link.coupang.com/a/jxu3WlDV0K", img:"ootd13y_n_2_6.jpg"},
        {name:"[핑크(P3)] 아피나르_라운드토 골든 메리제인 플랫 슈즈", price:14990, ok:true, hide:false, url:"https://link.coupang.com/a/jxu3WC9aAC", img:"ootd13y_n_2_7.jpg"}
      ]},
      { name: "그레이 니트 퀼팅 숏패딩과 화이트 셔츠 룩", imgs: ["ootd13y_l3_1.jpg"], items: [
        {name:"[흑발(G3)] Y.EDEN 구름 포근 반목 니트", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jxu3WHMD9M", img:"ootd13y_n_3_1.jpg"},
        {name:"[흑발(G3)] Veoiay 여성 퀼팅 숏 패딩 심플 디자인 편안한 방풍 겨울 아우터", price:24500, ok:true, hide:false, url:"https://link.coupang.com/a/jxu3WTVKQS", img:"ootd13y_n_3_2.jpg"},
        {name:"[흑발(G3)] 여성 플리츠 반신형 가을 겨울 하이웨이스트 중기장 스커트 버클리 회색 울 미니스커트", price:31370, ok:true, hide:false, url:"https://link.coupang.com/a/jxu3ZNke3E", img:"ootd13y_n_3_3.jpg"},
        {name:"[흑발(G3)] 지시크릿 스웨이드 롱부츠", price:14800, ok:true, hide:false, url:"https://link.coupang.com/a/jxu3ZYGcge", img:"ootd13y_n_3_4.jpg"},
        {name:"[핑크(P3)] 핫스윗 히든버튼 화이트 셔츠 가슴벌어짐 방지 긴팔 블라우스(귀걸이+헤어밴드 포함)", price:16500, ok:true, hide:false, url:"https://link.coupang.com/a/jxu3Z9C5SK", img:"ootd13y_n_3_5.jpg"},
        {name:"[핑크(P3)] 바바 여성 브이넥 반버튼 루즈핏 니트 조끼", price:13700, ok:true, hide:false, url:"https://link.coupang.com/a/jxu30kMEOO", img:"ootd13y_n_3_6.jpg"},
        {name:"[핑크(P3)] 어썸풀 여성용 쏘쿠 체크 모직 스커트 A24FSK080208", price:22900, ok:true, hide:false, url:"https://link.coupang.com/a/jxu30vcBLE", img:"ootd13y_n_3_7.jpg"},
        {name:"[핑크(P3)] 착한구두 피가로 첼시 부츠 BSLTR4c186", price:36900, ok:true, hide:false, url:"https://link.coupang.com/a/jxu33n9mai", img:"ootd13y_n_3_8.jpg"}
      ]},
      { name: "카멜 코트와 화이트 퍼 숏패딩 룩", imgs: ["ootd13y_l4_1.jpg"], items: [
        {name:"[흑발(G3)] 여성 가을 심플 무지 싱글 투버튼 카라넥 슬림핏 크롭 숏 모직 자켓 여자 모직 울 코트 아우터 여자룩", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jxu33zhl8u", img:"ootd13y_n_4_1.jpg"},
        {name:"[흑발(G3)] 제이앤제이 소프트 니트 폴라", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jxu33KRgzs", img:"ootd13y_n_4_2.jpg"},
        {name:"[흑발(G3)] 두봄 교복 스타일 체크 미니 스커트", price:13370, ok:true, hide:false, url:"https://link.coupang.com/a/jxu332Cxjw", img:"ootd13y_n_4_3.jpg"},
        {name:"[흑발(G3)] 여성 롱부츠 가을 겨울 더블 버클 스트랩 라이더 부츠 스퀘어토 청키힐 빈티지 데일리", price:33960, ok:true, hide:false, url:"https://link.coupang.com/a/jxu338pYmO", img:"ootd13y_n_4_4.jpg"},
        {name:"[핑크(P3)] vosim 여성 겨울 숏패딩 점퍼 퍼트리밍 후드 하이넥", price:36300, ok:true, hide:false, url:"https://link.coupang.com/a/jxu361wRrw", img:"ootd13y_n_4_5.jpg"},
        {name:"[핑크(P3)] 허블리 여성 부드러운 베이직 라운드넥 긴팔 니트티", price:15000, ok:true, hide:false, url:"https://link.coupang.com/a/jxu37c2Xka", img:"ootd13y_n_4_6.jpg"},
        {name:"[핑크(P3)] 클래식 모직 플리츠 미니스커트 2553", price:13900, ok:true, hide:false, url:"https://link.coupang.com/a/jxu37rHBi8", img:"ootd13y_n_4_7.jpg"},
        {name:"[핑크(P3)] 어바웃슈 여성용 스퀘어 토 앵클부츠 TSP1136", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jxu37uVGwe", img:"ootd13y_n_4_8.jpg"}
      ]},
      { name: "레드 가디건과 화이트 퍼프 블라우스 룩", imgs: ["ootd13y_l5_1.jpg"], items: [
        {name:"[흑발(G3)] 아이캔심플 여성용 세미크롭 투웨이 지퍼 케이블 니트 가디건", price:26550, ok:true, hide:false, url:"https://link.coupang.com/a/jxu37Fv3ca", img:"ootd13y_n_5_1.jpg"},
        {name:"[흑발(G3)] 위시드 여성용 베이직 하이넥 슬림 니트 WICDNT013", price:12470, ok:true, hide:false, url:"https://link.coupang.com/a/jxu4afHH2G", img:"ootd13y_n_5_2.jpg"},
        {name:"[흑발(G3)] 포플러앤씨 포켓 플리츠 미니 스커트", price:22000, ok:true, hide:false, url:"https://link.coupang.com/a/jxu4ap9dXo", img:"ootd13y_n_5_3.jpg"},
        {name:"[흑발(G3)] 착한구두 조이슨 앵클 삭스부츠 BSLTS4c206", price:47120, ok:true, hide:false, url:"https://link.coupang.com/a/jxu4aAqqxo", img:"ootd13y_n_5_4.jpg"},
        {name:"[핑크(P3)] YURUMA 여성 V넥 퍼프소매 흰색 셔츠 주머니 디테일 긴팔 블라우스 데일리룩", price:21000, ok:true, hide:false, url:"https://link.coupang.com/a/jxu4aMzxeu", img:"ootd13y_n_5_5.jpg"},
        {name:"[핑크(P3)] 잘빠진 하이틴 체크 주름 미니 스커트", price:17900, ok:true, hide:false, url:"https://link.coupang.com/a/jxu4aWQJOu", img:"ootd13y_n_5_6.jpg"},
        {name:"[핑크(P3)] 코지라벨 여성용 다리가 얇아보이는 베이직 오버니삭스", price:3400, ok:true, hide:false, url:"https://link.coupang.com/a/jxu4dYpWTs", img:"ootd13y_n_5_7.jpg"},
        {name:"[핑크(P3)] UNIQUEZON 여성 레트로 가죽 메리제인 슈즈 플랫 단화 샌들", price:21800, ok:true, hide:false, url:"https://link.coupang.com/a/jxu4eaGlnU", img:"ootd13y_n_5_8.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD14",
    label: "OOTD 14",
    pov: "경의선숲길 해 지기 전에 친구랑 사진만 오십 장 찍음",
    looks: [
      { name: "크림 니트 조끼 모카 플리츠와 모카 가디건 크림 A라인 룩", imgs: ["ootd14y_l1_1.jpg"], items: [
        {name:"[흑발(G3)] 루나걸 심플 베이직 셔츠", price:19200, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTF7U9f2", img:"ootd14y_n_1_1.jpg"},
        {name:"[흑발(G3)] 바바 여성 브이넥 케이블 니트조끼 레이어드 베스트", price:13000, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTGhF6Q0", img:"ootd14y_n_1_2.jpg"},
        {name:"[흑발(G3)] 페이퍼먼츠 류벤 플리츠 A라인 미니 스커트 11292", price:20770, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTGsQjds", img:"ootd14y_n_1_3.jpg"},
        {name:"[흑발(G3)] 아피나르_라운드토 골든 메리제인 플랫 슈즈", price:14990, ok:true, hide:false, url:"https://link.coupang.com/a/jAQT2ksIXk", img:"ootd14y_n_1_4.jpg"},
        {name:"[핑크(P3)] 제르논 반목폴라 골지 니트 긴팔", price:23000, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTGPgCuy", img:"ootd14y_n_1_5.jpg"},
        {name:"[핑크(P3)] 앤코 니트가디건 라운드넥 부드러운 여성가디건", price:15640, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTJrznpc", img:"ootd14y_n_1_6.jpg"},
        {name:"[핑크(P3)] [Bahn,3컬러] 어반 울 A라인 오피스룩 미니 스커트", price:21680, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTJz88No", img:"ootd14y_n_1_7.jpg"},
        {name:"[핑크(P3)] 타니즈 가이트 기모안감 버클 스웨이드 앵클부츠 3.5cm", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTJJJHJk", img:"ootd14y_n_1_8.jpg"}
      ]},
      { name: "카키 퀼팅 숏패딩 올리브 체크 미니와 아이보리 케이블 니트 룩", imgs: ["ootd14y_l2_1.jpg"], items: [
        {name:"[흑발(G3)] 허블리 여성 부드러운 베이직 라운드넥 긴팔 니트티", price:15000, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTJTDCtU", img:"ootd14y_n_2_1.jpg"},
        {name:"[흑발(G3)] ZPEIZ 여성 겨울 양면 퀼팅 자켓 라운드넥 기모안감 캐주얼 숏점퍼 포켓 데일리 아우터", price:31990, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTJ2TMBg", img:"ootd14y_n_2_2.jpg"},
        {name:"[흑발(G3)] 샤일리 모직 체크 A라인 하이웨이스트 미니 스커트", price:15800, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTMMMymi", img:"ootd14y_n_2_3.jpg"},
        {name:"[흑발(G3)] 타니즈 가이트 기모안감 버클 스웨이드 앵클부츠 3.5cm", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTJJJHJk", img:"ootd14y_n_2_4.jpg"},
        {name:"[핑크(P3)] Yellow Peach 여성 꽈배기 니트 케이블 라운드넥 가을 겨울 긴팔 스웨터", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTMDbZqm", img:"ootd14y_n_2_5.jpg"},
        {name:"[핑크(P3)] 플리츠 A라인 슬림핏 미니 스커트", price:16800, ok:true, hide:false, url:"https://link.coupang.com/a/jAQT2aiXLg", img:"ootd14y_n_2_6.jpg"},
        {name:"[핑크(P3)] 이지레그 여성용 도톰한 겨울 방한 기모 장목 니삭스 4켤레", price:9900, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTMVmjKu", img:"ootd14y_n_2_7.jpg"},
        {name:"[핑크(P3)] 와폰 여성용 클래식 페니 라운드 통굽 로퍼 ZTC251", price:11900, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTPa0XKe", img:"ootd14y_n_2_8.jpg"}
      ]},
      { name: "차콜 니트 조끼 그레이 플리츠와 노르딕 가디건 블랙 미니 룩", imgs: ["ootd14y_l3_1.jpg"], items: [
        {name:"[흑발(G3)] Y.EDEN 멜로우 포근 라운드 니트", price:16900, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTPlsj4m", img:"ootd14y_n_3_1.jpg"},
        {name:"[흑발(G3)] 바바 여성 브이넥 반버튼 루즈핏 니트 조끼", price:13700, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTSzlI72", img:"ootd14y_n_3_2.jpg"},
        {name:"[흑발(G3)] 클리메 베이직 플리츠 에이라인 미니 스커트 + 벨트 세트 cpsk6611k47", price:20830, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTPGsDG8", img:"ootd14y_n_3_3.jpg"},
        {name:"[흑발(G3)] SNRD 캔버스 스니커즈 SN152", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTYGcnue", img:"ootd14y_n_3_4.jpg"},
        {name:"[핑크(P3)] 핫스윗 히든버튼 화이트 셔츠 가슴벌어짐 방지 긴팔 블라우스(귀걸이+헤어밴드 포함)", price:16500, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTVR5FzU", img:"ootd14y_n_3_5.jpg"},
        {name:"[핑크(P3)] 리에브레 여성 도톰 데일리 크롭 겨울 눈꽃 가디건 노르딕 문양 기본템 국내생산 (4컬러)", price:29900, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTV3ydXg", img:"ootd14y_n_3_6.jpg"},
        {name:"[핑크(P3)] KDNC 여성 인조스웨이드 PU 하이웨이스트 A라인 미니스커트", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTSHeHhA", img:"ootd14y_n_3_7.jpg"},
        {name:"[핑크(P3)] 지시크릿 스웨이드 롱부츠", price:14800, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTVMwh9o", img:"ootd14y_n_3_8.jpg"}
      ]},
      { name: "블랙 레더 크롭 자켓 데님 미니와 모카 가디건 데님 미니 룩", imgs: ["ootd14y_l4_1.jpg"], items: [
        {name:"[흑발(G3)] 다예코 여성 슬림핏 골지 긴팔 목폴라 니트 티 1+1", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTSWy2i4", img:"ootd14y_n_4_1.jpg"},
        {name:"[흑발(G3)] 디얼제이 여성용 아방핏 무지 심플 데일리 크롭 투웨이 집업 지퍼 가죽 숏자켓", price:23900, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTVmu2to", img:"ootd14y_n_4_2.jpg"},
        {name:"[흑발(G3)] 스파이시 걸 숏스커트, 자수 리본 데님 스커트", price:19270, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTVwENFs", img:"ootd14y_n_4_3.jpg"},
        {name:"[흑발(G3)] 지시크릿 스웨이드 롱부츠", price:14800, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTVMwh9o", img:"ootd14y_n_4_4.jpg"},
        {name:"[핑크(P3)] 허블리 여성 부드러운 베이직 라운드넥 긴팔 니트티", price:15000, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTJTDCtU", img:"ootd14y_n_4_5.jpg"},
        {name:"[핑크(P3)] 앤코 니트가디건 라운드넥 부드러운 여성가디건", price:15640, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTJrznpc", img:"ootd14y_n_4_6.jpg"},
        {name:"[핑크(P3)] cheibear 여성 캐주얼 데님 스커트 A라인 숏스커트 버튼다운 청치마", price:40480, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTYsKDcq", img:"ootd14y_n_4_7.jpg"},
        {name:"[핑크(P3)] SNRD 캔버스 스니커즈 SN152", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTYGcnue", img:"ootd14y_n_4_8.jpg"}
      ]},
      { name: "화이트 퍼트림 숏패딩 블랙 새틴 미니와 블랙 트위드 크롭 자켓 룩", imgs: ["ootd14y_l5_1.jpg"], items: [
        {name:"[흑발(G3)] 양놀 여자 터틀넥 목폴라 니트티 오버핏 니트 티셔츠 폴라", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTYOTlls", img:"ootd14y_n_5_1.jpg"},
        {name:"[흑발(G3)] vosim 여성 숏패딩 겨울 퍼트리밍 후드 오버핏", price:45000, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTY0nWwu", img:"ootd14y_n_5_2.jpg"},
        {name:"[흑발(G3)] 시크블랙 에민리 여리핏 쉬폰 레이어드 새틴 미니스커트 cpsk7778k63", price:25800, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTZbHQVo", img:"ootd14y_n_5_3.jpg"},
        {name:"[흑발(G3)] 여성용 스판 레더 가보시 통굽 오버니 롱부츠 스퀘어토 싸이하이 부츠 블랙ZCBV", price:34000, ok:true, hide:false, url:"https://link.coupang.com/a/jAQT1GGPWC", img:"ootd14y_n_5_4.jpg"},
        {name:"[핑크(P3)] YURUMA 여성 V넥 퍼프소매 흰색 셔츠 주머니 디테일 긴팔 블라우스 데일리룩", price:21000, ok:true, hide:false, url:"https://link.coupang.com/a/jAQT1SdM6u", img:"ootd14y_n_5_5.jpg"},
        {name:"[핑크(P3)] 클라셰 트위드 크롭 포켓 자켓_CB6FJK007C", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jAQT10SoYS", img:"ootd14y_n_5_6.jpg"},
        {name:"[핑크(P3)] 플리츠 A라인 슬림핏 미니 스커트", price:16800, ok:true, hide:false, url:"https://link.coupang.com/a/jAQT2aiXLg", img:"ootd14y_n_5_7.jpg"},
        {name:"[핑크(P3)] 아피나르_라운드토 골든 메리제인 플랫 슈즈", price:14990, ok:true, hide:false, url:"https://link.coupang.com/a/jAQT2ksIXk", img:"ootd14y_n_5_8.jpg"}
      ]}
    ]
  },
  {
    tab: "OOTD15",
    label: "OOTD 15",
    pov: "서촌 해 질 녘 친구랑 맞춰 입었는데 누가 더 예뻐?",
    looks: [
      { name: "흰 셔츠 네이비 조끼 아이보리 플리츠 로퍼와 아이보리 하프넥 네이비 가디건 체크 미니 룩", imgs: ["ootd15y_l1_1.jpg"], items: [
        {name:"[블랙(G3)] 루나걸 심플 베이직 셔츠", price:19200, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTF7U9f2", img:"ootd15y_n_1_1.jpg"},
        {name:"[블랙(G3)] 댄유온 여성 브이넥 배색 꽈배기 케이블 니트 베스트 조끼", price:13900, ok:true, hide:false, url:"https://link.coupang.com/a/jCvb2wgAwu", img:"ootd15y_n_1_2.jpg"},
        {name:"[블랙(G3)] 에이투도어 A라인 모직 플리츠 주름 미니 스커트", price:13530, ok:true, hide:false, url:"https://link.coupang.com/a/js4SqEBzNI", img:"ootd15y_n_1_3.jpg"},
        {name:"[블랙(G3)] 와폰 여성용 클래식 페니 라운드 통굽 로퍼 ZTC251", price:11900, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrEN4oxg", img:"ootd15y_n_1_4.jpg"},
        {name:"[핑크(P3)] Y.EDEN 구름 포근 반목 니트", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jCvcnwiCaq", img:"ootd15y_n_1_5.jpg"},
        {name:"[핑크(P3)] 트위드 크롭 니트 가디건", price:15800, ok:true, hide:false, url:"https://link.coupang.com/a/jCvb5gc9LN", img:"ootd15y_n_1_6.jpg"},
        {name:"[핑크(P3)] 트위드 체크 H라인 스커트", price:25000, ok:true, hide:false, url:"https://link.coupang.com/a/jCvb5qEv5U", img:"ootd15y_n_1_7.jpg"},
        {name:"[핑크(P3)] 타니즈 가이트 기모안감 버클 스웨이드 앵클부츠 3.5cm", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTJJJHJk", img:"ootd15y_n_1_8.jpg"}
      ]},
      { name: "아이보리 니트 레드 가디건 블랙 미니와 흰 셔츠 레드 조끼 블랙 미니 롱부츠 룩", imgs: ["ootd15y_l2_1.jpg"], items: [
        {name:"[블랙(G3)] 스카이코코 여성 세미크롭 오프숄더 긴팔니트 크림입술넥니트", price:23600, ok:true, hide:false, url:"https://link.coupang.com/a/jCvceH5eeW", img:"ootd15y_n_2_1.jpg"},
        {name:"[블랙(G3)] 티데일리 여성용 꽈배기 크롭 니트 가디건", price:19900, ok:true, hide:false, url:"https://link.coupang.com/a/jCvb5ThXqK", img:"ootd15y_n_2_2.jpg"},
        {name:"[블랙(G3)] KDNC 여성 인조스웨이드 PU 하이웨이스트 A라인 미니스커트", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/jCtyVcG4U8", img:"ootd15y_n_2_3.jpg"},
        {name:"[블랙(G3)] 아피나르_라운드토 골든 메리제인 플랫 슈즈", price:14990, ok:true, hide:false, url:"https://link.coupang.com/a/jAQT2ksIXk", img:"ootd15y_n_2_4.jpg"},
        {name:"[핑크(P3)] 핫스윗 히든버튼 화이트 셔츠 가슴벌어짐 방지 긴팔 블라우스(귀걸이+헤어밴드 포함)", price:16500, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTVR5FzU", img:"ootd15y_n_2_5.jpg"},
        {name:"[핑크(P3)] 제이앤씨 코스모스 브이넥 넉넉한 니트 조끼", price:22500, ok:true, hide:false, url:"https://link.coupang.com/a/jCvb8CyJe8", img:"ootd15y_n_2_6.jpg"},
        {name:"[핑크(P3)] KDNC 여성 인조스웨이드 PU 하이웨이스트 A라인 미니스커트", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/jCtyVcG4U8", img:"ootd15y_n_2_7.jpg"},
        {name:"[핑크(P3)] 지시크릿 스웨이드 롱부츠", price:14800, ok:true, hide:false, url:"https://link.coupang.com/a/jCvcnmbEES", img:"ootd15y_n_2_8.jpg"}
      ]},
      { name: "화이트 터틀 연핑크 가디건 화이트 플리츠와 리본 블라우스 핑크 트위드 룩", imgs: ["ootd15y_l3_1.jpg"], items: [
        {name:"[블랙(G3)] 다예코 여성 슬림핏 골지 긴팔 목폴라 니트 티 1+1", price:19800, ok:true, hide:false, url:"https://link.coupang.com/a/jCvcblOOqW", img:"ootd15y_n_3_1.jpg"},
        {name:"[블랙(G3)] CBHV 여성 여리핏 펀칭 니트 가디건 라운드넥 긴팔 데일리 상의", price:15800, ok:true, hide:false, url:"https://link.coupang.com/a/jCtyYtAtq0", img:"ootd15y_n_3_2.jpg"},
        {name:"[블랙(G3)] 에이투도어 A라인 모직 플리츠 주름 미니 스커트", price:13530, ok:true, hide:false, url:"https://link.coupang.com/a/js4SqEBzNI", img:"ootd15y_n_3_3.jpg"},
        {name:"[블랙(G3)] SNRD 캔버스 스니커즈 SN152", price:15900, ok:true, hide:false, url:"https://link.coupang.com/a/jCvcbRIuaW", img:"ootd15y_n_3_4.jpg"},
        {name:"[핑크(P3)] 포플러앤씨 여성용 리슈라미 플리츠 리본 블라우스 P26FBL061916", price:25900, ok:true, hide:false, url:"https://link.coupang.com/a/jCvcd7x77Y", img:"ootd15y_n_3_5.jpg"},
        {name:"[핑크(P3)] 플랜데이 여성용 트위드 크롭 자켓 + 미니 스커트 투피스 세트", price:18060, ok:true, hide:false, url:"https://link.coupang.com/a/jCvces2ulw", img:"ootd15y_n_3_6.jpg"},
        {name:"[핑크(P3)] 아피나르_라운드토 골든 메리제인 플랫 슈즈", price:14990, ok:true, hide:false, url:"https://link.coupang.com/a/jAQT2ksIXk", img:"ootd15y_n_3_7.jpg"}
      ]},
      { name: "아이보리 니트 브라운 레더 자켓 모카 플리츠와 크림 하프넥 양털 카라 자켓 룩", imgs: ["ootd15y_l4_1.jpg"], items: [
        {name:"[블랙(G3)] 스카이코코 여성 세미크롭 오프숄더 긴팔니트 크림입술넥니트", price:23600, ok:true, hide:false, url:"https://link.coupang.com/a/jCvceH5eeW", img:"ootd15y_n_4_1.jpg"},
        {name:"[블랙(G3)] [최저가,간절기필수,핏보장] 숏 크롭 레더자켓  가죽자켓,크롭가죽자켓,힙시크,인스타,무드,가성비갑,봄아우터,가을아우터,봄신상,", price:37000, ok:true, hide:false, url:"https://link.coupang.com/a/jCvcgUkGFU", img:"ootd15y_n_4_2.jpg"},
        {name:"[블랙(G3)] 페이퍼먼츠 류벤 플리츠 A라인 미니 스커트 11292", price:20770, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTGsQjds", img:"ootd15y_n_4_3.jpg"},
        {name:"[블랙(G3)] 타니즈 가이트 기모안감 버클 스웨이드 앵클부츠 3.5cm", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTJJJHJk", img:"ootd15y_n_4_4.jpg"},
        {name:"[핑크(P3)] 제르논 반목폴라 골지 니트 긴팔", price:23000, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTGPgCuy", img:"ootd15y_n_4_5.jpg"},
        {name:"[핑크(P3)] NIVOIRE 여성 겨울 양털 카라 숏 자켓 오버핏 집업 점퍼 캐주얼 겨울 아우터", price:52280, ok:true, hide:false, url:"https://link.coupang.com/a/jCvchAhwrc", img:"ootd15y_n_4_6.jpg"},
        {name:"[핑크(P3)] KDNC 여성 인조스웨이드 PU 하이웨이스트 A라인 미니스커트", price:27900, ok:true, hide:false, url:"https://link.coupang.com/a/jCtyVcG4U8", img:"ootd15y_n_4_7.jpg"},
        {name:"[핑크(P3)] 와폰 여성용 클래식 페니 라운드 통굽 로퍼 ZTC251", price:11900, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrEN4oxg", img:"ootd15y_n_4_8.jpg"}
      ]},
      { name: "흰 셔츠 블랙 니트 원피스 트위드 자켓과 아이보리 터틀 그레이 니트 원피스 퍼 패딩 룩", imgs: ["ootd15y_l5_1.jpg"], items: [
        {name:"[블랙(G3)] 핫스윗 히든버튼 화이트 셔츠 가슴벌어짐 방지 긴팔 블라우스(귀걸이+헤어밴드 포함)", price:16500, ok:true, hide:false, url:"https://link.coupang.com/a/jAQTVR5FzU", img:"ootd15y_n_5_1.jpg"},
        {name:"[블랙(G3)] 스퀘어넥 볼륨소매 골지 니트 미니 원피스 8842", price:11400, ok:true, hide:false, url:"https://link.coupang.com/a/jCvckxd9mm", img:"ootd15y_n_5_2.jpg"},
        {name:"[블랙(G3)] 클라셰 트위드 크롭 포켓 자켓_CB6FJK007C", price:24900, ok:true, hide:false, url:"https://link.coupang.com/a/jAQT10SoYS", img:"ootd15y_n_5_3.jpg"},
        {name:"[블랙(G3)] 지시크릿 스웨이드 롱부츠", price:14800, ok:true, hide:false, url:"https://link.coupang.com/a/jCvcnmbEES", img:"ootd15y_n_5_4.jpg"},
        {name:"[핑크(P3)] Y.EDEN 구름 포근 반목 니트", price:21900, ok:true, hide:false, url:"https://link.coupang.com/a/jCvcnwiCaq", img:"ootd15y_n_5_5.jpg"},
        {name:"[핑크(P3)] 와스프세라트 여성 목폴라 니트 원피스 긴팔 슬림핏 미니 드레스 페미닌 데일리룩 가을겨울 GU0794", price:24500, ok:true, hide:false, url:"https://link.coupang.com/a/jCvcnEVbe8", img:"ootd15y_n_5_6.jpg"},
        {name:"[핑크(P3)] vosim 여성 겨울 숏패딩 점퍼 퍼트리밍 후드 하이넥", price:36300, ok:true, hide:false, url:"https://link.coupang.com/a/jCvcnOblmu", img:"ootd15y_n_5_7.jpg"},
        {name:"[핑크(P3)] 와폰 여성용 클래식 페니 라운드 통굽 로퍼 ZTC251", price:11900, ok:true, hide:false, url:"https://link.coupang.com/a/jnyrEN4oxg", img:"ootd15y_n_5_8.jpg"}
      ]}
    ]
  }
];
