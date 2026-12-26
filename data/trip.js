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
   "stay": "stay-dc",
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
     "zh": "首次刷卡啟用，連續 7 天有效；到期日依實際首次使用日而定（例：12/25 首用則用到 12/31），以卡片／App 顯示為準。",
     "en": "Starts on first tap and runs 7 consecutive days; the end date depends on your first use (e.g. first used 12/25 → through 12/31). Check the card/app."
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
   "stay": "stay-phl",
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
   "stay": "stay-nyc",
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
   "stay": "stay-bos",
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
   "stay": "stay-dc",
   "items": [
    {
     "time": "約 17:30",
     "type": "transit",
     "art": "train",
     "title": {
      "zh": "抵達華盛頓 Union Station",
      "en": "Arrive at Washington Union Station"
     },
     "desc": {
      "zh": "旅程開始。",
      "en": "The journey begins."
     }
    },
    {
     "time": {
      "zh": "晚上",
      "en": "Evening"
     },
     "type": "transit",
     "art": "bus",
     "title": "Union Station → Chinatown",
     "desc": {
      "zh": "D20 西行候選；首次刷 SmarTrip 啟用七日券，到期日依首次使用日而定。聖誕班次或行李不便則叫車。",
      "en": "D20 westbound; the first SmarTrip tap starts the 7-day pass, so its end date depends on that day. Ride-hail if Christmas service or luggage makes it hard."
     },
     "from": "union_dc",
     "to": "stay-dc",
     "mode": "bus"
    },
    {
     "time": {
      "zh": "入住",
      "en": "Check-in"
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
      "stay-dc"
     ]
    },
    {
     "time": {
      "zh": "晚上",
      "en": "Evening"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "前往 Reren 晚餐",
      "en": "Walk to Reren dinner"
     },
     "desc": {
      "zh": "若從住宿出發，步行估 5–10 分鐘。",
      "en": "If leaving from the lodging, allow an estimated 5–10 minutes walking."
     },
     "from": "stay-dc",
     "to": "reren",
     "mode": "walk"
    },
    {
     "time": {
      "zh": "晚上",
      "en": "Evening"
     },
     "type": "food",
     "art": "cafe",
     "title": "Reren",
     "desc": {
      "zh": "Chinatown 分店。",
      "en": "Chinatown branch."
     },
     "places": [
      "reren"
     ]
    },
    {
     "time": {
      "zh": "晚上",
      "en": "Evening"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "晚餐 → 返回住宿",
      "en": "Dinner → lodging"
     },
     "desc": {
      "zh": "步行與路口等候時間為規劃估算，依當日入口及天候調整。",
      "en": "Planning allowance for walking and crossings; adjust for the actual entrance and weather."
     },
     "from": "reren",
     "to": "stay-dc",
     "mode": "walk"
    }
   ],
   "weather": {
    "zh": "DC 5／-2°C，晚上晴朗（12/25 預報）",
    "en": "DC 5 / -2°C, clear evening (forecast of 25 Dec)"
   }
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
   "stay": "stay-dc",
   "items": [
    {
     "time": {
      "zh": "早上",
      "en": "Morning"
     },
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
     "from": "stay-dc",
     "to": "nga",
     "mode": "bus"
    },
    {
     "time": "10:00–17:00",
     "type": "art",
     "art": "art",
     "title": {
      "zh": "National Gallery of Art 國家藝廊",
      "en": "National Gallery of Art"
     },
     "desc": {
      "zh": "開放 10:00–17:00。上午古典大師，下午莫內、雷諾瓦與梵谷；East Building 視時間。 此為整體參觀時段，已包含下列午餐／休息及館內步行，不是全程連續看展。",
      "en": "Open 10:00–17:00. Old Masters in the morning; Monet, Renoir and Van Gogh after lunch; East Building if time allows. This overall visit window includes the lunch/rest and internal walks below; it is not continuous gallery time."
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
      "zh": "自選沙拉 $15.45、雞肉 Caesar $14.40；或館外雞肉蔬菜碗。 主方案館內用餐：展廳到餐廳及回展廳各估 5–10 分鐘，已包含在 12:30–13:30。若改 Sweetgreen Penn Quarter：12:15–12:40 步行、12:40–13:15 點餐用餐、13:15–13:45 返回及安檢；先問可否重入，下午參觀因此晚開始。",
      "en": "Build-your-own salad $15.45, chicken Caesar $14.40; or a chicken-and-veg bowl outside. Main plan: eat inside; allow 5–10 minutes each way between galleries and café within 12:30–13:30. Sweetgreen alternative: walk 12:15–12:40, order/eat 12:40–13:15, return/security 13:15–13:45. Confirm reentry first; afternoon viewing starts later."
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
     "time": {
      "zh": "傍晚",
      "en": "Early evening"
     },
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
     "to": "stay-dc",
     "mode": "bus"
    },
    {
     "time": {
      "zh": "傍晚",
      "en": "Early evening"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Chinatown → Baan Siam",
      "en": "Chinatown → Baan Siam"
     },
     "desc": {
      "zh": "附近步行估 5–10 分鐘，留 15 分鐘含找入口；18:30 用餐。",
      "en": "About 5–10 minutes on foot; allow 15 including finding the entrance for 18:30 dinner."
     },
     "from": "stay-dc",
     "to": "baansiam",
     "mode": "walk"
    },
    {
     "time": "18:30–20:00",
     "type": "food",
     "art": "restaurant",
     "title": {
      "zh": "Baan Siam 泰北料理",
      "en": "Baan Siam (Northern Thai)"
     },
     "desc": {
      "zh": "425 I St NW。Khao Soi Gai $22、薑味鱸魚糙米 $28、青芒果沙拉 $12。",
      "en": "425 I St NW. Khao soi gai $22, ginger sea bass with brown rice $28, green mango salad $12."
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
     "time": {
      "zh": "晚上",
      "en": "Evening"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Baan Siam → 返回住宿",
      "en": "Baan Siam → lodging"
     },
     "desc": {
      "zh": "步行與路口等候時間為規劃估算，依當日入口及天候調整。",
      "en": "Planning allowance for walking and crossings; adjust for the actual entrance and weather."
     },
     "from": "baansiam",
     "to": "stay-dc",
     "mode": "walk"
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
   ],
   "weather": {
    "zh": "DC 9／1°C，大致晴（12/25 預報）",
    "en": "DC 9 / 1°C, mostly sunny (forecast of 25 Dec)"
   }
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
    "zh": "私人行程",
    "en": "Private day"
   },
   "stay": "stay-dc",
   "items": [
    {
     "time": {
      "zh": "全天",
      "en": "All day"
     },
     "type": "private",
     "title": {
      "zh": "私人行程",
      "en": "Private plans"
     }
    }
   ],
   "weather": {
    "zh": "DC 9／2°C，13:00 後可能下雨（50%），晚上 70%；帶雨具（12/25 預報）",
    "en": "DC 9 / 2°C, chance of rain after 13:00 (50%), 70% at night; bring rain gear (forecast of 25 Dec)"
   }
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
    "zh": "美國歷史博物館與 Shaw 晚餐",
    "en": "American history and dinner in Shaw"
   },
   "stay": "stay-dc",
   "items": [
    {
     "time": {
      "zh": "早上",
      "en": "Morning"
     },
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
     "from": "stay-dc",
     "to": "nmah",
     "mode": "bus"
    },
    {
     "time": "10:00–16:15",
     "type": "history",
     "art": "history",
     "title": {
      "zh": "National Museum of American History 美國歷史博物館",
      "en": "National Museum of American History"
     },
     "desc": {
      "zh": "星條旗原旗、民主制度、交通與科技、歷史服裝。 此為整體參觀時段，已包含下列午餐／休息及館內步行，不是全程連續看展。",
      "en": "The original Star-Spangled Banner, democracy, transportation and technology, historic costume. This overall visit window includes the lunch/rest and internal walks below; it is not continuous gallery time."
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
      "zh": "館內烤雞或魚配蔬菜視供應；館外雞肉豆類碗。 館內主方案：展廳往返餐廳各估 5–10 分鐘，包含在用餐時段。District Taco 館外替代方案指定 1309 F St NW：12:45–13:00 步行、13:00–13:30 點餐用餐、13:30–14:00 返回與安檢；先確認重入規定，不視為館內餐廳。",
      "en": "Roast chicken or fish with vegetables in the museum, as available; chicken-and-bean bowl outside. Main plan inside: allow 5–10 minutes each way to the café within lunch. Outside alternative is District Taco, 1309 F St NW: walk 12:45–13:00, order/eat 13:00–13:30, return/security 13:30–14:00. Confirm reentry; it is not in the museum."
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
     "time": "16:15–16:45",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 Shaw 晚餐",
      "en": "To Shaw for dinner"
     },
     "desc": {
      "zh": "公車或叫車約 20 分鐘到 Chercher。",
      "en": "About 20 minutes by bus or ride to Chercher."
     },
     "from": "nmah",
     "to": "chercher",
     "mode": "bus"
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
      "zh": "扁豆、鷹嘴豆、蔬菜 injera 或牛肉 tibs。",
      "en": "Lentil, chickpea and vegetable injera, or beef tibs."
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
      "zh": "傍晚",
      "en": "Early evening"
     },
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "晚餐後返回 Chinatown",
      "en": "Return to Chinatown after dinner"
     },
     "desc": {
      "zh": "晚餐後搭地面公車或叫車回住宿，預留 30 分鐘含候車與步行；不再前往 Ford’s Theatre。",
      "en": "After dinner, return to the lodging by surface bus or ride; allow 30 minutes including waiting and walking."
     },
     "from": "chercher",
     "to": "stay-dc",
     "mode": "bus"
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
      "zh": "投票制度、選舉物件與抗議文化；連結 Capitol 與美國建國史。",
      "en": "Voting, election objects and protest culture; connects to the Capitol and US founding history."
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
   ],
   "weather": {
    "zh": "DC 9／-1°C，13:00 前可能下雨（60%），之後轉晴；陣風約 60 km/h，傘不好撐，穿防水外套（12/25 預報）",
    "en": "DC 9 / -1°C, rain likely before 13:00 (60%), then clearing; gusts near 60 km/h, so a waterproof coat beats an umbrella (forecast of 25 Dec)"
   }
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
    "zh": "國會、地球儀、國會圖書館與仲夏夜之夢",
    "en": "The Capitol, a wartime globe, Library of Congress and A Midsummer Night’s Dream"
   },
   "stay": "stay-dc",
   "items": [
    {
     "time": {
      "zh": "早上",
      "en": "Morning"
     },
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 Madison Building",
      "en": "To the Madison Building"
     },
     "desc": {
      "zh": "地面公車或叫車到 101 Independence Ave SE；入館安檢。",
      "en": "Surface bus or a ride to 101 Independence Ave SE; security at the entrance."
     },
     "from": "stay-dc",
     "to": "madison",
     "mode": "bus"
    },
    {
     "time": "09:00–09:30",
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Madison Building → Capitol Visitor Center",
      "en": "Madison Building → Capitol Visitor Center"
     },
     "desc": {
      "zh": "步行約 10 分鐘到 East Front，安檢。Capitol 禁帶食物。",
      "en": "About 10 minutes on foot to the East Front for security. No food allowed in the Capitol."
     },
     "from": "madison",
     "to": "capitol",
     "mode": "walk"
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
      "zh": "Rotunda、Statuary Hall、Crypt。需事先預約導覽。 此為整體參觀時段，已包含下列午餐／休息及館內步行，不是全程連續看展。",
      "en": "Rotunda, Statuary Hall, Crypt. Tours must be booked in advance. This overall visit window includes the lunch/rest and internal walks below; it is not continuous gallery time."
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
     ],
     "tags": [
      "booked"
     ]
    },
    {
     "time": "11:30–12:15",
     "type": "food",
     "art": "restaurant",
     "title": "Capitol Restaurant / Sweetgreen",
     "desc": {
      "zh": "雞肉或魚配蔬菜、穀物沙拉。 主方案在 Capitol 館內吃，展區到餐廳估 5–10 分鐘，12:15 前到出口。若改 Sweetgreen（221 Pennsylvania Ave SE）：11:30–11:45 步行、11:45–12:15 吃飯、12:15–12:30 直接步行到 Madison Building，不回 Capitol；不要另走下列 Capitol 起點的路線。",
      "en": "Chicken or fish with vegetables, grain salad. Main plan: eat inside the Capitol, allowing 5–10 minutes to the restaurant and reaching the exit by 12:15. Sweetgreen alternative (221 Pennsylvania Ave SE): walk 11:30–11:45, eat 11:45–12:15, walk directly to Madison 12:15–12:30. Do not return to the Capitol or also follow the next Capitol-origin leg."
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
     "time": "12:15–12:30",
     "type": "transit",
     "art": "walk",
     "title": "Capitol → Madison Building",
     "desc": {
      "zh": "步行約 10 分鐘到 Independence Ave 的 Madison Building。",
      "en": "About a 10-minute walk to the Madison Building on Independence Ave."
     },
     "from": "capitol",
     "to": "madison",
     "mode": "walk"
    },
    {
     "time": "12:30–13:15",
     "type": "maps",
     "art": "globe",
     "title": {
      "zh": "OSS 總統地球儀（地圖部閱覽室）",
      "en": "The OSS \"President's Globe\" (Geography & Map Reading Room)"
     },
     "desc": {
      "zh": "Madison Building 地圖部閱覽室（LM B01）。二戰期間 OSS 為羅斯福與邱吉爾製作的 50 吋地球儀，在閱覽室常設展出。閱覽室規定（以現場告示為準）：入館先過安檢（X 光、金屬探測）；包包、外套放進閱覽室的免費置物櫃；室內只帶紙、鉛筆與筆記，不用原子筆、不飲食；進閱覽室需 Reader ID。",
      "en": "Geography and Map Reading Room, Madison Building (LM B01). The 50-inch globe the OSS made for Roosevelt and Churchill in WWII is on permanent display. Rules (follow posted signs): security screening at the entrance (X-ray, metal detector); bags and coats go in the reading room's free lockers; bring only paper, pencils and notes, no pens, food or drink; a Reader ID is required."
     },
     "price": {
      "zh": "免費",
      "en": "Free"
     },
     "places": [
      "madison"
     ],
     "links": [
      {
       "label": {
        "zh": "地球儀介紹",
        "en": "About the globe"
       },
       "url": "https://blogs.loc.gov/maps/2018/01/the-presidents-globe/"
      }
     ]
    },
    {
     "time": "13:15–13:40",
     "type": "transit",
     "art": "walk",
     "title": "Madison Building → Jefferson Building",
     "desc": {
      "zh": "地下通道或過街步行約 5 分鐘。",
      "en": "About 5 minutes through the tunnel or across the street."
     },
     "from": "madison",
     "to": "loc",
     "mode": "walk"
    },
    {
     "time": "13:40–16:00",
     "type": "history",
     "art": "history",
     "title": {
      "zh": "Library of Congress Jefferson Building 國會圖書館",
      "en": "Library of Congress: Thomas Jefferson Building"
     },
     "desc": {
      "zh": "提前預約票不可用：12/29 09:00 搶當日票。Great Hall 與古騰堡聖經、傑佛遜藏書室、Treasures Gallery《The Declaration's Promise》、Kislak 美洲早期展廳。17:00 閉館。",
      "en": "Advance tickets aren't available: grab a same-day ticket at 09:00 on 12/29. Great Hall and the Gutenberg Bible, Jefferson's Library, the Treasures Gallery (The Declaration's Promise) and the Kislak early-Americas gallery. Closes 17:00."
     },
     "price": {
      "zh": "免費；12/29 09:00 搶當日票",
      "en": "Free; same-day ticket released 09:00 on 12/29"
     },
     "places": [
      "loc"
     ],
     "links": [
      {
       "label": {
        "zh": "定時入館票",
        "en": "Timed-entry tickets"
       },
       "url": "https://www.etix.com/ticket/e/1038417/timedentry-ticket-reservations-washington-thomas-jefferson-building"
      },
      {
       "label": {
        "zh": "目前展覽",
        "en": "Current exhibitions"
       },
       "url": "https://www.loc.gov/exhibits/current/"
      },
      {
       "label": {
        "zh": "參觀資訊",
        "en": "Visit"
       },
       "url": "https://www.loc.gov/visit/"
      }
     ]
    },
    {
     "time": {
      "zh": "14:00–15:00 期間",
      "en": "Between 14:00 and 15:00"
     },
     "type": "maps",
     "art": "maps",
     "title": {
      "zh": "Main Reading Room 五分鐘入內參觀",
      "en": "Main Reading Room: 5-minute visit"
     },
     "desc": {
      "zh": "14:00–15:00 之間可入內參觀主閱覽室約五分鐘；保持安靜，不打擾讀者。",
      "en": "Between 14:00 and 15:00 visitors can step into the Main Reading Room for about five minutes; keep quiet and don't disturb readers."
     },
     "places": [
      "loc"
     ]
    },
    {
     "time": "16:00–16:45",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "國會圖書館 → 劇院區",
      "en": "Library of Congress → theater district"
     },
     "desc": {
      "zh": "公車或叫車前往 Harman Hall 周邊晚餐區；餐廳仍待選，限步行到 Harman Hall 約 10–15 分鐘內。",
      "en": "Bus or ride to the dinner area near Harman Hall. Restaurant pending; choose one within about a 10–15 minute walk of the hall."
     },
     "from": "loc",
     "to": "harman_dinner",
     "mode": "bus"
    },
    {
     "time": "17:00–18:15",
     "type": "food",
     "art": "restaurant",
     "places": [
      "harman_dinner"
     ],
     "title": {
      "zh": "劇院區提早晚餐",
      "en": "Early dinner near the theater"
     },
     "desc": {
      "zh": "Harman Hall 周邊晚餐，餐廳待選；保留完整用餐時間，18:15 結帳後出發。",
      "en": "Dinner near Harman Hall; restaurant pending. Allow a full meal and pay by 18:15 before leaving."
     },
     "price": {
      "zh": "約 $15–25",
      "en": "About $15–25"
     }
    },
    {
     "time": "18:15–18:35",
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "晚餐 → Harman Hall",
      "en": "Dinner → Harman Hall"
     },
     "desc": {
      "zh": "餐廳待選，先預留 20 分鐘步行及過街。",
      "en": "Restaurant pending: allow 20 minutes walking and crossings."
     },
     "from": "harman_dinner",
     "to": "harman",
     "mode": "walk"
    },
    {
     "time": "19:30",
     "type": "stage",
     "art": "stage",
     "title": {
      "zh": "A Midsummer Night’s Dream 仲夏夜之夢",
      "en": "A Midsummer Night’s Dream"
     },
     "desc": {
      "zh": "Harman Hall（610 F St NW）；開演前提早抵達。優惠購票參考：① 35 歲（含）以下：官網選位前在 promo code 欄輸入 35U27，限指定座位區、依餘票，入場者都須符合年齡並帶證件。② Rush：開演前 1 小時只在現場票口賣，$40 起，售完場次不提供，部分座位視線受阻。票口每日 12:00–18:00，202-547-1122。",
      "en": "Harman Hall, 610 F St NW; arrive ahead of the start. Discount options: (1) Ages 35 and under: enter promo code 35U27 on the official site before choosing seats; select zones, subject to availability, and everyone using these tickets must qualify and bring photo ID. (2) Rush: in person at the box office one hour before the show, from $40, not for sold-out shows, some views obstructed. Box office daily 12:00–18:00, 202-547-1122."
     },
     "price": {
      "zh": "35 歲（含）以下約 $39（指定區）／Rush $40 起",
      "en": "Ages 35 and under about $39 (select zones) / rush from $40"
     },
     "tags": [
      "booked"
     ],
     "places": [
      "harman"
     ],
     "links": [
      {
       "label": {
        "zh": "演出資訊",
        "en": "Show information"
       },
       "url": "https://shakespearetheatre.org/events/a-midsummer-nights-dream-26-27/"
      },
      {
       "label": {
        "zh": "35 歲（含）以下優惠",
        "en": "35 and under offer"
       },
       "url": "https://shakespearetheatre.org/tickets-and-events/special-offers/under-35/"
      },
      {
       "label": {
        "zh": "折扣與 Rush",
        "en": "Discounts and rush"
       },
       "url": "https://shakespearetheatre.org/tickets-and-events/special-offers/discount-tickets"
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
    },
    {
     "title": {
      "zh": "OSS 總統地球儀 The President's Globe (1942)",
      "en": "The OSS \"President's Globe\" (1942)"
     },
     "star": true,
     "where": {
      "zh": "Madison Building 地圖部閱覽室 LM B01",
      "en": "Madison Building, Geography & Map Reading Room, LM B01"
     },
     "note": {
      "zh": "二戰期間 OSS 為羅斯福與邱吉爾製作的 50 吋地球儀，閱覽室常設陳列。",
      "en": "The 50-inch wartime globe the OSS made for Roosevelt and Churchill, on permanent display in the reading room."
     }
    },
    {
     "title": {
      "zh": "Great Hall 大廳",
      "en": "The Great Hall"
     },
     "star": true,
     "where": {
      "zh": "Jefferson Building 一樓",
      "en": "Jefferson Building, first floor"
     },
     "note": {
      "zh": "大理石樓梯、穹頂壁畫與馬賽克，整座建築本身就是展品。",
      "en": "Marble staircases, ceiling murals and mosaics; the building itself is the exhibit."
     },
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Flickr_-_USCapitol_-_Great_Hall_of_the_Library_of_Congress.jpg/960px-Flickr_-_USCapitol_-_Great_Hall_of_the_Library_of_Congress.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Flickr_-_USCapitol_-_Great_Hall_of_the_Library_of_Congress.jpg",
      "by": "USCapitol",
      "lic": "Public domain"
     },
     "wiki": "https://en.wikipedia.org/wiki/Thomas_Jefferson_Building",
     "zhWiki": "https://zh.wikipedia.org/wiki/湯馬斯·傑弗遜大樓"
    },
    {
     "title": {
      "zh": "古騰堡聖經 Gutenberg Bible (ca. 1455)",
      "en": "Gutenberg Bible (ca. 1455)"
     },
     "star": true,
     "where": {
      "zh": "Great Hall，一樓常設展",
      "en": "Great Hall, first floor (ongoing)"
     },
     "note": {
      "zh": "國會圖書館收藏的完整羊皮紙本，印刷書時代的起點。",
      "en": "The Library's complete vellum copy, the start of the printed book."
     },
     "wiki": "https://en.wikipedia.org/wiki/Gutenberg_Bible",
     "zhWiki": "https://zh.wikipedia.org/wiki/古腾堡圣经"
    },
    {
     "title": {
      "zh": "主閱覽室 Main Reading Room",
      "en": "Main Reading Room"
     },
     "where": {
      "zh": "觀景台，二樓；開放與否以當日為準",
      "en": "Overlook gallery, second floor; check on the day"
     },
     "note": {
      "zh": "八角形穹頂閱覽室，從觀景台俯瞰，不需進入研究區。",
      "en": "The octagonal domed reading room, seen from the overlook without entering the research area."
     }
    },
    {
     "title": {
      "zh": "傑佛遜藏書室 Thomas Jefferson's Library",
      "en": "Thomas Jefferson's Library"
     },
     "where": {
      "zh": "二樓西南展廳，常設",
      "en": "Southwest Pavilion, second floor (ongoing)"
     },
     "note": {
      "zh": "重建傑佛遜 1815 年售予國會、奠定國會圖書館的 6,487 冊藏書。",
      "en": "A re-creation of the 6,487 volumes Jefferson sold to Congress in 1815, the Library's foundation."
     }
    },
    {
     "title": {
      "zh": "《The Declaration's Promise》特展",
      "en": "The Declaration's Promise: A Revolutionary Idea"
     },
     "where": {
      "zh": "Rubenstein Treasures Gallery，二樓；2026/7/3–2027/7/3",
      "en": "Rubenstein Treasures Gallery, second floor; 3 Jul 2026–3 Jul 2027"
     },
     "note": {
      "zh": "美國建國 250 週年，館藏中人們如何回應《獨立宣言》。",
      "en": "For the 250th anniversary: how Americans have engaged with the Declaration, from the Library's collections."
     }
    },
    {
     "title": {
      "zh": "Kislak 美洲早期展廳；瓦爾德澤米勒地圖 Waldseemüller map (1507)",
      "en": "Kislak gallery of the early Americas; Waldseemüller map (1507)"
     },
     "where": {
      "zh": "二樓北展廳，常設；1507 地圖是否展出未能確認",
      "en": "North Gallery, second floor (ongoing); whether the 1507 map is on view is unconfirmed"
     },
     "note": {
      "zh": "第一張標出「America」的世界地圖，曾長期在此展出；到場確認，沒展出就看數位檔。",
      "en": "The first map to name \"America\", long displayed here; check on site, otherwise view it online."
     },
     "img": {
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Waldseemuller_map_2.jpg/500px-Waldseemuller_map_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "page": "https://commons.wikimedia.org/wiki/File:Waldseemuller_map_2.jpg",
      "by": "Martin Waldseemüller",
      "lic": "Public domain"
     },
     "wiki": "https://en.wikipedia.org/wiki/Waldseemüller_map",
     "zhWiki": "https://zh.wikipedia.org/wiki/瓦尔德泽米勒地图"
    }
   ],
   "weather": {
    "zh": "DC 8／-2°C，大致晴（12/25 預報）",
    "en": "DC 8 / -2°C, mostly sunny (forecast of 25 Dec)"
   }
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
    "zh": "非裔美國歷史與郵政博物館",
    "en": "African American history and the National Postal Museum"
   },
   "stay": "stay-dc",
   "items": [
    {
     "time": {
      "zh": "早上",
      "en": "Morning"
     },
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
     "from": "stay-dc",
     "to": "nmaahc",
     "mode": "bus",
     "bike": {
      "zh": "Capital Bikeshare，約 10–15 分鐘：Pennsylvania Ave 中央自行車道 → 15th St 自行車道，還在 15th St & Constitution Ave NW。一般車約 $3（$1＋每分鐘 $0.15），電動車約 $6（$1＋每分鐘 $0.35）。",
      "en": "Capital Bikeshare, about 10–15 min: Pennsylvania Ave centre bike lanes → 15th St bike lanes; dock at 15th St & Constitution Ave NW. About $3 classic ($1 + $0.15/min), $6 ebike ($1 + $0.35/min)."
     }
    },
    {
     "time": "10:00–14:30",
     "type": "history",
     "art": "history",
     "title": {
      "zh": "NMAAHC 非裔美國人歷史文化博物館",
      "en": "National Museum of African American History and Culture"
     },
     "desc": {
      "zh": "已預約 10:00 入場；先看歷史主展，13:00–14:00 館內午餐後，14:00–14:30 精選一處文化展，14:30 離館前往郵政博物館。此整體時段含午餐及館內步行，無法完整看遍全部樓層。",
      "en": "Booked entry at 10:00. Prioritise the history galleries, lunch inside 13:00–14:00, then one selected cultural gallery 14:00–14:30. Leave at 14:30 for the Postal Museum. This window includes lunch and internal walking; it is not enough for every floor."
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
     ],
     "tags": [
      "booked"
     ]
    },
    {
     "time": "13:00–14:00",
     "type": "food",
     "art": "cafe",
     "title": "Sweet Home Café",
     "desc": {
      "zh": "Soul Food：雞肉、魚、Collard Greens、豆類、地瓜視供應。 館內展區到 café 與回展區各估 5–10 分鐘，已包含在 13:00–14:00；不需離館搭車。",
      "en": "Soul food: chicken, fish, collard greens, beans, sweet potato as available. Allow 5–10 minutes each way between galleries and café within 13:00–14:00; no external trip needed."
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
     "time": "14:30–15:15",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "NMAAHC → National Postal Museum",
      "en": "NMAAHC → National Postal Museum"
     },
     "desc": {
      "zh": "地面公車或叫車前往 Union Station 對面的郵政博物館，預留 45 分鐘含候車、下車步行及入館安檢；為規劃估算，當日查路線與到站時間。",
      "en": "Surface bus or ride to the Postal Museum opposite Union Station. Allow 45 minutes including waiting, final walk and entry/security; this is a planning estimate, so check routes and arrivals that day."
     },
     "from": "nmaahc",
     "to": "postal",
     "mode": "bus"
    },
    {
     "time": "15:15–17:15",
     "type": "history",
     "art": "history",
     "title": {
      "zh": "National Postal Museum 國家郵政博物館",
      "en": "National Postal Museum"
     },
     "desc": {
      "zh": "免費，通常 10:00–17:30 開放；先看 William H. Gross Stamp Gallery，再選郵件運輸、鐵路郵局等展區。預留兩小時，17:15 離館；若交通延誤就縮短參觀，不超過閉館時間。",
      "en": "Free; normally open 10:00–17:30. Start with the William H. Gross Stamp Gallery, then selected mail-transport and railway post-office exhibits. Allow two hours and leave at 17:15; shorten the visit if transport runs late."
     },
     "price": {
      "zh": "免費",
      "en": "Free"
     },
     "places": [
      "postal"
     ],
     "links": [
      {
       "label": {
        "zh": "參觀資訊",
        "en": "Visitor information"
       },
       "url": "https://postalmuseum.si.edu/plan-your-visit"
      },
      {
       "label": {
        "zh": "展覽",
        "en": "Exhibitions"
       },
       "url": "https://postalmuseum.si.edu/current-exhibitions"
      }
     ]
    },
    {
     "time": "17:15–17:45",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "郵政博物館 → Penn Quarter 晚餐",
      "en": "Postal Museum → Penn Quarter dinner"
     },
     "desc": {
      "zh": "地面公車或叫車，預留 30 分鐘含候車及下車步行；餐廳仍待選。若選擇步行，預留約 25–35 分鐘，晚餐可略延後。",
      "en": "Surface bus or ride; allow 30 minutes including waiting and the final walk. Restaurant pending. Walking may take about 25–35 minutes, so dinner can start slightly later."
     },
     "from": "postal",
     "to": "pqdinner",
     "mode": "bus"
    },
    {
     "time": "17:45–18:45",
     "type": "food",
     "art": "restaurant",
     "places": [
      "pqdinner"
     ],
     "title": {
      "zh": "Penn Quarter 晚餐",
      "en": "Dinner in Penn Quarter"
     },
     "desc": {
      "zh": "附近簡餐，餐廳待選；保留一小時用餐及結帳，之後返回住宿。",
      "en": "Simple nearby dinner; restaurant pending. Allow an hour for eating and payment, then return to the lodging."
     },
     "price": {
      "zh": "原預留約 $15–25，稅小費另計",
      "en": "Original allowance about $15–25 before tax/tip"
     }
    },
    {
     "time": {
      "zh": "傍晚",
      "en": "Early evening"
     },
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "晚餐後返回 Chinatown",
      "en": "Return to Chinatown after dinner"
     },
     "desc": {
      "zh": "搭地面公車或叫車回 Chinatown，預留 30 分鐘含候車及步行；晚間休息。",
      "en": "Surface bus or ride back to Chinatown; allow 30 minutes including waiting and walking, then rest."
     },
     "from": "pqdinner",
     "to": "stay-dc",
     "mode": "bus"
    },
    {
     "time": {
      "zh": "晚上",
      "en": "Evening"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "住宿附近 → Safeway",
      "en": "Lodging area → Safeway"
     },
     "desc": {
      "zh": "步行與路口等候時間為規劃估算，依當日入口及天候調整。",
      "en": "Planning allowance for walking and crossings; adjust for the actual entrance and weather."
     },
     "from": "stay-dc",
     "to": "dc_safeway",
     "mode": "walk"
    },
    {
     "time": "19:30–20:00",
     "type": "food",
     "art": "cafe",
     "title": {
      "zh": "只採買換城所需食品",
      "en": "Buy only what the travel day needs"
     },
     "desc": {
      "zh": "提前採買 1/1 火車便餐與早餐，以常溫、不易腐壞食物為主；12/31 晚上已排爵士與午夜煙火，不再依賴跨年夜採買。出發前確認 12/30 店家營業時間。",
      "en": "Buy shelf-stable food for the 1/1 train meal and breakfast in advance. Jazz and midnight fireworks are booked/planned for 12/31, so do not rely on shopping that evening. Confirm 12/30 store hours before leaving."
     },
     "price": {
      "zh": "約 $10–20",
      "en": "About $10–20"
     },
     "places": [
      "dc_safeway"
     ]
    },
    {
     "time": {
      "zh": "晚上",
      "en": "Evening"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Safeway → 返回住宿",
      "en": "Safeway → lodging"
     },
     "desc": {
      "zh": "步行與路口等候時間為規劃估算，依當日入口及天候調整。",
      "en": "Planning allowance for walking and crossings; adjust for the actual entrance and weather."
     },
     "from": "dc_safeway",
     "to": "stay-dc",
     "mode": "walk"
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
      "zh": "從藍調、爵士到搖滾與嘻哈的跨地域傳播。",
      "en": "Blues, jazz, rock and hip-hop spreading across regions."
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
    },
    {
     "title": {
      "zh": "William H. Gross Stamp Gallery 與郵件運輸",
      "en": "William H. Gross Stamp Gallery and mail transport"
     },
     "where": {
      "zh": "National Postal Museum，依館內地圖",
      "en": "National Postal Museum; follow the museum map"
     },
     "note": {
      "zh": "用郵票看國家、地理與歷史，再選鐵路郵局與郵件運輸展；兩小時以重點參觀為主。",
      "en": "Explore countries, geography and history through stamps, then selected railway post-office and mail-transport exhibits; focus on highlights in the two-hour visit."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/National_Postal_Museum"
    }
   ],
   "weather": {
    "zh": "DC 7／-3°C，大致晴（12/25 預報）",
    "en": "DC 7 / -3°C, mostly sunny (forecast of 25 Dec)"
   }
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
    "zh": "探險、白宮、爵士與跨年煙火",
    "en": "Exploration, the White House, jazz and New Year’s fireworks"
   },
   "stay": "stay-dc",
   "items": [
    {
     "time": {
      "zh": "早上",
      "en": "Morning"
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
     "from": "stay-dc",
     "to": "natgeo",
     "mode": "bus",
     "bike": {
      "zh": "Capital Bikeshare，約 10–15 分鐘：走 M St 自行車道，還在 17th St & Rhode Island Ave NW。一般車約 $3（$1＋每分鐘 $0.15），電動車約 $6（$1＋每分鐘 $0.35）。",
      "en": "Capital Bikeshare, about 10–15 min via the M St bike lane; dock at 17th St & Rhode Island Ave NW. About $3 classic ($1 + $0.15/min), $6 ebike ($1 + $0.35/min)."
     }
    },
    {
     "time": "09:00–12:15",
     "type": "maps",
     "art": "maps",
     "title": "National Geographic Museum of Exploration",
     "desc": {
      "zh": "Geoverse 沉浸式地景、Archives、Photo Ark、雜誌與攝影。 此為整體參觀時段，已包含下列午餐／休息及館內步行，不是全程連續看展。",
      "en": "Geoverse immersive landscapes, the Archives, Photo Ark, magazines and photography. This overall visit window includes the lunch/rest and internal walks below; it is not continuous gallery time."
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
     ],
     "tags": [
      "booked"
     ]
    },
    {
     "time": "12:15–13:30",
     "type": "food",
     "art": "restaurant",
     "title": "Explorers Eatery / Falafel Inc.",
     "desc": {
      "zh": "越南風味輪替米粉或飯碗、雞肉豆腐及蔬菜；平價沙拉碗備案。 主方案館內吃：展區到餐廳估 5–10 分鐘，含在午餐時段。館外 Falafel Inc 改明確指定 GW 分店（2000 Pennsylvania Ave NW），不再使用原本未核實的附近座標；替代安排：12:15–12:40 步行、12:40–13:15 吃飯、13:15–13:45 步行直接到 People’s House，不能再走回 NatGeo 的主路線。",
      "en": "Rotating Vietnamese-style noodle or rice bowls with chicken, tofu and vegetables; budget salad bowl as backup. Main plan inside: allow 5–10 minutes to the eatery within lunch. Outside alternative is the confirmed GW Falafel Inc at 2000 Pennsylvania Ave NW, replacing the unverified nearby map point: walk 12:15–12:40, eat 12:40–13:15, then walk directly to People’s House 13:15–13:45; do not return to NatGeo."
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
     ],
     "tags": [
      "booked"
     ]
    },
    {
     "time": "16:00–16:15",
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "People’s House → Old Ebbitt Grill",
      "en": "People’s House → Old Ebbitt Grill"
     },
     "desc": {
      "zh": "參觀結束後直接步行至 675 15th St NW，預留約 10–15 分鐘含過街及找入口；不先回住宿。",
      "en": "After the visit, walk directly to 675 15th St NW. Allow about 10–15 minutes including crossings and finding the entrance; do not return to the lodging first."
     },
     "from": "peoples",
     "to": "ebbitt",
     "mode": "walk"
    },
    {
     "time": {
      "zh": "約 16:15 到店候位；入座後約 90 分鐘",
      "en": "Join the walk-in queue around 16:15; about 90 minutes once seated"
     },
     "type": "food",
     "art": "restaurant",
     "places": [
      "ebbitt"
     ],
     "title": "Old Ebbitt Grill",
     "desc": {
      "zh": "12/31 提早晚餐現場候位，未訂位，不保證 16:15 入座。可詢問吧台是否供應完整晚餐菜單及有無空位；先問等候時間。入座後保留約 90 分鐘點餐、用餐與結帳；若候位過久，可改附近簡餐。主餐參考：烤雞肉穀物沙拉 $25.99、鮭魚 $29.99、單份蟹餅 $30.99；價格依當日菜單。 跨年夜可能較忙，提前到店也不保證較短候位。 今晚有 20:30 爵士場，18:15 前需結帳離店；若 16:45 仍未入座，改附近簡餐，保留步行到地鐵站、搭黃線前往 Alexandria 及報到時間。",
      "en": "Walk-in dinner on 12/31, no reservation; 16:15 seating is not guaranteed. Ask about a seat at the bar and whether the full dinner menu is available; check the wait before joining. Allow about 90 minutes after seating for ordering, eating and payment. If the wait is too long, switch to a nearby simple dinner. Menu references: chicken and farro salad $25.99, salmon $29.99, single crab cake $30.99; use the current menu. New Year’s Eve demand may be high; earlier arrival does not guarantee a shorter wait. Jazz at 20:30 is booked tonight: pay and leave by 18:15. If not seated by 16:45, switch to a nearby quick meal to preserve walking, Yellow Line travel and check-in time for Alexandria."
     },
     "price": {
      "zh": "預留約 $35–45／人，含稅小費估算、不含酒",
      "en": "Budget about $35–45 per person incl. estimated tax/tip, no alcohol"
     },
     "links": [
      {
       "label": {
        "zh": "地址與供餐資訊",
        "en": "Location and service"
       },
       "url": "https://www.ebbitt.com/location/old-ebbitt-grill/"
      },
      {
       "label": {
        "zh": "菜單",
        "en": "Menu"
       },
       "url": "https://www.ebbitt.com/menu/starters/"
      }
     ]
    },
    {
     "time": "18:15–18:40",
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Old Ebbitt Grill → Gallery Pl–Chinatown 站",
      "en": "Old Ebbitt Grill → Gallery Pl–Chinatown station"
     },
     "desc": {
      "zh": "從餐廳步行至 Gallery Pl–Chinatown，預留 25 分鐘含過街與進站；搭黃線，不需轉乘。",
      "en": "Walk to Gallery Pl–Chinatown; allow 25 minutes for crossings and entering the station. Take the Yellow Line with no transfer."
     },
     "from": "ebbitt",
     "to": "gallery_metro",
     "mode": "walk"
    },
    {
     "time": "18:40–19:20",
     "type": "transit",
     "art": "train",
     "title": {
      "zh": "黃線：Gallery Pl–Chinatown → King St–Old Town",
      "en": "Yellow Line: Gallery Pl–Chinatown → King St–Old Town"
     },
     "desc": {
      "zh": "搭往 Huntington 方向黃線，King St–Old Town 下車；預留 40 分鐘含候車與出站，依當日班次調整。使用 SmarTrip 儲值支付，七日公車票不包含地鐵；此趟在 20:00 前，先按正常車資準備。",
      "en": "Take a southbound Yellow Line train toward Huntington to King St–Old Town. Allow 40 minutes including waiting and exit; check the actual service. Pay with stored value on SmarTrip; the regional bus pass does not cover Metrorail. This trip is before 20:00, so budget the normal fare."
     },
     "from": "gallery_metro",
     "to": "king_metro",
     "mode": "metro",
     "price": {
      "zh": "地鐵車資另計",
      "en": "Rail fare extra"
     }
    },
    {
     "time": "19:20–19:45",
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "King St–Old Town 站 → The Lyceum",
      "en": "King St–Old Town station → The Lyceum"
     },
     "desc": {
      "zh": "沿 King St 往 Old Town、轉至 201 S Washington St，步行預留 25 分鐘。若等候不久，可搭免費 King Street Trolley 往市中心再步行；20:00 左右到場報到，不依賴 Trolley 一定有位。",
      "en": "Walk along King St toward Old Town to 201 S Washington St; allow 25 minutes. If the wait is short, the free King Street Trolley can replace part of the walk. Aim to check in around 20:00; trolley seating is not guaranteed."
     },
     "from": "king_metro",
     "to": "lyceum",
     "mode": "walk"
    },
    {
     "time": "19:45–20:15",
     "type": "history",
     "art": "history",
     "title": {
      "zh": "The Lyceum 報到、等候入座",
      "en": "The Lyceum check-in and seating"
     },
     "desc": {
      "zh": "出示 20:30 爵士票，提早到場依工作人員安排入座；以票面報到及座位規則為準，不假設可以提早進場。",
      "en": "Show the booked 20:30 jazz ticket and arrive early for seating according to staff instructions. Follow the ticket’s check-in/seating rules; early entry is not assumed."
     },
     "places": [
      "lyceum"
     ]
    },
    {
     "time": "20:30–21:30",
     "type": "stage",
     "art": "concert",
     "title": {
      "zh": "First Night Alexandria：Common Ground Band 爵士場",
      "en": "First Night Alexandria: Common Ground Band"
     },
     "desc": {
      "zh": "The Lyceum（201 S Washington St）；爵士標準曲與當代曲風。演出後留在 Old Town，午夜看煙火再回 DC。",
      "en": "The Lyceum, 201 S Washington St. Jazz standards and contemporary influences. Remain in Old Town afterward for midnight fireworks before returning to DC."
     },
     "tags": [
      "booked"
     ],
     "places": [
      "lyceum"
     ],
     "links": [
      {
       "label": {
        "zh": "節目表",
        "en": "Schedule"
       },
       "url": "https://www.firstnightalexandria.org/schedule"
      }
     ]
    },
    {
     "time": "21:30–23:15",
     "type": "food",
     "art": "cafe",
     "title": {
      "zh": "Old Town 室內休息／熱飲（店家待確認）",
      "en": "Indoor rest / warm drink in Old Town (venue pending)"
     },
     "desc": {
      "zh": "演出結束到午夜仍有約 2.5 小時；預留附近步行各約 5–15 分鐘及坐下休息時間，先找已確認當晚營業且有座位的店，餐飲另付。不假設 Lyceum 演出後仍可留館，也不保證附近店家有位；買票後需確認休息地點，避免整段在戶外站等。",
      "en": "There are about 2.5 hours until midnight. Allow roughly 5–15 minutes each way to a nearby venue and time to sit indoors; confirm holiday hours and a seat in advance, with refreshments extra. Do not assume the Lyceum stays open after the performance or that nearby seats will be available; confirm a rest location rather than standing outside throughout."
     },
     "places": [
      "oldtown_rest"
     ],
     "price": {
      "zh": "另計，店家未定",
      "en": "Extra; venue pending"
     }
    },
    {
     "time": "23:15–23:35",
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Old Town 休息處 → Waterfront Park",
      "en": "Old Town rest stop → Waterfront Park"
     },
     "desc": {
      "zh": "由實際休息店家前往 Waterfront Park（1 Prince St）；先預留 20 分鐘步行與人潮緩衝。選店後核對路線，若距離較遠需提早離開。",
      "en": "From the selected rest venue to Waterfront Park, 1 Prince St. Allow 20 minutes for walking and crowds; recheck once the rest venue is chosen and leave earlier if farther away."
     },
     "from": "oldtown_rest",
     "to": "alx_waterfront",
     "mode": "walk"
    },
    {
     "time": {
      "zh": "23:35 起候場；1/1 00:00 煙火",
      "en": "From 23:35; fireworks at 00:00 on 1/1"
     },
     "type": "history",
     "art": "history",
     "title": {
      "zh": "Alexandria 午夜跨年煙火",
      "en": "Alexandria midnight New Year’s fireworks"
     },
     "desc": {
      "zh": "已決定看午夜場，非 20:00 早場。河岸公共觀賞，免費；煙火實際長度依主辦方，現場不保證座位，需短時間站立。觀賞區、天候與臨時調整依市政府公告。",
      "en": "The midnight show is selected, not the 20:00 early show. Free public waterfront viewing. Fireworks duration follows the organiser; seating is not guaranteed and some standing is expected. Follow city updates for viewing areas, weather and changes."
     },
     "price": {
      "zh": "免費",
      "en": "Free"
     },
     "places": [
      "alx_waterfront"
     ],
     "links": [
      {
       "label": {
        "zh": "官方煙火公告",
        "en": "Official fireworks information"
       },
       "url": "https://alexandriava.gov/Holidays"
      }
     ]
    },
    {
     "time": {
      "zh": "1/1 煙火結束後即出發；目標 00:45–01:00 前抵站",
      "en": "Leave immediately after the fireworks; target station arrival by 00:45–01:00"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Waterfront Park → King St–Old Town 地鐵站",
      "en": "Waterfront Park → King St–Old Town station"
     },
     "desc": {
      "zh": "沿 King St 向西回車站，預留 30–40 分鐘以上含人潮；不繼續逗留至 01:30。King Street Trolley 平常 23:00 結束，未確認跨年延長，不作午夜接駁。",
      "en": "Walk west along King St to the station; allow 30–40+ minutes with crowds and do not linger until 01:30. The King Street Trolley normally ends at 23:00; an NYE extension is unconfirmed, so do not rely on it after midnight."
     },
     "from": "alx_waterfront",
     "to": "king_metro",
     "mode": "walk"
    },
    {
     "time": {
      "zh": "1/1 約 01:00 前候車；依當日北向末班時間",
      "en": "Wait for a train by about 01:00 on 1/1; check the northbound last train"
     },
     "type": "transit",
     "art": "train",
     "title": {
      "zh": "黃線北向：King St–Old Town → Gallery Pl–Chinatown",
      "en": "Yellow Line northbound: King St–Old Town → Gallery Pl–Chinatown"
     },
     "desc": {
      "zh": "搭黃線北向，確認列車停 Gallery Pl–Chinatown，不搭往 Huntington 的南向車。WMATA 公布 12/31 系統營運 05:00–翌日 02:00，但各站各方向末班車不同；出發前用 WMATA Trip Planner 指定 1/1 00:45 左右查詢，不把 02:00 當成 King St 可上車時間。先保留 SmarTrip 餘額；今年免費時段尚未以當年官方公告確認，不直接沿用去年優惠。",
      "en": "Take a northbound Yellow Line train serving Gallery Pl–Chinatown, not a southbound Huntington train. WMATA lists system hours of 05:00–02:00 for NYE, but last departures vary by station/direction. Before leaving, query WMATA Trip Planner for around 00:45 on 1/1; 02:00 is not an assumed King St boarding deadline. Keep stored value on SmarTrip; no current-year official free-fare notice was verified, so do not reuse last year’s offer."
     },
     "from": "king_metro",
     "to": "gallery_metro",
     "mode": "metro",
     "price": {
      "zh": "車資待確認",
      "en": "Fare to confirm"
     },
     "links": [
      {
       "label": "WMATA NYE hours",
       "url": "https://www.wmata.com/events/new-year-s-eve-2026.html"
      },
      {
       "label": "King St station",
       "url": "https://www.wmata.com/ridertools/station/king-st-old-town"
      }
     ]
    },
    {
     "time": {
      "zh": "晚上",
      "en": "Evening"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Gallery Pl–Chinatown → 返回住宿",
      "en": "Gallery Pl–Chinatown → lodging"
     },
     "desc": {
      "zh": "出站後沿主要道路步行回住宿，預留 10–15 分鐘；地鐵臨時停駛或錯過末班時才改叫車。",
      "en": "After exiting, walk back to the lodging on main streets; allow 10–15 minutes. Use ride-hail only if service is disrupted or the last train is missed."
     },
     "from": "gallery_metro",
     "to": "stay-dc",
     "mode": "walk"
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
   ],
   "weather": {
    "zh": "DC 7／-2°C，大致晴（12/25 預報）",
    "en": "DC 7 / -2°C, mostly sunny (forecast of 25 Dec)"
   }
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
    "zh": "元旦前往費城，晚上看 Tommy",
    "en": "New Year's Day to Philadelphia; Tommy at night"
   },
   "stay": "stay-phl",
   "items": [
    {
     "time": {
      "zh": "早上",
      "en": "Morning"
     },
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 Washington Union Station",
      "en": "To Washington Union Station"
     },
     "desc": {
      "zh": "步行約 20–30 分鐘，或搭 D20／叫車；Amtrak 建議至少提前 30 分鐘抵站。",
      "en": "About 20–30 minutes on foot, or bus D20 / a ride; Amtrak recommends arriving at least 30 minutes early."
     },
     "from": "stay-dc",
     "to": "union_dc",
     "mode": "walk"
    },
    {
     "time": {
      "zh": "約 12:00–14:00",
      "en": "Approx. 12:00–14:00"
     },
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
     "time": {
      "zh": "下午",
      "en": "Afternoon"
     },
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "30th Street → Old City（叫車）",
      "en": "30th Street → Old City (ride)"
     },
     "desc": {
      "zh": "Mummers Parade 僅列參考，不排固定觀賞時段，也不為遊行提早離開華盛頓。遊行約 9:00–19:00，路線在 Broad St（City Hall 至 Washington Ave）；跨 Broad St 的公車（含 21）會改道。抵達後直接叫車前往住宿，路線避開封路；出發前查 SEPTA 改道公告。",
      "en": "The Mummers Parade is reference only, with no scheduled viewing or earlier departure from DC. It runs roughly 09:00–19:00 on Broad St from City Hall to Washington Ave; buses crossing Broad St, including route 21, are diverted. Take a ride to the lodging after arrival, avoiding closures; check SEPTA alerts before traveling."
     },
     "from": "30th",
     "to": "stay-phl",
     "mode": "car",
     "links": [
      {
       "label": {
        "zh": "SEPTA 改道",
        "en": "SEPTA detours"
       },
       "url": "https://www.septa.org/alerts/"
      }
     ]
    },
    {
     "time": {
      "zh": "入住",
      "en": "Check-in"
     },
     "type": "stay",
     "art": "stay",
     "title": {
      "zh": "住宿 · 費城 Old City",
      "en": "Stay · Old City, Philadelphia"
     },
     "desc": {
      "zh": "入住 · 3 夜（1/1–1/4）。",
      "en": "Check-in · 3 nights (1/1–1/4)."
     },
     "tags": [
      "booked"
     ],
     "places": [
      "stay-phl"
     ]
    },
    {
     "time": {
      "zh": "下午",
      "en": "Afternoon"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Old City → Chinatown 晚餐",
      "en": "Old City → Chinatown dinner"
     },
     "desc": {
      "zh": "步行估 20–30 分鐘；Heng Feng 與 Vietnam 為附近二擇一，到店依元旦營業及遊行改道調整。",
      "en": "Allow 20–30 minutes on foot; choose Heng Feng or Vietnam nearby based on New Year’s Day opening and parade access."
     },
     "from": "stay-phl",
     "to": "vietnamrest",
     "mode": "walk"
    },
    {
     "time": {
      "zh": "約 17:00–18:00",
      "en": "Approx. 17:00–18:00"
     },
     "type": "food",
     "art": "restaurant",
     "title": "Heng Feng / Vietnam Restaurant",
     "desc": {
      "zh": "紅燒牛肉麵、烤雞米粉或河粉，加青菜。依元旦營業；要看 Tommy 就約 18:00 前吃完。",
      "en": "Braised beef noodles, grilled-chicken vermicelli or pho, with greens. Check New Year's hours; finish by approx. 18:00 for Tommy."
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
    },
    {
     "time": {
      "zh": "約 18:00–18:30",
      "en": "Approx. 18:00–18:30"
     },
     "type": "transit",
     "art": "walk",
     "title": "Chinatown → Film Society Center",
     "desc": {
      "zh": "步行約 15 分鐘到 1412 Chestnut St（Broad St 西側）。遊行預計 19:00 才結束，過 Broad St 可能要繞到開放路口，所以提早出發。",
      "en": "About 15 minutes on foot to 1412 Chestnut St, west of Broad St. The parade runs until about 19:00, so crossing Broad may need a detour to an open crossing — leave early."
     },
     "from": "vietnamrest",
     "to": "pfscenter",
     "mode": "walk",
     "tags": [
      "optional"
     ]
    },
    {
     "time": "19:00–21:00",
     "type": "stage",
     "art": "stage",
     "title": {
      "zh": "Tommy 衝破黑暗谷（1975）",
      "en": "Tommy (1975)"
     },
     "desc": {
      "zh": "Philadelphia Film Society Ken Russell 導演系列，4K 放映，片長 111 分鐘。The Who 搖滾歌劇改編，Roger Daltrey、Ann-Margret、Oliver Reed 主演。",
      "en": "Philadelphia Film Society's Ken Russell series, shown in 4K, 111 min. Ken Russell's film of The Who's rock opera with Roger Daltrey, Ann-Margret and Oliver Reed."
     },
     "price": {
      "zh": "學生 $12（需學生證）／一般 $14；線上另加 $2",
      "en": "Student $12 (ID) / adult $14; $2 online fee"
     },
     "tags": [
      "optional"
     ],
     "places": [
      "pfscenter"
     ],
     "links": [
      {
       "label": {
        "zh": "場次資訊",
        "en": "Listing"
       },
       "url": "https://filmadelphia.org/movies/tommy/"
      },
      {
       "label": {
        "zh": "購票",
        "en": "Tickets"
       },
       "url": "https://prod5.agileticketing.net/websales/pages/ticketsearchcriteria.aspx?evtinfo=674445"
      }
     ]
    },
    {
     "time": {
      "zh": "晚上",
      "en": "Evening"
     },
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "返回 Old City",
      "en": "Back to Old City"
     },
     "desc": {
      "zh": "步行約 25 分鐘或叫車；夜深風雪就叫車。",
      "en": "About a 25-minute walk or a ride; take a ride if late or snowy."
     },
     "from": "pfscenter",
     "to": "stay-phl",
     "mode": "bus",
     "tags": [
      "optional"
     ]
    }
   ],
   "weather": {
    "zh": "費城 5／-1°C，多雲，可能有零星毛毛雨（12/25 趨勢預報，出發前再查）",
    "en": "Philadelphia 5 / -1°C, cloudy, perhaps a little drizzle (long-range outlook of 25 Dec; check again)"
   }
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
    "zh": "向日葵、杜象、圓舞曲與冰雪奇緣",
    "en": "Sunflowers, Duchamp, waltzes and Frozen"
   },
   "stay": "stay-phl",
   "items": [
    {
     "time": {
      "zh": "早上",
      "en": "Morning"
     },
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
     "from": "stay-phl",
     "to": "pma",
     "mode": "bus"
    },
    {
     "time": "10:00–13:00",
     "type": "art",
     "art": "art",
     "title": "Philadelphia Museum of Art + Duchamp",
     "desc": {
      "zh": "上午印象派，12:00–13:00 杜象導覽。",
      "en": "Impressionists in the morning, Duchamp tour 12:00–13:00."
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
     ],
     "tags": [
      "booked"
     ]
    },
    {
     "time": "13:00–13:20",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "PMA → Kimmel Center（叫車）",
      "en": "PMA → Kimmel Center (ride)"
     },
     "desc": {
      "zh": "12:50 先在 App 叫車到 West Entrance，13:00 導覽一結束就上車，約 15 分鐘。",
      "en": "Book the ride to the West Entrance at 12:50 and leave as soon as the tour ends at 13:00; about 15 minutes."
     },
     "from": "pma",
     "to": "marian",
     "mode": "car"
    },
    {
     "time": "13:20–13:45",
     "type": "food",
     "art": "cafe",
     "title": {
      "zh": "自備乾糧",
      "en": "Packed lunch"
     },
     "desc": {
      "zh": "在 Kimmel Center 大廳吃自備乾糧，13:50 前入座。 找可飲食區、取餐及走到演出廳預留 5–10 分鐘；依館方允許的用餐區，不在觀眾席吃。",
      "en": "Eat a packed snack in the Kimmel Center lobby; be seated by 13:50. Allow 5–10 minutes for an approved eating area and reaching the auditorium; do not eat in the seats."
     },
     "places": [
      "marian"
     ],
     "links": []
    },
    {
     "time": "14:00–15:50",
     "type": "stage",
     "art": "concert",
     "title": {
      "zh": "Wonderful Waltzes 費城交響樂團",
      "en": "The Philadelphia Orchestra: Wonderful Waltzes"
     },
     "desc": {
      "zh": "Marian Anderson Hall（Kimmel Center），指揮 Sarah Aldana，約 1 小時 50 分。Strauss 家族新年風格曲目：〈Voices of Spring〉、〈藍色多瑙河〉、《蝙蝠》序曲、〈Radetzky 進行曲〉、Suppé〈Light Cavalry〉序曲、Waldteufel〈España〉與〈溜冰者〉圓舞曲。",
      "en": "Marian Anderson Hall, Kimmel Center; Sarah Aldana conducts; about 1 h 50 min. A Strauss-family New Year programme: Voices of Spring, The Blue Danube, the Die Fledermaus overture, the Radetzky March, Suppé's Light Cavalry Overture and Waldteufel's España and Skaters' waltzes."
     },
     "price": {
      "zh": "Community Rush $29（12/28 起查）；Young Friends（21–40 歲）$29 起；一般票約 $40 起",
      "en": "Community Rush $29 (check from 28 Dec); Young Friends (ages 21–40) from $29; regular from about $40"
     },
     "places": [
      "marian"
     ],
     "links": [
      {
       "label": {
        "zh": "官方票",
        "en": "Tickets"
       },
       "url": "https://philorch.ensembleartsphilly.org/tickets-and-events/2026-27-season/wonderful-waltzes"
      },
      {
       "label": {
        "zh": "Community Rush",
        "en": "Community Rush"
       },
       "url": "https://www.ensembleartsphilly.org/tickets-and-events/ways-to-save/community-rush"
      }
     ]
    },
    {
     "time": "15:50–16:45",
     "type": "transit",
     "art": "walk",
     "title": "Kimmel Center → Walnut Street Theatre",
     "desc": {
      "zh": "步行約 10 分鐘，中途可在 Washington Square 散步休息；16:45 到劇院票口。",
      "en": "About 10 minutes on foot, with time for a walk around Washington Square; reach the box office by 16:45."
     },
     "from": "marian",
     "to": "walnut",
     "mode": "walk"
    },
    {
     "time": "16:45–17:05",
     "type": "stage",
     "art": "stage",
     "title": {
      "zh": "Frozen Rush（Walnut Street Theatre 票口）",
      "en": "Frozen rush (Walnut Street Theatre box office)"
     },
     "desc": {
      "zh": "僅在尚未買票時處理：17:00 起查 RUSH $40，可在票口或線上輸入 Unlock Code RUSH 購買，依餘票。若已拿到 DAY／一般票，跳過此項；拿票後再去吃飯。",
      "en": "Only if still without tickets: from 17:00, check $40 RUSH at the box office or online using Unlock Code RUSH, subject to availability. Skip if DAY or regular tickets are already secured; then go to dinner."
     },
     "price": {
      "zh": "RUSH $40／DAY $55",
      "en": "Rush $40 / DAY $55"
     },
     "places": [
      "walnut"
     ],
     "tags": [
      "optional"
     ],
     "links": [
      {
       "label": {
        "zh": "折扣",
        "en": "Discounts"
       },
       "url": "https://www.walnutstreettheatre.org/visit/discounts.php"
      }
     ]
    },
    {
     "time": "17:05–17:10",
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Walnut Street Theatre → Buca D’oro",
      "en": "Walnut Street Theatre → Buca D’oro"
     },
     "desc": {
      "zh": "步行估 3–5 分鐘；若已買 Frozen DAY 票，略過 Rush 等候即可提早散步，不必重買票。",
      "en": "About 3–5 minutes on foot; with DAY tickets, skip the rush queue and take a relaxed walk instead."
     },
     "from": "walnut",
     "to": "bucadoro",
     "mode": "walk"
    },
    {
     "time": "17:10–18:30",
     "type": "food",
     "art": "restaurant",
     "title": "Buca D'oro Ristorante",
     "desc": {
      "zh": "711 Locust St，從劇院步行約 3 分鐘。義大利菜，週六 17:00 開始供應晚餐，建議訂位。18:30 結帳。",
      "en": "711 Locust St, about 3 minutes from the theatre. Italian; dinner from 17:00 on Saturdays, booking advised. Pay by 18:30."
     },
     "price": {
      "zh": "約 $30 以下（OpenTable 價位）",
      "en": "About $30 and under (OpenTable range)"
     },
     "places": [
      "bucadoro"
     ],
     "links": [
      {
       "label": {
        "zh": "訂位",
        "en": "Reserve"
       },
       "url": "https://www.opentable.com/r/buca-doro-ristorante-philadelphia"
      }
     ]
    },
    {
     "time": "18:30–18:45",
     "type": "transit",
     "art": "walk",
     "title": "Buca D'oro → Walnut Street Theatre",
     "desc": {
      "zh": "步行約 5 分鐘，18:45 前入場。",
      "en": "About a 5-minute walk; be seated by 18:45."
     },
     "from": "bucadoro",
     "to": "walnut",
     "mode": "walk"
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
      "zh": "Walnut Street Theatre。DAY／RUSH 依餘票；Under 40 優惠不適用本場。",
      "en": "Walnut Street Theatre. Day-of / rush subject to availability; the Under 40 offer does not cover this date."
     },
     "price": {
      "zh": "RUSH $40／DAY $55",
      "en": "Rush $40 / DAY $55"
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
      "zh": "現成物、命名與機構的關係；玻璃的透明性及迷你作品檔案，導覽時一併看。",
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
    }
   ],
   "weather": {
    "zh": "費城 3／-2°C，晴，體感最低約 -8°C，注意保暖（12/25 趨勢預報，出發前再查）",
    "en": "Philadelphia 3 / -2°C, clear, feels as low as -8°C; dress warmly (long-range outlook of 25 Dec; check again)"
   }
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
   "stay": "stay-phl",
   "items": [
    {
     "time": {
      "zh": "早上",
      "en": "Morning"
     },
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
     "from": "stay-phl",
     "to": "barnes",
     "mode": "bus",
     "bike": {
      "zh": "Indego，約 20–25 分鐘：Pine St 自行車道西行 → 22nd St 一帶北行，還在 Barnes Foundation 站（館旁）。一般車單次約 $4.50／30 分鐘，價格以 App 為準。",
      "en": "Indego, about 20–25 min: Pine St bike lane west, then north around 22nd St; dock at the Barnes Foundation station beside the museum. About $4.50 per 30-min classic ride; confirm in the app."
     }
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
      "zh": "雷諾瓦、塞尚、馬蒂斯《生命之樂》與收藏式陳列。12/30 10:00 ET 免費票開放。無 STOMP 可延長參觀。 此為整體參觀時段，已包含下列午餐／休息及館內步行，不是全程連續看展。",
      "en": "Renoir, Cézanne, Matisse's Le Bonheur de vivre and the ensemble hangs. Free tickets release 12/30 at 10:00 ET. Stay longer if no STOMP. This overall visit window includes the lunch/rest and internal walks below; it is not continuous gallery time."
     },
     "price": {
      "zh": "1/3 免費，12/30 10:00 登記；平日學生 $5／一般 $30",
      "en": "Free on 1/3, register 12/30 10:00; other days student $5 / adult $30"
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
     "time": "12:00–12:20",
     "type": "food",
     "art": "cafe",
     "title": {
      "zh": "自備簡餐（STOMP 前）",
      "en": "Packed lunch before STOMP"
     },
     "desc": {
      "zh": "自備三明治／常溫便餐；含 5 分鐘走到允許飲食的館外或指定區域，不另找餐廳。無 STOMP 票可改悠閒午餐並延長 Barnes。",
      "en": "Packed sandwich or shelf-stable meal; allow five minutes to reach an approved eating area. Do not search for a restaurant. Without STOMP tickets, take a relaxed lunch and stay longer at the Barnes."
     },
     "places": [
      "barnes"
     ]
    },
    {
     "time": "12:20–12:45",
     "type": "transit",
     "art": "bus",
     "title": "Barnes → Miller Theater",
     "desc": {
      "zh": "午餐後叫車，預留 25 分鐘含候車與下車步行；12:45 到 Miller Theater，留 15 分鐘驗票。若改公車／步行，需提早結束 Barnes，不能 13:00 才抵達。",
      "en": "After lunch, allow 25 minutes for a ride, pickup and the final walk; reach Miller Theater by 12:45 for 15 minutes of entry time. Bus/walking requires leaving the Barnes earlier; do not arrive only at 13:00."
     },
     "from": "barnes",
     "to": "miller",
     "mode": "car"
    },
    {
     "time": "13:00–14:45",
     "type": "stage",
     "art": "drums",
     "title": "STOMP",
     "desc": {
      "zh": "Miller Theater，無中場。12/28 查 Community Rush；現場 Rush 1/3 11:00 起；若有票提早進場。",
      "en": "Miller Theater, no intermission. Check Community Rush on 12/28; in-person rush from 11:00 on 1/3; arrive early if you have tickets."
     },
     "price": {
      "zh": "Rush 平均 $46；SEPTA 優惠後 $58",
      "en": "Rush averages $46; $58 with SEPTA discount"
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
     "time": "16:50–17:30",
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Miller Theater → Chinatown 晚餐",
      "en": "Miller Theater → Chinatown dinner"
     },
     "desc": {
      "zh": "直接從劇院區出發步行估 25–35 分鐘，留 40 分鐘；若先回 Old City 休息，改從住宿提早出發，勿兩段都走。",
      "en": "Direct walk from the theatre area is estimated at 25–35 minutes; allow 40. If resting in Old City first, leave from the lodging instead, not both origins."
     },
     "from": "miller",
     "to": "vietnamrest",
     "mode": "walk",
     "tags": [
      "optional"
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
    },
    {
     "time": {
      "zh": "晚上",
      "en": "Evening"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Chinatown 晚餐 → Old City",
      "en": "Chinatown dinner → Old City"
     },
     "desc": {
      "zh": "步行與路口等候時間為規劃估算，依當日入口及天候調整。",
      "en": "Planning allowance for walking and crossings; adjust for the actual entrance and weather."
     },
     "from": "vietnamrest",
     "to": "stay-phl",
     "mode": "walk",
     "tags": [
      "optional"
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
      "zh": "花紋背景、制服藍色與面部筆觸，看梵谷怎麼用裝飾背景襯托人物。",
      "en": "Patterned background, uniform blue and facial brushwork: how decoration frames the sitter."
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
   ],
   "weather": {
    "zh": "費城 6／-1°C，晴（12/25 趨勢預報，出發前再查）",
    "en": "Philadelphia 6 / -1°C, clear (long-range outlook of 25 Dec; check again)"
   }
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
   "stay": "stay-nyc",
   "items": [
    {
     "time": {
      "zh": "約 09:00–11:00",
      "en": "Approx. 09:00–11:00"
     },
     "type": "history",
     "art": "history",
     "title": "Liberty Bell + Independence Hall",
     "desc": {
      "zh": "Liberty Bell 免票，安檢後自由參觀。Independence Hall 在 1–2 月（假日週末除外）不需定時票，但不能自行參觀：由 NPS 導覽員帶隊，每 30 分鐘一梯、先到先進；至少提前 30 分鐘到 5th St（Chestnut 與 Walnut 之間）安檢入口。2027 年的冬季規則出發前再查 NPS。 此為整體參觀時段，已包含下列午餐／休息及館內步行，不是全程連續看展。",
      "en": "The Liberty Bell needs no ticket; walk in after security. Independence Hall needs no timed ticket in January–February (except holiday weekends) but is not self-guided: NPS rangers lead tours every 30 minutes, first come first served. Be at the 5th St security entrance (between Chestnut and Walnut) at least 30 minutes early. Check NPS for the 2027 winter rules before you go. This overall visit window includes the lunch/rest and internal walks below; it is not continuous gallery time."
     },
     "price": {
      "zh": "免費；冬季不需定時票",
      "en": "Free; no timed ticket in winter"
     },
     "places": [
      "liberty"
     ],
     "links": [
      {
       "label": {
        "zh": "NPS 參觀資訊",
        "en": "NPS visitor info"
       },
       "url": "https://www.nps.gov/inde/planyourvisit/independencehalltickets.htm"
      }
     ]
    },
    {
     "time": {
      "zh": "約 11:00",
      "en": "Approx. 11:00"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "建國史景點 → 附近午餐",
      "en": "Historic sites → nearby lunch"
     },
     "desc": {
      "zh": "僅選景點附近 5 分鐘內的外帶點或允許飲食的休息區，不另繞遠。",
      "en": "Choose takeaway or an approved eating area within five minutes of the historic sites."
     },
     "from": "liberty",
     "to": "liberty",
     "mode": "walk"
    },
    {
     "time": {
      "zh": "約 11:00–11:30",
      "en": "Approx. 11:00–11:30"
     },
     "type": "food",
     "art": "cafe",
     "title": {
      "zh": "Old City 午餐",
      "en": "Lunch in Old City"
     },
     "desc": {
      "zh": "吃自備便餐（雞肉蔬菜或豆類），或在 Independence Visitor Center 附近買三明治／沙拉；不遠走。",
      "en": "A packed lunch (chicken and veg or beans), or a sandwich/salad near the Independence Visitor Center; stay close."
     },
     "price": {
      "zh": "自備；外買約 $10–18",
      "en": "Packed; bought about $10–18"
     },
     "places": [
      "liberty"
     ]
    },
    {
     "time": {
      "zh": "下午",
      "en": "Afternoon"
     },
     "type": "transit",
     "art": "bus",
     "title": "Old City → 30th Street Station",
     "desc": {
      "zh": "Walnut St 搭 21 西行候選；13:00 前後抵站。",
      "en": "Bus 21 westbound on Walnut St (tentative); arrive around 13:00."
     },
     "from": "stay-phl",
     "to": "30th",
     "mode": "bus"
    },
    {
     "time": {
      "zh": "約 13:30–15:00",
      "en": "Approx. 13:30–15:00"
     },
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
     "time": {
      "zh": "下午",
      "en": "Afternoon"
     },
     "type": "transit",
     "art": "bus",
     "title": "Moynihan → Upper West Side",
     "desc": {
      "zh": "M11 北行候選至 Upper West Side，入住；趕劇則叫車。",
      "en": "M11 northbound (tentative) to the Upper West Side; check in. Ride if rushing to the show."
     },
     "from": "moynihan",
     "to": "stay-nyc",
     "mode": "bus"
    },
    {
     "time": {
      "zh": "入住",
      "en": "Check-in"
     },
     "type": "stay",
     "art": "stay",
     "title": {
      "zh": "住宿 · 紐約 Upper West Side",
      "en": "Stay · Upper West Side, Manhattan"
     },
     "desc": {
      "zh": "入住 · 5 夜（1/4–1/9）。",
      "en": "Check-in · 5 nights (1/4–1/9)."
     },
     "tags": [
      "booked"
     ],
     "places": [
      "stay-nyc"
     ]
    },
    {
     "time": {
      "zh": "下午",
      "en": "Afternoon"
     },
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "Upper West Side → Emperor Dumpling 晚餐",
      "en": "Upper West Side → Emperor Dumpling dinner"
     },
     "desc": {
      "zh": "有 Gatsby 票才走此段：預留 60 分鐘地面公車、候車及下車走到 688 8th Ave；原只留 30 分鐘偏緊。若入住延誤，改叫車或買外帶，優先約 18:30 前抵劇院。沒劇票則在住宿附近處理晚餐。",
      "en": "Only with Gatsby tickets: allow 60 minutes for surface bus, waiting and walking to 688 8th Ave; the previous 30 minutes was tight. If check-in runs late, use a ride or takeaway and prioritise theatre arrival by approx. 18:30. Without tickets, eat near the lodging."
     },
     "from": "stay-nyc",
     "to": "emperor",
     "mode": "bus"
    },
    {
     "time": {
      "zh": "約 17:30–18:00",
      "en": "Approx. 17:30–18:00"
     },
     "type": "food",
     "art": "cafe",
     "title": "Emperor Dumpling",
     "desc": {
      "zh": "688 8th Ave，台式牛肉麵 $17.95，加青菜；有 Gatsby 票才去，時間不夠改外帶。沒劇票則到 Trader Joe's（670 Columbus Ave）少量採買，回住處煮。 沒 Gatsby 票而改 Trader Joe’s 時，住宿往返各另留 20–30 分鐘，採買及煮飯另計，不套用這段劇院區晚餐時間。",
      "en": "688 8th Ave: Taiwanese beef noodle soup $17.95, add greens. Only with Gatsby tickets; take out if short on time. No tickets: a small Trader Joe's shop (670 Columbus Ave) and cook. Without Gatsby tickets, a Trader Joe’s alternative needs 20–30 minutes each way from the lodging, plus shopping/cooking; do not reuse this theatre-area dinner slot."
     },
     "price": {
      "zh": "約 $18–22",
      "en": "About $18–22"
     },
     "links": [
      {
       "label": {
        "zh": "菜單",
        "en": "Menu"
       },
       "url": "https://www.nydumpling.com/menu?category=soup-noodles"
      }
     ],
     "places": [
      "emperor"
     ]
    },
    {
     "time": {
      "zh": "約 18:00–18:30",
      "en": "Approx. 18:00–18:30"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Emperor Dumpling → Broadway Theatre",
      "en": "Emperor Dumpling → Broadway Theatre"
     },
     "desc": {
      "zh": "步行估 15–20 分鐘含過街；約 18:30 到，預留入場時間。",
      "en": "Allow 15–20 minutes on foot with crossings; arrive at approx. 18:30 for entry."
     },
     "from": "emperor",
     "to": "broadwaytheatre",
     "mode": "walk"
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
      "zh": "爵士年代的華麗舞台。Telecharge 是官方一般票售票平台；1/3 報名 Lottery，1/4 票口 Rush $40／學生 $25，依餘票。",
      "en": "A lavish Jazz Age staging. Telecharge sells official regular tickets; enter the lottery on 1/3, or ask about box-office rush on 1/4 ($40 / student $25), subject to availability."
     },
     "price": {
      "zh": "Lottery $45／Rush $40／學生 Rush $25",
      "en": "Lottery $45 / Rush $40 / Student rush $25"
     },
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
   ],
   "weather": {
    "zh": "費城 9／1°C、紐約 7／0°C，乾燥；紐約陣風約 65 km/h（12/25 趨勢預報，出發前再查）",
    "en": "Philadelphia 9 / 1°C, New York 7 / 0°C, dry; New York gusts near 65 km/h (long-range outlook of 25 Dec; check again)"
   }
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
    "zh": "大都會的歐洲大師、Hot Jazz 與機器人愛情",
    "en": "European masters at the Met, hot jazz and a robot love story"
   },
   "stay": "stay-nyc",
   "items": [
    {
     "time": {
      "zh": "早上",
      "en": "Morning"
     },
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
     "from": "stay-nyc",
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
      "zh": "莫內日本橋、梵谷麥田、維梅爾、倫勃朗、雷諾瓦與塞尚。 此為整體參觀時段，已包含下列午餐／休息及館內步行，不是全程連續看展。",
      "en": "Monet's bridge, Van Gogh's wheat field, Vermeer, Rembrandt, Renoir and Cézanne. This overall visit window includes the lunch/rest and internal walks below; it is not continuous gallery time."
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
     ],
     "tags": [
      "booked"
     ]
    },
    {
     "time": "12:45–13:45",
     "type": "food",
     "art": "restaurant",
     "title": "The Eatery / Sweetgreen",
     "desc": {
      "zh": "館內沙拉配雞肉；館外 Hot Honey Chicken $16.45 或 Miso Glazed Salmon $17.75。 館內主方案：展廳往返餐廳各估 5–10 分鐘，包含在午餐一小時內。館外 Sweetgreen 85th＋3rd 的替代安排：12:30–12:50 步行、12:50–13:25 點餐用餐、13:25–13:50 返回與安檢；先確認重入，勿把來回走路算成用餐。",
      "en": "Salad with chicken in the museum; outside, Hot Honey Chicken $16.45 or Miso Glazed Salmon $17.75. Main plan inside: allow 5–10 minutes each way to the eatery within the lunch hour. Outside Sweetgreen 85th + 3rd alternative: walk 12:30–12:50, eat 12:50–13:25, return/security 13:25–13:50. Confirm reentry first; walking is not eating time."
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
     "time": "16:15–17:15",
     "type": "transit",
     "art": "bus",
     "title": "The Met → Birdland",
     "desc": {
      "zh": "M1/M2/M3/M4 南行候選，或叫車到 44th St。",
      "en": "M1/M2/M3/M4 southbound (tentative), or a ride to 44th St."
     },
     "from": "met",
     "to": "birdland",
     "mode": "bus"
    },
    {
     "time": "17:30–18:35",
     "type": "stage",
     "art": "concert",
     "title": {
      "zh": "Vince Giordano & the Nighthawks｜Birdland",
      "en": "Vince Giordano & the Nighthawks at Birdland"
     },
     "desc": {
      "zh": "重現 1920–30 年代 Hot Jazz 的樂團，用老樂譜與當年樂器演奏。條件式安排，不和劇票同時預購：1/4 15:00 Maybe Happy Ending 開獎後再買。有劇票 → 看 17:30 場、18:35 離場；沒劇票 → 1/5 查 Rush，仍沒票就改看 20:30 場。16:30 開門，在場內用晚餐（每人每場餐飲低消 $20）。 晚餐在 Birdland 場內，無餐廳外移動；到場後先點餐，開演前可用時間只有約 15 分鐘，需於演出中用餐，最晚離場前 15 分鐘結帳。若未買 Birdland 票，需另選晚餐，不能把低消當成已吃過。 有 MHE 票時 18:20 結帳、18:35 離場，留 15 分鐘步行及後續驗票；沒劇票可聽完整場。 學生半價只限平日晚場（可詢問 20:30 場），需學生證並以電話或 email 預訂；17:30 場不適用。",
      "en": "A band recreating 1920s–30s hot jazz from period arrangements and instruments. Conditional — not bought together with theatre tickets: buy after the Maybe Happy Ending drawing (1/4 15:00). With theatre tickets → the 17:30 set, leave 18:35; without → try rush on 1/5, else switch to the 20:30 set. Doors 16:30; dinner inside ($20 food/drink minimum per person per set). Dinner is inside Birdland with no external walk. Order on arrival; only about 15 minutes precede the show, so eat during it and settle the bill at least 15 minutes before leaving. Without Birdland tickets, arrange another dinner. With MHE tickets, settle at 18:20 and leave at 18:35 for the 15-minute walk and subsequent admission; without theatre tickets, stay for the full set. Students get 50% off weekday late sets only (ask about 20:30), with ID, booked by phone or email; not the 17:30 set."
     },
     "price": {
      "zh": "約 $25–46",
      "en": "About $25–46"
     },
     "places": [
      "birdland"
     ],
     "links": [
      {
       "label": {
        "zh": "節目與購票",
        "en": "Shows & tickets"
       },
       "url": "https://www.birdlandjazz.com/"
      }
     ]
    },
    {
     "time": "18:35–18:50",
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Birdland → Belasco Theatre",
      "en": "Birdland → Belasco Theatre"
     },
     "desc": {
      "zh": "沿 44th St 步行估 10–15 分鐘含過街，18:50 到 Belasco Theatre，留 10 分鐘驗票入場。",
      "en": "Allow 10–15 minutes on foot along 44th St including crossings; reach Belasco Theatre by 18:50 for ten minutes of admission time."
     },
     "from": "birdland",
     "to": "belasco",
     "mode": "walk"
    },
    {
     "time": "19:00–20:40",
     "type": "stage",
     "art": "stage",
     "title": "Maybe Happy Ending",
     "desc": {
      "zh": "兩位機器人的細膩故事。抽籤：1/4 00:00–15:00（Telecharge），10:00、15:00 開獎；未中則 1/5 10:00 起到 Belasco Theatre 票口查 Rush $49；早上與 Met 衝突，離開 Met 後先問餘票。完售時票口可能有站票 $42。",
      "en": "A tender story of two robots. Lottery: 1/4 00:00–15:00 (Telecharge), drawings 10:00 and 15:00; if you lose, $49 rush is sold at the Belasco Theatre box office from 10:00 on 1/5. That clashes with the Met, so ask about remaining tickets afterwards. Standing room ($42) may be sold there if the show is sold out."
     },
     "price": {
      "zh": "Lottery $20.64／Rush $49／站票 $42",
      "en": "Lottery $20.64 / Rush $49 / Standing room $42"
     },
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
   ],
   "weather": {
    "zh": "紐約 9／2°C，多雲，陣風約 65 km/h（12/25 趨勢預報，出發前再查）",
    "en": "New York 9 / 2°C, cloudy, gusts near 65 km/h (long-range outlook of 25 Dec; check again)"
   }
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
    "zh": "星夜、現代藝術、Louis Armstrong 與 Wicked",
    "en": "The Starry Night, modern art, Louis Armstrong and Wicked"
   },
   "stay": "stay-nyc",
   "items": [
    {
     "time": {
      "zh": "早上",
      "en": "Morning"
     },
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
     "from": "stay-nyc",
     "to": "moma",
     "mode": "bus",
     "bike": {
      "zh": "Citi Bike，約 25–30 分鐘：中央公園 West Drive 順向南行，還在 W 54 St & 6 Ave（MoMA 旁）。一般車 $4.99／30 分鐘，超時每分鐘 $0.41；電動車約 $15–17。",
      "en": "Citi Bike, about 25–30 min: south with traffic on Central Park West Drive; dock at W 54 St & 6 Ave beside MoMA. Classic $4.99 per 30 min, then $0.41/min; ebike about $15–17."
     }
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
      "zh": "星夜、亞維農少女、舞蹈、睡蓮、現代設計。 此為整體參觀時段，已包含下列午餐／休息及館內步行，不是全程連續看展。",
      "en": "The Starry Night, Les Demoiselles d'Avignon, Dance, Water Lilies, modern design. This overall visit window includes the lunch/rest and internal walks below; it is not continuous gallery time."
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
     ],
     "tags": [
      "booked"
     ]
    },
    {
     "time": "13:00–14:00",
     "type": "food",
     "art": "cafe",
     "title": "Café 2 / NAYA",
     "desc": {
      "zh": "館內沙拉、湯或館外雞肉 shawarma 蔬菜米飯碗。 館內主方案：展廳與 Café 2 往返各估 5–10 分鐘，包含在 13:00–14:00。館外 NAYA 指定 488 Madison Ave（52nd & Madison）：13:00–13:15 步行、13:15–13:40 點餐用餐、13:40–14:00 返回與驗票安檢；帶好原票，排隊超時就延後下午參觀。",
      "en": "Salad or soup in the museum, or a chicken shawarma bowl with vegetables and rice outside. Main plan inside: allow 5–10 minutes each way to Café 2 within 13:00–14:00. Outside NAYA is 488 Madison Ave (52nd & Madison): walk 13:00–13:15, eat 13:15–13:40, return/ticket and security 13:40–14:00. Keep the original ticket; queues may delay afternoon viewing."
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
     "time": "16:30–17:15",
     "type": "transit",
     "art": "walk",
     "title": "MoMA → Birdland",
     "desc": {
      "zh": "步行約 15 分鐘到 44th St & 8th Ave。",
      "en": "About a 15-minute walk to 44th St & 8th Ave."
     },
     "from": "moma",
     "to": "birdland",
     "mode": "walk"
    },
    {
     "time": "17:30–18:30",
     "type": "stage",
     "art": "concert",
     "title": {
      "zh": "David Ostwald's Louis Armstrong Eternity Band｜Birdland",
      "en": "David Ostwald's Louis Armstrong Eternity Band at Birdland"
     },
     "desc": {
      "zh": "Birdland 每週三的長青傳統爵士場：小型樂團演奏 Louis Armstrong 曲目，小號、長號、單簧管、鋼琴、班卓與低音號集體即興。條件式安排：1/5 15:00 Wicked 抽籤結束、結果出來後再買。有 Wicked 票 → 看 17:30 場、18:30 離場；沒票 → 可聽完整場（本日只有 17:30 場），晚上查 TKTS 或自由。16:30 開門，在場內用晚餐（每人每場餐飲低消 $20）。 晚餐在 Birdland 場內，無餐廳外移動；到場後先點餐，開演前可用時間只有約 15 分鐘，需於演出中用餐，最晚離場前 15 分鐘結帳。若未買 Birdland 票，需另選晚餐，不能把低消當成已吃過。 有 Wicked 票時 18:15 結帳、18:30 離場；原 18:45 離開後只剩 15 分鐘走路與入場，太緊。沒 Wicked 票則可聽完整場。",
      "en": "Birdland's long-running Wednesday trad-jazz set: a small band playing Louis Armstrong repertoire, with trumpet, trombone, clarinet, piano, banjo and tuba improvising together. Conditional: buy after the Wicked lottery closes on 1/5 15:00. With Wicked tickets → the 17:30 set, leave 18:30; without → stay for the whole set (only a 17:30 set today), then TKTS or a free evening. Doors 16:30; dinner inside ($20 food/drink minimum per person per set). Dinner is inside Birdland with no external walk. Order on arrival; only about 15 minutes precede the show, so eat during it and settle the bill at least 15 minutes before leaving. Without Birdland tickets, arrange another dinner. With Wicked tickets, settle at 18:15 and leave at 18:30. Leaving at 18:45 allowed only 15 minutes for the walk and admission, which was too tight. Without Wicked tickets, stay for the complete set."
     },
     "price": {
      "zh": "約 $35–46",
      "en": "About $35–46"
     },
     "places": [
      "birdland"
     ],
     "links": [
      {
       "label": {
        "zh": "節目與購票",
        "en": "Shows & tickets"
       },
       "url": "https://www.birdlandjazz.com/"
      }
     ]
    },
    {
     "time": "18:30–18:50",
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Birdland → Gershwin Theatre",
      "en": "Birdland → Gershwin Theatre"
     },
     "desc": {
      "zh": "步行估 15–20 分鐘含過街，18:50 前到 Gershwin Theatre（222 W 51st St，入口在 50th 與 51st St 之間的通道）；留 10 分鐘驗票安檢，天候不佳需更早離開 Birdland。",
      "en": "Allow 15–20 minutes on foot with crossings to Gershwin Theatre by 18:50 (222 W 51st St; enter through the arcade between 50th and 51st Streets), leaving ten minutes for admission/security. Leave Birdland earlier in poor weather."
     },
     "from": "birdland",
     "to": "gershwin",
     "mode": "walk"
    },
    {
     "time": "19:00–21:45",
     "type": "stage",
     "art": "stage",
     "title": "Wicked",
     "desc": {
      "zh": "《女巫前傳》：《綠野仙蹤》之前，Elphaba 與 Glinda 兩位女巫的友情故事。全長 2 小時 45 分，含一次中場休息。抽籤：1/5 09:00–15:00（Broadway Direct），中籤 60 分鐘內付款。衣帽間不收背包與行李，請輕裝前往。學生票 $59 需大學證件、限票口購買，只適用當月部分週二至週四場次，1/6 先問票口。官網未列一般 Rush，Playbill 列 $45，也需向票口確認。",
      "en": "The untold friendship of Elphaba and Glinda, the witches of Oz, before Dorothy arrives. Runs 2 h 45 min including one intermission. Lottery: 1/5 09:00–15:00 (Broadway Direct); winners pay within 60 minutes. Coat check takes no bags or luggage, so travel light. Student tickets are $59 with college ID, box office only, for select Tue–Thu performances in the current month; ask about 1/6. The official site lists no general rush; Playbill lists $45, so confirm with the box office."
     },
     "price": {
      "zh": "Lottery $55（含手續費）／學生 $59（限部分場次）",
      "en": "Lottery $55 including fees / Student $59 (select shows)"
     },
     "places": [
      "gershwin"
     ],
     "links": [
      {
       "label": {
        "zh": "官方票",
        "en": "Tickets"
       },
       "url": "https://www.wickedthemusical.com/tickets/"
      },
      {
       "label": "Lottery",
       "url": "https://lottery.broadwaydirect.com/show/wicked/"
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
   ],
   "weather": {
    "zh": "紐約 6／3°C，多雲，風較小（12/25 趨勢預報，出發前再查）",
    "en": "New York 6 / 3°C, cloudy, lighter wind (long-range outlook of 25 Dec; check again)"
   }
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
    "zh": "移民公寓、紐奧良爵士與魔法",
    "en": "Tenement homes, New Orleans jazz and magic"
   },
   "stay": "stay-nyc",
   "items": [
    {
     "time": "09:30–10:45",
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "早餐／Harry Potter Rush 備案",
      "en": "Breakfast / Harry Potter rush backup"
     },
     "desc": {
      "zh": "若 Friday Forty 沒中：09:30 到 Lyric Theatre 票口排 Rush（10:00 開賣）。最晚 10:45 放棄，改搭公車往下城；若改叫車，最後底線是 11:15。有票則上午在住處休息，10:45 出發。",
      "en": "If Friday Forty didn't win: queue for rush at the Lyric Theatre box office from 09:30 (sales 10:00). Give up by 10:45 at the latest and take the bus downtown; by ride-hail, the hard cutoff is 11:15. With tickets, relax in the morning and leave at 10:45."
     },
     "places": [
      "lyric"
     ]
    },
    {
     "time": {
      "zh": "早上",
      "en": "Morning"
     },
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 Tenement Museum",
      "en": "To the Tenement Museum"
     },
     "desc": {
      "zh": "地面公車往 Lower East Side（約 60–80 分鐘，依 Transit app），或叫車；12:15 前到 103 Orchard St 報到。",
      "en": "Surface buses to the Lower East Side (about 60–80 min; check a transit app) or a ride; check in at 103 Orchard St by 12:15."
     },
     "from": "stay-nyc",
     "to": "tenement",
     "mode": "bus"
    },
    {
     "time": "12:30–13:45",
     "type": "history",
     "art": "history",
     "title": {
      "zh": "Tenement Museum 導覽一：Wongs & Gumpertzes",
      "en": "Tenement Museum tour 1: the Wongs & Gumpertzes"
     },
     "desc": {
      "zh": "室內公寓導覽，相隔約一百年的兩個移民家庭：1870 年代德裔猶太 Gumpertz 家（97 Orchard St），與 1960–70 年代在成衣業工作的華裔 Wong 家。導覽長度以票面為準。",
      "en": "Indoor apartment tour of two immigrant families about a century apart: the German-Jewish Gumpertzes of the 1870s (97 Orchard St) and the Chinese-American Wongs, garment workers in the 1960s–70s. Check your ticket for length."
     },
     "places": [
      "tenement"
     ],
     "links": [
      {
       "label": {
        "zh": "導覽與購票",
        "en": "Tours & tickets"
       },
       "url": "https://www.tenement.org/tours/"
      }
     ],
     "tags": [
      "booked"
     ]
    },
    {
     "time": "13:45–13:55",
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Tenement Museum → 午餐",
      "en": "Tenement Museum → lunch"
     },
     "desc": {
      "zh": "只選 103 Orchard St 步行 5–10 分鐘內的快餐或預訂外帶；Russ & Daughters／Vanessa’s 為候選，依排隊情形決定。",
      "en": "Choose quick food or preordered takeaway within a 5–10 minute walk of 103 Orchard St. Russ & Daughters / Vanessa’s are alternatives depending on queues."
     },
     "from": "tenement",
     "to": "leslunch",
     "mode": "walk"
    },
    {
     "time": "13:55–14:20",
     "type": "food",
     "art": "cafe",
     "title": {
      "zh": "Lower East Side 午餐",
      "en": "Lunch on the Lower East Side"
     },
     "desc": {
      "zh": "步行可到：Russ & Daughters（179 E Houston St）燻鮭魚貝果外帶，或 Vanessa's Dumpling House（118 Eldridge St）水餃、湯麵。14:40 前回博物館。 實際只留 25 分鐘買餐與吃飯，不適合坐下慢吃；導覽長度若票面不同，依票面再調整。",
      "en": "Walkable: smoked-salmon bagel to go at Russ & Daughters (179 E Houston St), or dumplings and noodle soup at Vanessa's Dumpling House (118 Eldridge St). Back by 14:40. Only 25 minutes remain for buying/eating, so this is not a leisurely sit-down meal. Adjust if the ticketed tour duration differs."
     },
     "price": {
      "zh": "約 $10–25（估）",
      "en": "About $10–25 (est.)"
     },
     "places": [
      "leslunch"
     ],
     "links": [
      {
       "label": "Russ & Daughters",
       "url": "https://www.russanddaughters.com/"
      },
      {
       "label": "Vanessa's",
       "url": "https://www.vanessas.com/"
      }
     ]
    },
    {
     "time": "14:20–14:35",
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "午餐 → Tenement Museum 報到",
      "en": "Lunch → Tenement Museum check-in"
     },
     "desc": {
      "zh": "14:20 準時離開，步行估 5–10 分鐘，14:35 到 103 Orchard St，距 14:45 導覽留 10 分鐘；若 14:00 仍在排隊改現成外帶／自備餐。",
      "en": "Leave at 14:20; allow 5–10 minutes walking and reach 103 Orchard St by 14:35 for ten minutes before the 14:45 tour. If still queuing at 14:00, switch to ready-made or packed food."
     },
     "from": "leslunch",
     "to": "tenement",
     "mode": "walk"
    },
    {
     "time": "14:45–16:00",
     "type": "history",
     "art": "history",
     "title": {
      "zh": "Tenement Museum 導覽二：Epsteins & Saez Velezes",
      "en": "Tenement Museum tour 2: the Epsteins & Saez Velezes"
     },
     "desc": {
      "zh": "室內公寓導覽（103 Orchard St）：二戰後從納粹占領下波蘭逃出的猶太難民 Epstein 家，與從波多黎各遷來的 Saez Velez 家，看兩家人怎麼在紐約重新安頓。",
      "en": "Indoor apartment tour at 103 Orchard St: the Epsteins, Jewish refugees from Nazi-occupied Poland, and the Saez Velez family from Puerto Rico, making new homes after WWII."
     },
     "places": [
      "tenement"
     ],
     "links": [
      {
       "label": {
        "zh": "導覽與購票",
        "en": "Tours & tickets"
       },
       "url": "https://www.tenement.org/tours/"
      }
     ],
     "tags": [
      "booked"
     ]
    },
    {
     "time": "16:00–17:15",
     "type": "transit",
     "art": "bus",
     "title": "Tenement Museum → Birdland",
     "desc": {
      "zh": "地面公車北上 Midtown（如 M15 北行轉 M42 西行，約 50–60 分鐘），或叫車約 25–40 分鐘到 44th St & 8th Ave。",
      "en": "Surface buses up to Midtown (e.g. M15 north, then M42 west; about 50–60 min) or a 25–40 min ride to 44th St & 8th Ave."
     },
     "from": "tenement",
     "to": "birdland",
     "mode": "bus"
    },
    {
     "time": "17:30–18:35",
     "type": "stage",
     "art": "concert",
     "title": {
      "zh": "The High Society New Orleans Jazz Band｜Birdland",
      "en": "The High Society New Orleans Jazz Band at Birdland"
     },
     "desc": {
      "zh": "傳統紐奧良爵士小樂團，小號、長號、單簧管與節奏組集體即興，各自輪流獨奏。條件式安排：Friday Forty（1/1）或當日 Rush 結果確定後再買。有劇票 → 看 17:30 場、18:35 離場；沒劇票 → 改看 20:30 場（或兩場都留）。16:30 開門，在場內用晚餐（每人每場餐飲低消 $20）。 晚餐在 Birdland 場內，無餐廳外移動；到場後先點餐，開演前可用時間只有約 15 分鐘，需於演出中用餐，最晚離場前 15 分鐘結帳。若未買 Birdland 票，需另選晚餐，不能把低消當成已吃過。 有 Harry Potter 票時改 18:20 結帳、18:35 離場，配合 15 分鐘步行；沒劇票可留完整場。 學生半價只限平日晚場（可詢問 20:30 場），需學生證並以電話或 email 預訂；17:30 場不適用。",
      "en": "A traditional New Orleans small band: trumpet, trombone, clarinet and rhythm section improvising together, each taking solos. Conditional: buy once Friday Forty (1/1) or same-day rush is settled. With theatre tickets → the 17:30 set, leave 18:35; without → the 20:30 set (or stay for both). Doors 16:30; dinner inside ($20 food/drink minimum per person per set). Dinner is inside Birdland with no external walk. Order on arrival; only about 15 minutes precede the show, so eat during it and settle the bill at least 15 minutes before leaving. Without Birdland tickets, arrange another dinner. With Harry Potter tickets, settle at 18:20 and leave at 18:35 for the 15-minute walk; without theatre tickets, stay for the complete set. Students get 50% off weekday late sets only (ask about 20:30), with ID, booked by phone or email; not the 17:30 set."
     },
     "price": {
      "zh": "約 $35–46",
      "en": "About $35–46"
     },
     "places": [
      "birdland"
     ],
     "links": [
      {
       "label": {
        "zh": "節目與購票",
        "en": "Shows & tickets"
       },
       "url": "https://www.birdlandjazz.com/"
      }
     ]
    },
    {
     "time": "18:35–18:50",
     "type": "transit",
     "art": "walk",
     "title": "Birdland → Lyric Theatre",
     "desc": {
      "zh": "步行估 10–15 分鐘至 Lyric Theatre 指定入口，不沿用原 5 分鐘估計；18:50 到場驗票。",
      "en": "Allow 10–15 minutes to the designated Lyric Theatre entrance, replacing the previous five-minute estimate; arrive by 18:50 for admission."
     },
     "from": "birdland",
     "to": "lyric",
     "mode": "walk"
    },
    {
     "time": "19:00–21:55",
     "type": "stage",
     "art": "stage",
     "title": "Harry Potter and the Cursed Child",
     "desc": {
      "zh": "舞台魔術與沉浸式劇場。Friday Forty：12/28（一）00:01 起報名，1/1（五）13:00 截止，13:00–17:00 通知中籤；未中則 1/7 10:00 向票口詢問 Rush（TDF 列 $49，其他來源未列，先確認）。",
      "en": "Stage magic and immersive theater. Friday Forty: enter from Mon 12/28 00:01 until Fri 1/1 13:00; winners notified 13:00–17:00. Otherwise ask the box office about rush at 10:00 on 1/7 (TDF lists $49; other sources do not, so confirm first)."
     },
     "price": {
      "zh": "Lottery $40／Rush $49（待確認）",
      "en": "Lottery $40 / Rush $49 (unconfirmed)"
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
      "zh": "97 Orchard Street：Gumpertz 家公寓（1870 年代）",
      "en": "97 Orchard Street: the Gumpertz apartment (1870s)"
     },
     "where": {
      "zh": "導覽一；97 Orchard St",
      "en": "Tour 1; 97 Orchard St"
     },
     "note": {
      "zh": "博物館 1992 年最早修復開放的公寓。看狹小房間、採光與共用設施，想像一家人在這裡兼做裁縫謀生。",
      "en": "The museum's first restored apartment (1992). Notice the small rooms, light and shared facilities, and imagine a family also sewing here for a living."
     },
     "star": true,
     "wiki": "https://en.wikipedia.org/wiki/Lower_East_Side_Tenement_Museum"
    },
    {
     "title": {
      "zh": "Wong 家：華裔成衣工人的家",
      "en": "The Wongs: a Chinese-American garment family"
     },
     "where": {
      "zh": "導覽一；103 Orchard St",
      "en": "Tour 1; 103 Orchard St"
     },
     "note": {
      "zh": "1960–70 年代唐人街成衣業與家庭生活；可對照百年前同樣在家附近做衣服的 Gumpertz 家。",
      "en": "Chinatown's garment trade and family life in the 1960s–70s; compare with the Gumpertzes doing needlework a century earlier."
     }
    },
    {
     "title": {
      "zh": "Epstein 家：二戰後的猶太難民",
      "en": "The Epsteins: postwar Jewish refugees"
     },
     "where": {
      "zh": "導覽二；103 Orchard St",
      "en": "Tour 2; 103 Orchard St"
     },
     "note": {
      "zh": "大屠殺倖存者在紐約重建生活；看家中物件如何保存記憶。",
      "en": "Holocaust survivors rebuilding life in New York; how objects at home carry memory."
     },
     "star": true
    },
    {
     "title": {
      "zh": "Saez Velez 家：波多黎各移民",
      "en": "The Saez Velez family: Puerto Rican migrants"
     },
     "where": {
      "zh": "導覽二；103 Orchard St，1960 年代客廳",
      "en": "Tour 2; 103 Orchard St, 1960s living room"
     },
     "note": {
      "zh": "以美國公民身分遷入的波多黎各家庭；客廳陳設來自家族捐贈的實物。",
      "en": "A Puerto Rican family who arrived as US citizens; the living room uses objects donated by the family."
     }
    }
   ],
   "weather": {
    "zh": "紐約 5／2°C，多雲，降雨機率約 40%（12/25 趨勢預報，出發前再查）",
    "en": "New York 5 / 2°C, cloudy, about 40% chance of rain (long-range outlook of 25 Dec; check again)"
   }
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
    "zh": "圖書館、龍蝦與諜報喜劇",
    "en": "Libraries, lobster and a spy comedy"
   },
   "stay": "stay-nyc",
   "items": [
    {
     "time": {
      "zh": "早上",
      "en": "Morning"
     },
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 NYPL／Midtown",
      "en": "To NYPL / Midtown"
     },
     "desc": {
      "zh": "M7／M104 前往 Midtown；若查 Golden Theatre Rush，先到劇院，再步行至 NYPL，主閱覽室參觀會縮短。",
      "en": "M7 / M104 to Midtown; for Golden Theatre rush, visit the theatre first, then walk to NYPL. The reading-room visit will be shorter."
     },
     "from": "stay-nyc",
     "to": "nypl",
     "mode": "bus"
    },
    {
     "time": "10:00–14:10",
     "type": "maps",
     "art": "maps",
     "title": {
      "zh": "New York Public Library 紐約公共圖書館",
      "en": "New York Public Library"
     },
     "desc": {
      "zh": "Rose Main Reading Room 開放參觀時段 → Map Division → Astor Hall、McGraw Rotunda、Treasures。",
      "en": "Rose Main Reading Room open hour → Map Division → Astor Hall, McGraw Rotunda, Treasures."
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
     "time": "10:00–11:00",
     "type": "maps",
     "art": "maps",
     "title": {
      "zh": "Rose Main Reading Room 開放參觀時段",
      "en": "Rose Main Reading Room open hour"
     },
     "desc": {
      "zh": "三樓主閱覽室平時供研究與自習，訪客可在 10:00–11:00 的開放時段進入參觀（以 NYPL 當日公告為準）。保持安靜，不打擾讀者。",
      "en": "The 3rd-floor reading room is for research and study; visitors can view it during the 10:00–11:00 open hour (check NYPL that day). Keep quiet and don't disturb readers."
     },
     "places": [
      "nypl"
     ],
     "links": [
      {
       "label": {
        "zh": "NYPL 參觀",
        "en": "Visit NYPL"
       },
       "url": "https://www.nypl.org/locations/schwarzman"
      }
     ]
    },
    {
     "time": "11:00–12:00",
     "type": "maps",
     "art": "maps",
     "title": {
      "zh": "NYPL Map Division（Room 117）",
      "en": "NYPL Map Division (Room 117)"
     },
     "desc": {
      "zh": "一樓 Room 117 地圖部。各頁面列出的開放時間不一致，出發前查 NYPL 官網；可現場預約當日時段，建議先 email maps@nypl.org 預約，詢問能看哪些公開館藏。",
      "en": "Map Division, Room 117, 1st floor. Listed hours differ between pages, so check NYPL before going; same-day appointments are possible in person, but email maps@nypl.org ahead to book and ask what can be shown."
     },
     "places": [
      "nypl"
     ],
     "links": [
      {
       "label": {
        "zh": "Map Division",
        "en": "Map Division"
       },
       "url": "https://www.nypl.org/locations/divisions/map-division"
      }
     ]
    },
    {
     "time": "12:00–12:20",
     "type": "food",
     "art": "cafe",
     "title": {
      "zh": "自備乾糧",
      "en": "Packed lunch"
     },
     "desc": {
      "zh": "簡單墊胃即可，午餐在 14:30 吃龍蝦。 不可在閱覽室吃；此 20 分鐘含走到館外允許飲食處、簡單吃完及返回／再次安檢。若外出隊伍長，下午圖書館參觀縮短。",
      "en": "Just a light snack; lunch is lobster at 14:30. Do not eat in the reading rooms; this 20-minute window includes reaching an approved outdoor eating area and returning/security. Longer entry queues reduce afternoon library time."
     },
     "places": [],
     "links": []
    },
    {
     "time": "14:10–14:30",
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "NYPL → Burger & Lobster",
      "en": "NYPL → Burger & Lobster"
     },
     "desc": {
      "zh": "步行估 10–15 分鐘，預留 20 分鐘含離館與找餐廳入口；保留 14:30–16:30 兩小時用餐。",
      "en": "Walk estimated at 10–15 minutes; allow 20 including exiting the library and finding the restaurant. Preserve the full 14:30–16:30 meal."
     },
     "from": "nypl",
     "to": "burgerlobster",
     "mode": "walk"
    },
    {
     "time": "14:30–16:30",
     "type": "food",
     "art": "lobster",
     "title": "Burger & Lobster Bryant Park",
     "desc": {
      "zh": "地址以官網 132 W 43rd St 為準，從圖書館估步行 10–15 分鐘，原 2 分鐘估計不適用。先詢問能否單點半隻清蒸／烤龍蝦，以及當日價格；現行官網菜單未列半隻，不能保證供應。替代方案：龍蝦堡 $40，請店家少放或另放薯條。完整保留兩小時（含候位、點餐、上菜、結帳）；建議事先訂位。",
      "en": "Use the official address, 132 W 43rd St; allow 10–15 minutes from the library, replacing the old two-minute estimate. Ask whether half a steamed/grilled lobster can be ordered on its own and confirm the price; the current official menu does not list it, so availability is unconfirmed. Alternative: a $40 lobster roll, asking for fewer fries or fries on the side. Allow two hours including queuing, ordering and paying; booking advised."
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
      },
      {
       "label": {
        "zh": "當前菜單",
        "en": "Current menu"
       },
       "url": "https://www.burgerandlobster.com/locations/new-york/bryant-park/menu"
      }
     ]
    },
    {
     "time": "16:30–17:00",
     "type": "transit",
     "art": "walk",
     "title": "Burger & Lobster → Morgan Library",
     "desc": {
      "zh": "由 132 W 43rd St 步行至 Morgan（Madison Ave / 36th St），估 20–25 分鐘，留 30 分鐘含找入口；17:00 入館。",
      "en": "From 132 W 43rd St to Morgan at Madison Ave / 36th St: estimated 20–25 minutes on foot; allow 30 including finding the entrance for 17:00 entry."
     },
     "from": "burgerlobster",
     "to": "morgan",
     "mode": "walk"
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
     "price": "Lottery $49 / Rush $49",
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
   ],
   "weather": {
    "zh": "紐約 7／3°C，多雲，降雨機率約 40%，陣風約 50 km/h（12/25 趨勢預報，出發前再查）",
    "en": "New York 7 / 3°C, cloudy, about 40% chance of rain, gusts near 50 km/h (long-range outlook of 25 Dec; check again)"
   }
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
   "stay": "stay-bos",
   "items": [
    {
     "time": {
      "zh": "早上",
      "en": "Morning"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Upper West Side → Trader Joe’s",
      "en": "Upper West Side → Trader Joe’s"
     },
     "desc": {
      "zh": "步行估 20–30 分鐘；原採買一小時未包含往返，改提早出門。",
      "en": "Allow 20–30 minutes walking; the original one-hour shopping slot omitted the round trip, so leave earlier."
     },
     "from": "stay-nyc",
     "to": "trader_columbus",
     "mode": "walk"
    },
    {
     "time": {
      "zh": "約 10:00–10:30",
      "en": "Approx. 10:00–10:30"
     },
     "type": "food",
     "art": "cafe",
     "title": {
      "zh": "採買火車便餐、簡單午餐",
      "en": "Buy the train meal; light lunch"
     },
     "desc": {
      "zh": "Trader Joe's（670 Columbus Ave）：水果、無鹽堅果、無糖優格、即食雞肉沙拉或飯糰，帶上車吃；11:00 前後簡單午餐。 已另列前後步行；這 40 分鐘只用於採買、結帳與簡單吃午餐。先買可立即吃的食品，避免煮食。",
      "en": "Trader Joe's (670 Columbus Ave): fruit, unsalted nuts, plain yogurt, ready chicken salad or rice balls for the train; a light lunch around 11:00. Outbound/return walks are separate; these 40 minutes cover shopping, checkout and a simple lunch. Choose ready-to-eat food."
     },
     "price": {
      "zh": "約 $12–20",
      "en": "About $12–20"
     },
     "places": [
      "trader_columbus"
     ]
    },
    {
     "time": {
      "zh": "早上",
      "en": "Morning"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Trader Joe’s → 返回取行李",
      "en": "Trader Joe’s → collect luggage"
     },
     "desc": {
      "zh": "步行與路口等候時間為規劃估算，依當日入口及天候調整。",
      "en": "Planning allowance for walking and crossings; adjust for the actual entrance and weather."
     },
     "from": "trader_columbus",
     "to": "stay-nyc",
     "mode": "walk"
    },
    {
     "time": {
      "zh": "下午",
      "en": "Afternoon"
     },
     "type": "transit",
     "art": "bus",
     "title": "Upper West Side → Moynihan",
     "desc": {
      "zh": "M11 南行候選；13:00 前後到站，行李或風雪叫車。",
      "en": "M11 southbound (tentative); arrive around 13:00. Ride with luggage or in snow."
     },
     "from": "stay-nyc",
     "to": "moynihan",
     "mode": "bus"
    },
    {
     "time": {
      "zh": "約 14:00–18:30",
      "en": "Approx. 14:00–18:30"
     },
     "type": "transit",
     "art": "train",
     "title": {
      "zh": "Amtrak｜New York → Boston",
      "en": "Amtrak | New York → Boston"
     },
     "desc": {
      "zh": "Northeast Regional Coach Flex，抵 South Station；車上吃便餐。",
      "en": "Northeast Regional Coach Flex to South Station; eat the packed meal on board."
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
     "time": {
      "zh": "傍晚",
      "en": "Early evening"
     },
     "type": "transit",
     "art": "walk",
     "title": "South Station → Chinatown",
     "desc": {
      "zh": "步行約 10 分鐘，天黑或行李不便叫車。",
      "en": "About a 10 min walk; ride if dark or with heavy luggage."
     },
     "from": "southstation",
     "to": "stay-bos",
     "mode": "walk"
    },
    {
     "time": {
      "zh": "入住",
      "en": "Check-in"
     },
     "type": "stay",
     "art": "stay",
     "title": {
      "zh": "住宿 · 波士頓 Chinatown",
      "en": "Stay · Chinatown, Boston"
     },
     "desc": {
      "zh": "入住 · 4 夜（1/9–1/13）。",
      "en": "Check-in · 4 nights (1/9–1/13)."
     },
     "tags": [
      "booked"
     ],
     "places": [
      "stay-bos"
     ]
    },
    {
     "time": {
      "zh": "晚上",
      "en": "Evening"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Chinatown → Pho Pasteur",
      "en": "Chinatown → Pho Pasteur"
     },
     "desc": {
      "zh": "入住先留約 10 分鐘以上；附近步行估 3–5 分鐘，留 10 分鐘含找入口。入住延誤則順延晚餐，先查廚房收單時間。",
      "en": "Allow at least about ten minutes for check-in; the nearby walk is estimated at 3–5 minutes, with ten allowed for finding the entrance. Delay dinner if check-in runs late and check kitchen hours."
     },
     "from": "stay-bos",
     "to": "phopasteur",
     "mode": "walk"
    },
    {
     "time": {
      "zh": "約 19:30–20:30",
      "en": "Approx. 19:30–20:30"
     },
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
    },
    {
     "time": {
      "zh": "晚上",
      "en": "Evening"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Pho Pasteur → 返回住宿",
      "en": "Pho Pasteur → lodging"
     },
     "desc": {
      "zh": "步行與路口等候時間為規劃估算，依當日入口及天候調整。",
      "en": "Planning allowance for walking and crossings; adjust for the actual entrance and weather."
     },
     "from": "phopasteur",
     "to": "stay-bos",
     "mode": "walk"
    }
   ],
   "weather": {
    "zh": "波士頓 5／2°C，陰，可能有小雨（12/25 趨勢預報，出發前再查）",
    "en": "Boston 5 / 2°C, overcast, light rain possible (long-range outlook of 25 Dec; check again)"
   }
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
    "zh": "波士頓美術館深度參觀",
    "en": "A full day at the Museum of Fine Arts"
   },
   "stay": "stay-bos",
   "items": [
    {
     "time": {
      "zh": "早上",
      "en": "Morning"
     },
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
     "from": "stay-bos",
     "to": "mfa",
     "mode": "bus",
     "bike": {
      "zh": "Bluebikes，約 15–20 分鐘：Southwest Corridor Park 自行車道，還在 Fenway at Museum Rd。一般車 $3／30 分鐘，電動車約 $8–10（$3＋每分鐘 $0.33）。下雪或結冰不騎。",
      "en": "Bluebikes, about 15–20 min on the Southwest Corridor Park path; dock at Fenway at Museum Rd. Classic $3 per 30 min, ebike about $8–10 ($3 + $0.33/min). Skip in snow or ice."
     }
    },
    {
     "time": "10:00–17:00",
     "type": "art",
     "art": "art",
     "title": "Museum of Fine Arts, Boston",
     "desc": {
      "zh": "全天慢看 Monet、Renoir、Sargent 與美國藝術；午餐及休息後，下午續看古埃及／努比亞或亞洲藝術。17:00 閉館前離開，不再跨河趕演出。 此為整體參觀時段，已包含下列午餐／休息及館內步行，不是全程連續看展。",
      "en": "Take the full day for Monet, Renoir, Sargent and American art. After lunch and a rest, continue with ancient Egypt / Nubia or Asian art. Leave by the 17:00 closing time. This overall visit window includes the lunch/rest and internal walks below; it is not continuous gallery time."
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
     ],
     "tags": [
      "booked"
     ]
    },
    {
     "time": "12:30–13:30",
     "type": "food",
     "art": "cafe",
     "title": "MFA Garden Cafeteria / New American Café",
     "desc": {
      "zh": "館內午餐並休息；雞肉橘子沙拉 $23、雞肉或豆腐 ramen $25（樣本價），依現場菜單。 展區到餐廳及回展區各估 5–10 分鐘，含在 12:30–13:30；若排隊超時就縮短下午一個展區，不趕路。",
      "en": "Lunch and a rest in the museum; chicken-orange salad $23, chicken or tofu ramen $25 (sample prices); check the menu. Allow 5–10 minutes each way from galleries within 12:30–13:30; if queues run long, shorten an afternoon gallery visit."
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
     "time": {
      "zh": "傍晚",
      "en": "Early evening"
     },
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "返回市中心",
      "en": "Back downtown"
     },
     "desc": {
      "zh": "MFA 出發搭 39 公車返回市中心；太累或天候不佳改叫車。",
      "en": "Bus 39 from the MFA back downtown; use a ride if tired or in poor weather."
     },
     "from": "mfa",
     "to": "stay-bos",
     "mode": "bus"
    },
    {
     "time": {
      "zh": "傍晚",
      "en": "Early evening"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "Chinatown → 晚餐餐廳",
      "en": "Chinatown → dinner"
     },
     "desc": {
      "zh": "Taiwan Cafe／Pho Pasteur／Gaga 均為 Chinatown 候選，依實際選店步行估 5–10 分鐘；主路線圖以 Taiwan Cafe 表示。",
      "en": "Taiwan Cafe / Pho Pasteur / Gaga are Chinatown alternatives; allow 5–10 minutes to the chosen restaurant. The default map uses Taiwan Cafe."
     },
     "from": "stay-bos",
     "to": "taiwancafe",
     "mode": "walk"
    },
    {
     "time": "18:10–20:10",
     "type": "food",
     "art": "lobster",
     "title": "Taiwan Cafe / Pho Pasteur / Gaga Seafood",
     "desc": {
      "zh": "三選一：Taiwan Cafe 台式原塊肉、炒青菜、白飯；Pho Pasteur 河粉（1/9 晚餐已安排，可避開重複）；Gaga 薑蔥龍蝦需另詢價。時段已留足龍蝦所需的兩小時。",
      "en": "Choose one: Taiwan Cafe for Taiwanese braised pork, stir-fried greens and rice; Pho Pasteur for pho (already planned for dinner on Jan 9); or Gaga's ginger-scallion lobster — ask the price. The window allows the two hours lobster needs."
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
    },
    {
     "time": {
      "zh": "晚上",
      "en": "Evening"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "晚餐 → 返回住宿",
      "en": "Dinner → lodging"
     },
     "desc": {
      "zh": "依實際餐廳步行估 5–10 分鐘；一般晚餐不需兩小時，可提早返回。",
      "en": "Allow 5–10 minutes from the chosen restaurant; an ordinary dinner will finish earlier."
     },
     "from": "taiwancafe",
     "to": "stay-bos",
     "mode": "walk"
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
      "zh": "四名女孩與深暗室內、巨大日本花瓶；人物之間的距離、留白與光線。",
      "en": "Four girls in a dark interior with huge Japanese vases; the spacing, emptiness and light between them."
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
   ],
   "weather": {
    "zh": "波士頓一月均溫約 3／-5°C；尚無預報，出發前再查",
    "en": "Boston January average about 3 / -5°C; no forecast yet, check closer to the day"
   }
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
   "stay": "stay-bos",
   "items": [
    {
     "time": {
      "zh": "早上",
      "en": "Morning"
     },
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
     "from": "stay-bos",
     "to": "gardner",
     "mode": "bus"
    },
    {
     "time": "11:00–17:00",
     "type": "art",
     "art": "art",
     "title": "Isabella Stewart Gardner Museum",
     "desc": {
      "zh": "中庭、Sargent《El Jaleo》、Rembrandt、Titian《The Rape of Europa》、歷史房間。 此為整體參觀時段，已包含下列午餐／休息及館內步行，不是全程連續看展。",
      "en": "The courtyard, Sargent's El Jaleo, Rembrandt, Titian's The Rape of Europa and the historic rooms. This overall visit window includes the lunch/rest and internal walks below; it is not continuous gallery time."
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
     ],
     "tags": [
      "booked"
     ]
    },
    {
     "time": "12:30–14:00",
     "type": "food",
     "art": "cafe",
     "title": "Café G",
     "desc": {
      "zh": "季節魚或雞肉配蔬菜，留 90 分鐘。 館內展區往返餐廳各估 5–10 分鐘，包含在 90 分鐘內；保留候位與結帳時間。",
      "en": "Seasonal fish or chicken with vegetables; allow 90 minutes. Allow 5–10 minutes each way between galleries and café within the 90-minute meal, including queues and payment."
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
     "time": {
      "zh": "傍晚",
      "en": "Early evening"
     },
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "返回 Chinatown",
      "en": "Back to Chinatown"
     },
     "desc": {
      "zh": "39 公車。",
      "en": "Bus 39."
     },
     "from": "gardner",
     "to": "stay-bos",
     "mode": "bus"
    },
    {
     "time": "18:00–19:40",
     "type": "private",
     "title": {
      "zh": "私人行程",
      "en": "Private plans"
     }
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
      "zh": "2F Dutch Room（若臨時借展另問）",
      "en": "2nd floor Dutch Room (ask if on loan)"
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
   ],
   "weather": {
    "zh": "波士頓一月均溫約 3／-5°C；尚無預報，出發前再查",
    "en": "Boston January average about 3 / -5°C; no forecast yet, check closer to the day"
   }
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
   "stay": "stay-bos",
   "items": [
    {
     "time": {
      "zh": "早上",
      "en": "Morning"
     },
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
     "from": "stay-bos",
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
      "zh": "歐洲繪畫、亞洲與古代藝術、顏料收藏公開展示視情況。 此為整體參觀時段，已包含下列午餐／休息及館內步行，不是全程連續看展。",
      "en": "European painting, Asian and ancient art; pigment collection display if available. This overall visit window includes the lunch/rest and internal walks below; it is not continuous gallery time."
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
      "zh": "雞肉沙拉或牛肉河粉。 Jenny’s 為館內主方案，展區往返各估 5–10 分鐘，含在 45 分鐘內。Le’s 為館外替代方案：13:00–13:15 走到 Harvard Square、13:15–13:55 用餐、13:55–14:10 到公車站，14:10–15:10 搭車到 BPL；BPL 參觀因此縮短，不再返回美術館搭主方案路線。",
      "en": "Chicken salad or beef pho. Jenny’s is the in-museum main plan: allow 5–10 minutes each way within 45 minutes. Outside Le’s alternative: walk to Harvard Square 13:00–13:15, eat 13:15–13:55, reach the bus stop 13:55–14:10, travel to BPL 14:10–15:10. This shortens BPL viewing; do not return to the museum for the default bus route."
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
     "time": "14:45–16:15",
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
     "time": "16:15–16:30",
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "BPL → Back Bay 晚餐",
      "en": "BPL → Back Bay dinner"
     },
     "desc": {
      "zh": "餐廳未定，估步行 5–10 分鐘，留 15 分鐘；確定訂位後再核對地址。",
      "en": "Restaurant pending: estimated 5–10 minutes walking, with 15 allowed. Recheck once booked."
     },
     "from": "bpl",
     "to": "bpldinner",
     "mode": "walk"
    },
    {
     "time": "16:30–18:15",
     "type": "food",
     "art": "restaurant",
     "title": {
      "zh": "Back Bay / Symphony 晚餐",
      "en": "Dinner in Back Bay / Symphony"
     },
     "desc": {
      "zh": "待選餐廳，魚、雞肉或豆腐配青菜及米飯，留兩小時。 尚未選定餐廳；本安排限定 BPL 附近、步行約 10 分鐘內的店，16:15–16:30 為去程、18:15–18:45 為往 Symphony Hall 的交通。若另選 Symphony 附近餐廳，須重新分配去程，不可套用此地點。",
      "en": "Restaurant TBD: fish, chicken or tofu with greens and rice; allow two hours. Restaurant not selected: this plan assumes one within a ten-minute walk of BPL. Walk there 16:15–16:30; transfer to Symphony Hall 18:15–18:45. A restaurant near Symphony requires a different outbound leg."
     },
     "price": {
      "zh": "約 $18–30",
      "en": "About $18–30"
     },
     "places": [
      "bpldinner"
     ]
    },
    {
     "time": "18:15–18:45",
     "type": "transit",
     "art": "walk",
     "title": "Back Bay → Symphony Hall",
     "desc": {
      "zh": "由所選 Back Bay 餐廳前往 Symphony Hall，步行估 20–30 分鐘，18:45 抵達，留 45 分鐘驗票安檢與入座；餐廳未定，確定後再核對。",
      "en": "From the chosen Back Bay restaurant, allow an estimated 20–30 minutes walking to Symphony Hall by 18:45, leaving 45 minutes for admission and seating. Recheck the route once the restaurant is selected."
     },
     "from": "bpldinner",
     "to": "symphony",
     "mode": "walk"
    },
    {
     "time": "19:30",
     "type": "stage",
     "art": "concert",
     "title": "Boston Symphony Orchestra",
     "desc": {
      "zh": "Andris Nelsons 指揮柴可夫斯基第一《冬日夢幻》及第六《悲愴》，Symphony Hall。想同行的人可用 Under 40 優惠：選位前輸入 promo code「under40」，精選場次 $30，需能出示年齡證明；不適用再買一般票（約 $53 起）。",
      "en": "Andris Nelsons conducts Tchaikovsky's Symphonies No. 1 (Winter Daydreams) and No. 6 (Pathétique) at Symphony Hall. Anyone joining can try the Under 40 offer: enter promo code \"under40\" before choosing seats — $30 for select concerts, proof of age required; otherwise regular tickets from about $53."
     },
     "price": {
      "zh": "Under 40 $30（精選場次）／一般約 $53 起",
      "en": "Under 40 $30 (select concerts) / regular from about $53"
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
        "zh": "Under 40 優惠",
        "en": "Under 40 offer"
       },
       "url": "https://www.bso.org/special-ticket-opportunities"
      }
     ],
     "tags": [
      "booked"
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
      "zh": "蒸汽、鋼鐵與都市現代性；對照 12/28 美國歷史博物館的 America on the Move 交通展。",
      "en": "Steam, iron and urban modernity; compare with America on the Move at the American History Museum (12/28)."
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
      "zh": "選山水、佛教造像或陶瓷，挑一兩件慢慢看。",
      "en": "Pick one or two landscapes, Buddhist sculptures or ceramics and look slowly."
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
   ],
   "weather": {
    "zh": "波士頓一月均溫約 3／-5°C；尚無預報，出發前再查",
    "en": "Boston January average about 3 / -5°C; no forecast yet, check closer to the day"
   }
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
      "zh": "退房",
      "en": "Check-out"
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
      "stay-bos"
     ]
    },
    {
     "time": {
      "zh": "早上",
      "en": "Morning"
     },
     "type": "transit",
     "art": "bus",
     "title": {
      "zh": "前往 Mapparium",
      "en": "To the Mapparium"
     },
     "desc": {
      "zh": "步行或 MBTA 39，10:00 定時場前抵達。",
      "en": "Walk or MBTA 39; arrive before the 10:00 timed entry."
     },
     "from": "stay-bos",
     "to": "mapparium",
     "mode": "bus"
    },
    {
     "time": {
      "zh": "約 10:00–11:00",
      "en": "Approx. 10:00–11:00"
     },
     "type": "maps",
     "art": "globe",
     "title": {
      "zh": "Mapparium 玻璃地球儀",
      "en": "Mapparium"
     },
     "desc": {
      "zh": "1935 年彩色玻璃球、歷史疆界、球內聲學。學生票需學生證，優惠票只能現場購買。",
      "en": "A 1935 stained-glass globe: historic borders and the acoustics inside. Student tickets need valid ID; discounted tickets are sold in person only."
     },
     "price": {
      "zh": "一般 $10／學生 $8",
      "en": "Adult $10 / Student $8"
     },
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
     "time": {
      "zh": "約 11:00–12:00",
      "en": "Approx. 11:00–12:00"
     },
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
     "time": {
      "zh": "約 12:00–13:00",
      "en": "Approx. 12:00–13:00"
     },
     "type": "food",
     "art": "lobster",
     "title": {
      "zh": "Luke’s Lobster / James Hook / Red’s Best",
      "en": "Luke's Lobster / James Hook / Red's Best"
     },
     "desc": {
      "zh": "選擇龍蝦堡午餐：優先 Luke’s Lobster（290 Washington St），點一般份、不升級 Jumbo；James Hook 可點 Regular，Red’s Best 菜單為 6 oz 龍蝦肉。三家未查到半隻熟龍蝦選項。留足點餐、候位與用餐時間；若排隊太久，替代方案為附近簡餐。 主方案抵 Luke’s 的下車步行已含在約 11:00–12:00 交通。若改 James Hook 或 Red’s Best，需在出發前把導航終點改成所選店，預留到店 10–15 分鐘步行緩衝，勿先去 Luke’s 再繞。午餐後到 Old South 的步行另列。",
      "en": "Lobster-roll lunch, preferably Luke’s Lobster (290 Washington St): choose the regular size, not Jumbo. James Hook offers Regular rolls; Red’s Best lists 6 oz lobster meat. No half cooked lobster option was found for these three. Allow time to queue, order and eat; a simple nearby lunch is the alternative if the wait is long. The final walk to Luke’s is included in the approx. 11:00–12:00 transfer. For James Hook or Red’s Best, change the destination before leaving and allow a 10–15 minute walking buffer; do not detour via Luke’s. The post-lunch walk to Old South is separate."
     },
     "price": {
      "zh": "龍蝦堡約 $29–40",
      "en": "Lobster roll about $29–40"
     },
     "places": [
      "lukes",
      "jameshook",
      "redsbest"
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
     "time": {
      "zh": "約 13:00–13:30",
      "en": "Approx. 13:00–13:30"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "龍蝦午餐 → Old South Meeting House",
      "en": "Lobster lunch → Old South Meeting House"
     },
     "desc": {
      "zh": "Luke’s 起步行估 5–10 分鐘；James Hook／Red’s Best 起估 10–15 分鐘，三選一，13:30 入館。若排隊延誤，縮短第二館。",
      "en": "Estimated 5–10 minutes from Luke’s or 10–15 from James Hook / Red’s Best: choose one origin and enter at 13:30. Shorten the second museum if queues run late."
     },
     "from": "lukes",
     "to": "oldsouth",
     "mode": "walk"
    },
    {
     "time": "13:30–15:30",
     "type": "history",
     "art": "history",
     "title": "Old South Meeting House + Old State House",
     "desc": {
      "zh": "先 Old South Meeting House，再步行往 Old State House；兩館合留兩小時（含移動）。以重點展品為主，15:30 結束；若午餐延誤，縮短第二館。 兩館間步行估 5–10 分鐘，已含在 13:30–15:30，並非兩小時都在展廳。",
      "en": "Visit Old South Meeting House, then walk to Old State House; allow two hours including the walk. Focus on highlights and finish by 15:30. If lunch runs late, shorten the second museum. The 5–10 minute walk between the museums is included in 13:30–15:30; it is not two full hours inside galleries."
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
     "time": {
      "zh": "下午",
      "en": "Afternoon"
     },
     "type": "transit",
     "art": "walk",
     "title": {
      "zh": "返回住宿取行李",
      "en": "Back to the lodging for luggage"
     },
     "desc": {
      "zh": "從歷史館區返回住宿取寄存行李，預留交通及櫃台等候。",
      "en": "Return from the historic museums and collect stored luggage, allowing for travel and desk queues."
     },
     "from": "oldstate",
     "to": "stay-bos",
     "mode": "walk"
    },
    {
     "time": {
      "zh": "下午",
      "en": "Afternoon"
     },
     "type": "transit",
     "art": "globe",
     "title": {
      "zh": "離開波士頓，旅程結束",
      "en": "Leave Boston: end of the journey"
     },
     "desc": {
      "zh": "取行李後出發，結束東岸冬季旅程。",
      "en": "Collect the bags and set off; the East Coast winter journey ends."
     }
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
    }
   ],
   "weather": {
    "zh": "波士頓一月均溫約 3／-5°C；尚無預報，出發前再查",
    "en": "Boston January average about 3 / -5°C; no forecast yet, check closer to the day"
   }
  }
 ],
 "homeLabel": {
  "zh": "旅程結束",
  "en": "End of the journey"
 }
};
