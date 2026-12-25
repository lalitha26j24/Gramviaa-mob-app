import { SupportedLanguageCode } from '@/types';

export interface TranslationBundle {
  nav: {
    home: string;
    services: string;
    assistant: string;
    report: string;
    activity: string;
    profile: string;
  };
  common: {
    guestMode: string;
    registeredLocal: string;
    familyBannerPrefix: string;
    officialPortalNote: string;
    continueAsGuest: string;
    next: string;
    back: string;
    finish: string;
    save: string;
  };
  home: {
    welcome: string;
    quickAccess: string;
    yourLocation: string;
    servicesCardDesc: string;
    assistantCardDesc: string;
    reportCardDesc: string;
    activityCardDesc: string;
  };
  onboarding: {
    step1Title: string;
    step1Subtitle: string;
    step2Title: string;
    step2Subtitle: string;
    step3Title: string;
    step3Subtitle: string;
  };
  profile: {
    title: string;
    subtitle: string;
    languageLabel: string;
    textSizeLabel: string;
    themeLabel: string;
    locationLabel: string;
    familyModeTitle: string;
    familyModeDesc: string;
    replayOnboarding: string;
  };
}

export const TRANSLATIONS: Record<SupportedLanguageCode, TranslationBundle> = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      assistant: 'AI Help',
      report: 'Report',
      activity: 'Activity',
      profile: 'Profile',
    },
    common: {
      guestMode: 'Guest Access',
      registeredLocal: 'Local Profile',
      familyBannerPrefix: 'Family Assistance Mode active',
      officialPortalNote:
        'Gramvia is a citizen guidance and assistance platform, not a replacement for official government portals.',
      continueAsGuest: 'Continue as Guest',
      next: 'Next',
      back: 'Back',
      finish: 'Get Started',
      save: 'Save',
    },
    home: {
      welcome: 'Your Village. Your Rights. Your Digital Guide.',
      quickAccess: 'Quick Citizen Actions',
      yourLocation: 'Selected Local Body',
      servicesCardDesc: 'Browse document checklists & official portal links.',
      assistantCardDesc: 'Read offline FAQ guidance for common Panchayat questions.',
      reportCardDesc: 'Prepare clear local issue drafts on this device.',
      activityCardDesc: 'Review saved drafts and active preferences.',
    },
    onboarding: {
      step1Title: 'Welcome to Gramvia',
      step1Subtitle:
        'Simple guidance for Tamil Nadu Panchayat services, required documents, and Gram Sabha participation — no account required.',
      step2Title: 'Language & Readability',
      step2Subtitle:
        'Choose the language and text size that feels most comfortable for you or your family.',
      step3Title: 'Select Your Location',
      step3Subtitle:
        'Pick your State, District, and Local Body. You can change this anytime or continue as a Guest immediately.',
    },
    profile: {
      title: 'Profile & Settings',
      subtitle: 'Preferences, location, and Family Assistance Mode',
      languageLabel: 'Language',
      textSizeLabel: 'Text Size',
      themeLabel: 'Theme & Contrast',
      locationLabel: 'Location',
      familyModeTitle: 'Family Assistance Mode',
      familyModeDesc:
        'Helpful when guiding a parent, elder, or neighbor. Enables a visible banner and suggests larger text.',
      replayOnboarding: 'Replay Onboarding',
    },
  },
  ta: {
    nav: {
      home: 'முகப்பு',
      services: 'சேவைகள்',
      assistant: 'AI உதவி',
      report: 'புகார்',
      activity: 'செயல்பாடு',
      profile: 'சுயவிவரம்',
    },
    common: {
      guestMode: 'விருந்தினர் அணுகல்',
      registeredLocal: 'உள்ளூர் சுயவிவரம்',
      familyBannerPrefix: 'குடும்ப உதவி முறை இயக்கத்தில் உள்ளது',
      officialPortalNote:
        'Gramvia என்பது குடிமக்கள் வழிகாட்டுதல் தளம் மட்டுமே; இது அதிகாரப்பூர்வ அரசு இணையதளங்களுக்கு மாற்று அல்ல.',
      continueAsGuest: 'விருந்தினராகத் தொடரவும்',
      next: 'அடுத்து',
      back: 'பின்செல்',
      finish: 'தொடங்கவும்',
      save: 'சேமி',
    },
    home: {
      welcome: 'உங்கள் கிராமம். உங்கள் உரிமைகள். உங்கள் டிஜிட்டல் வழிகாட்டி.',
      quickAccess: 'விரைவு குடிமக்கள் சேவைகள்',
      yourLocation: 'தேர்ந்தெடுக்கப்பட்ட உள்ளாட்சி',
      servicesCardDesc: 'ஆவணப் பட்டியல்கள் மற்றும் அதிகாரப்பூர்வ இணைப்புகளைப் பார்க்கவும்.',
      assistantCardDesc: 'பொதுவான பஞ்சாயத்து கேள்விகளுக்கு ஆஃப்லைன் வழிகாட்டுதல்.',
      reportCardDesc: 'உள்ளூர் பிரச்சினைகளுக்கான வரைவுகளை இந்தச் சாதனத்தில் தயாரிக்கவும்.',
      activityCardDesc: 'சேமித்த வரைவுகள் மற்றும் விருப்பங்களைப் பார்க்கவும்.',
    },
    onboarding: {
      step1Title: 'Gramvia-க்கு வரவேற்கிறோம்',
      step1Subtitle:
        'தமிழ்நாடு பஞ்சாயத்து சேவைகள், தேவையான ஆவணங்கள் மற்றும் கிராம சபை பங்கேற்பிற்கான எளிய வழிகாட்டி — கணக்கு கட்டாயமில்லை.',
      step2Title: 'மொழி மற்றும் எழுத்து அளவு',
      step2Subtitle:
        'உங்களுக்கும் உங்கள் குடும்பத்திற்கும் எளிதாகப் படிக்கக்கூடிய மொழியையும் எழுத்து அளவையும் தேர்வு செய்யவும்.',
      step3Title: 'உங்கள் இருப்பிடம்',
      step3Subtitle:
        'மாநிலம், மாவட்டம் மற்றும் உள்ளாட்சியைத் தேர்வு செய்யவும். எப்போது வேண்டுமானாலும் மாற்றலாம் அல்லது விருந்தினராகத் தொடரலாம்.',
    },
    profile: {
      title: 'சுயவிவரம் மற்றும் அமைப்புகள்',
      subtitle: 'விருப்பங்கள், இருப்பிடம் மற்றும் குடும்ப உதவி முறை',
      languageLabel: 'மொழி',
      textSizeLabel: 'எழுத்து அளவு',
      themeLabel: 'தோற்றம் & மாறுபாடு',
      locationLabel: 'இருப்பிடம்',
      familyModeTitle: 'குடும்ப உதவி முறை',
      familyModeDesc:
        'பெற்றோர் அல்லது முதியவர்களுக்கு உதவப் பயன்படுகிறது. தெளிவான அறிவிப்புப் பட்டை மற்றும் பெரிய எழுத்து அளவை பரிந்துரைக்கிறது.',
      replayOnboarding: 'அறிமுகத்தை மீண்டும் பார்க்க',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      services: 'सेवाएँ',
      assistant: 'AI मदद',
      report: 'शिकायत',
      activity: 'गतिविधि',
      profile: 'प्रोफ़ाइल',
    },
    common: {
      guestMode: 'अतिथि प्रवेश',
      registeredLocal: 'स्थानीय प्रोफ़ाइल',
      familyBannerPrefix: 'परिवार सहायता मोड सक्रिय है',
      officialPortalNote:
        'Gramvia एक नागरिक मार्गदर्शन मंच है, यह आधिकारिक सरकारी पोर्टलों का विकल्प नहीं है।',
      continueAsGuest: 'अतिथि के रूप में जारी रखें',
      next: 'आगे',
      back: 'पीछे',
      finish: 'शुरू करें',
      save: 'सहेजें',
    },
    home: {
      welcome: 'आपका गाँव। आपके अधिकार। आपका डिजिटल मार्गदर्शक।',
      quickAccess: 'त्वरित नागरिक सेवाएँ',
      yourLocation: 'चयनित स्थानीय निकाय',
      servicesCardDesc: 'दस्तावेज़ सूचियाँ और आधिकारिक पोर्टल लिंक देखें।',
      assistantCardDesc: 'सामान्य पंचायत प्रश्नों के लिए ऑफ़लाइन मार्गदर्शन।',
      reportCardDesc: 'इस डिवाइस पर स्थानीय समस्या का ड्राफ़्ट तैयार करें।',
      activityCardDesc: 'सहेजे गए ड्राफ़्ट और अपनी सेटिंग्स देखें।',
    },
    onboarding: {
      step1Title: 'Gramvia में आपका स्वागत है',
      step1Subtitle:
        'पंचायत सेवाओं, आवश्यक दस्तावेज़ों और ग्राम सभा भागीदारी के लिए सरल मार्गदर्शक — खाता अनिवार्य नहीं।',
      step2Title: 'भाषा और पठनीयता',
      step2Subtitle: 'अपने और अपने परिवार के लिए सबसे आरामदायक भाषा और टेक्स्ट आकार चुनें।',
      step3Title: 'अपना स्थान चुनें',
      step3Subtitle:
        'अपना राज्य, ज़िला और स्थानीय निकाय चुनें। आप इसे कभी भी बदल सकते हैं या अतिथि के रूप में जारी रख सकते हैं।',
    },
    profile: {
      title: 'प्रोफ़ाइल और सेटिंग्स',
      subtitle: 'प्राथमिकताएँ, स्थान और परिवार सहायता मोड',
      languageLabel: 'भाषा',
      textSizeLabel: 'टेक्स्ट आकार',
      themeLabel: 'थीम और कंट्रास्ट',
      locationLabel: 'स्थान',
      familyModeTitle: 'परिवार सहायता मोड',
      familyModeDesc: 'माता-पिता या बुजुर्गों की मदद करते समय उपयोगी। स्पष्ट बैनर और बड़ा टेक्स्ट सुझाता है।',
      replayOnboarding: 'परिचय फिर से देखें',
    },
  },
};

export function getSpeechLocale(language: SupportedLanguageCode): string {
  switch (language) {
    case 'ta':
      return 'ta-IN';
    case 'hi':
      return 'hi-IN';
    case 'en':
    default:
      return 'en-IN';
  }
}

export function getTranslations(language: SupportedLanguageCode): TranslationBundle {
  return TRANSLATIONS[language];
}
