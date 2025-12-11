const translations = {
  en: {
    home: "Home",
    cropGuide: "Crop Guide",
    purchase: "Purchase",
    weather: "Weather",
    faq: "FAQs",
    agriculturists: "Agriculturists", // ✅ added
    heroTitle: "Smart Agriculture for a Smarter Future",
    heroDesc:
      "Monitor, analyze, and improve your farm with data-driven solutions",
    footer: "© 2025 SmartAgro. All rights reserved.",
    seasonTitle: "Seasons in India",
    aboutTitle:"About SmartAgro",
    aboutPara:"With SmartAgro, we aim to build a bridge between traditional farming practices and modern technology. From weather updates and crop guides to purchase solutions and expert support, we bring everything in one platform for a smarter farming future.",
    mission:"Mission",
    missionTitle:"Our Mission & Vision",
    missionPara:" To enhance agricultural productivity with sustainable an data-driven solutions for farmers across the globe",
    visiont:"Vision",
    visionPara:" A future where every farmer uses smart technology to grow crops efficiently, sustainably, and profitably.",
    featuresWhat:"What We Offer"
  },
  hi: {
    home: "होम",
    cropGuide: "फसल मार्गदर्शिका",
    purchase: "खरीदें",
    weather: "मौसम",
    faq: "सामान्य प्रश्न",
    agriculturists: "कृषि विशेषज्ञ", 
    heroTitle: "स्मार्ट भविष्य के लिए स्मार्ट कृषि",
    heroDesc:
      "डेटा-संचालित समाधानों के साथ अपने खेत की निगरानी करें, विश्लेषण करें और सुधार करें।",
    footer: "© 2025 स्मार्टएग्रो. सर्वाधिकार सुरक्षित।",
    seasonTitle: "भारत में मौसम",
    aboutTitle:"स्मार्टएग्रो के बारे में",
    aboutPara:"SmartAgro के साथ, हमारा उद्देश्य पारंपरिक कृषि प्रथाओं और आधुनिक तकनीक के बीच एक पुल बनाना है। मौसम अपडेट और फसल मार्गदर्शिकाओं से लेकर खरीद समाधान और विशेषज्ञ सहायता तक, हम एक ही प्लेटफार्म पर सब कुछ लाते हैं ताकि एक स्मार्ट कृषि भविष्य सुनिश्चित किया जा सके।",
    mission:"मिशन",
    missionTitle:"हमारा मिशन और दृष्टि",
    missionPara:"दुनिया भर के किसानों के लिए स्थायी और डेटा-आधारित समाधानों के साथ कृषि उत्पादकता बढ़ाना।",
    visiont:"दृष्टि",
    visionPara:"एक भविष्य जहाँ हर किसान स्मार्ट तकनीक का उपयोग करके फसलों को कुशलता, स्थिरता और लाभकारी तरीके से उगाए।",
    featuresWhat:"हम जो पेशकश करते हैं"
  }
};


    const langSelect = document.getElementById("language-select");

    function changeLanguage(lang) {
      document.getElementById("nav-home").textContent = translations[lang].home;
      document.getElementById("nav-crop").textContent = translations[lang].cropGuide;
      document.getElementById("nav-purchase").textContent = translations[lang].purchase;
      document.getElementById("nav-weather").textContent = translations[lang].weather;
      document.getElementById("nav-faq").textContent = translations[lang].faq;
      document.getElementById("nav-agriculturists").textContent = translations[lang].agriculturists;
      document.getElementById("seasonTitle").textContent = translations[lang].seasonTitle;
      document.getElementById("aboutTitle").textContent = translations[lang].aboutTitle;
      document.getElementById("aboutPara").textContent = translations[lang].aboutPara;
      document.getElementById("mission").textContent = translations[lang].mission;
      document.getElementById("missionTitle").textContent = translations[lang].missionTitle;
      document.getElementById("missionPara").textContent = translations[lang].missionPara;
      document.getElementById("visiont").textContent = translations[lang].visiont;
      document.getElementById("visionPara").textContent = translations[lang].visionPara;
      document.getElementById("featuresWhat").textContent = translations[lang].featuresWhat;

      document.getElementById("hero-title").textContent = translations[lang].heroTitle;
      document.getElementById("hero-desc").textContent = translations[lang].heroDesc;
      document.getElementById("footer-text").textContent = translations[lang].footer;


      // Save preference
      localStorage.setItem("selectedLang", lang);
    }

    langSelect.addEventListener("change", (e) => {
      changeLanguage(e.target.value);
    });

    // Load saved language
    window.addEventListener("load", () => {
      const savedLang = localStorage.getItem("selectedLang") || "en";
      langSelect.value = savedLang;
      changeLanguage(savedLang);
    });