// HPE portal roles.
//
// Two groups appear in the selector:
//   1. HPE teams: the four Brand & Corporate Marketing teams, with prompts written
//      in the format Spark recommends (brand, named metric, time period, comparison
//      scope, purpose, output format).
//   2. Role library: the generic BlueOcean role library, with the brand placeholder
//      and plan wording adapted for HPE.
//
// Library prompts say "the selected date range" and "the full competitive set" so
// they work with whatever is chosen in the Spark session. The prompt builder lets
// a person type explicit dates or name specific brands instead.

import genericRoles from '../generic/roles.js';

const TRAFFIC_NOTE = 'Note in your answer that traffic is a third-party estimate of US visits, updated monthly.';

const FACTORS = [
  { label: 'BlueOcean Score', phrase: 'BlueOcean Score' },
  { label: 'Awareness', phrase: 'Awareness score' },
  { label: 'Trust', phrase: 'Trust score' },
  { label: 'Distinctiveness', phrase: 'Distinctiveness score' },
  { label: 'Consistency', phrase: 'Consistency score' },
  { label: 'Impact', phrase: 'Impact score' },
];

// Metric names used in the generic library's Track prompts. A generic role's
// builder offers the factors plus whichever of these its own prompts mention.
const LIBRARY_METRICS = [
  'Website Engagement', 'Earned Engagement', 'Post Engagement', 'Search Analytics',
  'Message Alignment', 'Message Consistency', 'Growth Indicators', 'Brand Theme Distinction',
  'Social Engagement', 'Review Sentiment', 'News Sentiment', 'Paid Media Index', 'Owned Media Index',
];

const DEFAULT_PURPOSES = ['a leadership update', 'a quarterly review', 'a messaging decision', 'campaign planning'];

const hpeTeams = {
  "Brand Strategy": {
    emoji: "🧭",
    description: "Competitive position, trust and the topics HPE leads",
    group: "HPE teams",
    builder: {
      featured: true,
      measures: [...FACTORS, { label: 'News volume', phrase: 'news volume' }],
      purposes: ['a brand strategy review', 'a leadership update', 'a quarterly review', 'a competitive update'],
      questions: [
        {
          label: "Compare HPE's overall score with competitors",
          ask: "How does HPE's BlueOcean Score compare with {scope} {time}?"
        },
        {
          label: "Find HPE's weakest and strongest factors",
          ask: "Which BlueOcean Score factor is HPE weakest on relative to {scope} {time}, and which is it strongest on?"
        },
        {
          label: "Understand a change in Trust",
          ask: "How has HPE's Trust score changed {time} compared with {scope}, and what is behind the change?"
        },
        {
          label: "Find topics HPE can own",
          ask: "Which topics and keywords appear most in news coverage of HPE compared with {scope} {time}, and which topics does each brand lead?"
        }
      ]
    },
    jobs: [
      {
        name: "Track competitive position",
        generalPrompts: [
          "Which brand in the full competitive set saw the largest change in news volume over the selected date range, and what drove it? Give a short answer for a competitive update."
        ],
        trackPrompts: [
          "How does HPE's BlueOcean Score compare with the full competitive set over the selected date range? Show the results in a table for a brand strategy review, and note which brands moved most.",
          "Which BlueOcean Score factor is HPE weakest on relative to the full competitive set over the selected date range, and which is it strongest on? Give a ranked list of the five factors for a brand strategy review."
        ]
      },
      {
        name: "Trust and topic ownership",
        generalPrompts: [
          "Which topics and keywords appear most in news coverage of HPE compared with the full competitive set over the selected date range? Show the topics each brand leads in a table, for planning which topics HPE should own."
        ],
        trackPrompts: [
          "How has HPE's Trust score changed over the selected date range compared with the full competitive set, and what is behind the change? Use bullet points for a leadership update."
        ]
      }
    ]
  },

  "Brand Creative": {
    emoji: "🎨",
    description: "Distinctiveness, consistency and the themes HPE owns",
    group: "HPE teams",
    builder: {
      featured: true,
      measures: [...FACTORS, { label: 'Audience review ratings', phrase: 'audience review ratings' }],
      purposes: ['a creative review', 'a messaging consistency review', 'choosing creative territory', 'a campaign debrief'],
      questions: [
        {
          label: "Check messaging consistency",
          ask: "Where has HPE's Consistency score changed {time} compared with {scope}, and which attributes are behind the change?"
        },
        {
          label: "See what drives HPE's Distinctiveness",
          ask: "Which themes and personality attributes are driving HPE's Distinctiveness score {time}, and how does the score compare with {scope}?"
        },
        {
          label: "Find themes HPE can claim",
          ask: "Which brand themes does HPE own compared with {scope} {time}, and which are contested or open?"
        },
        {
          label: "Compare audience reviews",
          ask: "How do audience review ratings for HPE compare with {scope} across the main themes {time}?"
        }
      ]
    },
    jobs: [
      {
        name: "Distinctiveness",
        generalPrompts: [
          "Which brand themes does HPE own compared with the full competitive set over the selected date range, and which are contested or open? Show the results in a table, for choosing creative territory."
        ],
        trackPrompts: [
          "Which themes and personality attributes are driving HPE's Distinctiveness score over the selected date range? Give a ranked list of what strengthens and what weakens it, for a creative review.",
          "How does HPE's Distinctiveness score compare with the full competitive set over the selected date range? Show the results in a table for a creative review, and note what the most distinctive brand does differently."
        ]
      },
      {
        name: "Consistency and audience response",
        generalPrompts: [
          "How do audience review ratings for HPE compare with the full competitive set across the main themes over the selected date range? Show the results in a table for a creative review."
        ],
        trackPrompts: [
          "Where has HPE's Consistency score changed over the selected date range, and which attributes are behind the change? Use bullet points for a messaging consistency review."
        ]
      }
    ]
  },

  "Web": {
    emoji: "🌐",
    description: "Website traffic, impact and how hpe.com positions itself",
    group: "HPE teams",
    builder: {
      featured: true,
      measures: [...FACTORS, { label: 'Website traffic', phrase: 'estimated US website traffic', note: TRAFFIC_NOTE }],
      purposes: ['a web performance review', 'a website messaging review', 'a monthly traffic report', 'a leadership update'],
      questions: [
        {
          label: "Benchmark website traffic",
          ask: "How does estimated US website traffic for HPE compare with {scope} {time}, and what is the trend for each brand?",
          note: TRAFFIC_NOTE
        },
        {
          label: "Compare HPE's Impact score",
          ask: "How does HPE's Impact score compare with {scope} {time}, and what changed?"
        },
        {
          label: "Compare site messaging with competitors",
          ask: "How does the messaging and positioning on hpe.com compare with the websites of {scope}, and what does each brand lead with?",
          usesTime: false
        },
        {
          label: "Check messaging across HPE's own sites",
          ask: "How does messaging differ across HPE's main website, its regional sites and its campaign microsites, and where does the message drift?",
          usesTime: false,
          usesScope: false
        }
      ]
    },
    jobs: [
      {
        name: "Traffic and impact",
        generalPrompts: [
          "How does estimated US website traffic for HPE compare with the full competitive set over the selected date range? Show the trend for each brand in a table for a web performance review. " + TRAFFIC_NOTE,
          "Which brand in the full competitive set has the largest website traffic lead over HPE over the selected date range, and is the gap widening or narrowing? Give a short answer for a web performance review. " + TRAFFIC_NOTE
        ],
        trackPrompts: [
          "How does HPE's Impact score compare with the full competitive set over the selected date range? Show the results in a table for a web performance review, and note what changed."
        ]
      },
      {
        name: "Website messaging",
        generalPrompts: [
          "How does the messaging and positioning on hpe.com compare with the websites of the full competitive set? Show what each brand leads with in a table, for a website messaging review.",
          "How does messaging differ across HPE's main website, its regional sites and its campaign microsites? Use bullet points to show where the message is consistent and where it drifts, for a website messaging review."
        ],
        trackPrompts: []
      }
    ]
  },

  "Events & Sponsorships": {
    emoji: "🏟️",
    description: "What events and sponsorships do for HPE's visibility",
    group: "HPE teams",
    builder: {
      featured: true,
      measures: [
        ...FACTORS,
        { label: 'News volume', phrase: 'news volume' },
        { label: 'News sentiment', phrase: 'news sentiment' },
        { label: 'Social mentions', phrase: 'social mentions' }
      ],
      purposes: ['an event recap', 'event planning', 'evaluating a sponsorship', 'a competitive update'],
      questions: [
        {
          label: "Measure an event's effect",
          ask: "How did HPE's Awareness score change around [EVENT] compared with {scope}, and did HPE's position shift or did the whole set move together?",
          field: { token: "[EVENT]", label: "Which event?", placeholder: "For example, HPE Discover" },
          usesTime: false,
          reminder: "Set the date range to cover the weeks before and after the event."
        },
        {
          label: "See which events gave competitors a lift",
          ask: "Which brands in {scope} saw the largest increases in news volume and social mentions around events {time}, and which event was behind each increase?"
        },
        {
          label: "Find open sponsorship territory",
          ask: "Which sponsorships and partnerships are the brands in {scope} associated with {time}, and which properties and categories are crowded and which are open?"
        },
        {
          label: "Look inside a crowded sponsorship",
          ask: "[PROPERTY] already has several technology sponsors. Which brands are most associated with it, what has it done for their Awareness and news sentiment, and is there an angle no competitor owns?",
          field: { token: "[PROPERTY]", label: "Which property?", placeholder: "For example, Formula 1" },
          usesTime: false,
          usesScope: false
        }
      ]
    },
    jobs: [
      {
        name: "Event impact",
        generalPrompts: [
          "Which event topics and formats are associated with the strongest audience sentiment across the full competitive set over the selected date range? Give a ranked list for event planning.",
          "How did news volume and news sentiment change around [competitor event or announcement]? Use bullet points to show what broke through and how it affected HPE's share of coverage, for a competitive update.",
          "Which brands in the full competitive set saw the largest increases in news volume and social mentions around events over the selected date range? Give a ranked list with the event behind each increase, for event planning."
        ],
        trackPrompts: [
          "How did HPE's Awareness score change around [event] compared with the full competitive set? Give a short answer for an event recap, and say whether HPE's position shifted or the whole set moved together."
        ]
      },
      {
        name: "Sponsorships",
        generalPrompts: [
          "Which sponsorships and partnerships are the brands in the full competitive set associated with over the selected date range? Show which properties and categories are crowded and which are open in a table, for evaluating HPE sponsorship opportunities.",
          "[Property, for example Formula 1] already has several technology sponsors. Which brands are most associated with it, and what has it done for their Awareness and news sentiment? Use bullet points, and identify an angle no competitor owns, for evaluating an HPE sponsorship."
        ],
        trackPrompts: []
      }
    ]
  }
};

// Adapt the generic library for HPE: fill the brand placeholder and replace the
// plan wording that came from the original (AWS) version of the library.
const adaptPrompt = (prompt) =>
  prompt
    .split('[BRAND]').join('HPE')
    .replace(/\bthe current IDP\b/g, 'the current marketing plan')
    .replace(/\bnext IDP cycle\b/g, 'next planning cycle')
    .replace(/\bnext-cycle IDP\b/g, 'next-cycle marketing plan')
    .replace(/\bIDP planning cycle\b/g, 'planning cycle')
    .replace(/\bIDP\b/g, 'marketing plan');

const libraryRoles = Object.fromEntries(
  Object.entries(genericRoles).map(([name, role]) => {
    const jobs = role.jobs.map((job) => ({
      ...job,
      generalPrompts: job.generalPrompts.map(adaptPrompt),
      trackPrompts: job.trackPrompts.map(adaptPrompt)
    }));
    const text = jobs.flatMap((j) => j.trackPrompts).join(' ');
    const mentioned = LIBRARY_METRICS.filter((m) => text.includes(m)).slice(0, 6);
    return [
      name,
      {
        ...role,
        group: 'Role library',
        jobs,
        builder: {
          featured: false,
          measures: [...FACTORS, ...mentioned.map((m) => ({ label: m, phrase: m }))],
          purposes: DEFAULT_PURPOSES,
          questions: []
        }
      }
    ];
  })
);

export default { ...hpeTeams, ...libraryRoles };
