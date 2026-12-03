import { image as managedImage } from "@/lib/images";
const NAV = [
  { id: "method", n: "02", label: "Method" },
  { id: "programs", n: "03", label: "Programs" },
  { id: "results", n: "04", label: "Results" },
  { id: "week", n: "05", label: "The Week" },
  { id: "pricing", n: "06", label: "Pricing" },
  { id: "start", n: "07", label: "Starter" },
  { id: "book", n: "08", label: "Book" },
  { id: "faq", n: "09", label: "FAQ" }
];
const HERO_STATS = [
  { value: 412, suffix: "", label: "Clients coached since 2015" },
  { value: 14, suffix: "wk", label: "Median time to first PR" },
  { value: 94, suffix: "%", label: "Session adherence, last 12 months" },
  { value: 11, suffix: "yr", label: "Coaching on the floor" }
];
const TICKER = [
  "SQUAT +42KG IN 12 WEEKS",
  "DEADLIFT 180KG AT 62KG BODYWEIGHT",
  "BACK TO THE PLATFORM 9 MONTHS POSTPARTUM",
  "PAIN-FREE OVERHEAD FOR THE FIRST TIME IN 4 YEARS",
  "3 SESSIONS A WEEK \u2014 NO GYM ANXIETY",
  "12KG DOWN, 3 REPS UP ON EVERY LIFT",
  "FIRST PULL-UP AT 47"
];
const PAINS = [
  {
    n: "01",
    text: "You've started four times this year and stopped at week three, because nobody was actually waiting for you."
  },
  {
    n: "02",
    text: "You're sore all the time and still no stronger \u2014 the work is hard, but it isn't progressing."
  },
  {
    n: "03",
    text: "You've been handed a generic PDF and a heart-rate zone chart that has nothing to do with your knee."
  },
  {
    n: "04",
    text: "You walk into the free-weights area at 6pm and quietly leave again ten minutes later."
  }
];
const PHASES = [
  {
    n: "01",
    title: "Screen & Baseline",
    days: "Days 1\u20137",
    body: "Movement screen, injury history, and four reference lifts tested to honest effort. You leave week one with real numbers, not a vibe.",
    output: "Baseline sheet + photo set"
  },
  {
    n: "02",
    title: "Rebuild the Engine",
    days: "Weeks 2\u20135",
    body: "Volume, technique and tissue capacity before intensity. We fix the positions that keep breaking, then load them slowly and deliberately.",
    output: "3 sessions / week, filmed sets"
  },
  {
    n: "03",
    title: "Load It",
    days: "Weeks 6\u201310",
    body: "The first real push. Primary lifts move on a wave, accessories rotate by weak point, and every top set is reviewed within 24 hours.",
    output: "Weekly load progression"
  },
  {
    n: "04",
    title: "Peak & Test",
    days: "Weeks 11\u201312",
    body: "Deload, sharpen, then retest all four lifts against week one. We keep what worked and write the next block before you leave.",
    output: "Retest + next 12-week block"
  }
];
const PROGRAMS = [
  {
    id: "online",
    lane: "Lane 01",
    name: "1:1 Online Coaching",
    kicker: "Most chosen",
    blurb: "A programme written for your body, your schedule and the equipment you actually have. Video review on every top set, one call a week, no templates.",
    duration: "12-week blocks",
    cadence: "3 sessions / week",
    price: "\xA3180",
    includes: [
      "Individual 12-week block, rewritten every Monday",
      "Every working set reviewed inside 24 hours",
      "Weekly 20-minute call, recorded for you",
      "Deload, travel and illness contingencies built in",
      "Nutrition targets that flex with the block"
    ]
  },
  {
    id: "hybrid",
    lane: "Lane 02",
    name: "Hybrid In-Person",
    kicker: "Bermondsey, SE1",
    blurb: "Two coached sessions a week on the floor at Halftime Strength, with the third session written for you to run alone. For people who want a hand on the bar.",
    duration: "12-week blocks",
    cadence: "2 coached + 1 solo",
    price: "\xA3340",
    image: managedImage("gym_floor_jpg"),
    includes: [
      "Two 60-minute coached sessions on the platform",
      "Technique work filmed and cut into a reference reel",
      "Third session written to your week and equipment",
      "Quarterly strength retest on the calibrated plates",
      "Direct WhatsApp line, 7am\u20138pm"
    ]
  },
  {
    id: "return",
    lane: "Lane 03",
    name: "Return-to-Lift",
    kicker: "Postpartum & rehab",
    blurb: "For the comebacks: postpartum return, post-injury, or four years away from the bar. Built with your physio's restrictions in writing, at your pace.",
    duration: "16-week blocks",
    cadence: "2\u20133 sessions / week",
    price: "\xA3220",
    includes: [
      "Intake call with your physio or consultant included",
      "Breathing, pressure and load-management first",
      "Graduated return to squat, hinge, press and pull",
      "Weekly check-in with written symptom tracking",
      "Freeze any week \u2014 life happens, the block waits"
    ]
  }
];
const RESULTS = [
  {
    athlete: "Priya N.",
    block: "12-week block",
    age: 34,
    metric: "Back squat",
    before: 62.5,
    after: 104.5,
    unit: "kg",
    adherence: 96,
    note: "First 2\xD7 bodyweight attempt booked for week 14."
  },
  {
    athlete: "Marcus O.",
    block: "16-week return",
    age: 47,
    metric: "Deadlift",
    before: 90,
    after: 142,
    unit: "kg",
    adherence: 92,
    note: "Returned after 4 years off; first pull-up at 47."
  },
  {
    athlete: "Elin R.",
    block: "12-week block",
    age: 29,
    metric: "Bench press",
    before: 40,
    after: 57.5,
    unit: "kg",
    adherence: 98,
    note: "Benched pain-free for the first time since 2021."
  },
  {
    athlete: "Sam T.",
    block: "24-week hybrid",
    age: 41,
    metric: "Body weight",
    before: 96.4,
    after: 84.1,
    unit: "kg",
    adherence: 91,
    note: "Down 12.3kg with every lift going up."
  },
  {
    athlete: "Aoife M.",
    block: "16-week return",
    age: 33,
    metric: "Front squat",
    before: 35,
    after: 72.5,
    unit: "kg",
    adherence: 95,
    note: "Nine months postpartum, back on the platform."
  }
];
const QUOTES = [
  {
    quote: "I stopped guessing. Dara told me exactly what to do on Tuesday and why, and twelve weeks later the number on the bar had doubled.",
    name: "Priya N.",
    detail: "12-week online block"
  },
  {
    quote: "I hadn't been in a gym since my injury. Sixteen weeks later I'm pulling 140 and I'm not afraid of the rack anymore.",
    name: "Marcus O.",
    detail: "Return-to-lift, 16 weeks"
  },
  {
    quote: "The weekly call is the thing. Ten minutes and I know whether to push or back off \u2014 it removed every excuse I used to have.",
    name: "Elin R.",
    detail: "12-week online block"
  }
];
const WEEK = [
  { day: "Mon", session: "Lower \u2014 Squat emphasis", focus: "Back squat wave, 4\u20135 sets \xB7 Split squat \xB7 Core", mins: 75, lane: "A" },
  { day: "Tue", session: "Upper \u2014 Horizontal push/pull", focus: "Bench press \xB7 Chest-supported row \xB7 Carries", mins: 65, lane: "B" },
  { day: "Wed", session: "Recovery", focus: "30 min zone 2 walk \xB7 Hip mobility \xB7 Sleep 8hrs", mins: 30, lane: "\u2014" },
  { day: "Thu", session: "Lower \u2014 Hinge emphasis", focus: "Deadlift wave, 3\u20134 sets \xB7 RDL \xB7 Hamstring", mins: 75, lane: "C" },
  { day: "Fri", session: "Upper \u2014 Vertical push/pull", focus: "Overhead press \xB7 Pull-up \xB7 Rear delts", mins: 65, lane: "D" },
  { day: "Sat", session: "Optional conditioning", focus: "Sled, bike or hill intervals \u2014 6 rounds", mins: 25, lane: "E" },
  { day: "Sun", session: "Off", focus: "Full rest. Meal prep if it helps your week.", mins: 0, lane: "\u2014" }
];
const PRICING = [
  {
    id: "starter-block",
    name: "The Starter",
    lane: "Lane 01",
    monthly: 180,
    term: "per month",
    lead: "For the first twelve weeks",
    features: [
      "Individual 12-week programme",
      "Video review on every top set",
      "Weekly 20-minute call",
      "Written nutrition targets",
      "Email support, 24h reply"
    ],
    featured: false,
    cta: "Start with a call"
  },
  {
    id: "full-coaching",
    name: "Full Coaching",
    lane: "Lane 02",
    monthly: 340,
    term: "per month",
    lead: "The whole thing, in person and out",
    features: [
      "Everything in The Starter",
      "Two 60-minute coached sessions weekly",
      "Third session written for you",
      "Quarterly retest on calibrated plates",
      "Direct WhatsApp line, 7am\u20138pm",
      "Physio liaison and injury contingencies",
      "Freeze up to 4 weeks per block"
    ],
    featured: true,
    cta: "Book the intake call"
  },
  {
    id: "return-to-lift",
    name: "Return-to-Lift",
    lane: "Lane 03",
    monthly: 220,
    term: "per month",
    lead: "Postpartum, post-injury, post-hiatus",
    features: [
      "16-week graduated block",
      "Intake with your physio included",
      "Symptom tracking, week by week",
      "Pressure-management progressions",
      "Pause any week, no penalty"
    ],
    featured: false,
    cta: "Talk it through first"
  }
];
const FAQS = [
  {
    q: "I only have three hours a week. Is that enough?",
    a: "Yes \u2014 three well-arranged hours is the default, not the compromise. Every block is written around the number of sessions you genuinely have, and we cut accessory work before we ever cut the main lift. Most of my clients train three times a week and still progress."
  },
  {
    q: "I have a bad back / knee / shoulder. Can you still coach me?",
    a: "You'll be asked for your scan or physio report at intake, and their restrictions go into the programme in writing. I've coached through disc bulges, ACL reconstructions and shoulder impingements \u2014 the plan works around the constraint rather than pretending it isn't there. Where you need a physio rather than a coach, I'll say so."
  },
  {
    q: "I'm intimidated by the free-weights floor.",
    a: "Very common, and it's a skills problem, not a character flaw. Week one is taught at 7am or 8pm when the floor is quiet, with a written station-by-station route so you never have to work out where to stand. By week three most people stop noticing who else is in the room."
  },
  {
    q: "What happens if I travel or miss a week?",
    a: "Tell me and the block flexes. Hotel-gym and bodyweight alternates are written on demand, and any missed week can be frozen rather than skipped. Adherence is 94% across the last twelve months \u2014 not because people are perfect, but because the plan survives real life."
  },
  {
    q: "Do you do meal plans and macro coaching?",
    a: "Targets, habits and a weekly review \u2014 not a rigid meal plan. You'll get calories and protein set to the block's demands, a short list of foods that suit your week, and we adjust on the call. If you need clinical dietetics I'll refer you to a registered dietitian."
  },
  {
    q: "What if it doesn't work for me?",
    a: "Cancel any time before the second block with no penalty, and if you complete the first twelve weeks exactly as written without a single measurable improvement on your baseline lifts, the block is refunded. It has happened twice in eleven years."
  }
];
const CREDENTIALS = [
  "MSc Strength & Conditioning, Loughborough",
  "UKSCA accredited",
  "Pre/postnatal training, Level 3",
  "11 years on the floor"
];
export {
  CREDENTIALS,
  FAQS,
  HERO_STATS,
  NAV,
  PAINS,
  PHASES,
  PRICING,
  PROGRAMS,
  QUOTES,
  RESULTS,
  TICKER,
  WEEK
};
