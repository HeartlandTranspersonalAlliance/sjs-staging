export const site = {
  name: "Safe Journey Sanctum",
  shortName: "SJS",
  domain: "safejourneysanctum.org",
  url: "https://safejourneysanctum.org/",
  email: "info@safejourneysanctum.org",
  description:
    "Peer support and harm reduction for nonordinary states at Midwest events.",
  nonprofit:
    "Safe Journey Sanctum is a DBA of the Heartland Transpersonal Alliance, Inc., a registered 501(c)(3) nonprofit in the state of Missouri.",
  parentOrg: {
    name: "Heartland Transpersonal Alliance, Inc.",
    url: "https://heartlandta.org"
  },
  forms: {
    volunteer: "https://forms.gle/iZt6DJF9YRQfXHHx5",
    contact: "mailto:info@safejourneysanctum.org?subject=SJS%20general%20inquiry",
    partnership: "mailto:info@safejourneysanctum.org?subject=SJS%20event%20partnership%20inquiry",
    donation: "https://heartlandta.org",
    wishlist: "mailto:info@safejourneysanctum.org?subject=SJS%20in-kind%20support"
  },
  social: [
    {
      label: "GitHub",
      url: "https://github.com/psychedelicsocietyofkansascity"
    }
  ]
};

export const navItems = [
  { label: "About", href: "/about/" },
  { label: "For organizers", href: "/organizers/" },
  { label: "Resources", href: "/resources/" },
  { label: "News", href: "/news/" },
  { label: "Contact", href: "/contact/" }
];

export const commitmentPath = "/our-commitment-to-you/";

export const secondaryNavItems = [
  { label: "Our commitment to you", href: commitmentPath },
  { label: "Why SJS", href: "/why-sjs/" },
  { label: "Our Model", href: "/model/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Training", href: "/training/" },
  { label: "Events", href: "/events/" },
  { label: "Impact", href: "/impact/" },
  { label: "Donate", href: "/donate/" }
];

export const primaryCtas = [
  { label: "Volunteer with SJS", href: "/volunteer/" },
  { label: "For organizers", href: "/organizers/" }
];

export const volunteerTraining = "You’ll complete a two-hour training course developed by Dr. Christine Ziemer.";
export const volunteerBackgroundCheck = "Starting in 2027, everyone joining the SJS volunteer team needs a background check. We pay for the check. If you work in social work and have recently passed a background check, you can use that check to meet the requirement.";
export const noTouchPolicy = "We prioritize no touch whenever possible.";
export const sjsInsurance = "SJS is insured.";

export const carePrinciples = [
  {
    icon: "heart",
    title: "Trauma-informed",
    text: "We explain what to expect and give guests choices about the support they receive."
  },
  {
    icon: "message",
    title: "Consent-first",
    text: "We ask before offering support, moving your belongings or changing things around you. You can tell us to stop."
  },
  {
    icon: "ear",
    title: "Listen without directing",
    text: "We listen without judgment and let you make sense of your experience in your own way."
  },
  {
    icon: "shield",
    title: "Know when to get help",
    text: "Training includes de-escalation, overdose awareness, Narcan response basics, and clear escalation to medical or security teams."
  }
];

export const supportOptions = [
  {
    icon: "gift",
    title: "One-time gifts",
    text: "Help buy blankets, print harm reduction cards, or feed volunteers during a shift.",
    href: site.forms.donation,
    label: "Visit the HTA website"
  },
  {
    icon: "heart",
    title: "Monthly support",
    text: "Help us store equipment, replace supplies and train volunteers between festivals.",
    href: site.forms.donation,
    label: "Visit the HTA website"
  },
  {
    icon: "package",
    title: "In-kind supplies",
    text: "Blankets, cushions, water, art materials, lighting, signage, and operations gear keep the space practical and welcoming.",
    href: site.forms.wishlist,
    label: "Ask about the wishlist"
  },
  {
    icon: "map",
    title: "Sponsor or host",
    text: "Email us if you’d like to sponsor supplies or host a sanctuary at your event.",
    href: site.forms.partnership,
    label: "Email event details"
  }
];

export const eventServices = [
  "Calm sanctuary space for nonordinary or overwhelming states",
  "Trained volunteers to staff the sanctuary and offer peer support",
  "Harm-reduction education and practical supplies when stocked",
  "Fentanyl reagent testing as an additional service, coordinated with event approval and local requirements",
  "Grounding materials, hydration reminders, and overdose awareness",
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
  "Medical red flags and warm handoffs",
  "Overdose awareness and event protocol",
  "Volunteer boundaries, privacy, and documentation"
];

export const resources = [
  {
    icon: "clipboard",
    title: "Before the event",
    text: "Plan transport, hydration, food, buddy check-ins, rest, and where to find first aid or harm-reduction services before the event begins.",
    href: "/resources/#preparation-details"
  },
  {
    icon: "heart",
    title: "During a difficult experience",
    text: "Reduce stimulation, speak calmly, ask permission, stay present, and involve medical support when symptoms suggest physical danger.",
    href: "/resources/#difficult-experiences"
  },
  {
    icon: "shield",
    title: "Consent and privacy",
    text: "Ask before offering support, moving belongings, changing the environment, inviting others in, or sharing details after support.",
    href: "/resources/#consent"
  },
  {
    icon: "cross",
    title: "Crisis and overdose support",
    text: "Know when to call emergency services. Carry Narcan when possible and learn the signs of opioid overdose.",
    href: "/resources/#support-lines"
  },
  {
    icon: "book",
    title: "Integration afterward",
    text: "Sleep, food, journaling, trusted conversation, and professional support can help people make sense of intense experiences over time.",
    href: "/resources/#integration"
  }
];
