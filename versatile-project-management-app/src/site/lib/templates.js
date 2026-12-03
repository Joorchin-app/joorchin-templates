const SAMPLE_TEAM = [
  { name: "Priya Shah", title: "Design Lead", color: "violet", email: "priya@example.com" },
  { name: "Marcus Lee", title: "Operations", color: "teal", email: "marcus@example.com" },
  { name: "Sofia Alvarez", title: "Account Manager", color: "orange", email: "sofia@example.com" }
];
const TODO = (name = "To do", color = "slate") => ({ name, color, category: "todo" });
const ACTIVE = (name, color) => ({ name, color, category: "active" });
const DONE = (name = "Done", color = "green") => ({ name, color, category: "done" });
const TEMPLATES = [
  {
    key: "blank",
    name: "Simple",
    description: "A clean to-do \u2192 doing \u2192 done flow. Works for anything.",
    icon: "\u{1F4C1}",
    color: "indigo",
    statuses: [TODO(), ACTIVE("In progress", "blue"), DONE()],
    labels: [
      { name: "Important", color: "red" },
      { name: "Quick win", color: "green" },
      { name: "Waiting", color: "amber" }
    ],
    tasks: [
      {
        title: "Define goals and success criteria",
        status: 2,
        priority: "high",
        label: 0,
        due: -3,
        subtasks: ["Write the one-line goal", "Agree on how we measure success"]
      },
      { title: "List the main steps and owners", status: 1, priority: "high", due: 1, assignee: 1 },
      { title: "Schedule a weekly check-in", status: 0, priority: "low", label: 1, due: 3 },
      { title: "Get sign-off from stakeholders", status: 0, priority: "medium", label: 2, due: 10, assignee: 2 }
    ]
  },
  {
    key: "software",
    name: "Software development",
    description: "Backlog to release with code review. Great for product & engineering teams.",
    icon: "\u{1F680}",
    color: "violet",
    statuses: [
      TODO("Backlog"),
      ACTIVE("To do", "blue"),
      ACTIVE("In progress", "amber"),
      ACTIVE("In review", "violet"),
      DONE("Shipped")
    ],
    labels: [
      { name: "Bug", color: "red" },
      { name: "Feature", color: "blue" },
      { name: "Improvement", color: "teal" },
      { name: "Tech debt", color: "orange" }
    ],
    tasks: [
      {
        title: "Set up CI pipeline",
        status: 4,
        priority: "medium",
        label: 2,
        due: -5,
        subtasks: ["Add lint step", "Add test step", "Cache dependencies"]
      },
      {
        title: "User sign-up flow",
        status: 3,
        priority: "high",
        label: 1,
        due: 1,
        assignee: 0,
        description: "Email + password sign-up with verification email and a friendly empty state.",
        subtasks: ["Design the form", "Build the API route", "Verification email"]
      },
      { title: "Fix crash on password reset", status: 2, priority: "urgent", label: 0, due: 0, assignee: 1 },
      { title: "Dark mode support", status: 1, priority: "low", label: 1, due: 12 },
      { title: "Migrate legacy endpoints", status: 0, priority: "medium", label: 3, due: 21 },
      { title: "Improve dashboard load time", status: 1, priority: "high", label: 2, due: 6, assignee: 2 }
    ]
  },
  {
    key: "marketing",
    name: "Marketing campaign",
    description: "From idea to published, with an approval step in between.",
    icon: "\u{1F4E3}",
    color: "pink",
    statuses: [
      TODO("Ideas", "slate"),
      ACTIVE("Planned", "blue"),
      ACTIVE("In production", "amber"),
      ACTIVE("Awaiting approval", "violet"),
      DONE("Published")
    ],
    labels: [
      { name: "Social", color: "pink" },
      { name: "Email", color: "blue" },
      { name: "Content", color: "teal" },
      { name: "Paid ads", color: "orange" }
    ],
    tasks: [
      { title: "Campaign brief & audience", status: 4, priority: "high", due: -6, label: 2 },
      {
        title: "Launch announcement email",
        status: 3,
        priority: "high",
        label: 1,
        due: 2,
        assignee: 2,
        subtasks: ["Write copy", "Design template", "Test on mobile"]
      },
      { title: "Instagram carousel (5 slides)", status: 2, priority: "medium", label: 0, due: 4, assignee: 0 },
      { title: "Landing page hero copy", status: 2, priority: "medium", label: 2, due: 5 },
      { title: "Paid ads budget & targeting", status: 1, priority: "medium", label: 3, due: 8, assignee: 1 },
      { title: "Behind-the-scenes video idea", status: 0, priority: "low", label: 0 }
    ]
  },
  {
    key: "client",
    name: "Client engagement",
    description: "Agencies, consultants and freelancers delivering work to clients.",
    icon: "\u{1F91D}",
    color: "teal",
    statuses: [
      TODO("Briefing"),
      ACTIVE("In progress", "blue"),
      ACTIVE("Client review", "violet"),
      ACTIVE("Revisions", "orange"),
      DONE("Delivered")
    ],
    labels: [
      { name: "Strategy", color: "indigo" },
      { name: "Design", color: "pink" },
      { name: "Copy", color: "teal" },
      { name: "Billing", color: "green" }
    ],
    tasks: [
      { title: "Kick-off call & questionnaire", status: 4, priority: "high", label: 0, due: -8, assignee: 2 },
      {
        title: "Brand moodboard",
        status: 2,
        priority: "medium",
        label: 1,
        due: 1,
        assignee: 0,
        subtasks: ["Collect references", "Draft 2 directions"]
      },
      { title: "Website copy \u2013 first draft", status: 1, priority: "medium", label: 2, due: 5 },
      { title: "Send deposit invoice", status: 3, priority: "high", label: 3, due: -1, assignee: 1 },
      { title: "Present final proposal", status: 0, priority: "high", label: 0, due: 14, assignee: 2 }
    ]
  },
  {
    key: "construction",
    name: "Construction & field work",
    description: "Jobs with permits, inspections and trades. Fits contractors and installers.",
    icon: "\u{1F3D7}\uFE0F",
    color: "orange",
    statuses: [
      TODO("Planned"),
      ACTIVE("Waiting on permit", "amber"),
      ACTIVE("On site", "blue"),
      ACTIVE("Inspection", "violet"),
      DONE("Completed")
    ],
    labels: [
      { name: "Electrical", color: "amber" },
      { name: "Plumbing", color: "blue" },
      { name: "Structural", color: "slate" },
      { name: "Materials", color: "orange" }
    ],
    tasks: [
      { title: "Site survey & measurements", status: 4, priority: "high", label: 2, due: -10, assignee: 1 },
      { title: "Submit building permit", status: 1, priority: "urgent", due: 2, assignee: 2 },
      {
        title: "Order lumber and fixtures",
        status: 0,
        priority: "medium",
        label: 3,
        due: 7,
        subtasks: ["Get 3 quotes", "Confirm delivery date"]
      },
      { title: "Rough-in electrical", status: 2, priority: "high", label: 0, due: 4, assignee: 1 },
      { title: "Plumbing pressure test", status: 3, priority: "medium", label: 1, due: 9 }
    ]
  },
  {
    key: "events",
    name: "Event planning",
    description: "Venues, vendors, speakers and run-of-show for any kind of event.",
    icon: "\u{1F389}",
    color: "pink",
    statuses: [
      TODO("To plan"),
      ACTIVE("Contacting", "blue"),
      ACTIVE("Booked", "violet"),
      ACTIVE("Confirmed", "teal"),
      DONE("Done")
    ],
    labels: [
      { name: "Venue", color: "indigo" },
      { name: "Catering", color: "orange" },
      { name: "Speakers", color: "pink" },
      { name: "Promotion", color: "green" }
    ],
    tasks: [
      { title: "Shortlist venues", status: 4, priority: "high", label: 0, due: -12 },
      { title: "Book the venue", status: 3, priority: "urgent", label: 0, due: -2, assignee: 1 },
      {
        title: "Confirm keynote speaker",
        status: 1,
        priority: "high",
        label: 2,
        due: 3,
        assignee: 2,
        subtasks: ["Send invite", "Agree on fee", "Collect bio & photo"]
      },
      { title: "Choose caterer & menu", status: 2, priority: "medium", label: 1, due: 10 },
      { title: "Open ticket sales", status: 0, priority: "medium", label: 3, due: 15, assignee: 0 }
    ]
  },
  {
    key: "sales",
    name: "Sales pipeline",
    description: "Track deals from first contact to closed-won. Each card is a deal.",
    icon: "\u{1F4C8}",
    color: "green",
    statuses: [
      TODO("Lead"),
      ACTIVE("Contacted", "blue"),
      ACTIVE("Proposal sent", "violet"),
      ACTIVE("Negotiation", "amber"),
      DONE("Won")
    ],
    labels: [
      { name: "Inbound", color: "green" },
      { name: "Outbound", color: "blue" },
      { name: "Referral", color: "pink" },
      { name: "Enterprise", color: "violet" }
    ],
    tasks: [
      { title: "Northwind Traders \u2013 renewal", status: 3, priority: "high", label: 2, due: 4, assignee: 2 },
      { title: "Contoso \u2013 pilot program", status: 2, priority: "high", label: 3, due: 7, assignee: 2 },
      { title: "Fabrikam \u2013 demo follow-up", status: 1, priority: "medium", label: 0, due: 1 },
      { title: "Litware \u2013 intro call", status: 0, priority: "low", label: 1, due: 5 },
      { title: "Adventure Works \u2013 annual plan", status: 4, priority: "medium", label: 0, due: -4, assignee: 2 }
    ]
  },
  {
    key: "hiring",
    name: "Hiring & onboarding",
    description: "Move candidates from application to their first day.",
    icon: "\u{1F465}",
    color: "blue",
    statuses: [
      TODO("Applied"),
      ACTIVE("Screening", "blue"),
      ACTIVE("Interview", "violet"),
      ACTIVE("Offer", "amber"),
      DONE("Hired")
    ],
    labels: [
      { name: "Engineering", color: "blue" },
      { name: "Design", color: "pink" },
      { name: "Sales", color: "green" },
      { name: "Priority hire", color: "red" }
    ],
    tasks: [
      { title: "Jordan K. \u2013 Senior Designer", status: 3, priority: "high", label: 1, due: 2, assignee: 0 },
      { title: "Taylor R. \u2013 Account Executive", status: 2, priority: "medium", label: 2, due: 3, assignee: 2 },
      { title: "Sam W. \u2013 Frontend Engineer", status: 1, priority: "medium", label: 0, due: 1 },
      { title: "Casey L. \u2013 Operations Lead", status: 0, priority: "low", due: 6 },
      { title: "Morgan D. \u2013 Support Specialist", status: 4, priority: "medium", due: -7 }
    ]
  }
];
function getTemplate(key) {
  return TEMPLATES.find((t) => t.key === key) ?? TEMPLATES[0];
}
const INDUSTRIES = [
  {
    key: "general",
    name: "General / Small business",
    emoji: "\u{1F9ED}",
    blurb: "Plain language for any team.",
    terms: { project: "Project", projects: "Projects", task: "Task", tasks: "Tasks" },
    template: "blank",
    sampleProjectName: "Getting started"
  },
  {
    key: "software",
    name: "Software & product",
    emoji: "\u{1F4BB}",
    blurb: "Sprints, issues and releases.",
    terms: { project: "Project", projects: "Projects", task: "Issue", tasks: "Issues" },
    template: "software",
    sampleProjectName: "Website relaunch"
  },
  {
    key: "marketing",
    name: "Marketing & content",
    emoji: "\u{1F4E3}",
    blurb: "Campaigns and deliverables.",
    terms: { project: "Campaign", projects: "Campaigns", task: "Deliverable", tasks: "Deliverables" },
    template: "marketing",
    sampleProjectName: "Spring product launch"
  },
  {
    key: "agency",
    name: "Agency & consulting",
    emoji: "\u{1F91D}",
    blurb: "Clients and engagements.",
    terms: { project: "Engagement", projects: "Engagements", task: "Deliverable", tasks: "Deliverables" },
    template: "client",
    sampleProjectName: "Acme rebrand"
  },
  {
    key: "construction",
    name: "Construction & trades",
    emoji: "\u{1F3D7}\uFE0F",
    blurb: "Jobs, sites and inspections.",
    terms: { project: "Job", projects: "Jobs", task: "Task", tasks: "Tasks" },
    template: "construction",
    sampleProjectName: "Maple Street renovation"
  },
  {
    key: "events",
    name: "Events & hospitality",
    emoji: "\u{1F389}",
    blurb: "Events, vendors and run-of-show.",
    terms: { project: "Event", projects: "Events", task: "Task", tasks: "Tasks" },
    template: "events",
    sampleProjectName: "Annual customer summit"
  },
  {
    key: "sales",
    name: "Sales & recruiting",
    emoji: "\u{1F4C8}",
    blurb: "Pipelines of deals or candidates.",
    terms: { project: "Pipeline", projects: "Pipelines", task: "Deal", tasks: "Deals" },
    template: "sales",
    sampleProjectName: "Q3 sales pipeline"
  }
];
function getIndustry(key) {
  return INDUSTRIES.find((i) => i.key === key) ?? INDUSTRIES[0];
}
export {
  INDUSTRIES,
  SAMPLE_TEAM,
  TEMPLATES,
  getIndustry,
  getTemplate
};
