export const site = {
  name: "Safe Journey Sanctum",
  shortName: "SJS",
  domain: "safejourneysanctum.org",
  url: "https://safejourneysanctum.org/",
  email: "info@safejourneysanctum.org",
  description:
    "Peer support and harm reduction for nonordinary states at Midwest events.",
  nonprofit:
    "Safe Journey Sanctum is a name used by Heartland Transpersonal Alliance, Inc., a Missouri nonprofit with federal 501(c)(3) status.",
  parentOrg: {
    name: "Heartland Transpersonal Alliance, Inc.",
    url: "https://heartlandta.org"
  },
  forms: {
    volunteer: "https://forms.gle/iZt6DJF9YRQfXHHx5",
    contact: "mailto:info@safejourneysanctum.org?subject=SJS%20general%20inquiry",
    partnership: "mailto:info@safejourneysanctum.org?subject=SJS%20event%20partnership%20inquiry",
    donationInquiry: "mailto:info@safejourneysanctum.org?subject=SJS%20donation%20inquiry",
    sponsorship: "mailto:info@safejourneysanctum.org?subject=SJS%20sponsorship%20inquiry",
    wishlist: "mailto:info@safejourneysanctum.org?subject=SJS%20in-kind%20support"
  },
  social: [
    {
      label: "HTA on GitHub",
      url: "https://github.com/HeartlandTranspersonalAlliance"
    }
  ]
};

export const commitmentPath = "/our-commitment-to-you/";

const support = { label: "Get support", href: "/faq/#getting-support" };
const resources = { label: "Resources", href: "/resources/" };
const organizers = { label: "For organizers", href: "/organizers/" };
export const volunteerNavItem = { label: "Volunteer", href: "/volunteer/" };

export const primaryNavItems = [support, resources, organizers];
export const navigationGroups = [
  {
    title: "At an event",
    links: [
      support,
      resources,
      { label: "What to expect", href: "/model/" },
      { label: "FAQ", href: "/faq/" },
      { label: "Events", href: "/events/" }
    ]
  },
  {
    title: "About SJS",
    links: [
      { label: "Who we are", href: "/about/" },
      { label: "Our commitment to you", href: commitmentPath },
      { label: "News and recaps", href: "/news/" },
      { label: "Contact", href: "/contact/" }
    ]
  },
  {
    title: "Get involved",
    links: [
      volunteerNavItem,
      organizers,
      { label: "Group training", href: "/training/" },
      { label: "Donate", href: "/donate/" }
    ]
  }
];

export const volunteerTraining = "You’ll complete a two-hour training course developed by Dr. Christine Ziemer.";
export const volunteerBackgroundCheck = "Starting in 2027, everyone joining the SJS volunteer team needs a background check. We pay for the check. If you work in social work and have recently passed a background check, ask us how to use it to meet the requirement.";
export const noTouchPolicy = "We prioritize no touch whenever possible.";
export const sjsInsurance = "SJS is insured.";
export const emergencyGuidance = "In a medical emergency, call 911 or get help from on-site medical staff immediately. For an immediate safety threat, call 911 or alert on-site security.";

export const carePrinciples = [
  {
    icon: "heart",
    title: "We offer choices",
    text: "Our approach is trauma-informed. We explain what to expect and let you choose what feels helpful."
  },
  {
    icon: "message",
    title: "We ask for consent",
    text: "We ask before offering support, moving your belongings or changing things around you. You can tell us to stop."
  },
  {
    icon: "ear",
    title: "We listen without directing",
    text: "You can talk without being judged. You decide what your experience means."
  },
  {
    icon: "shield",
    title: "We know when to get help",
    text: "Volunteers learn how to ease tense situations and when to call medical or security staff. Training covers overdose awareness and the basics of responding with naloxone (Narcan)."
  }
];

export const eventServices = [
  "A quieter sanctuary with trained volunteers who listen and offer peer support",
  "Harm-reduction education and free supplies when available",
  "Fentanyl reagent testing when event approval, local requirements, staffing, and supplies allow",
  "A plan for reaching medical, security, and production teams",
  "A debrief after the event to talk through what worked and what needs to change"
];

export const featuredEvent = {
  title: "Cosmic Kinection 2026",
  dateLabel: "June 4–7, 2026",
  location: "Astral Valley",
  summary:
    "We staffed the sanctuary around the clock, offered peer support and harm reduction education, and worked with event staff from Thursday, June 4 through the morning of Sunday, June 7.",
  href: "/news/cosmic-kinection-2026/"
};

export const trainingTopics = [
  "Role, scope, and when to call for help",
  "Trauma-informed peer support",
  "Consent-first communication",
  "Grounding and de-escalation skills",
  "Signs that a guest may need medical care and how to connect them with responders",
  "Overdose awareness and event protocol",
  "Volunteer boundaries, privacy, and documentation"
];
