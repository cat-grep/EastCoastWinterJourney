/* Trip content. Text is either a plain string (same in both languages) or { zh, en }.
   Day item: { time, type (art|history|maps|stage|food|transit|stay), art (fallback illustration),
     title, desc, price?, tags? (booked|optional|option1|option2), links? [{label, url}],
     places [placeKey...]  - or for transit: from, to, mode (walk|bus|train|flight) }
   Guide entry: { title, where?, note, star?, wiki?, zhWiki?, img? } */
window.TRIP = {
 "cities": [
  {
   "id": "dc",
   "name": {
    "zh": "華盛頓",
    "en": "Washington DC"
   },
   "en": "Washington DC",
   "dates": "12/25–1/1",
   "nights": 7,
   "theme": {
    "zh": "國家藝術、歷史、地圖",
    "en": "National art, history and maps"
   },
   "stay": "istreet",
   "photo": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/United_States_Capitol_-_west_front.jpg/960px-United_States_Capitol_-_west_front.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "page": "https://commons.wikimedia.org/wiki/File:United_States_Capitol_-_west_front.jpg",
    "by": "Architect of the Capitol",
    "lic": "Public domain"
   },
   "transit": {
    "name": "WMATA / SmarTrip",
    "fare": {
     "zh": "單程 $2.25；7-Day Regional Bus Pass $13.50",
     "en": "Single ride $2.25; 7-Day Regional Bus Pass $13.50"
    },
    "note": {
     "zh": "首次刷卡啟用；12/25 啟用則用到 12/31。",
     "en": "Starts on first tap; from 12/25 it runs through 12/31."
    },
    "url": "https://www.wmata.com/pay/pay-passes.html"
   },
   "links": []
  },
  {
   "id": "phl",
   "name": {
    "zh": "費城",
    "en": "Philadelphia"
   },
   "en": "Philadelphia",
   "dates": "1/1–1/4",
   "nights": 3,
   "theme": {
    "zh": "印象派、雕塑、建國史",
    "en": "Impressionism, sculpture, founding history"
   },
   "stay": "apple",
   "photo": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Philly_skyline_from_PMA.JPG/960px-Philly_skyline_from_PMA.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "page": "https://commons.wikimedia.org/wiki/File:Philly_skyline_from_PMA.JPG",
    "by": "Smallbones",
    "lic": "CC0"
   },
   "transit": {
    "name": "SEPTA",
    "fare": {
     "zh": "單程 $2.90",
     "en": "Single ride $2.90"
    },
    "note": {
     "zh": "同一張卡感應；兩小時內前兩次合資格轉乘免費。",
     "en": "Tap the same card; the first two eligible transfers within 2 h are free."
    },
    "url": "https://www.septa.org/"
   },
   "links": [
    {
     "label": "Philadelphia TKTS",
     "url": "https://www.phlvisitorcenter.com/tkts"
    }
   ]
  },
  {
   "id": "nyc",
   "name": {
    "zh": "紐約",
    "en": "New York City"
   },
   "en": "New York City",
   "dates": "1/4–1/9",
   "nights": 5,
   "theme": {
    "zh": "世界藝術、圖書館、百老匯",
    "en": "World art, libraries, Broadway"
   },
   "stay": "hinyc",
   "photo": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/New_York_City_skyline_from_ferry.jpg/960px-New_York_City_skyline_from_ferry.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "page": "https://commons.wikimedia.org/wiki/File:New_York_City_skyline_from_ferry.jpg",
    "by": "FrameOverdose",
    "lic": "CC0"
   },
   "transit": {
    "name": "MTA / OMNY",
    "fare": {
     "zh": "單程 $3；7 日上限 $35",
     "en": "$3 per ride; capped at $35 per 7 days"
    },
    "note": {
     "zh": "合資格普通公車；同一張卡。",
     "en": "Eligible local buses; use the same card."
    },
    "url": "https://bustime.mta.info/"
   },
   "links": [
    {
     "label": "NYC TKTS",
     "url": "https://www.tdf.org/discount-ticket-programs/tkts-by-tdf/tkts-live/"
    }
   ]
  },
  {
   "id": "bos",
   "name": {
    "zh": "波士頓",
    "en": "Boston"
   },
   "en": "Boston",
   "dates": "1/9–1/13",
   "nights": 4,
   "theme": {
    "zh": "收藏、古典音樂、龍蝦",
    "en": "Collections, classical music, lobster"
   },
   "stay": "hiboston",
   "photo": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Boston-skyline.jpg/960px-Boston-skyline.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    "page": "https://commons.wikimedia.org/wiki/File:Boston-skyline.jpg",
    "by": "Joe Valentine (see here)",
    "lic": "CC0"
   },
   "transit": {
    "name": "MBTA",
    "fare": {
     "zh": "普通公車 $1.70",
     "en": "Local bus $1.70"
    },
    "note": {
     "zh": "感應信用卡／手機錢包；地面公車優先。",
     "en": "Tap a card or phone wallet; buses first."
    },
    "url": "https://www.mbta.com/trip-planner/"
   },
   "links": []
  }
 ],
 "days": [
  {
   "n": 1,
   "date": "2026-12-25",
   "label": {
    "zh": "12/25（五）",
    "en": "Fri 25 Dec"
   },
   "cities": [
    "dc"
   ],
   "title": {
    "zh": "聖誕抵達華盛頓",
    "en": "Christmas arrival in Washington"
   },
   "stay": "istreet",
   "items": [
    {
     "time": "09:27–10:55 CT",
     "type": "transit",
     "art": "flight",
     "title": {
      "zh": "去程航班｜→ 芝加哥 ORD",
      "en": "Outbound flight | → Chicago ORD"
     },
     "desc": {
      "zh": "芝加哥轉機 2 小時 20 分鐘。",
      "en": "2 h 20 min connection in Chicago."
     },
     "tags": [
      "booked"
     ],
     "from": "msn",
     "to": "ord",
     "mode": "flight",
     "links": [
      {
       "label": {
        "zh": "官方交通／路線",
        "en": "Official info"
       },
       "url": "https://www.aa.com/"
      }
     ]
    },
    {
     "time": "13:15 CT–16:23 ET",
     "type": "transit",
     "art": "flight",
     "title": {
      "zh": "轉機航班｜ORD → BWI",
      "en": "Connecting flight | ORD → BWI"
     },
     "desc": {
      "zh": "抵達 Baltimore/Washington International Airport。",
      "en": "Arrive at Baltimore/Washington International Airport."
     },
     "tags": [
      "booked"
     ],
     "from": "ord",
     "to": "bwi",
     "mode": "flight",
     "links": [
      {
       "label": {
        "zh": "官方交通／路線",
        "en": "Official info"
       },
       "url": "https://www.aa.com/"
      }
     ]
    },
    {
     "time": "16:23–17:28 ET",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "BWI 機場接駁",
      "en": "BWI shuttle to rail station"
     },
     "desc": {
      "zh": "Lower Level 2、8、15、17 號門外候車，目標 17:28 抵鐵路站。若延誤在發車前用 Flex 改票。",
      "en": "Wait outside Lower Level doors 2, 8, 15 or 17; aim to reach the station by 17:28. If delayed, change the Flex ticket before departure."
     },
     "price": {
      "zh": "免費",
      "en": "Free"
     },
     "from": "bwi",
     "to": "bwirail",
     "mode": "bus",
     "links": [
      {
       "label": {
        "zh": "官方交通／路線",
        "en": "Official info"
       },
       "url": "https://bwiairport.com/to-from-bwi/transportation/transit/amtrak/"
      }
     ]
    },
    {
     "time": "17:58–18:30 ET",
     "type": "transit",
     "art": "train",
     "title": {
      "zh": "Amtrak｜BWI → Washington Union Station",
      "en": "Amtrak | BWI → Washington Union Station"
     },
     "desc": {
      "zh": "Northeast Regional，Coach Flex。",
      "en": "Northeast Regional, Coach Flex."
     },
     "tags": [
      "booked"
     ],
     "from": "bwirail",
     "to": "union_dc",
     "mode": "train",
     "links": [
      {
       "label": {
        "zh": "官方交通／路線",
        "en": "Official info"
       },
       "url": "https://www.amtrak.com/"
      }
     ]
    },
    {
     "time": "18:30–19:30",
     "type": "transit",
     "art": "bus",
     "title": "Union Station → Chinatown",
     "desc": {
      "zh": "D20 西行候選；首次使用 SmarTrip 七日券。聖誕班次或行李不便則叫車。",
      "en": "Bus D20 westbound (tentative); first tap of the 7-day SmarTrip pass. Take a ride if holiday service or luggage makes it hard."
     },
     "from": "union_dc",
     "to": "istreet",
     "mode": "bus"
    },
    {
     "time": {
      "zh": "19:30 後入住",
      "en": "Check-in after 19:30"
     },
     "type": "stay",
     "art": "stay",
     "title": {
      "zh": "住宿 · 華盛頓 Chinatown",
      "en": "Stay · Chinatown, Washington DC"
     },
     "desc": {
      "zh": "入住 · 7 夜（12/25–1/1）",
      "en": "Check in · 7 nights (12/25–1/1)"
     },
     "tags": [
      "booked"
     ],
     "places": [
      "istreet"
     ]
    }
   ]
  },
  {
   "n": 2,
   "date": "2026-12-26",
   "label": {
    "zh": "12/26（六）",
    "en": "Sat 26 Dec"
   },
   "cities": [
    "dc"
   ],
   "title": {
    "zh": "從文藝復興到印象派",
    "en": "From the Renaissance to Impressionism"
   },
   "stay": "istreet",
   "items": [
    {
     "time": "09:30",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 National Gallery of Art",
      "en": "To the National Gallery of Art"
     },
     "desc": {
      "zh": "6th/7th St 步行約 15–20 分鐘或 D40 南行。",
      "en": "Walk 15–20 min via 6th/7th St, or bus D40 southbound."
     },
     "from": "istreet",
     "to": "nga",
     "mode": "bus"
    },
    {
     "time": "10:00–16:30",
     "type": "art",
     "art": "art",
     "title": {
      "zh": "National Gallery of Art 國家藝廊",
      "en": "National Gallery of Art"
     },
     "desc": {
      "zh": "上午古典大師，下午莫內、雷諾瓦與梵谷；East Building 視時間。",
      "en": "Old Masters in the morning; Monet, Renoir and Van Gogh after lunch; East Building if time allows."
     },
     "price": {
      "zh": "免費，免票",
      "en": "Free, no ticket"
     },
     "places": [
      "nga"
     ],
     "links": [
      {
       "label": {
        "zh": "參觀資訊",
        "en": "Visit info"
       },
       "url": "https://www.nga.gov/visit"
      },
      {
       "label": {
        "zh": "館藏",
        "en": "Collection"
       },
       "url": "https://www.nga.gov/visit/must-sees"
      },
      {
       "label": {
        "zh": "館內餐飲",
        "en": "Museum dining"
       },
       "url": "https://www.nga.gov/visit/food-and-drink"
      }
     ]
    },
    {
     "time": "12:30–13:30",
     "type": "food",
     "art": "cafe",
     "title": "Cascade Café / Sweetgreen",
     "desc": {
      "zh": "自選沙拉 $15.45、雞肉 Caesar $14.40；或館外雞肉蔬菜碗。",
      "en": "Build-your-own salad $15.45, chicken Caesar $14.40; or a chicken-and-veg bowl outside."
     },
     "price": {
      "zh": "約 $14–18",
      "en": "About $14–18"
     },
     "places": [
      "nga",
      "sweetgreen_pq"
     ],
     "links": [
      {
       "label": {
        "zh": "館內菜單",
        "en": "Museum menu"
       },
       "url": "https://www.nga.gov/visit/food-and-drink"
      },
      {
       "label": "Sweetgreen",
       "url": "https://www.sweetgreen.com/locations/penn-quarter/"
      }
     ]
    },
    {
     "time": "16:30–17:15",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "返回 Chinatown／Safeway",
      "en": "Back to Chinatown / Safeway"
     },
     "desc": {
      "zh": "D40 北行或步行；順路採買。",
      "en": "Bus D40 northbound or walk; groceries on the way."
     },
     "from": "nga",
     "to": "istreet",
     "mode": "bus"
    },
    {
     "time": "17:15–18:45",
     "type": "food",
     "art": "restaurant",
     "title": {
      "zh": "Baan Siam 泰北料理",
      "en": "Baan Siam (Northern Thai)"
     },
     "desc": {
      "zh": "425 I St NW。Khao Soi Gai $22、薑味鱸魚糙米 $28、青芒果沙拉 $12。提早晚餐，飯後步行約 5 分鐘到 Ford’s Theatre。",
      "en": "425 I St NW. Khao soi gai $22, ginger sea bass with brown rice $28, green mango salad $12. Early dinner, then a 5-minute walk to Ford's Theatre."
     },
     "price": {
      "zh": "主餐 $21–28；預留 $30–40",
      "en": "Mains $21–28; budget $30–40"
     },
     "places": [
      "baansiam"
     ],
     "links": [
      {
       "label": {
        "zh": "菜單",
        "en": "Menu"
       },
       "url": "https://order.toasttab.com/online/baan-siam-425-i-st-nw"
      },
      {
       "label": {
        "zh": "訂位",
        "en": "Reserve"
       },
       "url": "https://resy.com/cities/washington-dc/venues/baan-siam"
      }
     ]
    },
    {
     "time": "19:30",
     "type": "stage",
     "art": "stage",
     "title": {
      "zh": "A Christmas Carol 聖誕頌歌",
      "en": "A Christmas Carol"
     },
     "desc": {
      "zh": "Ford’s Theatre 歷史劇場，19:15 前入場。",
      "en": "Historic Ford's Theatre; be seated by 19:15."
     },
     "price": {
      "zh": "先前約 $98 起",
      "en": "Previously from ~$98"
     },
     "tags": [
      "optional"
     ],
     "places": [
      "fords"
     ],
     "links": [
      {
       "label": {
        "zh": "官方票",
        "en": "Tickets"
       },
       "url": "https://my.fords.org/overview/13733"
      },
      {
       "label": "TodayTix",
       "url": "https://www.todaytix.com/washington-dc/shows/26861-a-christmas-carol-fords-dc"
      }
     ]
    }
   ],
   "guide": [
    {
     "title": {
      "zh": "達文西《吉內芙拉・德・本奇》 Leonardo da Vinci, Ginevra de’ Benci (c. 1474–78)",
      "en": "Leonardo da Vinci, Ginevra de’ Benci (c. 1474–78)"
     },
     "where": {
      "zh": "確認：West Building 主樓層 M6",
      "en": "Confirmed: West Building, Main Floor, M6"
     },
     "note": {
      "zh": "正反面均值得看：杜松象徵姓名，背面花環與格言；柔和暈染、早期肖像與風景的關係。",
      "en": "Look at both sides: the juniper puns on her name; the reverse has a wreath and motto. Soft sfumato and the link between early portraiture and landscape."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Ginevra_de%27_Benci",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%90%89%E5%85%A7%E8%96%87%E6%8B%89%C2%B7%E7%8F%AD%E7%90%AA",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Leonardo_da_Vinci_-_Ginevra_de%27_Benci_-_Google_Art_Project.jpg/500px-Leonardo_da_Vinci_-_Ginevra_de%27_Benci_-_Google_Art_Project.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Leonardo_da_Vinci_-_Ginevra_de%27_Benci_-_Google_Art_Project.jpg",
      "by": "Leonardo da Vinci",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "維梅爾《持天平的女子》 Johannes Vermeer, Woman Holding a Balance (c. 1664)",
      "en": "Johannes Vermeer, Woman Holding a Balance (c. 1664)"
     },
     "where": {
      "zh": "West Building，荷蘭十七世紀繪畫",
      "en": "West Building, Dutch 17th-century paintings"
     },
     "note": {
      "zh": "找畫面中的天平、窗光、身後末日審判圖；看靜止姿態如何形成道德隱喻。",
      "en": "Find the empty balance, the window light and the Last Judgment behind her; see how a still pose becomes a moral allegory."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Woman_Holding_a_Balance",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E6%8C%81%E5%A4%A9%E5%B9%B3%E7%9A%84%E5%A5%B3%E4%BA%BA",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Johannes_Vermeer_-_Woman_Holding_a_Balance_-_Google_Art_Project.jpg/500px-Johannes_Vermeer_-_Woman_Holding_a_Balance_-_Google_Art_Project.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Johannes_Vermeer_-_Woman_Holding_a_Balance_-_Google_Art_Project.jpg",
      "by": "Johannes Vermeer",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "倫勃朗《自畫像》 Rembrandt, Self-Portrait (1659)",
      "en": "Rembrandt, Self-Portrait (1659)"
     },
     "where": {
      "zh": "West Building，Dutch paintings；候選",
      "en": "West Building, Dutch paintings; tentative"
     },
     "note": {
      "zh": "近看面部厚塗及眼神，遠看深色背景中的身體量感。",
      "en": "Up close, the thick impasto and the gaze; from afar, the body's mass against the dark ground."
     },
     "wiki": "https://en.wikipedia.org/wiki/Self-portraits_by_Rembrandt",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Rembrandtselfportraitweb.jpg/500px-Rembrandtselfportraitweb.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Rembrandtselfportraitweb.jpg",
      "by": "Rembrandt",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "約瑟夫・透納《月光下搬運煤炭的船工》 J. M. W. Turner, Keelmen Heaving in Coals by Moonlight (1835)",
      "en": "J. M. W. Turner, Keelmen Heaving in Coals by Moonlight (1835)"
     },
     "where": {
      "zh": "West Building，British paintings；候選",
      "en": "West Building, British paintings; tentative"
     },
     "note": {
      "zh": "月光、火光與工業煙霧；觀察光色如何取代清晰輪廓。",
      "en": "Moonlight, firelight and industrial smoke; notice how colored light replaces crisp outlines."
     },
     "wiki": "https://en.wikipedia.org/wiki/Keelmen_Heaving_in_Coals_by_Moonlight",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Joseph_Mallord_William_Turner_-_Keelmen_Heaving_in_Coals_by_Moonlight_-_Google_Art_Project.jpg/500px-Joseph_Mallord_William_Turner_-_Keelmen_Heaving_in_Coals_by_Moonlight_-_Google_Art_Project.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Joseph_Mallord_William_Turner_-_Keelmen_Heaving_in_Coals_by_Moonlight_-_Google_Art_Project.jpg",
      "by": "J. M. W. Turner",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "莫內《日本橋》 Claude Monet, The Japanese Footbridge (1899)",
      "en": "Claude Monet, The Japanese Footbridge (1899)"
     },
     "where": {
      "zh": "West Building，19th-century French galleries；原版 M80 為候選，未核實",
      "en": "West Building, 19th-century French galleries; room M80 unverified"
     },
     "note": {
      "zh": "橋弧將睡蓮池分成色塊；注意倒影、植物與日本版畫式構圖。",
      "en": "The arched bridge slices the lily pond into color fields; watch the reflections, plants and Japanese-print composition."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Water_Lilies_(Monet_series)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E7%9D%A1%E8%8E%B2_%28%E8%8E%AB%E5%A5%88%29",
     "img": {
      "src": "https://api.nga.gov/iiif/0b9cefb5-1ee4-401a-8154-8d4039191a28/full/!800,800/0/default.jpg",
      "page": "https://www.nga.gov/artworks/74796-japanese-footbridge",
      "by": "Claude Monet · National Gallery of Art",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "雷諾瓦《拿澆水壺的女孩》 Auguste Renoir, A Girl with a Watering Can (1876)",
      "en": "Auguste Renoir, A Girl with a Watering Can (1876)"
     },
     "where": {
      "zh": "同上",
      "en": "Same galleries"
     },
     "note": {
      "zh": "藍裙、紅蝴蝶結與花園的暖冷色關係；人物輪廓與花叢筆觸融合。",
      "en": "Warm-cool contrast of blue dress, red bow and garden; the figure's outline dissolves into the flower strokes."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/A_Girl_with_a_Watering_Can",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Auguste_Renoir_-_A_Girl_with_a_Watering_Can_-_Google_Art_Project.jpg/500px-Auguste_Renoir_-_A_Girl_with_a_Watering_Can_-_Google_Art_Project.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Auguste_Renoir_-_A_Girl_with_a_Watering_Can_-_Google_Art_Project.jpg",
      "by": "Pierre-Auguste Renoir",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "馬奈《鐵路》 Édouard Manet, The Railway (1873)",
      "en": "Édouard Manet, The Railway (1873)"
     },
     "where": {
      "zh": "同上",
      "en": "Same galleries"
     },
     "note": {
      "zh": "欄杆、蒸汽與女孩背影；觀看現代巴黎如何被重新構圖。",
      "en": "Railings, steam and a girl seen from behind: modern Paris reframed."
     },
     "wiki": "https://en.wikipedia.org/wiki/The_Railway",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Edouard_Manet_-_Le_Chemin_de_fer_-_Google_Art_Project.jpg/500px-Edouard_Manet_-_Le_Chemin_de_fer_-_Google_Art_Project.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Edouard_Manet_-_Le_Chemin_de_fer_-_Google_Art_Project.jpg",
      "by": "Édouard Manet",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "卡薩特《小女孩坐在藍色扶手椅上》 Mary Cassatt, Little Girl in a Blue Armchair (1878)",
      "en": "Mary Cassatt, Little Girl in a Blue Armchair (1878)"
     },
     "where": {
      "zh": "同上",
      "en": "Same galleries"
     },
     "note": {
      "zh": "非正式孩童姿勢、椅子斜線與不對稱構圖，與 Degas 的視角互相參照。",
      "en": "Informal child pose, diagonal chairs and asymmetry; compare with Degas's viewpoints."
     },
     "wiki": "https://en.wikipedia.org/wiki/Little_Girl_in_a_Blue_Armchair",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Cassat_-_Blue_Armchair_NGA.jpg/500px-Cassat_-_Blue_Armchair_NGA.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Cassat_-_Blue_Armchair_NGA.jpg",
      "by": "Mary Cassatt",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "梵谷《自畫像》 Vincent van Gogh, Self-Portrait (1889)；塞尚《紅背心少年》 Paul Cézanne, Boy in a Red Waistcoat (1888–90)",
      "en": "Vincent van Gogh, Self-Portrait (1889); Paul Cézanne, Boy in a Red Waistcoat (1888–90)"
     },
     "where": {
      "zh": "同上",
      "en": "Same galleries"
     },
     "note": {
      "zh": "比較梵谷短促色筆和塞尚以色面建構體積的方式。",
      "en": "Compare Van Gogh's short, charged strokes with Cézanne building volume from planes of color."
     },
     "wiki": "https://en.wikipedia.org/wiki/Portraits_of_Vincent_van_Gogh",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E6%A2%B5%E9%AB%98%E8%87%AA%E7%94%BB%E5%83%8F%E5%88%97%E8%A1%A8",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Vincent_Willem_van_Gogh_102.jpg/500px-Vincent_Willem_van_Gogh_102.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Vincent_Willem_van_Gogh_102.jpg",
      "by": "Vincent van Gogh",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "選配：考爾德《無題》 Alexander Calder, Untitled (1976)；貝聿銘 East Building",
      "en": "Optional: Alexander Calder, Untitled (1976); I. M. Pei's East Building"
     },
     "where": {
      "zh": "East Building 中庭及現代藝術展區",
      "en": "East Building atrium and modern galleries"
     },
     "note": {
      "zh": "移動雕塑與三角形建築的尺度、動線與採光；先看空間再看現代畫。",
      "en": "Mobile sculpture inside a triangular building: scale, circulation and daylight. Take in the space first, then the paintings."
     },
     "wiki": "https://en.wikipedia.org/wiki/National_Gallery_of_Art",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%9B%BD%E5%AE%B6%E7%BE%8E%E6%9C%AF%E9%A6%86_%28%E5%8D%8E%E7%9B%9B%E9%A1%BF%29",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/National_Gallery_of_Art_-_2026_%2855255088792%29.jpg/500px-National_Gallery_of_Art_-_2026_%2855255088792%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:National_Gallery_of_Art_-_2026_(55255088792).jpg",
      "by": "ajay_suresh",
      "lic": "CC BY 4.0"
     }
    }
   ]
  },
  {
   "n": 3,
   "date": "2026-12-27",
   "label": {
    "zh": "12/27（日）",
    "en": "Sun 27 Dec"
   },
   "cities": [
    "dc"
   ],
   "title": {
    "zh": "美國歷史與愛爾蘭料理",
    "en": "American history and an Irish pub"
   },
   "stay": "istreet",
   "items": [
    {
     "time": "08:00–10:00",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 National Mall",
      "en": "To the National Mall"
     },
     "desc": {
      "zh": "D40 南行至 Constitution Ave；步行到 American History Museum。",
      "en": "Bus D40 southbound to Constitution Ave; walk to the American History Museum."
     },
     "from": "istreet",
     "to": "nmah",
     "mode": "bus"
    },
    {
     "time": "10:00–15:45",
     "type": "history",
     "art": "history",
     "title": {
      "zh": "National Museum of American History 美國歷史博物館",
      "en": "National Museum of American History"
     },
     "desc": {
      "zh": "星條旗原旗、民主制度、交通與科技、歷史服裝。",
      "en": "The original Star-Spangled Banner, democracy, transportation and technology, historic costume."
     },
     "price": {
      "zh": "免費",
      "en": "Free"
     },
     "places": [
      "nmah"
     ],
     "links": [
      {
       "label": {
        "zh": "參觀資訊",
        "en": "Visit info"
       },
       "url": "https://americanhistory.si.edu/visit"
      }
     ]
    },
    {
     "time": "12:45–13:45",
     "type": "food",
     "art": "restaurant",
     "title": {
      "zh": "Eat at America’s Table / District Taco",
      "en": "Eat at America's Table / District Taco"
     },
     "desc": {
      "zh": "館內烤雞或魚配蔬菜視供應；館外雞肉豆類碗。",
      "en": "Roast chicken or fish with vegetables in the museum, as available; chicken-and-bean bowl outside."
     },
     "price": {
      "zh": "約 $12–25",
      "en": "About $12–25"
     },
     "places": [
      "nmah"
     ],
     "links": [
      {
       "label": {
        "zh": "館內",
        "en": "In-museum"
       },
       "url": "https://americanhistory.si.edu/visit"
      },
      {
       "label": "District Taco",
       "url": "https://www.districttaco.com/"
      }
     ]
    },
    {
     "time": "15:45–16:15",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "返回市中心",
      "en": "Back downtown"
     },
     "desc": {
      "zh": "D40 北行或步行到 Penn Quarter。",
      "en": "Bus D40 northbound or walk to Penn Quarter."
     },
     "from": "nmah",
     "to": "istreet",
     "mode": "bus"
    },
    {
     "time": "16:15–17:30",
     "type": "food",
     "art": "restaurant",
     "title": "Irish Channel Restaurant & Pub",
     "desc": {
      "zh": "500 H St NW。鮭魚酪梨沙拉 $18、烤鮭魚配米飯青菜 $25、Shepherd’s Pie $23。提早晚餐，飯後步行約 10 分鐘到 Warner Theatre。",
      "en": "500 H St NW. Salmon-avocado salad $18, grilled salmon with rice and greens $25, shepherd's pie $23. Early dinner, then a 10-minute walk to Warner Theatre."
     },
     "price": {
      "zh": "$18–25 主餐",
      "en": "Mains $18–25"
     },
     "places": [
      "irish"
     ],
     "links": [
      {
       "label": {
        "zh": "菜單",
        "en": "Menu"
       },
       "url": "https://irishchanneldc.com/menu"
      },
      {
       "label": {
        "zh": "訂位",
        "en": "Reserve"
       },
       "url": "https://www.opentable.com/r/the-irish-channel-dc-washington"
      }
     ]
    },
    {
     "time": "18:00",
     "type": "stage",
     "art": "stage",
     "title": {
      "zh": "The Nutcracker 胡桃鉗",
      "en": "The Nutcracker"
     },
     "desc": {
      "zh": "Washington Ballet，Warner Theatre 最後演出日，以 Georgetown 歷史為背景；17:45 前入場。",
      "en": "Washington Ballet at Warner Theatre, final performance, set in historic Georgetown; be seated by 17:45."
     },
     "price": {
      "zh": "單人票價待查",
      "en": "Single-ticket price TBC"
     },
     "tags": [
      "optional"
     ],
     "places": [
      "warner"
     ],
     "links": [
      {
       "label": {
        "zh": "官方票",
        "en": "Tickets"
       },
       "url": "https://www.washingtonballet.org/events/the-nutcracker-2026/"
      }
     ]
    }
   ],
   "guide": [
    {
     "title": {
      "zh": "星條旗原旗 The Star-Spangled Banner (1814)",
      "en": "The Star-Spangled Banner (1814)"
     },
     "where": {
      "zh": "2F，Star-Spangled Banner",
      "en": "2nd floor, Star-Spangled Banner gallery"
     },
     "note": {
      "zh": "巨大羊毛旗、破損與保存方式；理解國歌與戰爭記憶。",
      "en": "A huge wool flag, its damage and how it is conserved; the anthem and memory of war."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Star-Spangled_Banner_(flag)",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Star_Spangled_Banner_Flag_on_display_at_the_Smithsonian%27s_National_Museum_of_History_and_Technology%2C_around_1964.jpg/500px-Star_Spangled_Banner_Flag_on_display_at_the_Smithsonian%27s_National_Museum_of_History_and_Technology%2C_around_1964.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Star_Spangled_Banner_Flag_on_display_at_the_Smithsonian%27s_National_Museum_of_History_and_Technology,_around_1964.jpg",
      "by": "Unknown authorUnknown author",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "第一夫人禮服 First Ladies inaugural gowns",
      "en": "First Ladies inaugural gowns"
     },
     "where": {
      "zh": "3F，The First Ladies（以當日地圖修正；上午可先看或留午後）",
      "en": "3rd floor, The First Ladies (check the day's map; morning or after lunch)"
     },
     "note": {
      "zh": "比較不同時代的剪裁、色彩與政治公共形象。",
      "en": "Compare cut, color and public image across eras."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/National_Museum_of_American_History",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E7%BE%8E%E5%9B%BD%E5%9B%BD%E5%AE%B6%E5%8E%86%E5%8F%B2%E5%8D%9A%E7%89%A9%E9%A6%86",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Aerial_view_of_National_Museum_of_American_History.jpg/500px-Aerial_view_of_National_Museum_of_American_History.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Aerial_view_of_National_Museum_of_American_History.jpg",
      "by": "Carol M. Highsmith",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "美國民主 American Democracy: A Great Leap of Faith",
      "en": "American Democracy: A Great Leap of Faith"
     },
     "where": {
      "zh": "2F 政治歷史展區",
      "en": "2nd floor political history"
     },
     "note": {
      "zh": "投票制度、選舉物件與抗議文化；連結 Capitol 和 Hamilton。",
      "en": "Voting, election objects and protest culture; connects to the Capitol and Hamilton."
     },
     "wiki": "https://en.wikipedia.org/wiki/National_Museum_of_American_History",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E7%BE%8E%E5%9B%BD%E5%9B%BD%E5%AE%B6%E5%8E%86%E5%8F%B2%E5%8D%9A%E7%89%A9%E9%A6%86",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Aerial_view_of_National_Museum_of_American_History.jpg/500px-Aerial_view_of_National_Museum_of_American_History.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Aerial_view_of_National_Museum_of_American_History.jpg",
      "by": "Carol M. Highsmith",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "格林斯伯勒午餐櫃台 Greensboro Lunch Counter",
      "en": "Greensboro Lunch Counter"
     },
     "where": {
      "zh": "民權相關展示；候選，問館員位置",
      "en": "Civil-rights displays; tentative — ask staff"
     },
     "note": {
      "zh": "1960 年靜坐抗議的日常空間；與 NMAAHC 的民權展覽比較。",
      "en": "The everyday space of the 1960 sit-in; compare with the civil-rights galleries at NMAAHC."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Greensboro_sit-ins",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E6%A0%BC%E6%9E%97%E6%96%AF%E4%BC%AF%E5%8B%92%E9%9D%99%E5%9D%90",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Greensboro_Four.jpg/500px-Greensboro_Four.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Greensboro_Four.jpg",
      "by": "Jack Moebes",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "美國交通 America on the Move：John Bull 火車頭、歷史汽車／街景",
      "en": "America on the Move: John Bull"
     },
     "where": {
      "zh": "1F 交通展區",
      "en": "1st floor transportation hall"
     },
     "note": {
      "zh": "從鐵路、汽車到都市空間變遷；把交通工具與地圖、城市建成環境連結。",
      "en": "From railroads and cars to changing cities; tie vehicles to maps and the built environment."
     },
     "wiki": "https://en.wikipedia.org/wiki/John_Bull_(locomotive)",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/John_Bull.jpg/500px-John_Bull.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:John_Bull.jpg",
      "by": "unknown",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "桃樂絲紅寶石鞋 Dorothy’s Ruby Slippers",
      "en": "Dorothy’s Ruby Slippers"
     },
     "where": {
      "zh": "Entertainment Nation 娛樂史；候選",
      "en": "Entertainment Nation; tentative"
     },
     "note": {
      "zh": "電影服裝的實物尺度、材料與流行文化記憶。",
      "en": "The real scale and materials of a film costume and its place in pop memory."
     },
     "wiki": "https://en.wikipedia.org/wiki/Ruby_slippers",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E7%B4%85%E5%AF%B6%E7%9F%B3%E9%9E%8B",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Ruby_slippers.JPG/500px-Ruby_slippers.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Ruby_slippers.JPG",
      "by": "RadioFan (talk)",
      "lic": "CC BY-SA 3.0"
     }
    }
   ]
  },
  {
   "n": 4,
   "date": "2026-12-28",
   "label": {
    "zh": "12/28（一）",
    "en": "Mon 28 Dec"
   },
   "cities": [
    "dc"
   ],
   "title": {
    "zh": "美國肖像、藝術與下午茶",
    "en": "American portraits, art and an afternoon snack"
   },
   "stay": "istreet",
   "items": [
    {
     "time": "10:30–11:30",
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "前往 NPG / SAAM",
      "en": "To NPG / SAAM"
     },
     "desc": {
      "zh": "步行約 6–10 分鐘，8th & G St NW。",
      "en": "6–10 min walk to 8th & G St NW."
     },
     "from": "istreet",
     "to": "npg",
     "mode": "walk"
    },
    {
     "time": "11:30–15:45",
     "type": "art",
     "art": "art",
     "title": "National Portrait Gallery + SAAM",
     "desc": {
      "zh": "總統肖像、美國風景畫、媒體藝術與 Kogod Courtyard。",
      "en": "Presidential portraits, American landscapes, media art and the Kogod Courtyard."
     },
     "price": {
      "zh": "免費",
      "en": "Free"
     },
     "places": [
      "npg"
     ],
     "links": [
      {
       "label": "NPG",
       "url": "https://npg.si.edu/visit/getting-here"
      },
      {
       "label": "SAAM",
       "url": "https://americanart.si.edu/visit/saam"
      }
     ]
    },
    {
     "time": "13:30–14:30",
     "type": "food",
     "art": "cafe",
     "title": "Courtyard Café / Sweetgreen",
     "desc": {
      "zh": "雞肉沙拉、湯、穀物碗或自備餐。",
      "en": "Chicken salad, soup, grain bowl, or bring your own."
     },
     "price": {
      "zh": "約 $13–20",
      "en": "About $13–20"
     },
     "places": [
      "npg",
      "sweetgreen_pq"
     ],
     "links": [
      {
       "label": {
        "zh": "館內",
        "en": "In-museum"
       },
       "url": "https://npg.si.edu/visit/courtyard-cafe"
      },
      {
       "label": {
        "zh": "館外",
        "en": "Nearby"
       },
       "url": "https://www.sweetgreen.com/locations/penn-quarter/"
      }
     ]
    },
    {
     "time": "15:45–16:30",
     "type": "food",
     "art": "cafe",
     "title": {
      "zh": "TOUS les JOURS 韓法麵包咖啡",
      "en": "TOUS les JOURS (Korean-French bakery)"
     },
     "desc": {
      "zh": "Luna Hall，625 H St NW Unit 101。原味可頌外送價 $4.19；咖啡或無糖茶配點心，店內價格待查。",
      "en": "Luna Hall, 625 H St NW Unit 101. Plain croissant $4.19 (delivery price); coffee or unsweetened tea with a pastry. Walk over from the museum."
     },
     "price": {
      "zh": "約 $7–12",
      "en": "About $7–12"
     },
     "places": [
      "tous"
     ],
     "links": [
      {
       "label": {
        "zh": "分店及菜單",
        "en": "Location & menu"
       },
       "url": "https://tljus.com/locations/dc"
      }
     ]
    },
    {
     "time": "17:00–18:15",
     "type": "food",
     "art": "restaurant",
     "title": {
      "zh": "Chercher 衣索比亞料理",
      "en": "Chercher (Ethiopian)"
     },
     "desc": {
      "zh": "扁豆、鷹嘴豆、蔬菜 injera 或牛肉 tibs。提早晚餐，18:30 叫車往 Arlington。",
      "en": "Lentil, chickpea and vegetable injera, or beef tibs. Early dinner; ride to Arlington at 18:30."
     },
     "price": {
      "zh": "約 $22–23",
      "en": "About $22–23"
     },
     "places": [
      "chercher"
     ],
     "links": [
      {
       "label": {
        "zh": "菜單",
        "en": "Menu"
       },
       "url": "https://chercherrestaurant.com/food/ethiopian-food"
      }
     ]
    },
    {
     "time": {
      "zh": "晚間",
      "en": "Evening"
     },
     "type": "stage",
     "art": "stage",
     "title": {
      "zh": "The Secret Garden 秘密花園",
      "en": "The Secret Garden"
     },
     "desc": {
      "zh": "Arlington Signature Theatre，指定場次可能有 DCBLOOM 20% 折扣；確認開演時間，叫車約 25 分鐘。",
      "en": "Signature Theatre, Arlington; some dates take the DCBLOOM 20% discount. Confirm the curtain time; about 25 min by car."
     },
     "price": {
      "zh": "票價待查",
      "en": "Price TBC"
     },
     "tags": [
      "optional"
     ],
     "places": [
      "signature"
     ],
     "links": [
      {
       "label": {
        "zh": "演出",
        "en": "Show"
       },
       "url": "https://www.theatrewashington.org/shows/secret-garden-1"
      },
      {
       "label": {
        "zh": "折扣",
        "en": "Discount"
       },
       "url": "https://washington.org/deal/20-discount-offer-secret-garden-signature-theatre"
      }
     ]
    }
   ],
   "guide": [
    {
     "title": {
      "zh": "吉爾伯特・斯圖亞特《喬治・華盛頓（Lansdowne 肖像）》 Gilbert Stuart, George Washington (Lansdowne portrait), 1796",
      "en": "Gilbert Stuart, George Washington (Lansdowne portrait), 1796"
     },
     "where": {
      "zh": "NPG 2F，America’s Presidents",
      "en": "NPG 2nd floor, America's Presidents"
     },
     "note": {
      "zh": "立姿、書籍、窗景等政治符號；與華盛頓在 Met 的歷史畫比較。",
      "en": "Standing pose, books and window view as political symbols; compare with Washington history paintings at the Met."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Lansdowne_Portrait",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Gilbert_Stuart_-_George_Washington_%28Lansdowne_Portrait%29_-_Google_Art_Project.jpg/500px-Gilbert_Stuart_-_George_Washington_%28Lansdowne_Portrait%29_-_Google_Art_Project.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Gilbert_Stuart_-_George_Washington_(Lansdowne_Portrait)_-_Google_Art_Project.jpg",
      "by": "Gilbert Stuart",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "凱欣德・威利《巴拉克・歐巴馬》 Kehinde Wiley, Barack Obama (2018)；艾米・謝拉德《蜜雪兒・歐巴馬》 Amy Sherald, Michelle LaVaughn Robinson Obama (2018)",
      "en": "Kehinde Wiley, Barack Obama (2018); Amy Sherald, Michelle LaVaughn Robinson Obama (2018)"
     },
     "where": {
      "zh": "NPG 總統／現代肖像區；候選",
      "en": "NPG presidential / contemporary portraits; tentative"
     },
     "note": {
      "zh": "植物的象徵與平面化背景、灰階膚色，觀察當代肖像如何改寫傳統。",
      "en": "Symbolic plants, flat backgrounds and grisaille skin: how contemporary portraits rewrite tradition."
     },
     "wiki": "https://en.wikipedia.org/wiki/President_Barack_Obama_(painting)",
     "img": {
      "src": "images/portrait-gallery.jpg",
      "page": "https://commons.wikimedia.org/wiki/File:Modern_and_Contemporary_Art_at_the_Smithsonian_American_Art_Museum.jpg",
      "by": "Smithsonian American Art Museum",
      "lic": "CC BY-SA 3.0"
     },
     "imgNote": {
      "zh": "場館照片",
      "en": "Venue photo"
     }
    },
    {
     "title": {
      "zh": "托馬斯・莫蘭《黃石大峽谷》 Thomas Moran, The Grand Canyon of the Yellowstone (1872)",
      "en": "Thomas Moran, The Grand Canyon of the Yellowstone (1872)"
     },
     "where": {
      "zh": "SAAM 美國風景繪畫區；候選，問館員展出狀態",
      "en": "SAAM American landscape galleries; tentative — ask staff"
     },
     "note": {
      "zh": "巨大畫幅、岩層、遠近與空氣透視；地景藝術如何影響國家公園想像。",
      "en": "Huge canvas, rock strata and aerial perspective: how landscape art shaped the idea of national parks."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/The_Grand_Canyon_of_the_Yellowstone_(1872)",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Thomas_Moran_-_Grand_Canyon_of_the_Yellowstone.jpg/500px-Thomas_Moran_-_Grand_Canyon_of_the_Yellowstone.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Thomas_Moran_-_Grand_Canyon_of_the_Yellowstone.jpg",
      "by": "Thomas Moran",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "溫斯洛・霍默《獵手與狗》 Winslow Homer, Huntsman and Dogs (1891)",
      "en": "Winslow Homer, Huntsman and Dogs (1891)"
     },
     "where": {
      "zh": "SAAM 美國十九世紀繪畫；候選",
      "en": "SAAM 19th-century American painting; tentative"
     },
     "note": {
      "zh": "戶外光線、人物與自然尺度；比較他與歐洲印象派。",
      "en": "Outdoor light and the scale of figure versus nature; compare with European Impressionism."
     },
     "wiki": "https://en.wikipedia.org/wiki/Winslow_Homer",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E6%B8%A9%E6%96%AF%E6%B4%9B%C2%B7%E9%9C%8D%E9%BB%98",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Winslow_Homer_by_Sarony.jpeg/500px-Winslow_Homer_by_Sarony.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Winslow_Homer_by_Sarony.jpeg",
      "by": "Napoleon Sarony",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "喬治亞・歐姬芙《曼哈頓》 Georgia O’Keeffe, Manhattan (1932)",
      "en": "Georgia O’Keeffe, Manhattan (1932)"
     },
     "where": {
      "zh": "SAAM 現代美國藝術；候選",
      "en": "SAAM modern American art; tentative"
     },
     "note": {
      "zh": "都市垂直幾何和花卉形狀的結合。",
      "en": "Urban vertical geometry merged with flower-like forms."
     },
     "wiki": "https://en.wikipedia.org/wiki/Georgia_O%27Keeffe",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%96%AC%E6%B2%BB%E4%BA%9E%C2%B7%E6%AD%90%E5%A7%AC%E8%8A%99",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Georgia_O%27Keeffe_MET_DP230868.jpg/500px-Georgia_O%27Keeffe_MET_DP230868.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Georgia_O%27Keeffe_MET_DP230868.jpg",
      "by": "Alfred Stieglitz",
      "lic": "CC0"
     }
    },
    {
     "title": {
      "zh": "白南準《電子高速公路》 Nam June Paik, Electronic Superhighway: Continental U.S., Alaska, Hawaii (1995)",
      "en": "Nam June Paik, Electronic Superhighway: Continental U.S., Alaska, Hawaii (1995)"
     },
     "where": {
      "zh": "SAAM 媒體藝術區，候選；先問是否展出",
      "en": "SAAM media art; tentative — ask if on view"
     },
     "note": {
      "zh": "霓虹州界、電視影像、地域刻板印象；從 GIS thematic mapping 與互動展示角度看。",
      "en": "Neon state lines, TV images and regional stereotypes; read it as thematic mapping and interactive display."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Electronic_Superhighway:_Continental_U.S.,_Alaska,_Hawaii",
     "img": {
      "src": "images/portrait-gallery.jpg",
      "page": "https://commons.wikimedia.org/wiki/File:Modern_and_Contemporary_Art_at_the_Smithsonian_American_Art_Museum.jpg",
      "by": "Smithsonian American Art Museum",
      "lic": "CC BY-SA 3.0"
     },
     "imgNote": {
      "zh": "場館照片",
      "en": "Venue photo"
     }
    },
    {
     "title": {
      "zh": "科戈德中庭 Kogod Courtyard、舊專利局 Old Patent Office Building",
      "en": "Kogod Courtyard, Old Patent Office Building"
     },
     "where": {
      "zh": "確認：兩館共用中庭",
      "en": "Confirmed: courtyard shared by both museums"
     },
     "note": {
      "zh": "玻璃波浪屋頂、十九世紀古典建築與現代結構；從中庭觀察人流與採光。",
      "en": "A wavy glass roof over 19th-century classical architecture; watch light and people move through the court."
     },
     "wiki": "https://en.wikipedia.org/wiki/Old_Patent_Office_Building",
     "img": {
      "src": "images/kogod-courtyard.jpg",
      "page": "https://commons.wikimedia.org/wiki/File:Courtyard_roof_Smithsonian_American_Art_Museum.jpg",
      "by": "Smallbones",
      "lic": "CC0"
     }
    }
   ]
  },
  {
   "n": 5,
   "date": "2026-12-29",
   "label": {
    "zh": "12/29（二）",
    "en": "Tue 29 Dec"
   },
   "cities": [
    "dc"
   ],
   "title": {
    "zh": "國會與國會圖書館",
    "en": "The Capitol and the Library of Congress"
   },
   "stay": "istreet",
   "items": [
    {
     "time": "08:15–09:00",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 Capitol Visitor Center",
      "en": "To the Capitol Visitor Center"
     },
     "desc": {
      "zh": "地面公車或步行，East Front；預留安檢。",
      "en": "Bus or walk to the East Front; allow time for security."
     },
     "from": "istreet",
     "to": "capitol",
     "mode": "bus"
    },
    {
     "time": "09:50–11:30",
     "type": "history",
     "art": "history",
     "title": {
      "zh": "US Capitol 國會導覽",
      "en": "U.S. Capitol tour"
     },
     "desc": {
      "zh": "Rotunda、Statuary Hall、Crypt。請自行預約同場。",
      "en": "Rotunda, Statuary Hall, Crypt. Book the same tour slot yourself."
     },
     "price": {
      "zh": "免費，須預約",
      "en": "Free, reservation required"
     },
     "places": [
      "capitol"
     ],
     "links": [
      {
       "label": {
        "zh": "預約",
        "en": "Reserve"
       },
       "url": "https://www.visitthecapitol.gov/visit/book-a-tour"
      }
     ]
    },
    {
     "time": "11:30–12:15",
     "type": "food",
     "art": "restaurant",
     "title": "Capitol Restaurant / Sweetgreen",
     "desc": {
      "zh": "雞肉或魚配蔬菜、穀物沙拉。",
      "en": "Chicken or fish with vegetables, grain salad."
     },
     "price": {
      "zh": "約 $12–20",
      "en": "About $12–20"
     },
     "places": [
      "capitol"
     ],
     "links": [
      {
       "label": {
        "zh": "館內",
        "en": "In-museum"
       },
       "url": "https://www.visitthecapitol.gov/visit/capitol-restaurant"
      },
      {
       "label": {
        "zh": "館外",
        "en": "Nearby"
       },
       "url": "https://www.sweetgreen.com/locations/capitol-hill/"
      }
     ]
    },
    {
     "time": "12:15–13:00",
     "type": "transit",
     "art": "walk",
     "title": "Capitol → Library of Congress",
     "desc": {
      "zh": "步行至 Madison Building；研究閱覽需另確認。",
      "en": "Walk to the Madison Building; confirm research-room access separately."
     },
     "from": "capitol",
     "to": "loc",
     "mode": "walk"
    },
    {
     "time": {
      "zh": "13:00–15:00（研究時段）",
      "en": "13:00–15:00 (research slot)"
     },
     "type": "maps",
     "art": "maps",
     "title": {
      "zh": "Library of Congress 國會圖書館",
      "en": "Library of Congress"
     },
     "desc": {
      "zh": "公共 Jefferson Building 及展覽可另行參觀；原始地圖研究非團體活動，朋友須自行確認公共入場。",
      "en": "The public Jefferson Building and exhibitions can be visited separately; the original-map research session is not a group activity — friends should check public entry themselves."
     },
     "price": {
      "zh": "免費，公共參觀另約",
      "en": "Free; public visit booked separately"
     },
     "places": [
      "loc"
     ],
     "links": [
      {
       "label": {
        "zh": "參觀及票券",
        "en": "Visit & tickets"
       },
       "url": "https://www.loc.gov/visit/"
      }
     ]
    },
    {
     "time": "16:15–16:45",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "國會圖書館 → 劇院區",
      "en": "Library of Congress → theater district"
     },
     "desc": {
      "zh": "公車或步行到 Penn Quarter；散場後公車／叫車。",
      "en": "Bus or walk to Penn Quarter; bus or ride after the show."
     },
     "from": "loc",
     "to": "natltheatre",
     "mode": "bus"
    },
    {
     "time": "16:45–17:45",
     "type": "food",
     "art": "restaurant",
     "places": [
      "pqdinner"
     ],
     "tags": [
      "optional"
     ],
     "title": {
      "zh": "劇院區提早晚餐",
      "en": "Early dinner near the theater"
     },
     "desc": {
      "zh": "National Theatre 周邊簡餐（魚、雞肉配青菜），17:45 前吃完、18:00 到劇院。無票則自由晚餐。",
      "en": "A quick meal near the National Theatre (fish or chicken with greens); finish by 17:45, at the theater by 18:00. No ticket = free evening."
     },
     "price": {
      "zh": "約 $15–25",
      "en": "About $15–25"
     }
    },
    {
     "time": "19:00",
     "type": "stage",
     "art": "stage",
     "title": "Hamilton",
     "desc": {
      "zh": "National Theatre，12/29 或 12/30 只選一場。尚未確認門票。",
      "en": "National Theatre. Choose only one of 12/29 or 12/30. Tickets not yet confirmed."
     },
     "price": {
      "zh": "Lottery $10；一般票另查",
      "en": "Lottery $10; regular tickets TBC"
     },
     "tags": [
      "option1"
     ],
     "places": [
      "natltheatre"
     ],
     "links": [
      {
       "label": {
        "zh": "官方票",
        "en": "Tickets"
       },
       "url": "https://www.broadwayatthenational.com/show/hamilton/"
      },
      {
       "label": "Lottery",
       "url": "https://hamiltonmusical.com/us-tour/lottery/"
      }
     ]
    }
   ],
   "guide": [
    {
     "title": {
      "zh": "圓形大廳天頂《華盛頓神化》 Constantino Brumidi, The Apotheosis of Washington (1865)",
      "en": "Constantino Brumidi, The Apotheosis of Washington (1865)"
     },
     "where": {
      "zh": "Rotunda 圓形大廳；導覽路線為準",
      "en": "Rotunda; follows the tour route"
     },
     "note": {
      "zh": "天頂濕壁畫，觀察華盛頓與科學、農業等擬人形象及環形構圖。",
      "en": "Ceiling fresco: Washington among personified Science, Agriculture and more in a ring composition."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/The_Apotheosis_of_Washington",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%8D%8E%E7%9B%9B%E9%A1%BF%E7%BE%BD%E5%8C%96%E7%99%BB%E4%BB%99%E5%9B%BE",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Flickr_-_USCapitol_-_Apotheosis_of_Washington.jpg/500px-Flickr_-_USCapitol_-_Apotheosis_of_Washington.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Flickr_-_USCapitol_-_Apotheosis_of_Washington.jpg",
      "by": "USCapitol",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "約翰・特朗布爾《獨立宣言》 John Trumbull, Declaration of Independence (1818)",
      "en": "John Trumbull, Declaration of Independence (1818)"
     },
     "where": {
      "zh": "Rotunda；導覽可見時",
      "en": "Rotunda; when visible on tour"
     },
     "note": {
      "zh": "場景為草擬委員會提交文件而非全體簽署；找群像與建築背景。",
      "en": "It shows the drafting committee presenting the document, not a mass signing; read the group portrait and setting."
     },
     "wiki": "https://en.wikipedia.org/wiki/Declaration_of_Independence_(painting)",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg/500px-Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Declaration_of_Independence_(1819),_by_John_Trumbull.jpg",
      "by": "John Trumbull",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "國家雕像廳 National Statuary Hall；地下圓形廳 Crypt",
      "en": "National Statuary Hall; Crypt"
     },
     "where": {
      "zh": "依 Capitol 導覽",
      "en": "Per the Capitol tour"
     },
     "note": {
      "zh": "原眾議院會議空間的半圓與聲學、州代表人物雕像；Crypt 的柱列與原始建築結構。",
      "en": "The old House chamber's half-dome and acoustics, statues from each state; the Crypt's columns and original structure."
     },
     "wiki": "https://en.wikipedia.org/wiki/National_Statuary_Hall",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Flickr_-_USCapitol_-_National_Statuary_Hall_-_U.S._Capitol.jpg/500px-Flickr_-_USCapitol_-_National_Statuary_Hall_-_U.S._Capitol.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Flickr_-_USCapitol_-_National_Statuary_Hall_-_U.S._Capitol.jpg",
      "by": "USCapitol",
      "lic": "Public domain"
     }
    }
   ]
  },
  {
   "n": 6,
   "date": "2026-12-30",
   "label": {
    "zh": "12/30（三）",
    "en": "Wed 30 Dec"
   },
   "cities": [
    "dc"
   ],
   "title": {
    "zh": "非裔美國歷史與 Hamilton",
    "en": "African American history and Hamilton"
   },
   "stay": "istreet",
   "items": [
    {
     "time": "08:00–09:30",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 NMAAHC",
      "en": "To NMAAHC"
     },
     "desc": {
      "zh": "D40 南行至 Constitution Ave，向西步行。",
      "en": "Bus D40 southbound to Constitution Ave, then walk west."
     },
     "from": "istreet",
     "to": "nmaahc",
     "mode": "bus"
    },
    {
     "time": "10:00–16:15",
     "type": "history",
     "art": "history",
     "title": {
      "zh": "NMAAHC 非裔美國人歷史文化博物館",
      "en": "National Museum of African American History and Culture"
     },
     "desc": {
      "zh": "奴隸制度、民權運動、音樂、體育與視覺藝術。請預約 10:00。",
      "en": "Slavery, civil rights, music, sports and visual art. Book the 10:00 entry."
     },
     "price": {
      "zh": "免費定時票",
      "en": "Free timed pass"
     },
     "places": [
      "nmaahc"
     ],
     "links": [
      {
       "label": {
        "zh": "免費定時票",
        "en": "Free timed pass"
       },
       "url": "https://nmaahc.si.edu/visit/plan-your-visit"
      }
     ]
    },
    {
     "time": "13:00–14:00",
     "type": "food",
     "art": "cafe",
     "title": "Sweet Home Café",
     "desc": {
      "zh": "Soul Food：雞肉、魚、Collard Greens、豆類、地瓜視供應。",
      "en": "Soul food: chicken, fish, collard greens, beans, sweet potato as available."
     },
     "price": {
      "zh": "約 $20–30",
      "en": "About $20–30"
     },
     "places": [
      "nmaahc"
     ],
     "links": [
      {
       "label": {
        "zh": "館內菜單",
        "en": "Museum menu"
       },
       "url": "https://nmaahc.si.edu/visit/sweet-home-cafe"
      }
     ]
    },
    {
     "time": "16:15–16:45",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "National Mall → 劇院區",
      "en": "National Mall → theater district"
     },
     "desc": {
      "zh": "公車到 Penn Quarter；無票則回住宿。",
      "en": "Bus to Penn Quarter; without tickets, head back to the lodging."
     },
     "from": "nmaahc",
     "to": "natltheatre",
     "mode": "bus"
    },
    {
     "time": "16:45–17:45",
     "type": "food",
     "art": "restaurant",
     "places": [
      "pqdinner"
     ],
     "tags": [
      "optional"
     ],
     "title": {
      "zh": "劇院區提早晚餐",
      "en": "Early dinner near the theater"
     },
     "desc": {
      "zh": "National Theatre 周邊簡餐（魚、雞肉配青菜），17:45 前吃完、18:00 到劇院。無票則自由晚餐。",
      "en": "A quick meal near the National Theatre (fish or chicken with greens); finish by 17:45, at the theater by 18:00. No ticket = free evening."
     },
     "price": {
      "zh": "約 $15–25",
      "en": "About $15–25"
     }
    },
    {
     "time": "19:00",
     "type": "stage",
     "art": "stage",
     "title": "Hamilton",
     "desc": {
      "zh": "與 12/29 二擇一；若已看，晚上自由活動。",
      "en": "Pick 12/29 or 12/30; if already seen, a free evening."
     },
     "price": {
      "zh": "Lottery $10；一般票另查",
      "en": "Lottery $10; regular tickets TBC"
     },
     "tags": [
      "option2"
     ],
     "places": [
      "natltheatre"
     ],
     "links": [
      {
       "label": {
        "zh": "官方票",
        "en": "Tickets"
       },
       "url": "https://www.broadwayatthenational.com/show/hamilton/"
      },
      {
       "label": "Lottery",
       "url": "https://hamiltonmusical.com/us-tour/lottery/"
      }
     ]
    }
   ],
   "guide": [
    {
     "title": {
      "zh": "奴隸制與自由 Slavery and Freedom (1400–1877)；奴隸船聖若瑟號遺物 São José Paquete d’Africa artifacts",
      "en": "Slavery and Freedom (1400–1877); São José Paquete d’Africa artifacts"
     },
     "where": {
      "zh": "歷史展 C3，地下最深層",
      "en": "History galleries C3, lowest level"
     },
     "note": {
      "zh": "海上奴隸貿易路線、地圖與物證；留時間讀展籤，避免只看大型展品。",
      "en": "Atlantic slave-trade routes, maps and material evidence; leave time for labels, not only large objects."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/National_Museum_of_African_American_History_and_Culture",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E9%9D%9E%E8%A3%94%E7%BE%8E%E5%9C%8B%E4%BA%BA%E6%AD%B7%E5%8F%B2%E5%92%8C%E6%96%87%E5%8C%96%E5%9C%8B%E5%AE%B6%E5%8D%9A%E7%89%A9%E9%A4%A8",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/National_Museum_of_African_American_History_and_Culture_logo.png/500px-National_Museum_of_African_American_History_and_Culture_logo.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:National_Museum_of_African_American_History_and_Culture_logo.png",
      "by": "Unknown authorUnknown author",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "哈麗雅特・塔布曼披肩 Harriet Tubman’s shawl；奴隸居所 Slave cabin",
      "en": "Harriet Tubman’s shawl; Slave cabin"
     },
     "where": {
      "zh": "歷史展 C3，候選",
      "en": "History galleries C3; tentative"
     },
     "note": {
      "zh": "個人物品、居所與歷史規模之間的落差，理解個人行動及制度。",
      "en": "The gap between personal objects, a dwelling and the scale of history: individual action and the system."
     },
     "wiki": "https://en.wikipedia.org/wiki/Harriet_Tubman",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%93%88%E8%8E%89%E7%89%B9%C2%B7%E5%A1%94%E5%B8%83%E6%9B%BC",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Carte-de-visite_portrait_of_Harriet_Tubman_%28cropped%29.jpg/500px-Carte-de-visite_portrait_of_Harriet_Tubman_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Carte-de-visite_portrait_of_Harriet_Tubman_(cropped).jpg",
      "by": "Powelson, Benjamin F. 1823 - 1885",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "隔離年代鐵路車廂 Segregated railway car；Emmett Till Memorial",
      "en": "Segregated railway car; Emmett Till Memorial"
     },
     "where": {
      "zh": "歷史展 C2（1876–1968）附近，依現場標示",
      "en": "Near history gallery C2 (1876–1968); follow signage"
     },
     "note": {
      "zh": "公共運輸空間中的法律隔離，紀念空間以尊重為主；遵守禁止攝影區域。",
      "en": "Legal segregation in public transport; a memorial space that asks for respect. No photos where posted."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Emmett_Till",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E7%88%B1%E9%BB%98%E7%89%B9%C2%B7%E6%8F%90%E5%B0%94",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Emmett_Till_1954.jpg/500px-Emmett_Till_1954.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Emmett_Till_1954.jpg",
      "by": "Mamie Till Bradley",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "變遷中的美國 A Changing America: 1968 and Beyond",
      "en": "A Changing America: 1968 and Beyond"
     },
     "where": {
      "zh": "C1 歷史展上層",
      "en": "C1, upper history level"
     },
     "note": {
      "zh": "民權後的政治、城市與媒體；比較時間軸和不同世代經驗。",
      "en": "Politics, cities and media after civil rights; compare timelines and generations."
     },
     "wiki": "https://en.wikipedia.org/wiki/National_Museum_of_African_American_History_and_Culture",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E9%9D%9E%E8%A3%94%E7%BE%8E%E5%9C%8B%E4%BA%BA%E6%AD%B7%E5%8F%B2%E5%92%8C%E6%96%87%E5%8C%96%E5%9C%8B%E5%AE%B6%E5%8D%9A%E7%89%A9%E9%A4%A8",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/National_Museum_of_African_American_History_and_Culture_logo.png/500px-National_Museum_of_African_American_History_and_Culture_logo.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:National_Museum_of_African_American_History_and_Culture_logo.png",
      "by": "Unknown authorUnknown author",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "查克・貝里紅色凱迪拉克 Chuck Berry’s red Cadillac；Musical Crossroads",
      "en": "Chuck Berry’s red Cadillac; Musical Crossroads"
     },
     "where": {
      "zh": "4F Culture Galleries；候選",
      "en": "4th floor Culture Galleries; tentative"
     },
     "note": {
      "zh": "從藍調、爵士到搖滾與嘻哈的跨地域傳播，連結 Hamilton 的音樂語彙。",
      "en": "Blues, jazz, rock and hip-hop spreading across regions; links to Hamilton's musical language."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Chuck_Berry",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E6%9F%A5%E5%85%8B%C2%B7%E8%B4%9D%E9%87%8C",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Chuck_Berry_1957.jpg/500px-Chuck_Berry_1957.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Chuck_Berry_1957.jpg",
      "by": "Universal Attractions (management)",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "非裔視覺藝術 Visual Art；體育史 Sports",
      "en": "Visual Art; Sports"
     },
     "where": {
      "zh": "4F Culture／3F Community，依當日地圖",
      "en": "4th floor Culture / 3rd floor Community; check map"
     },
     "note": {
      "zh": "選 Elizabeth Catlett、Romare Bearden 或體育文物；觀察創作與社會身分。",
      "en": "Choose Elizabeth Catlett, Romare Bearden or sports objects; art and social identity."
     },
     "wiki": "https://en.wikipedia.org/wiki/Romare_Bearden",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Portrait_of_Romare_Bearden_LCCN2004662578.jpg/500px-Portrait_of_Romare_Bearden_LCCN2004662578.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Portrait_of_Romare_Bearden_LCCN2004662578.jpg",
      "by": "Carl Van Vechten",
      "lic": "Public domain"
     }
    }
   ]
  },
  {
   "n": 7,
   "date": "2026-12-31",
   "label": {
    "zh": "12/31（四）",
    "en": "Thu 31 Dec"
   },
   "cities": [
    "dc"
   ],
   "title": {
    "zh": "探險、地圖與白宮",
    "en": "Exploration, maps and the White House"
   },
   "stay": "istreet",
   "items": [
    {
     "time": {
      "zh": "08:15 起",
      "en": "From 08:15"
     },
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 National Geographic",
      "en": "To National Geographic"
     },
     "desc": {
      "zh": "D60／D6X 候選往 16th & M St。",
      "en": "Bus D60 / D6X (tentative) to 16th & M St."
     },
     "from": "istreet",
     "to": "natgeo",
     "mode": "bus"
    },
    {
     "time": "09:00–12:15",
     "type": "maps",
     "art": "maps",
     "title": "National Geographic Museum of Exploration",
     "desc": {
      "zh": "Geoverse 沉浸式地景、Archives、Photo Ark、雜誌與攝影。",
      "en": "Geoverse immersive landscapes, the Archives, Photo Ark, magazines and photography."
     },
     "price": {
      "zh": "付費，實價見官網",
      "en": "Paid; see website"
     },
     "places": [
      "natgeo"
     ],
     "links": [
      {
       "label": {
        "zh": "購票",
        "en": "Tickets"
       },
       "url": "https://moe.nationalgeographic.org/en/tickets"
      },
      {
       "label": {
        "zh": "展覽",
        "en": "Exhibitions"
       },
       "url": "https://moe.nationalgeographic.org/en/exhibitions-experiences"
      }
     ]
    },
    {
     "time": "12:15–13:30",
     "type": "food",
     "art": "restaurant",
     "title": "Explorers Eatery / Falafel Inc.",
     "desc": {
      "zh": "越南風味輪替米粉或飯碗、雞肉豆腐及蔬菜；平價沙拉碗備案。",
      "en": "Rotating Vietnamese-style noodle or rice bowls with chicken, tofu and vegetables; budget salad bowl as backup."
     },
     "price": {
      "zh": "約 $8–22",
      "en": "About $8–22"
     },
     "places": [
      "natgeo",
      "falafel"
     ],
     "links": [
      {
       "label": {
        "zh": "館內",
        "en": "In-museum"
       },
       "url": "https://moe.nationalgeographic.org/en/explorers-eatery"
      },
      {
       "label": "Falafel",
       "url": "https://www.falafelinc.org/"
      }
     ]
    },
    {
     "time": "13:30–14:00",
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "NatGeo → The People’s House",
      "en": "NatGeo → The People's House"
     },
     "desc": {
      "zh": "沿主要道路步行約 15–20 分鐘。",
      "en": "15–20 min walk along main streets."
     },
     "from": "natgeo",
     "to": "peoples",
     "mode": "walk"
    },
    {
     "time": "14:00–16:00",
     "type": "history",
     "art": "history",
     "title": {
      "zh": "The People’s House 白宮體驗館",
      "en": "The People's House: A White House Experience"
     },
     "desc": {
      "zh": "白宮模型、Oval Office 複製空間與互動歷史。",
      "en": "White House model, Oval Office replica and interactive history."
     },
     "price": {
      "zh": "免費，須預約",
      "en": "Free, reservation required"
     },
     "places": [
      "peoples"
     ],
     "links": [
      {
       "label": {
        "zh": "官方參觀／預約",
        "en": "Visit / reserve"
       },
       "url": "https://www.thepeopleshouse.org/"
      }
     ]
    },
    {
     "time": "16:00–18:00",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "返回住宿",
      "en": "Back to the lodging"
     },
     "desc": {
      "zh": "地面公車，Safeway 補貨；七日券最後一天（若 12/25 啟用）。",
      "en": "Bus; restock at Safeway. Last day of the 7-day pass (if started 12/25)."
     },
     "from": "peoples",
     "to": "istreet",
     "mode": "bus"
    }
   ],
   "guide": [
    {
     "title": {
      "zh": "地理宇宙 Geoverse (Jack and Laura Dangermond / Esri)",
      "en": "Geoverse (Jack and Laura Dangermond / Esri)"
     },
     "where": {
      "zh": "館內 Geoverse 劇場；依當日播放場次",
      "en": "Geoverse theater; by showtime"
     },
     "note": {
      "zh": "270° 多媒體環景；觀察地景比例、視角、視覺敘事與空間互動，不將它誤認為單一 GIS 產品。",
      "en": "A 270° multimedia panorama: scale, viewpoint, visual narrative and spatial interaction — an experience, not a single GIS product."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/National_Geographic_Society",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%9C%8B%E5%AE%B6%E5%9C%B0%E7%90%86%E5%AD%B8%E6%9C%83",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/National_Geographic_Society_Administration_Building.JPG/500px-National_Geographic_Society_Administration_Building.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:National_Geographic_Society_Administration_Building.JPG",
      "by": "APK",
      "lic": "CC BY-SA 3.0"
     }
    },
    {
     "title": {
      "zh": "檔案館 The Archives",
      "en": "The Archives"
     },
     "where": {
      "zh": "確認：1F",
      "en": "Confirmed: 1st floor"
     },
     "note": {
      "zh": "歷史探險器物、現場筆記、照片及地圖，對照紙本紀錄與數位展示。",
      "en": "Expedition objects, field notes, photos and maps; compare paper records with digital displays."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/National_Geographic_Society",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%9C%8B%E5%AE%B6%E5%9C%B0%E7%90%86%E5%AD%B8%E6%9C%83",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/National_Geographic_Society_Administration_Building.JPG/500px-National_Geographic_Society_Administration_Building.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:National_Geographic_Society_Administration_Building.JPG",
      "by": "APK",
      "lic": "CC BY-SA 3.0"
     }
    },
    {
     "title": {
      "zh": "雜誌畫廊 Magazine Gallery",
      "en": "Magazine Gallery"
     },
     "where": {
      "zh": "依館內導覽圖",
      "en": "Per the museum map"
     },
     "note": {
      "zh": "1888 年以來雜誌封面及選題變化；留意多年代影像檢索介面。",
      "en": "Covers and topics since 1888; note the interface for searching images across decades."
     },
     "wiki": "https://en.wikipedia.org/wiki/National_Geographic",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%9B%BD%E5%AE%B6%E5%9C%B0%E7%90%86_%28%E6%9D%82%E5%BF%97%29",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/National_Geographic_magazine_%E2%80%93_Space_special_issue_%282023-10%29.jpg/500px-National_Geographic_magazine_%E2%80%93_Space_special_issue_%282023-10%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:National_Geographic_magazine_%E2%80%93_Space_special_issue_(2023-10).jpg",
      "by": "National Geographic",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "喬爾・薩托雷《影像方舟》 Joel Sartore, Photo Ark: Animals of Earth",
      "en": "Joel Sartore, Photo Ark: Animals of Earth"
     },
     "where": {
      "zh": "Exhibition Gallery；展期及個別影像確認",
      "en": "Exhibition Gallery; confirm dates and images"
     },
     "note": {
      "zh": "以一致背景拍攝不同物種，便於跨物種比較；觀察沉浸式動線。",
      "en": "Every species shot on the same background for easy comparison; notice the immersive layout."
     },
     "wiki": "https://en.wikipedia.org/wiki/The_Photo_Ark",
     "img": {
      "src": "images/national-geographic.jpg",
      "page": "https://commons.wikimedia.org/wiki/File:National_Geographic_Society_Administration_Building.JPG",
      "by": "APK",
      "lic": "CC BY-SA 3.0"
     },
     "imgNote": {
      "zh": "場館照片",
      "en": "Venue photo"
     }
    },
    {
     "title": {
      "zh": "攝影展 In Focus／Spotlight Gallery",
      "en": "In FocusSpotlight Gallery"
     },
     "where": {
      "zh": "依當期展覽；候選",
      "en": "Current show; tentative"
     },
     "note": {
      "zh": "看攝影的視點、尺度、色彩及敘事，找地理／環境變遷主題。",
      "en": "Viewpoint, scale, color and narrative in photography; look for geography and environmental change."
     },
     "wiki": "https://en.wikipedia.org/wiki/National_Geographic_Society",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%9C%8B%E5%AE%B6%E5%9C%B0%E7%90%86%E5%AD%B8%E6%9C%83",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/National_Geographic_Society_Administration_Building.JPG/500px-National_Geographic_Society_Administration_Building.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:National_Geographic_Society_Administration_Building.JPG",
      "by": "APK",
      "lic": "CC BY-SA 3.0"
     }
    },
    {
     "title": {
      "zh": "白宮橢圓形辦公室 Oval Office replica；白宮模型 White House model",
      "en": "Oval Office replica; White House model"
     },
     "where": {
      "zh": "People’s House，依互動展路線",
      "en": "People's House, along the interactive route"
     },
     "note": {
      "zh": "模型與實尺寸空間對照；理解行政建築的空間配置，區分複製品與歷史原物。",
      "en": "Model versus full-size space: how the executive building is laid out; replicas versus originals."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Oval_Office",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E6%A4%AD%E5%9C%86%E5%BD%A2%E5%8A%9E%E5%85%AC%E5%AE%A4",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/View_of_Oval_Office_in_2017.jpg/500px-View_of_Oval_Office_in_2017.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:View_of_Oval_Office_in_2017.jpg",
      "by": "White House",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "白宮國宴與歷史空間 State Floor / White House interactive exhibits",
      "en": "State Floor / White House interactive exhibits"
     },
     "where": {
      "zh": "People’s House，依展區開放",
      "en": "People's House, where open"
     },
     "note": {
      "zh": "觀察政治儀式、室內陳設與日常工作如何透過互動展示呈現。",
      "en": "How ritual, furnishings and daily work are presented through interactive displays."
     },
     "wiki": "https://en.wikipedia.org/wiki/The_People%27s_House:_A_White_House_Experience",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/The_People%27s_House_A_White_House_Experience_-_15.jpg/500px-The_People%27s_House_A_White_House_Experience_-_15.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:The_People%27s_House_A_White_House_Experience_-_15.jpg",
      "by": "APK",
      "lic": "CC BY 4.0"
     }
    }
   ]
  },
  {
   "n": 8,
   "date": "2027-01-01",
   "label": {
    "zh": "1/01（五）",
    "en": "Fri 1 Jan"
   },
   "cities": [
    "dc",
    "phl"
   ],
   "title": {
    "zh": "元旦前往費城",
    "en": "New Year's Day to Philadelphia"
   },
   "stay": "apple",
   "items": [
    {
     "time": "10:30–11:50",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 Washington Union Station",
      "en": "To Washington Union Station"
     },
     "desc": {
      "zh": "D20 東行候選，七日券到期另付；11:40–11:50 抵站。",
      "en": "Bus D20 eastbound (tentative); 7-day pass expired, pay per ride. Arrive 11:40–11:50."
     },
     "from": "istreet",
     "to": "union_dc",
     "mode": "bus"
    },
    {
     "time": "12:25–14:15",
     "type": "transit",
     "art": "train",
     "title": {
      "zh": "Amtrak｜Washington → Philadelphia",
      "en": "Amtrak | Washington → Philadelphia"
     },
     "desc": {
      "zh": "Northeast Regional Coach Flex，抵 30th Street Station。",
      "en": "Northeast Regional Coach Flex, arriving 30th Street Station."
     },
     "tags": [
      "booked"
     ],
     "from": "union_dc",
     "to": "30th",
     "mode": "train",
     "links": [
      {
       "label": {
        "zh": "官方交通／路線",
        "en": "Official info"
       },
       "url": "https://www.amtrak.com/"
      }
     ]
    },
    {
     "time": "14:15–15:45",
     "type": "transit",
     "art": "bus",
     "title": "30th Street → Old City",
     "desc": {
      "zh": "SEPTA 21 東行候選；元旦遊行改道或行李不便叫車。",
      "en": "SEPTA 21 eastbound (tentative); take a ride if the Mummers Parade detours buses or luggage is heavy."
     },
     "from": "30th",
     "to": "apple",
     "mode": "bus"
    },
    {
     "time": {
      "zh": "15:45 前後入住",
      "en": "Check-in ~15:45"
     },
     "type": "stay",
     "art": "stay",
     "title": {
      "zh": "住宿 · 費城 Old City",
      "en": "Stay · Old City, Philadelphia"
     },
     "desc": {
      "zh": "上午華盛頓退房，15:45 前後入住 · 3 夜（1/1–1/4）。",
      "en": "Morning check-out in DC; check in around 15:45 · 3 nights (1/1–1/4)."
     },
     "tags": [
      "booked"
     ],
     "places": [
      "apple"
     ]
    },
    {
     "time": "17:30–19:00",
     "type": "food",
     "art": "restaurant",
     "title": "Heng Feng / Vietnam Restaurant",
     "desc": {
      "zh": "紅燒牛肉麵、烤雞米粉或河粉，加青菜。依元旦營業。",
      "en": "Braised beef noodle soup, grilled chicken vermicelli or pho, plus greens. Check New Year's hours."
     },
     "price": {
      "zh": "約 $13–23",
      "en": "About $13–23"
     },
     "places": [
      "hengfeng",
      "vietnamrest"
     ],
     "links": [
      {
       "label": "Heng Feng",
       "url": "https://www.hengfengpa.com/"
      },
      {
       "label": "Vietnam Restaurant",
       "url": "https://eatatvietnam.com/menu/vietnamrestaurant"
      }
     ]
    }
   ]
  },
  {
   "n": 9,
   "date": "2027-01-02",
   "label": {
    "zh": "1/02（六）",
    "en": "Sat 2 Jan"
   },
   "cities": [
    "phl"
   ],
   "title": {
    "zh": "向日葵、杜象、羅丹與冰雪奇緣",
    "en": "Sunflowers, Duchamp, Rodin and Frozen"
   },
   "stay": "apple",
   "items": [
    {
     "time": "09:15–09:50",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 Philadelphia Museum of Art",
      "en": "To the Philadelphia Museum of Art"
     },
     "desc": {
      "zh": "SEPTA 48（38 候選），West Entrance 入場。",
      "en": "SEPTA 48 (38 as backup); enter at the West Entrance."
     },
     "from": "apple",
     "to": "pma",
     "mode": "bus"
    },
    {
     "time": "10:00–15:00",
     "type": "art",
     "art": "art",
     "title": "Philadelphia Museum of Art + Duchamp",
     "desc": {
      "zh": "上午印象派，12:00–13:00 杜象導覽；同日票可入 Rodin，請自行確認票種。",
      "en": "Impressionists in the morning, Duchamp tour 12:00–13:00; a same-day ticket may include Rodin — check ticket type."
     },
     "price": {
      "zh": "導覽／展覽票參考 $35",
      "en": "Tour / exhibition ticket ref. $35"
     },
     "places": [
      "pma"
     ],
     "links": [
      {
       "label": {
        "zh": "官方購票",
        "en": "Tickets"
       },
       "url": "https://www.philamuseum.org/"
      },
      {
       "label": {
        "zh": "杜象展",
        "en": "Duchamp show"
       },
       "url": "https://press.philamuseum.org/marcel-duchamp/"
      }
     ]
    },
    {
     "time": "13:00–14:00",
     "type": "food",
     "art": "cafe",
     "title": {
      "zh": "PMA Café / Zorba’s Tavern",
      "en": "PMA Café / Zorba's Tavern"
     },
     "desc": {
      "zh": "館內雞肉沙拉及湯；館外希臘烤雞沙拉（午間營業待確認）。",
      "en": "Chicken salad and soup in the museum; Greek grilled-chicken salad outside (lunch hours TBC)."
     },
     "price": {
      "zh": "約 $15–23",
      "en": "About $15–23"
     },
     "places": [
      "pma",
      "zorbas"
     ],
     "links": [
      {
       "label": {
        "zh": "館內",
        "en": "In-museum"
       },
       "url": "https://www.philamuseum.org/main-building"
      },
      {
       "label": "Zorba’s",
       "url": "https://www.opentable.com/r/zorbas-tavern-philadelphia"
      }
     ]
    },
    {
     "time": "15:00–15:20",
     "type": "transit",
     "art": "walk",
     "title": "PMA → Rodin Museum",
     "desc": {
      "zh": "步行約 1.14 km／14 分鐘，預留 20 分鐘。",
      "en": "1.14 km / 14 min walk; allow 20 min."
     },
     "from": "pma",
     "to": "rodin",
     "mode": "walk"
    },
    {
     "time": "15:20–16:50",
     "type": "art",
     "art": "art",
     "title": {
      "zh": "Rodin Museum 羅丹博物館",
      "en": "Rodin Museum"
     },
     "desc": {
      "zh": "地獄之門、沉思者、Rodin’s Hands 特展。",
      "en": "The Gates of Hell, The Thinker, Rodin's Hands exhibition."
     },
     "price": {
      "zh": "同日 PMA 合資格票包含；單買另查",
      "en": "Included with eligible same-day PMA ticket"
     },
     "places": [
      "rodin"
     ],
     "links": [
      {
       "label": {
        "zh": "參觀／票券",
        "en": "Visit / tickets"
       },
       "url": "https://www.philamuseum.org/rodin-museum"
      }
     ]
    },
    {
     "time": "17:00–17:30",
     "type": "transit",
     "art": "bus",
     "title": "Rodin → Walnut Street Theatre",
     "desc": {
      "zh": "地面公車／叫車；先查 Frozen Rush。",
      "en": "Bus or ride; check Frozen rush first."
     },
     "from": "rodin",
     "to": "walnut",
     "mode": "bus"
    },
    {
     "time": "19:00–21:20",
     "type": "stage",
     "art": "stage",
     "title": {
      "zh": "Frozen 冰雪奇緣",
      "en": "Frozen"
     },
     "desc": {
      "zh": "Walnut Street Theatre。Under 40 / DAY / RUSH 視資格和餘位。",
      "en": "Walnut Street Theatre. Under-40 / day-of / rush depending on eligibility and seats."
     },
     "price": {
      "zh": "優惠目標 $30–55",
      "en": "Discount target $30–55"
     },
     "places": [
      "walnut"
     ],
     "links": [
      {
       "label": {
        "zh": "官方劇院",
        "en": "Theatre"
       },
       "url": "https://www.walnutstreettheatre.org/"
      },
      {
       "label": {
        "zh": "折扣",
        "en": "Discount"
       },
       "url": "https://www.walnutstreettheatre.org/visit/discounts.php"
      }
     ]
    }
   ],
   "guide": [
    {
     "title": {
      "zh": "梵谷《向日葵》 Vincent van Gogh, Sunflowers (1889)",
      "en": "Vincent van Gogh, Sunflowers (1889)"
     },
     "where": {
      "zh": "PMA 2F European Impressionist / post-impressionist galleries；確切房號待查",
      "en": "PMA 2nd floor, European Impressionist / Post-Impressionist galleries; room TBC"
     },
     "note": {
      "zh": "費城版本藍綠底色與黃色花瓣、厚塗筆觸；不要誤認為倫敦借展版本仍在館。",
      "en": "The Philadelphia version: blue-green ground, yellow petals and impasto. Don't confuse it with the London version."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Sunflowers_(Van_Gogh_series)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%90%91%E6%97%A5%E8%91%B5_%28%E6%A2%B5%E9%AB%98%29",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Vincent_Willem_van_Gogh_127.jpg/500px-Vincent_Willem_van_Gogh_127.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Vincent_Willem_van_Gogh_127.jpg",
      "by": "Vincent van Gogh",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "梵谷《雨》 Vincent van Gogh, Rain (1889)",
      "en": "Vincent van Gogh, Rain (1889)"
     },
     "where": {
      "zh": "PMA 同區，候選",
      "en": "Same area; tentative"
     },
     "note": {
      "zh": "斜線雨絲、日本版畫構圖、雨中地景的節奏。",
      "en": "Slanting rain lines, Japanese-print composition and the rhythm of a wet landscape."
     },
     "wiki": "https://en.wikipedia.org/wiki/Rain_(Van_Gogh)",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Vincent_Willem_van_Gogh%2C_Dutch_-_Rain_-_Google_Art_Project.jpg/500px-Vincent_Willem_van_Gogh%2C_Dutch_-_Rain_-_Google_Art_Project.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Vincent_Willem_van_Gogh,_Dutch_-_Rain_-_Google_Art_Project.jpg",
      "by": "Vincent van Gogh",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "莫內《吉維尼的日本橋》 Claude Monet, Japanese Footbridge, Giverny (1895)；《睡蓮，日本橋》 Nymphéas, Japanese Bridge (1918–26)",
      "en": "Claude Monet, Japanese Footbridge, Giverny (1895);, Nymphéas, Japanese Bridge (1918–26)"
     },
     "where": {
      "zh": "PMA 歐洲印象派區；候選，查當日展出",
      "en": "PMA European Impressionism; tentative — check day's display"
     },
     "note": {
      "zh": "對比早期可辨識橋形與晚期近抽象的色彩；與 DC/Met/MoMA 的同題作品比較。",
      "en": "Early, readable bridge versus late, near-abstract color; compare with the DC, Met and MoMA versions."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Water_Lilies_(Monet_series)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E7%9D%A1%E8%8E%B2_%28%E8%8E%AB%E5%A5%88%29",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg/500px-Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg",
      "by": "Claude Monet",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "塞尚《大浴女》 Paul Cézanne, The Large Bathers (1900–06)",
      "en": "Paul Cézanne, The Large Bathers (1900–06)"
     },
     "where": {
      "zh": "PMA 2F 歐洲現代繪畫區，候選",
      "en": "PMA 2nd floor European modern painting; tentative"
     },
     "note": {
      "zh": "三角形人物群、樹木與人體的幾何結構；與 Barnes 版本比較。",
      "en": "A triangle of figures; geometric structure of trees and bodies. Compare with the Barnes version."
     },
     "wiki": "https://en.wikipedia.org/wiki/The_Bathers_(C%C3%A9zanne)",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Paul_C%C3%A9zanne%2C_French_-_The_Large_Bathers_-_Google_Art_Project.jpg/500px-Paul_C%C3%A9zanne%2C_French_-_The_Large_Bathers_-_Google_Art_Project.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Paul_C%C3%A9zanne,_French_-_The_Large_Bathers_-_Google_Art_Project.jpg",
      "by": "Paul Cézanne",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "雷諾瓦《大浴女》 Auguste Renoir, The Large Bathers (1884–87)",
      "en": "Auguste Renoir, The Large Bathers (1884–87)"
     },
     "where": {
      "zh": "PMA 歐洲繪畫區，候選",
      "en": "PMA European painting; tentative"
     },
     "note": {
      "zh": "觀察輪廓更清晰的古典化人體；對照塞尚將形體幾何化的做法。",
      "en": "Crisper, classicizing bodies versus Cézanne's geometric forms."
     },
     "wiki": "https://en.wikipedia.org/wiki/Les_Grandes_Baigneuses_(Renoir)",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Pierre-Auguste_Renoir%2C_French_-_The_Large_Bathers_-_Google_Art_Project.jpg/500px-Pierre-Auguste_Renoir%2C_French_-_The_Large_Bathers_-_Google_Art_Project.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Pierre-Auguste_Renoir,_French_-_The_Large_Bathers_-_Google_Art_Project.jpg",
      "by": "Pierre-Auguste Renoir",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "杜象《下樓梯的裸女二號》 Marcel Duchamp, Nude Descending a Staircase, No. 2 (1912)",
      "en": "Marcel Duchamp, Nude Descending a Staircase, No. 2 (1912)"
     },
     "where": {
      "zh": "Duchamp 特展／導覽，依館員",
      "en": "Duchamp exhibition / tour; ask staff"
     },
     "note": {
      "zh": "分解動作與多時刻疊加；從視覺化角度看時間維度。",
      "en": "Movement broken into overlapping moments: time made visible."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Nude_Descending_a_Staircase,_No._2",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E4%B8%8B%E6%A8%93%E7%9A%84%E8%A3%B8%E5%A5%B3%E4%BA%8C%E8%99%9F",
     "img": {
      "src": "images/art-day-9-6.jpg",
      "page": "https://en.wikipedia.org/wiki/File:Duchamp_-_Nude_Descending_a_Staircase.jpg",
      "by": "Marcel Duchamp (1887-1968)",
      "lic": "PD-US"
     }
    },
    {
     "title": {
      "zh": "杜象《泉》 Fountain (1917 concept; later versions)、大玻璃 The Bride Stripped Bare by Her Bachelors, Even (The Large Glass, 1915–23)、手提箱 Box in a Valise",
      "en": "Fountain (1917 concept; later versions), The Bride Stripped Bare by Her Bachelors, Even (The Large Glass, 1915–23), Box in a Valise"
     },
     "where": {
      "zh": "特展或常設 Duchamp 區；版本與位置由導覽確認",
      "en": "Exhibition or permanent Duchamp galleries; confirm on tour"
     },
     "note": {
      "zh": "現成物、命名與機構的關係；玻璃的透明性及迷你作品檔案，不必導覽後再補看。",
      "en": "Readymades, naming and institutions; the transparency of glass and a miniature archive — see them during the tour."
     },
     "wiki": "https://en.wikipedia.org/wiki/The_Bride_Stripped_Bare_by_Her_Bachelors,_Even",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E6%96%B0%E5%A8%98%E7%94%9A%E8%87%B3%E8%A2%AB%E5%85%89%E6%A3%8D%E5%80%91%E6%89%92%E5%85%89%E4%BA%86%E8%A1%A3%E6%9C%8D",
     "img": {
      "src": "images/art-day-9-7.jpg",
      "page": "https://en.wikipedia.org/wiki/File:Duchamp_LargeGlass.jpg",
      "by": "Marcel Duchamp (1887-1968)",
      "lic": "PD-US"
     }
    },
    {
     "title": {
      "zh": "黛安娜 Diana, Augustus Saint-Gaudens",
      "en": "Diana, Augustus Saint-Gaudens"
     },
     "where": {
      "zh": "PMA Great Stair Hall；建築主樓梯",
      "en": "PMA Great Stair Hall"
     },
     "note": {
      "zh": "雕塑與建築尺度、鍍金表面及視線引導。",
      "en": "Sculpture at architectural scale: gilded surface and sight lines."
     },
     "wiki": "https://en.wikipedia.org/wiki/Diana_(Saint-Gaudens)",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/DianaInPhilly_cropped.jpg/500px-DianaInPhilly_cropped.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:DianaInPhilly_cropped.jpg",
      "by": "Wrenaissances",
      "lic": "CC BY-SA 4.0"
     }
    },
    {
     "title": {
      "zh": "羅丹《地獄之門》 Auguste Rodin, The Gates of Hell",
      "en": "Auguste Rodin, The Gates of Hell"
     },
     "where": {
      "zh": "Rodin Museum 入口立面／庭園",
      "en": "Rodin Museum entrance / garden"
     },
     "note": {
      "zh": "從但丁題材辨認大量人體構成；比較局部人物如何發展成獨立雕塑。",
      "en": "Many bodies drawn from Dante; see how single figures became independent sculptures."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/The_Gates_of_Hell",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%9C%B0%E7%8B%B1%E4%B9%8B%E9%97%A8_%28%E9%9B%95%E5%A1%91%29",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/La_puerta_del_Infierno_de_Rodin_del_museo_Soumaya_%28con_fondo_negro%29.jpg/500px-La_puerta_del_Infierno_de_Rodin_del_museo_Soumaya_%28con_fondo_negro%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:La_puerta_del_Infierno_de_Rodin_del_museo_Soumaya_(con_fondo_negro).jpg",
      "by": "Jahuey",
      "lic": "CC BY-SA 4.0"
     }
    },
    {
     "title": {
      "zh": "羅丹《沉思者》 The Thinker",
      "en": "The Thinker"
     },
     "where": {
      "zh": "Rodin Museum 入口花園",
      "en": "Rodin Museum front garden"
     },
     "note": {
      "zh": "肌肉張力、低頭與支撐姿勢；比較不同鑄造版本和觀看高度。",
      "en": "Muscle tension, bowed head and propped pose; compare casts and viewing heights."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/The_Thinker",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E6%B2%89%E6%80%9D%E8%80%85",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Le_Penseur_by_Rodin_%28Kunsthalle_Bielefeld%29_2014-04-10.JPG/500px-Le_Penseur_by_Rodin_%28Kunsthalle_Bielefeld%29_2014-04-10.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Le_Penseur_by_Rodin_(Kunsthalle_Bielefeld)_2014-04-10.JPG",
      "by": "Kaisching",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "羅丹《加萊義民》 The Burghers of Calais；《吻》 The Kiss",
      "en": "The Burghers of Calais; The Kiss"
     },
     "where": {
      "zh": "Rodin Museum 庭園／室內；候選",
      "en": "Rodin Museum garden / interior; tentative"
     },
     "note": {
      "zh": "群像的獨立姿勢和悲劇感、雙人雕塑的旋轉構圖。",
      "en": "Separate gestures and tragedy in a group; the spiraling pair."
     },
     "wiki": "https://en.wikipedia.org/wiki/The_Burghers_of_Calais",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%8A%A0%E8%90%8A%E7%BE%A9%E6%B0%91",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Statue_bourgeois_calais_rodin.jpg/500px-Statue_bourgeois_calais_rodin.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Statue_bourgeois_calais_rodin.jpg",
      "by": "Romainberth",
      "lic": "CC BY-SA 3.0"
     }
    },
    {
     "title": {
      "zh": "羅丹的手 Rodin’s Hands；《教堂》 The Cathedral",
      "en": "Rodin’s Hands; The Cathedral"
     },
     "where": {
      "zh": "Rodin 室內展／依當日展件；特展至 1/3",
      "en": "Rodin interior; exhibition through 1/3"
     },
     "note": {
      "zh": "手勢的細微角度、雙手形成負空間；原物與鑄件標籤。",
      "en": "Subtle hand angles and the negative space between two hands; originals versus casts."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/The_Cathedral_(sculpture)",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/85_La_catedral.jpg/500px-85_La_catedral.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:85_La_catedral.jpg",
      "by": "Auguste Rodin",
      "lic": "Public domain"
     }
    }
   ]
  },
  {
   "n": 10,
   "date": "2027-01-03",
   "label": {
    "zh": "1/03（日）",
    "en": "Sun 3 Jan"
   },
   "cities": [
    "phl"
   ],
   "title": {
    "zh": "巴恩斯收藏與節奏劇場",
    "en": "The Barnes collection and STOMP"
   },
   "stay": "apple",
   "items": [
    {
     "time": "09:15–10:00",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 Barnes Foundation",
      "en": "To the Barnes Foundation"
     },
     "desc": {
      "zh": "SEPTA 48 候選，2025 Benjamin Franklin Parkway。",
      "en": "SEPTA 48 (tentative) to 2025 Benjamin Franklin Parkway."
     },
     "from": "apple",
     "to": "barnes",
     "mode": "bus"
    },
    {
     "time": "10:00–12:00",
     "type": "art",
     "art": "art",
     "title": {
      "zh": "Barnes Foundation 巴恩斯基金會",
      "en": "Barnes Foundation"
     },
     "desc": {
      "zh": "雷諾瓦、塞尚、馬蒂斯《生命之樂》與收藏式陳列。12/30 10:00 ET 免費票開放。無 STOMP 可延長參觀。",
      "en": "Renoir, Cézanne, Matisse's Le Bonheur de vivre and the ensemble hangs. Free tickets release 12/30 at 10:00 ET. Stay longer if no STOMP."
     },
     "price": {
      "zh": "免費首週日需搶票；一般票另查",
      "en": "Free first Sunday (book fast); regular ticket TBC"
     },
     "places": [
      "barnes"
     ],
     "links": [
      {
       "label": {
        "zh": "免費票",
        "en": "Free tickets"
       },
       "url": "https://www.barnesfoundation.org/whats-on/peco-free-first-sunday-family-day-january-2027"
      },
      {
       "label": {
        "zh": "一般票",
        "en": "Tickets"
       },
       "url": "https://www.barnesfoundation.org/plan-your-visit"
      }
     ]
    },
    {
     "time": "12:15–13:00",
     "type": "transit",
     "art": "bus",
     "title": "Barnes → Miller Theater",
     "desc": {
      "zh": "約 2 km／25 分鐘步行；有 STOMP 票建議公車或叫車。",
      "en": "About 2 km / 25 min on foot; with STOMP tickets take a bus or ride."
     },
     "from": "barnes",
     "to": "miller",
     "mode": "bus"
    },
    {
     "time": "13:00–14:45",
     "type": "stage",
     "art": "drums",
     "title": "STOMP",
     "desc": {
      "zh": "Miller Theater，無中場。12/28 查 Community Rush；若有票提早進場。",
      "en": "Miller Theater, no intermission. Check Community Rush on 12/28; arrive early if you have tickets."
     },
     "price": {
      "zh": "SEPTA 後 $58；Rush 目標 ≤$50",
      "en": "$58 after SEPTA discount; rush target ≤ $50"
     },
     "places": [
      "miller"
     ],
     "links": [
      {
       "label": {
        "zh": "官方票",
        "en": "Tickets"
       },
       "url": "https://www.ensembleartsphilly.org/series-and-subscriptions/broadway-series/stomp"
      },
      {
       "label": "Rush",
       "url": "https://www.ensembleartsphilly.org/tickets-and-events/ways-to-save/community-rush"
      },
      {
       "label": "TKTS",
       "url": "https://www.phlvisitorcenter.com/tkts"
      }
     ]
    },
    {
     "time": "14:45–15:00",
     "type": "transit",
     "art": "walk",
     "title": "Miller Theater → Reading Terminal Market",
     "desc": {
      "zh": "步行／短程公車，散場後延後午餐。",
      "en": "Walk or short bus ride; late lunch after the show."
     },
     "from": "miller",
     "to": "rtm",
     "mode": "walk"
    },
    {
     "time": "15:00–16:15",
     "type": "food",
     "art": "restaurant",
     "title": "Reading Terminal Market",
     "desc": {
      "zh": "烤火雞、海鮮、烤豬與青菜。無劇票可改 Barnes Garden Restaurant，烤鮭魚 $25 或甜菜烤雞沙拉 $24（樣本價）。",
      "en": "Roast turkey, seafood, roast pork and greens. Without show tickets, try Barnes Garden Restaurant: grilled salmon $25 or beet-and-chicken salad $24 (sample prices)."
     },
     "price": {
      "zh": "約 $13–28",
      "en": "About $13–28"
     },
     "places": [
      "rtm"
     ],
     "links": [
      {
       "label": {
        "zh": "市場",
        "en": "Market"
       },
       "url": "https://readingterminalmarket.org/"
      },
      {
       "label": "Barnes",
       "url": "https://www.barnesfoundation.org/plan-your-visit"
      }
     ]
    },
    {
     "time": "17:30–19:00",
     "type": "food",
     "art": "restaurant",
     "title": "Vietnam Restaurant",
     "desc": {
      "zh": "烤雞米粉或牛肉河粉。",
      "en": "Grilled chicken vermicelli or beef pho."
     },
     "price": {
      "zh": "約 $16–23",
      "en": "About $16–23"
     },
     "tags": [
      "optional"
     ],
     "places": [
      "vietnamrest"
     ],
     "links": [
      {
       "label": {
        "zh": "菜單",
        "en": "Menu"
       },
       "url": "https://eatatvietnam.com/menu/vietnamrestaurant"
      }
     ]
    }
   ],
   "guide": [
    {
     "title": {
      "zh": "塞尚《玩牌者》 Paul Cézanne, The Card Players (1890–92)",
      "en": "Paul Cézanne, The Card Players (1890–92)"
     },
     "where": {
      "zh": "Main Gallery 主展室；西牆為常見陳列",
      "en": "Main Gallery, usually west wall"
     },
     "note": {
      "zh": "人物靜止、桌面幾何與色彩重心；對照同牆 Seurat 與金屬裝飾。",
      "en": "Stillness, table geometry and the weight of color; compare with Seurat and metalwork on the same wall."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/The_Card_Players",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E7%8E%A9%E7%BA%B8%E7%89%8C%E7%9A%84%E4%BA%BA",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Les_Joueurs_de_cartes%2C_par_Paul_C%C3%A9zanne.jpg/500px-Les_Joueurs_de_cartes%2C_par_Paul_C%C3%A9zanne.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Les_Joueurs_de_cartes,_par_Paul_C%C3%A9zanne.jpg",
      "by": "Paul Cézanne",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "修拉《模特兒》 Georges Seurat, Models (Poseuses, 1886–88)",
      "en": "Georges Seurat, Models (Poseuses, 1886–88)"
     },
     "where": {
      "zh": "Main Gallery，與 Card Players 同牆組合；位置仍以現場為準",
      "en": "Main Gallery, same wall as The Card Players; confirm on site"
     },
     "note": {
      "zh": "點彩、光學混色、畫中畫；從近處與遠處各看一次。",
      "en": "Pointillism, optical mixing, a painting within a painting; view it close and far."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Models_(painting)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E6%A8%A1%E7%89%B9%E5%84%BF_%28%E4%BF%AE%E6%8B%89%29",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Georges_Seurat_-_Models_%28Poseuses%29_-_BF811_-_Barnes_Foundation.jpg/500px-Georges_Seurat_-_Models_%28Poseuses%29_-_BF811_-_Barnes_Foundation.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Georges_Seurat_-_Models_(Poseuses)_-_BF811_-_Barnes_Foundation.jpg",
      "by": "Georges Seurat",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "馬蒂斯《舞蹈》 Henri Matisse, The Dance (1932–33)",
      "en": "Henri Matisse, The Dance (1932–33)"
     },
     "where": {
      "zh": "Main Gallery 高處拱形壁面",
      "en": "Main Gallery, high arched lunettes"
     },
     "note": {
      "zh": "人體輪廓與建築弧線的呼應；退到對面看全幅。",
      "en": "Body outlines echo the arches; step back to the opposite side for the full view."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Dance_(Matisse)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E8%88%9E%E8%B9%88_%28%E7%95%AB%29",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Henri_Matisse_-_Dance_II_%28Hermitage_Museum%29.jpg/500px-Henri_Matisse_-_Dance_II_%28Hermitage_Museum%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Henri_Matisse_-_Dance_II_(Hermitage_Museum).jpg",
      "by": "Henri Matisse",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "梵谷《郵差》 Vincent van Gogh, The Postman (Joseph-Étienne Roulin), 1889",
      "en": "Vincent van Gogh, The Postman (Joseph-Étienne Roulin), 1889"
     },
     "where": {
      "zh": "Room 2（官方舊導覽所列，入場核對）",
      "en": "Room 2 (per older official guide; check on entry)"
     },
     "note": {
      "zh": "花紋背景、制服藍色與面部筆觸，對照 1/2 PMA 的 Roulin 家族肖像。",
      "en": "Patterned background, blue uniform and brushwork in the face; compare with the Roulin portraits at PMA."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/The_Roulin_Family",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Vincent_van_Gogh_-_Portret_van_de_postbode_Joseph_Roulin.jpg/500px-Vincent_van_Gogh_-_Portret_van_de_postbode_Joseph_Roulin.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Vincent_van_Gogh_-_Portret_van_de_postbode_Joseph_Roulin.jpg",
      "by": "Vincent van Gogh",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "莫內《畫室船》 Claude Monet, The Studio Boat (1876)",
      "en": "Claude Monet, The Studio Boat (1876)"
     },
     "where": {
      "zh": "Room 9（官方導覽所列，入場核對）",
      "en": "Room 9 (per official guide; check on entry)"
     },
     "note": {
      "zh": "漂浮畫室與河面倒影，理解戶外作畫的工作方式。",
      "en": "A floating studio and river reflections: how outdoor painting worked."
     },
     "wiki": "https://en.wikipedia.org/wiki/Barnes_Foundation",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%B7%B4%E6%81%A9%E6%96%AF%E5%9F%BA%E9%87%91%E6%9C%83",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Barnes_Foundation_%2853574516274%29.jpg/500px-Barnes_Foundation_%2853574516274%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Barnes_Foundation_(53574516274).jpg",
      "by": "ajay_suresh",
      "lic": "CC BY 2.0"
     }
    },
    {
     "title": {
      "zh": "馬蒂斯《生活的喜悅》 Henri Matisse, Le Bonheur de vivre / The Joy of Life (1905–06)",
      "en": "Henri Matisse, Le Bonheur de vivre / The Joy of Life (1905–06)"
     },
     "where": {
      "zh": "二樓樓梯／獨立展示區，確切樓層動線以館方指示",
      "en": "Upstairs landing / separate display; follow museum directions"
     },
     "note": {
      "zh": "非自然色彩、大幅平面與中央遠景舞者，與《舞蹈》對讀。",
      "en": "Non-natural color, broad flat areas and a ring of dancers; read it alongside The Dance."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Le_bonheur_de_vivre",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Bonheur_Matisse.jpg/500px-Bonheur_Matisse.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Bonheur_Matisse.jpg",
      "by": "Henri Matisse",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "塞尚《大浴女》 Paul Cézanne, The Large Bathers；雷諾瓦《浴女》 Renoir bathers",
      "en": "Paul Cézanne, The Large Bathers; Renoir bathers"
     },
     "where": {
      "zh": "Barnes ensembles 各展室，候選",
      "en": "Various Barnes ensemble rooms; tentative"
     },
     "note": {
      "zh": "比較人體、色彩、輪廓；看畫作間的形狀對應，而不是按年代找作品。",
      "en": "Compare bodies, color and outlines; follow shape rhymes between paintings rather than dates."
     },
     "wiki": "https://en.wikipedia.org/wiki/The_Bathers_(C%C3%A9zanne)",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Paul_C%C3%A9zanne%2C_French_-_The_Large_Bathers_-_Google_Art_Project.jpg/500px-Paul_C%C3%A9zanne%2C_French_-_The_Large_Bathers_-_Google_Art_Project.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Paul_C%C3%A9zanne,_French_-_The_Large_Bathers_-_Google_Art_Project.jpg",
      "by": "Paul Cézanne",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "畢卡索《拿菸的年輕女子》 Pablo Picasso, Young Woman Holding a Cigarette (1901)",
      "en": "Pablo Picasso, Young Woman Holding a Cigarette (1901)"
     },
     "where": {
      "zh": "常設 ensembles，房號待查",
      "en": "Permanent ensembles; room TBC"
     },
     "note": {
      "zh": "藍色時期的孤獨情緒與筆觸；對照 MoMA 立體派。",
      "en": "The loneliness and brushwork of the Blue Period; compare with Cubism at MoMA."
     },
     "wiki": "https://en.wikipedia.org/wiki/Picasso%27s_Blue_Period",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E7%95%A2%E5%8D%A1%E7%B4%A2%E7%9A%84%E8%97%8D%E8%89%B2%E6%99%82%E6%9C%9F",
     "img": {
      "src": "images/barnes-foundation.jpg",
      "page": "https://commons.wikimedia.org/wiki/File:Barnes_Foundation_(53574516274).jpg",
      "by": "ajay_suresh",
      "lic": "CC BY 2.0"
     },
     "imgNote": {
      "zh": "場館照片",
      "en": "Venue photo"
     }
    }
   ]
  },
  {
   "n": 11,
   "date": "2027-01-04",
   "label": {
    "zh": "1/04（一）",
    "en": "Mon 4 Jan"
   },
   "cities": [
    "phl",
    "nyc"
   ],
   "title": {
    "zh": "美國建國史，夜抵百老匯",
    "en": "Founding history, then Broadway at night"
   },
   "stay": "hinyc",
   "items": [
    {
     "time": {
      "zh": "退房／下午入住",
      "en": "Check-out 08:00–09:00 / check-in p.m."
     },
     "type": "stay",
     "art": "stay",
     "title": {
      "zh": "住宿 · 紐約 Upper West Side",
      "en": "Stay · Upper West Side, Manhattan"
     },
     "desc": {
      "zh": "08:00–09:00 費城退房，下午入住 · 5 夜（1/4–1/9）。",
      "en": "Check out in Philadelphia 08:00–09:00; check in in the afternoon · 5 nights (1/4–1/9)."
     },
     "tags": [
      "booked"
     ],
     "places": [
      "hinyc"
     ]
    },
    {
     "time": "09:00–11:30",
     "type": "history",
     "art": "history",
     "title": "Liberty Bell + Independence Hall",
     "desc": {
      "zh": "自由鐘、議事廳與建國歷史。冬季免票開放，仍需安檢。",
      "en": "The Liberty Bell, Assembly Room and founding history. No timed tickets in winter, but there is security."
     },
     "price": {
      "zh": "免費免票，先到先進",
      "en": "Free, first come first served"
     },
     "places": [
      "liberty"
     ],
     "links": [
      {
       "label": "NPS",
       "url": "https://www.nps.gov/inde/planyourvisit/hours.htm"
      },
      {
       "label": {
        "zh": "入場公告",
        "en": "Entry notice"
       },
       "url": "https://www.recreation.gov/ticket/facility/234639"
      }
     ]
    },
    {
     "time": "12:15–13:20",
     "type": "transit",
     "art": "bus",
     "title": "Old City → 30th Street Station",
     "desc": {
      "zh": "Walnut St 搭 21 西行候選；13:10–13:20 抵站。",
      "en": "Bus 21 westbound on Walnut St (tentative); arrive 13:10–13:20."
     },
     "from": "liberty",
     "to": "30th",
     "mode": "bus"
    },
    {
     "time": "13:58–15:20",
     "type": "transit",
     "art": "train",
     "title": {
      "zh": "Amtrak｜Philadelphia → New York",
      "en": "Amtrak | Philadelphia → New York"
     },
     "desc": {
      "zh": "Northeast Regional Coach Flex，抵 Moynihan Train Hall。",
      "en": "Northeast Regional Coach Flex, arriving Moynihan Train Hall."
     },
     "tags": [
      "booked"
     ],
     "from": "30th",
     "to": "moynihan",
     "mode": "train",
     "links": [
      {
       "label": {
        "zh": "官方交通／路線",
        "en": "Official info"
       },
       "url": "https://www.amtrak.com/"
      }
     ]
    },
    {
     "time": "15:20–17:30",
     "type": "transit",
     "art": "bus",
     "title": "Moynihan → Upper West Side",
     "desc": {
      "zh": "M11 北行候選至 Upper West Side，入住；趕劇則叫車。",
      "en": "M11 northbound (tentative) to the Upper West Side; check in. Ride if rushing to the show."
     },
     "from": "moynihan",
     "to": "hinyc",
     "mode": "bus"
    },
    {
     "time": "17:30–18:30",
     "type": "transit",
     "art": "bus",
     "title": "Upper West Side → Broadway",
     "desc": {
      "zh": "有 Gatsby 票才前往；18:30 前報到。",
      "en": "Only with Gatsby tickets; check in by 18:30."
     },
     "from": "hinyc",
     "to": "broadwaytheatre",
     "mode": "bus"
    },
    {
     "time": "19:00–21:30",
     "type": "stage",
     "art": "stage",
     "title": {
      "zh": "The Great Gatsby 大亨小傳",
      "en": "The Great Gatsby"
     },
     "desc": {
      "zh": "爵士年代的華麗舞台。",
      "en": "A lavish Jazz Age staging."
     },
     "price": "Lottery $45 / Rush $40",
     "places": [
      "broadwaytheatre"
     ],
     "links": [
      {
       "label": {
        "zh": "官方票",
        "en": "Tickets"
       },
       "url": "https://broadwaygatsby.com/tickets"
      },
      {
       "label": "Lottery / Rush",
       "url": "https://rush.telecharge.com/"
      }
     ]
    }
   ],
   "guide": [
    {
     "title": {
      "zh": "自由鐘 Liberty Bell (1752 original casting; recast 1753)",
      "en": "Liberty Bell (1752 original casting; recast 1753)"
     },
     "where": {
      "zh": "Liberty Bell Center；安檢後",
      "en": "Liberty Bell Center; after security"
     },
     "note": {
      "zh": "鐘裂縫、刻文與廢奴運動如何重新詮釋自由象徵。",
      "en": "The crack, the inscription and how abolitionists recast it as a symbol of freedom."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Liberty_Bell",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E8%87%AA%E7%94%B1%E9%92%9F",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Liberty_Bell_2017a.jpg/500px-Liberty_Bell_2017a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Liberty_Bell_2017a.jpg",
      "by": "William Zhang",
      "lic": "CC BY 2.0"
     }
    },
    {
     "title": {
      "zh": "議事廳 Assembly Room；華盛頓座椅 Rising Sun Chair",
      "en": "Assembly Room; Rising Sun Chair"
     },
     "where": {
      "zh": "Independence Hall，依導覽",
      "en": "Independence Hall, by tour"
     },
     "note": {
      "zh": "《獨立宣言》與憲法的歷史空間；座椅背面太陽象徵。",
      "en": "Where the Declaration and Constitution were debated; the sun carved on the chair back."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Independence_Hall",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E7%BE%8E%E5%9C%8B%E7%8D%A8%E7%AB%8B%E7%B4%80%E5%BF%B5%E9%A4%A8",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Independence_Hall.jpg/500px-Independence_Hall.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Independence_Hall.jpg",
      "by": "Rdsmith4",
      "lic": "CC BY-SA 2.5"
     }
    }
   ]
  },
  {
   "n": 12,
   "date": "2027-01-05",
   "label": {
    "zh": "1/05（二）",
    "en": "Tue 5 Jan"
   },
   "cities": [
    "nyc"
   ],
   "title": {
    "zh": "大都會的歐洲大師與機器人愛情",
    "en": "European masters at the Met and a robot love story"
   },
   "stay": "hinyc",
   "items": [
    {
     "time": "08:00–10:00",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 The Met",
      "en": "To the Met"
     },
     "desc": {
      "zh": "M7 南行 → W86th 轉 M86-SBS 東行。",
      "en": "M7 southbound → transfer at W 86th to M86-SBS eastbound."
     },
     "from": "hinyc",
     "to": "met",
     "mode": "bus"
    },
    {
     "time": "10:00–16:15",
     "type": "art",
     "art": "art",
     "title": {
      "zh": "The Met 大都會藝術博物館：歐洲繪畫",
      "en": "The Met: European paintings"
     },
     "desc": {
      "zh": "莫內日本橋、梵谷麥田、維梅爾、倫勃朗、雷諾瓦與塞尚。",
      "en": "Monet's bridge, Van Gogh's wheat field, Vermeer, Rembrandt, Renoir and Cézanne."
     },
     "price": {
      "zh": "成人參考 $30",
      "en": "Adult ref. $30"
     },
     "places": [
      "met"
     ],
     "links": [
      {
       "label": {
        "zh": "官方票",
        "en": "Tickets"
       },
       "url": "https://www.metmuseum.org/plan-your-visit"
      },
      {
       "label": {
        "zh": "歐洲繪畫",
        "en": "European paintings"
       },
       "url": "https://www.metmuseum.org/departments/european-paintings-1250-1800"
      }
     ]
    },
    {
     "time": "12:45–13:45",
     "type": "food",
     "art": "restaurant",
     "title": "The Eatery / Sweetgreen",
     "desc": {
      "zh": "館內沙拉配雞肉；館外 Hot Honey Chicken $16.45 或 Miso Glazed Salmon $17.75。",
      "en": "Salad with chicken in the museum; outside, Hot Honey Chicken $16.45 or Miso Glazed Salmon $17.75."
     },
     "price": {
      "zh": "約 $16–23",
      "en": "About $16–23"
     },
     "places": [
      "met"
     ],
     "links": [
      {
       "label": {
        "zh": "館內",
        "en": "In-museum"
       },
       "url": "https://www.metmuseum.org/plan-your-visit/dining"
      },
      {
       "label": {
        "zh": "館外",
        "en": "Nearby"
       },
       "url": "https://www.sweetgreen.com/locations/85th-3rd/"
      }
     ]
    },
    {
     "time": "16:15–18:30",
     "type": "transit",
     "art": "bus",
     "title": "The Met → Midtown",
     "desc": {
      "zh": "M1/M2/M3/M4 南行候選；18:30 前到 Belasco Theatre。",
      "en": "M1/M2/M3/M4 southbound (tentative); reach the Belasco Theatre by 18:30."
     },
     "from": "met",
     "to": "belasco",
     "mode": "bus"
    },
    {
     "time": "17:00–18:00",
     "type": "food",
     "art": "restaurant",
     "title": "Emperor Dumpling",
     "desc": {
      "zh": "台式牛肉麵或烤鴨麵，加青菜。",
      "en": "Taiwanese beef noodle soup or roast-duck noodles, plus greens."
     },
     "price": {
      "zh": "牛肉麵 $17.95 起",
      "en": "Beef noodles from $17.95"
     },
     "places": [
      "emperor"
     ],
     "links": [
      {
       "label": {
        "zh": "菜單",
        "en": "Menu"
       },
       "url": "https://www.nydumpling.com/menu?category=soup-noodles"
      }
     ]
    },
    {
     "time": "19:00–20:40",
     "type": "stage",
     "art": "stage",
     "title": "Maybe Happy Ending",
     "desc": {
      "zh": "兩位機器人的細膩故事。",
      "en": "A tender story of two robots."
     },
     "price": "Lottery $20.64 / Rush $49",
     "places": [
      "belasco"
     ],
     "links": [
      {
       "label": {
        "zh": "官方票",
        "en": "Tickets"
       },
       "url": "https://www.maybehappyending.com/tickets/"
      },
      {
       "label": "Lottery",
       "url": "https://rush.telecharge.com/"
      }
     ]
    }
   ],
   "guide": [
    {
     "title": {
      "zh": "維梅爾《持水壺的年輕女子》 Johannes Vermeer, Young Woman with a Water Pitcher (c. 1662)",
      "en": "Johannes Vermeer, Young Woman with a Water Pitcher (c. 1662)"
     },
     "where": {
      "zh": "2F European Paintings 1250–1800；房號待核",
      "en": "2nd floor European Paintings 1250–1800; room TBC"
     },
     "note": {
      "zh": "清晨窗光、藍色桌布、珍珠與水壺；比較 NGA 天平女子。",
      "en": "Morning window light, blue cloth and the pitcher; compare with the woman holding a balance at NGA."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Woman_with_a_Water_Jug",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Jan_Vermeer_van_Delft_019.jpg/500px-Jan_Vermeer_van_Delft_019.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Jan_Vermeer_van_Delft_019.jpg",
      "by": "Johannes Vermeer",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "倫勃朗《亞里斯多德凝視荷馬半身像》 Rembrandt, Aristotle with a Bust of Homer (1653)",
      "en": "Rembrandt, Aristotle with a Bust of Homer (1653)"
     },
     "where": {
      "zh": "2F 歐洲繪畫，荷蘭十七世紀區",
      "en": "2nd floor European paintings, Dutch 17th century"
     },
     "note": {
      "zh": "金鍊、手與古典哲人的沉思；暗色中的層次。",
      "en": "Gold chain, hand and the philosopher's thought; layers within the dark."
     },
     "wiki": "https://en.wikipedia.org/wiki/Aristotle_with_a_Bust_of_Homer",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Rembrandt_-_Aristotle_with_a_Bust_of_Homer_-_WGA19232.jpg/500px-Rembrandt_-_Aristotle_with_a_Bust_of_Homer_-_WGA19232.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Rembrandt_-_Aristotle_with_a_Bust_of_Homer_-_WGA19232.jpg",
      "by": "Rembrandt",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "卡拉瓦喬《音樂家》 Caravaggio, The Musicians (1597)；埃爾・葛雷柯《托雷多景色》 El Greco, View of Toledo (c. 1599–1600)",
      "en": "Caravaggio, The Musicians (1597); El Greco, View of Toledo (c. 1599–1600)"
     },
     "where": {
      "zh": "2F 歐洲繪畫；候選",
      "en": "2nd floor European paintings; tentative"
     },
     "note": {
      "zh": "人物緊密空間與強烈照明；風景的非寫實色彩、城市地形。",
      "en": "Tight figure space and strong lighting; non-realistic color and city topography in a landscape."
     },
     "wiki": "https://en.wikipedia.org/wiki/The_Musicians_(Caravaggio)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E9%9F%B3%E6%A8%82%E5%AE%B6_%28%E5%8D%A1%E6%8B%89%E7%93%A6%E5%96%AC%29",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Caravaggio_-_I_Musici.jpg/500px-Caravaggio_-_I_Musici.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Caravaggio_-_I_Musici.jpg",
      "by": "Caravaggio",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "莫內《睡蓮池上的橋》 Claude Monet, Bridge over a Pond of Water Lilies (1899)",
      "en": "Claude Monet, Bridge over a Pond of Water Lilies (1899)"
     },
     "where": {
      "zh": "確認：2F Gallery 819",
      "en": "Confirmed: 2nd floor Gallery 819"
     },
     "note": {
      "zh": "與 NGA 同年不同構圖對讀：橋弧、陰影、倒影和植物。",
      "en": "Same year as the NGA version, different framing: arch, shadow, reflection and plants."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Water_Lilies_(Monet_series)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E7%9D%A1%E8%8E%B2_%28%E8%8E%AB%E5%A5%88%29",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg/500px-Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg",
      "by": "Claude Monet",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "莫內《睡蓮》 Claude Monet, Water Lilies (1919)",
      "en": "Claude Monet, Water Lilies (1919)"
     },
     "where": {
      "zh": "確認：Gallery 822（另有 Gallery 819 的其他睡蓮版本）",
      "en": "Confirmed: Gallery 822 (other lily versions in 819)"
     },
     "note": {
      "zh": "畫面視野沉入池面，近看筆觸、遠看水光；與 MoMA 巨幅對讀。",
      "en": "The view sinks into the pond; brushwork up close, shimmering water from afar. Compare with MoMA's huge panels."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Water_Lilies_(Monet_series)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E7%9D%A1%E8%8E%B2_%28%E8%8E%AB%E5%A5%88%29",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg/500px-Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg",
      "by": "Claude Monet",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "莫內《四棵樹》 Claude Monet, The Four Trees (1891)",
      "en": "Claude Monet, The Four Trees (1891)"
     },
     "where": {
      "zh": "2F 印象派展區；候選",
      "en": "2nd floor Impressionism; tentative"
     },
     "note": {
      "zh": "連續樹幹、倒影與系列畫的時間／光線變化。",
      "en": "Repeating trunks, reflections and how a series records changing time and light."
     },
     "wiki": "https://en.wikipedia.org/wiki/Poplars_(Monet_series)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E7%99%BD%E6%A5%8A%E6%A8%B9_%28%E8%8E%AB%E5%A5%88%29",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/1891_Monet_The_four_trees_anagoria.JPG/500px-1891_Monet_The_four_trees_anagoria.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:1891_Monet_The_four_trees_anagoria.JPG",
      "by": "Claude Monet",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "梵谷《有絲柏的麥田》 Vincent van Gogh, Wheat Field with Cypresses (1889)",
      "en": "Vincent van Gogh, Wheat Field with Cypresses (1889)"
     },
     "where": {
      "zh": "確認：Gallery 822",
      "en": "Confirmed: Gallery 822"
     },
     "note": {
      "zh": "天空的旋渦、樹與麥田反向運動；與 MoMA 星夜對照。",
      "en": "Swirling sky against trees and wheat moving the other way; compare with The Starry Night."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Wheat_Field_with_Cypresses",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Wheat-Field-with-Cypresses-%281889%29-Vincent-van-Gogh-Met.jpg/500px-Wheat-Field-with-Cypresses-%281889%29-Vincent-van-Gogh-Met.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Wheat-Field-with-Cypresses-(1889)-Vincent-van-Gogh-Met.jpg",
      "by": "Vincent van Gogh",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "梵谷《鳶尾花》 Irises (1890)；《第一步》 First Steps, after Millet (1890)；《戴草帽自畫像》 Self-Portrait with a Straw Hat (1887)",
      "en": "Irises (1890); First Steps, after Millet (1890); Self-Portrait with a Straw Hat (1887)"
     },
     "where": {
      "zh": "2F Gallery 822／825 為館方梵谷展區；各件當日確認",
      "en": "2nd floor Galleries 822 / 825 (Van Gogh); confirm each work"
     },
     "note": {
      "zh": "靜物補色、以他人作品重新構圖、肖像筆法。",
      "en": "Complementary color in a still life, re-composing another artist's work, portrait brushwork."
     },
     "wiki": "https://en.wikipedia.org/wiki/Irises_(painting)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E9%B3%B6%E5%B0%BE%E8%8A%B1_%28%E6%A2%B5%E8%B0%B7%29",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Irises-Vincent_van_Gogh.jpg/500px-Irises-Vincent_van_Gogh.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Irises-Vincent_van_Gogh.jpg",
      "by": "Vincent van Gogh",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "竇加《十四歲的小舞者》 Edgar Degas, The Little Fourteen-Year-Old Dancer (model 1878–81; casts later)",
      "en": "Edgar Degas, The Little Fourteen-Year-Old Dancer (model 1878–81; casts later)"
     },
     "where": {
      "zh": "2F 歐洲十九世紀雕塑／印象派區；候選",
      "en": "2nd floor 19th-century European sculpture / Impressionism; tentative"
     },
     "note": {
      "zh": "姿勢、服裝材質與鑄造版本，連結畫中舞者的訓練。",
      "en": "Pose, real fabric and later bronze casts; the training seen in his paintings of dancers."
     },
     "wiki": "https://en.wikipedia.org/wiki/Little_Dancer_of_Fourteen_Years",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/The_Little_Fourteen-Year-Old_Dancer_MET_DP-14939-005.jpg/500px-The_Little_Fourteen-Year-Old_Dancer_MET_DP-14939-005.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:The_Little_Fourteen-Year-Old_Dancer_MET_DP-14939-005.jpg",
      "by": "Edgar Degas",
      "lic": "CC0"
     }
    },
    {
     "title": {
      "zh": "塞尚《蘋果與報春花》 Paul Cézanne, Still Life with Apples and a Pot of Primroses (c. 1890)",
      "en": "Paul Cézanne, Still Life with Apples and a Pot of Primroses (c. 1890)"
     },
     "where": {
      "zh": "2F 印象派／後印象派區；候選",
      "en": "2nd floor Impressionist / Post-Impressionist; tentative"
     },
     "note": {
      "zh": "桌面透視的不一致、色彩塑造體積。",
      "en": "Inconsistent table perspective; color used to model volume."
     },
     "wiki": "https://en.wikipedia.org/wiki/Paul_C%C3%A9zanne",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E4%BF%9D%E7%BD%97%C2%B7%E5%A1%9E%E5%B0%9A",
     "img": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/c4/Paul-Cezanne.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      "page": "https://commons.wikimedia.org/wiki/File:Paul-Cezanne.jpg",
      "by": "Unknown; Cézanne was born in 1839 and died in 1906",
      "lic": "Public domain"
     }
    }
   ]
  },
  {
   "n": 13,
   "date": "2027-01-06",
   "label": {
    "zh": "1/06（三）",
    "en": "Wed 6 Jan"
   },
   "cities": [
    "nyc"
   ],
   "title": {
    "zh": "星夜、現代藝術與 MJ",
    "en": "The Starry Night, modern art and MJ"
   },
   "stay": "hinyc",
   "items": [
    {
     "time": "09:00–10:30",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 MoMA",
      "en": "To MoMA"
     },
     "desc": {
      "zh": "M7／M104 南行至 Midtown，再步行至 W53rd St。",
      "en": "M7 / M104 southbound to Midtown, then walk to W 53rd St."
     },
     "from": "hinyc",
     "to": "moma",
     "mode": "bus"
    },
    {
     "time": "10:30–16:30",
     "type": "art",
     "art": "art",
     "title": {
      "zh": "MoMA 現代藝術博物館",
      "en": "MoMA"
     },
     "desc": {
      "zh": "星夜、亞維農少女、舞蹈、睡蓮、現代設計。",
      "en": "The Starry Night, Les Demoiselles d'Avignon, Dance, Water Lilies, modern design."
     },
     "price": {
      "zh": "成人參考 $30，核對官網",
      "en": "Adult ref. $30; check website"
     },
     "places": [
      "moma"
     ],
     "links": [
      {
       "label": {
        "zh": "購票",
        "en": "Tickets"
       },
       "url": "https://visit.moma.org/select"
      },
      {
       "label": {
        "zh": "必看",
        "en": "Highlights"
       },
       "url": "https://www.moma.org/visit/itineraries/unmissables"
      }
     ]
    },
    {
     "time": "13:00–14:00",
     "type": "food",
     "art": "cafe",
     "title": "Café 2 / NAYA",
     "desc": {
      "zh": "館內沙拉、湯或館外雞肉 shawarma 蔬菜米飯碗。",
      "en": "Salad or soup in the museum, or a chicken shawarma bowl with vegetables and rice outside."
     },
     "price": {
      "zh": "約 $15–28",
      "en": "About $15–28"
     },
     "places": [
      "moma",
      "naya"
     ],
     "links": [
      {
       "label": {
        "zh": "館內",
        "en": "In-museum"
       },
       "url": "https://www.moma.org/visit/eating"
      },
      {
       "label": "NAYA",
       "url": "https://www.eatnaya.com/locations/ny/new-york/488-madison-ave/"
      }
     ]
    },
    {
     "time": "16:30–18:30",
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "MoMA → 劇院與餐廳",
      "en": "MoMA → dinner and theater"
     },
     "desc": {
      "zh": "步行至 Midtown 餐廳／Neil Simon Theatre，18:30 前報到。",
      "en": "Walk to Midtown restaurants / Neil Simon Theatre; check in by 18:30."
     },
     "from": "moma",
     "to": "neilsimon",
     "mode": "walk"
    },
    {
     "time": "16:30–18:00",
     "type": "food",
     "art": "restaurant",
     "title": "Elephant Ear Thai",
     "desc": {
      "zh": "海鮮冬蔭功 $23 或烤虎蝦 $18。趕劇時改快餐。",
      "en": "Seafood tom yum $23 or grilled tiger prawns $18. Grab something quick if short on time."
     },
     "price": {
      "zh": "每道 $18–23",
      "en": "$18–23 per dish"
     },
     "tags": [
      "optional"
     ],
     "places": [
      "elephant"
     ],
     "links": [
      {
       "label": {
        "zh": "菜單",
        "en": "Menu"
       },
       "url": "https://thairestaurant42.com/menu"
      }
     ]
    },
    {
     "time": "19:00–21:30",
     "type": "stage",
     "art": "stage",
     "title": "MJ The Musical",
     "desc": {
      "zh": "Michael Jackson 的舞蹈、音樂與製作幕後。",
      "en": "Michael Jackson's dance, music and the making of his work."
     },
     "price": {
      "zh": "Lottery 原查 $49；以平台為準",
      "en": "Lottery previously $49; check platform"
     },
     "places": [
      "neilsimon"
     ],
     "links": [
      {
       "label": {
        "zh": "官方票",
        "en": "Tickets"
       },
       "url": "https://newyork.mjthemusical.com/zh/tickets/"
      },
      {
       "label": "Lottery",
       "url": "https://lottery.broadwaydirect.com/show/mj-ny/"
      }
     ]
    }
   ],
   "guide": [
    {
     "title": {
      "zh": "梵谷《星夜》 Vincent van Gogh, The Starry Night (1889)",
      "en": "Vincent van Gogh, The Starry Night (1889)"
     },
     "where": {
      "zh": "確認：5F Gallery 501",
      "en": "Confirmed: 5th floor Gallery 501"
     },
     "note": {
      "zh": "絲柏、村落和天空筆觸的不同節奏；與 Met 麥田比較。",
      "en": "Different rhythms for cypress, village and sky; compare with the Met's wheat field."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/The_Starry_Night",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E6%98%9F%E5%A4%9C",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/VanGogh-starry_night_ballance1.jpg/500px-VanGogh-starry_night_ballance1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:VanGogh-starry_night_ballance1.jpg",
      "by": "Vincent van Gogh",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "畢卡索《亞維農少女》 Pablo Picasso, Les Demoiselles d’Avignon (1907)",
      "en": "Pablo Picasso, Les Demoiselles d’Avignon (1907)"
     },
     "where": {
      "zh": "確認：5F Gallery 502",
      "en": "Confirmed: 5th floor Gallery 502"
     },
     "note": {
      "zh": "破碎平面、多視角及非西方造形來源的歷史背景；立體派前奏。",
      "en": "Shattered planes, multiple viewpoints and non-Western sources; the prelude to Cubism."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Les_Demoiselles_d%27Avignon",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E4%BA%9E%E7%B6%AD%E8%BE%B2%E7%9A%84%E5%B0%91%E5%A5%B3",
     "img": {
      "src": "images/art-day-13-2.jpg",
      "page": "https://en.wikipedia.org/wiki/File:Les_Demoiselles_d%27Avignon.jpg",
      "by": "Pablo Picasso",
      "lic": "PD-US"
     }
    },
    {
     "title": {
      "zh": "馬蒂斯《舞蹈（一）》 Henri Matisse, Dance (I) (1909)",
      "en": "Henri Matisse, Dance (I) (1909)"
     },
     "where": {
      "zh": "5F 早期現代藝術；候選",
      "en": "5th floor early modern art; tentative"
     },
     "note": {
      "zh": "極簡紅藍綠與環形人物，對照 Barnes 壁畫。",
      "en": "Minimal red, blue and green with a ring of figures; compare with the Barnes mural."
     },
     "wiki": "https://en.wikipedia.org/wiki/Dance_(Matisse)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E8%88%9E%E8%B9%88_%28%E7%95%AB%29",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Henri_Matisse_-_Dance_II_%28Hermitage_Museum%29.jpg/500px-Henri_Matisse_-_Dance_II_%28Hermitage_Museum%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Henri_Matisse_-_Dance_II_(Hermitage_Museum).jpg",
      "by": "Henri Matisse",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "莫內《睡蓮》 Claude Monet, Water Lilies (1914–26)；Agapanthus",
      "en": "Claude Monet, Water Lilies (1914–26); Agapanthus"
     },
     "where": {
      "zh": "確認：5F Gallery 515",
      "en": "Confirmed: 5th floor Gallery 515"
     },
     "note": {
      "zh": "大幅包圍視野、消除地平線及單一焦點；坐遠看再走近看厚塗。",
      "en": "Wrap-around scale with no horizon or single focus; sit back, then walk up to the impasto."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Water_Lilies_(Monet_series)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E7%9D%A1%E8%8E%B2_%28%E8%8E%AB%E5%A5%88%29",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg/500px-Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg",
      "by": "Claude Monet",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "達利《記憶的堅持》 Salvador Dalí, The Persistence of Memory (1931)",
      "en": "Salvador Dalí, The Persistence of Memory (1931)"
     },
     "where": {
      "zh": "5F 超現實主義區；候選",
      "en": "5th floor Surrealism; tentative"
     },
     "note": {
      "zh": "實際畫幅很小，柔軟時鐘與精密描繪形成夢境效果。",
      "en": "Surprisingly small; soft clocks rendered with precision create a dream."
     },
     "wiki": "https://en.wikipedia.org/wiki/The_Persistence_of_Memory",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E8%A8%98%E6%86%B6%E7%9A%84%E5%A0%85%E6%8C%81",
     "img": {
      "src": "images/moma.jpg",
      "page": "https://commons.wikimedia.org/wiki/File:MoMa_NY_USA_1.jpg",
      "by": "hibino",
      "lic": "CC BY 2.0"
     },
     "imgNote": {
      "zh": "場館照片",
      "en": "Venue photo"
     }
    },
    {
     "title": {
      "zh": "傑克森・波洛克《一：第31號，1950》 Jackson Pollock, One: Number 31, 1950",
      "en": "31, 1950 Jackson Pollock, One: Number 31, 1950"
     },
     "where": {
      "zh": "4F 戰後藝術區；候選",
      "en": "4th floor postwar art; tentative"
     },
     "note": {
      "zh": "線條疊加、身體動作與無中心構圖；從遠近看空間密度。",
      "en": "Layered lines, bodily gesture and no center; read the density near and far."
     },
     "wiki": "https://en.wikipedia.org/wiki/One:_Number_31,_1950",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Regarding_One.jpg/500px-Regarding_One.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Regarding_One.jpg",
      "by": "Ned Hartley",
      "lic": "CC BY-SA 4.0"
     }
    },
    {
     "title": {
      "zh": "馬克・羅斯科 Mark Rothko, No. 10 (1950)；安迪・沃荷 Andy Warhol, Campbell’s Soup Cans (1962)",
      "en": "Mark Rothko, No. 10 (1950); Andy Warhol, Campbell’s Soup Cans (1962)"
     },
     "where": {
      "zh": "4F 戰後繪畫／Pop Art；候選",
      "en": "4th floor postwar painting / Pop Art; tentative"
     },
     "note": {
      "zh": "色域畫的邊界、視覺深度，對照量產商品的重複。",
      "en": "Edges and depth in color-field painting versus mass-produced repetition."
     },
     "wiki": "https://en.wikipedia.org/wiki/No._10_(Rothko)",
     "img": {
      "src": "images/moma.jpg",
      "page": "https://commons.wikimedia.org/wiki/File:MoMa_NY_USA_1.jpg",
      "by": "hibino",
      "lic": "CC BY 2.0"
     },
     "imgNote": {
      "zh": "場館照片",
      "en": "Venue photo"
     }
    },
    {
     "title": {
      "zh": "建築與設計 Architecture and Design；現代資訊設計／數位媒體",
      "en": "Architecture and Design"
     },
     "where": {
      "zh": "2–3F 或輪替展廳（以當日館圖）",
      "en": "2nd–3rd floors or rotating galleries (check map)"
     },
     "note": {
      "zh": "找交通圖、平面設計、字體、模型；連結 Cartography 與資訊視覺化。",
      "en": "Look for transit maps, graphic design, type and models; links to cartography and information design."
     },
     "wiki": "https://en.wikipedia.org/wiki/Museum_of_Modern_Art",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E7%8F%BE%E4%BB%A3%E8%97%9D%E8%A1%93%E5%8D%9A%E7%89%A9%E9%A4%A8",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/MoMa_NY_USA_1.jpg/500px-MoMa_NY_USA_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:MoMa_NY_USA_1.jpg",
      "by": "hibino",
      "lic": "CC BY 2.0"
     }
    }
   ]
  },
  {
   "n": 14,
   "date": "2027-01-07",
   "label": {
    "zh": "1/07（四）",
    "en": "Thu 7 Jan"
   },
   "cities": [
    "nyc"
   ],
   "title": {
    "zh": "古典藝術、龍蝦與魔法",
    "en": "Ancient art, lobster and magic"
   },
   "stay": "hinyc",
   "items": [
    {
     "time": "08:00–10:00",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 The Met／Rush 備案",
      "en": "To the Met / rush backup"
     },
     "desc": {
      "zh": "M7 → M86-SBS；若 Harry Potter 未中，先到 Lyric Theatre 10:00 查 Rush 再赴 Met。",
      "en": "M7 → M86-SBS. If you lost the Harry Potter lottery, check rush at the Lyric Theatre at 10:00 first."
     },
     "from": "hinyc",
     "to": "met",
     "mode": "bus"
    },
    {
     "time": "10:00–15:15",
     "type": "art",
     "art": "art",
     "title": {
      "zh": "The Met：埃及、亞洲與美國藝術",
      "en": "The Met: Egyptian, Asian and American art"
     },
     "desc": {
      "zh": "Temple of Dendur、中式庭園、古希臘羅馬藝術。Rush 購票可能延後入場。",
      "en": "Temple of Dendur, the Chinese garden court, Greek and Roman art. Buying rush tickets may delay entry."
     },
     "price": {
      "zh": "成人參考 $30，另一天另票",
      "en": "Adult ref. $30; separate ticket for this day"
     },
     "places": [
      "met"
     ],
     "links": [
      {
       "label": {
        "zh": "官方票",
        "en": "Tickets"
       },
       "url": "https://www.metmuseum.org/plan-your-visit"
      }
     ]
    },
    {
     "time": "12:15–13:00",
     "type": "food",
     "art": "cafe",
     "title": "American Wing Café / The Eatery",
     "desc": {
      "zh": "清爽蔬菜與雞肉、豆類；館外 Sweetgreen 鮭魚碗 $17.75。",
      "en": "Light vegetables, chicken and beans; outside, Sweetgreen salmon bowl $17.75."
     },
     "price": {
      "zh": "約 $15–22",
      "en": "About $15–22"
     },
     "places": [
      "met"
     ],
     "links": [
      {
       "label": {
        "zh": "館內",
        "en": "In-museum"
       },
       "url": "https://www.metmuseum.org/plan-your-visit/dining"
      },
      {
       "label": {
        "zh": "館外",
        "en": "Nearby"
       },
       "url": "https://www.sweetgreen.com/locations/85th-3rd/"
      }
     ]
    },
    {
     "time": "15:15–16:15",
     "type": "transit",
     "art": "bus",
     "title": "The Met → Burger & Lobster",
     "desc": {
      "zh": "Fifth Ave 南行公車；路況延誤提早離館或叫車。",
      "en": "Fifth Ave bus southbound; leave early or take a ride if traffic is bad."
     },
     "from": "met",
     "to": "burgerlobster",
     "mode": "bus"
    },
    {
     "time": "16:15–18:15",
     "type": "food",
     "art": "lobster",
     "title": "Burger & Lobster Bryant Park",
     "desc": {
      "zh": "預留完整兩小時，無劇票也保留。朋友加入後確認人數再訂位。",
      "en": "Keep a full two hours, show or no show. Book once friends confirm numbers."
     },
     "price": {
      "zh": "整隻 $50／堡 $40，未含稅小費",
      "en": "Whole lobster $50 / roll $40, before tax and tip"
     },
     "places": [
      "burgerlobster"
     ],
     "links": [
      {
       "label": {
        "zh": "官網、菜單及訂位",
        "en": "Site, menu & booking"
       },
       "url": "https://www.burgerandlobster.com/"
      }
     ]
    },
    {
     "time": "18:15–19:00",
     "type": "transit",
     "art": "walk",
     "title": "Burger & Lobster → Lyric Theatre",
     "desc": {
      "zh": "步行約 243 m／3 分鐘，18:30 前入場。",
      "en": "243 m / 3 min walk; be inside by 18:30."
     },
     "from": "burgerlobster",
     "to": "lyric",
     "mode": "walk"
    },
    {
     "time": "19:00–21:55",
     "type": "stage",
     "art": "stage",
     "title": "Harry Potter and the Cursed Child",
     "desc": {
      "zh": "舞台魔術與沉浸式劇場。",
      "en": "Stage magic and immersive theater."
     },
     "price": {
      "zh": "Lottery $40 / Rush 原查 $49",
      "en": "Lottery $40 / Rush previously $49"
     },
     "places": [
      "lyric"
     ],
     "links": [
      {
       "label": {
        "zh": "官方票",
        "en": "Tickets"
       },
       "url": "https://broadway.harrypottertheplay.com/"
      },
      {
       "label": "Friday Forty",
       "url": "https://us.atgtickets.com/offers/friday-forty/"
      }
     ]
    }
   ],
   "guide": [
    {
     "title": {
      "zh": "丹鐸神廟 The Temple of Dendur (completed ca. 10 BCE)",
      "en": "The Temple of Dendur (completed ca. 10 BCE)"
     },
     "where": {
      "zh": "確認：1F Gallery 131",
      "en": "Confirmed: 1st floor Gallery 131"
     },
     "note": {
      "zh": "尼羅河神廟在現代玻璃建築內重新組裝；比較日光、反射水面與石雕。",
      "en": "A Nile temple rebuilt inside a glass wing; daylight, reflecting pool and carved stone."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Temple_of_Dendur",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/The_Temple_of_Dendur_MET_DT563.jpg/500px-The_Temple_of_Dendur_MET_DT563.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:The_Temple_of_Dendur_MET_DT563.jpg",
      "by": "unknown",
      "lic": "CC0"
     }
    },
    {
     "title": {
      "zh": "哈特謝普蘇特女王雕像 Statues of Hatshepsut (ca. 1479–1458 BCE)",
      "en": "Statues of Hatshepsut (ca. 1479–1458 BCE)"
     },
     "where": {
      "zh": "確認：Egyptian Art Gallery 115（館方介紹）",
      "en": "Confirmed: Egyptian Art Gallery 115"
     },
     "note": {
      "zh": "王權形象、跪姿與性別表現；細看雕刻材質。",
      "en": "Royal image, kneeling pose and gender; look closely at the stone."
     },
     "wiki": "https://en.wikipedia.org/wiki/Hatshepsut",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%93%88%E7%89%B9%E8%B0%A2%E6%99%AE%E8%8B%8F%E7%89%B9",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Seated_Statue_of_Hatshepsut_MET_Hatshepsut2012_%28cropped%29.jpg/500px-Seated_Statue_of_Hatshepsut_MET_Hatshepsut2012_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Seated_Statue_of_Hatshepsut_MET_Hatshepsut2012_(cropped).jpg",
      "by": "unknown",
      "lic": "CC0"
     }
    },
    {
     "title": {
      "zh": "埃及墓葬模型 Models from the Tomb of Meketre",
      "en": "Models from the Tomb of Meketre"
     },
     "where": {
      "zh": "Egyptian Art，1F；候選",
      "en": "Egyptian Art, 1st floor; tentative"
     },
     "note": {
      "zh": "微縮建築、河運、農業與日常工作場景；以空間模型角度看。",
      "en": "Miniature buildings, boats, farming and daily work: spatial and social models."
     },
     "wiki": "https://en.wikipedia.org/wiki/Meketre",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Model_Paddling_Boat_MET_20.3.5_EGDP011928.jpg/500px-Model_Paddling_Boat_MET_20.3.5_EGDP011928.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Model_Paddling_Boat_MET_20.3.5_EGDP011928.jpg",
      "by": "unknown",
      "lic": "CC0"
     }
    },
    {
     "title": {
      "zh": "伊曼紐爾・洛伊茲《華盛頓橫渡德拉瓦河》 Emanuel Leutze, Washington Crossing the Delaware (1851)",
      "en": "Emanuel Leutze, Washington Crossing the Delaware (1851)"
     },
     "where": {
      "zh": "確認：American Wing Gallery 760",
      "en": "Confirmed: American Wing Gallery 760"
     },
     "note": {
      "zh": "巨大歷史畫、船隊、旗幟和光線；不是事件的精確地理紀錄。",
      "en": "Huge history painting, boats, flag and light — a constructed narrative, not accurate geography."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Washington_Crossing_the_Delaware_(1851_paintings)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%8D%8E%E7%9B%9B%E9%A1%BF%E6%A8%AA%E6%B8%A1%E7%89%B9%E6%8B%89%E5%8D%8E%E6%B2%B3",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg/500px-Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Washington_Crossing_the_Delaware_by_Emanuel_Leutze,_MMA-NYC,_1851.jpg",
      "by": "Emanuel Leutze",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "蒂芙尼彩繪玻璃 Tiffany stained glass / Autumn Landscape (1923–24)",
      "en": "Tiffany stained glass / Autumn Landscape (1923–24)"
     },
     "where": {
      "zh": "American Wing，裝飾藝術區；候選",
      "en": "American Wing, decorative arts; tentative"
     },
     "note": {
      "zh": "彩色玻璃如何以光線描繪樹木、山景和深度；連結 Boston Mapparium。",
      "en": "How colored glass paints trees, hills and depth with light; links to the Mapparium."
     },
     "wiki": "https://en.wikipedia.org/wiki/Tiffany_glass",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Magnolias_and_Irises_MET_DT280214.jpg/500px-Magnolias_and_Irises_MET_DT280214.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Magnolias_and_Irises_MET_DT280214.jpg",
      "by": "Louis Comfort Tiffany / Tiffany Studios",
      "lic": "CC0"
     }
    },
    {
     "title": {
      "zh": "明式中國庭園 Astor Chinese Garden Court",
      "en": "Astor Chinese Garden Court"
     },
     "where": {
      "zh": "2F Asian Art，中國庭園；確認開放再去",
      "en": "2nd floor Asian Art, Chinese garden; check it's open"
     },
     "note": {
      "zh": "假山、窗格、鋪面、庭園與書齋的借景。",
      "en": "Rockery, lattice windows, paving, and views borrowed between garden and study."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Astor_Court_(Metropolitan_Museum_of_Art)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E6%98%8E%E8%BD%A9",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Astor_Court%2C_the_Met%2C_Manhattan_Oct_2017.jpg/500px-Astor_Court%2C_the_Met%2C_Manhattan_Oct_2017.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Astor_Court,_the_Met,_Manhattan_Oct_2017.jpg",
      "by": "Thomson200",
      "lic": "CC0"
     }
    },
    {
     "title": {
      "zh": "中國山水畫 Chinese landscape painting、青瓷／瓷器 Chinese ceramics、日本屏風 Japanese screens",
      "en": "Chinese landscape painting, Chinese ceramics, Japanese screens"
     },
     "where": {
      "zh": "2F Asian Art；紙本輪替、展品不預定",
      "en": "2nd floor Asian Art; works on paper rotate"
     },
     "note": {
      "zh": "山水空間不同於西方線性透視；屏風構圖與材質反光。",
      "en": "Landscape space unlike Western linear perspective; screen composition and reflective materials."
     },
     "wiki": "https://en.wikipedia.org/wiki/Chinese_painting",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E7%94%BB",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Huang-Quan-Xie-sheng-zhen-qin-tu.jpg/500px-Huang-Quan-Xie-sheng-zhen-qin-tu.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Huang-Quan-Xie-sheng-zhen-qin-tu.jpg",
      "by": "Huang Quan (903-965)",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "選配：希臘羅馬大理石雕塑 Greek and Roman sculpture；盔甲 Arms and Armor",
      "en": "Optional: Greek and Roman sculpture; Arms and Armor"
     },
     "where": {
      "zh": "1F 相應部門；依當日時段",
      "en": "1st floor departments; time permitting"
     },
     "note": {
      "zh": "雕像姿勢、古典比例或盔甲工藝；15:15 必須離館，不為補看犧牲龍蝦晚餐。",
      "en": "Poses and classical proportion, or armor craft. Leave by 15:15 — don't trade the lobster dinner for this."
     },
     "wiki": "https://en.wikipedia.org/wiki/Ancient_Greek_sculpture",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%8F%A4%E5%B8%8C%E8%87%98%E9%9B%95%E5%A1%91",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Cavalcade_south_frieze_Parthenon_BM.jpg/500px-Cavalcade_south_frieze_Parthenon_BM.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Cavalcade_south_frieze_Parthenon_BM.jpg",
      "by": "Unknown artistUnknown artist",
      "lic": "Public domain"
     }
    }
   ]
  },
  {
   "n": 15,
   "date": "2027-01-08",
   "label": {
    "zh": "1/08（五）",
    "en": "Fri 8 Jan"
   },
   "cities": [
    "nyc"
   ],
   "title": {
    "zh": "圖書館與諜報喜劇",
    "en": "Libraries and a spy comedy"
   },
   "stay": "hinyc",
   "items": [
    {
     "time": "08:00–10:00",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 NYPL／Midtown",
      "en": "To NYPL / Midtown"
     },
     "desc": {
      "zh": "M7／M104；未中 Operation Mincemeat 可先查 Golden Theatre Rush。",
      "en": "M7 / M104; if you lost the Operation Mincemeat lottery, check rush at the Golden Theatre first."
     },
     "from": "hinyc",
     "to": "nypl",
     "mode": "bus"
    },
    {
     "time": "10:00–15:15",
     "type": "maps",
     "art": "maps",
     "title": {
      "zh": "New York Public Library 紐約公共圖書館",
      "en": "New York Public Library"
     },
     "desc": {
      "zh": "Astor Hall、McGraw Rotunda、Treasures、Rose Main Reading Room（依規則）。",
      "en": "Astor Hall, McGraw Rotunda, Treasures, Rose Main Reading Room (per rules)."
     },
     "price": {
      "zh": "免費；部分導覽須預約",
      "en": "Free; some tours need booking"
     },
     "places": [
      "nypl"
     ],
     "links": [
      {
       "label": {
        "zh": "訪客中心",
        "en": "Visitor center"
       },
       "url": "https://visitorcenter.nypl.org/"
      }
     ]
    },
    {
     "time": "12:30–13:30",
     "type": "food",
     "art": "restaurant",
     "title": "Emperor Dumpling / Sweetgreen",
     "desc": {
      "zh": "牛肉麵、蔬菜穀物碗。",
      "en": "Beef noodle soup, vegetable grain bowl."
     },
     "price": {
      "zh": "約 $15–19",
      "en": "About $15–19"
     },
     "places": [
      "emperor"
     ],
     "links": [
      {
       "label": {
        "zh": "菜單",
        "en": "Menu"
       },
       "url": "https://www.nydumpling.com/menu?category=soup-noodles"
      }
     ]
    },
    {
     "time": "15:15–16:45",
     "type": "food",
     "art": "restaurant",
     "title": {
      "zh": "Ollie’s Sichuan",
      "en": "Ollie's Sichuan"
     },
     "desc": {
      "zh": "牛肉麵 $14.95 或豆腐青菜配飯。",
      "en": "Beef noodle soup $14.95, or tofu with greens and rice."
     },
     "price": {
      "zh": "約 $15–22",
      "en": "About $15–22"
     },
     "places": [
      "ollies"
     ],
     "links": [
      {
       "label": {
        "zh": "菜單",
        "en": "Menu"
       },
       "url": "https://olliesrestaurantgroup.squarespace.com/ollies42menu"
      }
     ]
    },
    {
     "time": "17:00–18:15",
     "type": "maps",
     "art": "maps",
     "title": {
      "zh": "Morgan Library & Museum",
      "en": "The Morgan Library & Museum"
     },
     "desc": {
      "zh": "McKim 藏書室、Rotunda、古籍。1/1 查免費票；無劇票可待至 20:00。",
      "en": "McKim library, Rotunda and rare books. Free tickets released 1/1; stay until 20:00 if no show."
     },
     "price": {
      "zh": "免費週五場，須預約",
      "en": "Free Friday evening, booking required"
     },
     "places": [
      "morgan"
     ],
     "links": [
      {
       "label": {
        "zh": "免費票",
        "en": "Free tickets"
       },
       "url": "https://mpv.tickets.com/schedule/?agency=MGLV_ADM_MPV&orgid=51849#/?event=free&view=list&day=5&includePackages=true"
      },
      {
       "label": {
        "zh": "館方",
        "en": "Museum"
       },
       "url": "https://www.themorgan.org/visit"
      }
     ]
    },
    {
     "time": "18:15–19:00",
     "type": "transit",
     "art": "bus",
     "title": "Morgan → Golden Theatre",
     "desc": {
      "zh": "步行／公車，必要時叫車，19:00 前報到。",
      "en": "Walk or bus, ride if needed; check in by 19:00."
     },
     "from": "morgan",
     "to": "golden",
     "mode": "bus"
    },
    {
     "time": "19:30–22:00",
     "type": "stage",
     "art": "stage",
     "title": "Operation Mincemeat",
     "desc": {
      "zh": "二戰情報行動的快節奏音樂喜劇。",
      "en": "A fast-paced musical comedy about a WWII intelligence operation."
     },
     "price": "Lottery $39 / Rush $49",
     "places": [
      "golden"
     ],
     "links": [
      {
       "label": {
        "zh": "官方票",
        "en": "Tickets"
       },
       "url": "https://operationbroadway.com/tickets/"
      },
      {
       "label": "Lottery",
       "url": "https://rush.telecharge.com/"
      }
     ]
    }
   ],
   "guide": [
    {
     "title": {
      "zh": "阿斯特大廳 Astor Hall、McGraw Rotunda / Edward Laning murals",
      "en": "Astor Hall, McGraw Rotunda / Edward Laning murals"
     },
     "where": {
      "zh": "NYPL 入口及三樓 Rotunda",
      "en": "NYPL entrance and 3rd floor Rotunda"
     },
     "note": {
      "zh": "石材、階梯與大型壁畫；從資訊史的角度看人類記錄與印刷。",
      "en": "Stone, stairs and large murals; the history of recording and printing."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/New_York_Public_Library_Main_Branch",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E7%B4%90%E7%B4%84%E5%85%AC%E5%85%B1%E5%9C%96%E6%9B%B8%E9%A4%A8%E7%B8%BD%E9%83%A8",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/New_York_Public_Library_-_Main_Branch_%2851396225599%29.jpg/500px-New_York_Public_Library_-_Main_Branch_%2851396225599%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:New_York_Public_Library_-_Main_Branch_(51396225599).jpg",
      "by": "ajay_suresh",
      "lic": "CC BY 2.0"
     }
    },
    {
     "title": {
      "zh": "玫瑰主閱覽室 Rose Main Reading Room",
      "en": "Rose Main Reading Room"
     },
     "where": {
      "zh": "NYPL 3F；依閱覽室開放及導覽規則",
      "en": "NYPL 3rd floor; follow reading-room rules and tours"
     },
     "note": {
      "zh": "長軸空間、吊燈、天頂及工作座位；尊重真正的讀者。",
      "en": "Long axis, chandeliers, ceiling and work tables; respect the real readers."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/New_York_Public_Library_Main_Branch",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E7%B4%90%E7%B4%84%E5%85%AC%E5%85%B1%E5%9C%96%E6%9B%B8%E9%A4%A8%E7%B8%BD%E9%83%A8",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/New_York_Public_Library_-_Main_Branch_%2851396225599%29.jpg/500px-New_York_Public_Library_-_Main_Branch_%2851396225599%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:New_York_Public_Library_-_Main_Branch_(51396225599).jpg",
      "by": "ajay_suresh",
      "lic": "CC BY 2.0"
     }
    },
    {
     "title": {
      "zh": "Polonsky Exhibition of The New York Public Library’s Treasures：古地圖、古籍、Winnie-the-Pooh 原玩偶",
      "en": "Polonsky Exhibition of the NYPL Treasures: old maps, rare books, the original Winnie-the-Pooh"
     },
     "where": {
      "zh": "NYPL 1F Treasures Gallery；個別文物輪替",
      "en": "NYPL 1st floor Treasures Gallery; items rotate"
     },
     "note": {
      "zh": "原件材質與手寫／印刷技術；有地圖再看，不保證特定地圖。",
      "en": "Original materials, handwriting and printing; maps if on view, none guaranteed."
     },
     "wiki": "https://en.wikipedia.org/wiki/New_York_Public_Library_Main_Branch",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E7%B4%90%E7%B4%84%E5%85%AC%E5%85%B1%E5%9C%96%E6%9B%B8%E9%A4%A8%E7%B8%BD%E9%83%A8",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/New_York_Public_Library_-_Main_Branch_%2851396225599%29.jpg/500px-New_York_Public_Library_-_Main_Branch_%2851396225599%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:New_York_Public_Library_-_Main_Branch_(51396225599).jpg",
      "by": "ajay_suresh",
      "lic": "CC BY 2.0"
     }
    },
    {
     "title": {
      "zh": "摩根東室 East Room / J. Pierpont Morgan’s Library",
      "en": "East Room / J. Pierpont Morgan’s Library"
     },
     "where": {
      "zh": "Morgan McKim Building，East Room",
      "en": "Morgan McKim Building, East Room"
     },
     "note": {
      "zh": "三層書牆、梯子與天花板；古籍作為收藏空間的視覺中心。",
      "en": "Three tiers of bookshelves, ladders and ceiling: rare books as the visual center."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Morgan_Library_%26_Museum",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E6%91%A9%E6%A0%B9%E5%9C%96%E6%9B%B8%E9%A4%A8%E8%88%87%E5%8D%9A%E7%89%A9%E9%A4%A8",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Morgan_Library_%26_Museum%2C_New_York_2017_02.jpg/500px-Morgan_Library_%26_Museum%2C_New_York_2017_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Morgan_Library_%26_Museum,_New_York_2017_02.jpg",
      "by": "Photograph by Mike Peel (www.mikepeel.net).",
      "lic": "CC BY-SA 4.0"
     }
    },
    {
     "title": {
      "zh": "摩根書房 West Room / Morgan’s Study；Rotunda",
      "en": "West Room / Morgan’s Study; Rotunda"
     },
     "where": "McKim Building",
     "note": {
      "zh": "紅色牆面、歷史家具、文藝復興風格建築細部。",
      "en": "Red walls, period furniture and Renaissance-revival details."
     },
     "wiki": "https://en.wikipedia.org/wiki/Morgan_Library_%26_Museum",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E6%91%A9%E6%A0%B9%E5%9C%96%E6%9B%B8%E9%A4%A8%E8%88%87%E5%8D%9A%E7%89%A9%E9%A4%A8",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Morgan_Library_%26_Museum%2C_New_York_2017_02.jpg/500px-Morgan_Library_%26_Museum%2C_New_York_2017_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Morgan_Library_%26_Museum,_New_York_2017_02.jpg",
      "by": "Photograph by Mike Peel (www.mikepeel.net).",
      "lic": "CC BY-SA 4.0"
     }
    },
    {
     "title": {
      "zh": "古騰堡聖經 Gutenberg Bible (ca. 1455)",
      "en": "Gutenberg Bible (ca. 1455)"
     },
     "where": {
      "zh": "Morgan 古籍展示／候選，先問哪一本在展",
      "en": "Morgan rare-book display; tentative — ask which copy is out"
     },
     "note": {
      "zh": "活字排印、欄式、手工裝飾首字與紙張；不是所有版本同時展出。",
      "en": "Movable type, columns, hand-painted initials and paper; not every copy is on view."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Gutenberg_Bible",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%8F%A4%E8%85%BE%E5%A0%A1%E5%9C%A3%E7%BB%8F",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Gutenberg_Bible%2C_Lenox_Copy%2C_New_York_Public_Library%2C_2009._Pic_01.jpg/500px-Gutenberg_Bible%2C_Lenox_Copy%2C_New_York_Public_Library%2C_2009._Pic_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Gutenberg_Bible,_Lenox_Copy,_New_York_Public_Library,_2009._Pic_01.jpg",
      "by": "NYC Wanderer (Kevin Eng)",
      "lic": "CC BY-SA 2.0"
     }
    }
   ]
  },
  {
   "n": 16,
   "date": "2027-01-09",
   "label": {
    "zh": "1/09（六）",
    "en": "Sat 9 Jan"
   },
   "cities": [
    "nyc",
    "bos"
   ],
   "title": {
    "zh": "搭車前往波士頓",
    "en": "By train to Boston"
   },
   "stay": "hiboston",
   "items": [
    {
     "time": "12:00–13:25",
     "type": "transit",
     "art": "bus",
     "title": "Upper West Side → Moynihan",
     "desc": {
      "zh": "M11 南行候選；13:15–13:25 到站，行李或風雪叫車。",
      "en": "M11 southbound (tentative); arrive 13:15–13:25. Ride with luggage or in snow."
     },
     "from": "hinyc",
     "to": "moynihan",
     "mode": "bus"
    },
    {
     "time": "14:04–18:32",
     "type": "transit",
     "art": "train",
     "title": {
      "zh": "Amtrak｜New York → Boston",
      "en": "Amtrak | New York → Boston"
     },
     "desc": {
      "zh": "Northeast Regional Coach Flex，抵 South Station。",
      "en": "Northeast Regional Coach Flex, arriving South Station."
     },
     "tags": [
      "booked"
     ],
     "from": "moynihan",
     "to": "southstation",
     "mode": "train",
     "links": [
      {
       "label": {
        "zh": "官方交通／路線",
        "en": "Official info"
       },
       "url": "https://www.amtrak.com/"
      }
     ]
    },
    {
     "time": "18:32–19:30",
     "type": "transit",
     "art": "walk",
     "title": "South Station → Chinatown",
     "desc": {
      "zh": "步行約 10 分鐘，天黑或行李不便叫車。",
      "en": "About a 10 min walk; ride if dark or with heavy luggage."
     },
     "from": "southstation",
     "to": "hiboston",
     "mode": "walk"
    },
    {
     "time": {
      "zh": "19:30 前後入住",
      "en": "Check-in ~19:30"
     },
     "type": "stay",
     "art": "stay",
     "title": {
      "zh": "住宿 · 波士頓 Chinatown",
      "en": "Stay · Chinatown, Boston"
     },
     "desc": {
      "zh": "上午紐約退房，19:30 前後入住 · 4 夜（1/9–1/13）。",
      "en": "Morning check-out in NYC; check in around 19:30 · 4 nights (1/9–1/13)."
     },
     "tags": [
      "booked"
     ],
     "places": [
      "hiboston"
     ]
    },
    {
     "time": "19:30–20:30",
     "type": "food",
     "art": "restaurant",
     "title": "Pho Pasteur",
     "desc": {
      "zh": "牛腩或雞肉河粉、豆芽香草；依抵達時間。",
      "en": "Brisket or chicken pho with bean sprouts and herbs; depends on arrival time."
     },
     "price": {
      "zh": "約 $15–20",
      "en": "About $15–20"
     },
     "places": [
      "phopasteur"
     ],
     "links": [
      {
       "label": {
        "zh": "菜單",
        "en": "Menu"
       },
       "url": "https://phopasteurboston.net/menu-boston.html"
      }
     ]
    }
   ]
  },
  {
   "n": 17,
   "date": "2027-01-10",
   "label": {
    "zh": "1/10（日）",
    "en": "Sun 10 Jan"
   },
   "cities": [
    "bos"
   ],
   "title": {
    "zh": "波士頓美術館與 Mexodus",
    "en": "Museum of Fine Arts and Mexodus"
   },
   "stay": "hiboston",
   "items": [
    {
     "time": "09:00–10:00",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 Museum of Fine Arts",
      "en": "To the Museum of Fine Arts"
     },
     "desc": {
      "zh": "MBTA 39 往 Forest Hills，Huntington Ave @ Ruggles／Louis Prang 下。",
      "en": "MBTA 39 toward Forest Hills; get off at Huntington Ave @ Ruggles / Louis Prang."
     },
     "from": "hiboston",
     "to": "mfa",
     "mode": "bus"
    },
    {
     "time": {
      "zh": "10:00–16:30（有劇票至12:15）",
      "en": "10:00–16:30 (12:15 with show)"
     },
     "type": "art",
     "art": "art",
     "title": "Museum of Fine Arts, Boston",
     "desc": {
      "zh": "Monet、Renoir、Sargent、美國藝術；有 Mexodus 票則提早離開。",
      "en": "Monet, Renoir, Sargent and American art; leave early if seeing Mexodus."
     },
     "price": {
      "zh": "成人票價見官網",
      "en": "Adult ticket: see website"
     },
     "places": [
      "mfa"
     ],
     "links": [
      {
       "label": {
        "zh": "官方票",
        "en": "Tickets"
       },
       "url": "https://www.mfa.org/tickets"
      },
      {
       "label": {
        "zh": "館內地圖",
        "en": "Museum map"
       },
       "url": "https://www.mfa.org/visit/map"
      }
     ]
    },
    {
     "time": {
      "zh": "12:15–13:30（若看 Mexodus）",
      "en": "12:15–13:30 (if Mexodus)"
     },
     "type": "transit",
     "art": "bus",
     "title": "MFA → Loeb Drama Center",
     "desc": {
      "zh": "跨河往 Cambridge；先簡餐，必要時叫車，13:30 前入場。",
      "en": "Across the river to Cambridge; quick bite first, ride if needed, be inside by 13:30."
     },
     "from": "mfa",
     "to": "loeb",
     "mode": "bus"
    },
    {
     "time": {
      "zh": "12:15–13:45（視劇票）",
      "en": "12:15–13:45 (depends on show)"
     },
     "type": "food",
     "art": "cafe",
     "title": "MFA Garden Cafeteria / New American Café",
     "desc": {
      "zh": "館內快餐；雞肉橘子沙拉 $23、雞肉或豆腐 ramen $25（樣本價）。有劇票改簡餐。",
      "en": "Quick meal in the museum; chicken-orange salad $23, chicken or tofu ramen $25 (sample prices). Keep it light with a show."
     },
     "price": {
      "zh": "約 $13–25",
      "en": "About $13–25"
     },
     "places": [
      "mfa"
     ],
     "links": [
      {
       "label": {
        "zh": "館內菜單",
        "en": "Museum menu"
       },
       "url": "https://www.mfa.org/visit/dining"
      }
     ]
    },
    {
     "time": "14:00–15:30",
     "type": "stage",
     "art": "stage",
     "title": "Mexodus",
     "desc": {
      "zh": "Loeb Drama Center，跨河交通需提早；無票則 MFA 全天。不使用 Take Five。",
      "en": "Loeb Drama Center; leave early for the river crossing. Without tickets, spend the full day at the MFA. Not using Take Five."
     },
     "price": {
      "zh": "Lottery 待公布；合資格 Rush $20",
      "en": "Lottery TBA; eligible rush $20"
     },
     "tags": [
      "optional"
     ],
     "places": [
      "loeb"
     ],
     "links": [
      {
       "label": {
        "zh": "官方票",
        "en": "Tickets"
       },
       "url": "https://americanrepertorytheater.org/shows-events/mexodus/"
      },
      {
       "label": "Lottery",
       "url": "https://www.todaytix.com/boston/shows/48808-mexodus"
      }
     ]
    },
    {
     "time": "16:30–17:30",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "返回市中心",
      "en": "Back downtown"
     },
     "desc": {
      "zh": "39 公車；若看 Mexodus 改 Cambridge 地面公車／叫車。",
      "en": "Bus 39; after Mexodus, Cambridge buses or a ride."
     },
     "from": "mfa",
     "to": "hiboston",
     "mode": "bus"
    },
    {
     "time": "17:30–19:30",
     "type": "food",
     "art": "cafe",
     "title": "Taiwan Cafe",
     "desc": {
      "zh": "台式原塊肉、炒青菜、白飯。",
      "en": "Taiwanese braised pork, stir-fried greens and rice."
     },
     "price": {
      "zh": "約 $18–28",
      "en": "About $18–28"
     },
     "places": [
      "taiwancafe"
     ],
     "links": [
      {
       "label": {
        "zh": "菜單",
        "en": "Menu"
       },
       "url": "https://ordertaiwancafe.com/taiwanese-food-chinatown-leather-district"
      }
     ]
    }
   ],
   "guide": [
    {
     "title": {
      "zh": "莫內展室 Monet Gallery：日落乾草堆 Grainstack (Sunset), 1891；維特伊冬日 Entrance to the Village at Vétheuil in Winter (1879)",
      "en": "Monet Gallery: Grainstack (Sunset), 1891; Entrance to the Village at Vétheuil in Winter (1879)"
     },
     "where": {
      "zh": "確認：Gallery 252",
      "en": "Confirmed: Gallery 252"
     },
     "note": {
      "zh": "系列畫與不同季節、日照、色溫；觀察畫家如何用顏料傳達大氣。",
      "en": "Series across seasons, sunlight and color temperature: how paint conveys atmosphere."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Haystacks_(Monet_series)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E4%B9%BE%E8%8D%89%E5%A0%86_%28%E8%8E%AB%E5%A5%88%29",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Claude_Monet_-_Stacks_of_Wheat_%28End_of_Summer%29_-_1985.1103_-_Art_Institute_of_Chicago.jpg/500px-Claude_Monet_-_Stacks_of_Wheat_%28End_of_Summer%29_-_1985.1103_-_Art_Institute_of_Chicago.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Claude_Monet_-_Stacks_of_Wheat_(End_of_Summer)_-_1985.1103_-_Art_Institute_of_Chicago.jpg",
      "by": "Claude Monet",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "莫內《魯昂大教堂》 Rouen Cathedral, Façade；睡蓮／晚期風景",
      "en": "Rouen Cathedral, Façade"
     },
     "where": {
      "zh": "Gallery 252 或歐洲印象派區；個別版本候選，不保證在展",
      "en": "Gallery 252 or European Impressionism; specific versions not guaranteed"
     },
     "note": {
      "zh": "相同建築立面於不同光線下的顏色改變；與 Mapparium 透光比較。",
      "en": "One façade, many lights; compare with light through glass in the Mapparium."
     },
     "wiki": "https://en.wikipedia.org/wiki/Rouen_Cathedral_(Monet_series)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E9%AD%AF%E6%98%82%E4%B8%BB%E6%95%99%E5%BA%A7%E5%A0%82_%28%E8%8E%AB%E5%A5%88%29",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/RouenCathedral_Monet_1894.jpg/500px-RouenCathedral_Monet_1894.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:RouenCathedral_Monet_1894.jpg",
      "by": "Claude Monet",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "雷諾瓦《布吉瓦爾之舞》 Auguste Renoir, Dance at Bougival (1883)",
      "en": "Auguste Renoir, Dance at Bougival (1883)"
     },
     "where": {
      "zh": "歐洲印象派區；確切位置與借展狀態待查",
      "en": "European Impressionism; location and loan status TBC"
     },
     "note": {
      "zh": "舞者姿態、旋轉動線及服飾；與 Barnes 雷諾瓦人物畫比較。",
      "en": "Pose, spinning movement and clothing; compare with Renoir figures at the Barnes."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Dance_at_Bougival",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Dance-At-Bougival.jpg/500px-Dance-At-Bougival.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Dance-At-Bougival.jpg",
      "by": "Pierre-Auguste Renoir",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "竇加《賽馬場》 Edgar Degas, At the Races / Racecourse 相關作品",
      "en": "Edgar Degas, At the Races / Racecourse"
     },
     "where": {
      "zh": "歐洲十九世紀繪畫，候選；請查當日作品名稱",
      "en": "19th-century European painting; tentative — check titles"
     },
     "note": {
      "zh": "偏移構圖、瞬間動作與攝影式裁切。",
      "en": "Off-center composition, frozen motion and photographic cropping."
     },
     "wiki": "https://en.wikipedia.org/wiki/Edgar_Degas",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%9F%83%E5%BE%B7%E5%8A%A0%C2%B7%E5%BE%B7%E5%8A%A0",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Self-portrait_by_Edgar_Degas.jpg/500px-Self-portrait_by_Edgar_Degas.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Self-portrait_by_Edgar_Degas.jpg",
      "by": "Edgar Degas",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "沙金《波伊特的四個女兒》 John Singer Sargent, The Daughters of Edward Darley Boit (1882)",
      "en": "John Singer Sargent, The Daughters of Edward Darley Boit (1882)"
     },
     "where": {
      "zh": "Art of the Americas，Sargent 展區；房號待核",
      "en": "Art of the Americas, Sargent galleries; room TBC"
     },
     "note": {
      "zh": "四名女孩與深暗室內、巨大日本花瓶；畫面空間與 Velázquez《宮娥》對讀。",
      "en": "Four girls, a dark interior and huge Japanese vases; read the space against Velázquez's Las Meninas."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/The_Daughters_of_Edward_Darley_Boit",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E7%88%B1%E5%BE%B7%E5%8D%8E%C2%B7%E8%BE%BE%E9%87%8C%C2%B7%E5%8D%9A%E4%BC%8A%E7%89%B9%E7%9A%84%E5%A5%B3%E5%84%BF",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/The_Daughters_of_Edward_Darley_Boit%2C_John_Singer_Sargent%2C_1882_%28unfree_frame_crop%29.jpg/500px-The_Daughters_of_Edward_Darley_Boit%2C_John_Singer_Sargent%2C_1882_%28unfree_frame_crop%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:The_Daughters_of_Edward_Darley_Boit,_John_Singer_Sargent,_1882_(unfree_frame_crop).jpg",
      "by": "John Singer Sargent",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "約翰・辛格頓・科普利《保羅・里維爾》 John Singleton Copley, Paul Revere (1768)",
      "en": "John Singleton Copley, Paul Revere (1768)"
     },
     "where": {
      "zh": "Art of the Americas，殖民時期展區，候選",
      "en": "Art of the Americas, colonial galleries; tentative"
     },
     "note": {
      "zh": "銀匠工具、壺與手的光澤，連結波士頓革命史。",
      "en": "Silversmith's tools, the teapot and the sheen of his hand; Boston's revolutionary history."
     },
     "wiki": "https://en.wikipedia.org/wiki/Portrait_of_Paul_Revere",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/J_S_Copley_-_Paul_Revere_%28cropped%29.jpg/500px-J_S_Copley_-_Paul_Revere_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:J_S_Copley_-_Paul_Revere_(cropped).jpg",
      "by": "John Singleton Copley",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "溫斯洛・霍默《霧警》 Winslow Homer, The Fog Warning (1885)",
      "en": "Winslow Homer, The Fog Warning (1885)"
     },
     "where": {
      "zh": "Art of the Americas，十九世紀海景；候選",
      "en": "Art of the Americas, 19th-century marine; tentative"
     },
     "note": {
      "zh": "海浪、霧、漁舟與遠方母船；新英格蘭海洋地理與風險。",
      "en": "Waves, fog, a dory and the distant ship: New England sea geography and risk."
     },
     "wiki": "https://en.wikipedia.org/wiki/The_Fog_Warning",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Winslow_Homer_-_The_Fog_Warning_-_Google_Art_Project.jpg/500px-Winslow_Homer_-_The_Fog_Warning_-_Google_Art_Project.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Winslow_Homer_-_The_Fog_Warning_-_Google_Art_Project.jpg",
      "by": "Winslow Homer",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "古埃及／努比亞：門卡烏拉與王后雕像 King Menkaura and Queen；亞洲藝術選配",
      "en": "King Menkaura and Queen"
     },
     "where": {
      "zh": "Ancient Egypt / Nubia galleries；候選",
      "en": "Ancient Egypt / Nubia galleries; tentative"
     },
     "note": {
      "zh": "正面性、比例與石材；若體力不足只選一個分區。",
      "en": "Frontality, proportion and stone; if tired, pick just one area."
     },
     "wiki": "https://en.wikipedia.org/wiki/Menkaure",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%AD%9F%E5%8D%A1%E6%8B%89",
     "img": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Menkaura_Bust_Closeup.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      "page": "https://commons.wikimedia.org/wiki/File:Menkaura_Bust_Closeup.jpg",
      "by": "Iry-Hor",
      "lic": "CC BY-SA 3.0"
     }
    }
   ]
  },
  {
   "n": 18,
   "date": "2027-01-11",
   "label": {
    "zh": "1/11（一）",
    "en": "Mon 11 Jan"
   },
   "cities": [
    "bos"
   ],
   "title": {
    "zh": "威尼斯式宮殿中的藝術收藏",
    "en": "An art collection in a Venetian-style palace"
   },
   "stay": "hiboston",
   "items": [
    {
     "time": "10:00–10:45",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 Gardner Museum",
      "en": "To the Gardner Museum"
     },
     "desc": {
      "zh": "MBTA 39 往 Huntington Ave，步行至 Evans Way。",
      "en": "MBTA 39 to Huntington Ave, walk to Evans Way."
     },
     "from": "hiboston",
     "to": "gardner",
     "mode": "bus"
    },
    {
     "time": "11:00–17:00",
     "type": "art",
     "art": "art",
     "title": "Isabella Stewart Gardner Museum",
     "desc": {
      "zh": "中庭、Sargent《El Jaleo》、Rembrandt、Titian《The Rape of Europa》、歷史房間。",
      "en": "The courtyard, Sargent's El Jaleo, Rembrandt, Titian's The Rape of Europa and the historic rooms."
     },
     "price": {
      "zh": "成人票價見官網",
      "en": "Adult ticket: see website"
     },
     "places": [
      "gardner"
     ],
     "links": [
      {
       "label": {
        "zh": "官方票",
        "en": "Tickets"
       },
       "url": "https://www.gardnermuseum.org/visit"
      },
      {
       "label": {
        "zh": "房間攻略",
        "en": "Room guide"
       },
       "url": "https://www.gardnermuseum.org/visit/gallery-resources"
      }
     ]
    },
    {
     "time": "12:30–14:00",
     "type": "food",
     "art": "cafe",
     "title": "Café G",
     "desc": {
      "zh": "季節魚或雞肉配蔬菜，留 90 分鐘。",
      "en": "Seasonal fish or chicken with vegetables; allow 90 minutes."
     },
     "price": {
      "zh": "約 $22–35",
      "en": "About $22–35"
     },
     "places": [
      "gardner"
     ],
     "links": [
      {
       "label": {
        "zh": "菜單",
        "en": "Menu"
       },
       "url": "https://www.gardnermuseum.org/visit/cafe"
      }
     ]
    },
    {
     "time": "17:00–18:00",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "返回 Chinatown",
      "en": "Back to Chinatown"
     },
     "desc": {
      "zh": "39 公車，晚餐選台式／越南／海鮮。",
      "en": "Bus 39; Taiwanese, Vietnamese or seafood for dinner."
     },
     "from": "gardner",
     "to": "hiboston",
     "mode": "bus"
    },
    {
     "time": "18:00–19:30",
     "type": "food",
     "art": "lobster",
     "title": "Taiwan Cafe / Pho Pasteur / Gaga Seafood",
     "desc": {
      "zh": "台式青菜肉類或河粉；Gaga 薑蔥龍蝦需另詢價、另留兩小時。",
      "en": "Taiwanese greens and meat, or pho; Gaga's ginger-scallion lobster — ask the price and allow two hours."
     },
     "price": {
      "zh": "約 $15–28；龍蝦時價",
      "en": "About $15–28; lobster at market price"
     },
     "places": [
      "taiwancafe",
      "phopasteur",
      "gaga"
     ],
     "links": [
      {
       "label": "Taiwan Cafe",
       "url": "https://ordertaiwancafe.com/taiwanese-food-chinatown-leather-district"
      },
      {
       "label": "Pho",
       "url": "https://phopasteurboston.net/menu-boston.html"
      },
      {
       "label": "Gaga",
       "url": "https://order.gagaseafood.com/"
      }
     ]
    }
   ],
   "guide": [
    {
     "title": {
      "zh": "威尼斯式中庭 Courtyard, Fenway Court",
      "en": "Courtyard, Fenway Court"
     },
     "where": {
      "zh": "Palace 1F 至各層迴廊",
      "en": "Palace 1st floor and the cloisters above"
     },
     "note": {
      "zh": "羅馬馬賽克、柱廊、古物與活植物的並置；從 1F 與高層各看一次。",
      "en": "Roman mosaic, colonnades, antiquities and living plants together; look from the ground and from above."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Isabella_Stewart_Gardner_Museum",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E4%BC%8A%E8%8E%8E%E8%B2%9D%E6%8B%89%C2%B7%E5%8F%B2%E9%83%BD%E8%8F%AF%C2%B7%E5%98%89%E7%B4%8D%E8%97%9D%E8%A1%93%E5%8D%9A%E7%89%A9%E9%A4%A8",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/IsabellaStewartGardenerMuseumMainLobby.jpg/500px-IsabellaStewartGardenerMuseumMainLobby.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:IsabellaStewartGardenerMuseumMainLobby.jpg",
      "by": "Amoran002",
      "lic": "CC BY-SA 4.0"
     }
    },
    {
     "title": {
      "zh": "沙金《西班牙舞》 John Singer Sargent, El Jaleo (1882)",
      "en": "John Singer Sargent, El Jaleo (1882)"
     },
     "where": {
      "zh": "確認：1F Spanish Cloister",
      "en": "Confirmed: 1st floor Spanish Cloister"
     },
     "note": {
      "zh": "大畫幅、地面投光、樂手與舞者；鏡面及建築框景使畫面像舞台。",
      "en": "Huge canvas, light from below, musicians and dancer; mirrors and framing make it a stage."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/El_Jaleo",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/EL_JALEO-SINGER.jpg/500px-EL_JALEO-SINGER.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:EL_JALEO-SINGER.jpg",
      "by": "John Singer Sargent",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "沙金《伊莎貝拉・史都華・嘉德納肖像》 Portrait of Isabella Stewart Gardner (1888)",
      "en": "Portrait of Isabella Stewart Gardner (1888)"
     },
     "where": {
      "zh": "Palace，Gothic Room（3F）；位置以官方房間圖確認",
      "en": "Palace, Gothic Room (3rd floor); confirm on room map"
     },
     "note": {
      "zh": "黑裙、珠寶與裝飾背景；收藏家如何建立自己的公共形象。",
      "en": "Black dress, jewels and patterned ground: how a collector shaped her public image."
     },
     "wiki": "https://en.wikipedia.org/wiki/Isabella_Stewart_Gardner",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E4%BC%8A%E8%8E%8E%E8%B4%9D%E6%8B%89%C2%B7%E6%96%AF%E5%9B%BE%E5%B0%94%E7%89%B9%C2%B7%E5%8A%A0%E5%BE%B7%E7%BA%B3",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Isabella_Stewart_Gardner_in_1888.jpg/500px-Isabella_Stewart_Gardner_in_1888.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Isabella_Stewart_Gardner_in_1888.jpg",
      "by": "John Thomson",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "倫勃朗《23歲自畫像》 Rembrandt, Self-Portrait, Age 23 (1629)",
      "en": "23 Rembrandt, Self-Portrait, Age 23 (1629)"
     },
     "where": {
      "zh": "確認：2F Dutch Room（若臨時借展另問）",
      "en": "Confirmed: 2nd floor Dutch Room (ask if on loan)"
     },
     "note": {
      "zh": "年輕畫家的頭髮、光線與早期筆法；館藏形成的轉折。",
      "en": "The young painter's hair, light and early handling; a turning point for the collection."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Self-portraits_by_Rembrandt",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Rembrandtselfportraitweb.jpg/500px-Rembrandtselfportraitweb.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Rembrandtselfportraitweb.jpg",
      "by": "Rembrandt",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "空畫框 Empty frames of stolen works",
      "en": "Empty frames of stolen works"
     },
     "where": {
      "zh": "2F Dutch Room 及相關房間",
      "en": "2nd floor Dutch Room and nearby"
     },
     "note": {
      "zh": "缺席作品本身形成展示；《The Concert》《The Storm on the Sea of Galilee》是失竊品，不是仍可見原作。",
      "en": "The missing works become the display; The Concert and The Storm on the Sea of Galilee were stolen and are not on view."
     },
     "wiki": "https://en.wikipedia.org/wiki/Isabella_Stewart_Gardner_Museum_theft",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E4%BC%8A%E8%8E%8E%E8%B2%9D%E6%8B%89%C2%B7%E5%8F%B2%E9%83%BD%E8%8F%AF%C2%B7%E5%98%89%E7%B4%8D%E8%97%9D%E8%A1%93%E5%8D%9A%E7%89%A9%E9%A4%A8%E7%9B%9C%E7%AB%8A%E6%A1%88",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Empty_Frames_at_Isabella_Stewart_Gardner_Museum.jpg/500px-Empty_Frames_at_Isabella_Stewart_Gardner_Museum.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Empty_Frames_at_Isabella_Stewart_Gardner_Museum.jpg",
      "by": "Federal Bureau of Investigation",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "波提切利《盧克蕾蒂亞的故事》 Sandro Botticelli, The Story of Lucretia (c. 1500)",
      "en": "Sandro Botticelli, The Story of Lucretia (c. 1500)"
     },
     "where": {
      "zh": "2F Raphael Room，東牆房間指南所列",
      "en": "2nd floor Raphael Room, east wall (per room guide)"
     },
     "note": {
      "zh": "同一畫面中的多段敘事、古典透視建築與人物群。",
      "en": "Several scenes in one picture, classical perspective architecture and figure groups."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/The_Story_of_Lucretia_(Botticelli)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%8D%A2%E5%85%8B%E4%B8%BD%E9%9C%9E%E7%9A%84%E6%95%85%E4%BA%8B_%28%E6%B3%A2%E6%8F%90%E5%88%87%E5%88%A9%29",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Sandro_Botticelli_078.jpg/500px-Sandro_Botticelli_078.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_078.jpg",
      "by": "Sandro Botticelli",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "拉斐爾 Raphael, Count Tommaso Inghirami (c. 1510–14)",
      "en": "Raphael, Count Tommaso Inghirami (c. 1510–14)"
     },
     "where": {
      "zh": "2F Raphael Room；候選",
      "en": "2nd floor Raphael Room; tentative"
     },
     "note": {
      "zh": "人物視線、衣服色塊與文藝復興肖像傳統。",
      "en": "Gaze, blocks of colored clothing and the Renaissance portrait tradition."
     },
     "wiki": "https://en.wikipedia.org/wiki/Tommaso_Inghirami",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Inghirami_Raphael.jpg/500px-Inghirami_Raphael.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Inghirami_Raphael.jpg",
      "by": "Raphael",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "提香《歐羅巴被劫》 Titian, The Rape of Europa (1559–62)",
      "en": "Titian, The Rape of Europa (1559–62)"
     },
     "where": {
      "zh": "3F Titian Room",
      "en": "3rd floor Titian Room"
     },
     "note": {
      "zh": "威尼斯色彩、翻騰的布料與海景；注意神話中的暴力與畫面美感的張力。",
      "en": "Venetian color, billowing cloth and sea; the tension between mythic violence and beauty."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/The_Rape_of_Europa_(Titian)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E8%A2%AB%E5%8A%AB%E6%8C%81%E7%9A%84%E6%AD%90%E7%BE%85%E5%B7%B4_%28%E6%8F%90%E9%A6%99%29",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Tizian_085.jpg/500px-Tizian_085.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Tizian_085.jpg",
      "by": "Titian",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "維羅內塞房 Veronese Room；哥德房 Gothic Room；掛毯房 Tapestry Room",
      "en": "Veronese Room; Gothic Room; Tapestry Room"
     },
     "where": {
      "zh": "Palace 2–3F，依房間圖",
      "en": "Palace 2nd–3rd floors, per room map"
     },
     "note": {
      "zh": "比較掛毯、家具、繪畫、古物的整體配置。",
      "en": "How tapestries, furniture, paintings and antiquities work as one ensemble."
     },
     "wiki": "https://en.wikipedia.org/wiki/Isabella_Stewart_Gardner_Museum",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E4%BC%8A%E8%8E%8E%E8%B2%9D%E6%8B%89%C2%B7%E5%8F%B2%E9%83%BD%E8%8F%AF%C2%B7%E5%98%89%E7%B4%8D%E8%97%9D%E8%A1%93%E5%8D%9A%E7%89%A9%E9%A4%A8",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/IsabellaStewartGardenerMuseumMainLobby.jpg/500px-IsabellaStewartGardenerMuseumMainLobby.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:IsabellaStewartGardenerMuseumMainLobby.jpg",
      "by": "Amoran002",
      "lic": "CC BY-SA 4.0"
     }
    },
    {
     "title": {
      "zh": "當期特展 Hostetter Gallery／New Wing",
      "en": "Hostetter GalleryNew Wing"
     },
     "where": {
      "zh": "新翼；依當日展出",
      "en": "New Wing; per day's program"
     },
     "note": {
      "zh": "比較新翼的現代展示與 Palace 原始陳設；不預設特展名稱。",
      "en": "Modern display in the new wing versus the palace's original arrangement."
     },
     "wiki": "https://en.wikipedia.org/wiki/Isabella_Stewart_Gardner_Museum",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E4%BC%8A%E8%8E%8E%E8%B2%9D%E6%8B%89%C2%B7%E5%8F%B2%E9%83%BD%E8%8F%AF%C2%B7%E5%98%89%E7%B4%8D%E8%97%9D%E8%A1%93%E5%8D%9A%E7%89%A9%E9%A4%A8",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/IsabellaStewartGardenerMuseumMainLobby.jpg/500px-IsabellaStewartGardenerMuseumMainLobby.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:IsabellaStewartGardenerMuseumMainLobby.jpg",
      "by": "Amoran002",
      "lic": "CC BY-SA 4.0"
     }
    }
   ]
  },
  {
   "n": 19,
   "date": "2027-01-12",
   "label": {
    "zh": "1/12（二）",
    "en": "Tue 12 Jan"
   },
   "cities": [
    "bos"
   ],
   "title": {
    "zh": "哈佛、地圖、歷史圖書館與交響樂",
    "en": "Harvard, maps, a historic library and the symphony"
   },
   "stay": "hiboston",
   "items": [
    {
     "time": "08:00–10:00",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 Harvard Art Museums",
      "en": "To the Harvard Art Museums"
     },
     "desc": {
      "zh": "地面接駁至 MBTA 1 北行 Harvard Square；必要時叫車。",
      "en": "Connect to MBTA 1 northbound to Harvard Square; ride if needed."
     },
     "from": "hiboston",
     "to": "harvardart",
     "mode": "bus"
    },
    {
     "time": "10:00–13:00",
     "type": "art",
     "art": "art",
     "title": {
      "zh": "Harvard Art Museums 哈佛藝術博物館",
      "en": "Harvard Art Museums"
     },
     "desc": {
      "zh": "歐洲繪畫、亞洲與古代藝術、顏料收藏公開展示視情況。",
      "en": "European painting, Asian and ancient art; pigment collection display if available."
     },
     "price": {
      "zh": "免費",
      "en": "Free"
     },
     "places": [
      "harvardart"
     ],
     "links": [
      {
       "label": {
        "zh": "官方參觀",
        "en": "Visit"
       },
       "url": "https://harvardartmuseums.org/"
      }
     ]
    },
    {
     "time": "13:00–13:45",
     "type": "food",
     "art": "cafe",
     "title": {
      "zh": "Jenny’s Café / Le’s Vietnamese",
      "en": "Jenny's Café / Le's Vietnamese"
     },
     "desc": {
      "zh": "雞肉沙拉或牛肉河粉。",
      "en": "Chicken salad or beef pho."
     },
     "price": {
      "zh": "約 $12–20",
      "en": "About $12–20"
     },
     "places": [
      "harvardart"
     ],
     "links": [
      {
       "label": {
        "zh": "館內",
        "en": "In-museum"
       },
       "url": "https://www.thecateredaffair.com/jennys-cafe/"
      }
     ]
    },
    {
     "time": "13:45–14:45",
     "type": "transit",
     "art": "bus",
     "title": "Harvard → Boston Public Library",
     "desc": {
      "zh": "MBTA 1 南行，Massachusetts Ave/Boylston 下。",
      "en": "MBTA 1 southbound, get off at Massachusetts Ave / Boylston."
     },
     "from": "harvardart",
     "to": "bpl",
     "mode": "bus"
    },
    {
     "time": "14:45–16:30",
     "type": "maps",
     "art": "maps",
     "title": "Boston Public Library + Leventhal Map Center",
     "desc": {
      "zh": "Bates Hall、McKim 中庭、Sargent 壁畫與地圖展。",
      "en": "Bates Hall, the McKim courtyard, Sargent murals and map exhibitions."
     },
     "price": {
      "zh": "免費",
      "en": "Free"
     },
     "places": [
      "bpl"
     ],
     "links": [
      {
       "label": "BPL",
       "url": "https://www.bpl.org/locations/central/"
      },
      {
       "label": {
        "zh": "地圖中心",
        "en": "Map Center"
       },
       "url": "https://www.leventhalmap.org/exhibitions/visit/"
      }
     ]
    },
    {
     "time": "16:30–18:30",
     "type": "food",
     "art": "restaurant",
     "title": {
      "zh": "Back Bay / Symphony 晚餐",
      "en": "Dinner in Back Bay / Symphony"
     },
     "desc": {
      "zh": "待選餐廳，魚、雞肉或豆腐配青菜及米飯，留兩小時。",
      "en": "Restaurant TBD: fish, chicken or tofu with greens and rice; allow two hours."
     },
     "price": {
      "zh": "約 $18–30",
      "en": "About $18–30"
     },
     "places": [
      "bpl"
     ]
    },
    {
     "time": "18:30–19:00",
     "type": "transit",
     "art": "walk",
     "title": "Back Bay → Symphony Hall",
     "desc": {
      "zh": "步行或地面公車；散場後公車／叫車。",
      "en": "Walk or bus; bus or ride after the concert."
     },
     "from": "bpl",
     "to": "symphony",
     "mode": "walk"
    },
    {
     "time": "19:30",
     "type": "stage",
     "art": "concert",
     "title": "Boston Symphony Orchestra",
     "desc": {
      "zh": "Andris Nelsons 指揮柴可夫斯基第一《冬日夢幻》及第六《悲愴》。週二非通常 Rush 場。",
      "en": "Andris Nelsons conducts Tchaikovsky's Symphony No. 1 \"Winter Daydreams\" and No. 6 \"Pathétique\". Tuesday is not a usual rush night."
     },
     "price": {
      "zh": "目前最低 $53.25",
      "en": "Currently from $53.25"
     },
     "places": [
      "symphony"
     ],
     "links": [
      {
       "label": {
        "zh": "官方票",
        "en": "Tickets"
       },
       "url": "https://www.bso.org/events/jan-7-12-tchaikovsky-symph-1-6"
      },
      {
       "label": {
        "zh": "優惠",
        "en": "Discounts"
       },
       "url": "https://www.bso.org/special-ticket-opportunities"
      }
     ]
    }
   ],
   "guide": [
    {
     "title": {
      "zh": "卡德伍德中庭 Calderwood Courtyard",
      "en": "Calderwood Courtyard"
     },
     "where": {
      "zh": "Harvard Art Museums 中央中庭",
      "en": "Harvard Art Museums central courtyard"
     },
     "note": {
      "zh": "歷史建築與 Renzo Piano 更新的玻璃採光；比較 Gardner 的內庭。",
      "en": "Historic architecture under Renzo Piano's glass roof; compare with Gardner's courtyard."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Harvard_Art_Museums",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%93%88%E4%BD%9B%E8%97%9D%E8%A1%93%E5%8D%9A%E7%89%A9%E9%A4%A8",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Fogg_Art_Museum_-_Harvard_Art_Museums_%2854941056523%29.jpg/500px-Fogg_Art_Museum_-_Harvard_Art_Museums_%2854941056523%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Fogg_Art_Museum_-_Harvard_Art_Museums_(54941056523).jpg",
      "by": "ajay_suresh",
      "lic": "CC BY 4.0"
     }
    },
    {
     "title": {
      "zh": "梵谷《自畫像》 Vincent van Gogh, Self-Portrait Dedicated to Paul Gauguin (1888)",
      "en": "Vincent van Gogh, Self-Portrait Dedicated to Paul Gauguin (1888)"
     },
     "where": {
      "zh": "Fogg，十九世紀歐洲繪畫區；候選",
      "en": "Fogg, 19th-century European painting; tentative"
     },
     "note": {
      "zh": "獻給 Gauguin 的肖像、色彩與日本僧侶意象；比較 DC 和 Met 自畫像。",
      "en": "A portrait for Gauguin, its color and monk-like self-image; compare with the DC and Met self-portraits."
     },
     "wiki": "https://en.wikipedia.org/wiki/Portraits_of_Vincent_van_Gogh",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E6%A2%B5%E9%AB%98%E8%87%AA%E7%94%BB%E5%83%8F%E5%88%97%E8%A1%A8",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Vincent_Willem_van_Gogh_102.jpg/500px-Vincent_Willem_van_Gogh_102.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Vincent_Willem_van_Gogh_102.jpg",
      "by": "Vincent van Gogh",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "莫內《聖拉扎爾火車站》 Claude Monet, The Gare Saint-Lazare (1877)",
      "en": "Claude Monet, The Gare Saint-Lazare (1877)"
     },
     "where": {
      "zh": "Fogg，印象派區；候選",
      "en": "Fogg, Impressionism; tentative"
     },
     "note": {
      "zh": "蒸汽、鋼鐵與都市現代性；對照美國交通展。",
      "en": "Steam, iron and urban modernity; compare with America on the Move."
     },
     "wiki": "https://en.wikipedia.org/wiki/Gare_Saint-Lazare_(Monet_series)",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/La_Gare_Saint-Lazare_-_Claude_Monet.jpg/500px-La_Gare_Saint-Lazare_-_Claude_Monet.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:La_Gare_Saint-Lazare_-_Claude_Monet.jpg",
      "by": "Claude Monet",
      "lic": "Public domain"
     }
    },
    {
     "title": {
      "zh": "約翰・辛格・沙金、塞尚、德國現代藝術 Sargent, Cézanne, German modernism",
      "en": "John Singer Sargent, Cézanne, German modernism"
     },
     "where": {
      "zh": "Fogg／Busch-Reisinger，依現場分區",
      "en": "Fogg / Busch-Reisinger, by gallery"
     },
     "note": {
      "zh": "找顏料與色彩的不同技法；挑一至兩個展室深入，不逐樓全掃。",
      "en": "Look for different paint techniques; go deep in one or two rooms rather than every floor."
     },
     "wiki": "https://en.wikipedia.org/wiki/Harvard_Art_Museums",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%93%88%E4%BD%9B%E8%97%9D%E8%A1%93%E5%8D%9A%E7%89%A9%E9%A4%A8",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Fogg_Art_Museum_-_Harvard_Art_Museums_%2854941056523%29.jpg/500px-Fogg_Art_Museum_-_Harvard_Art_Museums_%2854941056523%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Fogg_Art_Museum_-_Harvard_Art_Museums_(54941056523).jpg",
      "by": "ajay_suresh",
      "lic": "CC BY 4.0"
     }
    },
    {
     "title": {
      "zh": "福布斯顏料收藏 Forbes Pigment Collection／Straus Center",
      "en": "Forbes Pigment CollectionStraus Center"
     },
     "where": {
      "zh": "研究中心相關公開展示，非保證可進的展室",
      "en": "Research-center displays; not always open"
     },
     "note": {
      "zh": "色料的地理來源、無機／有機材質與保存科學；詢問是否有公開展示。",
      "en": "Where pigments come from, organic vs. inorganic, and conservation science; ask about public displays."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Association_of_North_American_Graduate_Programs_in_the_Conservation_of_Cultural_Property",
     "img": {
      "src": "images/harvard-art-museums.jpg",
      "page": "https://commons.wikimedia.org/wiki/File:Fogg_Art_Museum_-_Harvard_Art_Museums_(54941056523).jpg",
      "by": "ajay_suresh",
      "lic": "CC BY 4.0"
     },
     "imgNote": {
      "zh": "場館照片",
      "en": "Venue photo"
     }
    },
    {
     "title": {
      "zh": "亞洲藝術 Asian Art / Arthur M. Sackler collections",
      "en": "Asian Art / Arthur M. Sackler collections"
     },
     "where": {
      "zh": "亞洲／古代藝術展區；作品輪替",
      "en": "Asian / ancient art galleries; works rotate"
     },
     "note": {
      "zh": "選山水、佛教造像或陶瓷，對照 Met 東亞展。",
      "en": "Pick landscapes, Buddhist sculpture or ceramics; compare with the Met's East Asian galleries."
     },
     "wiki": "https://en.wikipedia.org/wiki/Harvard_Art_Museums",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E5%93%88%E4%BD%9B%E8%97%9D%E8%A1%93%E5%8D%9A%E7%89%A9%E9%A4%A8",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Fogg_Art_Museum_-_Harvard_Art_Museums_%2854941056523%29.jpg/500px-Fogg_Art_Museum_-_Harvard_Art_Museums_%2854941056523%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Fogg_Art_Museum_-_Harvard_Art_Museums_(54941056523).jpg",
      "by": "ajay_suresh",
      "lic": "CC BY 4.0"
     }
    },
    {
     "title": {
      "zh": "利文撒爾地圖教育中心 Leventhal Map & Education Center",
      "en": "Leventhal Map & Education Center"
     },
     "where": {
      "zh": "BPL Central，McKim Building 入口層地圖中心",
      "en": "BPL Central, McKim Building entrance level"
     },
     "note": {
      "zh": "當期展覽原圖、地圖投影、圖例、政治疆界；館藏原件研究另約，不預設特定展品。",
      "en": "Original maps, projections, legends and borders; collection research by appointment only."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Norman_B._Leventhal_Map_Center",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Entrance%2C_Norman_B_Leventhal_Map_Center%2C_Boston_MA.jpg/500px-Entrance%2C_Norman_B_Leventhal_Map_Center%2C_Boston_MA.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Entrance,_Norman_B_Leventhal_Map_Center,_Boston_MA.jpg",
      "by": "John Phelan",
      "lic": "CC BY-SA 4.0"
     }
    },
    {
     "title": {
      "zh": "貝茲閱覽廳 Bates Hall；McKim Building Courtyard",
      "en": "Bates Hall; McKim Building Courtyard"
     },
     "where": {
      "zh": "BPL McKim Building，依樓層指標",
      "en": "BPL McKim Building, follow signs"
     },
     "note": {
      "zh": "桶拱天頂、閱覽桌、文藝復興式中庭；與 NYPL、Morgan 空間比較。",
      "en": "Barrel vault, reading tables, Renaissance-style courtyard; compare with NYPL and the Morgan."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Boston_Central_Library",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E6%B3%A2%E5%A3%AB%E9%A1%BF%E5%85%AC%E5%85%B1%E5%9B%BE%E4%B9%A6%E9%A6%86%E9%BA%A6%E9%87%91%E6%A5%BC",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Boston_Library_eb1.jpg/500px-Boston_Library_eb1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Boston_Library_eb1.jpg",
      "by": "Fcb981",
      "lic": "CC BY-SA 3.0"
     }
    },
    {
     "title": {
      "zh": "沙金《宗教的勝利》 John Singer Sargent, Triumph of Religion",
      "en": "John Singer Sargent, Triumph of Religion"
     },
     "where": {
      "zh": "BPL 3F Sargent Gallery（開放狀態待確認）",
      "en": "BPL 3rd floor Sargent Gallery (check if open)"
     },
     "note": {
      "zh": "壁畫與天頂、歷史宗教符號、顏料與建築關係。",
      "en": "Murals and ceiling, religious symbols, paint and architecture."
     },
     "wiki": "https://en.wikipedia.org/wiki/Synagogue_(John_Singer_Sargent)",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/John_Singer_Sargent%2C_Synagogue%2C_1919.jpg/500px-John_Singer_Sargent%2C_Synagogue%2C_1919.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:John_Singer_Sargent,_Synagogue,_1919.jpg",
      "by": "John Singer Sargent",
      "lic": "Public domain"
     }
    }
   ]
  },
  {
   "n": 20,
   "date": "2027-01-13",
   "label": {
    "zh": "1/13（三）",
    "en": "Wed 13 Jan"
   },
   "cities": [
    "bos"
   ],
   "title": {
    "zh": "玻璃地球儀、革命歷史與龍蝦",
    "en": "Glass globe, revolutionary history and lobster"
   },
   "stay": null,
   "items": [
    {
     "time": {
      "zh": "08:00–10:00 退房",
      "en": "Check-out 08:00–10:00"
     },
     "type": "stay",
     "art": "stay",
     "title": {
      "zh": "住宿 · 波士頓 Chinatown",
      "en": "Stay · Chinatown, Boston"
     },
     "desc": {
      "zh": "退房並寄存行李。",
      "en": "Check out and store luggage."
     },
     "tags": [
      "booked"
     ],
     "places": [
      "hiboston"
     ]
    },
    {
     "time": "09:00–10:00",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 Mapparium",
      "en": "To the Mapparium"
     },
     "desc": {
      "zh": "步行／MBTA 39；退房寄放行李。",
      "en": "Walk or MBTA 39; store luggage at check-out."
     },
     "from": "hiboston",
     "to": "mapparium",
     "mode": "bus"
    },
    {
     "time": "10:00–11:15",
     "type": "maps",
     "art": "globe",
     "title": {
      "zh": "Mapparium 玻璃地球儀",
      "en": "Mapparium"
     },
     "desc": {
      "zh": "1935 年彩色玻璃球、歷史疆界、球內聲學。",
      "en": "A 1935 stained-glass globe: historic borders and the acoustics inside."
     },
     "price": "$10",
     "places": [
      "mapparium"
     ],
     "links": [
      {
       "label": {
        "zh": "參觀／訂票",
        "en": "Visit / book"
       },
       "url": "https://www.christianscience.com/the-mother-church-in-boston/how-do-you-see-the-world-experience/how-do-you-see-the-world-visitor-information"
      }
     ]
    },
    {
     "time": "11:15–12:00",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "Mapparium → 市中心",
      "en": "Mapparium → downtown"
     },
     "desc": {
      "zh": "地面公車，龍蝦午餐。",
      "en": "Bus to a lobster lunch."
     },
     "from": "mapparium",
     "to": "lukes",
     "mode": "bus"
    },
    {
     "time": "12:00–13:15",
     "type": "food",
     "art": "lobster",
     "title": {
      "zh": "Luke’s Lobster / James Hook / Red’s Best",
      "en": "Luke's Lobster / James Hook / Red's Best"
     },
     "desc": {
      "zh": "新英格蘭龍蝦午餐；若整隻龍蝦改留兩小時，取消 Athenaeum。",
      "en": "New England lobster lunch; for a whole lobster allow two hours and drop the Athenaeum."
     },
     "price": {
      "zh": "龍蝦堡 $29–40；整隻 $50.99",
      "en": "Lobster roll $29–40; whole $50.99"
     },
     "places": [
      "lukes"
     ],
     "links": [
      {
       "label": "Luke’s",
       "url": "https://lukeslobster.com/pages/downtown-crossing"
      },
      {
       "label": "James Hook",
       "url": "https://jameshooklobster.com/dinein-menu"
      },
      {
       "label": "Red’s Best",
       "url": "https://www.redsbest.com/bpm/"
      }
     ]
    },
    {
     "time": "13:15–15:15",
     "type": "history",
     "art": "history",
     "title": "Old South Meeting House + Old State House",
     "desc": {
      "zh": "波士頓革命歷史與殖民建築。",
      "en": "Boston's revolutionary history and colonial architecture."
     },
     "price": {
      "zh": "兩館 $18",
      "en": "$18 for both"
     },
     "places": [
      "oldsouth",
      "oldstate"
     ],
     "links": [
      {
       "label": {
        "zh": "官方聯票",
        "en": "Combo ticket"
       },
       "url": "https://revolutionaryspaces.org/visit/museum-admission/"
      }
     ]
    },
    {
     "time": "15:15–16:00",
     "type": "maps",
     "art": "maps",
     "title": "Boston Athenaeum",
     "desc": {
      "zh": "歷史藏書與一樓建築；時間充裕才參觀。",
      "en": "Historic book collection and ground-floor architecture; only if time allows."
     },
     "price": "$11",
     "tags": [
      "optional"
     ],
     "places": [
      "athenaeum"
     ],
     "links": [
      {
       "label": {
        "zh": "參觀／票券",
        "en": "Visit / tickets"
       },
       "url": "https://bostonathenaeum.org/visit/"
      }
     ]
    },
    {
     "time": "16:00–16:30",
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "返回住宿取行李",
      "en": "Back to the lodging for luggage"
     },
     "desc": {
      "zh": "下午歷史建築步行動線原估 2 km／24 分鐘（不含參觀）。",
      "en": "Afternoon historic walking route about 2 km / 24 min (excluding visits)."
     },
     "from": "athenaeum",
     "to": "hiboston",
     "mode": "walk"
    },
    {
     "time": "16:30–17:30",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "市中心 → BOS Logan Airport",
      "en": "Downtown → BOS Logan Airport"
     },
     "desc": {
      "zh": "叫車優先；可接受地下公車月台及隧道則搭 South Station SL1。",
      "en": "Ride first; SL1 from South Station if the underground platform and tunnel are OK."
     },
     "price": {
      "zh": "SL1 原估 $2.40；叫車另計",
      "en": "SL1 ~$2.40; ride extra"
     },
     "from": "hiboston",
     "to": "logan",
     "mode": "bus"
    },
    {
     "time": "20:16 ET–22:21 CT",
     "type": "transit",
     "art": "flight",
     "title": {
      "zh": "返程航班｜BOS 出發",
      "en": "Return flight | from BOS"
     },
     "desc": {
      "zh": "17:30 抵機場安檢、候機；搭機返程。",
      "en": "At the airport by 17:30 for security; flying home."
     },
     "tags": [
      "booked"
     ],
     "from": "logan",
     "to": "msn",
     "mode": "flight",
     "links": [
      {
       "label": {
        "zh": "官方交通／路線",
        "en": "Official info"
       },
       "url": "https://www.aa.com/"
      }
     ]
    }
   ],
   "guide": [
    {
     "title": {
      "zh": "地圖球館 Mapparium (1935)",
      "en": "Mapparium (1935)"
     },
     "where": {
      "zh": "How Do You See the World? Experience，定時導覽",
      "en": "How Do You See the World? experience, timed tour"
     },
     "note": {
      "zh": "從球體內觀察歷史政治疆界、經緯網、Formosa／東亞及殖民地；辨識玻璃球內地圖觀看方向與聲學。",
      "en": "From inside the globe: 1935 political borders, graticule, Formosa / East Asia and colonies; viewing direction and acoustics."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Mapparium",
     "img": {
      "src": "images/mapparium-postcard.jpg",
      "page": "https://commons.wikimedia.org/wiki/File:Mapparium_postcard.jpg",
      "by": "Christian Science Publishing Society",
      "lic": "Public domain"
     },
     "imgNote": {
      "zh": "歷史明信片",
      "en": "Historic postcard"
     }
    },
    {
     "title": {
      "zh": "老南聚會所 Old South Meeting House；Ruckus!（場次待核）",
      "en": "Old South Meeting House; Ruckus!"
     },
     "where": {
      "zh": "Old South Meeting House 內部",
      "en": "Inside Old South Meeting House"
     },
     "note": {
      "zh": "講壇、木造座席與集會空間；理解 1773 茶葉事件前的公共討論。",
      "en": "Pulpit, wooden pews and meeting space: public debate before the 1773 Tea Party."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Old_South_Meeting_House",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E8%80%81%E5%8D%97%E8%81%9A%E4%BC%9A%E6%89%80",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Old_South_Meeting_House%2C_Boston%2C_MA%2C_2023-02-21_01.jpg/500px-Old_South_Meeting_House%2C_Boston%2C_MA%2C_2023-02-21_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Old_South_Meeting_House,_Boston,_MA,_2023-02-21_01.jpg",
      "by": "Crisco 1492",
      "lic": "CC BY-SA 4.0"
     }
    },
    {
     "title": {
      "zh": "老州議會大廈 Old State House；Road to Revolution",
      "en": "Old State House; Road to Revolution"
     },
     "where": {
      "zh": "Old State House 歷史展區，當期展覽確認",
      "en": "Old State House exhibits; confirm current show"
     },
     "note": {
      "zh": "殖民地政權、獨立宣言宣讀地點與城市街廓；對照費城獨立廳及 Capitol。",
      "en": "Colonial power, where the Declaration was read, and the street grid; compare with Independence Hall and the Capitol."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Old_State_House_(Boston)",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E8%80%81%E5%B7%9E%E8%AE%AE%E4%BC%9A%E5%A4%A7%E5%8E%A6",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Old_State_House%2C_Washington_St%2C_Boston_%28493457%29_%2810773321993%29.jpg/500px-Old_State_House%2C_Washington_St%2C_Boston_%28493457%29_%2810773321993%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Old_State_House,_Washington_St,_Boston_(493457)_(10773321993).jpg",
      "by": "Robert Linsdell from St. Andrews, Canada",
      "lic": "CC BY 2.0"
     }
    },
    {
     "title": {
      "zh": "波士頓文人圖書館 Boston Athenaeum",
      "en": "Boston Athenaeum"
     },
     "where": {
      "zh": "1F 一般訪客區，選配",
      "en": "1st floor visitor area; optional"
     },
     "note": {
      "zh": "歷史圖書館裝飾、藝術品與閱覽空間；高樓層需依票券／導覽。",
      "en": "Historic library decoration, art and reading rooms; upper floors by ticket or tour."
     },
     "wiki": "https://en.wikipedia.org/wiki/Boston_Athen%C3%A6um",
     "zhWiki": "https://zh.wikipedia.org/wiki/%E6%B3%A2%E5%A3%AB%E9%A0%93%E5%9C%96%E6%9B%B8%E9%A4%A8",
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Boston_Athenaeum_%2854958906703%29.jpg/500px-Boston_Athenaeum_%2854958906703%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Boston_Athenaeum_(54958906703).jpg",
      "by": "ajay_suresh",
      "lic": "CC BY 4.0"
     }
    }
   ]
  }
 ],
 "homeLabel": {
  "zh": "搭機返程",
  "en": "Flying home"
 }
};
