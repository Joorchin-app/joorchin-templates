import { image as managedImage } from "@/lib/images";
const SECTIONS = [
  { id: "top", index: "01", label: "The Hall" },
  { id: "method", index: "02", label: "The Method" },
  { id: "programs", index: "03", label: "Programs" },
  { id: "timetable", index: "04", label: "Timetable" },
  { id: "coaches", index: "05", label: "Coaches" },
  { id: "membership", index: "06", label: "Membership" },
  { id: "proof", index: "07", label: "Results" },
  { id: "floor", index: "08", label: "The Floor" },
  { id: "join", index: "09", label: "Free Week" }
];
const STATS = [
  { value: 1840, suffix: "", label: "Members training here" },
  { value: 21e3, suffix: " sq ft", label: "Under one foundry roof" },
  { value: 62, suffix: "", label: "Coached classes weekly" },
  { value: 14, suffix: "", label: "Coaches on the floor" }
];
const PRINCIPLES = [
  {
    index: "01",
    title: "Load it, log it, progress it",
    body: "Every session is written down and every number has a next target. You leave the hall knowing exactly what you lifted, what it was for, and what Tuesday asks of you.",
    tags: ["Linear progression", "Logged sessions", "Reviewed every 6 weeks"]
  },
  {
    index: "02",
    title: "Coached in small groups",
    body: "Never more than twelve to a coach. Cues are given to you by name, technique is corrected on the platform rather than from across the room, and nobody is left guessing at a barbell.",
    tags: ["12 max per class", "Named coaching", "Technique first"]
  },
  {
    index: "03",
    title: "Recovery is part of the programme",
    body: "Mobility work, physio screening and a Finnish sauna sit inside your membership, not upsold to you in month three. Training hard only works if the next session is possible.",
    tags: ["Physio screening", "Sauna & mobility", "Deload weeks built in"]
  }
];
const PROGRAMS = [
  {
    index: "01",
    name: "Strength Foundation",
    meta: "3 sessions / wk \xB7 Beginner",
    detail: "Squat, press, hinge and pull. Twelve weeks of linear progression with a coach on every rack, built for people who have never touched a barbell.",
    image: managedImage("prog_strength_jpg")
  },
  {
    index: "02",
    name: "Olympic Weightlifting",
    meta: "4 sessions / wk \xB7 All levels",
    detail: "Snatch and clean & jerk taught block by block on competition platforms, with video review every Friday and optional entry into British Weightlifting meets.",
    image: managedImage("prog_olympic_jpg")
  },
  {
    index: "03",
    name: "Conditioning Engine",
    meta: "4 sessions / wk \xB7 Intermediate",
    detail: "SkiErg intervals, sled work and a 40-metre turf lane. Engine building for field, court and combat sport \u2014 measured on the clock, not on how wrecked you feel.",
    image: managedImage("prog_conditioning_jpg")
  },
  {
    index: "04",
    name: "Hypertrophy Club",
    meta: "5 sessions / wk \xB7 All levels",
    detail: "Upper/lower splits across dumbbells, cables and machines, tracked with RPE and weekly volume targets for people who want the tissue as well as the numbers.",
    image: managedImage("prog_hypertrophy_jpg")
  },
  {
    index: "05",
    name: "Mobility & Recovery",
    meta: "Daily \xB7 Open level",
    detail: "Forty-five minutes of loaded stretching, joint prep and breathwork, finished in the sauna. Free to every member, every day of the week.",
    image: managedImage("prog_recovery_jpg")
  },
  {
    index: "06",
    name: "Personal Programming",
    meta: "1-to-1 \xB7 By assessment",
    detail: "A full movement and lifestyle screen, then a block written for your week, your history and your competition date. Four sessions a month with your own coach.",
    image: managedImage("prog_strength_jpg")
  }
];
const CLASS_NAMES = {
  SF: "Strength Foundation",
  CE: "Conditioning Engine",
  OF: "Open Floor",
  OW: "Olympic Weightlifting",
  HC: "Hypertrophy Club",
  MR: "Mobility & Recovery",
  BC: "Barbell Club"
};
const CLASS_META = {
  SF: "60 min \xB7 12 places",
  CE: "45 min \xB7 16 places",
  OF: "Uncoached \xB7 drop in",
  OW: "75 min \xB7 8 places",
  HC: "60 min \xB7 14 places",
  MR: "45 min \xB7 20 places",
  BC: "45 min \xB7 10 places"
};
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const TIMETABLE = [
  { time: "06:00", slots: ["SF", "CE", "SF", "CE", "SF", "OW", ""] },
  { time: "07:15", slots: ["CE", "SF", "CE", "SF", "CE", "OF", "MR"] },
  { time: "09:30", slots: ["OF", "MR", "OF", "MR", "OF", "SF", "CE"] },
  { time: "12:00", slots: ["HC", "OF", "HC", "OF", "HC", "", ""] },
  { time: "17:30", slots: ["OW", "HC", "OW", "HC", "OW", "", ""] },
  { time: "18:45", slots: ["SF", "OW", "SF", "OW", "SF", "BC", "OF"] },
  { time: "20:00", slots: ["MR", "SF", "MR", "SF", "MR", "", ""] }
];
const COACHES = [
  {
    name: "Dawn Okereke",
    role: "Head of Strength",
    credentials: "BWF Level 2 \xB7 12 years on the platform",
    bio: "Built the Foundation programme from scratch and has taken forty members through their first competition.",
    lifts: { squat: "165 kg", snatch: "82 kg", cj: "105 kg" }
  },
  {
    name: "Tom\xE1s Reyes",
    role: "Olympic Weightlifting",
    credentials: "IWF Level 1 \xB7 Former GB junior squad",
    bio: "Runs the snatch clinics on competition platforms. Believes most people's problem is the second pull, not the first.",
    lifts: { squat: "180 kg", snatch: "95 kg", cj: "118 kg" }
  },
  {
    name: "Priya Nanda",
    role: "Conditioning & Engine",
    credentials: "UKSCA accredited \xB7 MSc Sport Science",
    bio: "Writes the intervals for the turf lane and tests them on herself first. Ex-county 800m runner.",
    lifts: { squat: "130 kg", snatch: "65 kg", cj: "85 kg" }
  },
  {
    name: "Callum Fraser",
    role: "Rehab & Mobility",
    credentials: "MSc Sports Physio \xB7 HCPC registered",
    bio: "Screens every new member in week one and gets people back under a bar after injury without the guesswork.",
    lifts: { squat: "150 kg", snatch: "70 kg", cj: "90 kg" }
  }
];
const PLANS = [
  {
    id: "offpeak",
    name: "Off-Peak",
    price: 39,
    blurb: "The hall between 10:00 and 16:00 on weekdays.",
    features: [
      "Open floor 10:00\u201316:00, Mon\u2013Fri",
      "One coached session per week",
      "Full equipment & turf lane",
      "Sauna and mobility room",
      "Rolling monthly, 30 days' notice"
    ]
  },
  {
    id: "fullfloor",
    name: "Full Floor",
    price: 59,
    featured: true,
    blurb: "Everything, all hours, every class on the board.",
    features: [
      "Open floor 05:00\u201323:00, seven days",
      "Unlimited coached classes",
      "Six-weekly programme review",
      "Guest pass every month",
      "Free physio screening in week one",
      "Rolling monthly, 30 days' notice"
    ]
  },
  {
    id: "foundry",
    name: "Foundry",
    price: 99,
    blurb: "For competitors and people who want a coach in their corner.",
    features: [
      "Everything in Full Floor",
      "Four 1-to-1 sessions monthly",
      "Individual programming block",
      "Competition entry support",
      "Priority platform booking",
      "Video review of every lift"
    ]
  }
];
const QUOTES = [
  {
    quote: "I came in able to squat an empty bar and terrified of the rack. Fourteen months later I pulled 140 kilos at a British Weightlifting meet in front of my daughter.",
    name: "Marta Kowalczyk",
    meta: "Member since 2023 \xB7 +82 kg deadlift"
  },
  {
    quote: "The coaching is the whole thing. Someone knows my name, my numbers and when I've skipped a week.",
    name: "Devon Ashby",
    meta: "Member since 2021 \xB7 Conditioning Engine"
  },
  {
    quote: "Two herniated discs and I assumed lifting was over. Callum rebuilt my squat from a box. I'm 54 and stronger than at 30.",
    name: "Ian Prescott",
    meta: "Member since 2022 \xB7 Rehab & Mobility"
  }
];
const EQUIPMENT = [
  ["Bars", "14 \xD7 Eleiko IWF competition bars"],
  ["Racks", "8 \xD7 Rogue Monster RM-43 half racks"],
  ["Platforms", "2 \xD7 competition lifting platforms"],
  ["Ergs", "6 \xD7 Concept2 RowErg \xB7 4 \xD7 SkiErg"],
  ["Turf", "40 m indoor sled lane"],
  ["Plates", "420 \xD7 calibrated plates, 1,200 kg total"],
  ["Tread", "3 \xD7 AssaultRunner curved treadmills"],
  ["Recovery", "12-person Finnish sauna \xB7 6 showers"]
];
const FAQS = [
  {
    q: "Am I tied into a contract?",
    a: "No. Every membership rolls monthly with 30 days' notice, in writing, no phone call required. Paying for twelve months up front saves you two months."
  },
  {
    q: "I've never lifted before. Is this for me?",
    a: "Roughly a third of our members started that way. Every new member gets a free induction and a movement screen in week one, then goes into Strength Foundation with a coach at their rack for the first twelve weeks."
  },
  {
    q: "Is there parking?",
    a: "Twelve spaces behind the loading door, free after 18:00 and at weekends. Shalesmoor tram stop is a three-minute walk and we have covered racks for eight bikes."
  },
  {
    q: "Do you have showers and towels?",
    a: "Six showers, free lockers with a day code, and towels can be hired for \xA32. Chalk, belts, sleeves and straps are all provided and included."
  },
  {
    q: "What are the age limits?",
    a: "16 and over to train unsupervised. Under-18s are welcome with a signed guardian consent and a coach-led induction; we run a Sunday teen session at 11:00."
  },
  {
    q: "What should I bring to the free week?",
    a: "Trainers with a flat sole, water, and anything you'd normally train in. We supply the chalk, the belt, the programme and the coach."
  }
];
const HOURS = [
  ["Monday \u2013 Thursday", "05:00 \u2013 23:00"],
  ["Friday", "05:00 \u2013 22:00"],
  ["Saturday", "07:00 \u2013 20:00"],
  ["Sunday", "08:00 \u2013 18:00"]
];
export {
  CLASS_META,
  CLASS_NAMES,
  COACHES,
  DAYS,
  EQUIPMENT,
  FAQS,
  HOURS,
  PLANS,
  PRINCIPLES,
  PROGRAMS,
  QUOTES,
  SECTIONS,
  STATS,
  TIMETABLE
};
