/* =====================================================
   SIRF YEH FILE EDIT KARNI HAI — baqi sab auto update
   Har text ke liye { en: "English", ur: "اردو" } likha hai
   ===================================================== */
const WEDDING = {
  bride: { en: "Hira", ur: "ہیرا" },
  groom: { en: "Saad", ur: "سعد" },

  brideParents: { en: "Mr & Mrs Ahmed Khan", ur: "جناب و محترمہ احمد خان" },
  groomParents: { en: "Mr & Mrs Ali Raza",   ur: "جناب و محترمہ علی رضا" },

  // Main function ki date/time (Pakistan time, +05:00)
  date: "2027-02-20T13:00:00+05:00",
  durationHours: 4,               // "Save the Date" calendar event ki length

  venue: {
    name:    { en: "Royal Palace Marquee", ur: "رائل پیلس میرج ہال" },
    address: { en: "Main Service Road, Sector A, Islamabad, Pakistan", ur: "مین سروس روڈ، سیکٹر اے، اسلام آباد" },
    mapLink: ""                   // khali chhodein to address se khud ban jayega
  },

  // Program timeline
  events: [
    { icon: "✿", name: { en: "Mehndi", ur: "مہندی" }, date: "2027-02-18T19:00:00+05:00",
      note: { en: "Music, dance and henna at the bride's home", ur: "دلہن کے گھر پر موسیقی، رقص اور مہندی" } },
    { icon: "❦", name: { en: "Barat",  ur: "بارات" }, date: "2027-02-20T13:00:00+05:00",
      note: { en: "Royal Palace Marquee", ur: "رائل پیلس میرج ہال" } },
    { icon: "✦", name: { en: "Walima", ur: "ولیمہ" }, date: "2027-02-21T19:30:00+05:00",
      note: { en: "Dinner hosted by the groom's family", ur: "دولہا کے خاندان کی جانب سے دعوتِ ولیمہ" } }
  ],

  // Extra info cards (jo nahi chahiye wo poora { ... }, hata dein)
  details: [
    { icon: "👗", title: { en: "Dress Code", ur: "لباس" },
      lines: [
        { en: "Women: elegant traditional wear in pastel or green tones", ur: "خواتین: ہلکے یا سبز رنگوں میں خوبصورت روایتی لباس" },
        { en: "Men: sherwani or formal wear", ur: "حضرات: شیروانی یا باقاعدہ لباس" }
      ] },
    { icon: "🚗", title: { en: "Transportation", ur: "آمد و رفت" },
      lines: [{ en: "Free parking is available at the venue.", ur: "ہال میں پارکنگ کی مفت سہولت موجود ہے۔" }] },
    { icon: "🏨", title: { en: "Accommodation", ur: "قیام" },
      lines: [{ en: "Out-of-town guests, please contact the family for arrangements.", ur: "بیرونِ شہر مہمان انتظامات کے لیے اہلِ خانہ سے رابطہ کریں۔" }] },
    { icon: "🎁", title: { en: "Gifts", ur: "تحائف" },
      lines: [{ en: "Your love, blessings and presence are the greatest gifts we could ever ask for.", ur: "آپ کی محبت، دعائیں اور موجودگی ہی ہمارے لیے سب سے بڑا تحفہ ہیں۔" }] }
  ],

  // Photos (optional). Files assets/images/ mein rakhein, jaise: ["assets/images/1.jpg"]. Khali = section hide.
  photos: [],

  // RSVP form (default band). true karne par "Send via WhatsApp" form nazar aayega
  rsvp: { enabled: false, whatsapp: "923001234567" },

  music: "assets/audio/music.mp3"
};
