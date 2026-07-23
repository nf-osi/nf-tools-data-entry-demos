/* Cars "dummy mode" dataset for the NF Tools data-entry demos.
   Same shape as window.NF_DATA (data.js): vocab / investigators / funders / vendors /
   publications / examples — plus parallel schema, child-table + table-name descriptors and
   task-brief prose so the shared runtime can switch topics without touching a demo.
   Load AFTER data.js and BEFORE shared.js; shared.js's selector assigns this to
   window.NF_DATA when ?mode=cars.  No build step, no framework. */
window.NF_DATA_CARS = {
  /* ---------- 14 controlled vocabularies (same keys as data.js, car values) ---------- */
  "vocab": {
    "resourceType": [
      "Sedan","SUV","Sports Car","Pickup Truck","Minivan",
      "Electric Vehicle","Convertible","Hybrid","Off-Roader"
    ],
    /* SUV class (was cellLineCategory) */
    "cellLineCategory": [
      "Subcompact SUV","Compact SUV","Crossover SUV","Mid-size SUV","Full-size SUV",
      "Three-row SUV","Luxury SUV","Off-road SUV","Coupe SUV","Body-on-frame SUV"
    ],
    /* Sedan condition (was animalState) */
    "animalState": [ "New", "Certified pre-owned", "Used", "Concept", "Unknown" ],
    /* Trim option packages (was mutationType) — chips */
    "mutationType": [
      "Sport package","Premium package","Cold-weather package","Towing package",
      "Technology package","Panoramic roof","Adaptive cruise","Heated seats",
      "Ventilated seats","Blind-spot monitor","Lane-keep assist","360° camera",
      "Head-up display","Wireless charging","Premium audio","Adaptive suspension",
      "Night vision","Massage seats"
    ],
    /* Drive type (was alleleType) — chips */
    "alleleType": [
      "Front-wheel drive","Rear-wheel drive","All-wheel drive","Four-wheel drive",
      "Part-time 4WD","Full-time AWD","Locking differential","Torque vectoring",
      "Limited-slip differential","Electronic AWD","Selectable terrain","Low-range gearing"
    ],
    /* Engine family (was affectedGeneSymbol) */
    "affectedGeneSymbol": [
      "1.5L Turbo I3","2.0L Turbo I4","2.5L I4","3.0L Turbo I6","3.5L V6","5.0L V8",
      "6.2L V8","Electric Single Motor","Electric Dual Motor","2.0L Hybrid",
      "1.6L Diesel I4","3.0L Diesel V6","1.8L I4","2.4L I4","4.0L V8","5.2L V10",
      "6.0L W12","3.0L Flat-6","1.3L Rotary","2.3L Turbo I4","6.6L Diesel V8"
    ],
    /* Owner-review category (was observationType) — chips */
    "observationType": [
      "Reliability","Fuel economy","Comfort","Performance","Handling","Value","Safety",
      "Technology","Interior quality","Cargo space","Ride quality","Road noise",
      "Acceleration","Braking","Visibility","Ergonomics","Build quality","Resale value",
      "Maintenance cost","Warranty","Towing capability","Off-road capability","Infotainment",
      "Seat comfort","Climate control","Steering feel","Transmission","Styling",
      "Practicality","Ownership cost","Winter driving","City driving","Highway cruising",
      "Long-distance comfort","Recall","Depreciation","Dealer experience","First impressions"
    ],
    /* Ownership stage (was observationPhase) */
    "observationPhase": [
      "First week","First month","First 6 months","First year",
      "1-3 years","3-5 years","5+ years","High mileage"
    ],
    /* Use cases (was applications) — chips */
    "applications": [
      "Commuting","Towing","Off-road","Racing","Family hauling","City driving",
      "Highway cruising","Road trips","Cargo hauling","Winter driving","Ride sharing",
      "Fleet / commercial","Track days","Camping / overlanding","Daily driver"
    ],
    /* Transmission (was clonality) */
    "clonality": [ "Manual", "Automatic", "Dual-clutch" ],
    /* Assembled in / country (was hostOrganism) */
    "hostOrganism": [ "Germany", "Japan", "United States" ],
    /* Available colors (was reactiveSpecies) — chips */
    "reactiveSpecies": [
      "Black","White","Silver","Gray","Red","Blue","Green","Yellow","Orange","Brown",
      "Beige","Gold","Bronze","Maroon","Navy","Pearl White","Racing Green","Matte Gray","Copper"
    ],
    /* Region (was species) — chips */
    "species": [
      "North America","United States","Canada","Mexico","Europe","Germany","United Kingdom",
      "Japan","China","Asia-Pacific","South America","Global"
    ],
    /* Paint finish (was conjugate) */
    "conjugate": [ "Metallic", "Matte" ],
    /* Powertrain type (fills the softwareType gap shared.js references) */
    "softwareType": [
      "BEV (Battery Electric)","PHEV (Plug-in Hybrid)","HEV (Hybrid)",
      "Range-Extended EV","Fuel-Cell EV","Mild Hybrid","48V Hybrid"
    ]
  },

  /* ---------- shared entity pools (same keys as data.js) ---------- */
  /* designers  (was investigators) */
  "investigators": [
    {"id":"des-01","name":"Hiroshi Tanaka","institution":"Honda R&D Design","orcid":"DES-1042","uses":22},
    {"id":"des-02","name":"Elena Rossi","institution":"Pininfarina","orcid":"DES-1088","uses":18},
    {"id":"des-03","name":"Marcus Bauer","institution":"BMW Group Designworks","orcid":"DES-1130","uses":16},
    {"id":"des-04","name":"Sofia Marchetti","institution":"Italdesign","orcid":null,"uses":14},
    {"id":"des-05","name":"James Whitfield","institution":"Ford Design Studio, Dearborn","orcid":"DES-1177","uses":13},
    {"id":"des-06","name":"Yuki Nakamura","institution":"Toyota Calty Design Research","orcid":"DES-1201","uses":12},
    {"id":"des-07","name":"Franz Weber","institution":"Audi Design","orcid":null,"uses":10},
    {"id":"des-08","name":"Olivia Chen","institution":"GM Global Design","orcid":"DES-1244","uses":9},
    {"id":"des-09","name":"Daniel Kim","institution":"Hyundai Design North America","orcid":null,"uses":8},
    {"id":"des-10","name":"Isabella Conti","institution":"Bertone","orcid":null,"uses":7},
    {"id":"des-11","name":"Thomas Andersson","institution":"Volvo Cars Design","orcid":"DES-1301","uses":6},
    {"id":"des-12","name":"Priya Sharma","institution":"Tata Motors Design","orcid":null,"uses":5},
    {"id":"des-13","name":"Kenji Sato","institution":"Mazda Design Division","orcid":"DES-1339","uses":5},
    {"id":"des-14","name":"Lucas Moreau","institution":"Renault Design","orcid":null,"uses":4},
    {"id":"des-15","name":"Amelia Foster","institution":"Jaguar Design","orcid":"DES-1388","uses":4},
    {"id":"des-16","name":"Wolfgang Richter","institution":"Porsche Style","orcid":"DES-1400","uses":4},
    {"id":"des-17","name":"Grace Liu","institution":"Tesla Design Studio","orcid":null,"uses":3},
    {"id":"des-18","name":"Ryan O'Connor","institution":"Chevrolet Performance","orcid":null,"uses":3},
    {"id":"des-19","name":"Nina Petrova","institution":"Lada AutoVAZ Design","orcid":null,"uses":3},
    {"id":"des-20","name":"Carlos Mendez","institution":"SEAT Design Center","orcid":null,"uses":2},
    {"id":"des-21","name":"Hannah Schmidt","institution":"Mercedes-Benz Design","orcid":"DES-1455","uses":2},
    {"id":"des-22","name":"David Park","institution":"Kia Design Center","orcid":null,"uses":2},
    {"id":"des-23","name":"Emma Larsen","institution":"Koenigsegg","orcid":null,"uses":2},
    {"id":"des-24","name":"Rajesh Patel","institution":"Mahindra Design Studio","orcid":null,"uses":1},
    {"id":"des-25","name":"Chloe Dubois","institution":"Bugatti Design","orcid":null,"uses":1},
    {"id":"des-26","name":"Antonio Russo","institution":"Lamborghini Centro Stile","orcid":"DES-1502","uses":1},
    {"id":"des-27","name":"Mei Lin","institution":"BYD Design","orcid":null,"uses":1},
    {"id":"des-28","name":"Oliver Brandt","institution":"Opel Design","orcid":null,"uses":1},
    {"id":"des-29","name":"Sara Nilsson","institution":"Polestar Design","orcid":"DES-1560","uses":1},
    {"id":"des-30","name":"Victor Laurent","institution":"DS Automobiles","orcid":null,"uses":1},
    {"id":"des-31","name":"Aiko Yamamoto","institution":"Subaru Design","orcid":null,"uses":1},
    {"id":"des-32","name":"Ben Carter","institution":"Rivian Design","orcid":null,"uses":1}
  ],
  /* brands (was funders) */
  "funders": [
    {"id":"brd-honda","name":"Honda"},
    {"id":"brd-toyota","name":"Toyota"},
    {"id":"brd-ford","name":"Ford"},
    {"id":"brd-bmw","name":"BMW"},
    {"id":"brd-tesla","name":"Tesla"},
    {"id":"brd-chevrolet","name":"Chevrolet"}
  ],
  /* dealerships (was vendors) */
  "vendors": [
    {"id":"dlr-01","name":"AutoNation","url":"https://www.autonation.com/"},
    {"id":"dlr-02","name":"CarMax","url":"https://www.carmax.com/"},
    {"id":"dlr-03","name":"Penske Automotive","url":"https://www.penskeautomotive.com/"},
    {"id":"dlr-04","name":"Larry H. Miller Dealerships","url":"https://www.lhm.com/"},
    {"id":"dlr-05","name":"Hendrick Automotive Group","url":"https://www.hendrickcars.com/"},
    {"id":"dlr-06","name":"Sonic Automotive","url":"https://www.sonicautomotive.com/"},
    {"id":"dlr-07","name":"Group 1 Automotive","url":"https://www.group1auto.com/"},
    {"id":"dlr-08","name":"Lithia Motors","url":"https://www.lithia.com/"},
    {"id":"dlr-09","name":"Asbury Automotive Group","url":"https://www.asburyauto.com/"},
    {"id":"dlr-10","name":"Berkshire Hathaway Automotive","url":"https://www.bhauto.com/"},
    {"id":"dlr-11","name":"Carvana","url":"https://www.carvana.com/"},
    {"id":"dlr-12","name":"Vroom","url":"https://www.vroom.com/"},
    {"id":"dlr-13","name":"Enterprise Car Sales","url":"https://www.enterprisecarsales.com/"},
    {"id":"dlr-14","name":"Hertz Car Sales","url":"https://www.hertzcarsales.com/"},
    {"id":"dlr-15","name":"DriveTime","url":"https://www.drivetime.com/"},
    {"id":"dlr-16","name":"Carter Honda","url":"https://www.carterhonda.com/"},
    {"id":"dlr-17","name":"Galpin Ford","url":"https://www.galpinford.com/"},
    {"id":"dlr-18","name":"Fletcher Jones Motorcars","url":"https://www.fjmercedes.com/"},
    {"id":"dlr-19","name":"Longo Toyota","url":"https://www.longotoyota.com/"},
    {"id":"dlr-20","name":"Paragon Honda","url":"https://www.paragonhonda.com/"},
    {"id":"dlr-21","name":"Bill Luke Chrysler","url":"https://www.billluke.com/"},
    {"id":"dlr-22","name":"Sunset Chevrolet","url":"https://www.sunsetchevrolet.com/"},
    {"id":"dlr-23","name":"Rusnak BMW","url":"https://www.rusnakbmw.com/"},
    {"id":"dlr-24","name":"Braman BMW","url":"https://www.bramanbmw.com/"},
    {"id":"dlr-25","name":"Tesla Delivery Center","url":"https://www.tesla.com/findus"},
    {"id":"dlr-26","name":"Momentum BMW","url":"https://www.momentumbmw.com/"},
    {"id":"dlr-27","name":"Herb Chambers","url":"https://www.herbchambers.com/"},
    {"id":"dlr-28","name":"Serramonte Ford","url":"https://www.serramonteford.com/"},
    {"id":"dlr-29","name":"Bob Moore Auto Group","url":"https://www.bobmoore.com/"},
    {"id":"dlr-30","name":"Roseville Toyota","url":"https://www.rosevilletoyota.com/"}
  ],
  /* reviews (was publications) */
  "publications": [
    {"id":"rev-01","title":"Car and Driver, 2024 — '10Best: the sedan the rest are chasing'","doi":"https://www.caranddriver.com/","pmid":"C/D:2024-10B"},
    {"id":"rev-02","title":"MotorTrend, 2023 — 'SUV of the Year finalist'","doi":"https://www.motortrend.com/","pmid":"MT:2023-SOTY"},
    {"id":"rev-03","title":"Edmunds, 2024 — 'Top Rated Sports Car'","doi":"https://www.edmunds.com/","pmid":"EDM:2024-SC"},
    {"id":"rev-04","title":"Consumer Reports, 2023 — 'Most reliable pickup'","doi":null,"pmid":"CR:2023-PU"},
    {"id":"rev-05","title":"Kelley Blue Book, 2024 — 'Best family minivan'","doi":"https://www.kbb.com/","pmid":"KBB:2024-MV"},
    {"id":"rev-06","title":"Top Gear, 2023 — 'Electric car of the year'","doi":null,"pmid":"TG:2023-EV"},
    {"id":"rev-07","title":"Autocar, 2024 — 'Best convertible for the money'","doi":"https://www.autocar.co.uk/","pmid":"AC:2024-CV"},
    {"id":"rev-08","title":"Road & Track, 2022 — 'Performance sedan comparison winner'","doi":null,"pmid":"R&T:2022-PS"},
    {"id":"rev-09","title":"The Drive, 2024 — 'Long-term test: 20,000 miles later'","doi":"https://www.thedrive.com/","pmid":"TD:2024-LT"},
    {"id":"rev-10","title":"Jalopnik, 2023 — 'Is it still worth it used?'","doi":null,"pmid":"JLP:2023-U"},
    {"id":"rev-11","title":"US News Best Cars, 2024 — 'Best hybrid SUV'","doi":"https://cars.usnews.com/","pmid":"USN:2024-HS"},
    {"id":"rev-12","title":"Autotrader, 2023 — 'Buyer's guide: what to know'","doi":null,"pmid":"AT:2023-BG"},
    {"id":"rev-13","title":"InsideEVs, 2024 — 'Fast-charging benchmark results'","doi":"https://insideevs.com/","pmid":"IEV:2024-FC"},
    {"id":"rev-14","title":"Motor1, 2023 — 'First drive review'","doi":null,"pmid":"M1:2023-FD"},
    {"id":"rev-15","title":"Automobile Magazine, 2021 — 'All-Star award'","doi":null,"pmid":"AM:2021-AS"},
    {"id":"rev-16","title":"Autoblog, 2024 — 'Off-road capability tested'","doi":"https://www.autoblog.com/","pmid":"AB:2024-OR"},
    {"id":"rev-17","title":"CNET, 2023 — 'Best in-car tech'","doi":null,"pmid":"CNET:2023-T"},
    {"id":"rev-18","title":"Wards Auto, 2024 — '10 Best Interiors'","doi":null,"pmid":"WA:2024-INT"},
    {"id":"rev-19","title":"Green Car Reports, 2023 — 'Efficiency leader'","doi":"https://www.greencarreports.com/","pmid":"GCR:2023-EFF"},
    {"id":"rev-20","title":"Truck Trend, 2022 — 'Towing shootout results'","doi":null,"pmid":"TT:2022-TOW"},
    {"id":"rev-21","title":"Hagerty, 2024 — 'Future classic watch'","doi":null,"pmid":"HAG:2024-FC"},
    {"id":"rev-22","title":"Autoweek, 2023 — 'Track day impressions'","doi":null,"pmid":"AW:2023-TD"},
    {"id":"rev-23","title":"Digital Trends, 2024 — 'Infotainment ranked'","doi":null,"pmid":"DT:2024-INF"},
    {"id":"rev-24","title":"Forbes Wheels, 2023 — 'Best value pick'","doi":null,"pmid":"FW:2023-V"},
    {"id":"rev-25","title":"Car Talk, 2024 — 'Reliability deep-dive'","doi":null,"pmid":"CT:2024-REL"},
    {"id":"rev-26","title":"J.D. Power, 2023 — 'Initial Quality Study'","doi":"https://www.jdpower.com/","pmid":"JDP:2023-IQS"},
    {"id":"rev-27","title":"Euro NCAP, 2023 — '5-star safety rating'","doi":null,"pmid":"NCAP:2023-5"},
    {"id":"rev-28","title":"Popular Mechanics, 2022 — 'Automotive Excellence'","doi":null,"pmid":"PM:2022-AE"},
    {"id":"rev-29","title":"The Autopian, 2024 — 'Why enthusiasts love it'","doi":null,"pmid":"TA:2024-ENT"},
    {"id":"rev-30","title":"WhatCar?, 2023 — 'Car of the Year'","doi":"https://www.whatcar.com/","pmid":"WC:2023-COTY"}
  ],

  /* ---------- 3 worked examples (same keys as data.js examples) ---------- */
  "examples": {
    "animalModel": {   /* a Sedan */
      "resourceId": "car-sedan-0001",
      "resourceName": "2024 Honda Accord Touring 2.0T",
      "resourceType": "Sedan",
      "synonyms": ["Accord 2.0T","Accord Touring"],
      "rrid": "VIN:1HGCV3F9XPA012345",
      "description": "Eleventh-generation mid-size sedan with a 2.0L turbocharged inline-4 and 10-speed automatic. Touring trim adds a head-up display, 12.3\" touchscreen and wireless CarPlay. Front-wheel drive only.",
      "usageRequirements": ["Certified pre-owned eligible"],
      "howToAcquire": "Available new at Honda dealers nationwide; contact your local dealer for out-the-door pricing.",
      "details": {
        "platform": "Honda CD platform",
        "trimLevel": "Touring",
        "modelCode": "CV3F9",
        "engine": "2.0L Turbo I4",
        "condition": "New",
        "generation": "11th generation",
        "features": ["Sunroof","Leather seats","Apple CarPlay"],
        "segments": ["Mid-size"],
        "knownIssues": "A few early owners report occasional infotainment reboots; addressed by a dealer software update."
      },
      "donor": { "species": ["North America"], "sex": "Domestic", "age": "2024" },
      "mutations": [
        { "gene": "Touring", "mutationType": ["Premium audio","Head-up display","Wireless charging"], "alleleType": ["Front-wheel drive"], "proteinVariation": "K20C4" },
        { "gene": "Sport-L Hybrid", "mutationType": ["Adaptive cruise","Heated seats"], "alleleType": ["Front-wheel drive"], "proteinVariation": "LFC-H4" }
      ],
      "development": [
        { "investigator": {"name":"Hiroshi Tanaka","institution":"Honda R&D Design","orcid":"DES-1042"},
          "publication": {"title":"Car and Driver, 2024 — '10Best: the sedan the rest are chasing'","doi":"https://www.caranddriver.com/","pmid":"C/D:2024-10B"},
          "funder": "Honda" }
      ],
      "observations": [
        {"text":"Averaged 34 mpg over a mixed 500-mile week; easily beats its EPA combined rating on the highway.","type":["Fuel economy","Highway cruising"],"phase":"First month","reliability":"High","ease":null,"submitter":"verified owner"},
        {"text":"Cabin is quiet and the seats are supportive on long drives, but road noise creeps in on coarse pavement.","type":["Comfort","Road noise"],"phase":"First 6 months","reliability":"Medium","ease":null,"submitter":"verified owner"},
        {"text":"The 2.0T pulls strongly for a family sedan; 0-60 feels quicker than the numbers suggest.","type":["Performance","Acceleration"],"phase":"First week","reliability":"High","ease":null,"submitter":"verified owner"},
        {"text":"Infotainment rebooted twice in the first month; a dealer software update fixed it under warranty.","type":["Technology","Infotainment","Recall"],"phase":"First month","reliability":"Low","ease":null,"submitter":"verified owner"},
        {"text":"Resale value has held up noticeably better than the German competition after one year.","type":["Resale value","Value"],"phase":"First year","reliability":"Medium","ease":null,"submitter":"🤖 aggregated from listings"},
        {"text":"Adaptive cruise and lane-keep are smooth and confidence-inspiring in stop-and-go traffic.","type":["Safety","Technology"],"phase":"First 6 months","reliability":"High","ease":null,"submitter":"🤖 aggregated from listings"}
      ],
      "vendorItems": [
        {"vendor":"Paragon Honda","catalogNumber":"STK-H12345","url":"https://www.paragonhonda.com/inventory/"}
      ],
      "applications": ["Commuting","Highway cruising","Daily driver"],
      "usageCount": 1
    },
    "cellLine": {   /* an SUV */
      "resourceId": "car-suv-0002",
      "resourceName": "2023 Toyota RAV4 XLE Premium AWD",
      "resourceType": "SUV",
      "synonyms": ["RAV4 XLE","RAV4 AWD"],
      "rrid": "VIN:2T3W1RFV8PC098765",
      "description": "Compact crossover SUV with a 2.5L four-cylinder, 8-speed automatic and Dynamic Torque all-wheel drive. XLE Premium adds power liftgate, roof rails and SofTex-trimmed seats.",
      "usageRequirements": ["Certified pre-owned eligible"],
      "howToAcquire": "Available new or CPO from Toyota dealers; check dealer inventory for AWD availability.",
      "details": {
        "suvClass": "Compact SUV",
        "seatingRows": "2 rows / 5 seats",
        "cargoVolume": "37.6 cu ft",
        "introYear": "2019 (5th gen)",
        "towingCapacity": "1,500 lb",
        "groundClearance": "8.4 in",
        "features": ["Power liftgate","Roof rails"],
        "drivetrainOptions": ["FWD","AWD"],
        "offRoadNotes": "AWD trims add a downhill assist and multi-terrain select; capable on light trails but not a rock-crawler."
      },
      "donor": { "species": ["North America","Japan"], "sex": "Both", "age": "2023" },
      "mutations": [
        { "gene": "XLE Premium", "mutationType": ["Panoramic roof","Blind-spot monitor"], "alleleType": ["All-wheel drive"], "proteinVariation": "A25A-FKS" },
        { "gene": "TRD Off-Road", "mutationType": ["Towing package","360° camera"], "alleleType": ["All-wheel drive","Selectable terrain"], "proteinVariation": "A25A-FKS" }
      ],
      "development": [
        { "investigator": {"name":"Yuki Nakamura","institution":"Toyota Calty Design Research","orcid":"DES-1201"},
          "publication": {"title":"MotorTrend, 2023 — 'SUV of the Year finalist'","doi":"https://www.motortrend.com/","pmid":"MT:2023-SOTY"},
          "funder": "Toyota" }
      ],
      "observations": [
        {"text":"AWD system is seamless in snow; got through a New England winter on all-seasons without drama.","type":["Winter driving","Safety"],"phase":"1-3 years","reliability":"High","ease":null,"submitter":"verified owner"},
        {"text":"Cargo area easily swallows a family's worth of luggage; the low load floor is a nice touch.","type":["Cargo space","Practicality"],"phase":"First year","reliability":"High","ease":null,"submitter":"verified owner"},
        {"text":"Fuel economy hovers around 28 mpg combined — good, though the hybrid does much better.","type":["Fuel economy"],"phase":"First 6 months","reliability":"Medium","ease":null,"submitter":"verified owner"},
        {"text":"Engine is a bit coarse under hard acceleration and the CVT-like response takes getting used to.","type":["Performance","Road noise"],"phase":"First month","reliability":"Medium","ease":null,"submitter":"verified owner"},
        {"text":"Zero mechanical issues across three years and 40,000 miles — exactly what you buy a RAV4 for.","type":["Reliability","Maintenance cost"],"phase":"1-3 years","reliability":"High","ease":null,"submitter":"🤖 aggregated from listings"}
      ],
      "vendorItems": [
        {"vendor":"Longo Toyota","catalogNumber":"STK-T44821","url":"https://www.longotoyota.com/inventory/"},
        {"vendor":"Roseville Toyota","catalogNumber":"STK-RV7781","url":"https://www.rosevilletoyota.com/inventory/"}
      ],
      "applications": ["Family hauling","Commuting","Winter driving","Road trips"],
      "usageCount": 2
    },
    "antibody": {   /* a Sports Car */
      "resourceId": "car-sports-0003",
      "resourceName": "2024 Porsche 718 Cayman GTS 4.0",
      "resourceType": "Sports Car",
      "synonyms": ["718 Cayman GTS","Cayman GTS 4.0"],
      "rrid": "VIN:WP0AB2A80PS223344",
      "description": "Mid-engine two-seat coupe with a naturally aspirated 4.0L flat-6, available six-speed manual and rear-wheel drive. A driver's car first and foremost.",
      "usageRequirements": [],
      "howToAcquire": "Order through a Porsche Center; allocation and options build lead times of several months.",
      "details": {
        "horsepower": "394 hp",
        "transmission": "Manual",
        "assembledIn": "Germany",
        "paintFinish": "Metallic",
        "zeroToSixty": "4.3 s",
        "availableColors": ["Racing Green","Silver","Black"],
        "topSpeed": "182 mph"
      },
      "donor": {},
      "mutations": [],
      "development": [
        { "investigator": {"name":"Wolfgang Richter","institution":"Porsche Style","orcid":"DES-1400"},
          "publication": {"title":"Edmunds, 2024 — 'Top Rated Sports Car'","doi":"https://www.edmunds.com/","pmid":"EDM:2024-SC"},
          "funder": "BMW" }
      ],
      "observations": [
        {"text":"The flat-6 soundtrack past 5,000 rpm is worth the price of admission on its own.","type":["Performance","Styling","First impressions"],"phase":"First week","reliability":"High","ease":null,"submitter":"verified owner"},
        {"text":"Steering feel is sublime; you always know exactly what the front tires are doing.","type":["Steering feel","Handling"],"phase":"First month","reliability":"High","ease":null,"submitter":"verified owner"}
      ],
      "vendorItems": [
        {"vendor":"Rusnak BMW","catalogNumber":"STK-P90210","url":"https://www.rusnakbmw.com/inventory/"}
      ],
      "applications": ["Track days","Racing","Highway cruising"],
      "usageCount": 18
    }
  },

  /* ================================================================
     Parallel runtime descriptors — consumed by the patched shared.js.
     These mirror the NF built-ins (NF.schema, DETAIL tables, CHILD_SCHEMA,
     TABLES, task PROSE) but for the cars topic.
     ================================================================ */

  /* per-category detail field specs (parallels NF.schema; same control types per field) */
  "schema": {
    "Sedan": [
      {"key":"platform","label":"Platform"},
      {"key":"trimLevel","label":"Trim level"},
      {"key":"modelCode","label":"Model code"},
      {"key":"engine","label":"Engine","vocab":"affectedGeneSymbol"},
      {"key":"condition","label":"Condition","type":"select","vocab":"animalState"},
      {"key":"generation","label":"Generation"},
      {"key":"features","label":"Notable features","type":"chips","opts":["Sunroof","Leather seats","Apple CarPlay","Heated steering wheel","Adaptive cruise","Ventilated seats"]},
      {"key":"segments","label":"Segment class","type":"chips","opts":["Compact","Mid-size","Full-size","Entry luxury"]},
      {"key":"knownIssues","label":"Known issues","type":"textarea","full":true}
    ],
    "SUV": [
      {"key":"suvClass","label":"SUV class","type":"select","vocab":"cellLineCategory"},
      {"key":"seatingRows","label":"Seating rows"},
      {"key":"cargoVolume","label":"Cargo volume"},
      {"key":"introYear","label":"Intro year"},
      {"key":"towingCapacity","label":"Towing capacity"},
      {"key":"groundClearance","label":"Ground clearance"},
      {"key":"features","label":"Comfort features","type":"chips","opts":["Third-row seating","Panoramic roof","Roof rails","Power liftgate","Hands-free tailgate"]},
      {"key":"drivetrainOptions","label":"Available drivetrains","type":"chips","opts":["FWD","AWD","4WD"]},
      {"key":"offRoadNotes","label":"Off-road notes","type":"textarea","full":true}
    ],
    "Sports Car": [
      {"key":"horsepower","label":"Horsepower"},
      {"key":"transmission","label":"Transmission","type":"select","vocab":"clonality"},
      {"key":"assembledIn","label":"Assembled in","type":"select","vocab":"hostOrganism"},
      {"key":"paintFinish","label":"Paint finish","type":"select","vocab":"conjugate"},
      {"key":"zeroToSixty","label":"0-60 mph"},
      {"key":"availableColors","label":"Available colors","type":"chips","vocab":"reactiveSpecies"},
      {"key":"topSpeed","label":"Top speed"}
    ],
    "Pickup Truck": [
      {"key":"bedConfig","label":"Bed configuration"},
      {"key":"cabOptions","label":"Cab options","type":"chips","opts":["Regular cab","Extended cab","Crew cab","King cab"]},
      {"key":"bedLength","label":"Bed length"},
      {"key":"payload","label":"Payload rating"},
      {"key":"maxTowing","label":"Max towing"},
      {"key":"axleRatio","label":"Axle ratio"},
      {"key":"engineNotes","label":"Engine notes","full":true}
    ],
    "Minivan": [
      {"key":"configName","label":"Configuration name"},
      {"key":"brochureURL","label":"Brochure URL"},
      {"key":"dealerContact","label":"Dealer contact"},
      {"key":"seatingConfigs","label":"Seating configs","type":"chips","opts":["7-seat","8-seat","Captain's chairs","2nd-row bench","Stow-n-go"]},
      {"key":"familyFeatures","label":"Family features","type":"chips","opts":["Rear entertainment","Sliding doors","Built-in vacuum","Rear climate","Sunshades"]},
      {"key":"safetyFeatures","label":"Safety features","type":"chips","opts":["Blind-spot monitor","Rear cross-traffic","360° camera","Auto emergency braking","Lane keep"]}
    ],
    "Electric Vehicle": [
      {"key":"modelDesignation","label":"Model designation"},
      {"key":"powertrainType","label":"Powertrain type","type":"select","vocab":"softwareType"},
      {"key":"batteryPack","label":"Battery pack"},
      {"key":"chargingSupport","label":"Charging support","type":"chips","opts":["CCS","CHAdeMO","NACS / Tesla","Type 2","Level 1","Level 2","DC Fast"]},
      {"key":"epaRange","label":"EPA range (mi)"},
      {"key":"batteryWarranty","label":"Battery warranty"},
      {"key":"fastChargeCapable","label":"Fast-charge capable","type":"select","opts":["Yes","No","800V architecture","400V architecture"]}
    ],
    "Convertible": [
      {"key":"roofType","label":"Roof type"},
      {"key":"roofMaterial","label":"Roof material"},
      {"key":"roofOperation","label":"Roof operation time"},
      {"key":"windDeflector","label":"Wind deflector"},
      {"key":"trunkOpen","label":"Trunk space (roof down)"},
      {"key":"seatCount","label":"Seat count"},
      {"key":"weatherFeatures","label":"Weather features","type":"chips","opts":["Neck warmers","Heated seats","Wind blocker","Surround audio","Roll bars"]}
    ],
    "Hybrid": [
      {"key":"systemName","label":"Hybrid system name"},
      {"key":"hybridType","label":"Hybrid type"},
      {"key":"targetBuyer","label":"Target buyer"},
      {"key":"combinedMpg","label":"Combined MPG"},
      {"key":"regenBraking","label":"Regen braking"},
      {"key":"electricRange","label":"Electric-only range"},
      {"key":"ecoFeatures","label":"Eco features","type":"chips","opts":["Eco mode","EV mode","Auto start-stop","Regen paddles","Solar roof"]}
    ],
    "Off-Roader": [
      {"key":"chassisType","label":"Chassis type"},
      {"key":"approachAngle","label":"Approach angle"},
      {"key":"departureAngle","label":"Departure angle"},
      {"key":"suspensionType","label":"Suspension type"},
      {"key":"wadingDepth","label":"Water fording depth"},
      {"key":"tireSize","label":"Tire size"},
      {"key":"offRoadKit","label":"Off-road equipment","type":"chips","opts":["Skid plates","Locking diffs","Winch","Snorkel","All-terrain tires"]}
    ]
  },

  /* detail-table display name per category (parallels NF.detailTable / TYPE_DETAIL) */
  "detailTables": {
    "Sedan":"SedanSpecs","SUV":"SUVSpecs","Sports Car":"SportsCarSpecs",
    "Pickup Truck":"PickupSpecs","Minivan":"MinivanSpecs","Electric Vehicle":"EVSpecs",
    "Convertible":"ConvertibleSpecs","Hybrid":"HybridSpecs","Off-Roader":"OffRoaderSpecs"
  },

  /* logical-table display names (parallels the hardcoded strings in graph/rowsPreview) */
  "tables": {
    "Resource":"Vehicle","Details":"Specs","Donor":"Factory","Mutation":"Trim",
    "MutationDetails":"TrimDetails","Development":"Design","Observation":"Owner Review",
    "VendorItem":"Dealer listing","Vendor":"Dealership","ResourceApplication":"Uses",
    /* row-cell key labels used in the "rows this writes" preview */
    "resourceName":"modelName","resourceType":"category","rrid":"VIN",
    "species":"region","sex":"market","age":"modelYear",
    "gene":"package","mutationType":"options","proteinVariation":"engineCode",
    "investigator":"designer","publication":"review","funder":"brand",
    "type":"category","text":"comment","vendor":"dealership","catalogNumber":"stock #",
    "applications":"useCases"
  },

  /* the three expandable child sub-grids in the mega-table (b1) */
  "childSchema": {
    "mutations": { "label":"Trims → TrimDetails", "noun":"trim", "table":"Trim", "cols":[
      {"key":"gene","label":"Package","type":"text","ph":"Touring"},
      {"key":"mutationType","label":"Options","type":"chips","ph":"comma-separated"},
      {"key":"alleleType","label":"Drive type","type":"chips","ph":"comma-separated"},
      {"key":"proteinVariation","label":"Engine code","type":"text","ph":"K20C4"}
    ]},
    "observations": { "label":"Owner Reviews", "noun":"review", "table":"Owner Review", "cols":[
      {"key":"text","label":"Comment","type":"text","ph":"Owner comment…"},
      {"key":"type","label":"Category","type":"chips","ph":"comma-separated"},
      {"key":"phase","label":"Stage","type":"select","vocab":"observationPhase"},
      {"key":"submitter","label":"Reviewer","type":"text"}
    ]},
    "vendors": { "label":"Dealer listing → Dealership", "noun":"dealer", "table":"Dealership", "cols":[
      {"key":"vendor","label":"Dealership","type":"poolselect","pool":"vendors"},
      {"key":"catalogNumber","label":"Stock #","type":"text"},
      {"key":"url","label":"Listing URL","type":"text","ph":"https://…"}
    ]}
  },

  /* the two generic detail columns in the mega-table (b1), per category */
  "gridDetails": {
    "header1":"Platform / class / power",
    "header2":"Key options",
    "keys": {
      "Sedan":["platform","features"],
      "SUV":["suvClass","features"],
      "Sports Car":["horsepower","transmission"],
      "Pickup Truck":["bedConfig","cabOptions"],
      "Minivan":["configName","seatingConfigs"],
      "Electric Vehicle":["powertrainType","chargingSupport"],
      "Convertible":["roofType","weatherFeatures"],
      "Hybrid":["hybridType","ecoFeatures"],
      "Off-Roader":["chassisType","offRoadKit"]
    }
  },

  /* "car to enter" task sheets (parallels the PROSE/TASKS in NF.taskBrief) */
  "taskTasks": {
    "mouse": { "label":"Sedan", "exKey":"animalModel" },
    "cell":  { "label":"SUV", "exKey":"cellLine" },
    "ab":    { "label":"Sports Car", "exKey":"antibody" }
  },
  "taskProse": {
    "mouse": [
      {"lbl":"Manufacturer press kit — powertrain",
       "html":"The <strong>2024 Honda Accord Touring 2.0T</strong> (VIN prefix <strong>1HGCV3F9</strong>) is the eleventh-generation mid-size <strong>sedan</strong>, built on the <strong>Honda CD platform</strong>. It pairs a <strong>2.0L turbocharged inline-4</strong> (engine code <em>K20C4</em>) with a 10-speed automatic driving the <strong>front wheels</strong>. The Touring trim bundles a <strong>head-up display</strong>, <strong>premium audio</strong> and <strong>wireless charging</strong>; a Sport-L Hybrid trim is also offered. Sold as a <strong>New</strong> unit, model code <em>CV3F9</em>."},
      {"lbl":"Provenance",
       "html":"Styling led by <strong>Hiroshi Tanaka</strong> at <strong>Honda R&amp;D Design</strong> (designer id DES-1042) for the <strong>Honda</strong> brand. Named a <em>Car and Driver 10Best, 2024</em>. Built for the <strong>North American</strong> market, model year <strong>2024</strong>. A representative unit is listed at <strong>Paragon Honda</strong>, stock <strong>STK-H12345</strong>."}
    ],
    "cell": [
      {"lbl":"Dealer listing",
       "html":"<strong>2023 Toyota RAV4 XLE Premium AWD</strong> (also written RAV4 XLE; VIN prefix <strong>2T3W1RFV8</strong>) is a <strong>Compact SUV</strong> crossover, fifth generation (since 2019). It uses a <strong>2.5L four-cylinder</strong> (A25A-FKS) with Dynamic Torque <strong>all-wheel drive</strong>, tows up to <strong>1,500 lb</strong>, offers <strong>37.6 cu ft</strong> of cargo and <strong>8.4 in</strong> of ground clearance. XLE Premium adds a <strong>power liftgate</strong> and <strong>roof rails</strong>; a TRD Off-Road trim adds a <strong>tow package</strong> and <strong>360° camera</strong>."},
      {"lbl":"Provenance & availability",
       "html":"Designed under <strong>Yuki Nakamura</strong> at <strong>Toyota Calty Design Research</strong> (DES-1201) for <strong>Toyota</strong>; a <em>MotorTrend SUV of the Year, 2023</em> finalist. Sold in <strong>North America</strong> and <strong>Japan</strong>, model year <strong>2023</strong>. Listed at <strong>Longo Toyota</strong> (stock STK-T44821) and <strong>Roseville Toyota</strong> (STK-RV7781)."}
    ],
    "ab": [
      {"lbl":"Spec sheet — Porsche 718 Cayman GTS 4.0",
       "html":"The <strong>2024 Porsche 718 Cayman GTS 4.0</strong> (VIN prefix <strong>WP0AB2A80</strong>) is a mid-engine two-seat <strong>sports car</strong>. It produces <strong>394 hp</strong> from a naturally aspirated flat-6, offered with a <strong>manual</strong> transmission, and is <strong>assembled in Germany</strong>. Finished in <strong>metallic</strong> paint (available in Racing Green, Silver and Black), it hits <strong>0-60 mph in 4.3 s</strong> and a <strong>182 mph</strong> top speed."}
    ]
  }
};
