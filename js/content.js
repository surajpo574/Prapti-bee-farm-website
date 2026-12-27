/* Products, services, gallery and company text. Picture names refer to files in the images folder.
   Keep the quote marks and commas. "order" sorts products; "featured: true" shows one on the home page. */
window.CONTENT = {
  categories: [
    {
      slug: "honey",
      name: { "en": "Honey", "ne": "मह" },
      summary: { "en": "Honey for retail and wholesale customers.", "ne": "खुद्रा तथा थोक ग्राहकका लागि मह।" },
      image: "honeycomb-closeup.jpg"
    },
    {
      slug: "bee-colonies",
      name: { "en": "Bee Colonies", "ne": "मौरीका गोला" },
      summary: { "en": "Bee colonies for people starting or expanding beekeeping.", "ne": "मौरीपालन सुरु वा विस्तार गर्नेका लागि मौरीका गोला।" },
      image: "colonies.jpg"
    },
    {
      slug: "queen-bees",
      name: { "en": "Queen Bees", "ne": "रानी मौरी" },
      summary: { "en": "Queen bees for colony management.", "ne": "गोला व्यवस्थापनका लागि रानी मौरी।" },
      image: "queen bee.jpg"
    },
    {
      slug: "bee-pollen",
      name: { "en": "Bee Pollen", "ne": "परागकण" },
      summary: { "en": "Pollen collected by honeybees.", "ne": "मौरीले सङ्कलन गरेको परागकण।" },
      image: "bee-pollen.jpg"
    },
    {
      slug: "beeswax",
      name: { "en": "Beeswax", "ne": "मौरीको मैन" },
      summary: { "en": "Wax produced by honeybees.", "ne": "मौरीले उत्पादन गर्ने मैन।" },
      image: "beeswax.jpg"
    },
    {
      slug: "beekeeping-equipment",
      name: { "en": "Beekeeping Equipment", "ne": "मौरीपालन सामग्री" },
      summary: { "en": "Equipment used to keep and manage bees.", "ne": "मौरी पाल्न र व्यवस्थापन गर्न प्रयोग हुने सामग्री।" },
      image: "new-hive.jpg"
    },
    {
      slug: "other-bee-products",
      name: { "en": "Other Bee Products", "ne": "अन्य मौरीजन्य उत्पादन" },
      summary: { "en": "Ask us about other products from the hive.", "ne": "घारबाट पाइने अन्य उत्पादनबारे सोध्नुहोस्।" },
      image: "otherbeeproduct.jpg"
    }
  ],
  products: [
    {
      slug: "honey",
      category: "honey",
      name: { "en": "Honey", "ne": "मह" },
      short_description: { "en": "Ask us which honey is currently available.", "ne": "हाल कुन मह उपलब्ध छ, सोध्नुहोस्।" },
      full_description: {
        en: "Honey is made by bees from the nectar of flowering plants. Its colour, taste and thickness change with the flowers and the season, so one harvest can differ from another. Natural honey may turn thick or grainy in cool weather, which is normal. Call us to learn what is available now and in which pack sizes. Do not give honey to babies under 12 months.",
        ne: "मौरीले फूलको पुष्परसबाट मह बनाउँछन्। फूल र मौसमअनुसार महको रङ, स्वाद र बाक्लोपन फरक हुन्छ, त्यसैले एक पटकको मह अर्को पटकभन्दा फरक हुन सक्छ। चिसो मौसममा शुद्ध मह जम्नु वा दानादार हुनु सामान्य कुरा हो। हाल के उपलब्ध छ र कुन साइजमा पाइन्छ, फोन गरी बुझ्नुहोस्। १२ महिनाभन्दा साना बालबालिकालाई मह नदिनुहोस्।"
      },
      uses: {
        en: [
          "Eaten as food and used as a sweetener",
          "Used in drinks, breakfast and cooking",
          "Store closed, dry and away from direct sunlight"
        ],
        ne: [
          "खानेकुरा र गुलियोका रूपमा प्रयोग",
          "पेय पदार्थ, खाजा र परिकारमा प्रयोग",
          "बिर्को बन्द गरी सुक्खा र घाम नपर्ने ठाउँमा राख्नुहोस्"
        ]
      },
      image: "honeycomb-closeup.jpg",
      gallery: [],
      variants: null,
      specifications: [],
      availability: "contact",
      wholesale: null,
      price: null,
      order: 1,
      featured: true,
      seo_title: { "en": "Honey in Nepal", "ne": "नेपालको मह" },
      seo_description: {
        en: "Ask Prapti Bee Farm about honey availability and prices.",
        ne: "महको उपलब्धता र मूल्यबारे प्राप्ति मौरी फर्ममा सोध्नुहोस्।"
      }
    },
    {
      slug: "bee-colony",
      category: "bee-colonies",
      name: { "en": "Bee Colony", "ne": "मौरीको गोला" },
      short_description: { "en": "Ask about colonies, season and collection.", "ne": "गोला, उपयुक्त मौसम र लैजाने व्यवस्थाबारे सोध्नुहोस्।" },
      full_description: {
        en: "A bee colony is a working family of bees: one queen, many worker bees, drones in some seasons, and eggs and young bees on the comb. It suits people starting beekeeping and beekeepers who want more hives. Before buying, choose a place with flowers, water and some shade. Call to confirm the bee species, hive type, price, availability and transport.",
        ne: "मौरीको गोला एउटा परिवार हो, जसमा एउटा रानी, धेरै कर्मी, केही मौसममा भाले, र चाकामा अण्डा तथा बच्चा हुन्छन्। मौरीपालन सुरु गर्ने र घार थप्न चाहने दुवैका लागि उपयोगी हुन्छ। किन्नुअघि फूल, पानी र केही छहारी भएको ठाउँ छान्नुहोस्। मौरीको जात, घारको प्रकार, मूल्य, उपलब्धता र ढुवानी फोन गरी पक्का गर्नुहोस्।"
      },
      uses: {
        en: [
          "For starting a new apiary",
          "For adding hives to an existing apiary",
          "Bees also help pollinate nearby crops"
        ],
        ne: ["नयाँ मौरीपालन सुरु गर्न", "भएको मौरी फार्ममा घार थप्न", "मौरीले वरपरका बालीमा परागसेचन पनि गर्छन्"]
      },
      image: "colonies.jpg",
      gallery: [],
      variants: null,
      specifications: [],
      availability: "contact",
      wholesale: null,
      price: null,
      order: 2,
      featured: true,
      seo_title: { "en": "Bee Colonies in Nepal", "ne": "नेपालमा मौरीका गोला" },
      seo_description: { "en": "Enquire about bee colonies from Prapti Bee Farm.", "ne": "प्राप्ति मौरी फर्मका मौरीका गोलाबारे सोधपुछ गर्नुहोस्।" }
    },
    {
      slug: "queen-bee",
      category: "queen-bees",
      name: { "en": "Queen Bee", "ne": "रानी मौरी" },
      short_description: { "en": "Ask about seasonal availability.", "ne": "मौसमी उपलब्धताबारे सोध्नुहोस्।" },
      full_description: {
        en: "The queen is the mother of the colony and lays its eggs. Beekeepers bring in a new queen when a colony has lost its queen, when the old queen is laying poorly, or when they divide a colony. Queens can be reared only in suitable seasons, so please call early to ask about availability.",
        ne: "रानी मौरी गोलाकी आमा हो र अण्डा पार्ने काम उसैले गर्छे। गोलामा रानी हराएमा, पुरानो रानीले कम अण्डा पारेमा वा गोला विभाजन गर्दा नयाँ रानी चाहिन्छ। रानी उपयुक्त मौसममा मात्र हुर्काउन सकिन्छ, त्यसैले उपलब्धताबारे समयमै फोन गर्नुहोस्।"
      },
      uses: {
        en: ["Replacing a lost or weak queen", "Starting a new colony by dividing one"],
        ne: ["हराएको वा कमजोर रानी फेर्न", "गोला विभाजन गरी नयाँ गोला बनाउन"]
      },
      image: "queen bee.jpg",
      gallery: [],
      variants: null,
      specifications: [],
      availability: "contact",
      wholesale: null,
      price: null,
      order: 3,
      featured: true,
      seo_title: { "en": "Queen Bees in Nepal", "ne": "नेपालमा रानी मौरी" },
      seo_description: { "en": "Enquire about queen bees from Prapti Bee Farm.", "ne": "प्राप्ति मौरी फर्मका रानी मौरीबारे सोधपुछ गर्नुहोस्।" }
    },
    {
      slug: "bee-pollen",
      category: "bee-pollen",
      name: { "en": "Bee Pollen", "ne": "परागकण" },
      short_description: { "en": "Ask about availability.", "ne": "उपलब्धताबारे सोध्नुहोस्।" },
      full_description: {
        en: "Bees gather pollen from flowers, pack it into small pellets and carry it to the hive, where it is food for the colony. Its colours come from the different flowers visited. People with pollen or bee allergies should seek medical advice before eating bee products. Call to ask whether pollen is available.",
        ne: "मौरीले फूलबाट पराग जम्मा गरी साना गोलीजस्तो बनाएर घारमा ल्याउँछन्, जुन गोलाको आहार हो। फरक-फरक फूलका कारण यसका रङ पनि फरक हुन्छन्। पराग वा मौरीसम्बन्धी एलर्जी भएकाले मौरीजन्य उत्पादन खानुअघि चिकित्सकको सल्लाह लिनुहोस्। पराग उपलब्ध छ कि छैन, फोन गरी सोध्नुहोस्।"
      },
      uses: {
        en: ["Food collected by bees", "Keep dry and follow the storage advice given with it"],
        ne: ["मौरीले सङ्कलन गरेको आहार", "सुक्खा राख्नुहोस् र भण्डारणसम्बन्धी सल्लाह पालना गर्नुहोस्"]
      },
      image: "bee-pollen.jpg",
      gallery: [],
      variants: null,
      specifications: [],
      availability: "contact",
      wholesale: null,
      price: null,
      order: 4,
      featured: false,
      seo_title: { "en": "Bee Pollen", "ne": "मौरीको परागकण" },
      seo_description: { "en": "Enquire about bee pollen from Prapti Bee Farm.", "ne": "प्राप्ति मौरी फर्मको परागकणबारे सोधपुछ गर्नुहोस्।" }
    },
    {
      slug: "beeswax",
      category: "beeswax",
      name: { "en": "Beeswax", "ne": "मौरीको मैन" },
      short_description: { "en": "Ask about quantity and form.", "ne": "परिमाण र स्वरूपबारे सोध्नुहोस्।" },
      full_description: {
        en: "Worker bees make wax in their bodies and use it to build comb. After honey is harvested, leftover comb can be melted and cleaned to give beeswax. Call to ask about the quantity and form available.",
        ne: "कर्मी मौरीले आफ्नै शरीरबाट मैन उत्पादन गरी चाका बनाउँछन्। मह निकालिसकेपछि बाँकी चाकालाई पगालेर सफा गर्दा मैन पाइन्छ। उपलब्ध परिमाण र स्वरूप फोन गरी बुझ्नुहोस्।"
      },
      uses: {
        en: ["Comb foundation sheets", "Candles and craft work", "Wood and leather polish"],
        ne: ["चाकाको आधार पाता बनाउन", "मैनबत्ती र हस्तकलामा", "काठ र छाला टल्काउन"]
      },
      image: "beeswax.jpg",
      gallery: [],
      variants: null,
      specifications: [],
      availability: "contact",
      wholesale: null,
      price: null,
      order: 5,
      featured: true,
      seo_title: { "en": "Beeswax", "ne": "मौरीको मैन" },
      seo_description: { "en": "Enquire about beeswax from Prapti Bee Farm.", "ne": "प्राप्ति मौरी फर्मको मौरीको मैनबारे सोधपुछ गर्नुहोस्।" }
    },
    {
      slug: "beekeeping-equipment",
      category: "beekeeping-equipment",
      name: { "en": "Beekeeping Equipment", "ne": "मौरीपालन सामग्री" },
      short_description: { "en": "Tell us what you need.", "ne": "तपाईंलाई के चाहिन्छ, भन्नुहोस्।" },
      full_description: {
        en: "Good equipment makes beekeeping safer and easier. Common items are hive boxes and frames to house the bees, a smoker to calm them, a veil and gloves to protect you, a hive tool, a queen excluder, a queen cage and a honey extractor. Call to confirm which items we can supply.",
        ne: "राम्रा सामग्रीले मौरीपालन सुरक्षित र सजिलो बनाउँछन्। मौरी राख्न घार र फ्रेम, मौरी शान्त पार्न धुवाँदानी, आफू जोगिन जालीदार टोपी र पन्जा, घार औजार, रानी रोक्ने जाली, रानी पिँजडा र मह निकाल्ने मेसिन प्रमुख सामग्री हुन्। कुन सामग्री उपलब्ध गराउन सक्छौँ, फोन गरी बुझ्नुहोस्।"
      },
      uses: {
        en: [
          "Housing the colony: hive boxes and frames",
          "Protection: veil and gloves",
          "Handling: smoker and hive tool"
        ],
        ne: ["गोला राख्न: घार र फ्रेम", "सुरक्षा: जालीदार टोपी र पन्जा", "काम गर्न: धुवाँदानी र घार औजार"]
      },
      image: "new-hive.jpg",
      gallery: [
        "smoker-card.jpg",
        "hive-box.jpg",
        "bee veil.jpeg",
        "gloves.jpg",
        "queen excluder.jpg",
        "queen cage.jpg"
      ],
      variants: null,
      specifications: [],
      availability: "contact",
      wholesale: null,
      price: null,
      order: 6,
      featured: false,
      seo_title: { "en": "Beekeeping Equipment in Nepal", "ne": "नेपालमा मौरीपालन सामग्री" },
      seo_description: { "en": "Enquire about beekeeping equipment.", "ne": "मौरीपालन सामग्रीबारे सोधपुछ गर्नुहोस्।" }
    },
    {
      slug: "other-bee-products",
      category: "other-bee-products",
      name: { "en": "Other Bee Products", "ne": "अन्य मौरीजन्य उत्पादन" },
      short_description: { "en": "Ask what else is available.", "ne": "अरू के उपलब्ध छ, सोध्नुहोस्।" },
      full_description: {
        en: "The hive can give more than honey and wax. If you are looking for another bee product, call us and tell us what you need. We will say honestly whether we can supply it.",
        ne: "घारबाट मह र मैनबाहेक अन्य कुरा पनि पाउन सकिन्छ। अरू कुनै मौरीजन्य उत्पादन चाहिएमा फोन गरी भन्नुहोस्। हामी उपलब्ध गराउन सक्छौँ कि सक्दैनौँ, स्पष्ट बताउनेछौँ।"
      },
      uses: null,
      image: "otherbeeproduct.jpg",
      gallery: [],
      variants: null,
      specifications: [],
      availability: "contact",
      wholesale: null,
      price: null,
      order: 7,
      featured: false,
      seo_title: { "en": "Other Bee Products", "ne": "अन्य मौरीजन्य उत्पादन" },
      seo_description: { "en": "Ask about other bee products.", "ne": "अन्य मौरीजन्य उत्पादनबारे सोध्नुहोस्।" }
    }
  ],
  services: [
    {
      slug: "honey-production-and-sales",
      title: { "en": "Honey Production and Sales", "ne": "मह उत्पादन तथा बिक्री" },
      description: {
        en: "We keep honeybees, harvest honey when the comb is ready and sell it to households, shops and bulk buyers.",
        ne: "हामी मौरी पाल्छौँ, चाका तयार भएपछि मह काढ्छौँ र घरपरिवार, पसल तथा थोक खरिदकर्तालाई बिक्री गर्छौँ।"
      },
      involves: {
        en: ["Keeping colonies for honey", "Harvesting and handling honey", "Retail and wholesale sales by phone"],
        ne: ["महका लागि मौरी पालन", "मह काढ्ने र सम्हाल्ने काम", "फोनबाट खुद्रा तथा थोक बिक्री"]
      },
      audience: { "en": "Households, shops and bulk buyers.", "ne": "घरपरिवार, पसल र थोक खरिदकर्ता।" },
      important: { "en": "Availability changes with the season. Please call to confirm.", "ne": "मौसमअनुसार उपलब्धता फरक हुन्छ। फोन गरी पक्का गर्नुहोस्।" },
      image: "honeycomb-closeup.jpg",
      call_label: { "en": "Call About Honey", "ne": "महका लागि फोन गर्नुहोस्" },
      seo_description: { "en": "Honey for retail and wholesale customers.", "ne": "खुद्रा र थोक ग्राहकका लागि मह।" }
    },
    {
      slug: "bee-colony-sales",
      title: { "en": "Bee Colony Sales", "ne": "मौरीको गोला बिक्री" },
      description: {
        en: "Bee colonies for new and existing beekeepers, with a talk about hive, season and transport before you buy.",
        ne: "नयाँ र अनुभवी मौरीपालकका लागि मौरीका गोला। किन्नुअघि घार, मौसम र ढुवानीबारे छलफल गरिन्छ।"
      },
      involves: {
        en: [
          "Discussing your needs and location",
          "Confirming colony and hive details",
          "Arranging collection or transport"
        ],
        ne: ["तपाईंको आवश्यकता र स्थानबारे छलफल", "गोला र घारको विवरण पक्का गर्ने", "लैजाने वा ढुवानी व्यवस्था मिलाउने"]
      },
      audience: { "en": "Farmers, new beekeepers and existing apiaries.", "ne": "किसान, नयाँ मौरीपालक र सञ्चालित मौरी फार्म।" },
      important: {
        en: "Live bees need suitable season, forage and careful transport. Ask about any legal requirements for your destination.",
        ne: "जिउँदो मौरीका लागि उपयुक्त मौसम, चरन र सावधानीपूर्वक ढुवानी चाहिन्छ। गन्तव्यका कानुनी आवश्यकता बुझ्नुहोस्।"
      },
      image: "colonies.jpg",
      call_label: { "en": "Call About Bee Colonies", "ne": "मौरीको गोलाका लागि फोन गर्नुहोस्" },
      seo_description: { "en": "Enquire about bee colonies.", "ne": "मौरीका गोलाबारे सोधपुछ।" }
    },
    {
      slug: "beekeeping-training",
      title: { "en": "Beekeeping Training", "ne": "मौरीपालन तालिम" },
      description: {
        en: "Learn how a colony lives, how to handle hives safely and how honey is harvested. Ask us about the next chance to learn.",
        ne: "मौरीको गोला कसरी चल्छ, घार सुरक्षित रूपमा कसरी चलाउने र मह कसरी काढ्ने भन्ने सिक्नुहोस्। आगामी तालिमबारे सोध्नुहोस्।"
      },
      involves: {
        en: [
          "Introduction to beekeeping",
          "Bee colony basics",
          "Hive management",
          "Equipment introduction",
          "Honey harvesting",
          "Practical learning on request"
        ],
        ne: [
          "मौरीपालनको परिचय",
          "मौरी गोलाको आधारभूत ज्ञान",
          "घार व्यवस्थापन",
          "सामग्रीको परिचय",
          "मह काढ्ने तरिका",
          "अनुरोधअनुसार प्रयोगात्मक सिकाइ"
        ]
      },
      audience: { "en": "Beginners, farmers and groups interested in beekeeping.", "ne": "नयाँ सिकारु, किसान र मौरीपालनमा रुचि भएका समूह।" },
      important: {
        en: "These are suggested topics. Please call to confirm the programme, dates, duration and fees. No certificate is promised unless we confirm it.",
        ne: "यी प्रस्तावित विषय हुन्। कार्यक्रम, मिति, अवधि र शुल्क फोन गरी पक्का गर्नुहोस्। पक्का नगरेसम्म प्रमाणपत्रको वाचा गरिँदैन।"
      },
      image: "g-beekeeper.jpg",
      call_label: { "en": "Call for Beekeeping Training", "ne": "तालिमका लागि फोन गर्नुहोस्" },
      seo_description: { "en": "Enquire about beekeeping training in Nepal.", "ne": "नेपालमा मौरीपालन तालिमबारे सोधपुछ।" }
    },
    {
      slug: "beekeeping-consultation",
      title: { "en": "Beekeeping Consultation", "ne": "मौरीपालन परामर्श" },
      description: {
        en: "Talk through questions about starting an apiary, choosing a site, seasonal care or a weak colony.",
        ne: "मौरीपालन सुरु गर्ने, ठाउँ छान्ने, मौसमी स्याहार वा कमजोर गोलाबारे आफ्ना जिज्ञासा छलफल गर्नुहोस्।"
      },
      involves: {
        en: ["Understanding your situation", "Discussing colony care and planning", "Suggesting next steps"],
        ne: ["तपाईंको अवस्था बुझ्ने", "गोलाको हेरचाह र योजनाबारे छलफल", "अगाडिका कदम सुझाउने"]
      },
      audience: { "en": "People planning or already running an apiary.", "ne": "मौरीपालन सुरु गर्न खोज्ने वा गरिरहेका व्यक्ति।" },
      important: {
        en: "Consultation does not replace diagnosis by a qualified officer for disease problems. Results cannot be guaranteed.",
        ne: "रोगको अवस्थामा परामर्शले योग्य प्राविधिकको जाँचको ठाउँ लिँदैन। नतिजाको ग्यारेन्टी हुँदैन।"
      },
      image: "bees-closeup.jpg",
      call_label: { "en": "Call for Consultation", "ne": "परामर्शका लागि फोन गर्नुहोस्" },
      seo_description: { "en": "Beekeeping consultation enquiries.", "ne": "मौरीपालन परामर्श सोधपुछ।" }
    },
    {
      slug: "hive-installation-and-management",
      title: { "en": "Hive Installation and Management", "ne": "घार जडान तथा व्यवस्थापन" },
      description: {
        en: "Help with choosing a spot, placing hives and looking after them through the seasons.",
        ne: "ठाउँ छान्ने, घार राख्ने र मौसमअनुसार स्याहार गर्ने काममा सहयोग।"
      },
      involves: {
        en: ["Discussing a suitable site", "Placing hives", "Inspection and seasonal care as agreed"],
        ne: ["उपयुक्त स्थानबारे छलफल", "घार राख्ने", "सहमतिअनुसार निरीक्षण र मौसमी स्याहार"]
      },
      audience: { "en": "Farms, orchards and households with suitable space.", "ne": "उपयुक्त ठाउँ भएका फार्म, बगैँचा र घरपरिवार।" },
      important: {
        en: "Service area and terms must be confirmed by phone. Consider neighbours, bee allergies and pesticide use near the site.",
        ne: "सेवा क्षेत्र र सर्त फोनबाट पक्का गर्नुहोस्। छिमेकी, मौरीको एलर्जी र वरपर विषादी प्रयोगमा ध्यान दिनुहोस्।"
      },
      image: "hive-stacks.jpg",
      call_label: { "en": "Call About Hive Management", "ne": "घार व्यवस्थापनका लागि फोन गर्नुहोस्" },
      seo_description: { "en": "Hive installation and management enquiries.", "ne": "घार जडान र व्यवस्थापन सोधपुछ।" }
    },
    {
      slug: "farm-visits-and-demonstrations",
      title: { "en": "Farm Visits and Demonstrations", "ne": "फार्म भ्रमण तथा प्रदर्शन" },
      description: {
        en: "Come and see hives and beekeeping work. Please arrange the time by phone first.",
        ne: "घार र मौरीपालनको काम हेर्न आउनुहोस्। पहिले फोन गरी समय मिलाउनुहोस्।"
      },
      involves: {
        en: ["Arranging a time in advance", "Seeing beekeeping activities as conditions allow"],
        ne: ["पहिले नै समय मिलाउने", "अवस्था अनुकूल भए मौरीपालनका गतिविधि हेर्ने"]
      },
      audience: { "en": "Students, farmers, researchers and visitors.", "ne": "विद्यार्थी, किसान, अनुसन्धानकर्ता र आगन्तुक।" },
      important: { "en": "Call before visiting. Tell us about any bee-sting allergy.", "ne": "आउनुअघि फोन गर्नुहोस्। मौरीले टोक्दा एलर्जी हुन्छ भने जानकारी दिनुहोस्।" },
      image: "colonies.jpg",
      call_label: { "en": "Call About Farm Visits", "ne": "फार्म भ्रमणका लागि फोन गर्नुहोस्" },
      seo_description: { "en": "Enquire about farm visits and demonstrations.", "ne": "फार्म भ्रमण र प्रदर्शनबारे सोधपुछ।" }
    },
    {
      slug: "wholesale-supply",
      title: { "en": "Wholesale Supply", "ne": "थोक आपूर्ति" },
      description: {
        en: "Larger quantities of honey and bee products for shops, distributors and institutions, agreed by phone.",
        ne: "पसल, वितरक र संस्थाका लागि ठूलो परिमाणमा मह र मौरीजन्य उत्पादन। सर्त फोनबाट तय गरिन्छ।"
      },
      involves: {
        en: ["Discussing products and quantity", "Confirming availability, price and delivery"],
        ne: ["उत्पादन र परिमाणबारे छलफल", "उपलब्धता, मूल्य र ढुवानी पक्का गर्ने"]
      },
      audience: { "en": "Shops, distributors, traders and institutions.", "ne": "पसल, वितरक, व्यापारी र संस्था।" },
      important: { "en": "Terms depend on the order and current stock.", "ne": "सर्त अर्डर र हालको मौज्दातमा भर पर्छ।" },
      image: "honeycomb-closeup.jpg",
      call_label: { "en": "Call for Wholesale Supply", "ne": "थोक आपूर्तिका लागि फोन गर्नुहोस्" },
      seo_description: { "en": "Honey wholesale supply enquiries in Nepal.", "ne": "नेपालमा महको थोक आपूर्ति सोधपुछ।" }
    }
  ],
  galleryCategories: [
    {
      slug: "bee-farming",
      name: { "en": "Bee Farming", "ne": "मौरीपालन" }
    },
    {
      slug: "beehives",
      name: { "en": "Beehives", "ne": "मौरीका घार" }
    },
    {
      slug: "honey-harvesting",
      name: { "en": "Honey Harvesting", "ne": "मह काढ्ने" }
    },
    {
      slug: "honey-products",
      name: { "en": "Honey Products", "ne": "महका उत्पादन" }
    },
    {
      slug: "bee-colonies",
      name: { "en": "Bee Colonies", "ne": "मौरीका गोला" }
    },
    {
      slug: "queen-bees",
      name: { "en": "Queen Bees", "ne": "रानी मौरी" }
    },
    {
      slug: "farm-activities",
      name: { "en": "Farm Activities", "ne": "फार्म गतिविधि" }
    },
    {
      slug: "training",
      name: { "en": "Training Activities", "ne": "तालिम गतिविधि" }
    },
    {
      slug: "farm-visits",
      name: { "en": "Farm Visits", "ne": "फार्म भ्रमण" }
    },
    {
      slug: "other",
      name: { "en": "Other Activities", "ne": "अन्य गतिविधि" }
    }
  ],
  gallery: [
    {
      image: "g-beekeeper.jpg",
      category: "farm-activities",
      caption: { "en": "Holding a frame full of bees", "ne": "मौरीले भरिएको फ्रेम देखाउँदै" },
      alt: { "en": "Holding a frame full of bees", "ne": "मौरीले भरिएको फ्रेम देखाउँदै" }
    },
    {
      image: "bees-closeup.jpg",
      category: "bee-farming",
      caption: { "en": "Honeybees up close", "ne": "नजिकबाट मौरी" },
      alt: { "en": "Honeybees up close", "ne": "नजिकबाट मौरी" }
    },
    {
      image: "wild-colony.jpg",
      category: "other",
      caption: { "en": "A wild bee colony on a tree", "ne": "रुखमा जङ्गली मौरीको गोलो" },
      alt: { "en": "A wild bee colony on a tree", "ne": "रुखमा जङ्गली मौरीको गोलो" }
    },
    {
      image: "hero.jpg",
      category: "honey-harvesting",
      caption: { "en": "Honeycomb frame with bees", "ne": "मौरीसहितको महको चाका" },
      alt: { "en": "A wooden frame of capped honeycomb covered with bees", "ne": "टालिएको मह र मौरी भएको काठको फ्रेम" }
    },
    {
      image: "g-colonies.jpg",
      category: "bee-colonies",
      caption: { "en": "Hive boxes with bees", "ne": "मौरी भएका घार" },
      alt: { "en": "A row of white hive boxes on metal stands", "ne": "फलामको स्ट्यान्डमा लहरै राखिएका सेता घार" }
    },
    {
      image: "g-hive-stacks.jpg",
      category: "beehives",
      caption: { "en": "New hive boxes", "ne": "नयाँ घार" },
      alt: { "en": "Stacks of new wooden hive boxes outdoors", "ne": "बाहिर थाक लगाइएका काठका नयाँ घार" }
    },
    {
      image: "bees-on-frames.jpg",
      category: "bee-farming",
      caption: { "en": "Bees on the frames", "ne": "फ्रेममाथि मौरी" },
      alt: { "en": "Close view of honeybees on top of hive frames", "ne": "घारको फ्रेममाथि बसेका मौरीको नजिकको दृश्य" }
    },
    {
      image: "g-smoker.jpg",
      category: "farm-activities",
      caption: { "en": "Smoker beside a hive", "ne": "घारमाथि धुवाँदानी" },
      alt: { "en": "A smoking bee smoker on a hive lid with a person in a veil behind", "ne": "घारको बिर्कोमा धुवाँ आइरहेको धुवाँदानी र पछाडि जाली लगाएका व्यक्ति" }
    },
    {
      image: "g-feeding.jpg",
      category: "farm-activities",
      caption: { "en": "Bees gathering at a tub", "ne": "भाँडोमा जम्मा भएका मौरी" },
      alt: { "en": "Many bees flying over and resting in a blue tub", "ne": "निलो भाँडोमा उडिरहेका र बसेका धेरै मौरी" }
    },
    {
      image: "g-entrance.jpg",
      category: "bee-farming",
      caption: { "en": "Bees at the hive", "ne": "घारमा मौरी" },
      alt: { "en": "Bees gathered on a hive beside a brick wall", "ne": "इँटाको पर्खालनजिकको घारमा जम्मा भएका मौरी" }
    },
    {
      image: "g-new-hive.jpg",
      category: "beehives",
      caption: { "en": "Hive box with frames", "ne": "फ्रेमसहितको घार" },
      alt: { "en": "A new wooden hive box seen from above with frames in place", "ne": "माथिबाट देखिएको फ्रेम राखिएको काठको नयाँ घार" }
    },
    {
      image: "g-hive-box.jpg",
      category: "beehives",
      caption: { "en": "Hive box without frames", "ne": "फ्रेमबिनाको घार" },
      alt: { "en": "An empty wooden hive box", "ne": "काठको खाली घार" }
    },
    {
      image: "honeyjar.jpg",
      category: "honey-products",
      caption: { "en": "Honey jar", "ne": "महको बोतल" },
      alt: { "en": "Honey jar", "ne": "महको बोतल" }
    },
    {
      image: "queen bee.jpg",
      category: "queen-bees",
      caption: { "en": "Queen bee", "ne": "रानी मौरी" },
      alt: { "en": "Queen bee", "ne": "रानी मौरी" }
    },
    {
      image: "beeswax.jpg",
      category: "other",
      caption: { "en": "Beeswax", "ne": "मौरीको मैन" },
      alt: { "en": "Beeswax", "ne": "मौरीको मैन" }
    }
  ],
  company: {
    introduction: {
      en: "Prapti Bee Farm is a beekeeping and honey business in Hirapur, Shuddhodhan Rural Municipality-2, Rupandehi, Nepal. We work with honeybees and welcome enquiries about honey, bee colonies, queen bees, other bee products, equipment, training and farm visits. All orders are taken by phone, so you can talk to us directly before you buy.",
      ne: "प्राप्ति मौरी फर्म रुपन्देहीको शुद्धोधन गाउँपालिका-२, हिरापुरमा रहेको मौरीपालन तथा मह व्यवसाय हो। हामी मौरीसँग काम गर्छौँ। मह, मौरीका गोला, रानी मौरी, अन्य मौरीजन्य उत्पादन, सामग्री, तालिम र फार्म भ्रमणबारे सोधपुछ गर्न सक्नुहुन्छ। सबै अर्डर फोनबाट लिइन्छ, त्यसैले किन्नुअघि हामीसँग सिधै कुरा गर्न सक्नुहुन्छ।"
    },
    history: null,
    founder: {
      en: "Padam Kafle is the founder of Prapti Bee Farm. He lived outside Nepal for almost 20 years. What motivated him was the thought of doing something in his own country rather than in someone else's.",
      ne: "पदम काफ्ले प्राप्ति मौरी फर्मका संस्थापक हुनुहुन्छ। उहाँ करिब २० वर्ष नेपालबाहिर बस्नुभयो। अरूको देशमा भन्दा आफ्नै देशमा केही गर्ने सोचले उहाँलाई प्रेरित गर्‍यो।"
    },
    founderPhoto: "beekeeper.jpg",
    mission: {
      en: "To keep honeybees with care, to supply honey and bee products with clear and honest information, and to share what we learn with people who want to keep bees.",
      ne: "मौरीलाई माया र सावधानीका साथ पाल्ने, स्पष्ट र इमानदार जानकारीसहित मह र मौरीजन्य उत्पादन उपलब्ध गराउने, र मौरीपालन गर्न चाहनेसँग आफ्नो सिकाइ बाँड्ने।"
    },
    vision: {
      en: "A community where beekeeping supports rural livelihoods, helps farm crops through pollination and is practised responsibly.",
      ne: "मौरीपालनले ग्रामीण जीविकोपार्जनमा टेवा दिने, परागसेचनमार्फत बाली उत्पादनमा सहयोग गर्ने र जिम्मेवारीपूर्वक गरिने समुदाय।"
    },
    values: {
      en: "Honesty about our products. Care for the bees. Cleanliness in handling honey. Respect for customers, neighbours and nature. Willingness to keep learning.",
      ne: "उत्पादनबारे इमानदारी। मौरीको हेरचाह। मह सम्हाल्दा सरसफाइ। ग्राहक, छिमेकी र प्रकृतिको सम्मान। निरन्तर सिक्ने इच्छा।"
    },
    philosophy: {
      en: "Healthy colonies come first. We aim to leave the bees enough food, inspect hives gently, give them clean water and forage, and think about the season before harvesting or moving a colony.",
      ne: "स्वस्थ गोला नै पहिलो प्राथमिकता हो। मौरीका लागि पर्याप्त आहार छोड्ने, घार बिस्तारै जाँच्ने, सफा पानी र चरनको ख्याल गर्ने, र मह काढ्नु वा गोला सार्नुअघि मौसम विचार गर्ने हाम्रो लक्ष्य हो।"
    }
  },
  testimonials: []
};
