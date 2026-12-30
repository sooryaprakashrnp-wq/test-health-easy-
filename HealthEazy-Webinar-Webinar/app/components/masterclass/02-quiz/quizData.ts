import type { MasterclassLang } from "../../../lib/config/masterclassContent";

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_DATA: Record<MasterclassLang, QuizQuestion[]> = {
  ta: [
    {
      question:
        "1. இரத்த சர்க்கரையைக் கண்காணிக்க 3 மாத சராசரி அளவாகக் கருதப்படும் பரிசோதனை எது?",
      options: [
        "HbA1c பரிசோதனை",
        "கொலஸ்ட்ரால் பரிசோதனை",
        "இரத்த அழுத்த அளவு",
        "வைட்டமின் D",
      ],
      correctIndex: 0,
      explanation:
        "HbA1c பரிசோதனை கடந்த 2–3 மாதங்களின் சராசரி இரத்த சர்க்கரை அளவைக் காட்டுகிறது.",
    },
    {
      question:
        "2. இட்லி அல்லது தோசை சாப்பிடும்போது சர்க்கரை ஏற்றத்தைக் குறைக்க எது உதவும்?",
      options: [
        "வெறும் சட்னியுடன் அதிக இட்லி",
        "புரதம் & நார்ச்சத்து சேர்த்து அளவான இட்லி",
        "இனிப்பு காபியுடன் சாப்பிடுவது",
        "காலை உணவைத் தவிர்ப்பது",
      ],
      correctIndex: 1,
      explanation:
        "பருப்பு சாம்பார், முட்டை, தயிர் அல்லது காய்கறிகளுடன் அளவான கார்போஹைட்ரேட் சேர்ப்பது சர்க்கரை அளவு சீராக இருக்க உதவுகிறது.",
    },
    {
      question:
        "3. உணவுக்குப் பிறகு 10–15 நிமிடங்கள் மெதுவாக நடப்பது எவ்வாறு உதவும்?",
      options: [
        "எந்தப் பலனும் இல்லை",
        "உணவுக்குப் பிந்தைய சர்க்கரை உயர்வைக் குறைக்க உதவும்",
        "சர்க்கரையை உடனே ஆபத்தாகக் குறைக்கும்",
        "செரிமானத்தை நிறுத்தும்",
      ],
      correctIndex: 1,
      explanation:
        "உணவுக்குப் பிந்தைய லேசான நடைப்பயிற்சி, தசைகள் குளுக்கோஸைப் பயன்படுத்த உதவுகிறது.",
    },
    {
      question:
        "4. தூக்கக் குறைவு மற்றும் மன அழுத்தம் இரத்த சர்க்கரையை பாதிக்குமா?",
      options: [
        "இல்லை, உணவு மட்டுமே காரணம்",
        "ஆம், ஹார்மோன்கள் மூலம் சர்க்கரையை உயர்த்தலாம்",
        "காலை நேரத்தில் மட்டுமே",
        "தூக்கம் அவசியமில்லை",
      ],
      correctIndex: 1,
      explanation:
        "மன அழுத்தம் மற்றும் தூக்கக் குறைவு கார்டிசோல் ஹார்மோனை அதிகரித்து, இரத்த சர்க்கரையை உயர்த்தக் கூடும்.",
    },
    {
      question:
        "5. ஆரோக்கியமான பழக்கங்களைத் தொடங்கும்போது மருத்துவர் பரிந்துரைத்த மருந்துகளை என்ன செய்ய வேண்டும்?",
      options: [
        "உடனே நிறுத்த வேண்டும்",
        "பாதியாகக் குறைக்க வேண்டும்",
        "மருத்துவர் ஆலோசனையின்றி மாற்றக் கூடாது",
        "வாரத்திற்கு ஒருமுறை மட்டும்",
      ],
      correctIndex: 2,
      explanation:
        "மருத்துவரின் நேரடி மதிப்பீடு மற்றும் ஆலோசனையின்றி எந்த மருந்தையும் நிறுத்தவோ மாற்றவோ கூடாது.",
    },
  ],
  en: [
    {
      question:
        "1. Which lab test reflects your average blood sugar level over the past 2–3 months?",
      options: [
        "HbA1c test",
        "Cholesterol panel",
        "Blood pressure reading",
        "Vitamin D test",
      ],
      correctIndex: 0,
      explanation:
        "The HbA1c test measures average blood glucose levels over roughly the previous 2–3 months.",
    },
    {
      question:
        "2. What helps reduce a sharp glucose spike when eating idli or dosa?",
      options: [
        "Eating more idlis with plain chutney",
        "Pairing modest portions with protein & fibre",
        "Having sweet coffee alongside",
        "Skipping breakfast entirely",
      ],
      correctIndex: 1,
      explanation:
        "Pairing moderate portions with dal-rich sambar, vegetables, eggs, or curd helps slow carbohydrate absorption.",
    },
    {
      question: "3. How can a gentle 10–15 minute walk after a meal help?",
      options: [
        "It has no effect on glucose",
        "It helps lower post-meal blood sugar rises",
        "It immediately causes dangerous lows",
        "It stops digestion completely",
      ],
      correctIndex: 1,
      explanation:
        "Light post-meal movement helps working muscles use circulating glucose more efficiently.",
    },
    {
      question:
        "4. Can poor sleep and chronic stress affect blood sugar levels?",
      options: [
        "No, only food affects glucose",
        "Yes, stress hormones can raise blood sugar",
        "Only during childhood",
        "Sleep has zero impact on metabolism",
      ],
      correctIndex: 1,
      explanation:
        "Stress hormones like cortisol and poor sleep can reduce insulin sensitivity and elevate readings.",
    },
    {
      question:
        "5. What should you do with prescribed diabetes medication when adopting healthier habits?",
      options: [
        "Stop taking it immediately",
        "Cut the dose in half on your own",
        "Never change it without your doctor's guidance",
        "Take it only once a week",
      ],
      correctIndex: 2,
      explanation:
        "Always continue prescribed medications as directed and consult your doctor before making any changes.",
    },
  ],
};
