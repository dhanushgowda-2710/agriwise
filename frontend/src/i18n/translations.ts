import { useAppStore } from '../store/useAppStore';

export const translations = {
  en: {
    // Common
    app_title: "AgriWise",
    welcome: "Welcome",
    loading: "Loading...",
    save: "Save",
    back: "Back",
    submit: "Submit",
    offline_msg: "You are currently offline. Using cached data.",
    online_msg: "You are back online!",

    // Navigation
    nav_dashboard: "Dashboard",
    nav_crops: "Crops",
    nav_water: "Water Scan",
    nav_market: "Mandi Prices",
    nav_disease: "Disease Scan",
    nav_schemes: "Schemes",
    nav_chatbot: "AI Chatbot",
    nav_nearby: "Nearby",
    nav_settings: "Settings",

    // Landing Page
    landing_tagline: "AI Smart Farming Assistant",
    landing_description: "Get personalized crop recommendations, real-time disease detection, and water optimization advice tailored for your soil and climate.",
    landing_get_started: "Get Started",
    landing_select_language: "Select Language / भाषा चुनें / ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    pwa_install: "Install AgriWise App for Offline Use",
    pwa_install_btn: "Install PWA",

    // Profile Setup
    profile_title: "Setup Farmer Profile",
    profile_desc: "Configure your farm details to get customized AI insights.",
    name: "Full Name",
    district: "District (Karnataka)",
    soil_type: "Soil Type",
    land_area: "Land Area (Acres)",
    irrigation_type: "Irrigation Type",
    farming_type: "Farming Type",
    planting_season: "Planting Season",
    profile_success: "Profile saved successfully!",

    // Dashboard
    dash_header: "Smart Farming Dashboard",
    dash_soil_npk: "Last Soil Analysis (NPK)",
    dash_weather: "Weather Alert",
    dash_weather_desc: "Heavy rain expected in 2 days. Secure harvested crops.",
    dash_quick_actions: "Quick Tools",
    recommended_crops: "Recommended Crops",
    water_optimized: "Irrigation Planner",
    disease_detector: "Scan Crop Disease",
    current_mandi: "Live Mandi Trends",

    // Crop Recommendation
    crop_rec_title: "Crop Recommendation",
    crop_rec_desc: "AI recommendations matching your soil and planting parameters.",
    crop_suitability: "Soil Suitability",
    expected_profit: "Expected Profit",
    water_need: "Water Need",
    investment: "Est. Investment",
    duration: "Growth Duration",
    why_recommended: "Why Recommended",

    // Crop Details
    crop_detail_title: "Crop Detail & Management",
    weekly_water: "Weekly Water Schedule",
    fertilizer_suggestions: "Fertilizer Schedule",
    organic_manure: "Gobar/Organic Manure",
    pesticide_alerts: "Pesticide Alerts",
    harvest_timeline: "Harvest Timeline",
    selling_reco: "Best Mandi Sale Advice",

    // Water Optimization
    water_title: "Water Optimization Planner",
    water_desc: "Smart irrigation metrics based on soil moisture and local weather forecasts.",
    daily_water_req: "Daily Water Goal",
    irrigation_tips: "Water Saving Tips",
    drip_reco: "Drip Irrigation Setup Guidance",

    // Disease Detection
    disease_title: "AI Crop Disease Scan",
    disease_desc: "Upload a picture of an infected leaf to diagnose disease and receive treatment recommendations.",
    upload_leaf: "Upload Leaf Image",
    capture_leaf: "Capture with Camera",
    diagnosing: "Analyzing crop health...",
    disease_result: "Diagnosis Results",
    confidence: "Confidence Score",
    treatment: "Recommended Treatment",
    disclaimer: "Disclaimer: AI diagnosis matches digital symptoms. Verify with local agricultural officers.",

    // Market Price
    market_title: "Live Mandi Prices",
    market_desc: "Real-time crop prices across Karnataka APMC markets.",
    mandi_location: "Mandi Center",
    current_price: "Current Price",
    weekly_trend: "Weekly Trend",
    best_sell_window: "Best Selling Window",

    // Schemes
    schemes_title: "Government Farm Schemes",
    schemes_desc: "Explore government direct benefit transfers and crop insurance programs you are eligible for.",
    eligibility: "Eligibility",
    benefits: "Benefits",
    apply_guide: "How to Apply",
    notifications: "Scheme Updates",

    // Chatbot
    chat_title: "AgriWise Voice Assistant",
    chat_desc: "Ask questions in English, Hindi, or Kannada about your crops, weather, or farming concerns.",
    voice_mic: "Tap to Speak",
    voice_listening: "Listening...",
    suggested_q: "Suggested Questions",

    // Nearby Resources
    nearby_title: "Nearby Agri Services",
    nearby_desc: "Find certified agricultural shops, tractor rentals, and cold storage near your farm.",
    category_all: "All",
    category_shops: "Fertilizer/Seeds",
    category_rentals: "Tractor Rentals",
    category_storage: "Cold Storage",
    call_service: "Call Provider",
    location_distance: "Distance"
  },
  hi: {
    // Common
    app_title: "एग्रीवाइज़",
    welcome: "स्वागत है",
    loading: "लोड हो रहा है...",
    save: "सहेजें",
    back: "पीछे",
    submit: "जमा करें",
    offline_msg: "आप ऑफ़लाइन हैं। सहेजे गए डेटा का उपयोग किया जा रहा है।",
    online_msg: "आप वापस ऑनलाइन आ गए हैं!",

    // Navigation
    nav_dashboard: "डैशबोर्ड",
    nav_crops: "फसलें",
    nav_water: "जल योजना",
    nav_market: "मंडी भाव",
    nav_disease: "रोग जांच",
    nav_schemes: "योजनाएं",
    nav_chatbot: "चैटबॉट",
    nav_nearby: "आस-पास",
    nav_settings: "सेटिंग्स",

    // Landing Page
    landing_tagline: "एआई स्मार्ट खेती सहायक",
    landing_description: "अपनी मिट्टी और जलवायु के अनुकूल फसल की सिफारिशें, वास्तविक समय में रोग का पता लगाना और पानी के उपयोग की सलाह प्राप्त करें।",
    landing_get_started: "शुरू करें",
    landing_select_language: "भाषा चुनें",
    pwa_install: "ऑफ़लाइन उपयोग के लिए एग्रीवाइज़ ऐप इंस्टॉल करें",
    pwa_install_btn: "ऐप इंस्टॉल करें",

    // Profile Setup
    profile_title: "किसान प्रोफ़ाइल सेटअप",
    profile_desc: "कस्टम एआई जानकारी प्राप्त करने के लिए अपने खेत का विवरण दर्ज करें।",
    name: "पूरा नाम",
    district: "जिला (कर्नाटक)",
    soil_type: "मिट्टी का प्रकार",
    land_area: "भूमि क्षेत्र (एकड़)",
    irrigation_type: "सिंचाई का प्रकार",
    farming_type: "खेती का प्रकार",
    planting_season: "बुवाई का मौसम",
    profile_success: "प्रोफ़ाइल सफलतापूर्वक सहेजी गई!",

    // Dashboard
    dash_header: "स्मार्ट खेती डैशबोर्ड",
    dash_soil_npk: "अंतिम मिट्टी विश्लेषण (NPK)",
    dash_weather: "मौसम चेतावनी",
    dash_weather_desc: "2 दिनों में भारी बारिश की उम्मीद है। कटी हुई फसलों को सुरक्षित रखें।",
    dash_quick_actions: "त्वरित उपकरण",
    recommended_crops: "अनुशंसित फसलें",
    water_optimized: "सिंचाई योजनाकार",
    disease_detector: "फसल रोग स्कैन",
    current_mandi: "लाइव मंडी रुझान",

    // Crop Recommendation
    crop_rec_title: "फसल की सिफारिश",
    crop_rec_desc: "आपकी मिट्टी और रोपण मापदंडों से मेल खाती एआई सिफारिशें।",
    crop_suitability: "मिट्टी की उपयुक्तता",
    expected_profit: "अपेक्षित लाभ",
    water_need: "पानी की आवश्यकता",
    investment: "अनुमानित निवेश",
    duration: "विकास की अवधि",
    why_recommended: "क्यों अनुशंसित है",

    // Crop Details
    crop_detail_title: "फसल प्रबंधन विवरण",
    weekly_water: "साप्ताहिक जल अनुसूची",
    fertilizer_suggestions: "उर्वरक अनुसूची",
    organic_manure: "गोबर / जैविक खाद",
    pesticide_alerts: "कीटनाशक चेतावनी",
    harvest_timeline: "कटाई की समयसीमा",
    selling_reco: "सर्वोत्तम मंडी बिक्री सलाह",

    // Water Optimization
    water_title: "जल उपयोग योजना",
    water_desc: "मिट्टी की नमी और स्थानीय मौसम के पूर्वानुमान के आधार पर स्मार्ट सिंचाई मेट्रिक्स।",
    daily_water_req: "दैनिक पानी का लक्ष्य",
    irrigation_tips: "पानी बचाने के टिप्स",
    drip_reco: "ड्रिप सिंचाई सेटअप मार्गदर्शन",

    // Disease Detection
    disease_title: "एआई फसल रोग स्कैन",
    disease_desc: "रोग की पहचान करने और उपचार की सिफारिशें प्राप्त करने के लिए संक्रमित पत्ते की तस्वीर अपलोड करें।",
    upload_leaf: "पत्ते की फोटो अपलोड करें",
    capture_leaf: "कैमरे से फोटो लें",
    diagnosing: "फसल स्वास्थ्य का विश्लेषण किया जा रहा है...",
    disease_result: "जांच का परिणाम",
    confidence: "सटीकता दर",
    treatment: "अनुशंसित उपचार",
    disclaimer: "अस्वीकरण: एआई निदान डिजिटल लक्षणों पर आधारित है। स्थानीय कृषि अधिकारियों से पुष्टि करें।",

    // Market Price
    market_title: "लाइव मंडी भाव",
    market_desc: "कर्नाटक एपीएमसी बाजारों में फसलों की वास्तविक समय की कीमतें।",
    mandi_location: "मंडी केंद्र",
    current_price: "वर्तमान मूल्य",
    weekly_trend: "साप्ताहिक रुझान",
    best_sell_window: "बिक्री का सर्वोत्तम समय",

    // Schemes
    schemes_title: "सरकारी कृषि योजनाएं",
    schemes_desc: "उन सरकारी प्रत्यक्ष लाभ हस्तांतरण और फसल बीमा कार्यक्रमों का पता लगाएं जिनके लिए आप पात्र हैं।",
    eligibility: "पात्रता",
    benefits: "लाभ",
    apply_guide: "आवेदन कैसे करें",
    notifications: "योजना अपडेट",

    // Chatbot
    chat_title: "एग्रीवाइज़ वॉयस असिस्टेंट",
    chat_desc: "अपनी फसलों, मौसम या खेती की समस्याओं के बारे में अंग्रेजी, हिंदी या कन्नड़ में सवाल पूछें।",
    voice_mic: "बोलने के लिए टैप करें",
    voice_listening: "सुन रहा है...",
    suggested_q: "सुझाए गए प्रश्न",

    // Nearby Resources
    nearby_title: "आस-पास की कृषि सेवाएं",
    nearby_desc: "अपने खेत के पास प्रमाणित कृषि दुकानें, ट्रैक्टर किराए पर लेने की दुकानें और कोल्ड स्टोरेज खोजें।",
    category_all: "सभी",
    category_shops: "उर्वरक/बीज",
    category_rentals: "ट्रैक्टर किराया",
    category_storage: "कोल्ड स्टोरेज",
    call_service: "कॉल करें",
    location_distance: "दूरी"
  },
  kn: {
    // Common
    app_title: "ಅಗ್ರಿ-ವೈಸ್",
    welcome: "ಸ್ವಾಗತ",
    loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
    save: "ಉಳಿಸಿ",
    back: "ಹಿಂದಕ್ಕೆ",
    submit: "ಸಲ್ಲಿಸು",
    offline_msg: "ನೀವು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿದ್ದೀರಿ. ಉಳಿಸಿದ ಮಾಹಿತಿಯನ್ನು ಬಳಸಲಾಗುತ್ತಿದೆ.",
    online_msg: "ನೀವು ಆನ್‌ಲೈನ್‌ಗೆ ಮರಳಿದ್ದೀರಿ!",

    // Navigation
    nav_dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    nav_crops: "ಬೆಳೆಗಳು",
    nav_water: "ನೀರಿನ ಯೋಜನೆ",
    nav_market: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆ",
    nav_disease: "ರೋಗ ಪತ್ತೆ",
    nav_schemes: "ಯೋಜನೆಗಳು",
    nav_chatbot: "ಎಐ ಚಾಟ್‌ಬಾಟ್",
    nav_nearby: "ಹತ್ತಿರದ ಸೇವೆಗಳು",
    nav_settings: "ಸಹಾಯಗಳು/ಸೇಟಿಂಗ್ಸ್",

    // Landing Page
    landing_tagline: "ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ಕೃಷಿ ಸಹಾಯಕ",
    landing_description: "ನಿಮ್ಮ ಮಣ್ಣು ಮತ್ತು ಹವಾಮಾನಕ್ಕೆ ಸೂಕ್ತವಾದ ಬೆಳೆ ಶಿಫಾರಸುಗಳು, ನೈಜ-ಸಮಯದ ರೋಗ ಪತ್ತೆ ಮತ್ತು ನೀರಿನ ಉಳಿತಾಯದ ಸಲಹೆಗಳನ್ನು ಪಡೆಯಿರಿ.",
    landing_get_started: "ಪ್ರಾರಂಭಿಸಿ",
    landing_select_language: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    pwa_install: "ಆಫ್‌ಲೈನ್ ಬಳಕೆಗೆ ಅಗ್ರಿ-ವೈಸ್ ಆಪ್ ಸ್ಥಾಪಿಸಿ",
    pwa_install_btn: "ಆಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ",

    // Profile Setup
    profile_title: "ರೈತರ ಪ್ರೊಫೈಲ್ ಸೆಟಪ್",
    profile_desc: "ಕಸ್ಟಮ್ ಎಐ ಮಾಹಿತಿಯನ್ನು ಪಡೆಯಲು ನಿಮ್ಮ ಜಮೀನಿನ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.",
    name: "ಪೂರ್ಣ ಹೆಸರು",
    district: "ಜಿಲ್ಲೆ (ಕರ್ನಾಟಕ)",
    soil_type: "ಮಣ್ಣಿನ ಪ್ರಕಾರ",
    land_area: "ಭೂಮಿ ವಿಸ್ತೀರ್ಣ (ಎಕರೆ)",
    irrigation_type: "ನೀರಾವರಿ ಪ್ರಕಾರ",
    farming_type: "ಕೃಷಿ ವಿಧಾನ",
    planting_season: "ನಾಟಿ ಹಂಗಾಮು",
    profile_success: "ಪ್ರೊಫೈಲ್ ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ!",

    // Dashboard
    dash_header: "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    dash_soil_npk: "ಕೊನೆಯ ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ (NPK)",
    dash_weather: "ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ",
    dash_weather_desc: "2 ದಿನಗಳಲ್ಲಿ ಭಾರಿ ಮಳೆ ನಿರೀಕ್ಷೆಯಿದೆ. ಕೊಯ್ಲು ಮಾಡಿದ ಬೆಳೆಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿರಿಸಿ.",
    dash_quick_actions: "ತ್ವರಿತ ಪರಿಕರಗಳು",
    recommended_crops: "ಶಿಫಾರಸು ಮಾಡಿದ ಬೆಳೆಗಳು",
    water_optimized: "ನೀರಾವರಿ ಯೋಜಕ",
    disease_detector: "ಬೆಳೆ ರೋಗ ಸ್ಕ್ಯಾನ್",
    current_mandi: "ಲೈವ್ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ",

    // Crop Recommendation
    crop_rec_title: "ಬೆಳೆ ಶಿಫಾರಸು",
    crop_rec_desc: "ನಿಮ್ಮ ಮಣ್ಣು ಮತ್ತು ಹವಾಮಾನಕ್ಕೆ ಸೂಕ್ತವಾದ ಅತ್ಯುತ್ತಮ ಬೆಳೆಗಳ ಪಟ್ಟಿ.",
    crop_suitability: "ಮಣ್ಣಿನ ಸೂಕ್ತತೆ",
    expected_profit: "ನಿರೀಕ್ಷಿತ ಲಾಭ",
    water_need: "ನೀರಿನ ಅವಶ್ಯಕತೆ",
    investment: "ಅಂದಾಜು ಹೂಡಿಕೆ",
    duration: "ಬೆಳೆಯುವ ಅವಧಿ",
    why_recommended: "ಏಕೆ ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ",

    // Crop Details
    crop_detail_title: "ಬೆಳೆ ನಿರ್ವಹಣೆ ವಿವರ",
    weekly_water: "ಸಾಪ್ತಾಹಿಕ ನೀರಿನ ವೇಳಾಪಟ್ಟಿ",
    fertilizer_suggestions: "ಗೊಬ್ಬರದ ವೇಳಾಪಟ್ಟಿ",
    organic_manure: "ಸಗಣಿ / ಸಾವಯವ ಗೊಬ್ಬರ",
    pesticide_alerts: "ಕೀಟನಾಶಕ ಎಚ್ಚರಿಕೆ",
    harvest_timeline: "ಕೊಯ್ಲು ಸಮಯ",
    selling_reco: "ಉತ್ತಮ ಬೆಲೆಗೆ ಮಾರಾಟದ ಸಲಹೆ",

    // Water Optimization
    water_title: "ನೀರಿನ ಸದ್ಬಳಕೆ ಯೋಜನೆ",
    water_desc: "ಮಣ್ಣಿನ ತೇವಾಂಶ ಮತ್ತು ಹವಾಮಾನ ಮುನ್ಸೂಚನೆಯ ಆಧಾರದ ಮೇಲೆ ನೀರಾವರಿ ನಿರ್ವಹಣೆ.",
    daily_water_req: "ದಿನನಿತ್ಯದ ನೀರಿನ ಗುರಿ",
    irrigation_tips: "ನೀರು ಉಳಿಸುವ ಸಲಹೆಗಳು",
    drip_reco: "ಹನಿ ನೀರಾವರಿ ಅಳವಡಿಕೆ ಮಾರ್ಗದರ್ಶಿ",

    // Disease Detection
    disease_title: "ಎಐ ಬೆಳೆ ರೋಗ ಸ್ಕ್ಯಾನ್",
    disease_desc: "ರೋಗ ಪತ್ತೆ ಹಚ್ಚಲು ಮತ್ತು ಸೂಕ್ತ ಚಿಕಿತ್ಸೆ ಪಡೆಯಲು ಪೀಡಿತ ಎಲೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
    upload_leaf: "ಎಲೆಯ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    capture_leaf: "ಕ್ಯಾಮೆರಾದಿಂದ ಫೋಟೋ ತೆಗೆಯಿರಿ",
    diagnosing: "ಬೆಳೆ ಆರೋಗ್ಯ ತಪಾಸಣೆ ಮಾಡಲಾಗುತ್ತಿದೆ...",
    disease_result: "ರೋಗ ತಪಾಸಣೆ ವರದಿ",
    confidence: "ನಿಖರತೆ ದರ",
    treatment: "ಶಿಫಾರಸು ಮಾಡಿದ ಚಿಕಿತ್ಸೆ",
    disclaimer: "ಹಕ್ಕುತ್ಯಾಗ: ಎಐ ರೋಗ ಪತ್ತೆಯು ಡಿಜಿಟಲ್ ಲಕ್ಷಣಗಳನ್ನು ಆಧರಿಸಿದೆ. ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಗಳೊಂದಿಗೆ ದೃಢೀಕರಿಸಿ.",

    // Market Price
    market_title: "ಲೈವ್ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ",
    market_desc: "ಕರ್ನಾಟಕ ಎಪಿಎಂಸಿ ಮಾರುಕಟ್ಟೆಗಳಲ್ಲಿನ ಬೆಳೆಗಳ ಇತ್ತೀಚಿನ ಬೆಲೆಗಳು.",
    mandi_location: "ಮಾರುಕಟ್ಟೆ ಕೇಂದ್ರ",
    current_price: "ಪ್ರಸ್ತುತ ಬೆಲೆ",
    weekly_trend: "ಸಾಪ್ತಾಹಿಕ ಪ್ರವೃತ್ತಿ",
    best_sell_window: "ಮಾರಾಟಕ್ಕೆ ಸೂಕ್ತ ಸಮಯ",

    // Schemes
    schemes_title: "ಸರ್ಕಾರಿ ಕೃಷಿ ಯೋಜನೆಗಳು",
    schemes_desc: "ರೈತರಿಗಾಗಿ ಲಭ್ಯವಿರುವ ಸರ್ಕಾರಿ ಸವಲತ್ತುಗಳು ಮತ್ತು ಬೆಳೆ ವಿಮೆ ವಿವರಗಳು.",
    eligibility: "ಅರ್ಹತೆ",
    benefits: "ಸೌಲಭ್ಯಗಳು",
    apply_guide: "ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನ",
    notifications: "ಯೋಜನೆಗಳ ಇತ್ತೀಚಿನ ಅಪ್ಡೇಟ್",

    // Chatbot
    chat_title: "ಅಗ್ರಿ-ವೈಸ್ ಧ್ವನಿ ಸಹಾಯಕ",
    chat_desc: "ನಿಮ್ಮ ಬೆಳೆಗಳು, ಹವಾಮಾನ ಅಥವಾ ವ್ಯವಸಾಯದ ಬಗ್ಗೆ ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ ಅಥವಾ ಕನ್ನಡದಲ್ಲಿ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ.",
    voice_mic: "ಮಾತನಾಡಲು ಒತ್ತಿ",
    voice_listening: "ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದೆ...",
    suggested_q: "ಪ್ರಮುಖ ಪ್ರಶ್ನೆಗಳು",

    // Nearby Resources
    nearby_title: "ಹತ್ತಿರದ ಕೃಷಿ ಸೇವೆಗಳು",
    nearby_desc: "ನಿಮ್ಮ ಜಮೀನಿನ ಹತ್ತಿರದ ಗೊಬ್ಬರದ ಅಂಗಡಿಗಳು, ಟ್ರ್ಯಾಕ್ಟರ್ ಬಾಡಿಗೆ ಮತ್ತು ಕೋಲ್ಡ್ ಸ್ಟೋರೇಜ್‌ಗಳನ್ನು ಹುಡುಕಿ.",
    category_all: "ಎಲ್ಲವೂ",
    category_shops: "ಗೊಬ್ಬರ/ಬೀಜದ ಅಂಗಡಿ",
    category_rentals: "ಟ್ರ್ಯಾಕ್ಟರ್ ಬಾಡಿಗೆ",
    category_storage: "ಕೋಲ್ಡ್ ಸ್ಟೋರೇಜ್",
    call_service: "ಕರೆ ಮಾಡಿ",
    location_distance: "ದೂರ"
  }
} as const;

export const useTranslation = () => {
  const language = useAppStore((state) => state.language);
  const t = (key: keyof typeof translations['en']) => {
    const translationSet = translations[language] || translations['en'];
    return translationSet[key] || translations['en'][key] || key;
  };
  return { t, language };
};
