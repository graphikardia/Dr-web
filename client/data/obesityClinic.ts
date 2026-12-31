import { SITE } from "@/data/site";

export const OBESITY_CLINIC = {
  anchor: "obesity-booking",
  title: "Obesity Clinic",
  specialist: "Dr. Darshana Reddy",
  credentials: "Harvard Certified Obesity Specialist",
  intro:
    "Book a consultation with Dr. Darshana Reddy, Harvard Certified Obesity Specialist, for evidence-based weight management, metabolic assessment and long-term obesity care.",
  days: ["Wednesday", "Saturday"],
  daysLabel: "Every Wednesday & Saturday",
  sessions: ["9:00 AM – 12:00 PM", "3:00 PM – 5:00 PM"],
  sessionsLabel: "9 AM–12 PM | 3 PM–5 PM",
  venue: "Altius Hospital, HBR Layout, Bangalore",
  frontOfficeDisplay: SITE.phoneSecondaryDisplay,
  frontOffice: SITE.phoneSecondary,
  bookPath: "/contact#obesity-booking",
} as const;

export interface InsightVideo {
  id: number;
  episode: string;
  title: string;
  description: string;
  src: string;
  poster: string;
  duration: string;
  topics: string[];
}

export const INSIGHT_VIDEOS: InsightVideo[] = [
  {
    id: 1,
    episode: "Episode 1",
    title: "Obesity Is a Disease, Not a Choice",
    description:
      "Why obesity is recognised as a chronic disease — and what that means for treatment. The AMA's landmark policy recognises obesity as a disease requiring a range of medical interventions, not a simple matter of willpower. Learn how hormonal imbalance, waist circumference and metabolic markers shape a realistic treatment plan.",
    src: "/health-videos/obesity-metabolic-health-ep1.mp4",
    poster: "/health-videos/obesity-metabolic-health-ep1.jpg",
    duration: "1:35",
    topics: ["AMA policy", "Hormonal cause", "Waist assessment"],
  },
  {
    id: 2,
    episode: "Episode 2",
    title: "Ozempic & Mounjaro: A New Era in Weight Loss?",
    description:
      "The whole internet is talking about Ozempic and Mounjaro. Dr. Darshana explains where these drugs actually came from — a venom-inspired discovery — and how they signal the pancreas to release insulin while curbing cravings. Crucially, they are not fat-burning injections or miracle drugs.",
    src: "/health-videos/obesity-metabolic-health-ep2.mp4",
    poster: "/health-videos/obesity-metabolic-health-ep2.jpg",
    duration: "1:46",
    topics: ["GLP-1 medicines", "Mechanism", "Not a miracle drug"],
  },
  {
    id: 3,
    episode: "Episode 3",
    title: "When Will I See Results? Setting Realistic Expectations",
    description:
      "\"Doctor, I've started my medication — when will I start losing weight?\" Expecting dramatic change in the first few days or weeks is one of the biggest mistakes patients make. How much you lose depends on the medicine and how you tolerate it, and you may notice changes long before the scales move.",
    src: "/health-videos/obesity-metabolic-health-ep3.mp4",
    poster: "/health-videos/obesity-metabolic-health-ep3.jpg",
    duration: "1:45",
    topics: ["Realistic expectations", "Timing", "Side effects"],
  },
  {
    id: 4,
    episode: "Episode 4",
    title: "Why Your GLP-1 Dose Is Gradually Increased",
    description:
      "GLP-1 receptor agonists such as Ozempic and Mounjaro are given as once-weekly injections, and doctors start you on the lowest dose before stepping it up. Dr. Darshana explains why the dose is increased, how the body builds tolerance, and why the medicine only works if you have not reached that plateau.",
    src: "/health-videos/obesity-metabolic-health-ep4.mp4",
    poster: "/health-videos/obesity-metabolic-health-ep4.jpg",
    duration: "0:59",
    topics: ["Dose titration", "Tolerance", "Weekly dosing"],
  },
  {
    id: 5,
    episode: "Episode 5",
    title: "3 Unexpected Symptoms on Your GLP-1 Journey",
    description:
      "Cold hands, a different shoe size, a change in breast size — none of these are in the leaflet, and all three are normal on GLP-1 treatment. Dr. Darshana explains why: losing fat too fast strips away the insulating layer before the body adapts, weight loss changes the arch and padding of the foot (one patient changed shoes twice), and breast tissue carries fat that shrinks with the rest. Expect them, don't panic, and go slow with the dosing.",
    src: "/health-videos/obesity-metabolic-health-ep5.mp4",
    poster: "/health-videos/obesity-metabolic-health-ep5.jpg",
    duration: "1:13",
    topics: ["Cold intolerance", "Shoe size", "Breast size", "Slow titration"],
  },
  {
    id: 6,
    episode: "Episode 6",
    title: "5 Mistakes People Make on GLP-1 Medication",
    description:
      "\"I have to lose weight before my brother's wedding\" — urgency is where GLP-1 treatment usually goes wrong. Dr. Darshana counts the five mistakes she sees most: losing weight too fast and paying for it in muscle, hair, skin and collagen; doubling doses before the body tolerates them; expecting body composition to change in days when the scales move over weeks; switching to fad diets and punishing exercise; and changing the dose without telling the doctor.",
    src: "/health-videos/obesity-metabolic-health-ep6.mp4",
    poster: "/health-videos/obesity-metabolic-health-ep6.jpg",
    duration: "1:01",
    topics: ["GLP-1 mistakes", "Muscle loss", "Rapid titration", "Realistic goals"],
  },
  {
    id: 7,
    episode: "Episode 7",
    title: "Obesity Is a Chronic Disease — Why Treatment Isn't Temporary",
    description:
      "Obesity is a chronic, relapsing disease, not a temporary phase — so its treatment shouldn't be treated as temporary either. Dr. Darshana explains why we live in an obesogenic environment and why obesity needs long-term management like diabetes, hypertension or dyslipidemia. For weight gain tied to certain life stages or temporary circumstances — postpartum weight retention, medication-induced gain or temporary lifestyle changes — GLP-1 therapy may sometimes be used for a limited duration. GLP-1 medicines are evidence-based treatments, not simply weight-loss injections, and for many patients they must continue for years, sometimes lifelong, to maintain benefits and prevent weight regain. Stopping treatment doesn't mean the disease has disappeared; the goal is metabolic health for life.",
    src: "/health-videos/obesity-metabolic-health-ep7.mp4",
    poster: "/health-videos/obesity-metabolic-health-ep7.jpg",
    duration: "1:01",
    topics: ["Chronic disease", "GLP-1 therapy", "Weight regain", "Lifelong care"],
  },
  {
    id: 8,
    episode: "Episode 8",
    title: "Weight Plateau on GLP-1: What It Means and What to Do",
    description:
      "Your weighing scale hasn't moved in weeks — does that mean your GLP-1 has stopped working? Weight loss is not linear, and temporary plateaus are normal. Dr. Darshana explains how your doctor assesses the cause: whether you've already reached your weight goal and can move to a maintenance phase; whether BMI is rising and diet, exercise and lifestyle need revisiting; whether hunger has increased and the intensification programme needs reassessing; whether HbA1c is high and diabetes medicines should be optimised before escalating the GLP-1 dose; and whether muscle loss means prioritising nutritional recovery and strength training. Your doctor may also change the injection site, consider split dosing or medicine stacking. A plateau is not a failure — discuss the options with your doctor.",
    src: "/health-videos/obesity-metabolic-health-ep8.mp4",
    poster: "/health-videos/obesity-metabolic-health-ep8.jpg",
    duration: "1:24",
    topics: ["Weight plateau", "Maintenance phase", "Dose escalation", "Muscle loss", "Injection site"],
  },
  {
    id: 9,
    episode: "Episode 9",
    title: "Are You Losing Fat or Muscle on GLP-1?",
    description:
      "Your weighing scale is moving fast on GLP-1 treatment — but are you losing fat, muscle or both? Some lean mass can be lost along with body fat, and the concern is greater if you're eating too little, not getting enough protein or losing weight rapidly. Dr. Darshana explains why body composition should be measured using DEXA or BIA, the importance of adequate nutrition and avoiding severe calorie restriction, resistance training that suits your fitness, and monitoring strength and physical function. Protein needs are individualised, especially with kidney issues or diet restrictions. The goal is to lose fat safely while preserving muscle and strength. If you feel unusually weak or unable to eat, speak to your doctor — treatment should support your health, not just produce a lower number on the scale.",
    src: "/health-videos/obesity-metabolic-health-ep9.mp4",
    poster: "/health-videos/obesity-metabolic-health-ep9.jpg",
    duration: "0:58",
    topics: ["Body composition", "Muscle preservation", "Protein", "Resistance training", "DEXA/BIA"],
  },
  {
    id: 10,
    episode: "Episode 10",
    title: "Managing GLP-1 Side Effects: Nausea, Constipation & Diarrhea",
    description:
      "Nausea, constipation and loose stools are the common side effects of GLP-1 medicines, especially when you start or increase the dose. Dr. Darshana shares simple tips to make the journey smoother: eat smaller portions, avoid greasy or fried foods, eat slowly and stay well hydrated. But not every symptom should be tolerated — persistent vomiting, excessive loose stools or severe abdominal pain need a doctor's attention. Your doctor may slow the dose escalation, adjust treatment or look for another cause. For a comfortable GLP-1 journey, come see us at Altius Hospital.",
    src: "/health-videos/obesity-metabolic-health-ep10.mp4",
    poster: "/health-videos/obesity-metabolic-health-ep10.jpg",
    duration: "1:02",
    topics: ["Nausea", "Constipation", "Diarrhea", "Hydration", "Red-flag symptoms"],
  },
  {
    id: 11,
    episode: "Episode 11",
    title: "Are You the Right Candidate for GLP-1 Medication?",
    description:
      "GLP-1 injections are everywhere right now — but how do you know if you're the right candidate? Dr. Darshana explains the FDA-approved indications: type 2 diabetes, obesity with a BMI over 30, and overweight with a BMI over 27 plus a comorbidity. She names two absolute contraindications: medullary thyroid carcinoma and MEN2 syndrome. Hashimoto's disease, thyroid nodules, PCOS, hormone replacement therapy, other thyroid cancers such as papillary or follicular carcinoma, gallbladder removal and raised pancreatic enzymes are not contraindications. Caution is needed in type 1 diabetes, adolescents and children. Being overweight doesn't automatically make a GLP-1 the right fit, and having another medical condition doesn't automatically rule it out — speak to your doctor about your eligibility.",
    src: "/health-videos/obesity-metabolic-health-ep11.mp4",
    poster: "/health-videos/obesity-metabolic-health-ep11.jpg",
    duration: "1:30",
    topics: ["GLP-1 eligibility", "BMI criteria", "Contraindications", "Thyroid", "PCOS"],
  },
  {
    id: 12,
    episode: "Episode 12",
    title: "Are There Age Limits for GLP-1 Drugs?",
    description:
      "Is there an age limit for GLP-1 medicines? Dr. Darshana explains that there is an approved indication for children aged 10 and above with type 2 diabetes, and for children above 12 with obesity. In adults, young or old, there is no definitive age cut-off for starting. Older adults at high risk of sarcopenia, or muscle loss, need caution: more emphasis on diet and strength training, with frequent monitoring to reassess body composition. If you're considering your GLP-1 options, talk to your doctor.",
    src: "/health-videos/obesity-metabolic-health-ep12.mp4",
    poster: "/health-videos/obesity-metabolic-health-ep12.jpg",
    duration: "0:44",
    topics: ["Age limits", "Children & teens", "Older adults", "Sarcopenia", "Strength training"],
  },
];
