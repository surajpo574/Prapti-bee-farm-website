/* ===== MAIN SETTINGS =====
   Change the text between the quote marks, save, then refresh the browser.
   null means "not provided yet" and is hidden on the website. */
window.SETTINGS = {
  name: { "en": "Prapti Bee Farm", "ne": "प्राप्ति मौरी फर्म" },

  // Phone numbers: country code, no spaces.
  phone: "+9779742914212",
  phone2: "+9779867713082",
  whatsapp: "+9779742914212",
  viber: "",
  email: "padam.kafle@yahoo.com",

  address: { "en": "Shuddhodhan Rural Municipality-2, Hirapur, Rupandehi, Nepal", "ne": "शुद्धोधन गाउँपालिका-२, हिरापुर, रुपन्देही" },
  openingHours: { "en": "Please call to agree a time.", "ne": "समय मिलाउन कृपया फोन गर्नुहोस्।" },   // example: { "en": "Sunday to Friday", "ne": "आइतबार देखि शुक्रबार" }
  visitingInfo: { "en": "Please call before you visit so we can agree a suitable time. Tell us if anyone in your group is allergic to bee stings, and keep a calm distance from the hives.", "ne": "आउनुअघि फोन गरी उपयुक्त समय मिलाउनुहोस्। समूहमा कसैलाई मौरीको टोकाइसँग एलर्जी भए जानकारी दिनुहोस् र घारबाट सुरक्षित दूरीमा शान्त रहनुहोस्।" },
  registration: null,

  // Full addresses starting with https://
  social: {
    facebook: "https://www.facebook.com/profile.php?id=100087111063391",
    instagram: null,
    tiktok: null,
    youtube: null
  },

  // Big pictures and optional hero background video (files in the images folder).
  pictures: { hero: "beekeeper.jpg", farm: "colonies.jpg", heroVideo: "hero-bees.mp4" },

  // Only verified numbers, e.g. [{ value: "50", label: { en: "Hives", ne: "घार" } }]
  statistics: [],

  map: {
    latitude: 27.6542472,
    longitude: 83.4068272,
    directions: "https://www.google.com/maps/dir/?api=1&destination=27.6542472,83.4068272",
    embed: "https://www.openstreetmap.org/export/embed.html?bbox=83.3968272%2C27.6462472%2C83.4168272%2C27.6622472&layer=mapnik&marker=27.6542472%2C83.4068272"
  },

  siteUrl: null,              // your web address, e.g. "https://www.example.com.np"
  showDraftArticles: false,   // true = see unreviewed articles (keep false online)
  nepaliReviewed: true       // true removes the "awaiting review" notice
};
