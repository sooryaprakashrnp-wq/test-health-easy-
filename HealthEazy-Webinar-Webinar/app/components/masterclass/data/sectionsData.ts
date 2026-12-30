import type { MasterclassLang } from "../../../lib/config/masterclassContent";

export interface SimpleCardData {
  title: string;
  text: string;
}

export interface TaggedCardData extends SimpleCardData {
  tag: string;
}

export const WHY_JOIN_DATA: Record<
  MasterclassLang,
  { eyebrow: string; heading: string; cards: SimpleCardData[] }
> = {
  ta: {
    eyebrow: "ஏன் HealthEazy?",
    heading: "சர்க்கரை நோயை நிர்வகிப்பது, அதைப் புரிந்து கொள்வதில் தொடங்குகிறது.",
    cards: [
      {
        title: "இரத்த சர்க்கரையைப் புரிந்து கொள்ளுங்கள்",
        text: "உணவு, தூக்கம், மன அழுத்தம் மற்றும் தினசரி நேரங்கள் வெறும் வயிற்று மற்றும் உணவுக்குப் பிந்தைய சர்க்கரை அளவுகளை எவ்வாறு பாதிக்கின்றன என்பதைத் தெளிவாக அறியுங்கள்.",
      },
      {
        title: "தெளிவான உணவுத் தேர்வுகள்",
        text: "நீங்கள் தினமும் விரும்பி சாப்பிடும் தென்னிந்திய உணவுகளைக் கைவிடாமல், அளவு மற்றும் சேர்க்கை முறைகளை எளிமையாக மாற்றியமைக்கக் கற்றுக்கொள்ளுங்கள்.",
      },
      {
        title: "ஆரோக்கியமான தினசரி பழக்கங்கள்",
        text: "வேலை மற்றும் குடும்ப வாழ்க்கைக்குப் பொருந்தும் நடைமுறை நடைப்பயிற்சி, தூக்கம் மற்றும் நீர்ச்சத்து பழக்கங்களை உருவாக்குங்கள்.",
      },
      {
        title: "மருத்துவ நிபுணர்களிடம் கற்றுக்கொள்ளுங்கள்",
        text: "சர்க்கரை நோய் மருத்துவர், ஊட்டச்சத்து நிபுணர் மற்றும் உடற்பயிற்சிப் பயிற்சியாளரின் அறிவியல் பூர்வமான வழிகாட்டுதலைப் பெறுங்கள்.",
      },
    ],
  },
  en: {
    eyebrow: "Why Join HealthEazy?",
    heading: "Managing Diabetes Starts With Understanding It.",
    cards: [
      {
        title: "Understand Blood Sugar",
        text: "Learn clearly how meals, sleep, stress, and daily timing influence your fasting and post-meal glucose readings.",
      },
      {
        title: "Make Informed Food Choices",
        text: "Discover how to balance the everyday South Indian foods you already love using practical portions and smart combinations.",
      },
      {
        title: "Build Healthier Daily Habits",
        text: "Create realistic post-meal movement, hydration, and sleep routines that fit smoothly into work and family life.",
      },
      {
        title: "Learn From Medical Professionals",
        text: "Get evidence-based education directly from a diabetologist, certified diabetes educator, and multidisciplinary care team.",
      },
    ],
  },
};

export const DIFFERENTIATORS_DATA: Record<
  MasterclassLang,
  { eyebrow: string; heading: string; items: SimpleCardData[] }
> = {
  ta: {
    eyebrow: "எங்கள் தனித்துவம்",
    heading: "தினசரி இந்திய வாழ்க்கைக்குப் பொருந்தும் நடைமுறை சர்க்கரை நோய் கல்வி.",
    items: [
      {
        title: "தமிழில் தெளிவான மருத்துவர் வழி கல்வி",
        text: "சிக்கலான மருத்துவச் சொற்களை எளிய தமிழில் புரிந்து கொள்ளலாம்.",
      },
      {
        title: "தென்னிந்திய உணவுகளுக்கேற்ற வழிகாட்டுதல்",
        text: "இட்லி, தோசை, சாதம் போன்ற அன்றாட உணவுகளை அடிப்படையாகக் கொண்ட நடைமுறை ஆலோசனைகள்.",
      },
      {
        title: "பல்துறை நிபுணர்களின் ஒருங்கிணைந்த பார்வை",
        text: "மருத்துவர், ஊட்டச்சத்து நிபுணர், மனநல மருத்துவர் மற்றும் உடற்பயிற்சிப் பயிற்சியாளரின் வழிகாட்டுதல்.",
      },
      {
        title: "மருந்துகளுடன் இணைந்த பாதுகாப்பான அணுகுமுறை",
        text: "உங்கள் மருத்துவர் பரிந்துரைத்த மருந்துகளை மாற்றாமல் ஆரோக்கியப் பழக்கங்களை மேம்படுத்துங்கள்.",
      },
      {
        title: "நேரலை கேள்வி பதில் அமர்வு",
        text: "உங்கள் சந்தேகங்களை நேரலையில் கேட்டுத் தெளிவுபடுத்திக் கொள்ளும் வாய்ப்பு.",
      },
      {
        title: "30–50+ வயதினருக்கும் குடும்பங்களுக்கும் ஏற்றது",
        text: "வேலைக்குச் செல்வோர் மற்றும் சர்க்கரை நோயாளிகளின் குடும்பத்தினருக்கு நடைமுறைப் பயன்பாடு.",
      },
    ],
  },
  en: {
    eyebrow: "What Makes HealthEazy Different?",
    heading: "Practical Diabetes Education Designed for Everyday Indian Life.",
    items: [
      {
        title: "Doctor-Led Education in Tamil",
        text: "Complex diabetes concepts explained clearly in everyday Tamil with simple medical terms.",
      },
      {
        title: "Built Around South Indian Food",
        text: "Practical strategies centered on idli, dosa, rice, sambar, and familiar home-cooked meals.",
      },
      {
        title: "Multidisciplinary Care Team",
        text: "Combined insights across diabetology, nutrition, gut health, stress, sleep, and safe exercise.",
      },
      {
        title: "Safe Alongside Your Doctor",
        text: "Education designed to support — never replace — your physician's advice or prescribed medication.",
      },
      {
        title: "Live Interactive Q&A Session",
        text: "Ask your practical everyday questions live and get structured, evidence-based clarity.",
      },
      {
        title: "Designed for Working Adults & Families",
        text: "Simple, sustainable routines tailored for busy schedules and Indian family lifestyles.",
      },
    ],
  },
};

export const SOUTH_INDIAN_FOOD_DATA: Record<
  MasterclassLang,
  { eyebrow: string; heading: string; cards: TaggedCardData[] }
> = {
  ta: {
    eyebrow: "தென்னிந்திய உணவுக் கல்வி",
    heading: "உங்களுக்குப் பிடித்த உணவுகளைச் சரியான புரிதலுடன் அனுபவியுங்கள்.",
    cards: [
      {
        tag: "காலை உணவு",
        title: "இட்லி / தோசை சேர்க்கைகள்",
        text: "காய்கறி & பருப்பு நிறைந்த சாம்பார், புரதம் (முட்டை/தயிர்/சுண்டல்) ஆகியவற்றுடன் அளவான இட்லி அல்லது தோசை சேர்த்துச் சாப்பிடும் வழிகளைக் கற்றுக்கொள்ளுங்கள்.",
      },
      {
        tag: "மதிய உணவு",
        title: "சாதத்தின் அளவு மேலாண்மை",
        text: "சாதத்தை முற்றிலுமாகத் தவிர்க்காமல், தட்டின் ஒரு பகுதியில் மட்டும் சாதத்தை வைத்து காய்கறிகளுக்கும் புரதத்திற்கும் முன்னுரிமை அளிப்பது எப்படி என்பதை அறியுங்கள்.",
      },
      {
        tag: "புரதம்",
        title: "சைவ புரத ஆதாரங்கள்",
        text: "பருப்பு வகைகள், கொண்டைக்கடலை, பாசிப்பயறு, பன்னீர், தயிர் மற்றும் சோயா போன்ற எளிதாகக் கிடைக்கும் சைவ புரதங்களை உணவில் சேர்க்கும் முறைகள்.",
      },
      {
        tag: "நார்ச்சத்து",
        title: "நார்ச்சத்து நிறைந்த உணவுகள்",
        text: "கீரை வகைகள், பொரியல், வெள்ளரிக்காய், அவரைக்காய் மற்றும் முழுத் தானியங்கள் செரிமானத்தை மெதுவாக்கி சர்க்கரை அளவைச் சமநிலைப்படுத்த உதவும்.",
      },
      {
        tag: "நேர அட்டவணை",
        title: "சரியான உணவு நேரங்கள்",
        text: "தூங்குவதற்கு 2–3 மணி நேரத்திற்கு முன் இரவு உணவை முடிப்பதும், சீரான இடைவெளியில் சாப்பிடுவதும் இரத்த சர்க்கரையைப் பராமரிக்க உதவும்.",
      },
    ],
  },
  en: {
    eyebrow: "South Indian Food Education",
    heading: "Enjoy Your Favourite Foods With Better Understanding.",
    cards: [
      {
        tag: "Breakfast",
        title: "Idli / Dosa Combinations",
        text: "Learn how pairing modest portions of idli or dosa with dal-rich sambar, vegetables, and protein helps soften post-meal glucose rises.",
      },
      {
        tag: "Portions",
        title: "Smart Rice Portions",
        text: "Understand practical plate balancing so you can enjoy familiar rice meals while prioritizing vegetables and protein first.",
      },
      {
        tag: "Protein",
        title: "Vegetarian Protein Options",
        text: "Simple everyday sources like dal, sundal, moong, chana, curd, paneer, and sprouts to keep meals more filling and balanced.",
      },
      {
        tag: "Fibre",
        title: "Fibre-Rich Local Foods",
        text: "Greens (keerai), poriyal, beans, cucumber, and whole grains help slow carbohydrate absorption and support steadier energy.",
      },
      {
        tag: "Timing",
        title: "Consistent Meal Timing",
        text: "Spacing meals thoughtfully and finishing dinner 2–3 hours before sleep supports steadier overnight and morning readings.",
      },
    ],
  },
};
