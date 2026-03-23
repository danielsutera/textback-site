export type Niche = {
  slug: string;
  name: string;
  emoji: string;
  headline: string;
  subheadline: string;
  painPoint: string;
  missRate: string;
  avgJobValue: string;
  lostPerYear: string;
  exampleText: string;
  exampleBusiness: string;
  testimonialQuote: string;
  testimonialName: string;
  testimonialTitle: string;
};

export const niches: Record<string, Niche> = {
  default: {
    slug: "default",
    name: "Service Business",
    emoji: "📱",
    headline: "Never lose a customer to voicemail again.",
    subheadline: "When you're busy and can't answer the phone, TextBack instantly texts your caller — so they don't call your competitor.",
    painPoint: "62% of calls to small businesses go unanswered. 85% of those callers never call back.",
    missRate: "62%",
    avgJobValue: "$350",
    lostPerYear: "$126,000",
    exampleText: "Thanks for calling! We're with another customer right now but we saw your call. How can we help? Reply here or we'll call you back within 30 minutes.",
    exampleBusiness: "Mike's Services",
    testimonialQuote: "I was losing 3-4 calls a day. Now every missed call gets a text back in seconds. Paid for itself the first week.",
    testimonialName: "Mike R.",
    testimonialTitle: "Small Business Owner",
  },
  plumbing: {
    slug: "plumbing",
    name: "Plumber",
    emoji: "🔧",
    headline: "Stop losing plumbing jobs to missed calls.",
    subheadline: "You're under a sink. The phone rings. By the time you wash your hands, they've already called another plumber. TextBack fixes that.",
    painPoint: "Plumbing businesses miss 27-62% of incoming calls. Each missed call is a $200-2,000 job walking out the door.",
    missRate: "40%",
    avgJobValue: "$500",
    lostPerYear: "$180,000",
    exampleText: "Thanks for calling Mike's Plumbing! We're on a job right now but saw your call. What's the issue? Reply here and we'll get back to you ASAP.",
    exampleBusiness: "Mike's Plumbing",
    testimonialQuote: "I used to lose 3-4 calls a day while I was on jobs. Last month TextBack saved me at least $4,000 in work I would've missed.",
    testimonialName: "Mike R.",
    testimonialTitle: "Owner, Mike's Plumbing",
  },
  locksmith: {
    slug: "locksmith",
    name: "Locksmith",
    emoji: "🔑",
    headline: "Every missed call is a locked-out customer calling someone else.",
    subheadline: "When someone's locked out at 11pm, they call the first 3 locksmiths on Google. The first one to respond gets the job. Make sure it's you.",
    painPoint: "Locked-out customers won't wait. If you don't answer in 30 seconds, they're already dialing your competitor.",
    missRate: "45%",
    avgJobValue: "$250",
    lostPerYear: "$150,000",
    exampleText: "Thanks for calling FastKey Locksmith! We're currently on another call-out but we got your call. Are you locked out? Reply with your location and we'll be there fast.",
    exampleBusiness: "FastKey Locksmith",
    testimonialQuote: "Lockout calls are all about speed. TextBack means I never lose a customer just because I was driving to another job.",
    testimonialName: "James T.",
    testimonialTitle: "Owner, FastKey Locksmith",
  },
  hvac: {
    slug: "hvac",
    name: "HVAC",
    emoji: "❄️",
    headline: "Their AC just died. Don't make them wait for voicemail.",
    subheadline: "It's 95°F and their air conditioning is broken. They're calling every HVAC company on Google. The one that responds first wins the $2,000 job.",
    painPoint: "HVAC businesses miss 30-45% of calls during peak season — exactly when every call is worth the most.",
    missRate: "38%",
    avgJobValue: "$1,200",
    lostPerYear: "$200,000",
    exampleText: "Thanks for calling CoolAir HVAC! We're on a service call right now. Is this an AC emergency? Reply here with details and we'll prioritize your call.",
    exampleBusiness: "CoolAir HVAC",
    testimonialQuote: "During summer I was missing 5+ calls a day. That's $5,000+ in lost work. TextBack paid for itself in one afternoon.",
    testimonialName: "Carlos M.",
    testimonialTitle: "Owner, CoolAir HVAC",
  },
  electrical: {
    slug: "electrical",
    name: "Electrician",
    emoji: "⚡",
    headline: "Missed call = missed job. It's that simple.",
    subheadline: "When a homeowner's power is out or they smell burning, they need an electrician NOW. If you don't respond, the next one on Google will.",
    painPoint: "Electrical businesses miss 30-50% of incoming calls. Each missed emergency call is $200-1,500 gone.",
    missRate: "40%",
    avgJobValue: "$600",
    lostPerYear: "$160,000",
    exampleText: "Thanks for calling Spark Electric! We're on a job site right now. Is this urgent? Reply here with details and we'll get back to you fast.",
    exampleBusiness: "Spark Electric",
    testimonialQuote: "I work with my hands all day — I can't be checking my phone constantly. Now my customers get a text instantly and I don't lose the job.",
    testimonialName: "Dave K.",
    testimonialTitle: "Owner, Spark Electric",
  },
  pest: {
    slug: "pest",
    name: "Pest Control",
    emoji: "🐛",
    headline: "They found rats. They're calling you. Are you answering?",
    subheadline: "Pest emergencies are emotional. Customers want someone NOW. If your phone goes to voicemail, they're already calling the next company.",
    painPoint: "Pest control companies miss 30-40% of calls. Each new customer is worth $150 upfront + $50/mo recurring.",
    missRate: "35%",
    avgJobValue: "$200",
    lostPerYear: "$100,000",
    exampleText: "Thanks for calling BugFree Pest Control! We're currently on a service call. What kind of pest issue are you dealing with? Reply here and we'll schedule you in ASAP.",
    exampleBusiness: "BugFree Pest Control",
    testimonialQuote: "Every new customer I land becomes a monthly recurring client. TextBack helped me pick up 12 new monthlies I would've missed.",
    testimonialName: "Sarah L.",
    testimonialTitle: "Owner, BugFree Pest Control",
  },
};

export function getNiche(hostname: string): Niche {
  // Extract subdomain: plumbing.textback.live → plumbing
  const parts = hostname.split(".");
  if (parts.length >= 3) {
    const sub = parts[0].toLowerCase();
    if (niches[sub]) return niches[sub];
  }
  return niches.default;
}
