export interface Crop {
  id: string;
  name: { en: string; hi: string; kn: string };
  category: 'vegetable' | 'pulse' | 'cereal' | 'plantation';
  suitability: { en: string; hi: string; kn: string };
  expectedProfit: number; // INR per acre
  waterNeed: 'Low' | 'Medium' | 'High';
  waterNeedText: { en: string; hi: string; kn: string };
  investment: number; // INR per acre
  durationMonths: number;
  whyRecommended: { en: string; hi: string; kn: string };
  imageUrl: string;
  
  // Management details
  weeklyWaterPlan: { en: string[]; hi: string[]; kn: string[] };
  fertilizerSuggestions: { en: string[]; hi: string[]; kn: string[] };
  organicManure: { en: string; hi: string; kn: string };
  pesticideAlerts: { en: string[]; hi: string[]; kn: string[] };
  harvestTimeline: { en: string; hi: string; kn: string };
  sellingRecommendation: { en: string; hi: string; kn: string };
}

export interface MandiPrice {
  id: string;
  cropName: { en: string; hi: string; kn: string };
  mandi: { en: string; hi: string; kn: string };
  pricePerQuintal: number;
  trend: 'up' | 'down' | 'stable';
  bestSellingWindow: { en: string; hi: string; kn: string };
}

export interface Scheme {
  id: string;
  name: { en: string; hi: string; kn: string };
  eligibility: { en: string; hi: string; kn: string };
  benefits: { en: string; hi: string; kn: string };
  applyGuide: { en: string; hi: string; kn: string };
}

export interface Resource {
  id: string;
  name: { en: string; hi: string; kn: string };
  type: 'shop' | 'rental' | 'storage';
  distanceKm: number;
  phone: string;
  address: { en: string; hi: string; kn: string };
}

export const mockCrops: Crop[] = [
  {
    id: "ragi",
    name: { en: "Ragi (Finger Millet)", hi: "रागी", kn: "ರಾಗಿ" },
    category: "cereal",
    suitability: { en: "Excellent for Red soil & Semi-Arid climate", hi: "लाल मिट्टी और अर्ध-शुष्क जलवायु के लिए उत्कृष्ट", kn: "ಕೆಂಪು ಮಣ್ಣು ಮತ್ತು ಒಣ ಹವಾಮಾನಕ್ಕೆ ಸೂಕ್ತವಾಗಿದೆ" },
    expectedProfit: 35000,
    waterNeed: "Low",
    waterNeedText: { en: "Low (Requires minimal rainfall)", hi: "कम (न्यूनतम वर्षा की आवश्यकता)", kn: "ಕಡಿಮೆ (ಕನಿಷ್ಠ ಮಳೆ ಸಾಕು)" },
    investment: 12000,
    durationMonths: 4,
    whyRecommended: {
      en: "Perfect match for your red sandy loam soil and current Kharif season. Highly drought-resistant.",
      hi: "आपकी लाल बलुई दोमट मिट्टी और वर्तमान खरीफ मौसम के लिए बिल्कुल सही। सूखा प्रतिरोधी।",
      kn: "ನಿಮ್ಮ ಕೆಂಪು ಮರಳು ಮಿಶ್ರಿತ ಮಣ್ಣು ಮತ್ತು ಮುಂಗಾರು ಹಂಗಾಮಿಗೆ ಉತ್ತಮ ಬೆಳೆ. ಬರ ನಿರೋಧಕ ಶಕ್ತಿ ಹೊಂದಿದೆ."
    },
    imageUrl: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=400&auto=format&fit=crop&q=60",
    weeklyWaterPlan: {
      en: ["Week 1-2: Sowing moisture only", "Week 3-6: Dynamic watering every 10 days", "Week 7-12: Vegetative peak - irrigate if dry", "Week 13-16: Dry out period before harvesting"],
      hi: ["सप्ताह 1-2: केवल बुवाई की नमी", "सप्ताह 3-6: हर 10 दिन में हल्की सिंचाई", "सप्ताह 7-12: वानस्पतिक चरण - सूखा होने पर पानी दें", "सप्ताह 13-16: कटाई से पहले सिंचाई बंद करें"],
      kn: ["ವಾರ 1-2: ಬಿತ್ತನೆ ಸಮಯದಲ್ಲಿ ಸಾಧಾರಣ ತೇವಾಂಶ", "ವಾರ 3-6: ಪ್ರತಿ 10 ದಿನಗಳಿಗೊಮ್ಮೆ ಸಾಧಾರಣ ನೀರು", "ವಾರ 7-12: ಬೆಳವಣಿಗೆಯ ಹಂತ - ಒಣಗಿದ್ದರೆ ನೀರು ಹಾಯಿಸಿ", "ವಾರ 13-16: ಕೊಯ್ಲಿಗೆ 15 ದಿನ ಮುಂಚೆ ನೀರು ನಿಲ್ಲಿಸಿ"]
    },
    fertilizerSuggestions: {
      en: ["At Sowing: NPK 30:20:20 kg/acre", "At 3 Weeks: Urea 20kg/acre top-dressing", "At Flowering: Potash 10kg/acre for grain density"],
      hi: ["बुवाई पर: NPK 30:20:20 किग्रा/एकड़", "3 सप्ताह पर: यूरिया 20 किग्रा/एकड़ टॉप-ड्रेसिंग", "फूल आने पर: पोटाश 10 किग्रा/एकड़"],
      kn: ["ಬಿತ್ತನೆ ಸಮಯದಲ್ಲಿ: NPK 30:20:20 ಕೆಜಿ/ಎಕರೆ", "3 ವಾರಗಳ ನಂತರ: ಯೂರಿಯಾ 20 ಕೆಜಿ/ಎಕರೆಗೆ ಮೇಲುಗೊಬ್ಬರವಾಗಿ", "ಹೂ ಬಿಡುವ ಹಂತದಲ್ಲಿ: ಪೊಟ್ಯಾಶ್ 10 ಕೆಜಿ/ಎಕರೆಗೆ"]
    },
    organicManure: {
      en: "Apply 4 tonnes of composted gobar/FYM per acre 2 weeks before sowing to improve clay moisture retention.",
      hi: "मिट्टी की नमी बनाए रखने के लिए बुवाई से 2 सप्ताह पहले प्रति एकड़ 4 टन अच्छी तरह सड़ी हुई गोबर की खाद डालें।",
      kn: "ಬಿತ್ತನೆಗೆ 2 ವಾರ ಮುಂಚಿತವಾಗಿ ಎಕರೆಗೆ 4 ಟನ್ ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರವನ್ನು ಮಣ್ಣಿಗೆ ಸೇರಿಸಿ."
    },
    pesticideAlerts: {
      en: ["Watch out for Stem Borers during early stage. Use Neem oil spray.", "Mildew risk if humidity exceeds 85%. Use organic trichoderma."],
      hi: ["शुरुआती चरण के दौरान तना छेदक कीटों पर नजर रखें। नीम के तेल का छिड़काव करें।", "यदि आर्द्रता 85% से अधिक हो तो फफूंदी का खतरा। ट्राइकोडर्मा का प्रयोग करें।"],
      kn: ["ಆರಂಭಿಕ ಹಂತದಲ್ಲಿ ಕಾಂಡ ಕೊರಕ ಹುಳುಗಳ ಬಗ್ಗೆ ಎಚ್ಚರವಿರಲಿ. ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಿಸಿ.", "ಆರ್ದ್ರತೆ 85% ಕ್ಕಿಂತ ಹೆಚ್ಚಿದ್ದರೆ ಬೂದಿರೋಗದ ಲಕ್ಷಣ. ಟ್ರೈಕೋಡರ್ಮಾ ಬಳಸಿ."]
    },
    harvestTimeline: {
      en: "Harvest at 115-125 days when leaves turn yellow and earheads turn brown.",
      hi: "115-125 दिनों में कटाई करें जब पत्तियां पीली हो जाएं और बालियां भूरी हो जाएं।",
      kn: "ಬಿತ್ತನೆಯಾದ 115-125 ದಿನಗಳ ನಂತರ, ಎಲೆಗಳು ಹಳದಿ ಬಣ್ಣಕ್ಕೆ ತಿರುಗಿದಾಗ ಕೊಯ್ಲು ಮಾಡಿ."
    },
    sellingRecommendation: {
      en: "Hold crop for 2 months after harvesting. Ragi prices historically peak around December in Bangalore Mandi.",
      hi: "कटाई के बाद फसल को 2 महीने तक रोकें। बेंगलुरु मंडी में दिसंबर के आसपास रागी की कीमतें ऐतिहासिक रूप से चरम पर होती हैं।",
      kn: "ಕೊಯ್ಲಿನ ನಂತರ 2 ತಿಂಗಳು ದಾಸ್ತಾನು ಮಾಡಿ. ಬೆಂಗಳೂರು ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಡಿಸೆಂಬರ್‌ನಲ್ಲಿ ರಾಗಿಗೆ ಹೆಚ್ಚಿನ ಬೆಲೆ ಇರುತ್ತದೆ."
    }
  },
  {
    id: "paddy",
    name: { en: "Paddy (Rice)", hi: "धान (चावल)", kn: "ಭತ್ತ" },
    category: "cereal",
    suitability: { en: "Requires alluvial/clayey soils with rich water access", hi: "जलोढ़/चिकनी मिट्टी और प्रचुर पानी की आवश्यकता", kn: "ಜೇಡಿಮಣ್ಣು ಮತ್ತು ಉತ್ತಮ ನೀರಾವರಿ ಸೌಲಭ್ಯವಿರಬೇಕು" },
    expectedProfit: 55000,
    waterNeed: "High",
    waterNeedText: { en: "High (Flooding / Drip layout)", hi: "उच्च (बाढ़/ड्रिप सेटअप)", kn: "ಹೆಚ್ಚು (ಸತತ ನೀರು ಹರಿಸಬೇಕು)" },
    investment: 22000,
    durationMonths: 5,
    whyRecommended: {
      en: "Recommended due to canal access in Mandya/Mysore district. Ideal for clay soils.",
      hi: "मैंड्या/मैसूर जिले में नहर की पहुंच के कारण अनुशंसित। चिकनी मिट्टी के लिए आदर्श।",
      kn: "ಮಂಡ್ಯ/ಮೈಸೂರು ಜಿಲ್ಲೆಯ ನಾಲೆ ನೀರಾವರಿ ಪ್ರದೇಶಗಳಿಗೆ ಹಾಗೂ ಜೇಡಿಮಣ್ಣಿಗೆ ಅತ್ಯುತ್ತಮ ಬೆಳೆ."
    },
    imageUrl: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&auto=format&fit=crop&q=60",
    weeklyWaterPlan: {
      en: ["Keep water level at 2-5 cm constantly", "Drain water 10 days before harvesting"],
      hi: ["लगातार जल स्तर 2-5 सेमी बनाए रखें", "कटाई से 10 दिन पहले पानी निकाल दें"],
      kn: ["ಗದ್ದೆಯಲ್ಲಿ ಸದಾ 2-5 ಸೆಂ.ಮೀ ನೀರು ನಿಲ್ಲಿಸಿ", "ಕೊಯ್ಲಿಗೆ 10 ದಿನ ಮುಂಚಿತವಾಗಿ ನೀರನ್ನು ಪೂರ್ಣವಾಗಿ ಹೊರಹಾಕಿ"]
    },
    fertilizerSuggestions: {
      en: ["Basal: NPK 40:20:20 kg/acre", "Tillering: Urea 25kg/acre", "Panicle Init: NPK 10:0:15 kg/acre"],
      hi: ["शुरुआती: NPK 40:20:20 किग्रा/एकड़", "कल्ले निकलते समय: यूरिया 25 किग्रा/एकड़", "बाली बनते समय: NPK 10:0:15 किग्रा/एकड़"],
      kn: ["ನಾಟಿ ಸಮಯದಲ್ಲಿ: NPK 40:20:20 ಕೆಜಿ/ಎಕರೆ", "ತೆನೆ ಹೊಡೆಯುವ ಹಂತ: ಯೂರಿಯಾ 25 ಕೆಜಿ/ಎಕರೆ", "ತೆನೆ ಮೂಡುವಾಗ: NPK 10:0:15 ಕೆಜಿ/ಎಕರೆ"]
    },
    organicManure: {
      en: "Incorporate green manure crops like Dhaincha or Sunnhemp 1 month before transplanting.",
      hi: "रोपणी से 1 महीना पहले ढैंचा जैसी हरी खाद की फसल को मिट्टी में मिलाएँ।",
      kn: "ನಾಟಿ ಮಾಡುವ 1 ತಿಂಗಳು ಮುಂಚೆ ಡಯಾಂಚ ಅಥವಾ ಸೆಣಬಿನಂತಹ ಹಸಿರೆಲೆ ಗೊಬ್ಬರವನ್ನು ಮಣ್ಣಿಗೆ ಸೇರಿಸಿ ಉಳುಮೆ ಮಾಡಿ."
    },
    pesticideAlerts: {
      en: ["Blast disease danger in overcast weather. Spray Tricyclazole if spots appear.", "Stem Borer attack risks. Use Cartap Hydrochloride granules."],
      hi: ["बादल छाए रहने पर ब्लास्ट रोग का खतरा। धब्बे दिखने पर ट्राइसाइक्लाजोल का छिड़काव करें।", "तना छेदक का खतरा। कार्टाप हाइड्रोक्लोराइड का प्रयोग करें।"],
      kn: ["ಮೋಡ ಕವಿದ ಹವಾಮಾನವಿದ್ದರೆ ಬೆಂಕಿ ರೋಗದ ಭೀತಿ. ಚುಕ್ಕೆ ಕಂಡುಬಂದರೆ ಟ್ರೈಸೈಕ್ಲಜೋಲ್ ಸಿಂಪಡಿಸಿ.", "ಕಾಂಡಕೊರಕ ಹುಳು ಬಾಧೆಗೆ ಕಾರ್ಟಾಪ್ ಹೈಡ್ರೋಕ್ಲೋರೈಡ್ ಬಳಸಿ."]
    },
    harvestTimeline: {
      en: "Harvest in 135-150 days when 90% of grains in panicles turn golden yellow.",
      hi: "135-150 दिनों में कटाई करें जब 90% दाने सुनहरे पीले हो जाएं।",
      kn: "ಕದಿರುಗಳು ಶೇ ೯೦ ರಷ್ಟು ಬಂಗಾರದ ಬಣ್ಣಕ್ಕೆ ತಿರುಗಿದಾಗ (135-150 ದಿನಗಳಲ್ಲಿ) ಕೊಯ್ಲು ಮಾಡಿ."
    },
    sellingRecommendation: {
      en: "Sell immediately to local cooperative APMC under minimum support price (MSP) scheme.",
      hi: "न्यूनतम समर्थन मूल्य (MSP) योजना के तहत तुरंत स्थानीय सहकारी एपीएमसी को बेचें।",
      kn: "ಸರ್ಕಾರದ ಬೆಂಬಲ ಬೆಲೆ (MSP) ಯೋಜನೆಯಡಿ ನೇರವಾಗಿ ಹತ್ತಿರದ ಖರೀದಿ ಕೇಂದ್ರಕ್ಕೆ ಮಾರಾಟ ಮಾಡಿ."
    }
  },
  {
    id: "tur_dal",
    name: { en: "Tur Dal (Pigeon Pea)", hi: "अरहर दाल (तुअर)", kn: "ತೊಗರಿ ಬೇಳೆ" },
    category: "pulse",
    suitability: { en: "Thrives in Black cotton soil & loamy soil", hi: "काली कपास मिट्टी और दोमट मिट्टी के लिए अनुकूल", kn: "ಕಪ್ಪು ಹತ್ತಿ ಮಣ್ಣು ಮತ್ತು ಕೆಂಪು ಜೇಡಿಮಣ್ಣಿಗೆ ಸೂಕ್ತ" },
    expectedProfit: 45000,
    waterNeed: "Low",
    waterNeedText: { en: "Low (Requires light occasional moisture)", hi: "कम (कभी-कभार हल्की नमी की आवश्यकता)", kn: "ಕಡಿಮೆ (ಸಾಧಾರಣ ಮಳೆ ಸಾಕು)" },
    investment: 14000,
    durationMonths: 6,
    whyRecommended: {
      en: "High market rate in Gulbarga division. Improves soil nitrogen levels naturally.",
      hi: "गुलबर्गा संभाग में उच्च बाजार दर। प्राकृतिक रूप से मिट्टी में नाइट्रोजन के स्तर को सुधारता है।",
      kn: "ಕಲಬುರಗಿ ಭಾಗದಲ್ಲಿ ಉತ್ತಮ ಮಾರುಕಟ್ಟೆ ಬೇಡಿಕೆ ಇದೆ. ಮಣ್ಣಿನ ಸಾರಜನಕ ಹೆಚ್ಚಿಸಲು ಇದು ಸಹಕಾರಿ."
    },
    imageUrl: "https://images.unsplash.com/photo-1582298538104-fc2c0a5a0028?w=400&auto=format&fit=crop&q=60",
    weeklyWaterPlan: {
      en: ["Irrigate at flower initiation", "Irrigate at pod filling stage"],
      hi: ["फूल आते समय सिंचाई करें", "फली बनते समय सिंचाई करें"],
      kn: ["ಹೂ ಬಿಡುವ ಹಂತದಲ್ಲಿ ನೀರು ಹಾಯಿಸಿ", "ಕಾಯಿ ಕಟ್ಟುವ ಹಂತದಲ್ಲಿ ನೀರು ಹಾಯಿಸಿ"]
    },
    fertilizerSuggestions: {
      en: ["DAP 50 kg/acre at sowing time", "Sulphur 10 kg/acre to boost pulse size"],
      hi: ["बुवाई के समय डीएपी 50 किग्रा/एकड़", "दालों का आकार बढ़ाने के लिए सल्फर 10 किग्रा/एकड़"],
      kn: ["ಬಿತ್ತನೆ ಮಾಡುವಾಗ DAP 50 ಕೆಜಿ/ಎಕರೆಗೆ", "ಬೇಳೆಯ ಗಾತ್ರ ಹೆಚ್ಚಿಸಲು ಗಂಧಕ (Sulphur) 10 ಕೆಜಿ/ಎಕರೆಗೆ ನೀಡಿ"]
    },
    organicManure: {
      en: "Mix Rhizobium culture with 100 kg compost/gobar per acre during sowing for root nodules growth.",
      hi: "जड़ों के विकास के लिए बुवाई के समय राइजोबियम कल्चर को 100 किग्रा गोबर की खाद के साथ मिलाएं।",
      kn: "ಬಿತ್ತನೆ ಸಮಯದಲ್ಲಿ ರೈಜೋಬಿಯಂ ಜೀವಾಣು ಗೊಬ್ಬರವನ್ನು ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರದೊಂದಿಗೆ ಬೆರೆಸಿ ಬಳಸಿ."
    },
    pesticideAlerts: {
      en: ["Pod Borer is a major pest. Spray Neem oil or Emamectin Benzoate if moths visible."],
      hi: ["फली छेदक एक प्रमुख कीट है। यदि कीड़े दिखाई दें तो नीम के तेल या एमामेक्टिन बेंजोएट का छिड़काव करें।", "ಪಡುವಳಿ ರೋಗದ ಸಂಭವ."],
      kn: ["ಕಾಯಿ ಕೊರಕ ಹುಳುವಿನ ಬಾಧೆ ಹೆಚ್ಚು. ಪತಂಗಗಳು ಕಂಡುಬಂದರೆ ಬೇವಿನ ಎಣ್ಣೆ ಅಥವಾ ಎಮಾಮೆಕ್ಟಿನ್ ಬೆಂಜೋಯೇಟ್ ಸಿಂಪಡಿಸಿ."]
    },
    harvestTimeline: {
      en: "Harvest at 170-180 days when pods dry up and rattle on shaking.",
      hi: "170-180 दिनों में कटाई करें जब फलियाँ सूख जाएँ और हिलाने पर आवाज करें।",
      kn: "170-180 ದಿನಗಳ ನಂತರ, ಕಾಯಿಗಳು ಒಣಗಿ ಅಲ್ಲಾಡಿಸಿದಾಗ ಶಬ್ದ ಬರುವಾಗ ಕೊಯ್ಲು ಮಾಡಿ."
    },
    sellingRecommendation: {
      en: "Gulbarga APMC Mandi is the best trading hub for pigeon pea with premium rates.",
      hi: "गुलबर्गा एपीएमसी मंडी प्रीमियम दरों के साथ अरहर के लिए सबसे अच्छा व्यापार केंद्र है।",
      kn: "ಕಲಬುರಗಿ ಎಪಿಎಂಸಿ ಮಾರುಕಟ್ಟೆಯು ತೊಗರಿ ಮಾರಾಟಕ್ಕೆ ಅತ್ಯುತ್ತಮ ಕೇಂದ್ರವಾಗಿದೆ."
    }
  },
  {
    id: "tomato",
    name: { en: "Tomato (Arka Saurabh)", hi: "टमाटर", kn: "ಟೊಮೆಟೊ" },
    category: "vegetable",
    suitability: { en: "Sandy loam soils with excellent drainage", hi: "उत्कृष्ट जल निकासी वाली बलुई दोमट मिट्टी", kn: "ಉತ್ತಮ ನೀರು ಬಸಿದು ಹೋಗುವ ಮರಳು ಮಿಶ್ರಿತ ಲೋಮ್ ಮಣ್ಣು" },
    expectedProfit: 80000,
    waterNeed: "Medium",
    waterNeedText: { en: "Medium (Regular watering via drip)", hi: "मध्यम (ड्रिप के माध्यम से नियमित सिंचाई)", kn: "ಮಧ್ಯಮ (ಹನಿ ನೀರಾವರಿ ಮೂಲಕ ನಿರಂತರ ನೀರು)" },
    investment: 30000,
    durationMonths: 3,
    whyRecommended: {
      en: "Short duration crop with high yielding cash potential. Highly suitable for Kolar/Chikkaballapur.",
      hi: "अत्यधिक मुनाफे वाली कम अवधि की फसल। कोलार/चिकबल्लापुर के लिए अत्यधिक उपयुक्त।",
      kn: "ಕಡಿಮೆ ಅವಧಿಯಲ್ಲಿ ಹೆಚ್ಚು ಲಾಭ ನೀಡುವ ತರಕಾರಿ ಬೆಳೆ. ಕೋಲಾರ ಮತ್ತು ಚಿಕ್ಕಬಳ್ಳಾಪುರ ಜಿಲ್ಲೆಗಳಿಗೆ ಸೂಕ್ತ."
    },
    imageUrl: "https://images.unsplash.com/photo-1595855759920-86582396756a?w=400&auto=format&fit=crop&q=60",
    weeklyWaterPlan: {
      en: ["Daily drip irrigation for 30 minutes in morning", "Increase watering during fruit enlargement stage"],
      hi: ["सुबह 30 मिनट तक दैनिक ड्रिप सिंचाई", "फल बढ़ने के चरण के दौरान सिंचाई बढ़ाएँ"],
      kn: ["ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ ೩೦ ನಿಮಿಷ ಹನಿ ನೀರಾವರಿ ನೀಡಿ", "ಕಾಯಿ ಕಚ್ಚುವ ಸಮಯದಲ್ಲಿ ನೀರಿನ ಪ್ರಮಾಣವನ್ನು ಸ್ವಲ್ಪ ಹೆಚ್ಚಿಸಿ"]
    },
    fertilizerSuggestions: {
      en: ["Base: NPK 50:40:40 kg/acre", "Top-dress at 30 days: Ammonium Sulphate 20kg", "Foliar spray: Calcium Nitrate to prevent blossom rot"],
      hi: ["शुरुआती: NPK 50:40:40 किग्रा/एकड़", "30 दिनों पर: अमोनियम सल्फेट 20 किग्रा", "पर्ण छिड़काव: कैल्शियम नाइट्रेट"],
      kn: ["ಬೇಸ್ ಗೊಬ್ಬರ: NPK 50:40:40 ಕೆಜಿ/ಎಕರೆ", "30 ದಿನಗಳ ನಂತರ: ಅಮೋನಿಯಂ ಸಲ್ಫೇಟ್ 20 ಕೆಜಿ", "ಚಿಮುಕಿಸುವಿಕೆ: ಕ್ಯಾಲ್ಸಿಯಂ ನೈಟ್ರೇಟ್ ಸಿಂಪಡಣೆ"]
    },
    organicManure: {
      en: "Add vermicompost and neem cake to soil before transplantation to prevent root-knot nematodes.",
      hi: "जड़ों के कीड़ों को रोकने के लिए रोपाई से पहले मिट्टी में वर्मीकंपोस्ट और नीम की खली मिलाएं।",
      kn: "ಬೇರು ಕೊಳೆ ರೋಗ ತಡೆಗಟ್ಟಲು ನಾಟಿ ಮಾಡುವ ಮುನ್ನ ಮಣ್ಣಿಗೆ ಎರೆಗೊಬ್ಬರ ಮತ್ತು ಬೇವಿನ ಹಿಂಡಿ ಸೇರಿಸಿ."
    },
    pesticideAlerts: {
      en: ["Late Blight hazard in cold cloudy spells. Use Metalaxyl spray.", "Fruit Borer worms. Use pheromone traps to limit pesticide usage."],
      hi: ["ठंड और बादल वाले मौसम में लेट ब्लाइट का खतरा। मेटलैक्सिल का छिड़काव करें।", "फल छेदक कीड़ा। कीटनाशकों का प्रयोग कम करने के लिए फेरोमोन जाल का उपयोग करें।"],
      kn: ["ಮೋಡ ಕವಿದ ಹವಾಮಾನವಿದ್ದರೆ ಎಲೆ ಮುರುಟು ರೋಗದ ಭೀತಿ. ಮೆಟಲಾಕ್ಸಿಲ್ ಸಿಂಪಡಿಸಿ.", "ಕಾಯಿ ಕೊರಕ ಹುಳುವಿನ ನಿಯಂತ್ರಣಕ್ಕೆ ಆಕರ್ಷಕ ಬಲೆಗಳನ್ನು (Pheromone Traps) ಬಳಸಿ."]
    },
    harvestTimeline: {
      en: "Begin plucking from 75-80 days at breaker stage (pinkish green) for long transport.",
      hi: "लंबे परिवहन के लिए ब्रेकर चरण (गुलाबी हरा) पर 75-80 दिनों से तुड़ाई शुरू करें।",
      kn: "ನಾಟಿ ಮಾಡಿದ 75-80 ದಿನಗಳಲ್ಲಿ ಕೊಯ್ಲು ಪ್ರಾರಂಭಿಸಿ. ದೂರದ ಮಾರುಕಟ್ಟೆಗೆ ಕಳುಹಿಸಲು ತಿಳಿ ಕೆಂಪು ಬಣ್ಣಕ್ಕೆ ತಿರುಗಿದಾಗ ಕೀಳಿ."
    },
    sellingRecommendation: {
      en: "Kolar Mandi is Asia's largest tomato market. Monitor rates via AgriWise live feed.",
      hi: "कोलार मंडी एशिया का सबसे बड़ा टमाटर बाजार है। एग्रीवाइज़ लाइव फीड के माध्यम से दरों की निगरानी करें।",
      kn: "ಕೋಲಾರ ತರಕಾರಿ ಮಾರುಕಟ್ಟೆಯು ಏಷ್ಯಾದಲ್ಲೇ ದೊಡ್ಡದಾಗಿದ್ದು, ಇತ್ತೀಚಿನ ದರಗಳನ್ನು ಇಲ್ಲಿ ಪರಿಶೀಲಿಸಿ ಮಾರಾಟ ಮಾಡಿ."
    }
  }
];

export const mockMandiPrices: MandiPrice[] = [
  {
    id: "m1",
    cropName: { en: "Ragi", hi: "रागी", kn: "ರಾಗಿ" },
    mandi: { en: "Bangalore (Yeshwanthpur)", hi: "बेंगलुरु", kn: "ಬೆಂಗಳೂರು (ಯಶವಂತಪುರ)" },
    pricePerQuintal: 3850,
    trend: "up",
    bestSellingWindow: { en: "Late November to January", hi: "नवंबर के अंत से जनवरी", kn: "ನವೆಂಬರ್ ಕೊನೆಯಿಂದ ಜನವರಿ" }
  },
  {
    id: "m2",
    cropName: { en: "Ragi", hi: "रागी", kn: "ರಾಗಿ" },
    mandi: { en: "Davangere", hi: "दावणगेरे", kn: "ದಾವಣಗೆರೆ" },
    pricePerQuintal: 3720,
    trend: "stable",
    bestSellingWindow: { en: "December", hi: "दिसंबर", kn: "ಡಿಸೆಂಬರ್ ತಿಂಗಳು" }
  },
  {
    id: "m3",
    cropName: { en: "Paddy (Common)", hi: "धान (सामान्य)", kn: "ಭತ್ತ (ಸಾಮಾನ್ಯ)" },
    mandi: { en: "Mysore (Bandipalya)", hi: "मैसूर", kn: "ಮೈಸೂರು (ಬಂಡಿಪಾಳ್ಯ)" },
    pricePerQuintal: 2280,
    trend: "stable",
    bestSellingWindow: { en: "Immediate government purchase", hi: "तत्काल सरकारी खरीद", kn: "ಸರ್ಕಾರದ ಖರೀದಿ ಕೇಂದ್ರಗಳಲ್ಲಿ ತಕ್ಷಣ ಮಾರಾಟ" }
  },
  {
    id: "m4",
    cropName: { en: "Tur Dal", hi: "अरहर दाल", kn: "ತೊಗರಿ ಬೇಳೆ" },
    mandi: { en: "Gulbarga (Kalaburagi)", hi: "गुलबर्गा", kn: "ಕಲಬುರಗಿ" },
    pricePerQuintal: 7450,
    trend: "up",
    bestSellingWindow: { en: "February to April", hi: "फरवरी से अप्रैल", kn: "ಫೆಬ್ರವರಿಯಿಂದ ಏಪ್ರಿಲ್" }
  },
  {
    id: "m5",
    cropName: { en: "Tomato", hi: "टमाटर", kn: "ಟೊಮೆಟೊ" },
    mandi: { en: "Kolar", hi: "कोलार", kn: "ಕೋಲಾರ" },
    pricePerQuintal: 2400,
    trend: "down",
    bestSellingWindow: { en: "Early morning deals (high demand)", hi: "सुबह जल्दी सौदे (उच्च मांग)", kn: "ಬೆಳಗಿನ ಜಾವದ ಮಾರಾಟದಲ್ಲಿ ಉತ್ತಮ ದರ ಸಿಗುತ್ತದೆ" }
  }
];

export const mockSchemes: Scheme[] = [
  {
    id: "s1",
    name: {
      en: "PM-KISAN Samman Nidhi",
      hi: "पीएम-किसान सम्मान निधि",
      kn: "ಪಿಎಂ-ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ"
    },
    eligibility: {
      en: "Small and marginal farmers holding cultivable agricultural land up to 2 hectares.",
      hi: "2 हेक्टेयर तक कृषि योग्य भूमि वाले छोटे और सीमांत किसान।",
      kn: "೨ ಹೆಕ್ಟೇರ್‌ವರೆಗಿನ ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ಸಣ್ಣ ಮತ್ತು ಅತಿ ಸಣ್ಣ ರೈತರು."
    },
    benefits: {
      en: "Direct benefit transfer of ₹6,000 per year in three equal instalments of ₹2,000.",
      hi: "प्रति वर्ष ₹6,000 का प्रत्यक्ष लाभ हस्तांतरण ₹2,000 की तीन समान किश्तों में।",
      kn: "ವರ್ಷಕ್ಕೆ ₹೬,೦೦೦ ನೇರ ನಗದು ವರ್ಗಾವಣೆ (ತಲಾ ₹೨,೦೦೦ ರಂತೆ ೩ ಕಂತುಗಳಲ್ಲಿ)."
    },
    applyGuide: {
      en: "Visit nearest Grama One center or apply online at pmkisan.gov.in using Aadhaar, Land Records, and Bank account details.",
      hi: "निकटतम ग्राम वन केंद्र पर जाएं या आधार, भूमि रिकॉर्ड और बैंक खाते के विवरण का उपयोग करके pmkisan.gov.in पर ऑनलाइन आवेदन करें।",
      kn: "ಹತ್ತಿರದ ಗ್ರಾಮ ಒನ್ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ ಅಥವಾ ನಿಮ್ಮ ಆಧಾರ್, ಪಹಣಿ (RTC) ನಕಲು ಬಳಸಿ pmkisan.gov.in ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ."
    }
  },
  {
    id: "s2",
    name: {
      en: "Krishi Bhagya Yojana (Karnataka)",
      hi: "कृषि भाग्य योजना (कर्नाटक)",
      kn: "ಕೃಷಿ ಭಾಗ್ಯ ಯೋಜನೆ (ಕರ್ನಾಟಕ)"
    },
    eligibility: {
      en: "Dry-land farmers in rainfed regions of Karnataka agricultural zones.",
      hi: "कर्नाटक के वर्षा आधारित क्षेत्रों के शुष्क भूमि वाले किसान।",
      kn: "ಕರ್ನಾಟಕದ ಮಳೆ ಆಶ್ರಿತ ಒಣಭೂಮಿ ಬೇಸಾಯ ಮಾಡುವ ಎಲ್ಲಾ ವರ್ಗದ ರೈತರು."
    },
    benefits: {
      en: "Up to 80-90% subsidy to construct farm ponds (Krishi Honda), polythene lining, diesel pumpsets, and drip systems.",
      hi: "कृषि तालाब (कृषि होंडा), पॉलीथीन अस्तर, डीजल पंपसेट और ड्रिप सिस्टम के निर्माण के लिए 80-90% तक सब्सिडी।",
      kn: "ಕೃಷಿ ಹೊಂಡ ನಿರ್ಮಾಣ, ಪಾಲಿಥಿನ್ ಹೊದಿಕೆ, ಡೀಸೆಲ್ ಪಂಪ್ ಸೆಟ್ ಮತ್ತು ಹನಿ ನೀರಾವರಿ ಅಳವಡಿಕೆಗೆ ಶೇ ೮೦-೯೦ ರಷ್ಟು ಸಹಾಯಧನ."
    },
    applyGuide: {
      en: "Submit physical form to Raitha Samparka Kendra (RSK) or apply via Kaveri Online services portal with RTC map.",
      hi: "रायता संपर्क केंद्र (RSK) में भौतिक फॉर्म जमा करें या RTC मैप के साथ कावेरी ऑनलाइन सेवा पोर्टल के माध्यम से आवेदन करें।",
      kn: "ನಿಮ್ಮ ವ್ಯಾಪ್ತಿಯ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರಕ್ಕೆ (RSK) ಅಗತ್ಯ ದಾಖಲೆಗಳೊಂದಿಗೆ ಭೇಟಿ ನೀಡಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ."
    }
  },
  {
    id: "s3",
    name: {
      en: "Ganga Kalyana Yojana",
      hi: "गंगा कल्याण योजना",
      kn: "ಗಂಗಾ ಕಲ್ಯಾಣ ಯೋಜನೆ"
    },
    eligibility: {
      en: "SC/ST and OBC small farmers having contiguous land of minimum 1.5 acres in dry regions.",
      hi: "शुष्क क्षेत्रों में न्यूनतम 1.5 एकड़ भूमि वाले एससी/एसटी और ओबीसी छोटे किसान।",
      kn: "ಪರಿಶಿಷ್ಟ ಜಾತಿ/ಪಂಗಡ ಹಾಗೂ ಹಿಂದುಳಿದ ವರ್ಗದ ಕನಿಷ್ಠ ೧.೫ ಎಕರೆ ಒಣಭೂಮಿ ಹೊಂದಿರುವ ಸಣ್ಣ ರೈತರು."
    },
    benefits: {
      en: "Free drilling of borewells, installation of electric pumpsets, and pipeline setup completely sponsored.",
      hi: "निःशुल्क बोरवेल ड्रिलिंग, इलेक्ट्रिक पंपसेट की स्थापना और पाइपलाइन सेटअप पूरी तरह से प्रायोजित।",
      kn: "ಉಚಿತವಾಗಿ ಕೊಳವೆ ಬಾವಿ ಕೊರೆಯಿಸುವುದು, ಪಂಪ್ ಸೆಟ್ ಅಳವಡಿಕೆ ಮತ್ತು ವಿದ್ಯುದ್ದೀಕರಣ ಸೌಲಭ್ಯ."
    },
    applyGuide: {
      en: "Apply via Karnataka KMDC/D.Devaraj Urs Corporation portals when applications open in May-June.",
      hi: "मई-जून में आवेदन शुरू होने पर कर्नाटक KMDC/डी. देवराज उर्स कॉर्पोरेशन पोर्टल के माध्यम से आवेदन करें।",
      kn: "KMDC ಅಥವಾ ಡಿ.ದೇವರಾಜ ಅರಸು ನಿಗಮಗಳ ವೆಬ್‌ಸೈಟ್ ಮೂಲಕ ಮೇ-ಜೂನ್ ತಿಂಗಳಲ್ಲಿ ಆನ್‌ಲೈನ್‌ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ."
    }
  }
];

export const mockResources: Resource[] = [
  {
    id: "r1",
    name: {
      en: "Sri Manjunatha Agro Seed Dealers",
      hi: "श्री मंजूनाथ एग्रो सीड डीलर्स",
      kn: "ಶ್ರೀ ಮಂಜುನಾಥ ಅಗ್ರೋ ಸೀಡ್ಸ್"
    },
    type: "shop",
    distanceKm: 2.4,
    phone: "+91 94481 02938",
    address: {
      en: "Main Road, Opp Raitha Samparka Kendra, Mandya",
      hi: "मेन रोड, रायता संपर्क केंद्र के सामने, मैंड्या",
      kn: "ಮುಖ್ಯ ರಸ್ತೆ, ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರದ ಎದುರು, ಮಂಡ್ಯ"
    }
  },
  {
    id: "r2",
    name: {
      en: "Siddheshwara Tractor Rentals & Harvesters",
      hi: "सिद्धेश्वर ट्रैक्टर रेंटल और हार्वेस्टर",
      kn: "ಸಿದ್ದೇಶ್ವರ ಟ್ರ್ಯಾಕ್ಟರ್ ಬಾಡಿಗೆ ಮತ್ತು ಹಾರ್ವೆಸ್ಟರ್ಸ್"
    },
    type: "rental",
    distanceKm: 4.8,
    phone: "+91 80234 98711",
    address: {
      en: "APMC Market Complex Yard, Hubli",
      hi: "एपीएमसी मार्केट कॉम्प्लेक्स यार्ड, हुबली",
      kn: "ಎಪಿಎಂಸಿ ಮಾರುಕಟ್ಟೆ ಆವರಣ, ಹುಬ್ಬಳ್ಳಿ"
    }
  },
  {
    id: "r3",
    name: {
      en: "Karnataka State Warehouse Cold Storage",
      hi: "कर्नाटक राज्य गोदाम कोल्ड स्टोरेज",
      kn: "ಕರ್ನಾಟಕ ರಾಜ್ಯ ಉಗ್ರಾಣ ನಿಗಮ ಕೋಲ್ಡ್ ಸ್ಟೋರೇಜ್"
    },
    type: "storage",
    distanceKm: 7.2,
    phone: "+91 81922 45678",
    address: {
      en: "Industrial Area Phase II, Davanagere",
      hi: "औद्योगिक क्षेत्र चरण II, दावणगेरे",
      kn: "ಕೈಗಾರಿಕಾ ಪ್ರದೇಶ, ೨ನೇ ಹಂತ, ದಾವಣಗೆರೆ"
    }
  }
];

export const mockChatBotQnA = {
  en: [
    { q: "What crop should I grow in Red soil?", a: "For Red soil, ragi (finger millet), groundnuts, horse gram, and vegetables like tomatoes are highly recommended because of good soil drainage." },
    { q: "How to apply for PM-Kisan?", a: "You can apply online at the pmkisan.gov.in portal or visit the nearest local Grama One center with your Aadhaar, bank passbook, and land RTC records." },
    { q: "What pesticide is best for Stem Borers?", a: "For early stems borer control, spray organic Neem oil (1500 ppm). If severe, apply Cartap Hydrochloride granules or Chlorantraniliprole 18.5% SC." }
  ],
  hi: [
    { q: "लाल मिट्टी में मुझे कौन सी फसल उगानी चाहिए?", a: "लाल मिट्टी के लिए, अच्छी जल निकासी क्षमता के कारण रागी, मूंगफली, कुलथी और टमाटर जैसी सब्जियां उगाने की सलाह दी जाती है।" },
    { q: "पीएम-किसान के लिए आवेदन कैसे करें?", a: "आप pmkisan.gov.in पोर्टल पर ऑनलाइन आवेदन कर सकते हैं या अपने आधार, बैंक पासबुक और भूमि रिकॉर्ड के साथ निकटतम ग्राम वन केंद्र पर जा सकते हैं।" },
    { q: "तना छेदक कीट के लिए सबसे अच्छा कीटनाशक कौन सा है?", a: "शुरुआती तना छेदक नियंत्रण के लिए, जैविक नीम तेल (1500 पीपीएम) का छिड़काव करें। यदि गंभीर हो, तो कार्टाप हाइड्रोक्लोराइड दाने डालें।" }
  ],
  kn: [
    { q: "ಕೆಂಪು ಮಣ್ಣಿಗೆ ಯಾವ ಬೆಳೆ ಸೂಕ್ತ?", a: "ಕೆಂಪು ಮಣ್ಣಿಗೆ ನೀರು ಬಸಿದು ಹೋಗುವ ಉತ್ತಮ ಸಾಮರ್ಥ್ಯವಿರುವುದರಿಂದ ರಾಗಿ, ನೆಲಗಡಲೆ, ಹುರುಳಿ ಮತ್ತು ತರಕಾರಿಗಳಾದ ಟೊಮೆಟೊ ಬೆಳೆಯಲು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ." },
    { q: "ಪಿಎಂ-ಕಿಸಾನ್ ಯೋಜನೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು ಹೇಗೆ?", a: "ನಿಮ್ಮ ಆಧಾರ್ ಕಾರ್ಡ್, ಬ್ಯಾಂಕ್ ಪಾಸ್ ಬುಕ್ ಮತ್ತು ಪಹಣಿ (RTC) ಯೊಂದಿಗೆ ಹತ್ತಿರದ ಗ್ರಾಮ ಒನ್ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ ಅಥವಾ pmkisan.gov.in ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಆನ್‌ಲೈನ್‌ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ." },
    { q: "ಕಾಂಡಕೊರಕ ಹುಳು ಬಾಧೆಗೆ ಔಷಧ ಯಾವುದು?", a: "ಕಾಂಡಕೊರಕದ ಆರಂಭಿಕ ಹಂತದಲ್ಲಿದ್ದರೆ ಬೇವಿನ ಎಣ್ಣೆ (1500 ppm) ಸಿಂಪಡಿಸಿ. ಬಾಧೆ ತೀವ್ರವಾಗಿದ್ದರೆ ಕಾರ್ಟಾಪ್ ಹೈಡ್ರೋಕ್ಲೋರೈಡ್ ಅಥವಾ ಕ್ಲೋರಂಟ್ರಾನಿಲಿಪ್ರೋಲ್ ಕೀಟನಾಶಕವನ್ನು ಬಳಸಿ." }
  ]
};
