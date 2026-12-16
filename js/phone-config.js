// 대화·게시글 내용. 미디어 경로는 media-settings.js에서 수정하세요.
// settings.answerGuide: 정답지 링크 문구·제목·내용
// kakao.automaticTiming: 자동 대화 속도 (밀리초)
// taxiIncoming: delays는 통화 종료 뒤 각 알림 시점, ringTimeout은 자동 종료 시간 (밀리초)
window.CHAPTER = {
  "taxiIncoming": {
    "name": "윤도운이",
    "messages": [
      "형 화내지 말고 들어봐",
      "내가 진짜 지도앱 깔려고 했거든?",
      "근데 가까워",
      "뛰어갈수있다 진짜",
      "형도 천천히 와...."
    ],
    "delays": [
      1000,
      4200,
      7600,
      11200,
      14800
    ],
    "ringTimeout": 6000
  },
  "mybox": {
    "poster": "",
    "date": "2023년 4월 1일",
    "time": "10:00",
    "notification": "기분 좋은 오후, 4년 전의 추억을 살펴보세요!",
    "historicalKakao": {
      "name": "군견",
      "messages": [
        {
          "fraction": 0.18,
          "text": "형 우리차례다됨 다 와야 들여보내준단다"
        },
        {
          "fraction": 0.5,
          "text": "배고프다매 빨랑 와"
        }
      ]
    }
  },
  "lockNotifications": [
    {
      "app": "messages",
      "name": "+82 10-0000-0000",
      "text": "[Web 발신]\n[케이크 무인 픽업 안내]",
      "time": "10:12",
      "count": 1
    },
    {
      "app": "messages",
      "name": "+82 000-0000",
      "text": "[Web발신]\n[DB카드] 강*현님 이용승인\n18,200원 · 일시불",
      "time": "04:16",
      "count": 1
    }
  ],
  "delivery": {
    "orderDialogue": "",
    "orders": [
      {
        "id": "chicken",
        "name": "브리버거 견국대 DT점",
        "date": "2. 2 (화)",
        "menus": [
          "브리버거 SET (시그니처 버거 + 감자튀김 M + 음료)"
        ],
        "original": "55,000",
        "price": "50,000",
        "review": true,
        "quantities": [
          5
        ]
      },
      {
        "id": "coffee",
        "name": "미켈라 띵뿡빵",
        "date": "1. 28 (목)",
        "menus": [
          "아메리카노",
          "전통의 팥붕빵",
          "달콤한 슈붕빵"
        ],
        "original": "22,000",
        "price": "21,000",
        "all": true,
        "closed": true,
        "quantities": [
          2,
          5,
          5
        ]
      },
      {
        "id": "gimbap",
        "name": "돈돈수산 2호점",
        "date": "1. 22 (금)",
        "menus": [
          "회덮밥",
          "새우튀김 5pc",
          "추가배달료"
        ],
        "original": "48,000",
        "price": "47,000",
        "all": true,
        "quantities": [
          3,
          1,
          1
        ]
      },
      {
        "id": "yellow-chicken",
        "name": "노랑통닭 견윤묘현점",
        "date": "1. 19 (화) · ★ 내 리뷰 5점",
        "menus": [
          "알싸한 마늘 치킨"
        ],
        "original": "49,900",
        "price": "48,000",
        "quantities": [
          5
        ]
      }
    ],
    "messages": [
      [
        "밥 먹고 공부하고 있는거 맞제"
      ],
      [
        "커피만 묵지말고 밥챙겨먹어라 강영현"
      ],
      [
        "점심 먹었엉? 보고싶다잉"
      ],
      [
        "형 배달 잘못시킴 ㅋㅋㅋ 학원으로 왔는데?",
        "갖다주까"
      ]
    ]
  },
  "personalMessages": [
    {
      "id": "cake",
      "name": "+82 10-0000-0000",
      "subtitle": "레터링 케이크 주문 제작",
      "kind": "sms",
      "avatar": "8",
      "unread": 0,
      "messages": [
        {
          "at": "2027-08-25T10:12:00",
          "from": "them",
          "text": "[Web 발신]\n[케이크 무인 픽업 안내]\n\n안녕하세요, 고객님 베이커리 문득입니다!\n금일 예정된 케이크 픽업 관련 안내 드립니다.\n\n2708251430kyh.dk.com\n\n상단 링크 접속 후 QR코드 발급하시어\n무인으로 매장 출입 가능하십니다 :)\n*예약 시간 기준 +30분까지 출입 가능합니다.\n\n자세한 사항은 페이지 문구 참고 부탁드립니다.\n감사합니다.\n"
        }
      ]
    },
    {
      "id": "bank",
      "name": "+82 000-0000",
      "subtitle": "DB카드 결제 안내",
      "kind": "sms",
      "avatar": "8",
      "unread": 0,
      "messages": [
        {
          "at": "2027-08-20T22:52:00",
          "from": "them",
          "text": "[Web발신]\n[DB카드] 강*현님 이용승인\n6,800원 · 일시불\nDK24\n08/20 22:52"
        },
        {
          "at": "2027-08-20T23:17:00",
          "from": "them",
          "text": "[Web발신]\n[DB카드] 강*현님 이용승인\n18,200원 · 일시불\n카카오 T 블루\n08/20 23:17"
        },
        {
          "at": "2027-08-24T02:34:00",
          "from": "them",
          "text": "[Web발신]\n[DB카드] 강*현님 이용승인\n23,700원 · 일시불\n배달의민족\n08/24 02:34"
        },
        {
          "at": "2027-08-25T04:16:00",
          "from": "them",
          "text": "[Web발신]\n[DB카드] 강*현님 이용승인\n18,200원 · 일시불\n카카오택시\n08/25 04:16"
        }
      ]
    },
    {
      "id": "dw",
      "name": "윤도운이",
      "subtitle": "휴대전화",
      "kind": "imessage",
      "avatar": "윤",
      "unread": 0,
      "messages": [
        {
          "at": "2027-08-20T21:16:00",
          "from": "them",
          "text": "아직 고깃집?"
        },
        {
          "at": "2027-08-20T21:17:00",
          "from": "me",
          "text": "응"
        },
        {
          "at": "2027-08-20T21:18:00",
          "from": "me",
          "text": "너는?"
        },
        {
          "at": "2027-08-20T21:19:00",
          "from": "them",
          "text": "나가고 싶어서 눈치 보는중"
        },
        {
          "at": "2027-08-20T21:20:00",
          "from": "me",
          "text": "ㅋㅋㅋㅋ"
        },
        {
          "at": "2027-08-20T21:21:00",
          "from": "me",
          "text": "비싼 거 먹는다고 좋아해놓고 왜"
        },
        {
          "at": "2027-08-20T21:22:00",
          "from": "them",
          "text": "원장쌤 차였단다 아까부터 겁나 운다;;;"
        },
        {
          "at": "2027-08-20T21:23:00",
          "from": "them",
          "text": "웬일로 좋은거 사준다 했다\n"
        },
        {
          "at": "2027-08-20T21:24:00",
          "from": "me",
          "text": "잘 달래드려"
        },
        {
          "at": "2027-08-20T21:25:00",
          "from": "them",
          "text": "형 그냥 나오면 안돼?"
        },
        {
          "at": "2027-08-20T21:26:00",
          "from": "me",
          "text": "너 나올 순 있고?"
        },
        {
          "at": "2027-08-20T21:27:00",
          "from": "them",
          "text": "나야 나가면 나가지"
        },
        {
          "at": "2027-08-20T21:28:00",
          "from": "me",
          "text": "오키"
        }
      ]
    }
  ],
  "personalLiveScript": [
    {
      "from": "them",
      "text": "택시 탔어"
    },
    {
      "from": "me",
      "text": "나 잠깐 회사 들어왔어 뭐 좀 해야 될 거 있어서"
    },
    {
      "from": "them",
      "text": "그쪽으로 가?"
    },
    {
      "from": "me",
      "text": "엉"
    },
    {
      "from": "them",
      "text": "전화하자"
    },
    {
      "from": "me",
      "text": "사무실에 사람들 있는데"
    },
    {
      "from": "me",
      "text": "이따 나가서 내가 할게"
    },
    {
      "from": "them",
      "text": "얼굴 보고 싶은데"
    },
    {
      "from": "me",
      "text": "취했어?"
    },
    {
      "from": "them",
      "text": "아니이?"
    },
    {
      "from": "me",
      "text": "나 말 못 해"
    },
    {
      "from": "them",
      "text": "나도 아저씨 눈치 보여서 말 몬해"
    },
    {
      "from": "them",
      "text": "얼굴만 보께"
    },
    {
      "from": "me",
      "text": "잠만 휴게실 갈게"
    },
    {
      "from": "me",
      "text": "2분만 기달"
    }
  ],
  "personalCalls": [
    {
      "id": 0,
      "name": "윤도운이",
      "day": "8월 25일",
      "date": "2027-08-25",
      "time": "04:04",
      "direction": "발신 통화",
      "seconds": 686,
      "enabled": true,
      "label": "휴대전화"
    },
    {
      "id": 1,
      "name": "최성원 형",
      "day": "8월 25일",
      "date": "2027-08-25",
      "time": "01:18",
      "direction": "수신 통화",
      "seconds": 138,
      "enabled": false,
      "label": "휴대전화"
    },
    {
      "id": 2,
      "name": "엄마",
      "day": "8월 24일",
      "date": "2027-08-24",
      "time": "20:42",
      "direction": "수신 통화",
      "seconds": 242,
      "enabled": false,
      "label": "휴대전화"
    },
    {
      "id": 3,
      "name": "DBS 정재훈(인사)",
      "day": "8월 24일",
      "date": "2027-08-24",
      "time": "19:06",
      "direction": "부재중 전화",
      "seconds": 0,
      "enabled": false,
      "label": "휴대전화"
    },
    {
      "id": 4,
      "name": "윤도운이",
      "day": "8월 24일",
      "date": "2027-08-24",
      "time": "18:35",
      "direction": "수신 통화",
      "seconds": 311,
      "enabled": true,
      "label": "휴대전화"
    },
    {
      "id": 5,
      "name": "SPIKE 박지은",
      "day": "8월 24일",
      "date": "2027-08-24",
      "time": "16:27",
      "direction": "발신 통화",
      "seconds": 83,
      "enabled": false,
      "label": "휴대전화"
    },
    {
      "id": 6,
      "name": "서유건",
      "day": "8월 24일",
      "date": "2027-08-24",
      "time": "15:11",
      "direction": "수신 통화",
      "seconds": 157,
      "enabled": false,
      "label": "휴대전화"
    },
    {
      "id": 7,
      "name": "이수빈 누나",
      "day": "8월 24일",
      "date": "2027-08-24",
      "time": "13:48",
      "direction": "수신 통화",
      "seconds": 104,
      "enabled": false,
      "label": "휴대전화"
    },
    {
      "id": 8,
      "name": "아버지",
      "day": "8월 24일",
      "date": "2027-08-24",
      "time": "12:07",
      "direction": "발신 통화",
      "seconds": 192,
      "enabled": false,
      "label": "휴대전화"
    },
    {
      "id": 9,
      "name": "성유찬",
      "day": "8월 23일",
      "date": "2027-08-23",
      "time": "22:16",
      "direction": "수신 통화",
      "seconds": 76,
      "enabled": false,
      "label": "휴대전화"
    },
    {
      "id": 10,
      "name": "윤도운이",
      "day": "8월 23일",
      "date": "2027-08-23",
      "time": "21:53",
      "direction": "부재중 전화",
      "seconds": 0,
      "enabled": true,
      "label": "휴대전화"
    },
    {
      "id": 11,
      "name": "윤도운이",
      "day": "8월 23일",
      "date": "2027-08-23",
      "time": "21:40",
      "direction": "발신 통화",
      "seconds": 449,
      "enabled": true,
      "label": "휴대전화"
    },
    {
      "id": 12,
      "name": "김다은",
      "day": "8월 23일",
      "date": "2027-08-23",
      "time": "18:22",
      "direction": "수신 통화",
      "seconds": 112,
      "enabled": false,
      "label": "휴대전화"
    },
    {
      "id": 13,
      "name": "안재원 교수님",
      "day": "8월 23일",
      "date": "2027-08-23",
      "time": "16:38",
      "direction": "발신 통화",
      "seconds": 68,
      "enabled": false,
      "label": "휴대전화"
    },
    {
      "id": 14,
      "name": "서정민 선배님",
      "day": "8월 23일",
      "date": "2027-08-23",
      "time": "14:05",
      "direction": "수신 통화",
      "seconds": 204,
      "enabled": false,
      "label": "휴대전화"
    },
    {
      "id": 15,
      "name": "오지현",
      "day": "8월 23일",
      "date": "2027-08-23",
      "time": "11:26",
      "direction": "부재중 전화",
      "seconds": 0,
      "enabled": false,
      "label": "휴대전화"
    },
    {
      "id": 16,
      "name": "정재훈 CP님",
      "day": "8월 23일",
      "date": "2027-08-23",
      "time": "10:51",
      "direction": "발신 통화",
      "seconds": 135,
      "enabled": false,
      "label": "휴대전화"
    }
  ],
  "phone": {
    "name": "강영현",
    "date": "2027-08-25",
    "lockDate": "8월 25일 (수)",
    "lockTime": "12:19",
    "passcode": "0825",
    "weatherDate": "2026-08-25"
  },
  "callMessages": [
    {
      "date": "2027년 1월 30일",
      "messages": [
        [
          "them",
          "시험 끝?"
        ],
        [
          "me",
          "ㅋㅋㅋㅋㅋ"
        ],
        [
          "them",
          "걍 내 차 타고 다녀"
        ],
        [
          "them",
          "뭐하러 자꾸 돈 쓰노"
        ],
        [
          "me",
          "아 나 기능 만점인데 이상하다"
        ],
        [
          "me",
          "아니 오늘은 진짜 차가 이상했어"
        ]
      ]
    },
    {
      "date": "2027년 2월 13일",
      "messages": [
        [
          "them",
          "운전 조심"
        ],
        [
          "me",
          "아무래도 니가 준 초콜릿이 문제였던 것 같아"
        ],
        [
          "them",
          "이걸 내 탓을 하네"
        ],
        [
          "me",
          "너 거기 뭐 탔지?"
        ],
        [
          "them",
          "왜 배 아프드나 막"
        ],
        [
          "me",
          "아니 너무 맛있어서 운전에 집중이 안 되더라"
        ],
        [
          "them",
          "ㅋㅋ 거 있어라 태우러 갈게"
        ],
        [
          "me",
          "지하철 탔는데"
        ],
        [
          "them",
          "내려 데이트 하게"
        ]
      ]
    },
    {
      "date": "2027년 2월 20일",
      "messages": [
        [
          "me",
          "가지 말까?"
        ],
        [
          "them",
          "돈 냈잖아 가야지"
        ],
        [
          "me",
          "아아아아아"
        ]
      ]
    },
    {
      "date": "2027년 2월 25일",
      "messages": [
        [
          "them",
          "형 보고싶다한거 개봉했네 1일날 보까"
        ],
        [
          "me",
          "왜? 주말에 보자"
        ],
        [
          "them",
          "안가나 이번주는"
        ],
        [
          "me",
          "영화 보자~"
        ],
        [
          "them",
          "ㅋㅋㅋㅋㅋㅋㅋㅋ"
        ],
        [
          "them",
          "알따"
        ]
      ]
    }
  ],
  "callDialogue": [
    {
      "speaker": "윤도운",
      "text": "택시 탔어?"
    },
    {
      "speaker": "강영현",
      "text": "그냥 자지 뭘 또 기다려"
    },
    {
      "speaker": "윤도운",
      "text": "걱정되니까 글치"
    },
    {
      "speaker": "강영현",
      "text": "나 백팔십 남잔데"
    },
    {
      "speaker": "윤도운",
      "text": "아니 형 말고"
    },
    {
      "speaker": "윤도운",
      "text": "형이 배고파서 기사님 뜯어먹을까 봐"
    },
    {
      "speaker": "강영현",
      "text": "생일이니까 한번 봐준다"
    },
    {
      "speaker": "윤도운",
      "text": "바로 또 출근해야 돼?"
    },
    {
      "speaker": "강영현",
      "text": "으응"
    },
    {
      "speaker": "강영현",
      "text": "너 나갈 때 같이 나오면 될 듯"
    },
    {
      "speaker": "윤도운",
      "text": "오늘 그냥 집에 있으까?"
    },
    {
      "speaker": "강영현",
      "text": "싫어 놀 거야"
    },
    {
      "speaker": "윤도운",
      "text": "아니 형 피곤해가 눈이나 제대로 뜨겠나"
    },
    {
      "speaker": "강영현",
      "text": "너 거기서 밥 먹으려면 몇 달 기다려야 되는지 알아?"
    },
    {
      "speaker": "윤도운",
      "text": "밥이야 다음에 먹으면 되지"
    },
    {
      "speaker": "강영현",
      "text": "아니야 무조건 오늘 먹어야 돼"
    },
    {
      "speaker": "강영현",
      "text": "아 졸려...."
    },
    {
      "speaker": "윤도운",
      "text": "끊으까?"
    },
    {
      "speaker": "강영현",
      "text": "아니이, 목소리 들을래"
    }
  ],
  "kakao": {
    "selfName": "강영현",
    "selfMusic": {"title": "친구 되는 멋진 방법", "artist": "이로아(아기싱어)", "url": "https://youtu.be/RvFaVJ_IfNA?si=2T2x9lpsy_TgqIS_"},
    "partnerName": "윤도운이",
    "profilePhotos": [
      "imges/카톡도운프사.JPG",
      "",
      ""
    ],
    "chats": [
      {
        "name": "윤도운이",
        "date": "2027년 8월 25일 수요일",
        "messages": [
          {
            "sender": "me",
            "text": "생일 축하해",
            "time": "00:10",
            "id": "kakao-message-1"
          },
          {
            "sender": "me",
            "text": "ㅅㄹㅎ",
            "time": "00:10",
            "id": "kakao-message-2"
          },
          {
            "sender": "them",
            "text": "고마워 나도 사랑해",
            "time": "00:11",
            "id": "kakao-message-3"
          },
          {
            "sender": "me",
            "text": "난 사랑한다고 안 했는데?",
            "time": "00:11",
            "id": "kakao-message-4"
          },
          {
            "sender": "me",
            "text": "사랑해 아니고 시러해였는데?",
            "time": "00:11",
            "id": "kakao-message-5"
          },
          {
            "sender": "them",
            "text": "참나",
            "time": "00:11",
            "id": "kakao-message-6"
          },
          {
            "sender": "me",
            "text": "ㅋㅋ 사랑해~",
            "time": "00:15",
            "id": "kakao-message-7"
          },
          {
            "sender": "them",
            "text": "언제 끝나? 오늘 올수 있는건 맞나",
            "time": "00:17",
            "id": "kakao-message-8"
          },
          {
            "sender": "me",
            "text": "가야지 아침에 미역국 먹여야지",
            "time": "00:17",
            "id": "kakao-message-9"
          },
          {
            "sender": "them",
            "text": "내가 끓였는데 형이 먹이는게 맞아?",
            "time": "00:17",
            "id": "kakao-message-10"
          },
          {
            "sender": "me",
            "text": "(나한테) 미역국 먹여야지",
            "time": "00:17",
            "id": "kakao-message-11"
          },
          {
            "sender": "them",
            "text": "어련하시겠어",
            "time": "00:19",
            "id": "kakao-message-12"
          },
          {
            "sender": "them",
            "text": "델러가까",
            "time": "00:19",
            "id": "kakao-message-13"
          },
          {
            "sender": "me",
            "text": "놉",
            "time": "00:20",
            "id": "kakao-message-14"
          },
          {
            "sender": "me",
            "text": "택시 타고 갈게",
            "time": "00:20",
            "id": "kakao-message-15"
          },
          {
            "sender": "me",
            "text": "먼저 자",
            "time": "00:20",
            "id": "kakao-message-16"
          },
          {
            "sender": "them",
            "text": "알따",
            "time": "00:25",
            "id": "kakao-message-18"
          },
          {
            "sender": "me",
            "text": "간당",
            "time": "03:55",
            "id": "kakao-message-19"
          },
          {
            "sender": "them",
            "text": "조심해서 와",
            "time": "03:55",
            "id": "kakao-message-20"
          },
          {
            "sender": "me",
            "text": "안 잤어?",
            "time": "03:55",
            "id": "kakao-message-21"
          },
          {
            "sender": "them",
            "text": "보고싶어서",
            "time": "03:55",
            "id": "kakao-message-22"
          }
        ],
        "id": "kakao-chat-1",
        "preview": "보고싶어서",
        "listTime": "03:55",
        "group": false
      },
      {
        "name": "DBS 미디어실",
        "listTime": "04:02",
        "preview": "오키 일단 그걸로 진행할게요",
        "unread": 0,
        "messages": [],
        "id": "kakao-chat-2",
        "group": true
      },
      {
        "name": "DBS 경영지원실",
        "listTime": "03:50",
        "preview": "수고했다 빨리 들어가",
        "unread": 1,
        "messages": [],
        "id": "kakao-chat-3",
        "group": true
      },
      {
        "name": "백인서 형",
        "listTime": "어제",
        "preview": "그래~ 도운이랑 한 번 보자",
        "unread": 1,
        "messages": [],
        "id": "kakao-chat-4",
        "group": false
      },
      {
        "name": "27 SPIKE 공지방",
        "listTime": "어제",
        "preview": "멘토 분들 2학기 멘토링 일정 확인 부탁드립니다. 변경…",
        "unread": 0,
        "messages": [],
        "id": "kakao-chat-5",
        "group": true
      },
      {
        "name": "류현재",
        "listTime": "어제",
        "preview": "영현아 자니?",
        "unread": 3,
        "messages": [],
        "id": "kakao-chat-6",
        "group": false
      },
      {
        "name": "케케테이블",
        "listTime": "어제",
        "preview": "안녕하세요, 고객님! 예약하신 [2027년 8월 25일 19:30...  ",
        "unread": 0,
        "messages": [],
        "id": "kakao-chat-7"
      },
      {
        "name": "아버지",
        "listTime": "어제",
        "preview": "넵",
        "unread": 0,
        "messages": [],
        "id": "kakao-chat-8"
      },
      {
        "name": "DBS 최영주(대외)",
        "listTime": "어제",
        "preview": "확인했습니다 감사합니다!",
        "unread": 0,
        "messages": [],
        "id": "kakao-chat-9",
        "group": false
      },
      {
        "name": "박재민",
        "listTime": "어제",
        "preview": "전화좀받아 너 진짜 윤도운이랑사겨?",
        "unread": 5,
        "messages": [],
        "id": "kakao-chat-10",
        "group": false
      },
      {
        "name": "이선우",
        "listTime": "어제",
        "preview": "선배 바쁘세요?",
        "unread": 2,
        "messages": [],
        "id": "kakao-chat-11",
        "group": false
      },
      {
        "name": "정하늘",
        "listTime": "어제",
        "preview": "나 아직 너 좋아해",
        "unread": 10,
        "messages": [],
        "id": "kakao-chat-12",
        "group": false
      }
    ],
    "gift": {
      "dateLabel": "2026년 04월 12일 일요일",
      "sentAt": "2026.04.12 00:17",
      "message": "말 없이 보낸 선물입니다.",
      "brand": "DK24",
      "name": "어쨌든 간에 내일은 온다",
      "detail": "(피로회복제 + 비타민)",
      "barcode": "2229 5917 7420"
    },
    "friends": [
      "윤도운이",
      "백인서 형",
      "류현재",
      "케케테이블",
      "아버지",
      "DBS 최영주(대외)",
      "박재민",
      "이선우",
      "정하늘",
      "강재훈",
      "고은수",
      "권승재",
      "김경환",
      "김동빈",
      "김은경",
      "남지훈",
      "노현석",
      "문성호",
      "박상준",
      "박은정",
      "백승훈",
      "서민경",
      "손재욱",
      "신동규",
      "안규현",
      "양성빈",
      "오승민",
      "우지환",
      "유승현",
      "윤서진",
      "이경민",
      "이대현",
      "이현수",
      "임서영",
      "장도현",
      "전성호",
      "정서연",
      "조민재",
      "차동원",
      "최다현"
    ],
    "friendExtras": [
      "강재훈",
      "고은수",
      "권승재",
      "김경환",
      "김동빈",
      "김은경",
      "남지훈",
      "노현석",
      "문성호",
      "박상준",
      "박은정",
      "백승훈",
      "서민경",
      "손재욱",
      "신동규",
      "안규현",
      "양성빈",
      "오승민",
      "우지환",
      "유승현",
      "윤서진",
      "이경민",
      "이대현",
      "이현수",
      "임서영",
      "장도현",
      "전성호",
      "정서연",
      "조민재",
      "차동원",
      "최다현"
    ],
    "automaticScenes": [
      {
        "id": "hair",
        "trigger": {
          "photo": "카톡최근2.JPG"
        },
        "date": "2025년 8월 5일 수요일",
        "triggerTime": "15:22",
        "messages": [
          {
            "sender": "them",
            "text": "머리 뭐고 ㅋㅋㅋㅋㅋㅋㅋ",
            "time": "15:22"
          },
          {
            "sender": "them",
            "text": "완전 초딩됐네",
            "time": "15:22"
          },
          {
            "sender": "them",
            "text": "미용실 고소해라",
            "time": "15:22"
          },
          {
            "sender": "me",
            "text": "어머니가 잘라주신 건데",
            "time": "15:40"
          },
          {
            "sender": "them",
            "text": "혹시 그 어머니가 우리 엄마야?",
            "time": "15:48"
          },
          {
            "sender": "me",
            "text": "그럼?",
            "time": "16:00"
          },
          {
            "sender": "them",
            "text": "건 또 언제 갔노",
            "time": "16:00"
          },
          {
            "sender": "me",
            "text": "너네 집에서 고기 먹을 건데 너도 올래?",
            "time": "17:39"
          },
          {
            "sender": "them",
            "text": "그래 초대 고마워",
            "time": "17:39"
          }
        ]
      },
      {
        "id": "cheek",
        "trigger": {
          "photo": "카톡최근1.JPG"
        },
        "date": "2026년 12월 18일 수요일",
        "triggerTime": "17:08",
        "messages": [
          {
            "sender": "them",
            "text": "볼에 뭐 감은거야?",
            "time": "17:08"
          },
          {
            "sender": "them",
            "text": "볼따구 안 시리나",
            "time": "17:08"
          },
          {
            "sender": "me",
            "text": "들고 있으면 팔 아파",
            "time": "17:10"
          },
          {
            "sender": "them",
            "text": "생일인데 죽 먹여야 되네 속상하게",
            "time": "17:10"
          },
          {
            "sender": "me",
            "text": "도운아 죽이 중요한 게 아니고",
            "time": "17:10"
          },
          {
            "sender": "me",
            "text": "키스도 안 된대 일주일",
            "time": "17:10"
          },
          {
            "sender": "them",
            "text": "당연한거아이가 좀 참아라",
            "time": "17:11"
          },
          {
            "sender": "me",
            "text": "누가 할 소리를 하는 거지 지금?",
            "time": "17:11"
          },
          {
            "sender": "them",
            "text": "난 잘 참아",
            "time": "17:11"
          },
          {
            "sender": "me",
            "text": "ㅋㅋ 두고보자",
            "time": "17:11"
          }
        ]
      },
      {
        "id": "spider",
        "trigger": {
          "text": "윤도운"
        },
        "date": "2025년 7월 10일 목요일",
        "triggerTime": "14:20",
        "messages": [
          {
            "sender": "them",
            "photoKey": "spider1",
            "time": "14:20"
          },
          {
            "sender": "them",
            "text": "스파이더맨",
            "time": "14:20"
          },
          {
            "sender": "me",
            "text": "까불지 마 좀",
            "time": "14:20"
          },
          {
            "sender": "me",
            "text": "또 다칠라고",
            "time": "14:20"
          },
          {
            "sender": "them",
            "text": "그냥 벽에 붙어있는 건데",
            "time": "14:25"
          },
          {
            "sender": "them",
            "photoKey": "spider2",
            "time": "14:25"
          },
          {
            "sender": "me",
            "text": "짜증",
            "time": "14:33"
          }
        ]
      },
      {
        "id": "thief",
        "trigger": {
          "text": "도운아"
        },
        "date": "2026년 7월 10일 금요일",
        "triggerTime": "11:26",
        "messages": [
          {
            "sender": "them",
            "photoKey": "thief1",
            "time": "11:26"
          },
          {
            "sender": "me",
            "text": "뭐해?",
            "time": "11:29"
          },
          {
            "sender": "them",
            "text": "애기들이 자꾸 안쪽 콘센트 써서",
            "time": "11:29"
          },
          {
            "sender": "them",
            "text": "여기 쓰면 안된다고 안내문 붙임 오늘",
            "time": "11:29"
          },
          {
            "sender": "them",
            "text": "나 모델",
            "time": "11:29"
          },
          {
            "sender": "me",
            "text": "도둑같은데 그냥",
            "time": "11:40"
          },
          {
            "sender": "them",
            "photoKey": "thief2",
            "time": "12:27"
          },
          {
            "sender": "them",
            "text": "턱선 ㅋㅋ",
            "time": "12:27"
          },
          {
            "sender": "me",
            "text": "진짜 도둑 완성",
            "time": "12:28"
          }
        ]
      },
      {
        "id": "darling",
        "trigger": {
          "text": "자기야"
        },
        "date": "2027년 10월 15일 목요일",
        "triggerTime": "18:29",
        "messages": [
          {
            "sender": "them",
            "text": "엉",
            "time": "18:29"
          },
          {
            "sender": "me",
            "text": "사진",
            "time": "18:29"
          },
          {
            "sender": "them",
            "photoKey": "darling",
            "time": "18:33"
          },
          {
            "sender": "me",
            "text": "왜케 멋부림",
            "time": "18:34"
          },
          {
            "sender": "them",
            "text": "멋있엉?",
            "time": "18:34"
          },
          {
            "sender": "me",
            "text": "10점",
            "time": "18:34"
          },
          {
            "sender": "them",
            "text": "웬일?",
            "time": "18:34"
          },
          {
            "sender": "me",
            "text": "100점 만점",
            "time": "18:35"
          },
          {
            "sender": "them",
            "text": "넘하네....",
            "time": "18:35"
          },
          {
            "sender": "me",
            "text": "사실 11점 만점",
            "time": "18:35"
          },
          {
            "sender": "them",
            "text": "그럼 11점 줘",
            "time": "18:35"
          },
          {
            "sender": "me",
            "text": "멋부리고 딴남자 만나서 -1",
            "time": "18:35"
          },
          {
            "sender": "them",
            "text": "날라왔으니까 +5 해줘",
            "time": "18:35"
          },
          {
            "sender": "them",
            "text": "내려온나",
            "time": "18:35"
          }
        ]
      }
    ],
    "automaticTiming": {
      "messageGap": 1300,
      "typingMin": 1500,
      "typingPerCharacter": 65,
      "typingMax": 3800
    }
  },
  "card": {
    "title": "카드별 이용 내역",
    "bank": "DB은행",
    "accountNumber": "***-***-1219",
    "paymentDay": "매월 14일",
    "holder": "본인",
    "cardNumber": "1219",
    "cardType": "국내신용",
    "date": "2027.07.21",
    "transactions": [
      {
        "id": "coffee",
        "merchant": "독앤캣플레이스 묘현점",
        "amount": 4500,
        "category": "coffee",
        "time": "08:40"
      },
      {
        "id": "taxi",
        "merchant": "카카오 T 블루",
        "amount": 8700,
        "category": "transport",
        "time": "10:12"
      },
      {
        "id": "clerveon",
        "merchant": "OOTB",
        "amount": 1248000,
        "category": "card",
        "time": "11:36"
      },
      {
        "id": "lunch",
        "merchant": "강식당",
        "amount": 12800,
        "category": "food",
        "time": "12:24"
      },
      {
        "id": "store",
        "merchant": "DK24 DBS미디어센터",
        "amount": 6800,
        "category": "store",
        "time": "18:55"
      },
      {
        "id": "coffee-20",
        "date": "2027.07.20",
        "merchant": "독앤캣플레이스 견국대점",
        "amount": 4800,
        "category": "coffee",
        "time": "08:32"
      },
      {
        "id": "lunch-20",
        "date": "2027.07.20",
        "merchant": "토리분식",
        "amount": 8500,
        "category": "food",
        "time": "12:18"
      },
      {
        "id": "books-20",
        "date": "2027.07.20",
        "merchant": "교보문고 묘현점",
        "amount": 18000,
        "category": "book",
        "time": "16:45"
      },
      {
        "id": "taxi-20",
        "date": "2027.07.20",
        "merchant": "카카오 T 블루",
        "amount": 13200,
        "category": "transport",
        "time": "19:26"
      },
      {
        "id": "store-20",
        "date": "2027.07.20",
        "merchant": "DK24 DBS미디어센터",
        "amount": 5600,
        "category": "store",
        "time": "22:10"
      }
    ]
  },
  "mail": {
    "accounts": [
      {
        "id": "yh",
        "name": "강영현",
        "email": "imkyhiyo@doke.cloud.com"
      },
      {
        "id": "dbs",
        "name": "강영현",
        "email": "kyhi@dbs.com"
      }
    ],
    "contacts": [
      {
        "name": "윤도운",
        "email": "imydwow@doke.cloud.com"
      }
    ],
    "mails": [
      {
        "id": "yh-sent-0",
        "deleted": true
      },
      {
        "id": "yh-sent-1",
        "deleted": true
      },
      {
        "id": "dbs-701",
        "account": "dbs",
        "folder": "inbox",
        "fromName": "윤도운",
        "from": "imydwow@doke.cloud.com",
        "to": "kyhi@dbs.com",
        "subject": "안녕하세요",
        "body": "보고 싶어요\n빨리 퇴근하세요\n\n도운 올림",
        "date": "2027-04-20T10:18:00+09:00",
        "timeLabel": "2027. 04. 20",
        "dateLabel": "2027. 04. 20. 10:18",
        "unread": false,
        "toName": "강영현",
        "template": "letter"
      },
      {
        "id": "dbs-702",
        "account": "dbs",
        "folder": "inbox",
        "fromName": "윤도운",
        "from": "imydwow@doke.cloud.com",
        "to": "kyhi@dbs.com",
        "subject": "저녁 메뉴 결정의 건",
        "body": "안녕하세요 윤도운입니다\n\n오늘 저녁 메뉴로 삼겹살이랑 오리고기 중에 뭐가 좋을까요?\n답장 주세요\n\n감사합니다",
        "date": "2027-07-15T15:02:00+09:00",
        "timeLabel": "2027. 07. 15",
        "dateLabel": "2027. 07. 15. 15:02",
        "unread": false,
        "toName": "강영현",
        "template": "letter"
      },
      {
        "id": "dbs-720",
        "account": "dbs",
        "folder": "inbox",
        "fromName": "문지원",
        "from": "benefits@dbs.com",
        "to": "kyhi@dbs.com",
        "subject": "[임직원 제휴] 호텔 예약 확정 안내",
        "body": "안녕하세요, 영현 님.\n복지팀 문지원입니다.\n\n신청해 주신 임직원 제휴 할인 건의 예약이 아래와 같이 확정되어 안내드립니다.\n\n[1. 예약 확정 내역]\n· 신청 서비스: 호텔 임직원 제휴 할인\n· 예약자: 강영현 (동행인 1인 포함 / 총 2인)\n· 이용 기간: 2027년 9월 16일(목) 체크인 ~ 2027년 9월 18일(토) 체크아웃\n· 예약 상태: 확정 완료\n\n[2. 체크인 시 필수 지참 사항]\n· 체크인 시 현장에서 재직증명서와 모바일 사원증을 모두 확인합니다.\n· 두 가지 증빙을 모두 제시하지 못할 경우 임직원 제휴 할인이 적용되지 않을 수 있으니, 출발 전에 반드시 준비해 주시기 바랍니다.\n· 재직증명서는 사내 그룹웨어에서 출력 및 발급 가능하며, 원활한 확인을 위해 출발 전 최신 발급본을 준비해 주시는 것을 권장합니다.\n\n[3. 변경·취소 및 이용 안내]\n· 예약 변경 및 취소: 이용일 기준 14일 전(2027년 9월 2일(목))까지 복지팀으로 회신 또는 사내 복지포털을 통해 신청해 주시기 바랍니다.\n· 호텔 이용 문의: 객실 어메니티, 부대시설, 체크인·아웃 세부 시간 등 그밖에 호텔 서비스 이용과 관련한 사항은 오르벨라 호텔 공식 홈페이지에서 확인 바랍니다.\n\n편안하고 즐거운 일정 되시길 바랍니다.\n감사합니다.\n\n문지원 드림.\n",
        "date": "2027-06-18T11:24:00+09:00",
        "timeLabel": "2027. 06. 18",
        "dateLabel": "2027. 06. 18. 11:24",
        "unread": false,
        "toName": "강영현",
        "template": "plain"
      },
      {
        "id": "dbs-721",
        "account": "yh",
        "folder": "inbox",
        "fromName": "OOTB",
        "from": "contact.kr@clientrelations.ootb.com",
        "to": "imkyhiyo@doke.cloud.com",
        "subject": "[OOTB] 상품 픽업 예약 안내",
        "body": "강영현 고객님, 안녕하세요.\nOOTB 더현대 서울 부티크입니다.\n\n주문하신 상품의 부티크 픽업 예약이 아래와 같이 확정되었습니다.\n\n──────────────────────────────\n예약 번호 : CL2708-025\n예약자명 : 강영현\n예약 상품 : 반지 2점 (픽업 주문)\n방문 일시 : 2027년 8월 25일(수) 14:00\n방문 매장 : OOTB 더현대 서울 부티크\n──────────────────────────────\n\n[방문 및 수령 안내]\n· 부티크 방문 시 예약자 성함과 예약 번호를 말씀해 주시기 바랍니다.\n· 상품은 주문자 본인 수령을 원칙으로 하며, 본인 확인을 위해 유효한 신분증과 본 예약 안내 메일(또는 주문 확인서)을 지참해 주시기 바랍니다.\n· 현장에서 반지 2점의 사이즈와 상품 상태를 최종 확인하신 후 보증서와 함께 수령하실 수 있습니다.\n· 예약 시간 기준 15분 이상 지연될 경우 부티크 상황에 따라 입장 대기가 발생할 수 있습니다.\n\n[보관 및 수령 기한 안내]\n· 예약된 픽업 예정일(2027년 8월 25일) 기준 7일 이내인 2027년 9월 1일(수)까지 방문 수령을 권장드립니다.\n· 일정 변경이 필요하신 경우 방문 전까지 Client Relations 또는 더현대 서울 부티크로 사전 연락 부탁드립니다.\n· 픽업 예정일로부터 14일(2027년 9월 8일(수))이 경과할 때까지 수령이 완료되지 않을 경우, 부티크 정책에 따라 주문이 자동 취소 및 환불 처리될 수 있습니다.\n\n감사합니다.\nOOTB 더현대 서울 부티크 드림.\n\n──────────────────────────────\nOOTB Client Relations\n전화 문의 : 0000-0000 (운영시간 10:30 - 19:00)\n이메일 : contact.kr@clientrelations.ootb.com\n\nOOTB 더현대 서울 부티크\n영업시간 : 월~목 10:30 - 20:00 / 금~일 10:30 - 20:30 (백화점 휴점일 휴무)\n\n본 메일은 예약 확인을 위해 발송되는 발신 전용 메일입니다.\n© OOTB Korea. All Rights Reserved.",
        "date": "2027-07-21T16:08:00+09:00",
        "timeLabel": "2027. 07. 21",
        "dateLabel": "2027. 07. 21. 16:08",
        "unread": false,
        "toName": "강영현",
        "template": "notice",
        "brand": "OOTB",
        "department": "더현대 서울 부티크",
        "heading": "부티크 픽업 예약이 확정되었습니다."
      },
      {
        "id": "dbs-1792565468504",
        "account": "dbs",
        "folder": "sent",
        "fromName": "강영현",
        "from": "kyhi@dbs.com",
        "to": "imydwow@doke.cloud.com",
        "subject": "RE: 안녕하세요",
        "body": "ㅡㅡ\n님아\n회사메일로 이런 거 보내지 말아주세요\n\n나도 보고 싶습니다\n\n강영현 드림\n\n-----Original Message-----\nFrom: \"윤도운\"<imydwow@doke.cloud.com>\nTo: \"강영현\" <kyhi@dbs.com>;\nCc:\nSubject: 안녕하세요",
        "date": "2027-04-20T10:25:00+09:00",
        "timeLabel": "2027. 04. 20",
        "dateLabel": "2027. 04. 20. 10:25",
        "unread": false,
        "toName": "윤도운",
        "template": "letter"
      },
      {
        "id": "dbs-1792565442821",
        "account": "dbs",
        "folder": "sent",
        "fromName": "강영현",
        "from": "kyhi@dbs.com",
        "to": "imydwow@doke.cloud.com",
        "subject": "RE: 저녁 메뉴 결정의 건",
        "body": "삼겹살 구워주세요\n마니\n\n-----Original Message-----\nFrom: \"윤도운\" <imydwow@doke.cloud.com>\nTo: \"강영현\" <kyhi@dbs.com>;\nCc:\nSubject: 저녁 메뉴 결정의 건",
        "date": "2027-07-15T15:50:00+09:00",
        "timeLabel": "2027. 07. 15",
        "dateLabel": "2027. 07. 15. 15:50",
        "unread": false,
        "toName": "윤도운",
        "template": "letter"
      },
      {
        "id": "dbs-recruitment-20270304",
        "account": "yh",
        "folder": "inbox",
        "fromName": "DBS 인사팀",
        "from": "hr@dbs.com",
        "to": "imkyhiyo@doke.cloud.com",
        "toName": "강영현",
        "subject": "[DBS] 2027년 신입사원 공개채용 최종 합격 안내",
        "date": "2027-03-04T10:00:00+09:00",
        "timeLabel": "2027. 03. 04",
        "dateLabel": "2027. 03. 04. 10:00",
        "unread": false,
        "template": "notice",
        "brand": "DBS",
        "department": "인재채용",
        "heading": "강영현 님의 최종 합격을 축하합니다.",
        "body": "강영현 님, 안녕하세요.\nDBS 인사팀입니다.\n\n2027년 신입사원 공개채용에 관심과 열정을 보내주셔서 감사합니다.\n최종 전형 결과, 강영현 님께서 최종 합격하셨음을 기쁜 마음으로 안내드립니다.\n\n[합격 및 배치 안내]\n채용 구분: 2027년 신입사원 공개채용\n성명: 강영현\n배치 본부: 경영본부\n배치 부서: 기획팀\n입사 예정일: 2027년 3월 15일(월)\n\n[입사 준비 안내]\n입사 의사 확인 및 제출 서류 안내는 채용 담당자가 별도로 연락드릴 예정입니다. 안내에 따라 기한 내 회신 부탁드립니다.\n세부 출근 장소와 시간, 입문 교육 일정은 최종 입사 안내 메일로 다시 전달드리겠습니다.\n\nDBS에서 함께할 강영현 님의 새로운 시작을 진심으로 응원합니다.\n감사합니다.\n\nDBS 인사팀 드림\nhr@dbs.com\n\n본 메일은 채용 전형 결과를 안내하기 위한 메일입니다.",
        "previewOnly": true
      }
    ]
  },
  "weather": {
    "year": 2026,
    "location": "묘현동",
    "station": "서울 ASOS 108",
    "sources": {
      "observations": "https://www.weather.go.kr/w/weather/land/city-obs.do?auto_man=m&mode=0&reg=100&stn=108&tm=2026.8.25.23:00&type=t99",
      "daily": "https://wooaweather.wooahouse.com/station/%EC%84%9C%EC%9A%B8/2026-08/"
    },
    "notes": "묘현동 표시. 서울 관측소 2026-08-25 관측: 12시 29.7℃ 구름많음, 일 최저25.2 최고32.7 누적강수20.1mm. 강수확률과 풍속은 확인되지 않아 표시하지 않음. 19~23시 일기 공란은 마지막 확인된 맑음 상태로 표시.",
    "cities": {
      "seoul": {
        "2026-08-25": {
          "high": 32.7,
          "low": 25.2,
          "rain": 20.1,
          "current": 29.7,
          "condition": "cloudy"
        },
        "2026-08-26": {
          "low": 24.8,
          "high": 31,
          "rain": 0,
          "condition": "partly"
        },
        "2026-08-27": {
          "low": 25.2,
          "high": 32.5,
          "rain": 0,
          "condition": "partly"
        },
        "2026-08-28": {
          "low": 25.2,
          "high": 30.1,
          "rain": 1.3,
          "condition": "rain"
        },
        "2026-08-29": {
          "low": 25.2,
          "high": 31.3,
          "rain": 0,
          "condition": "partly"
        },
        "2026-08-30": {
          "low": 23.3,
          "high": 28.5,
          "rain": 0,
          "condition": "partly"
        },
        "2026-08-31": {
          "low": 23.2,
          "high": 25.8,
          "rain": 34.8,
          "condition": "rain"
        }
      }
    },
    "observations": [
      {
        "hour": 12,
        "temp": 29.7,
        "condition": "cloudy",
        "rain": 20.1
      },
      {
        "hour": 13,
        "temp": 30.5,
        "condition": "cloudy",
        "rain": 20.1
      },
      {
        "hour": 14,
        "temp": 31.6,
        "condition": "cloudy",
        "rain": 20.1
      },
      {
        "hour": 15,
        "temp": 32.1,
        "condition": "clear",
        "rain": 20.1
      },
      {
        "hour": 16,
        "temp": 32.2,
        "condition": "cloudy",
        "rain": 20.1
      },
      {
        "hour": 17,
        "temp": 32.3,
        "condition": "clear",
        "rain": 20.1
      },
      {
        "hour": 18,
        "temp": 31.6,
        "condition": "clear",
        "rain": 20.1
      },
      {
        "hour": 19,
        "temp": 30.1,
        "condition": "clear",
        "rain": 20.1
      },
      {
        "hour": 20,
        "temp": 29,
        "condition": "clear",
        "rain": 20.1
      },
      {
        "hour": 21,
        "temp": 28.2,
        "condition": "clear",
        "rain": 20.1
      },
      {
        "hour": 22,
        "temp": 27.7,
        "condition": "clear",
        "rain": 20.1
      },
      {
        "hour": 23,
        "temp": 27.3,
        "condition": "clear",
        "rain": 20.1
      }
    ]
  },
  "media": {
    "faceTime": {
      "ringMilliseconds": 10000
    },
    "kakao": {}
  },
  "messageTimings": {
    "firstReplyDelay": 1200,
    "typing": 1050,
    "received": 230,
    "replyPause": 520,
    "sent": 400,
    "followupDelay": 650
  },
  "utility": {
    "notes": [
      {
        "id": "note-1",
        "title": "졸업생 특강 대본",
        "body": "안녕하세요",
        "date": "2027-06-19T12:19:00+09:00",
        "folder": "personal"
      }
    ],
    "diary": [
      {
        "id": "diary-1",
        "title": "도운이에게",
        "body": "도운아\n너에게는 늘 미안하기도, 고맙기도 한 것 같다.\n어쩌면 전혀 다른 삶을 살았을 우리가\n이렇게 운명처럼 모여 함께했다는 건\n정말 아직까지도 신기 한 것 같아.\n서로를 위한 진심.\n이것만은 시간이 흐를수록 더욱 커진 것 같아.\n갈수록 애틋해지고 서로의 행복을 바라게 됐지.\n우리 앞으로도 잘 살아보자.\n도운아 너는 정말\n세상에서 가장 사랑스러운 존재니까.",
        "date": "2027년 8월 22일"
      }
    ],
    "files": [
      {
        "id": "folder-1",
        "name": "DBS",
        "items": [
          {
            "id": "file-1",
            "name": "",
            "body": "",
            "src": ""
          }
        ],
        "count": 95,
        "disabled": true
      },
      {
        "id": "folder-2",
        "name": "밀라노 계획",
        "count": 8,
        "disabled": true,
        "items": []
      },
      {
        "id": "folder-3",
        "name": "강의자료",
        "count": 25,
        "disabled": true,
        "items": []
      },
      {
        "id": "folder-4",
        "name": "SPIKE 멘토링",
        "count": 93,
        "disabled": true,
        "items": []
      },
      {
        "id": "folder-5",
        "name": "도우니",
        "count": 12,
        "disabled": true,
        "items": []
      },
      {
        "id": "folder-6",
        "name": "백업",
        "count": 19,
        "disabled": true,
        "items": []
      }
    ],
    "voice": [
      {
        "id": "voice-1",
        "name": "윤도운이님과 통화",
        "date": "2027-08-25T12:19:00+09:00",
        "file": "sound/클투.mp3",
        "transcript": "",
        "duration": 0
      },
      {
        "id": "deleted-voice-1",
        "name": "강동구 성내동",
        "date": "2026-12-04T12:19:00+09:00",
        "file": "sound/지도.mp3",
        "transcript": "",
        "duration": 0,
        "deleted": true
      }
    ],
    "gemini": {
      "greeting": "영현님, 안녕하세요.\n어떻게 도와드릴까요?",
      "history": [
        {
          "id": "past-question-1",
          "title": "자연스럽게 선물 주는 방법 탐색",
          "messages": [],
          "disabled": true
        },
        {
          "id": "past-question-2",
          "title": "시리에게 도운이에게 전화 요청",
          "messages": [
            {
              "role": "user",
              "text": "시리야 윤동이한테 전화 해줘."
            },
            {
              "role": "model",
              "text": "최윤동 님에게 전화를 걸까요?"
            },
            {
              "role": "user",
              "text": "왜 네가 대답하는 거야? 윤동이 말고 도운이."
            },
            {
              "role": "model",
              "text": "김도훈 님에게 전화를 걸까요?"
            },
            {
              "role": "user",
              "text": "도훈이 말고 도운이라고."
            },
            {
              "role": "model",
              "text": "먼저 [전화] 어플의 접근 권한을 허용해주세요."
            },
            {
              "role": "user",
              "text": "시리야!"
            }
          ],
          "disabled": false
        },
        {
          "id": "past-question-3",
          "title": "원문 번역 요청",
          "messages": [],
          "disabled": true
        },
        {
          "id": "past-question-4",
          "title": "부산에서 제일 맛있는 횟집을 찾는 요청",
          "messages": [],
          "disabled": true
        },
        {
          "id": "past-question-5",
          "title": "기획안 오탈자 확인",
          "messages": [],
          "disabled": true
        },
        {
          "id": "past-question-6",
          "title": "낚시할 때 지켜야 하는 규칙 검색",
          "messages": [],
          "disabled": true
        },
        {
          "id": "past-question-7",
          "title": "강아지랑 사이좋게 지내는 법 탐색",
          "messages": [],
          "disabled": true
        }
      ],
      "replies": []
    },
    "wavve": {
      "profileImage": "",
      "history": [
        {
          "id": "history-1",
          "title": "with 도운, Young K",
          "thumbnail": "imges/데프라썸네일.jpeg",
          "video": "vid/데프라.mp4"
        },
        {
          "id": "history-2",
          "title": "I Loved You",
          "thumbnail": "imges/알럽듀썸네일.jpeg",
          "video": "vid/알럽듀.mov"
        },
        {
          "id": "history-3",
          "title": "Ep.4 도운이의 낚시 뮤직비디오",
          "thumbnail": "imges/문득썸네일.jpeg",
          "video": "vid/문득.MP4"
        },
        {
          "id": "history-4",
          "title": "#얼간아이돌 [도운&영케이 2편]",
          "thumbnail": "imges/얼간아이돌썸네일.jpeg",
          "video": "vid/얼간아이돌.MP4"
        },
        {
          "id": "history-5",
          "title": "EP.4 | 늘 새로워 짜릿해! 전통놀이 특집",
          "thumbnail": "imges/까불지마썸네일.jpeg",
          "video": "vid/숏폼전쟁.MP4"
        }
      ],
      "favorites": [
        {
          "title": "이터널 선샤인",
          "thumbnail": "imges/이터널선샤인.jpeg"
        },
        {
          "title": "메리 포핀스",
          "thumbnail": "imges/메리포핀스.jpeg"
        },
        {
          "title": "보스 베이비",
          "thumbnail": "imges/보스베이비.jpeg"
        },
        {
          "title": "하이큐!! 재능과 센스",
          "thumbnail": "imges/재능과센스.jpeg"
        },
        {
          "title": "6DAYS",
          "thumbnail": "imges/식스데이즈.jpeg"
        },
        {
          "title": "미 비포 유",
          "thumbnail": "imges/미비포유.jpeg"
        }
      ]
    }
  },
  "instagram": {
    "accounts": {
      "me": {
        "name": "강영현",
        "username": "from_kyh ",
        "followers": 1219,
        "following": 93,
        "note": "윤도운 바보",
        "hasStory": false
      },
      "peer": {
        "name": "윤도운",
        "username": "d.ddablue",
        "followers": 825,
        "following": 95
      },
      "friend": {
        "name": "박성운",
        "username": "gkdigrp"
      },
      "minjae": {
        "name": "김민재",
        "username": "vlsdksroRhc"
      },
      "junseo": {
        "name": "이준서",
        "username": "cjfja"
      },
      "yujin": {
        "name": "박유진",
        "username": "cndjremfdl"
      },
      "haneul": {
        "name": "정하늘",
        "username": "gksdkfma"
      }
    },
    "logo": "imges/original/instagram-wordmark.svg",
    "otherStories": [
      "friend",
      "minjae",
      "junseo",
      "yujin",
      "haneul"
    ],
    "posts": [
      {
        "owner": "peer",
        "caption": "피크닉",
        "time": "6월 12일",
        "song": "",
        "likes": 824,
        "liked": false,
        "comments": [
          {
            "account": "me",
            "text": "좋 았 다",
            "time": "8시간",
            "liked": false,
            "id": "dowoon-1-comment-1",
            "displayName": "@from_kyh ",
            "name": "from_kyh ",
            "photo": "",
            "replies": [
              {
                "account": "peer",
                "text": "다음엔 도시락 형이 싸라 이씨",
                "time": "8시간",
                "liked": false,
                "id": "dowoon-1-comment-1-reply-1",
                "parentCommentId": "dowoon-1-comment-1",
                "replyToId": "dowoon-1-comment-1",
                "name": "d.ddablue",
                "photo": "",
                "replies": []
              },
              {
                "id": "comment-1797273872650",
                "account": "me",
                "replyTo": "d.ddablue",
                "replyToId": "dowoon-1-comment-1-reply-1",
                "name": "from_kyh ",
                "text": "싫다!",
                "time": "방금",
                "parentCommentId": "dowoon-1-comment-1",
                "photo": "",
                "replies": []
              },
              {
                "id": "comment-1797273880892",
                "account": "peer",
                "replyTo": "from_kyh",
                "replyToId": "comment-1797273872650",
                "name": "from_kyh ",
                "text": "아오 얄미워 콱 그냥",
                "time": "방금",
                "parentCommentId": "dowoon-1-comment-1",
                "displayName": "d.ddablue",
                "photo": "",
                "replies": []
              },
              {
                "id": "comment-1797273912634",
                "account": "me",
                "replyTo": "from_kyh",
                "replyToId": "comment-1797273880892",
                "name": "from_kyh ",
                "text": "그럼 니가 나보다 먼저 태어나든가",
                "time": "방금",
                "parentCommentId": "dowoon-1-comment-1",
                "photo": "",
                "replies": []
              },
              {
                "id": "comment-1797273921468",
                "account": "me",
                "replyTo": "d.ddablue",
                "replyToId": "comment-1797273880892",
                "name": "from_kyh ",
                "text": "동방예의지국에서 이씨",
                "time": "방금",
                "parentCommentId": "dowoon-1-comment-1",
                "displayName": "from_kyh",
                "photo": "",
                "replies": []
              }
            ]
          }
        ],
        "id": "dowoon-1",
        "profileLiked": true,
        "showInFeed": true,
        "commentCount": 38
      },
      {
        "owner": "peer",
        "caption": "백수된김에 내조해봄",
        "time": "3월 26일",
        "song": "",
        "likes": 498,
        "liked": false,
        "comments": [],
        "id": "dowoon-2",
        "profileLiked": true,
        "showInFeed": false,
        "commentCount": 34
      },
      {
        "owner": "me",
        "caption": "🎤",
        "time": "6월 19일",
        "likes": 990,
        "liked": false,
        "comments": [
          {
            "account": "me",
            "text": "ㅋㅋㅋ",
            "time": "방금",
            "liked": false,
            "id": "younghyun-1-comment-1",
            "replies": []
          }
        ],
        "id": "younghyun-1",
        "profileLiked": false,
        "showInFeed": false,
        "commentCount": 28
      },
      {
        "id": "younghyun-2",
        "owner": "me",
        "caption": "🎣",
        "time": "5월 5일",
        "likes": 1218,
        "liked": false,
        "profileLiked": false,
        "showInFeed": true,
        "comments": [
          {
            "account": "peer",
            "text": "우리 맨날 어린이날 하자",
            "time": "4일",
            "liked": false,
            "id": "dowoon-2-comment-1",
            "displayName": "@d.ddablue ",
            "name": "from_kyh ",
            "photo": "",
            "replies": [
              {
                "id": "comment-1797255572779",
                "text": "어른이 유튜브 그만 보고 잘 준비해",
                "account": "me",
                "parentCommentId": "dowoon-2-comment-1",
                "replyToId": "dowoon-2-comment-1",
                "name": "from_kyh ",
                "photo": "",
                "replies": []
              }
            ]
          }
        ],
        "commentCount": 43
      },
      {
        "id": "younghyun-3",
        "owner": "me",
        "caption": "BABO 🦑",
        "time": "2026년 10월 3일",
        "likes": 836,
        "liked": false,
        "profileLiked": false,
        "showInFeed": false,
        "comments": [],
        "commentCount": 39
      },
      {
        "id": "younghyun-4",
        "owner": "me",
        "caption": "🗼",
        "time": "2026년 2월 14일",
        "likes": 1192,
        "liked": false,
        "profileLiked": false,
        "showInFeed": false,
        "comments": [],
        "commentCount": 46
      },
      {
        "id": "younghyun-5",
        "owner": "me",
        "caption": "🛩️🛩️",
        "time": "2025년 10월 18일",
        "likes": 823,
        "liked": false,
        "profileLiked": false,
        "showInFeed": false,
        "comments": [],
        "commentCount": 48
      },
      {
        "id": "younghyun-6",
        "owner": "me",
        "caption": "☀️",
        "time": "2024년 9월 14일",
        "likes": 998,
        "liked": false,
        "profileLiked": false,
        "showInFeed": false,
        "comments": [],
        "commentCount": 32
      },
      {
        "id": "younghyun-7",
        "owner": "me",
        "caption": "🌅",
        "time": "2024년 2월 8일",
        "likes": 948,
        "liked": false,
        "profileLiked": false,
        "showInFeed": false,
        "comments": [],
        "commentCount": 57
      },
      {
        "id": "dowoon-3",
        "owner": "peer",
        "caption": "캠핑장 사장님이 찍어줌",
        "time": "1월 24일",
        "likes": 587,
        "liked": false,
        "profileLiked": true,
        "showInFeed": false,
        "comments": [],
        "commentCount": 29
      }
    ],
    "ownStories": [
      {
        "photo": "",
        "time": "1시간",
        "text": "",
        "duration": 7000
      }
    ],
    "stories": [
      {
        "time": "11시간",
        "text": "",
        "duration": 7000
      },
      {
        "time": "11시간",
        "text": "",
        "duration": 7000
      }
    ],
    "conversations": [
      {
        "account": "peer",
        "unread": 0,
        "preview": "까비",
        "messages": [
          {
            "date": "7월 21일 11:30"
          },
          {
            "sender": "them",
            "text": "나 일있어서 방송국쪽인데"
          },
          {
            "sender": "them",
            "text": "점심 같이 먹을래?"
          },
          {
            "sender": "me",
            "text": "나도 외근 쏘리"
          },
          {
            "sender": "them",
            "text": "까비"
          }
        ],
        "id": "dowoon-dm"
      },
      {
        "unread": 0,
        "preview": "전송됨",
        "messages": [
          {
            "date": "7월 18일 18:46"
          },
          {
            "sender": "them",
            "text": "너 나 만날 때도 걔랑 잘 놀았잖아"
          },
          {
            "sender": "them",
            "text": "그러니까 나랑도 그냥 그렇게 지내자고"
          }
        ],
        "name": "박성운",
        "username": "",
        "photo": "",
        "blocked": true,
        "id": "blocked-friend"
      },
      {
        "unread": 0,
        "preview": "전송됨",
        "messages": [
          {
            "date": "7월 1일 02:48"
          },
          {
            "sender": "them",
            "text": "윤ㄷㅇ뭉리앙 그낭 친구ㅏㅁ라면서"
          }
        ],
        "name": "김민재",
        "username": "",
        "photo": "",
        "blocked": true,
        "id": "blocked-minjae"
      },
      {
        "id": "nayoung-dm",
        "name": "송나영",
        "username": "",
        "photo": "",
        "unread": 0,
        "preview": "악몽같다",
        "blocked": false,
        "messages": [
          {
            "date": "2026년 11월 27일 18:12"
          },
          {
            "sender": "me",
            "text": "나 어제 도운이랑 키스한 거 같은데"
          },
          {
            "sender": "them",
            "text": "?"
          },
          {
            "sender": "me",
            "text": "이거 꿈인가?"
          },
          {
            "sender": "them",
            "text": "이 얘기를 듣고 있는 내가 지금 개꿈 꾸는 거 같다"
          },
          {
            "sender": "them",
            "text": "이참에 손절해라 그냥"
          },
          {
            "date": "2026년 11월 28일 01:22"
          },
          {
            "sender": "me",
            "text": "사귀기로 했어"
          },
          {
            "sender": "them",
            "text": "악몽같다"
          }
        ]
      },
      {
        "id": "blocked-seokjun",
        "name": "최석준",
        "username": "",
        "photo": "",
        "unread": 0,
        "preview": "전송됨",
        "blocked": true,
        "messages": [
          {
            "date": "2026년 11월 19일 21:33"
          },
          {
            "sender": "them",
            "text": "바람피운 거 내가 백 번 잘못하긴 했는데"
          },
          {
            "sender": "them",
            "text": "솔직히 너도 다를 거 없잖아"
          },
          {
            "sender": "them",
            "text": "너 걔랑 진짜 아무것도 없어?"
          }
        ]
      },
      {
        "id": "blocked-junjae",
        "name": "정준재",
        "username": "",
        "photo": "",
        "unread": 0,
        "preview": "전송됨",
        "blocked": true,
        "messages": [
          {
            "date": "2026년 10월 4일 19:49"
          },
          {
            "sender": "them",
            "text": "영현아 그래도 교회는 나오면 안될까?"
          },
          {
            "sender": "them",
            "text": "너 없으면 누가 베이스 쳐"
          }
        ]
      },
      {
        "id": "youngjun-dm",
        "name": "허영준",
        "username": "",
        "photo": "",
        "unread": 0,
        "preview": "교수님들도 가는 거라 필참이랬어",
        "blocked": false,
        "messages": [
          {
            "date": "2026년 9월 22일 11:02"
          },
          {
            "sender": "them",
            "text": "제발"
          },
          {
            "sender": "me",
            "text": "만나는 사람 있다니까"
          },
          {
            "sender": "them",
            "text": "질투유발용으로 딱이네"
          },
          {
            "sender": "me",
            "text": "그리고 오늘 저녁에 도운이 공연 있어"
          },
          {
            "sender": "them",
            "text": "걔가 너 놀아준대?"
          },
          {
            "sender": "me",
            "text": "내가 놀아주러 가는 거야"
          },
          {
            "sender": "them",
            "text": "실음 오늘 공연 끝나고 찬조 온 애들이랑 뒤풀이 한다던데"
          },
          {
            "sender": "them",
            "text": "교수님들도 가는 거라 필참이랬어"
          }
        ]
      }
    ],
    "suggestedNames": [
      "이준서",
      "박유진"
    ],
    "feedPostIds": [
      "dowoon-1",
      "younghyun-2"
    ]
  },
  "safari": {
    "tabs": {
      "profiles": {
        "younghyun": {
          "name": "강영현"
        },
        "dowoon": {
          "name": "윤도운"
        }
      },
      "ring": {
        "query": "이십대 후반 남자 커플링 추천",
        "results": [
          {
            "id": "ring-1",
            "site": "네이버 블로그",
            "url": "https://m.blog.naver.com",
            "title": "20대 후반 커플 #OOTB 커플링 후기 💍",
            "preview": "저희는 너무 화려한 디자인보다는 깔끔하고 오래 착용할 수 있는 디자인 위주로. ...",
            "date": "2026. 02. 18."
          },
          {
            "id": "ring-2",
            "site": "OOTB",
            "url": "https://ootb.com › collection",
            "title": "OOTB | Collection 2027 ",
            "preview": "",
            "date": "커플링 · 링 사이즈 가이드"
          },
          {
            "id": "ring-3",
            "site": "네이버 카페",
            "url": "https://m.cafe.naver.com",
            "title": "남자가 착용하기 무난한 커플링 추천 부탁드려욤",
            "preview": "남친은 이십대 후반이구요. 매일 착용할 거라 편하고 무난한 디자인이면 좋겠는...",
            "date": "2027. 7. 12."
          },
          {
            "id": "ring-4",
            "site": "네이버 블로그",
            "url": "https://m.blog.naver.com",
            "title": "커플링 맞추기 전에 알아두면 좋은 것들",
            "preview": "몰래 반지 호수 재는 법 / 각인 문구 추천 / 디자이너 브랜드 목록",
            "date": "2027. 6. 29."
          }
        ]
      },
      "blogs": [
        {
          "id": "drum",
          "name": "햇님드럼학원",
          "author": "햇님드럼학원",
          "title": "3월 3주차 학원 이야기",
          "category": "학원 일상",
          "date": "2027. 3. 23. 14:39",
          "photo": "imges/도운쌤.JPG",
          "body": "지난주 합주실 대청소 중 비보잉(?)을 뽐낸 도운샘\n어깨 탈골로 당분간 레슨 쉬어갑니다 ^^;",
          "likes": 9,
          "commentCount": 5,
          "owned": false,
          "comments": []
        },
        {
          "id": "younghyun",
          "name": "Stay HAAAAAAAAAPY!",
          "author": "영현",
          "title": "요즈음",
          "category": "일상",
          "date": "2026. 9. 21. 21:19",
          "photo": "imges/찬양팀합주.jpg",
          "introPhoto": "imges/영현블로그추가1.JPG",
          "introBody": "주일 예배!\n맛있는 밥 감사합니다",
          "body": "찬양팀 합주 ㅎㅎ\n끝나고 준재형이랑 초밥 먹었다",
          "likes": 2,
          "commentCount": 7,
          "owned": true,
          "comments": [
            {
              "id": "blog-c1",
              "author": "정준재",
              "text": "손가락 괜찮아? 그거 약 잘 발라야 돼",
              "date": "2026. 9. 21. 22:03",
              "reply": false,
              "owner": false
            },
            {
              "id": "blog-c2",
              "author": "영현",
              "text": "ㅠㅠ 근데 저 연고 형 차에 놓고 내린 것 같아요",
              "date": "2026. 9. 21. 22:19",
              "reply": true,
              "owner": true
            },
            {
              "id": "blog-c6",
              "author": "정준재",
              "text": "그래? 그럼 내일 잠깐 볼래?",
              "date": "2026. 9. 21. 22:24",
              "reply": true,
              "owner": false
            },
            {
              "id": "blog-c7",
              "author": "영현",
              "text": "네에 ㅎㅎ",
              "date": "2026. 9. 21. 22:27",
              "reply": true,
              "owner": true
            },
            {
              "id": "blog-c3",
              "author": "윤도운",
              "text": "거기 나랑 가기로 했잖아",
              "date": "2026. 9. 22. 12:19",
              "reply": false,
              "owner": false,
              "secret": true
            },
            {
              "id": "blog-c4",
              "author": "윤도운",
              "text": "봐라인마랑갔다고했지내가",
              "date": "2027. 1. 24. 23:08",
              "reply": false,
              "owner": false,
              "secret": true
            },
            {
              "id": "blog-c5",
              "author": "영현",
              "text": "별걸 다 기억하네 진짜",
              "date": "2027. 1. 24. 23:09",
              "reply": true,
              "owner": true,
              "secret": true
            }
          ]
        }
      ]
    },
    "author": "비공개",
    "title": "눈치가 없는 건지 겁이 많은 건지",
    "body": "일단 몇 대 때려볼까요\n이 정도 기다려줬으면 많이 참았는데",
    "category": "연애",
    "date": "2023.01.08.",
    "answers": [
      {
        "id": "answer-1",
        "name": "비공개 사용자",
        "text": "어케 함요?",
        "delay": 2600,
        "date": "2023.02.17."
      }
    ],
    "views": 825,
    "commentCount": 9,
    "comments": [
      {
        "id": "comment-1",
        "text": "군대 갔어요",
        "author": "비공개",
        "date": "23.02.18. 12:19"
      },
      {
        "id": "comment-2",
        "text": "님이요?",
        "author": "답변 작성자",
        "date": "23.02.18. 12:24"
      },
      {
        "id": "comment-3",
        "text": "개가요",
        "author": "비공개",
        "date": "23.02.18. 12:44"
      },
      {
        "id": "comment-4",
        "text": "개 X 걔 O",
        "author": "2e****",
        "date": "23.02.20. 08:25"
      },
      {
        "id": "comment-5",
        "text": "개새끼",
        "author": "비공개",
        "date": "23.02.20. 08:40"
      },
      {
        "id": "comment-6",
        "text": "아~",
        "author": "2e****",
        "date": "23.02.20. 09:07"
      },
      {
        "id": "comment-7",
        "text": "취소",
        "author": "비공개",
        "date": "26.11.28. 12:19"
      },
      {
        "id": "comment-8",
        "text": "아니 사귀는데 삼년 걸린거임?",
        "author": "답변 작성자",
        "date": "26.11.28. 13:23"
      },
      {
        "id": "comment-9",
        "text": "십 년 걸렸어요",
        "author": "비공개",
        "date": "26.11.30. 11:26"
      }
    ]
  },
  "settings": {
    "answerGuide": {
      "linkLabel": "강영현의 iPhone이 어떻게 굴러가는지 보기...",
      "title": "강영현의 iPhone이 어떻게 굴러가는지 보기",
      "body": "잠금화면에서 <암호를 잊어버렸습니까?> 선택 시 긴급 통화 이벤트 없이 홈 화면에 진입할 수 있습니다. 카카오톡에서 도운이를 불러보세요. <keyword: 윤도운, 도운아, 자기야>. + 버튼을 누르면 사진을 보낼 수 있습니다. 인스타그램에서 간단한 디엠을 주고받을 수 있습니다(뻔한 대화만 가능합니다... 미안합니다). 슈뢰딩거의 제미나이. 눌러보기 전까진 어느 상자에 답변이 있는지 알 수 없습니다. 지도앱에서 음성 메모로 넘어가는 건 버그가 아닙니다. 배달을... 시켜볼 수 있을까요? 채우는 건 오래 걸렸는데 풀어놓으니까 든 게 별로 없네요. 오류가 생기면 디엠이나 스핀으로 알려주세요. 도케합시다. 안녕."
    },
    "family": {
      "representative": "강영현",
      "member": "윤도운",
      "memberInitials": "도운",
      "subscription": "1개의 공유 중인 구독",
      "purchaseSharing": "활성화 함",
      "locationSharing": "가족과 공유하고 있음"
    }
  }
};
