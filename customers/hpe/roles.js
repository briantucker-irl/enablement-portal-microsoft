// HPE teams, their starter prompts, and the goals the prompt builder offers each team.
// Prompts leave the competitive set and date range to Spark's selectors on purpose.

const TRAFFIC_NOTE = 'Note in your answer that traffic is a third-party estimate of US visits, updated monthly.';

export default {
  "Brand Strategy": {
    emoji: "🧭",
    description: "Competitive position, trust and the topics HPE leads",
    builder: {
      measures: ["the overall BlueScore", "the Trust factor", "the Awareness factor", "news volume and coverage topics"],
      goals: [
        {
          label: "See where HPE stands against competitors",
          context: "We want to understand HPE's competitive position.",
          ask: "Show how HPE's overall BlueScore and its five factors compare with the brands in this competitive set over the selected period. Tell me where HPE gained or lost ground and what appears to be behind the biggest moves."
        },
        {
          label: "Understand a change in Trust",
          context: "Trust is a priority for the HPE brand.",
          ask: "Using the Trust factor, show how HPE's score changed over the selected period compared with the period before. Explain what is behind the change and whether the brands in this competitive set moved the same way."
        },
        {
          label: "Find topics HPE can own",
          context: "We want HPE to lead the conversation on its priority topics.",
          ask: "Show which topics and keywords appear most in coverage of HPE and of the brands in this competitive set over the selected period. Tell me which topics each brand leads and which of AI, hybrid cloud, networking and security nobody clearly owns."
        },
        {
          label: "Track competitor news momentum",
          context: "We want to know when a competitor is gaining share of the conversation.",
          ask: "Show which brand in this competitive set saw the largest change in news volume over the selected period and what drove it. Tell me what it means for HPE's share of the conversation."
        }
      ]
    },
    jobs: [
      {
        name: "Track competitive position",
        generalPrompts: [
          "Which brand in this competitive set saw the largest change in news volume over the selected period, and what drove it? Tell me what it means for HPE's share of the conversation."
        ],
        trackPrompts: [
          "Show how HPE's overall BlueScore compares with the brands in this competitive set over the selected period. Tell me where HPE gained or lost ground, which brands moved most, and what appears to be behind those moves.",
          "Across the BlueScore factors, where is HPE weakest relative to this competitive set, and where is it strongest? For the weakest factor, explain what is driving the gap and which competitors set the bar."
        ]
      },
      {
        name: "Trust and topic ownership",
        generalPrompts: [
          "Which topics and keywords appear most in coverage of HPE compared with the brands in this competitive set? Show which topics HPE leads, which competitors lead, and which of AI, hybrid cloud, networking and security nobody clearly owns."
        ],
        trackPrompts: [
          "How has HPE's Trust score changed over the selected period compared with the period before? Show what is behind the change and whether the competitors in this set moved the same way."
        ]
      }
    ]
  },

  "Brand Creative": {
    emoji: "🎨",
    description: "Distinctiveness, consistency and the themes HPE owns",
    builder: {
      measures: ["the Distinctiveness factor", "the Consistency factor", "brand themes and personality attributes", "audience review ratings"],
      goals: [
        {
          label: "Check messaging consistency",
          context: "Consistent messaging across campaigns, web and social is a priority for HPE this year.",
          ask: "Using the Consistency factor, show where HPE has become more or less consistent over the selected period and which attributes are behind the change. Compare HPE with the brands in this competitive set."
        },
        {
          label: "See whether the brand campaign makes HPE stand apart",
          context: "We want to know whether our brand campaign is making HPE more distinctive.",
          ask: "Using the Distinctiveness factor, show how HPE's score moved over the selected period, which themes and personality attributes strengthened or weakened it, and how HPE compares with the brands in this competitive set."
        },
        {
          label: "Find themes HPE can claim",
          context: "We are looking for creative territory HPE can own.",
          ask: "Show which themes HPE owns in this competitive set, which competitors own, and which are contested. Identify the themes that are open for HPE to claim."
        },
        {
          label: "Compare audience reviews",
          context: "We want to know how audiences rate HPE against competitors.",
          ask: "Show how audience review ratings for HPE compare with the brands in this competitive set across the main themes over the selected period. Tell me where HPE is rated higher or lower and what reviewers say that explains it."
        }
      ]
    },
    jobs: [
      {
        name: "Distinctiveness",
        generalPrompts: [
          "Which themes does HPE own in this competitive set, which do competitors own, and which are contested? Identify the themes that are open for HPE to claim."
        ],
        trackPrompts: [
          "Which themes and personality attributes are driving HPE's Distinctiveness score? Show which strengthen it, which weaken it, and how that has changed over the selected period.",
          "How does HPE's Distinctiveness compare with the brands in this competitive set? Show what the most distinctive brand is doing differently and what HPE could take from it."
        ]
      },
      {
        name: "Consistency and audience response",
        generalPrompts: [
          "How do audience review ratings for HPE compare with the brands in this competitive set across the main themes? Show where HPE is rated higher or lower and what reviewers say that explains it."
        ],
        trackPrompts: [
          "Where has HPE's Consistency score changed over the selected period, and which attributes are behind the change? Point out where HPE's brand expression is least consistent."
        ]
      }
    ]
  },

  "Web": {
    emoji: "🌐",
    description: "Website traffic, impact and how hpe.com positions itself",
    builder: {
      measures: ["the Impact factor", "estimated US website traffic", "website messaging and positioning"],
      goals: [
        {
          label: "Benchmark website traffic",
          context: "We want to know how hpe.com traffic compares with competitor sites.",
          ask: "Compare estimated US website traffic for HPE and the brands in this competitive set over the selected period. Show the trend for each brand and who gained or lost share.",
          note: TRAFFIC_NOTE
        },
        {
          label: "Understand HPE's Impact score",
          context: "We want to understand how HPE's digital presence performs against competitors.",
          ask: "Using the Impact factor, show how HPE compares with the brands in this competitive set over the selected period. Explain what is behind HPE's position and what changed."
        },
        {
          label: "Compare site messaging with competitors",
          context: "We want hpe.com to stand apart from competitor websites.",
          ask: "Compare the messaging and positioning on hpe.com with the websites of the brands in this competitive set. Show what each brand leads with, where HPE sounds like the others, and where it stands apart."
        },
        {
          label: "Check messaging across HPE's own sites",
          context: "We want one consistent message across HPE's web properties.",
          ask: "Show how messaging differs across HPE's main website, its regional sites and its campaign microsites. Tell me where the message is consistent and where it drifts."
        }
      ]
    },
    jobs: [
      {
        name: "Traffic and impact",
        generalPrompts: [
          "Compare estimated US website traffic for HPE and the brands in this competitive set over the selected period. Show the trend for each brand and who gained or lost share. " + TRAFFIC_NOTE,
          "Which brand in this competitive set has the largest website traffic lead over HPE, and is the gap widening or narrowing? Explain what may be contributing. " + TRAFFIC_NOTE
        ],
        trackPrompts: [
          "How does HPE's Impact score compare with the brands in this competitive set over the selected period? Explain what is behind HPE's position and what changed."
        ]
      },
      {
        name: "Website messaging",
        generalPrompts: [
          "Compare the messaging and positioning on hpe.com with the websites of the brands in this competitive set. Show what each brand leads with, where HPE sounds like the others, and where it stands apart.",
          "How does messaging differ across HPE's main website, its regional sites and its campaign microsites? Show where the message is consistent and where it drifts."
        ],
        trackPrompts: []
      }
    ]
  },

  "Events & Sponsorships": {
    emoji: "🏟️",
    description: "What events and sponsorships do for HPE's visibility",
    builder: {
      measures: ["the Awareness factor", "news volume and sentiment", "social mentions", "sponsorship and partnership activity"],
      goals: [
        {
          label: "Measure an event's effect",
          context: "We want to know what [EVENT] did for HPE's visibility.",
          ask: "Using the Awareness factor, show how HPE's score changed around [EVENT] compared with the brands in this competitive set. Tell me whether the event shifted HPE's position or the whole set moved together.",
          field: { token: "[EVENT]", label: "Which event?", placeholder: "For example, HPE Discover" },
          reminder: "Set the date range to cover the weeks before and after the event."
        },
        {
          label: "See which events gave competitors a lift",
          context: "We want to learn from the events that work for competitors.",
          ask: "Show which brands in this competitive set saw the largest increases in news volume and social mentions around events in the selected period. Tell me which events drove the lift and what made them land."
        },
        {
          label: "Find open sponsorship territory",
          context: "We are evaluating sponsorship opportunities for HPE.",
          ask: "Look at the sponsorships and partnerships the brands in this competitive set are associated with. Show which properties and categories are crowded with competitors, which are open, and which are linked to the strongest gains in awareness and sentiment. Recommend where HPE could stand out and explain your reasoning."
        },
        {
          label: "Look inside a crowded sponsorship",
          context: "[PROPERTY] already has several technology sponsors, and we want to know whether there is still room for HPE.",
          ask: "Show which brands are most associated with [PROPERTY], what each one uses it to say, and what it has done for their awareness and sentiment. Identify an angle within it that no competitor owns, or tell me plainly if there isn't one.",
          field: { token: "[PROPERTY]", label: "Which property?", placeholder: "For example, Formula 1" }
        }
      ]
    },
    jobs: [
      {
        name: "Event impact",
        generalPrompts: [
          "Which event topics and formats are associated with the strongest audience sentiment across this competitive set over the selected period? Show which worked for HPE and which worked for competitors.",
          "How did news volume and sentiment change around [competitor event or announcement]? Show what broke through, how it affected HPE's share of the conversation, and what HPE should respond to.",
          "Which brands in this competitive set saw the largest increases in news volume and social mentions around events in the selected period? Show which events drove the lift and what made them land."
        ],
        trackPrompts: [
          "How did HPE's Awareness score change around [event] compared with the brands in this competitive set? Tell me whether the event shifted HPE's position or the whole set moved together."
        ]
      },
      {
        name: "Sponsorships",
        generalPrompts: [
          "We are evaluating sponsorship opportunities for HPE. Look at the sponsorships and partnerships the brands in this competitive set are associated with. Show which properties and categories are crowded with competitors, which are open, and which are linked to the strongest gains in awareness and sentiment. Recommend where HPE could stand out and explain your reasoning.",
          "[Property, for example Formula 1] already has several technology sponsors. Which brands are most associated with it, what does each one use it to say, and what has it done for their awareness and sentiment? Identify an angle within it that no competitor owns, or tell me plainly if there isn't one."
        ],
        trackPrompts: []
      }
    ]
  }
};
