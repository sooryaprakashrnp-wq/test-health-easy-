export interface ExpertInfo {
  id: string;
  name: string;
  specialization?: string;
  role?: string;
  phone: string;
}

export const EXPERTS_DIRECTORY: Record<string, ExpertInfo> = {

  "EXP-01": {
    id: "EXP-01",
    name: "Dr. Praveenraj",
    specialization: "Clinical Diabetes Remission & Metabolism",
    role: "Diabetologist & Founder",
    phone: "919655543399", // 👈 Enter actual 10-digit WhatsApp number
  },

  "EXP-02": {
    id: "EXP-02",
    name: "Dr. Karthikeyan",
    specialization: "Behavioral Psychology & Habit Architecture",
    role: "Co-Founder & Care Director",
    phone: "918883662221", // 👈 Enter actual 10-digit WhatsApp number
  },

  "EXP-03": {
    id: "EXP-03",
    name: "Mrs. Ramya",
    specialization: "Daily Glucose Monitoring & Lifestyle Guidance",
    role: "Health Coach & Nutritionist",
    phone: "919789766880", // 👈 Enter actual 10-digit WhatsApp number
  },

  "EXP-04": {
    id: "EXP-04",
    name: "Ms. Muthulakshmi",
    specialization: "Traditional Nutrition & Medical Yoga",
    role: "Health Coach & Nutritionist",
    phone: "919566530491", // 👈 Enter actual 10-digit WhatsApp number
  },

  "EXP-05": {
    id: "EXP-05",
    name: "Mrs. Sivapakkiyam",
    specialization: "Traditional South Indian Diet & Glucose Balance",
    role: "Head Nutritionist",
    phone: "919677481645", // 👈 Enter actual 10-digit WhatsApp number
  },

  "EXP-06": {
    id: "EXP-06",
    name: "Dr. Perarasu",
    specialization: "Gastroenterology & Gut-Metabolic Health",
    role: "Gastroenterologist",
    phone: "919965009077", // 👈 Enter actual 10-digit WhatsApp number
  },

  "EXP-07": {
    id: "EXP-07",
    name: "Dr. Sudharshan",
    specialization: "Neuropsychiatry & Stress Hormone Regulation",
    role: "Consultant Psychiatrist",
    phone: "919629529916", // 👈 Enter actual 10-digit WhatsApp number
  },

  "EXP-08": {
    id: "EXP-08",
    name: "Dr. Sarvajith",
    specialization: "Insulin Resistance Skin Markers & Dermatology",
    role: "Consultant Dermatologist",
    phone: "916382258696", // 👈 Enter actual 10-digit WhatsApp number
  },

  "EXP-09": {
    id: "EXP-09",
    name: "Mr. Rajkiran S",
    specialization: "Muscle Glucose Utilization & Targeted Fitness",
    role: "Head Fitness Coach",
    phone: "919629529916", // 👈 Enter actual 10-digit WhatsApp number
  },

  "EXP-10": {
    id: "EXP-10",
    name: "Ms. Sneha",
    specialization: "Circadian Sleep Cycle & Psychological Support",
    role: "Psychiatric Social Worker & Counselor",
    phone: "917550279944", // 👈 Enter actual 10-digit WhatsApp number
  },

  "EXP-11": {
    id: "EXP-11",
    name: "Niraimadhi",
    specialization: "Yoga & Mind-Body Alignment",
    role: "Yoga Expert",
    phone: "917092085014", // 👈 Enter actual 10-digit WhatsApp number
  },

  "EXP-12": {
    id: "EXP-12",
    name: "Hariharan",
    specialization: "Physical Fitness & Metabolic Conditioning",
    role: "Fitness Trainer",
    phone: "916383769044", // 👈 Enter actual 10-digit WhatsApp number
  },
};

const EXPERT_ALIASES: Record<string, string> = {

  "exp01": "EXP-01",
  "1": "EXP-01",
  "praveen": "EXP-01",
  "praveenraj": "EXP-01",
  "drpraveenraj": "EXP-01",

  "exp02": "EXP-02",
  "2": "EXP-02",
  "karthikeyan": "EXP-02",
  "karthi": "EXP-02",
  "drkarthikeyan": "EXP-02",

  "exp03": "EXP-03",
  "3": "EXP-03",
  "ramya": "EXP-03",
  "ramyag": "EXP-03",
  "mrsramya": "EXP-03",

  "exp04": "EXP-04",
  "4": "EXP-04",
  "muthulakshmi": "EXP-04",
  "muthu": "EXP-04",
  "msmuthulakshmi": "EXP-04",

  "exp05": "EXP-05",
  "5": "EXP-05",
  "sivapakkiyam": "EXP-05",
  "mrssivapakkiyam": "EXP-05",

  "exp06": "EXP-06",
  "6": "EXP-06",
  "perarasu": "EXP-06",
  "drperarasu": "EXP-06",

  "exp07": "EXP-07",
  "7": "EXP-07",
  "sudharshan": "EXP-07",
  "drsudharshan": "EXP-07",

  "exp08": "EXP-08",
  "8": "EXP-08",
  "sarvajith": "EXP-08",
  "drsarvajith": "EXP-08",

  "exp09": "EXP-09",
  "9": "EXP-09",
  "rajkiran": "EXP-09",
  "rajkirans": "EXP-09",
  "mrrajkiran": "EXP-09",

  "exp10": "EXP-10",
  "10": "EXP-10",
  "sneha": "EXP-10",
  "mssneha": "EXP-10",

  "exp11": "EXP-11",
  "11": "EXP-11",
  "niraimadhi": "EXP-11",
  "msniraimadhi": "EXP-11",
  "mrsniraimadhi": "EXP-11",

  "exp12": "EXP-12",
  "12": "EXP-12",
  "hariharan": "EXP-12",
  "hari": "EXP-12",
  "mrhariharan": "EXP-12",
};

export function getExpertById(expertId: string): ExpertInfo | undefined {
  if (!expertId) return undefined;
  const cleanId = expertId.trim();

  if (EXPERTS_DIRECTORY[cleanId]) {
    return EXPERTS_DIRECTORY[cleanId];
  }

  const lowerId = cleanId.toLowerCase();
  if (EXPERT_ALIASES[lowerId]) {
    const targetKey = EXPERT_ALIASES[lowerId];
    return EXPERTS_DIRECTORY[targetKey];
  }

  const normSearch = cleanId.toLowerCase().replace(/[\s\-_]/g, "");

  if (EXPERT_ALIASES[normSearch]) {
    return EXPERTS_DIRECTORY[EXPERT_ALIASES[normSearch]];
  }

  for (const [key, expert] of Object.entries(EXPERTS_DIRECTORY)) {
    const normKey = key.toLowerCase().replace(/[\s\-_]/g, "");
    const normId = expert.id.toLowerCase().replace(/[\s\-_]/g, "");
    const normName = expert.name.toLowerCase().replace(/[\s\-_]/g, "");

    if (
      normKey === normSearch ||
      normId === normSearch ||
      normName.includes(normSearch) ||
      normSearch.includes(normName)
    ) {
      return expert;
    }
  }

  return undefined;
}

export function resolveExpertsFromSheet(expertIdColumnValue: string): ExpertInfo[] {
  if (!expertIdColumnValue) return [];

  const rawIds = expertIdColumnValue
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const matchedExperts: ExpertInfo[] = [];
  const seenPhones = new Set<string>();

  for (const rawId of rawIds) {
    const expert = getExpertById(rawId);
    if (expert && expert.phone) {
      const cleanPhone = expert.phone.replace(/\D/g, "").slice(-10);
      if (cleanPhone && cleanPhone.length === 10 && !seenPhones.has(cleanPhone)) {
        seenPhones.add(cleanPhone);
        matchedExperts.push({
          ...expert,
          phone: cleanPhone,
        });
      }
    }
  }

  return matchedExperts;
}
