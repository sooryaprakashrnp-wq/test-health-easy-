import { WEBINAR_CONFIG } from "../../../backend/src/config/webinar.config";

export type MasterclassLang = "ta" | "en";

export interface OutcomeCard {
  id: string;
  tag: string;
  title: string;
  description: string;
  icon: "activity" | "utensils" | "clock" | "shield";
}

export interface SyllabusStep {
  step: string;
  title: string;
  description: string;
}

export interface BonusAsset {
  id: string;
  name: string;
  benefit: string;
  value: string;
  image: string;
}

export interface ExpertCard {
  id: string;
  name: string;
  role: string;
  qualification: string;
  experience: string;
  photo: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  age: string;
  city: string;
  experience: string;
  videoSrc: string;
  poster: string;
}

export interface BeforeYouJoinItem {
  id: string;
  label: string;
  value: string;
  icon: "ticket" | "video" | "play" | "users" | "pill";
}

export interface MasterclassCopy {
  langCode: MasterclassLang;
  announcement: {
    liveLabel: string;
    date: string;
    time: string;
    countdownLabel: string;
    liveNow: string;
    days: string;
    hrs: string;
    min: string;
    sec: string;
  };
  nav: {
    outcomes: string;
    syllabus: string;
    experts: string;
    stories: string;
    beforeJoin: string;
    langSwitchLabel: string;
    registerCta: string;
  };
  hero: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    doctorName: string;
    doctorRole: string;
    doctorCredentials: string;
    doctorImage: string;
    dateLabel: string;
    dateValue: string;
    timeLabel: string;
    timeValue: string;
    platformLabel: string;
    platformValue: string;
    languageLabel: string;
    languageValue: string;
    ctaButton: string;
    ctaSubtext: string;
    audienceNote: string;
  };
  outcomes: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: OutcomeCard[];
    ctaButton: string;
  };
  syllabus: {
    eyebrow: string;
    heading: string;
    subheading: string;
    steps: SyllabusStep[];
  };
  bonuses: {
    eyebrow: string;
    heading: string;
    subheading: string;
    freeTag: string;
    valueLabel: string;
    items: BonusAsset[];
  };
  experts: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: ExpertCard[];
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    subheading: string;
    playLabel: string;
    pauseLabel: string;
    items: TestimonialItem[];
    disclaimer: string;
  };
  beforeJoin: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: BeforeYouJoinItem[];
  };
  finalCta: {
    eyebrow: string;
    heading: string;
    subheading: string;
    dateLabel: string;
    dateValue: string;
    timeLabel: string;
    timeValue: string;
    ctaButton: string;
    note: string;
  };
  footer: {
    tagline: string;
    medicalDisclaimerTitle: string;
    medicalDisclaimer: string;
    privacyLabel: string;
    termsLabel: string;
    contactTitle: string;
    whatsappLabel: string;
    emailLabel: string;
    hoursLabel: string;
    hoursValue: string;
    copyright: string;
  };
  stickyBar: {
    struckValue: string;
    freeLabel: string;
    date: string;
    time: string;
    ctaButton: string;
  };
  modal: {
    eyebrow: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    ageLabel: string;
    agePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    optionalHeading: string;
    emailLabel: string;
    emailPlaceholder: string;
    occupationLabel: string;
    occupationPlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    whatsappConsentBefore: string;
    privacyLinkText: string;
    whatsappConsentAfter: string;
    submitButton: string;
    submittingButton: string;
    errorRequired: string;
    errorAge: string;
    errorPhone: string;
    errorServer: string;
  };
  thankYou: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bookingLabel: string;
    dateLabel: string;
    dateValue: string;
    timeLabel: string;
    timeValue: string;
    platformLabel: string;
    platformValue: string;
    whatsappHeading: string;
    whatsappDesc: string;
    whatsappButton: string;
    backHome: string;
    note: string;
  };
}

export const MASTERCLASS_CONTENT: Record<MasterclassLang, MasterclassCopy> = {
  ta: {
    langCode: "ta",
    announcement: {
      liveLabel: "நேரலை",
      date: WEBINAR_CONFIG.eventDateTa,
      time: WEBINAR_CONFIG.eventTimeTa,
      countdownLabel: "தொடங்க இன்னும்:",
      liveNow: "வெபினார் இப்போது நடைபெறுகிறது",
      days: "நாள்",
      hrs: "மணி",
      min: "நிமி",
      sec: "விநா",
    },
    nav: {
      outcomes: "பலன்கள்",
      syllabus: "பாடத்திட்டம்",
      experts: "மருத்துவர்கள்",
      stories: "அனுபவங்கள்",
      beforeJoin: "தகவல்கள்",
      langSwitchLabel: "English",
      registerCta: "இலவசப் பதிவு",
    },
    hero: {
      badge: "இலவச நேரலை சர்க்கரை நோய் மாஸ்டர்கிளாஸ்",
      title: "உங்கள் இரத்த சர்க்கரையைக் கட்டுப்படுத்துங்கள்,",
      titleAccent: "ஒவ்வொரு அடியாக.",
      subtitle:
        "அனுபவமிக்க மருத்துவர்களிடம் இருந்து நடைமுறை சர்க்கரை நோய் மேலாண்மை உத்திகளைக் கற்றுக்கொள்ளுங்கள். ஆரோக்கியமான தென்னிந்திய உணவுத் தேர்வுகள், தினசரி பழக்கங்கள் மற்றும் இரத்த சர்க்கரை கண்காணிப்பு முறைகளை அறிந்து கொள்ளுங்கள்.",
      doctorName: "டாக்டர் பிரவீன் ராஜ்",
      doctorRole: "சர்க்கரை நோய் & வாழ்க்கைமுறை நிபுணர்",
      doctorCredentials: "MBBS • MD (Internal Medicine) • CPCDM • MBA • FAGE",
      doctorImage: "/dr praveen_2.webp",
      dateLabel: "தேதி",
      dateValue: WEBINAR_CONFIG.eventDateTa,
      timeLabel: "நேரம்",
      timeValue: WEBINAR_CONFIG.eventTimeTa,
      platformLabel: "இடம்",
      platformValue: "Zoom நேரலை",
      languageLabel: "மொழி",
      languageValue: "தமிழ் (எளிய விளக்கம்)",
      ctaButton: "இலவசமாகப் பதிவு செய்யுங்கள்",
      ctaSubtext: "பங்கேற்க கட்டணம் இல்லை • WhatsApp மூலம் நினைவூட்டல் அனுப்பப்படும்",
      audienceNote: "வயது 30–50: வேலைப்பளு உள்ளவர்கள், புதிதாகக் கண்டறியப்பட்டவர்கள் & குடும்பத்தினருக்கு ஏற்றது.",
    },
    outcomes: {
      eyebrow: "வெபினார் பலன்கள்",
      heading: "இந்த 2 மணி நேர வகுப்பில் நீங்கள் பெறுவது",
      subheading:
        "குழப்பமான உணவுக் கட்டுப்பாடுகள் இன்றி, தினசரி வாழ்வில் எளிதாகப் பின்பற்றக்கூடிய நடைமுறை அறிவைப் பெறுவீர்கள்.",
      items: [
        {
          id: "glucose-clarity",
          tag: "01",
          title: "சர்க்கரை ஏற்ற இறக்கங்களைப் புரிந்துகொள்ளுதல்",
          description:
            "உணவு, தூக்கம் மற்றும் மன அழுத்தம் ஆகியவை ரத்தச் சர்க்கரை அளவை எவ்வாறு பாதிக்கின்றன என்பதை எளிமையாக அறிந்துகொள்ளுங்கள்.",
          icon: "activity",
        },
        {
          id: "south-indian-plate",
          tag: "02",
          title: "தென்னிந்திய உணவு முறைத் திட்டமிடல்",
          description:
            "அரிசி, இட்லி, தோசை போன்ற வீட்டு உணவுகளைப் புரதம் மற்றும் நார்ச்சத்துடன் சரியான வரிசையில் சாப்பிடும் நடைமுறை முறைகள்.",
          icon: "utensils",
        },
        {
          id: "daily-habits",
          tag: "03",
          title: "30–50 வயதினருக்கான தினசரி பழக்கங்கள்",
          description:
            "வேலைப்பளுவிற்கு மத்தியிலும் எளிதாகச் செய்யக்கூடிய உடற்பயிற்சி, நடைப்பயிற்சி மற்றும் தூக்க நேர மேலாண்மை.",
          icon: "clock",
        },
        {
          id: "doctor-partner",
          tag: "04",
          title: "உங்கள் மருத்துவருடன் இணைந்து செயல்படுதல்",
          description:
            "பரிசோதனை அறிக்கைகளைப் புரிந்துகொண்டு, உங்கள் மருத்துவரிடம் சரியான கேள்விகளைக் கேட்பதற்கான தெளிவான வழிகாட்டுதல்.",
          icon: "shield",
        },
      ],
      ctaButton: "இப்போதே இலவசமாகப் பதிவு செய்யுங்கள்",
    },
    syllabus: {
      eyebrow: "வகுப்பு பாடத்திட்டம்",
      heading: "5 எளிய படிகளில் மாஸ்டர்கிளாஸ் பயணம்",
      subheading: "ஒவ்வொரு படியும் அறிவியல் அடிப்படை மற்றும் அன்றாட நடைமுறைகளை இணைத்து வடிவமைக்கப்பட்டுள்ளது.",
      steps: [
        {
          step: "படி 1",
          title: "இன்சுலின் மற்றும் வளர்சிதை மாற்ற அடிப்படைகள்",
          description: "ரத்தச் சர்க்கரை ஏன் அதிகரிக்கிறது மற்றும் 30–50 வயதில் உடல் எவ்வாறு மாறுகிறது என்பது குறித்த தெளிவான விளக்கம்.",
        },
        {
          step: "படி 2",
          title: "உணவு வரிசை மற்றும் சமச்சீர் தட்டு முறை",
          description: "பட்டினி கிடக்காமல், நார்ச்சத்து–புரதம்–மாவுச்சத்து சமநிலையுடன் உணவுக்குப் பிந்தைய சர்க்கரை உயர்வைத் தவிர்க்கும் வழிகள்.",
        },
        {
          step: "படி 3",
          title: "இயக்கம் மற்றும் தசை செயல்பாடு",
          description: "குறைந்த நேரத்தில் வீட்டிலேயே செய்யக்கூடிய நடைப்பயிற்சி மற்றும் எளிய தசைப் பயிற்சிகளின் பங்கு.",
        },
        {
          step: "படி 4",
          title: "மன அழுத்தம், தூக்கம் மற்றும் குடல் ஆரோக்கியம்",
          description: "தூக்கமின்மை மற்றும் பணி அழுத்தம் சர்க்கரை அளவை எவ்வாறு பாதிக்கின்றன; அவற்றைச் சீராக்கும் நடைமுறைகள்.",
        },
        {
          step: "படி 5",
          title: "பாதுகாப்பான கண்காணிப்பு & நேரடி கேள்வி–பதில்",
          description: "மருத்துவரின் ஆலோசனைப்படி அளவுகளைக் கண்காணிப்பது மற்றும் உங்கள் சந்தேகங்களுக்கு நேரடி விளக்கம் பெறுவது.",
        },
      ],
    },
    bonuses: {
      eyebrow: "இலவசக் கூடுதல் வளங்கள்",
      heading: "பங்கேற்பாளர்களுக்கு வழங்கப்படும் வழிகாட்டிப் பொருட்கள்",
      subheading: "நேரலை வெபினாரில் முழுமையாகப் பங்கேற்பவர்களுக்குப் பயிற்சியுடன் உதவும் நடைமுறைக் குறிப்புகள்.",
      freeTag: "இலவசம்",
      valueLabel: "மதிப்பு",
      items: [
        {
          id: "bonus-meal-guide",
          name: "தென்னிந்திய உணவு சமச்சீர் வழிகாட்டி (PDF)",
          benefit: "காலை, மதியம் மற்றும் இரவு உணவுகளைச் சமச்சீராக அமைக்க உதவும் எளிய அட்டவணை.",
          value: "₹499",
          image: "/secret-1-sugar.webp",
        },
        {
          id: "bonus-science-notes",
          name: "சர்க்கரை அளவு கண்காணிப்புக் குறிப்பேடு",
          benefit: "உங்கள் HbA1c, வெறும் வயிற்றுச் சர்க்கரை மற்றும் உணவுப் பழக்கங்களைப் பதிவு செய்ய உதவும் தாள்.",
          value: "₹299",
          image: "/secret-2-science.webp",
        },
        {
          id: "bonus-routine-sheet",
          name: "தினசரி 15 நிமிட ஆரோக்கிய வழக்க அட்டவணை",
          benefit: "உணவுக்குப் பிந்தைய நடை, தூக்கம் மற்றும் நீர்ச்சத்து பழக்கங்களுக்கான தினசரி சரிபார்ப்புப் பட்டியல்.",
          value: "₹200",
          image: "/secret-3-routine.webp",
        },
      ],
    },
    experts: {
      eyebrow: "பல்துறை நிபுணர் குழு",
      heading: "உங்களை வழிநடத்தும் மருத்துவ மற்றும் ஆரோக்கியக் குழு",
      subheading:
        "மருத்துவம், ஊட்டச்சத்து, மனநலம் மற்றும் உடற்பயிற்சி ஆகிய துறைகளைச் சேர்ந்த தகுதிவாய்ந்த நிபுணர்களின் ஒருங்கிணைந்த வழிகாட்டுதல்.",
      items: [
        {
          id: "praveen",
          name: "டாக்டர் பிரவீன் ராஜ்",
          role: "சர்க்கரை நோய் சிறப்பு மருத்துவர் & நிறுவனர்",
          qualification: "MBBS, MD (Internal Medicine), CPCDM, MBA, FAGE",
          experience: "மருத்துவ சர்க்கரை நோய் பராமரிப்பு & வளர்சிதை மாற்ற வழிகாட்டுதல்",
          photo: "/experts/praveen.webp",
        },
        {
          id: "karthikeyan",
          name: "டாக்டர் கார்த்திகேயன்",
          role: "இணை நிறுவனர் & பராமரிப்பு இயக்குநர்",
          qualification: "MBBS",
          experience: "நோயாளி பராமரிப்பு அமைப்பு & தினசரி பழக்கவழக்க வழிகாட்டுதல்",
          photo: "/experts/karthikeyan.webp",
        },
        {
          id: "perarasu",
          name: "டாக்டர் பேரரசு",
          role: "குடல் மற்றும் கல்லீரல் சிறப்பு மருத்துவர்",
          qualification: "MBBS, MD (Int Med), DrNB (Gastro)",
          experience: "செரிமான ஆரோக்கியம் & குடல்-வளர்சிதை மாற்ற இணைப்பு",
          photo: "/experts/perarasu.webp",
        },
        {
          id: "sudharshan",
          name: "டாக்டர் சுதர்ஷன்",
          role: "மனநல ஆலோசனை மருத்துவர்",
          qualification: "MBBS, MD (Psychiatry)",
          experience: "மன அழுத்த மேலாண்மை & தூக்க ஆரோக்கிய வழிகாட்டுதல்",
          photo: "/experts/dr_sudharshan.webp",
        },
        {
          id: "sivapakkiyam",
          name: "திருமதி சிவபாக்கியம்",
          role: "மூத்த தலைமை ஊட்டச்சத்து நிபுணர்",
          qualification: "M.Sc., NET, CDE (Certified Diabetes Educator)",
          experience: "தென்னிந்திய உணவுத் திட்டமிடல் & சர்க்கரை நோய் கல்வி",
          photo: "/experts/sivapakkiyam.webp",
        },
        {
          id: "rajkiran",
          name: "திரு ராஜ்கிரண் S",
          role: "உடற்பயிற்சி & இயக்கப் பயிற்சியாளர்",
          qualification: "ACE சான்றளிக்கப்பட்ட உடற்பயிற்சிப் பயிற்சியாளர்",
          experience: "பாதுகாப்பான தினசரி இயக்கம் & தசை செயல்பாட்டுப் பயிற்சி",
          photo: "/experts/rajkiran.webp",
        },
      ],
    },
    testimonials: {
      eyebrow: "பங்கேற்பாளர் அனுபவங்கள்",
      heading: "உண்மையான பங்கேற்பாளர்களின் கருத்துக்கள்",
      subheading: "HealthEazy வழிகாட்டுதல் மூலம் ஆரோக்கியப் பழக்கங்களை மேம்படுத்தியவர்களின் நேரடி வீடியோ பகிர்வுகள்.",
      playLabel: "வீடியோவைப் பார்க்க",
      pauseLabel: "நிறுத்த",
      items: [
        {
          id: "story-1",
          name: "HealthEazy பங்கேற்பாளர்",
          age: "வயது குழு: 30–50+",
          city: "சென்னை, தமிழ்நாடு",
          experience:
            "மருத்துவர் குழுவின் தெளிவான உணவு மற்றும் தினசரி வழிகாட்டுதல்கள் மூலம் என் உணவுப் பழக்கம், ஆற்றல் மற்றும் சர்க்கரை அளவு கண்காணிப்பு குறித்து நம்பிக்கை ஏற்பட்டது.",
          videoSrc: "/videos/Media_001.mp4",
          poster: "/videos/feedback-poster.webp",
        },
        {
          id: "story-2",
          name: "HealthEazy பங்கேற்பாளர்",
          age: "வயது குழு: 30–50+",
          city: "தமிழ்நாடு",
          experience:
            "தினசரி நடைப்பயிற்சி மற்றும் சமச்சீர் உணவுத் திட்டத்தைப் பின்பற்றியது எனக்குச் சோர்வைக் குறைக்கவும், ஆரோக்கியமான வழக்கத்தைத் தொடர்ந்து கடைப்பிடிக்கவும் உதவியது.",
          videoSrc: "/videos/Media_002.mp4",
          poster: "/videos/feedback-poster-2.webp",
        },
      ],
      disclaimer:
        "முடிவுகள் குறித்த பொறுப்புத் துறப்பு: இங்கே பகிரப்படும் அனுபவங்கள் தனிநபர் பகிர்வுகளாகும். ஒவ்வொருவரின் உடல்நிலை, வயது மற்றும் மருத்துவ வரலாறு வேறுபடும் என்பதால் முடிவுகள் நபருக்கு நபர் மாறுபடும். இது மருத்துவ சிகிச்சைக்கோ அல்லது மருத்துவர் பரிந்துரைத்த மருந்துகளுக்கோ மாற்றானது அல்ல.",
    },
    beforeJoin: {
      eyebrow: "நீங்கள் இணைவதற்கு முன்",
      heading: "முக்கியமான தகவல்கள்",
      subheading: "வெபினாரில் பங்கேற்கும் முன் நீங்கள் தெரிந்துகொள்ள வேண்டிய அனைத்து விவரங்களும்.",
      items: [
        {
          id: "fee",
          label: "பங்கேற்புக் கட்டணம்",
          value: "முற்றிலும் இலவசம் (₹0). பதிவு செய்த அனைவருக்கும் நேரடி அணுகல் கிடைக்கும்.",
          icon: "ticket",
        },
        {
          id: "how-to-join",
          label: "எவ்வாறு இணைவது?",
          value: "பதிவு செய்த பின் கிடைக்கும் WhatsApp குழுவில் இணையவும். Zoom இணைப்பு வகுப்புத் தொடங்கும் முன் அங்கே பகிரப்படும்.",
          icon: "video",
        },
        {
          id: "recording",
          label: "பதிவு செய்யப்பட்ட வீடியோ (Recording)",
          value: "இது ஒரு நேரலைக் கல்வி வகுப்பாகும்; நேரலையில் பங்கேற்பதன் மூலம் உங்கள் கேள்விகளை நேரடியாகக் கேட்கலாம். பதிவுக் கிடைப்புத்தன்மை நிபந்தனைகளுக்கு உட்பட்டது.",
          icon: "play",
        },
        {
          id: "who-can-join",
          label: "யாரெல்லாம் பங்கேற்கலாம்?",
          value: "30–50 வயதுக்குட்பட்ட சர்க்கரை நோய் உள்ளவர்கள், முன்சர்க்கரை (Prediabetes) நிலை உள்ளவர்கள் மற்றும் அவர்களது குடும்பத்தினர்.",
          icon: "users",
        },
        {
          id: "medicine-advice",
          label: "மருந்துகள் குறித்த முக்கிய அறிவிப்பு",
          value: "இந்த வெபினார் கல்வி வழிகாட்டுதலுக்காக மட்டுமே. உங்கள் மருத்துவரின் அனுமதியின்றி எந்தவொரு மருந்தையும் நிறுத்தவோ, அளவை மாற்றவோ கூடாது.",
          icon: "pill",
        },
      ],
    },
    finalCta: {
      eyebrow: "நேரலைப் பயிற்சி வகுப்பு",
      heading: "உங்கள் ஆரோக்கியப் பயணத்திற்குத் தெளிவான முதல் அடியை எடுங்கள்",
      subheading: "இப்போதே இலவசமாகப் பதிவு செய்து WhatsApp நினைவூட்டலைப் பெறுங்கள்.",
      dateLabel: "தேதி",
      dateValue: WEBINAR_CONFIG.eventDateTa,
      timeLabel: "நேரம்",
      timeValue: WEBINAR_CONFIG.eventTimeTa,
      ctaButton: "இலவசமாகப் பதிவு செய்யுங்கள்",
      note: "உங்கள் தனிப்பட்ட தகவல்கள் பாதுகாப்பாக வைக்கப்படும். எந்தக் கட்டணமும் இல்லை.",
    },
    footer: {
      tagline: "மருத்துவர் வழிநடத்தும் சர்க்கரை நோய் கல்வி & வாழ்க்கை முறை வழிகாட்டுதல் தளம்.",
      medicalDisclaimerTitle: "மருத்துவப் பொறுப்புத் துறப்பு",
      medicalDisclaimer:
        "இந்த வெபினார் மற்றும் இணையதளத்தில் வழங்கப்படும் அனைத்துத் தகவல்களும் பொதுவான ஆரோக்கியக் கல்வி நோக்கத்திற்காக மட்டுமே. இவை சர்க்கரை நோயைக் குணப்படுத்தும் (Cure) அல்லது மருந்துகளை நிறுத்தக் கூறும் மருத்துவ ஆலோசனைகள் அல்ல. உங்கள் மருத்துவ நிலை, பரிசோதனைகள் மற்றும் மருந்துகளில் எந்த மாற்றமும் செய்வதற்கு முன் உங்கள் பதிவு பெற்ற மருத்துவரை அணுகவும்.",
      privacyLabel: "தனியுரிமைக் கொள்கை",
      termsLabel: "விதிமுறைகள் & நிபந்தனைகள்",
      contactTitle: "தொடர்புக்கு",
      whatsappLabel: "WhatsApp: +91 90437 76890",
      emailLabel: "இணையம்: webinar.healtheazy.co.in",
      hoursLabel: "உதவி நேரம்",
      hoursValue: "திங்கள் – சனி, காலை 9:00 – மாலை 6:00",
      copyright: `© ${new Date().getFullYear()} HealthEazy. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.`,
    },
    stickyBar: {
      struckValue: "₹999",
      freeLabel: "இலவசம்",
      date: WEBINAR_CONFIG.eventDateTa,
      time: WEBINAR_CONFIG.eventTimeTa,
      ctaButton: "பதிவு செய்க",
    },
    modal: {
      eyebrow: "இலவச நேரலை வெபினார் பதிவு",
      title: "உங்கள் இடத்தை உறுதி செய்யுங்கள்",
      subtitle: "பதிவு செய்த உடனேயே WhatsApp குழு இணைப்புக் கிடைக்கும்.",
      nameLabel: "முழுப் பெயர் *",
      namePlaceholder: "உங்கள் பெயரை உள்ளிடவும்",
      ageLabel: "வயது *",
      agePlaceholder: "எ.கா: 42",
      phoneLabel: "WhatsApp எண் *",
      phonePlaceholder: "10 இலக்க மொபைல் எண்",
      optionalHeading: "கூடுதல் விவரங்கள் (விருப்பத்திற்குரியவை)",
      emailLabel: "மின்னஞ்சல்",
      emailPlaceholder: "you@example.com",
      occupationLabel: "தொழில்",
      occupationPlaceholder: "எ.கா: பொறியாளர் / ஆசிரியர் / வணிகம்",
      locationLabel: "நகரம் / இடம்",
      locationPlaceholder: "எ.கா: சென்னை / கோவை",
      whatsappConsentBefore: "பதிவு செய்வதன் மூலம் வெபினார் நினைவூட்டல்கள் மற்றும் Zoom இணைப்பை WhatsApp மூலம் பெற சம்மதிக்கிறேன். ",
      privacyLinkText: "தனியுரிமைக் கொள்கை",
      whatsappConsentAfter: " பார்க்கவும்.",
      submitButton: "இலவசமாகப் பதிவு செய்யுங்கள்",
      submittingButton: "பதிவு செய்யப்படுகிறது...",
      errorRequired: "தயவுசெய்து பெயர், வயது மற்றும் WhatsApp எண்ணை உள்ளிடவும்.",
      errorAge: "சரியான வயதை உள்ளிடவும் (18–110).",
      errorPhone: "சரியான 10 இலக்க WhatsApp எண்ணை உள்ளிடவும்.",
      errorServer: "பதிவில் சிறிய சிக்கல் ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்.",
    },
    thankYou: {
      eyebrow: "பதிவு உறுதிசெய்யப்பட்டது",
      title: "நன்றி! உங்கள் இடம் பதிவு செய்யப்பட்டுவிட்டது",
      subtitle: "நேரலை Zoom இணைப்பு மற்றும் நினைவூட்டல்களைப் பெற கீழே உள்ள WhatsApp குழுவில் உடனே இணையுங்கள்.",
      bookingLabel: "பதிவு எண்",
      dateLabel: "தேதி",
      dateValue: WEBINAR_CONFIG.eventDateTa,
      timeLabel: "நேரம்",
      timeValue: WEBINAR_CONFIG.eventTimeTa,
      platformLabel: "இடம்",
      platformValue: "Zoom நேரலை",
      whatsappHeading: "அடுத்த முக்கியப் படி: WhatsApp குழுவில் இணையுங்கள்",
      whatsappDesc: "வெபினார் தொடங்குவதற்கு முன் Zoom இணைப்பு, இலவச வழிகாட்டி குறிப்புகள் மற்றும் நேரலை நினைவூட்டல்கள் இந்தக் குழுவில் மட்டுமே பகிரப்படும்.",
      whatsappButton: "WhatsApp குழுவில் இணையுங்கள்",
      backHome: "முகப்புப் பக்கத்திற்குத் திரும்பவும்",
      note: "உங்கள் மருத்துவரின் அனுமதியின்றி எந்த மருந்தையும் நிறுத்த வேண்டாம்.",
    },
  },

  en: {
    langCode: "en",
    announcement: {
      liveLabel: "LIVE",
      date: WEBINAR_CONFIG.eventDate,
      time: WEBINAR_CONFIG.eventTime,
      countdownLabel: "Starts in:",
      liveNow: "Webinar is live now",
      days: "d",
      hrs: "h",
      min: "m",
      sec: "s",
    },
    nav: {
      outcomes: "Outcomes",
      syllabus: "Syllabus",
      experts: "Experts",
      stories: "Stories",
      beforeJoin: "Before You Join",
      langSwitchLabel: "தமிழ்",
      registerCta: "Register Free",
    },
    hero: {
      badge: "Free Live Diabetes Management Webinar in Tamil",
      title: "Your Diabetes Health Feels Easier",
      titleAccent: "When Someone is Walking it with You.",
      subtitle:
        "Join Dr. Praveen Raj for a free, two-hour live masterclass. Learn what affects your blood sugar, how to balance everyday South Indian meals and which daily habits can support your diabetes care.",
      doctorName: "Dr. Praveen Raj",
      doctorRole: "Diabetologist & Founder, HealthEazy",
      doctorCredentials: "MBBS • MD (Internal Medicine) • CPCDM • MBA • FAGE",
      doctorImage: "/dr praveen_2.webp",
      dateLabel: "Date",
      dateValue: WEBINAR_CONFIG.eventDate,
      timeLabel: "Time",
      timeValue: WEBINAR_CONFIG.eventTime,
      platformLabel: "Platform",
      platformValue: "Zoom Live",
      languageLabel: "Language",
      languageValue: "Tamil (easy to understand)",
      ctaButton: "Reserve My Free Spot",
      ctaSubtext: "No participation fee • Reminders & Zoom link sent on WhatsApp",
      audienceNote: "Tailored for ages 30–50: working professionals, newly diagnosed adults, and family caregivers.",
    },
    outcomes: {
      eyebrow: "Webinar Outcomes",
      heading: "Spend 2 Hours to Learn About Your Body",
      subheading: "",
      items: [
        {
          id: "glucose-clarity",
          tag: "01",
          title: "Make sense of your sugar readings",
          description:
            "Understand what may cause blood sugar to rise or fall and what fasting and after-meal readings tell you.",
          icon: "activity",
        },
        {
          id: "south-indian-plate",
          tag: "02",
          title: "Enjoy your everyday foods with confidence",
          description:
            "Learn how rice, idli and dosa can fit into a balanced meal that suits your health needs.",
          icon: "utensils",
        },
        {
          id: "daily-habits",
          tag: "03",
          title: "Build healthy habits that fit your life",
          description:
            "Explore practical ways to move more, sleep better and manage stress, even on busy days.",
          icon: "clock",
        },
        {
          id: "doctor-partner",
          tag: "04",
          title: "Feel more prepared for your next doctor visit",
          description:
            "Know what to track, what to ask and how to discuss your progress with your doctor.",
          icon: "shield",
        },
      ],
      ctaButton: "Reserve My Free Spot",
    },
    syllabus: {
      eyebrow: "What You’ll Learn",
      heading: "5 Practical Steps to Better Diabetes Management",
      subheading: "",
      steps: [
        {
          step: "Step 1",
          title: "Understand what drives blood sugar",
          description:
            "Learn how insulin works and why your sugar readings may change throughout the day.",
        },
        {
          step: "Step 2",
          title: "Build a balanced South Indian plate",
          description:
            "Explore portions, food combinations and ways to include vegetables, protein and familiar carbohydrate foods.",
        },
        {
          step: "Step 3",
          title: "Make movement part of your day",
          description:
            "Discover ways to include walking and simple strength exercises that suit your ability and routine.",
        },
        {
          step: "Step 4",
          title: "Connect sleep, stress and gut health",
          description:
            "Understand how sleep and stress relate to blood sugar and how digestive health fits into everyday well-being.",
        },
        {
          step: "Step 5",
          title: "Track your progress and ask questions",
          description:
            "Learn what fasting sugar, after-meal sugar and HbA1c (average blood sugar over the past few months) mean, and bring your questions to a live Q&A with Dr. Praveen Raj.",
        },
      ],
    },
    bonuses: {
      eyebrow: "Bonus Assets",
      heading: "Practical Guides Included for Attendees",
      subheading: "Simple reference tools shared after the live session to help you put what you learn into practice.",
      freeTag: "Included Free",
      valueLabel: "Value",
      items: [
        {
          id: "bonus-meal-guide",
          name: "South Indian Balanced Plate Guide (PDF)",
          benefit: "Visual breakfast, lunch, and dinner templates built around familiar home foods.",
          value: "₹499",
          image: "/secret-1-sugar.webp",
        },
        {
          id: "bonus-science-notes",
          name: "Blood Sugar & Lab Tracker Sheet",
          benefit: "Organize fasting, post-meal, and HbA1c readings to review clearly with your doctor.",
          value: "₹299",
          image: "/secret-2-science.webp",
        },
        {
          id: "bonus-routine-sheet",
          name: "Daily 15-Minute Habit Checklist",
          benefit: "An easy checklist for hydration, post-meal walking, and consistent sleep windows.",
          value: "₹200",
          image: "/secret-3-routine.webp",
        },
      ],
    },
    experts: {
      eyebrow: "Experts",
      heading: "Meet the Team Behind Your Diabetes Care",
      subheading:
        "From medical care and nutrition to gut health, mental well-being and movement, HealthEazy brings different areas of expertise together.",
      items: [
        {
          id: "praveen",
          name: "Dr. Praveen Raj",
          role: "Diabetologist & Founder",
          qualification: "MBBS, MD (Internal Medicine), CPCDM, MBA, FAGE",
          experience: "Clinical diabetology & metabolic lifestyle care",
          photo: "/experts/praveen.webp",
        },
        {
          id: "karthikeyan",
          name: "Dr. Karthikeyan",
          role: "Co-Founder & Care Director",
          qualification: "MBBS",
          experience: "Patient care systems & daily habit architecture",
          photo: "/experts/karthikeyan.webp",
        },
        {
          id: "perarasu",
          name: "Dr. Perarasu",
          role: "Gastroenterologist",
          qualification: "MBBS, MD (Int Med), DrNB (Gastro)",
          experience: "Digestive health & gut-metabolic care",
          photo: "/experts/perarasu.webp",
        },
        {
          id: "sudharshan",
          name: "Dr. Sudharshan",
          role: "Consultant Psychiatrist",
          qualification: "MBBS, MD (Psychiatry)",
          experience: "Stress modulation & sleep wellbeing",
          photo: "/experts/dr_sudharshan.webp",
        },
        {
          id: "sivapakkiyam",
          name: "Mrs. Sivapakkiyam",
          role: "Senior Head Nutritionist",
          qualification: "M.Sc., NET, CDE (Certified Diabetes Educator)",
          experience: "Therapeutic South Indian nutrition & diabetes education",
          photo: "/experts/sivapakkiyam.webp",
        },
        {
          id: "rajkiran",
          name: "Mr. Rajkiran S",
          role: "Fitness & Movement Coach",
          qualification: "ACE Certified Fitness Coach",
          experience: "Safe functional movement & glucose-friendly exercise",
          photo: "/experts/rajkiran.webp",
        },
      ],
    },
    testimonials: {
      eyebrow: "Testimonials & Proof",
      heading: "Hear From Real HealthEazy Participants",
      subheading: "Video reflections from participants who applied structured nutrition and lifestyle guidance with their care team.",
      playLabel: "Play video",
      pauseLabel: "Pause video",
      items: [
        {
          id: "story-1",
          name: "HealthEazy Participant",
          age: "Age group: 30–50+",
          city: "Chennai, Tamil Nadu",
          experience:
            "Clear meal guidance and regular follow-ups helped me build steady daily habits, feel more energetic, and track my numbers with confidence.",
          videoSrc: "/videos/Media_001.mp4",
          poster: "/videos/feedback-poster.webp",
        },
        {
          id: "story-2",
          name: "HealthEazy Participant",
          age: "Age group: 30–50+",
          city: "Tamil Nadu",
          experience:
            "Following a structured walking and balanced-plate routine made it much easier to stay consistent and reduce everyday fatigue.",
          videoSrc: "/videos/Media_002.mp4",
          poster: "/videos/feedback-poster-2.webp",
        },
      ],
      disclaimer:
        "Results Disclaimer: These videos reflect individual participant experiences. Outcomes vary from person to person based on age, medical history, adherence, and clinical supervision. Educational content is not a substitute for personal medical advice, diagnosis, or prescribed medication.",
    },
    beforeJoin: {
      eyebrow: "Before You Join",
      heading: "Everything You Need to Know Before You Join",
      subheading: "Know who the session is for, how to attend and what to expect.",
      items: [
        {
          id: "fee",
          label: "Is it really free?",
          value: "Yes. Registration and attendance cost ₹0.",
          icon: "ticket",
        },
        {
          id: "how-to-join",
          label: "How do I join?",
          value: "Register and join the WhatsApp group on the confirmation page. Your Zoom link and reminders will be shared there before the webinar.",
          icon: "video",
        },
        {
          id: "recording",
          label: "Will I get a recording?",
          value: "Join live to learn and ask questions. A recording is not guaranteed.",
          icon: "play",
        },
        {
          id: "who-can-join",
          label: "Who is this for?",
          value: "Adults, especially those aged 30-50, living with type 2 diabetes or prediabetes, and family members who support them.",
          icon: "users",
        },
        {
          id: "medicine-advice",
          label: "Can I change my medicines after the session?",
          value: "No. This webinar is for education only. Do not stop, reduce or change prescribed medicines without speaking to your treating doctor.",
          icon: "pill",
        },
      ],
    },
    finalCta: {
      eyebrow: "Free Live Masterclass",
      heading: "Your Next Step Towards Better Health Starts Here",
      subheading: "Take two hours for yourself. Leave with a clearer understanding of diabetes and practical ideas to discuss with your doctor and use in daily life.",
      dateLabel: "Date",
      dateValue: WEBINAR_CONFIG.eventDate,
      timeLabel: "Time",
      timeValue: WEBINAR_CONFIG.eventTime,
      ctaButton: "Reserve My Free Spot",
      note: "Free registration. Join from home. Get your Zoom link on WhatsApp.",
    },
    footer: {
      tagline: "Doctor-led diabetes education and practical lifestyle guidance.",
      medicalDisclaimerTitle: "Medical Disclaimer",
      medicalDisclaimer:
        "All information shared on this page and during the masterclass is for general educational purposes only. It does not claim to cure diabetes or replace medical treatment. Always consult a qualified, registered physician before making changes to your diet, exercise routine, or prescribed medications.",
      privacyLabel: "Privacy Policy",
      termsLabel: "Terms & Conditions",
      contactTitle: "Contact Details",
      whatsappLabel: "WhatsApp: +91 90437 76890",
      emailLabel: "Web: webinar.healtheazy.co.in",
      hoursLabel: "Support Hours",
      hoursValue: "Mon – Sat, 9:00 AM – 6:00 PM IST",
      copyright: `© ${new Date().getFullYear()} HealthEazy. All rights reserved.`,
    },
    stickyBar: {
      struckValue: "₹999",
      freeLabel: "FREE",
      date: WEBINAR_CONFIG.eventDate,
      time: WEBINAR_CONFIG.eventTime,
      ctaButton: "Register Now",
    },
    modal: {
      eyebrow: "Free Live Masterclass",
      title: "Save Your Seat",
      subtitle: "Get instant confirmation and the WhatsApp group link right after registering.",
      nameLabel: "Full Name *",
      namePlaceholder: "Enter your full name",
      ageLabel: "Age *",
      agePlaceholder: "e.g., 42",
      phoneLabel: "WhatsApp Number *",
      phonePlaceholder: "10-digit mobile number",
      optionalHeading: "Optional Details",
      emailLabel: "Email Address",
      emailPlaceholder: "you@example.com",
      occupationLabel: "Occupation",
      occupationPlaceholder: "e.g., Engineer, Teacher, Business",
      locationLabel: "City / Location",
      locationPlaceholder: "e.g., Chennai, Coimbatore",
      whatsappConsentBefore: "By registering, I agree to receive webinar reminders and the Zoom link on WhatsApp. Read our ",
      privacyLinkText: "Privacy Policy",
      whatsappConsentAfter: ".",
      submitButton: "Complete Free Registration",
      submittingButton: "Registering...",
      errorRequired: "Please fill in your name, age, and WhatsApp number.",
      errorAge: "Please enter a valid age between 18 and 110.",
      errorPhone: "Please enter a valid 10-digit WhatsApp number.",
      errorServer: "Something went wrong while registering. Please try again.",
    },
    thankYou: {
      eyebrow: "Registration Confirmed",
      title: "You’re Registered for the Live Masterclass",
      subtitle: "Join the official WhatsApp group below to receive your Zoom link, reminders, and bonus guides.",
      bookingLabel: "Booking ID",
      dateLabel: "Date",
      dateValue: WEBINAR_CONFIG.eventDate,
      timeLabel: "Time",
      timeValue: WEBINAR_CONFIG.eventTime,
      platformLabel: "Platform",
      platformValue: "Zoom Live",
      whatsappHeading: "Next Step: Join the WhatsApp Group",
      whatsappDesc: "The live Zoom link, session reminders, and reference guides will be shared inside this group before we start.",
      whatsappButton: "Join WhatsApp Group",
      backHome: "Back to Masterclass Page",
      note: "Educational session only — never stop or change prescribed medicines without your doctor’s advice.",
    },
  },
};
