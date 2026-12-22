/* Places: key -> { name, city (dc|phl|nyc|bos|mw), kind (place|dish|area), q (Google Maps query),
   ll [lat, lng] (map marker; omit = no marker), photo { src, page, by, lic } }.
   kind 'dish' photos are labelled "dish, illustrative"; 'area' photos "neighbourhood". */
window.PLACES = {
 "istreet": {
  "name": "Chinatown, Washington DC",
  "city": "dc",
  "kind": "area",
  "q": "Chinatown, Washington, DC",
  "ll": [
   38.8996,
   -77.0219
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Friendship_Archway_Washington%2C_D.C.jpg/960px-Friendship_Archway_Washington%2C_D.C.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Friendship_Archway_Washington,_D.C.jpg",
   "by": "APK",
   "lic": "CC BY 4.0"
  }
 },
 "msn": {
  "name": "Home",
  "city": "mw",
  "kind": "place"
 },
 "ord": {
  "name": "O'Hare International Airport (ORD)",
  "city": "mw",
  "kind": "place",
  "q": "O'Hare International Airport",
  "ll": [
   41.97861,
   -87.90472
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/O%27Hare_International_Airport_%28Iss069e037725%29_%28cropped%29.jpg/960px-O%27Hare_International_Airport_%28Iss069e037725%29_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:O%27Hare_International_Airport_(Iss069e037725)_(cropped).jpg",
   "by": "NASA Johnson Space Center",
   "lic": "Public domain"
  }
 },
 "bwi": {
  "name": "BWI Airport",
  "city": "dc",
  "kind": "place",
  "q": "Baltimore/Washington International Airport",
  "ll": [
   39.17528,
   -76.66833
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/BWI_airport_terminal.jpg/960px-BWI_airport_terminal.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:BWI_airport_terminal.jpg",
   "by": "JGHowes",
   "lic": "Attribution"
  }
 },
 "bwirail": {
  "name": "BWI Rail Station",
  "city": "dc",
  "kind": "place",
  "q": "BWI Marshall Airport Rail Station",
  "ll": [
   39.19238,
   -76.69465
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/2017_BWI_Rail_Station_01.jpg/960px-2017_BWI_Rail_Station_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:2017_BWI_Rail_Station_01.jpg",
   "by": "Farragutful",
   "lic": "CC BY-SA 4.0"
  }
 },
 "union_dc": {
  "name": "Washington Union Station",
  "city": "dc",
  "kind": "place",
  "q": "Washington Union Station",
  "ll": [
   38.89731,
   -77.00626
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Union_Station_Washington_DC.jpg/960px-Union_Station_Washington_DC.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Union_Station_Washington_DC.jpg",
   "by": "VeggieGarden",
   "lic": "CC BY-SA 4.0"
  }
 },
 "nga": {
  "name": "National Gallery of Art",
  "city": "dc",
  "kind": "place",
  "q": "National Gallery of Art, Washington, DC",
  "ll": [
   38.8914,
   -77.02
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/National_Gallery_of_Art_-_2026_%2855255088792%29.jpg/960px-National_Gallery_of_Art_-_2026_%2855255088792%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:National_Gallery_of_Art_-_2026_(55255088792).jpg",
   "by": "ajay_suresh",
   "lic": "CC BY 4.0"
  }
 },
 "sweetgreen_pq": {
  "name": "Sweetgreen Penn Quarter",
  "city": "dc",
  "kind": "dish",
  "q": "Sweetgreen Penn Quarter, Washington, DC",
  "ll": [
   38.89879,
   -77.02107
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Salad_platter.jpg/960px-Salad_platter.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Salad_platter.jpg",
   "by": "fir0002 flagstaffotos [at] gmail.com Canon 20D + Canon 17-40",
   "lic": "GFDL 1.2"
  }
 },
 "baansiam": {
  "name": "Baan Siam",
  "city": "dc",
  "kind": "dish",
  "q": "Baan Siam, 425 I St NW, Washington, DC",
  "ll": [
   38.90165,
   -77.01695
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Khao_Soi_Northern_Thai_food_%E0%B8%82%E0%B9%89%E0%B8%B2%E0%B8%A7%E0%B8%8B%E0%B8%AD%E0%B8%A2_%E0%B8%9C%E0%B8%B1%E0%B8%81%E0%B8%94%E0%B8%AD%E0%B8%87.jpg/960px-Khao_Soi_Northern_Thai_food_%E0%B8%82%E0%B9%89%E0%B8%B2%E0%B8%A7%E0%B8%8B%E0%B8%AD%E0%B8%A2_%E0%B8%9C%E0%B8%B1%E0%B8%81%E0%B8%94%E0%B8%AD%E0%B8%87.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Khao_Soi_Northern_Thai_food_%E0%B8%82%E0%B9%89%E0%B8%B2%E0%B8%A7%E0%B8%8B%E0%B8%AD%E0%B8%A2_%E0%B8%9C%E0%B8%B1%E0%B8%81%E0%B8%94%E0%B8%AD%E0%B8%87.jpg",
   "by": "Chainwit.",
   "lic": "CC BY-SA 4.0"
  }
 },
 "fords": {
  "name": "Ford's Theatre",
  "city": "dc",
  "kind": "place",
  "q": "Ford's Theatre, Washington, DC",
  "ll": [
   38.89667,
   -77.02583
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Ford%27s_Theatre_-_2026_%2855266858418%29.jpg/960px-Ford%27s_Theatre_-_2026_%2855266858418%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Ford%27s_Theatre_-_2026_(55266858418).jpg",
   "by": "ajay_suresh",
   "lic": "CC BY 4.0"
  }
 },
 "nmah": {
  "name": "National Museum of American History",
  "city": "dc",
  "kind": "place",
  "q": "National Museum of American History",
  "ll": [
   38.89111,
   -77.03
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/National_Museum_of_American_History_1.jpg/960px-National_Museum_of_American_History_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:National_Museum_of_American_History_1.jpg",
   "by": "G. Edward Johnson",
   "lic": "CC BY 4.0"
  }
 },
 "irish": {
  "name": "Irish Channel Restaurant & Pub",
  "city": "dc",
  "kind": "dish",
  "q": "Irish Channel Restaurant & Pub, 500 H St NW, Washington, DC",
  "ll": [
   38.8994,
   -77.01917
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Homerton_College_-_Shepherd%27s_pie_%28cropped%29.jpg/960px-Homerton_College_-_Shepherd%27s_pie_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Homerton_College_-_Shepherd%27s_pie_(cropped).jpg",
   "by": "Oxfordian Kissuth",
   "lic": "CC BY-SA 3.0"
  }
 },
 "warner": {
  "name": "Warner Theatre",
  "city": "dc",
  "kind": "place",
  "q": "Warner Theatre, Washington, DC",
  "ll": [
   38.8967,
   -77.029
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Warner_Theatre.jpg/960px-Warner_Theatre.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Warner_Theatre.jpg",
   "by": "APK",
   "lic": "CC BY-SA 4.0"
  }
 },
 "npg": {
  "name": "National Portrait Gallery / SAAM",
  "city": "dc",
  "kind": "place",
  "q": "National Portrait Gallery, Washington, DC",
  "ll": [
   38.89781,
   -77.023
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Modern_and_Contemporary_Art_at_the_Smithsonian_American_Art_Museum.jpg/960px-Modern_and_Contemporary_Art_at_the_Smithsonian_American_Art_Museum.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Modern_and_Contemporary_Art_at_the_Smithsonian_American_Art_Museum.jpg",
   "by": "Smithsonian American Art Museum",
   "lic": "CC BY-SA 3.0"
  }
 },
 "tous": {
  "name": "TOUS les JOURS (Luna Hall)",
  "city": "dc",
  "kind": "dish",
  "q": "TOUS les JOURS, 625 H St NW, Washington, DC",
  "ll": [
   38.8995,
   -77.0207
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Croissant-Petr_Kratochvil.jpg/960px-Croissant-Petr_Kratochvil.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Croissant-Petr_Kratochvil.jpg",
   "by": "Petr Kratochvil",
   "lic": "CC0"
  }
 },
 "chercher": {
  "name": "Chercher Ethiopian Restaurant",
  "city": "dc",
  "kind": "dish",
  "q": "Chercher Ethiopian Restaurant, 1334 9th St NW, Washington, DC",
  "ll": [
   38.90836,
   -77.02417
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Injera_with_eight_kinds_of_stew.jpg/960px-Injera_with_eight_kinds_of_stew.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Injera_with_eight_kinds_of_stew.jpg",
   "by": "Artem.G",
   "lic": "CC BY-SA 4.0"
  }
 },
 "signature": {
  "name": "Signature Theatre",
  "city": "dc",
  "kind": "place",
  "q": "Signature Theatre, Arlington, VA",
  "ll": [
   38.84089,
   -77.09011
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Signature_Theatre_and_Shirlington_Library%3B_Shirlington%2C_Arlington%2C_VA%3B_2014-05-17.jpg/960px-Signature_Theatre_and_Shirlington_Library%3B_Shirlington%2C_Arlington%2C_VA%3B_2014-05-17.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Signature_Theatre_and_Shirlington_Library;_Shirlington,_Arlington,_VA;_2014-05-17.jpg",
   "by": "Emw",
   "lic": "CC BY-SA 3.0"
  }
 },
 "capitol": {
  "name": "U.S. Capitol Visitor Center",
  "city": "dc",
  "kind": "place",
  "q": "U.S. Capitol Visitor Center",
  "ll": [
   38.8896,
   -77.0075
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/United_States_Capitol_-_west_front.jpg/960px-United_States_Capitol_-_west_front.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:United_States_Capitol_-_west_front.jpg",
   "by": "Architect of the Capitol",
   "lic": "Public domain"
  }
 },
 "loc": {
  "name": "Library of Congress",
  "city": "dc",
  "kind": "place",
  "q": "Library of Congress Thomas Jefferson Building",
  "ll": [
   38.8887,
   -77.0046
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Flickr_-_USCapitol_-_Great_Hall_of_the_Library_of_Congress.jpg/960px-Flickr_-_USCapitol_-_Great_Hall_of_the_Library_of_Congress.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Flickr_-_USCapitol_-_Great_Hall_of_the_Library_of_Congress.jpg",
   "by": "USCapitol",
   "lic": "Public domain"
  }
 },
 "natltheatre": {
  "name": "National Theatre",
  "city": "dc",
  "kind": "place",
  "q": "National Theatre, 1321 Pennsylvania Ave NW, Washington, DC",
  "ll": [
   38.8963,
   -77.0305
  ],
  "photo": {
   "src": "images/national-theatre.jpg",
   "page": "https://commons.wikimedia.org/wiki/File:National_Theatre_Washington_DC.jpg",
   "by": "Photo: Andreas Praefcke",
   "lic": "CC BY 3.0"
  }
 },
 "nmaahc": {
  "name": "NMAAHC",
  "city": "dc",
  "kind": "place",
  "q": "National Museum of African American History and Culture",
  "ll": [
   38.89111,
   -77.03278
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/National_Museum_of_African_American_History_and_Culture_in_February_2020.jpg/960px-National_Museum_of_African_American_History_and_Culture_in_February_2020.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:National_Museum_of_African_American_History_and_Culture_in_February_2020.jpg",
   "by": "Frank Schulenburg",
   "lic": "CC BY-SA 4.0"
  }
 },
 "natgeo": {
  "name": "National Geographic Museum of Exploration",
  "city": "dc",
  "kind": "place",
  "q": "National Geographic Museum of Exploration, 1145 17th St NW, Washington, DC",
  "ll": [
   38.9051,
   -77.0379
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/National_Geographic_Society_Administration_Building.JPG/960px-National_Geographic_Society_Administration_Building.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:National_Geographic_Society_Administration_Building.JPG",
   "by": "APK",
   "lic": "CC BY-SA 3.0"
  }
 },
 "falafel": {
  "name": "Falafel Inc.",
  "city": "dc",
  "kind": "dish",
  "q": "Falafel Inc, Washington, DC",
  "ll": [
   38.90615,
   -77.04196
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Falafels_2.jpg/960px-Falafels_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Falafels_2.jpg",
   "by": "Popo le Chien",
   "lic": "CC BY-SA 3.0"
  }
 },
 "peoples": {
  "name": "The People's House",
  "city": "dc",
  "kind": "place",
  "q": "The People’s House: A White House Experience, Washington, DC",
  "ll": [
   38.89864,
   -77.03986
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/White_House_north_and_south_sides.jpg/960px-White_House_north_and_south_sides.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:White_House_north_and_south_sides.jpg",
   "by": "(top)Cezary p(bottom)MattWade",
   "lic": "CC BY-SA 4.0"
  }
 },
 "apple": {
  "name": "Old City, Philadelphia",
  "city": "phl",
  "kind": "area",
  "q": "Old City, Philadelphia, PA",
  "ll": [
   39.9522,
   -75.1446
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Elfreth%27s_Alley.JPG/960px-Elfreth%27s_Alley.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Elfreth%27s_Alley.JPG",
   "by": "Photo: Mr. Kjetil Ree.",
   "lic": "CC BY-SA 3.0"
  }
 },
 "30th": {
  "name": "30th Street Station",
  "city": "phl",
  "kind": "place",
  "q": "30th Street Station, Philadelphia",
  "ll": [
   39.95583,
   -75.18194
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/The_west_entrance_of_the_30th_Street_Station_serving_Amtrak%2C_SEPTA%2C_and_NJ_Transit_trains_in_Philadelphia%2C_Pennsylvania%2C_viewed_from_John_F._Kennedy_Boulevard_03.jpg/960px-thumbnail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:The_west_entrance_of_the_30th_Street_Station_serving_Amtrak,_SEPTA,_and_NJ_Transit_trains_in_Philadelphia,_Pennsylvania,_viewed_from_John_F._Kennedy_Boulevard_03.jpg",
   "by": "Harrison Keely",
   "lic": "CC BY 4.0"
  }
 },
 "hengfeng": {
  "name": "Heng Feng Hand Drawn Noodles",
  "city": "phl",
  "kind": "dish",
  "q": "Heng Feng Hand Drawn Noodles, 123 N 10th St, Philadelphia, PA",
  "ll": [
   39.95416,
   -75.1559
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Lanzhou_La_Mian.jpg/960px-Lanzhou_La_Mian.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Lanzhou_La_Mian.jpg",
   "by": "MDRX",
   "lic": "CC BY-SA 4.0"
  }
 },
 "vietnamrest": {
  "name": "Vietnam Restaurant",
  "city": "phl",
  "kind": "dish",
  "q": "Vietnam Restaurant, 221 N 11th St, Philadelphia, PA",
  "ll": [
   39.95631,
   -75.15712
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Bowl_of_Meatball_pho.jpg/960px-Bowl_of_Meatball_pho.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Bowl_of_Meatball_pho.jpg",
   "by": "SerraKnightz",
   "lic": "CC BY 4.0"
  }
 },
 "pma": {
  "name": "Philadelphia Museum of Art",
  "city": "phl",
  "kind": "place",
  "q": "Philadelphia Museum of Art",
  "ll": [
   39.966,
   -75.181
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/PhiladelphiaMuseumOfArt2017.jpg/960px-PhiladelphiaMuseumOfArt2017.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:PhiladelphiaMuseumOfArt2017.jpg",
   "by": "Meihe Chen",
   "lic": "CC BY-SA 4.0"
  }
 },
 "zorbas": {
  "name": "Zorba's Tavern",
  "city": "phl",
  "kind": "dish",
  "q": "Zorba's Tavern, 2230 Fairmount Ave, Philadelphia, PA",
  "ll": [
   39.96711,
   -75.17489
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Greece_Food_Horiatiki.JPG/960px-Greece_Food_Horiatiki.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Greece_Food_Horiatiki.JPG",
   "by": "User:Jpatokal",
   "lic": "CC BY-SA 4.0"
  }
 },
 "rodin": {
  "name": "Rodin Museum",
  "city": "phl",
  "kind": "place",
  "q": "Rodin Museum, Philadelphia",
  "ll": [
   39.9617,
   -75.1739
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Rodin_Museum_entrance_in_Philadelphia%2C_Pennsylvania.jpg/960px-Rodin_Museum_entrance_in_Philadelphia%2C_Pennsylvania.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Rodin_Museum_entrance_in_Philadelphia,_Pennsylvania.jpg",
   "by": "Nolabob",
   "lic": "CC BY-SA 4.0"
  }
 },
 "walnut": {
  "name": "Walnut Street Theatre",
  "city": "phl",
  "kind": "place",
  "q": "Walnut Street Theatre, Philadelphia",
  "ll": [
   39.94833,
   -75.15556
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Walnut_Street_Theatre_%2853590488689%29.jpg/960px-Walnut_Street_Theatre_%2853590488689%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Walnut_Street_Theatre_(53590488689).jpg",
   "by": "ajay_suresh",
   "lic": "CC BY 2.0"
  }
 },
 "barnes": {
  "name": "Barnes Foundation",
  "city": "phl",
  "kind": "place",
  "q": "Barnes Foundation, Philadelphia",
  "ll": [
   39.9605,
   -75.1727
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Barnes_Foundation_%2853574516274%29.jpg/960px-Barnes_Foundation_%2853574516274%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Barnes_Foundation_(53574516274).jpg",
   "by": "ajay_suresh",
   "lic": "CC BY 2.0"
  }
 },
 "miller": {
  "name": "Miller Theater",
  "city": "phl",
  "kind": "place",
  "q": "Miller Theater, 250 S Broad St, Philadelphia, PA",
  "ll": [
   39.9476,
   -75.1648
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Miller_Theater_%28Philadelphia%29_%2853590374088%29.jpg/960px-Miller_Theater_%28Philadelphia%29_%2853590374088%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Miller_Theater_(Philadelphia)_(53590374088).jpg",
   "by": "ajay_suresh",
   "lic": "CC BY 2.0"
  }
 },
 "rtm": {
  "name": "Reading Terminal Market",
  "city": "phl",
  "kind": "place",
  "q": "Reading Terminal Market, Philadelphia",
  "ll": [
   39.9534,
   -75.15901
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Reading_Terminal_Market_%2853587020195%29.jpg/960px-Reading_Terminal_Market_%2853587020195%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Reading_Terminal_Market_(53587020195).jpg",
   "by": "ajay_suresh",
   "lic": "CC BY 2.0"
  }
 },
 "liberty": {
  "name": "Liberty Bell & Independence Hall",
  "city": "phl",
  "kind": "place",
  "q": "Liberty Bell Center, Philadelphia",
  "ll": [
   39.94944,
   -75.15028
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Liberty_Bell_2017a.jpg/960px-Liberty_Bell_2017a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Liberty_Bell_2017a.jpg",
   "by": "William Zhang",
   "lic": "CC BY 2.0"
  }
 },
 "moynihan": {
  "name": "Moynihan Train Hall",
  "city": "nyc",
  "kind": "place",
  "q": "Moynihan Train Hall, New York",
  "ll": [
   40.75111,
   -73.99528
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Moynihan_Train_Hall_interior%2C_Dec_27_2022.jpg/960px-Moynihan_Train_Hall_interior%2C_Dec_27_2022.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Moynihan_Train_Hall_interior,_Dec_27_2022.jpg",
   "by": "D. Benjamin Miller",
   "lic": "CC0"
  }
 },
 "hinyc": {
  "name": "Upper West Side, Manhattan",
  "city": "nyc",
  "kind": "area",
  "q": "Upper West Side, New York, NY",
  "ll": [
   40.787,
   -73.9754
  ],
  "photo": {
   "src": "images/upper-west-side.jpg",
   "page": "https://commons.wikimedia.org/wiki/File:Upper_West_Side_2007.jpg",
   "by": "Nmattson10 at English Wikipedia",
   "lic": "Public domain"
  }
 },
 "broadwaytheatre": {
  "name": "Broadway Theatre",
  "city": "nyc",
  "kind": "place",
  "q": "Broadway Theatre, 1681 Broadway, New York",
  "ll": [
   40.7633,
   -73.9831
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/King_Kong_at_the_Broadway_Theater_%2848047447453%29.jpg/960px-King_Kong_at_the_Broadway_Theater_%2848047447453%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:King_Kong_at_the_Broadway_Theater_(48047447453).jpg",
   "by": "Ajay Suresh from New York, NY, USA",
   "lic": "CC BY 2.0"
  }
 },
 "met": {
  "name": "The Met Fifth Avenue",
  "city": "nyc",
  "kind": "place",
  "q": "The Metropolitan Museum of Art, New York",
  "ll": [
   40.7794,
   -73.9631
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Metropolitan_Museum_of_Art_%28The_Met%29_-_Central_Park%2C_NYC.jpg/960px-Metropolitan_Museum_of_Art_%28The_Met%29_-_Central_Park%2C_NYC.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Metropolitan_Museum_of_Art_(The_Met)_-_Central_Park,_NYC.jpg",
   "by": "Hugo Schneider",
   "lic": "CC BY-SA 2.0"
  }
 },
 "emperor": {
  "name": "Emperor Dumpling (Midtown)",
  "city": "nyc",
  "kind": "dish",
  "q": "Emperor Dumpling, 820 6th Ave, New York, NY",
  "ll": [
   40.74618,
   -73.99018
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Lanzhou_La_Mian.jpg/960px-Lanzhou_La_Mian.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Lanzhou_La_Mian.jpg",
   "by": "MDRX",
   "lic": "CC BY-SA 4.0"
  }
 },
 "belasco": {
  "name": "Belasco Theatre",
  "city": "nyc",
  "kind": "place",
  "q": "Belasco Theatre, New York",
  "ll": [
   40.75667,
   -73.98389
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Belasco_Theatre_%2852302749285%29.jpg/960px-Belasco_Theatre_%2852302749285%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Belasco_Theatre_(52302749285).jpg",
   "by": "ajay_suresh",
   "lic": "CC BY 2.0"
  }
 },
 "moma": {
  "name": "MoMA",
  "city": "nyc",
  "kind": "place",
  "q": "The Museum of Modern Art, New York",
  "ll": [
   40.7617,
   -73.9775
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/MoMa_NY_USA_1.jpg/960px-MoMa_NY_USA_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:MoMa_NY_USA_1.jpg",
   "by": "hibino",
   "lic": "CC BY 2.0"
  }
 },
 "naya": {
  "name": "NAYA Midtown",
  "city": "nyc",
  "kind": "dish",
  "q": "NAYA, 488 Madison Ave, New York, NY",
  "ll": [
   40.7548,
   -73.9757
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Shawarma_2.jpg/960px-Shawarma_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Shawarma_2.jpg",
   "by": "Vis M",
   "lic": "CC BY-SA 4.0"
  }
 },
 "elephant": {
  "name": "Elephant Ear Thai (Midtown)",
  "city": "nyc",
  "kind": "dish",
  "q": "Elephant Ear Thai, New York, NY",
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Tom_yam_kung_maenam.jpg/960px-Tom_yam_kung_maenam.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Tom_yam_kung_maenam.jpg",
   "by": "Takeaway",
   "lic": "CC BY-SA 3.0"
  }
 },
 "neilsimon": {
  "name": "Neil Simon Theatre",
  "city": "nyc",
  "kind": "place",
  "q": "Neil Simon Theatre, New York",
  "ll": [
   40.76306,
   -73.98444
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Neil_Simon_Theatre_%2848269598196%29.jpg/960px-Neil_Simon_Theatre_%2848269598196%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Neil_Simon_Theatre_(48269598196).jpg",
   "by": "Ajay Suresh from New York, NY, USA",
   "lic": "CC BY 2.0"
  }
 },
 "burgerlobster": {
  "name": "Burger & Lobster Bryant Park",
  "city": "nyc",
  "kind": "dish",
  "q": "Burger & Lobster Bryant Park, 39 W 40th St, New York, NY",
  "ll": [
   40.75281,
   -73.98305
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/KreeftbijDenOsse.jpg/960px-KreeftbijDenOsse.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:KreeftbijDenOsse.jpg",
   "by": "Bart Braun",
   "lic": "Public domain"
  }
 },
 "lyric": {
  "name": "Lyric Theatre",
  "city": "nyc",
  "kind": "place",
  "q": "Lyric Theatre, 214 W 43rd St, New York",
  "ll": [
   40.75694,
   -73.98778
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Ny-lyric-theatre.jpg/960px-Ny-lyric-theatre.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Ny-lyric-theatre.jpg",
   "by": "Americasroof at en.wikipedia",
   "lic": "CC BY-SA 3.0"
  }
 },
 "nypl": {
  "name": "New York Public Library",
  "city": "nyc",
  "kind": "place",
  "q": "Stephen A. Schwarzman Building, New York Public Library",
  "ll": [
   40.75306,
   -73.98194
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/New_York_Public_Library_-_Main_Branch_%2851396225599%29.jpg/960px-New_York_Public_Library_-_Main_Branch_%2851396225599%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:New_York_Public_Library_-_Main_Branch_(51396225599).jpg",
   "by": "ajay_suresh",
   "lic": "CC BY 2.0"
  }
 },
 "ollies": {
  "name": "Ollie's Sichuan",
  "city": "nyc",
  "kind": "dish",
  "q": "Ollie's Sichuan, New York, NY",
  "ll": [
   40.75884,
   -73.99319
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Dan-dan_noodles%2C_Shanghai.jpg/960px-Dan-dan_noodles%2C_Shanghai.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Dan-dan_noodles,_Shanghai.jpg",
   "by": "Steven G. Johnson",
   "lic": "CC BY-SA 3.0"
  }
 },
 "morgan": {
  "name": "The Morgan Library & Museum",
  "city": "nyc",
  "kind": "place",
  "q": "The Morgan Library & Museum, New York",
  "ll": [
   40.74917,
   -73.98139
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Morgan_Library_%26_Museum%2C_New_York_2017_02.jpg/960px-Morgan_Library_%26_Museum%2C_New_York_2017_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Morgan_Library_%26_Museum,_New_York_2017_02.jpg",
   "by": "Photograph by Mike Peel (www.mikepeel.net).",
   "lic": "CC BY-SA 4.0"
  }
 },
 "golden": {
  "name": "Golden Theatre",
  "city": "nyc",
  "kind": "place",
  "q": "John Golden Theatre, 252 W 45th St, New York",
  "ll": [
   40.75875,
   -73.98794
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/John_Golden_Theatre_-_Operation_Mincemeat_%2855282653092%29.jpg/960px-John_Golden_Theatre_-_Operation_Mincemeat_%2855282653092%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:John_Golden_Theatre_-_Operation_Mincemeat_(55282653092).jpg",
   "by": "Ajay Suresh",
   "lic": "CC BY 4.0"
  }
 },
 "southstation": {
  "name": "South Station",
  "city": "bos",
  "kind": "place",
  "q": "South Station, Boston",
  "ll": [
   42.35194,
   -71.05528
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/South_Station_-_Boston_%2854960819568%29.jpg/960px-South_Station_-_Boston_%2854960819568%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:South_Station_-_Boston_(54960819568).jpg",
   "by": "ajay_suresh",
   "lic": "CC BY 4.0"
  }
 },
 "hiboston": {
  "name": "Chinatown, Boston",
  "city": "bos",
  "kind": "area",
  "q": "Chinatown, Boston, MA",
  "ll": [
   42.3512,
   -71.0605
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Boston_Chinatown_Paifang.jpg/960px-Boston_Chinatown_Paifang.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Boston_Chinatown_Paifang.jpg",
   "by": "Ingfbruno",
   "lic": "CC BY-SA 3.0"
  }
 },
 "phopasteur": {
  "name": "Pho Pasteur",
  "city": "bos",
  "kind": "dish",
  "q": "Pho Pasteur, 682 Washington St, Boston, MA",
  "ll": [
   42.35148,
   -71.06268
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Bowl_of_Meatball_pho.jpg/960px-Bowl_of_Meatball_pho.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Bowl_of_Meatball_pho.jpg",
   "by": "SerraKnightz",
   "lic": "CC BY 4.0"
  }
 },
 "mfa": {
  "name": "Museum of Fine Arts, Boston",
  "city": "bos",
  "kind": "place",
  "q": "Museum of Fine Arts, Boston",
  "ll": [
   42.3394,
   -71.0942
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Museum_of_Fine_Arts%2C_Boston_%2854954248311%29.jpg/960px-Museum_of_Fine_Arts%2C_Boston_%2854954248311%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Museum_of_Fine_Arts,_Boston_(54954248311).jpg",
   "by": "ajay_suresh",
   "lic": "CC BY 4.0"
  }
 },
 "loeb": {
  "name": "Loeb Drama Center",
  "city": "bos",
  "kind": "place",
  "q": "Loeb Drama Center, 64 Brattle St, Cambridge, MA",
  "ll": [
   42.3765,
   -71.1238
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/American_Repertory_Theater_-_Loeb_Drama_Center_%2854939977987%29.jpg/960px-American_Repertory_Theater_-_Loeb_Drama_Center_%2854939977987%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:American_Repertory_Theater_-_Loeb_Drama_Center_(54939977987).jpg",
   "by": "ajay_suresh",
   "lic": "CC BY 4.0"
  }
 },
 "taiwancafe": {
  "name": "Taiwan Cafe",
  "city": "bos",
  "kind": "dish",
  "q": "Taiwan Cafe, 34 Oxford St, Boston, MA",
  "ll": [
   42.35147,
   -71.06026
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Taiwanese_khong_bah_png%2C_Tofu%2C_Milkfish_Skin_Soup.jpg/960px-Taiwanese_khong_bah_png%2C_Tofu%2C_Milkfish_Skin_Soup.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Taiwanese_khong_bah_png,_Tofu,_Milkfish_Skin_Soup.jpg",
   "by": "迷惘的人生",
   "lic": "CC BY-SA 2.0"
  }
 },
 "gardner": {
  "name": "Isabella Stewart Gardner Museum",
  "city": "bos",
  "kind": "place",
  "q": "Isabella Stewart Gardner Museum, Boston",
  "ll": [
   42.3382,
   -71.0991
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/IsabellaStewartGardenerMuseumMainLobby.jpg/960px-IsabellaStewartGardenerMuseumMainLobby.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:IsabellaStewartGardenerMuseumMainLobby.jpg",
   "by": "Amoran002",
   "lic": "CC BY-SA 4.0"
  }
 },
 "gaga": {
  "name": "Gaga Seafood",
  "city": "bos",
  "kind": "dish",
  "q": "Gaga Seafood Restaurant, 25 Tyler St, Boston, MA",
  "ll": [
   42.35069,
   -71.06087
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/KreeftbijDenOsse.jpg/960px-KreeftbijDenOsse.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:KreeftbijDenOsse.jpg",
   "by": "Bart Braun",
   "lic": "Public domain"
  }
 },
 "harvardart": {
  "name": "Harvard Art Museums",
  "city": "bos",
  "kind": "place",
  "q": "Harvard Art Museums, 32 Quincy St, Cambridge, MA",
  "ll": [
   42.3742,
   -71.1147
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Fogg_Art_Museum_-_Harvard_Art_Museums_%2854941056523%29.jpg/960px-Fogg_Art_Museum_-_Harvard_Art_Museums_%2854941056523%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Fogg_Art_Museum_-_Harvard_Art_Museums_(54941056523).jpg",
   "by": "ajay_suresh",
   "lic": "CC BY 4.0"
  }
 },
 "bpl": {
  "name": "Boston Public Library",
  "city": "bos",
  "kind": "place",
  "q": "Boston Public Library, Central Library, Boston",
  "ll": [
   42.34932,
   -71.07827
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Boston_Public_Library_courtyard_-_DPLA_-_f19b92a6ff523e827372084ce15eedff.jpg/960px-Boston_Public_Library_courtyard_-_DPLA_-_f19b92a6ff523e827372084ce15eedff.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Boston_Public_Library_courtyard_-_DPLA_-_f19b92a6ff523e827372084ce15eedff.jpg",
   "by": "unknown",
   "lic": "Public domain"
  }
 },
 "symphony": {
  "name": "Symphony Hall",
  "city": "bos",
  "kind": "place",
  "q": "Symphony Hall, Boston",
  "ll": [
   42.34283,
   -71.08569
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Symphony_Hall_Boston_interior.agr.jpg/960px-Symphony_Hall_Boston_interior.agr.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Symphony_Hall_Boston_interior.agr.jpg",
   "by": "ArnoldReinhold",
   "lic": "CC BY 3.0"
  }
 },
 "mapparium": {
  "name": "Mapparium",
  "city": "bos",
  "kind": "place",
  "q": "Mapparium, Mary Baker Eddy Library, Boston",
  "ll": [
   42.34521,
   -71.08636
  ],
  "photo": {
   "src": "https://upload.wikimedia.org/wikipedia/commons/a/a8/Exterior_of_The_Mary_Baker_Eddy_Library.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
   "page": "https://commons.wikimedia.org/wiki/File:Exterior_of_The_Mary_Baker_Eddy_Library.jpg",
   "by": "Mark Thayer, The Mary Baker Eddy Library",
   "lic": "Attribution"
  }
 },
 "lukes": {
  "name": "Luke's Lobster",
  "city": "bos",
  "kind": "dish",
  "q": "Luke's Lobster Downtown Crossing, Boston, MA",
  "ll": [
   42.3557,
   -71.0603
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Lobster_Roll.png/960px-Lobster_Roll.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Lobster_Roll.png",
   "by": "Maguy23",
   "lic": "CC BY-SA 4.0"
  }
 },
 "oldsouth": {
  "name": "Old South Meeting House",
  "city": "bos",
  "kind": "place",
  "q": "Old South Meeting House, Boston",
  "ll": [
   42.35694,
   -71.05861
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Old_South_Meeting_House%2C_Boston%2C_MA%2C_2023-02-21_01.jpg/960px-Old_South_Meeting_House%2C_Boston%2C_MA%2C_2023-02-21_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Old_South_Meeting_House,_Boston,_MA,_2023-02-21_01.jpg",
   "by": "Crisco 1492",
   "lic": "CC BY-SA 4.0"
  }
 },
 "oldstate": {
  "name": "Old State House",
  "city": "bos",
  "kind": "place",
  "q": "Old State House, Boston",
  "ll": [
   42.35875,
   -71.05747
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Old_State_House%2C_Washington_St%2C_Boston_%28493457%29_%2810773321993%29.jpg/960px-Old_State_House%2C_Washington_St%2C_Boston_%28493457%29_%2810773321993%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Old_State_House,_Washington_St,_Boston_(493457)_(10773321993).jpg",
   "by": "Robert Linsdell from St. Andrews, Canada",
   "lic": "CC BY 2.0"
  }
 },
 "athenaeum": {
  "name": "Boston Athenaeum",
  "city": "bos",
  "kind": "place",
  "q": "Boston Athenaeum",
  "ll": [
   42.35804,
   -71.06216
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Boston_Athenaeum_%2854958906703%29.jpg/960px-Boston_Athenaeum_%2854958906703%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Boston_Athenaeum_(54958906703).jpg",
   "by": "ajay_suresh",
   "lic": "CC BY 4.0"
  }
 },
 "logan": {
  "name": "Boston Logan Airport",
  "city": "bos",
  "kind": "place",
  "q": "Boston Logan International Airport",
  "ll": [
   42.36306,
   -71.00639
  ],
  "photo": {
   "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Boston_Logan_International_Airport_on_Massachusetts_Bay_%28iss072e311839%29_%28cropped%29.jpg/960px-Boston_Logan_International_Airport_on_Massachusetts_Bay_%28iss072e311839%29_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
   "page": "https://commons.wikimedia.org/wiki/File:Boston_Logan_International_Airport_on_Massachusetts_Bay_(iss072e311839)_(cropped).jpg",
   "by": "NASA Johnson Space Center",
   "lic": "Public domain"
  }
 },
 "pqdinner": {
  "name": "Penn Quarter restaurants",
  "city": "dc",
  "kind": "area",
  "q": "restaurants near National Theatre, Washington, DC",
  "photo": {
   "src": "images/penn-quarter-chinatown.jpg",
   "page": "https://commons.wikimedia.org/wiki/File:Friendship_Archway_Washington,_D.C.jpg",
   "by": "APK",
   "lic": "CC BY 4.0"
  }
 }
};
