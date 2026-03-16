export default {
  "Marketing Strategy Lead": {
    emoji: "🎯",
    description: "Strategic owner and orchestrator of the marketing strategy",
    jobs: [
      {
        name: "Define marketing strategy ambition & priorities",
        generalPrompts: [
          "Summarize Azure's top market, customer, and growth signals from the past 12 months that should inform our marketing strategy ambition.",
          "Where is Azure over- or under-investing across channels relative to impact?",
          "Identify the 3 biggest strategic risks and 3 biggest opportunities for Azure's marketing strategy this year.",
          "What market, customer, and growth signals should most influence marketing strategy ambition setting?",
          "Where is Azure over- or under-investing relative to impact?"
        ],
        trackPrompts: [
          "What market signals from Awareness, Search Analytics, and Earned Engagement should shape marketing strategy ambition for the next cycle?",
          "Where is Azure over- or under-investing based on Paid Media Index vs Impact metrics?",
          "Which themes show the strongest combination of Brand Theme Distinction and Growth Indicators?",
          "What strategic risks are visible based on declining Message Alignment or Trust?",
          "What assumptions should be pressure-tested early using BlueOcean data?"
        ]
      },
      {
        name: "Drive cross-functional alignment",
        generalPrompts: [
          "Create an executive-ready summary of how Azure's campaigns, channels, and messages are working together today.",
          "Which parts of Azure's customer journey are strongest vs weakest?",
          "What tradeoffs should the V-team consider if we need to reallocate budget mid-year?",
          "How aligned are campaigns, channels, and messaging across teams today?",
          "Where are cross-functional handoffs breaking down?"
        ],
        trackPrompts: [
          "How aligned are campaigns, channels, and messaging based on Brand Theme Consistency and Message Alignment?",
          "Where do performance gaps suggest breakdowns between Paid, Owned, and Earned teams?",
          "Which teams or workstreams are misaligned with marketing strategy priorities based on metric outcomes?",
          "How does inconsistency across web and social impact Website Engagement and Earned Engagement?",
          "What alignment actions would most improve marketing strategy execution?"
        ]
      },
      {
        name: "Lead ROB & iteration",
        generalPrompts: [
          "What has meaningfully changed in Azure's performance since last quarter that should trigger marketing strategy updates?",
          "What early warning signs exist that could derail our marketing strategy goals?",
          "What should we double down on or deprioritize in the next ROB cycle?",
          "What has materially changed since the last ROB review?",
          "What early warning signals suggest the marketing strategy needs adjustment?"
        ],
        trackPrompts: [
          "What material changes in Awareness, Engagement, Traffic, or Sentiment have occurred since the last ROB?",
          "Which metrics indicate the need for immediate marketing strategy adjustment?",
          "What actions from previous ROB cycles produced measurable improvement?",
          "Where should effort be doubled down or deprioritized based on performance data?",
          "What insights should be escalated to leadership ahead of the next ROB?"
        ]
      }
    ]
  },
  "Campaign Manager(s)": {
    emoji: "🚀",
    description: "Campaign execution and optimization",
    jobs: [
      {
        name: "Design campaign strategy",
        generalPrompts: [
          "Which audience segments and themes are currently driving the strongest engagement and traffic for Azure?",
          "How do Azure's campaign themes perform differently across Paid, Owned, and Earned channels over the last 6 months?",
          "Which funnel stage is most underperforming for Azure based on awareness, engagement, and website behavior?",
          "Which audience segments show the highest engagement potential for upcoming campaigns?",
          "What historical campaign themes have driven the strongest performance?"
        ],
        trackPrompts: [
          "For the past 12 months, which channels drove the strongest lift in Awareness, Website Traffic, and Earned Engagement for Azure?",
          "Compare Paid Media Index vs Owned Media Index across recent campaigns. Where has each channel been most effective by funnel stage?",
          "Which messaging themes show the highest Brand Theme Distinction and Post Engagement Rate over the last 2 quarters?",
          "How do competitors' campaigns outperform on Awareness or Distinctiveness based on the last quarter's data?",
          "Based on Search Analytics (Branded vs Non-Branded), which campaign themes are best suited for demand capture vs demand creation?"
        ]
      },
      {
        name: "Optimize in-flight campaigns",
        generalPrompts: [
          "What campaign performance trends stand out for Azure in the past 30\u201360 days?",
          "Which channels or messages are showing diminishing returns and why?",
          "What optimizations should we test next to improve engagement or conversion?",
          "Which campaign elements are underperforming relative to benchmarks?",
          "What mid-flight optimizations could improve engagement or efficiency?"
        ],
        trackPrompts: [
          "Over the last 30 days, which campaigns show rising Paid Media Spend but declining Website Engagement?",
          "Which in-flight campaigns have dropped in Post Engagement Rate or Post Sharing Rate compared to the prior month?",
          "Analyze changes in Message Alignment and Message Consistency during active campaigns. Where is misalignment emerging?",
          "Which channels show early fatigue signals based on declining Social Engagement or Website Traffic?",
          "What campaign-level optimizations would most improve Earned Engagement without increasing spend?"
        ]
      },
      {
        name: "Report performance",
        generalPrompts: [
          "Create a campaign performance summary suitable for ROB readouts, highlighting wins, risks, and next actions.",
          "What insights from this campaign should inform future marketing strategy planning?",
          "Which metrics best demonstrate campaign impact vs activity?",
          "Summarize campaign performance in a format suitable for ROB.",
          "What are the key takeaways from this campaign cycle?"
        ],
        trackPrompts: [
          "Create a campaign performance summary showing trends in Awareness, Website Traffic, Earned Engagement, and Trust over the last quarter.",
          "Which 3 metrics best explain why certain campaigns outperformed others this quarter?",
          "Compare campaign results using Post Engagement Rate, Website Engagement, and Search Analytics instead of activity metrics.",
          "Which campaigns improved Brand Distinctiveness or Message Alignment most meaningfully?",
          "What campaign learnings should be carried forward into the next marketing strategy cycle?"
        ]
      }
    ]
  },
  "Business Analyst": {
    emoji: "📊",
    description: "Internal marketing strategy reporting and measurement",
    jobs: [
      {
        name: "Measure impact",
        generalPrompts: [
          "Which KPIs best reflect business impact for Azure's marketing efforts this year?",
          "How do channel investments correlate with engagement, traffic, and revenue signals?",
          "What performance trends matter vs what's noise?",
          "Which marketing metrics show the strongest correlation with business outcomes over the last two quarters?",
          "Break down Azure's performance by funnel stage and identify where impact is weakest."
        ],
        trackPrompts: [
          "Which Indexed metrics (Awareness, Earned Engagement, Website Traffic, Trust) show the strongest correlation with Growth Indicators over the past year?",
          "Break down marketing strategy performance by funnel stage using Awareness, Search Analytics, Website Engagement, and Earned Engagement for the last 2 quarters.",
          "How has Paid Media Spend translated into changes in Branded vs Non-Branded Organic Search Traffic?",
          "Which channels deliver the highest impact based on Website Engagement, Post Engagement Rate, and Growth Indicators?",
          "What metrics most clearly demonstrate business impact vs activity noise in the current marketing strategy?"
        ]
      },
      {
        name: "Guide optimization",
        generalPrompts: [
          "Which metrics should trigger action in ROB reviews?",
          "Where are we seeing leading indicators vs lagging indicators?",
          "Which areas need deeper analysis before decisions are made?",
          "Which performance trends suggest immediate optimization opportunities?",
          "Identify diminishing returns across channels or tactics in the past 60 days."
        ],
        trackPrompts: [
          "Identify areas with diminishing returns where Paid Media Spend increased but Website Engagement or Post Engagement Rate declined.",
          "Which Message Consistency or Message Alignment gaps are correlated with lower Earned Engagement?",
          "What leading indicators from Search Analytics and Social Engagement suggest future performance risk?",
          "Which optimization actions would most improve Website Engagement with minimal change in spend?",
          "Based on the last 90 days, which metrics should trigger immediate action during ROB reviews?"
        ]
      },
      {
        name: "Executive reporting",
        generalPrompts: [
          "Create a concise executive performance summary focused on outcomes, not activity.",
          "What insights explain performance changes quarter over quarter?",
          "Which metrics should be deprioritized or elevated?",
          "Create an executive-ready summary highlighting only the most material performance changes this quarter.",
          "What story does the data tell about what's working vs not?"
        ],
        trackPrompts: [
          "Create an executive-ready summary highlighting quarter-over-quarter changes in Awareness, Earned Engagement, Website Traffic, and Trust.",
          "Which 3 metrics best explain marketing strategy performance shifts this quarter and why?",
          "What story do Brand Distinctiveness, Message Consistency, and Sentiment tell together about brand health?",
          "Which metrics should be deprioritized in executive reporting due to low decision value?",
          "Summarize marketing strategy performance using only outcome-oriented metrics suitable for senior leadership review."
        ]
      }
    ]
  },
  "PMM": {
    emoji: "📣",
    description: "Product Marketing \u2014 messaging and positioning",
    jobs: [
      {
        name: "Own messaging",
        generalPrompts: [
          "How effectively does Azure's messaging communicate product value across channels?",
          "Which value propositions resonate most with audiences?",
          "Where is messaging misaligned or unclear?",
          "How clearly does Azure's messaging communicate value across channels?",
          "Which value propositions resonate most with target audiences?"
        ],
        trackPrompts: [
          "How does Azure's messaging perform based on Brand Theme Distinction, Brand Personality Distinction, and Message Consistency?",
          "Which product or solution themes drive the strongest Post Engagement Rate?",
          "Where does Message Alignment break down across channels?",
          "How does messaging consistency impact Website Engagement and Trust?",
          "Which messaging updates should be prioritized for the next marketing strategy cycle?"
        ]
      },
      {
        name: "Assess fit",
        generalPrompts: [
          "What signals suggest strong or weak product-market fit?",
          "How does sentiment differ by solution or theme?",
          "What competitor narratives are influencing perception?",
          "What signals suggest strong or weak product-market fit?",
          "How does sentiment differ by solution or offering?"
        ],
        trackPrompts: [
          "How does Audience Theme Distinction align with current product messaging?",
          "What signals from Search Analytics and Review Sentiment indicate product-market fit gaps?",
          "Which solutions show rising Branded Search Traffic but low engagement?",
          "How does customer sentiment differ across solution areas based on Review Sentiment?",
          "What fit risks should be addressed before scaling campaigns?"
        ]
      },
      {
        name: "Support campaigns",
        generalPrompts: [
          "How should messaging adapt by persona or funnel stage?",
          "Which messages should be emphasized or retired?",
          "What insights should feed future launches?",
          "How should messaging adapt by campaign or audience?",
          "Which messages should be emphasized or retired?"
        ],
        trackPrompts: [
          "Which messaging frameworks perform best across Awareness, Engagement, and Website Traffic?",
          "How does messaging effectiveness differ between paid and owned executions?",
          "Which campaigns show strong engagement but weak Brand Distinctiveness?",
          "What message adjustments would most improve campaign outcomes?",
          "What PMM insights should be fed back into campaign optimization during ROB?"
        ]
      }
    ]
  },
  "Content Strategist": {
    emoji: "\u270D\uFE0F",
    description: "Content strategy and lifecycle management",
    jobs: [
      {
        name: "Build content strategy",
        generalPrompts: [
          "Which content themes are driving the strongest engagement and sentiment for Azure?",
          "How consistent is Azure's messaging across web, social, and paid channels?",
          "Which themes are underutilized relative to audience interest?",
          "Which content themes drive the highest engagement and sentiment?",
          "How does content performance vary by audience or persona?"
        ],
        trackPrompts: [
          "Which content themes delivered the highest Post Engagement Rate and Post Sharing Rate across social channels in the last 6 months?",
          "How does Brand Theme Distinction vary by content theme, and which themes underperform?",
          "Compare Organic Social Engagement to Website Engagement to identify content that drives deeper consumption.",
          "Which platforms (LinkedIn, YouTube, X, Instagram) contribute most to Earned Engagement for priority themes?",
          "Based on competitor content, where does Azure lack differentiation on Audience Theme Distinction?"
        ]
      },
      {
        name: "Scale & reuse content",
        generalPrompts: [
          "What existing content assets should be repurposed across channels or funnel stages?",
          "Where is content duplication or inefficiency occurring?",
          "Which content formats perform best by channel?",
          "Which assets have the highest reuse potential across channels?",
          "Where are we recreating content unnecessarily?"
        ],
        trackPrompts: [
          "Which individual posts or themes generate consistently high Post Engagement Rate across multiple platforms?",
          "Where do we see duplication of content themes without corresponding gains in Earned Engagement?",
          "Which content assets drive both Social Engagement and Website Traffic, indicating strong reuse potential?",
          "How does performance differ when the same theme is executed across multiple channels?",
          "Which low-performing content should be retired based on Engagement and Sharing metrics?"
        ]
      },
      {
        name: "Ensure alignment",
        generalPrompts: [
          "Where does Azure's content diverge from its core narrative or positioning?",
          "How does content performance differ across audiences or industries?",
          "What content gaps exist for upcoming campaigns?",
          "Where is messaging inconsistent across channels?",
          "How well does content reflect current positioning?"
        ],
        trackPrompts: [
          "How consistent is Azure's messaging across web and social based on Brand Theme Consistency and Brand Personality Consistency?",
          "Where does Message Alignment break down between high-volume and high-sentiment themes?",
          "Which content pieces score high on engagement but low on Brand Distinctiveness, indicating dilution risk?",
          "How has Message Timing (Social Posting Consistency) impacted engagement trends this quarter?",
          "What alignment fixes would most improve Earned Engagement and Trust going forward?"
        ]
      }
    ]
  },
  "Paid Media Strategist": {
    emoji: "💰",
    description: "Paid media strategy and optimization",
    jobs: [
      {
        name: "Allocate budget",
        generalPrompts: [
          "Which paid channels are delivering the highest impact relative to spend for Azure?",
          "Where are we overspending with limited return?",
          "How should budget shift across channels next quarter?",
          "Which paid channels deliver the highest impact relative to spend?",
          "Where is spend misaligned with performance outcomes?"
        ],
        trackPrompts: [
          "How should paid budget be allocated across channels based on Paid Media Index, Website Engagement, and Earned Engagement over the last 2 quarters?",
          "Which channels show the highest Paid Spend but weakest downstream Website Engagement?",
          "Where does increased Paid Search Spend correlate with growth in Branded Organic Search Traffic?",
          "Which channels demonstrate diminishing returns based on rising spend but flat Post Engagement Rate?",
          "What budget reallocation would most improve full-funnel performance next quarter?"
        ]
      },
      {
        name: "Optimize performance",
        generalPrompts: [
          "What creative, audience, or channel signals explain recent paid performance?",
          "Which paid efforts are driving downstream engagement and traffic?",
          "What tests should we prioritize to improve efficiency?",
          "Which campaigns or creatives show signs of fatigue?",
          "What mid-flight optimizations could most improve efficiency?"
        ],
        trackPrompts: [
          "Which paid campaigns show declining efficiency where Paid Spend increased but Website Engagement or Earned Engagement declined?",
          "How do creative or messaging changes impact Post Engagement Rate and Sharing Rate?",
          "Which paid channels drive traffic with the lowest Bounce Rate and highest Visit Duration?",
          "What early warning signals from Search Analytics and Social Engagement indicate performance risk?",
          "Which optimizations should be prioritized in the next ROB cycle?"
        ]
      },
      {
        name: "Inform planning",
        generalPrompts: [
          "How does paid performance compare to owned and earned signals?",
          "What benchmarks should guide future paid strategy?",
          "What risks exist if spend patterns remain unchanged?",
          "What historical paid performance trends should guide future planning?",
          "Which channels deserve increased or reduced investment?"
        ],
        trackPrompts: [
          "What historical trends across Paid Media Index, Awareness, and Growth Indicators should inform next-cycle planning?",
          "Which paid channels most reliably contribute to Brand Awareness vs Engagement?",
          "How does paid activity influence Brand Theme Distinction and Message Alignment over time?",
          "Which paid investments should be scaled, tested, or retired based on performance data?",
          "What assumptions about paid media should be pressure-tested in the next marketing strategy?"
        ]
      }
    ]
  },
  "Owned Media Strategist": {
    emoji: "🏠",
    description: "Website, email, and owned channel strategy",
    jobs: [
      {
        name: "Optimize owned channels",
        generalPrompts: [
          "How is Azure's website performing relative to engagement and conversion goals?",
          "Which owned content drives the most traffic and engagement?",
          "Where are users dropping off in the owned experience?",
          "How effective is email performance compared to benchmarks?",
          "Which owned channels have the most untapped potential?"
        ],
        trackPrompts: [
          "How does Website Engagement (Visit Duration, Pages per Visit, Bounce Rate) compare to industry benchmarks?",
          "Which website pages drive the highest downstream engagement based on Search Analytics and conversion signals?",
          "How does Owned Media Index trend over time compared to Paid and Earned?",
          "Which owned content themes show the strongest correlation with Website Traffic growth?",
          "What owned channel optimizations would most improve Website Engagement metrics?"
        ]
      },
      {
        name: "Drive traffic",
        generalPrompts: [
          "What sources drive the most qualified traffic to owned properties?",
          "How does organic search compare to paid and social as a traffic source?",
          "Where should we invest to grow owned audience reach?",
          "Which traffic sources show the highest engagement quality?",
          "What content gaps are limiting organic traffic growth?"
        ],
        trackPrompts: [
          "Compare Organic Search Traffic (Branded vs Non-Branded) trends over the last 2 quarters.",
          "Which traffic sources correlate most strongly with Website Engagement and downstream conversion?",
          "How does Social Referral Traffic compare to Search Traffic in driving Website Engagement?",
          "Which content themes drive the highest Organic Search Traffic growth?",
          "What SEO or content optimizations would most improve traffic quality and volume?"
        ]
      },
      {
        name: "Support conversion",
        generalPrompts: [
          "How effectively do owned channels support conversion goals?",
          "Where are conversion bottlenecks in the owned experience?",
          "What content or UX changes could improve conversion rates?",
          "How do different audience segments convert through owned channels?",
          "What owned channel improvements would have the biggest conversion impact?"
        ],
        trackPrompts: [
          "How does Website Engagement correlate with Growth Indicators and conversion signals?",
          "Which landing pages show the highest engagement but lowest conversion rates?",
          "How does content personalization impact Website Engagement metrics?",
          "Which owned channel improvements would most impact downstream revenue signals?",
          "What A/B testing priorities should inform the next optimization cycle?"
        ]
      }
    ]
  },
  "Program Manager": {
    emoji: "📋",
    description: "Operational alignment and delivery",
    jobs: [
      {
        name: "Orchestrate delivery",
        generalPrompts: [
          "Summarize the current status of all marketing strategy workstreams and highlight risks, blockers, and dependencies.",
          "Which teams or activities are trending behind plan based on recent performance signals?",
          "What workback adjustments should be made to keep the marketing strategy on track?",
          "What is the current status of all marketing strategy workstreams and dependencies?",
          "Where are timelines at risk based on recent signals?"
        ],
        trackPrompts: [
          "Which marketing strategy workstreams are underperforming based on changes in Awareness, Website Traffic, and Earned Engagement?",
          "Where do execution delays correlate with declining Message Consistency or Message Alignment?",
          "Which campaigns show strong inputs (spend, content) but weak outcomes (engagement, traffic)?",
          "What delivery risks are visible based on stalled Performance metric trends?",
          "Which teams or dependencies are most critical to unblock next?"
        ]
      },
      {
        name: "Support ROB",
        generalPrompts: [
          "What recurring issues surfaced across recent ROB cycles?",
          "Which actions from last ROB materially impacted performance?",
          "What should be escalated vs resolved within the team?",
          "What recurring issues are surfacing in ROB cycles?",
          "Which actions from previous ROBs drove impact?"
        ],
        trackPrompts: [
          "What material changes have occurred across Awareness, Engagement, Traffic, and Sentiment since the last ROB?",
          "Which metrics indicate progress vs stagnation across marketing strategy priorities?",
          "What actions from the last ROB resulted in measurable improvements?",
          "Where do unresolved issues continue to suppress Engagement or Consistency?",
          "What decisions or escalations are required before the next ROB?"
        ]
      },
      {
        name: "Improve operations",
        generalPrompts: [
          "Where are handoffs or workflows breaking down across the V-Team?",
          "Which parts of the marketing strategy process are most inefficient?",
          "What operational improvements would reduce friction next quarter?",
          "Where are handoffs breaking down across teams?",
          "Which workflows create the most friction?"
        ],
        trackPrompts: [
          "Which recurring execution issues correlate with drops in Performance or Consistency metrics?",
          "Where does process inefficiency lead to delayed impact on Website Traffic or Engagement?",
          "Which operational changes would most improve speed-to-impact?",
          "What should be standardized or retired based on performance outcomes?",
          "Which operational learnings should be documented for future marketing strategies?"
        ]
      }
    ]
  },
  "Exec": {
    emoji: "👔",
    description: "Executive leadership and strategic oversight",
    jobs: [
      {
        name: "Strategic oversight",
        generalPrompts: [
          "Give me a high-level health check of Azure's marketing performance this year.",
          "What strategic bets are paying off vs underperforming?",
          "What should leadership be most concerned about?",
          "What is the overall health of Azure's marketing and demand efforts this quarter?",
          "What strategic bets are clearly paying off vs underperforming?"
        ],
        trackPrompts: [
          "Give a quarterly health summary for Azure using BlueOcean Index, Awareness, Earned Engagement, Website Traffic, and Trust.",
          "Which changes in Brand Distinctiveness and Message Consistency most strongly explain performance shifts this quarter?",
          "How does Azure's performance compare to competitors across Awareness, Distinctiveness, and Trust over the last 90 days?",
          "What early warning signals appear in Search Analytics, Social Engagement, or Sentiment that leadership should monitor?",
          "Which BlueOcean metrics matter most for evaluating long-term brand health vs short-term performance?"
        ]
      },
      {
        name: "Decision support",
        generalPrompts: [
          "What data-backed recommendations would improve outcomes fastest?",
          "Where should we invest or pull back?",
          "What competitive threats require action?",
          "What data-backed recommendations would most improve outcomes in the next quarter?",
          "Where should we invest more, maintain, or pull back?"
        ],
        trackPrompts: [
          "Based on recent trends, where should leadership increase or decrease investment across Paid Media, Owned Media, and Earned Engagement?",
          "Which channels show diminishing returns where Paid Media Spend increased but Website Engagement or Post Engagement Rate declined?",
          "What tradeoffs should leadership consider based on Growth Indicators and Revenue proxies?",
          "Which strategic decisions can be made confidently based on current BlueOcean data, and which require more evidence?",
          "What data-backed recommendations would most improve outcomes next quarter?"
        ]
      },
      {
        name: "Storytelling",
        generalPrompts: [
          "Summarize Azure's marketing story for executive or board audiences.",
          "What proof points demonstrate impact?",
          "What narrative should guide the next planning cycle?",
          "What is the clearest narrative explaining Azure's performance this quarter?",
          "What proof points best demonstrate impact to senior stakeholders?"
        ],
        trackPrompts: [
          "Create an executive narrative explaining performance using Awareness, Distinctiveness, Consistency, Impact, and Trust trends.",
          "Which proof points from Search Analytics, Website Engagement, and Earned Engagement best demonstrate impact?",
          "How has News Sentiment and Audience Review Sentiment shaped brand perception this quarter?",
          "Which wins or risks should be highlighted in board-level communications?",
          "What story should guide the next planning cycle based on BlueOcean metrics?"
        ]
      }
    ]
  },
  "ABM": {
    emoji: "🎯",
    description: "Account-Based Marketing \u2014 1:1 and 1:few programs",
    jobs: [
      {
        name: "Align with marketing strategy",
        generalPrompts: [
          "How well are ABM target accounts aligned with marketing strategy priorities?",
          "Which clusters show the strongest engagement signals?",
          "Where is overlap or conflict with broader campaigns?",
          "How well do ABM target accounts align with the priority segments and industries defined in the current marketing strategy?",
          "Compare engagement levels between ABM-targeted accounts and non-ABM accounts over the last quarter."
        ],
        trackPrompts: [
          "Compare Awareness, Website Traffic, and Earned Engagement for ABM-targeted accounts vs non-ABM accounts over the last 2 quarters.",
          "Analyze Brand Theme Distinction, Message Consistency, and Message Alignment for ABM accounts compared to the overall market.",
          "Which ABM accounts show the strongest combination of Organic Search Traffic (Branded) and Website Engagement?",
          "Identify ABM accounts where Paid Media Spend is high but Website Engagement and Post Engagement Rate are low.",
          "Based on Growth Indicators and Earned Engagement, which ABM accounts should be reprioritized?"
        ]
      },
      {
        name: "Execute 1:1 / 1:few",
        generalPrompts: [
          "Which ABM programs are driving meaningful engagement across accounts?",
          "What content or messages resonate most with target accounts?",
          "Which channels perform best for ABM?",
          "Which 1:1 and 1:few ABM programs drove the highest engagement in the past 90 days?",
          "Compare channel effectiveness for ABM (email, web, paid, events)."
        ],
        trackPrompts: [
          "For ABM campaigns in the last 90 days, which accounts drove the highest Post Engagement Rate, Website Traffic, and Branded Search Traffic?",
          "Compare LinkedIn Post Engagement Rate and Post Sharing Rate for ABM content vs non-ABM content.",
          "Which ABM accounts show increasing Audience Review Sentiment or News Sentiment following campaign activation?",
          "Analyze ABM accounts where Paid Media increased but Website Engagement declined.",
          "Which ABM programs show the strongest correlation between Message Consistency and Earned Engagement?"
        ]
      },
      {
        name: "Feed insights back",
        generalPrompts: [
          "What ABM learnings should inform broader marketing strategy?",
          "Where should messaging or targeting be refined?",
          "What signals suggest expansion or pullback?",
          "What behavioral or engagement patterns from ABM accounts should inform broader marketing strategy?",
          "Which ABM insights contradict current marketing strategy assumptions?"
        ],
        trackPrompts: [
          "Summarize the top ABM-specific performance differences across Awareness, Distinctiveness, and Trust vs the broader marketing strategy audience.",
          "Which ABM account behaviors contradict current marketing strategy assumptions based on Search Analytics and Website Engagement?",
          "Identify recurring ABM messaging themes that outperform on Brand Theme Distinction and Post Engagement Rate.",
          "Where do ABM accounts show early warning signals based on declining Message Alignment?",
          "What ABM insights from the last quarter should inform next-cycle marketing strategy targeting decisions?"
        ]
      }
    ]
  },
  "S&O: CRMI": {
    emoji: "🔬",
    description: "Customer Research & Market Intelligence",
    jobs: [
      {
        name: "Surface insights",
        generalPrompts: [
          "What customer and market signals should inform Azure's strategy?",
          "Where do customer perceptions differ from Azure's intended positioning?",
          "What emerging trends should Azure respond to?",
          "What are the most important customer insights from the last quarter?",
          "How do customer needs vary by segment or persona?"
        ],
        trackPrompts: [
          "What does Audience Review Sentiment and News Sentiment reveal about customer perception of Azure?",
          "How does customer sentiment differ across product lines or solutions based on Review Sentiment?",
          "What Search Analytics trends suggest shifts in customer intent or interest?",
          "Which competitor themes are gaining traction based on Audience Theme Distinction?",
          "What customer insights should be prioritized for the next marketing strategy planning cycle?"
        ]
      },
      {
        name: "Validate positioning",
        generalPrompts: [
          "How well does Azure's positioning resonate with target audiences?",
          "Where is positioning weak or undifferentiated?",
          "What competitive threats exist to Azure's positioning?",
          "How do customers perceive Azure vs competitors?",
          "What positioning adjustments would strengthen market position?"
        ],
        trackPrompts: [
          "How does Brand Theme Distinction and Brand Personality Distinction compare to competitors?",
          "Where does Azure's positioning show weakness based on Audience Theme Distinction?",
          "What Message Alignment gaps indicate positioning inconsistency?",
          "How has Trust score changed relative to positioning shifts?",
          "What positioning validation should inform the next messaging update?"
        ]
      },
      {
        name: "Inform strategy",
        generalPrompts: [
          "What research insights should shape Azure's go-to-market strategy?",
          "Where do market opportunities exist based on customer research?",
          "What strategic risks are visible from market intelligence?",
          "How should customer insights influence product and marketing priorities?",
          "What market intelligence gaps need to be addressed?"
        ],
        trackPrompts: [
          "What market signals from Awareness, Search Analytics, and Sentiment should shape strategic priorities?",
          "Which customer segments show the strongest Growth Indicators and engagement signals?",
          "What competitive intelligence suggests strategic threats or opportunities?",
          "How should customer research inform marketing strategy priorities for the next cycle?",
          "What strategic assumptions should be tested based on market intelligence?"
        ]
      }
    ]
  },
  "CX/Digital Strategist": {
    emoji: "🌐",
    description: "Customer experience and digital journey optimization",
    jobs: [
      {
        name: "Map customer journey",
        generalPrompts: [
          "How does Azure's customer journey perform across digital touchpoints?",
          "Where are the biggest friction points in the customer experience?",
          "How do different customer segments experience the journey differently?",
          "What journey stages show the highest drop-off?",
          "Where can digital experience improvements have the biggest impact?"
        ],
        trackPrompts: [
          "How does Website Engagement (Visit Duration, Pages per Visit, Bounce Rate) vary across journey stages?",
          "Which touchpoints show the strongest correlation between engagement and downstream conversion?",
          "Where does Message Consistency break down across the digital customer journey?",
          "How does Search Analytics (Branded vs Non-Branded) indicate journey stage intent?",
          "What journey optimizations would most improve Website Engagement and conversion?"
        ]
      },
      {
        name: "Optimize digital experience",
        generalPrompts: [
          "What digital experience improvements would have the highest impact?",
          "How does Azure's digital experience compare to competitors?",
          "Where are UX or content gaps affecting engagement?",
          "What A/B tests should be prioritized?",
          "How can personalization improve the digital experience?"
        ],
        trackPrompts: [
          "Which pages or experiences show high traffic but low Website Engagement?",
          "How does digital experience impact Brand Distinctiveness and Trust?",
          "What content or UX changes correlate with improved engagement metrics?",
          "Which digital optimizations would most improve Post Engagement Rate and Sharing?",
          "What digital experience improvements should be prioritized in the next sprint?"
        ]
      },
      {
        name: "Drive engagement",
        generalPrompts: [
          "How can Azure increase engagement across digital channels?",
          "What content or features drive the highest engagement?",
          "Where are engagement opportunities being missed?",
          "How do engagement patterns differ by channel or segment?",
          "What engagement improvements would support conversion goals?"
        ],
        trackPrompts: [
          "Which digital channels drive the highest Post Engagement Rate and Website Engagement?",
          "How does engagement quality (Visit Duration, Sharing Rate) correlate with conversion?",
          "What content themes drive the strongest cross-channel engagement?",
          "Where does engagement drop off between channels or touchpoints?",
          "What engagement optimizations should be tested next?"
        ]
      }
    ]
  },
  "DSE": {
    emoji: "🛠\uFE0F",
    description: "Digital Solutions Engineering",
    jobs: [
      {
        name: "Enable technical solutions",
        generalPrompts: [
          "What technical solutions would improve marketing performance?",
          "Where are technical limitations affecting campaign execution?",
          "What integrations would enhance measurement capabilities?",
          "How can automation improve marketing efficiency?",
          "What technical debt should be addressed?"
        ],
        trackPrompts: [
          "What data integration gaps are limiting visibility into Website Engagement or conversion?",
          "How can technical solutions improve Message Consistency tracking?",
          "What automation would enhance real-time performance monitoring?",
          "Which technical improvements would most impact data quality in Track?",
          "What technical priorities should inform the next development sprint?"
        ]
      },
      {
        name: "Support measurement",
        generalPrompts: [
          "How can measurement infrastructure be improved?",
          "What data gaps are affecting performance visibility?",
          "Where are attribution challenges limiting optimization?",
          "What measurement improvements would support better decision-making?",
          "How can data quality be enhanced?"
        ],
        trackPrompts: [
          "What data quality issues are affecting accuracy of BlueOcean metrics?",
          "How can integration with Track be improved for better measurement?",
          "What attribution gaps are limiting understanding of channel impact?",
          "Which measurement improvements would most enhance marketing strategy reporting?",
          "What technical solutions would improve data freshness and accuracy?"
        ]
      },
      {
        name: "Optimize infrastructure",
        generalPrompts: [
          "What infrastructure improvements would enhance marketing capabilities?",
          "Where are performance bottlenecks in the marketing tech stack?",
          "How can the tech stack be optimized for efficiency?",
          "What infrastructure investments should be prioritized?",
          "How can scalability be improved?"
        ],
        trackPrompts: [
          "What infrastructure changes would improve real-time access to BlueOcean data?",
          "How can data pipeline efficiency be improved for faster reporting?",
          "What technical optimizations would enhance campaign execution speed?",
          "Which infrastructure investments would most support marketing strategy goals?",
          "What technical roadmap should guide the next quarter?"
        ]
      }
    ]
  },
  "Events": {
    emoji: "🎪",
    description: "Event marketing and experiential programs",
    jobs: [
      {
        name: "Plan events",
        generalPrompts: [
          "What event strategy would best support Azure's marketing strategy goals?",
          "Which event types drive the highest engagement and ROI?",
          "How should events be integrated with other marketing channels?",
          "What event themes resonate most with target audiences?",
          "Where are event opportunities being missed?"
        ],
        trackPrompts: [
          "How do events correlate with changes in Awareness and Earned Engagement?",
          "Which event themes show the strongest alignment with Brand Theme Distinction?",
          "How does event activity impact Website Traffic and Search Analytics in the weeks following?",
          "What event investments show the strongest correlation with Growth Indicators?",
          "Which events should be prioritized based on historical performance data?"
        ]
      },
      {
        name: "Execute events",
        generalPrompts: [
          "How can event execution be optimized for maximum impact?",
          "What content and messaging should anchor event experiences?",
          "How should events be amplified across channels?",
          "What event logistics improvements would enhance attendee experience?",
          "How can events better support lead generation goals?"
        ],
        trackPrompts: [
          "How does event messaging align with overall Message Consistency and Brand Personality?",
          "Which event amplification tactics drive the highest Social Engagement and Sharing Rate?",
          "How do event-related content pieces perform on Post Engagement Rate?",
          "What event execution improvements would most impact Earned Engagement?",
          "Which event follow-up strategies show the strongest conversion correlation?"
        ]
      },
      {
        name: "Measure impact",
        generalPrompts: [
          "How should event ROI be measured and reported?",
          "What event metrics best demonstrate business impact?",
          "How do events contribute to pipeline and revenue?",
          "What event performance trends should inform future planning?",
          "How can event measurement be improved?"
        ],
        trackPrompts: [
          "What is the event impact on Awareness, Earned Engagement, and Website Traffic in the 30 days post-event?",
          "How do event-sourced leads compare on engagement quality metrics?",
          "Which event metrics should be included in ROB reporting?",
          "What event performance patterns should inform next-cycle planning?",
          "How can event attribution be improved using BlueOcean data?"
        ]
      }
    ]
  },
  "Industry": {
    emoji: "🏭",
    description: "Industry and vertical marketing",
    jobs: [
      {
        name: "Develop industry strategy",
        generalPrompts: [
          "Which industries show the strongest growth potential for Azure?",
          "How does Azure's positioning vary by industry vertical?",
          "What industry-specific messaging resonates most?",
          "Where are industry marketing gaps affecting pipeline?",
          "What industry trends should inform strategy?"
        ],
        trackPrompts: [
          "How does Awareness and Earned Engagement vary by industry vertical?",
          "Which industries show the strongest Brand Theme Distinction and Message Alignment?",
          "What industry-specific Search Analytics trends indicate growth opportunities?",
          "How does competitor performance differ by industry based on BlueOcean metrics?",
          "Which industries should be prioritized based on Growth Indicators?"
        ]
      },
      {
        name: "Execute industry programs",
        generalPrompts: [
          "How should industry-specific campaigns be structured?",
          "What content and messaging works best by industry?",
          "How can industry programs be scaled efficiently?",
          "What channels work best for industry-specific audiences?",
          "How should industry programs integrate with broader campaigns?"
        ],
        trackPrompts: [
          "Which industry campaigns drive the highest Post Engagement Rate and Website Engagement?",
          "How does Message Consistency perform within industry-specific content?",
          "Which industry themes show the strongest correlation with downstream engagement?",
          "What industry campaign optimizations would most improve performance?",
          "How should industry programs be adjusted based on recent performance data?"
        ]
      },
      {
        name: "Report industry performance",
        generalPrompts: [
          "How should industry marketing performance be measured and reported?",
          "What industry metrics best demonstrate business impact?",
          "How do industry programs contribute to overall marketing strategy goals?",
          "What industry insights should inform broader strategy?",
          "How can industry reporting be improved?"
        ],
        trackPrompts: [
          "Create an industry performance summary using Awareness, Engagement, and Trust by vertical.",
          "Which industries show the strongest improvement in BlueOcean metrics this quarter?",
          "What industry-specific insights should be escalated to leadership?",
          "How do industry performance trends compare to marketing strategy targets?",
          "What industry learnings should inform next-cycle planning?"
        ]
      }
    ]
  },
  "MRC": {
    emoji: "📰",
    description: "Media Relations & Communications",
    jobs: [
      {
        name: "Manage media relations",
        generalPrompts: [
          "How is Azure being covered in earned media?",
          "What media opportunities should be prioritized?",
          "How does media coverage compare to competitors?",
          "What messaging resonates most with media?",
          "Where are media relations gaps affecting awareness?"
        ],
        trackPrompts: [
          "How does News Sentiment trend over time for Azure vs competitors?",
          "Which media themes drive the highest Earned Engagement?",
          "How does media coverage correlate with changes in Awareness and Trust?",
          "What media topics show the strongest positive vs negative sentiment?",
          "Which media relations priorities should be escalated based on sentiment trends?"
        ]
      },
      {
        name: "Develop communications",
        generalPrompts: [
          "What communications strategy would best support Azure's goals?",
          "How should key messages be adapted for different audiences?",
          "What communications gaps need to be addressed?",
          "How can communications better support marketing strategy objectives?",
          "What thought leadership opportunities exist?"
        ],
        trackPrompts: [
          "How does Brand Personality Distinction and Message Alignment perform in earned media?",
          "Which communications themes drive the strongest Post Engagement Rate and Sharing?",
          "How does communications consistency impact Trust score over time?",
          "What messaging adjustments would improve media sentiment?",
          "Which communications investments show the strongest correlation with Awareness growth?"
        ]
      },
      {
        name: "Measure PR impact",
        generalPrompts: [
          "How should PR and communications impact be measured?",
          "What metrics best demonstrate PR value?",
          "How does PR contribute to overall marketing performance?",
          "What PR insights should inform strategy?",
          "How can PR measurement be improved?"
        ],
        trackPrompts: [
          "What is the correlation between media coverage and changes in Awareness, Earned Engagement, and Trust?",
          "How does PR activity impact Search Analytics (Branded search volume)?",
          "Which PR metrics should be included in ROB reporting?",
          "What media coverage patterns predict future performance?",
          "How can PR attribution be strengthened using BlueOcean data?"
        ]
      }
    ]
  },
  "Partner": {
    emoji: "🤝",
    description: "Partner and alliance marketing",
    jobs: [
      {
        name: "Develop partner strategy",
        generalPrompts: [
          "Which partners are most important to Azure's growth?",
          "How should partner marketing be prioritized?",
          "What partner opportunities are being missed?",
          "How do partner programs perform relative to investment?",
          "What partner strategy changes would improve results?"
        ],
        trackPrompts: [
          "How does co-marketing with partners impact Awareness and Earned Engagement?",
          "Which partner programs show the strongest correlation with Growth Indicators?",
          "How does partner content perform on Message Alignment and Brand Distinctiveness?",
          "What partner-related Search Analytics trends indicate opportunity?",
          "Which partner investments should be prioritized based on performance data?"
        ]
      },
      {
        name: "Execute partner programs",
        generalPrompts: [
          "How can partner program execution be optimized?",
          "What content and messaging works best for partner audiences?",
          "How should partner programs be integrated with other channels?",
          "What partner enablement improvements would help?",
          "How can partner marketing be scaled efficiently?"
        ],
        trackPrompts: [
          "Which partner campaigns drive the highest Post Engagement Rate and Website Traffic?",
          "How does partner content consistency compare to overall Message Consistency?",
          "What partner program optimizations would most improve engagement metrics?",
          "Which partner channels show the strongest performance?",
          "How should partner programs be adjusted based on recent data?"
        ]
      },
      {
        name: "Measure partner impact",
        generalPrompts: [
          "How should partner marketing ROI be measured?",
          "What metrics best demonstrate partner program value?",
          "How do partner programs contribute to pipeline?",
          "What partner insights should inform strategy?",
          "How can partner measurement be improved?"
        ],
        trackPrompts: [
          "What is the partner program impact on Awareness, Engagement, and Traffic?",
          "How do partner-sourced leads compare on engagement quality?",
          "Which partner metrics should be included in ROB reporting?",
          "What partner performance trends should inform future planning?",
          "How can partner attribution be improved?"
        ]
      }
    ]
  },
  "Global Segment Team": {
    emoji: "🌍",
    description: "Global segment strategy and execution",
    jobs: [
      {
        name: "Define segment strategy",
        generalPrompts: [
          "Which customer segments offer the highest growth potential for Azure?",
          "How should segment priorities be determined?",
          "What segment-specific strategies would improve performance?",
          "Where are segment marketing gaps affecting results?",
          "What segment trends should inform planning?"
        ],
        trackPrompts: [
          "How does Awareness and Earned Engagement vary by customer segment?",
          "Which segments show the strongest Growth Indicators and conversion signals?",
          "What segment-specific Search Analytics trends indicate opportunity?",
          "How does Brand Distinctiveness and Message Alignment perform by segment?",
          "Which segments should be prioritized based on BlueOcean performance data?"
        ]
      },
      {
        name: "Execute segment programs",
        generalPrompts: [
          "How should segment-specific campaigns be structured?",
          "What messaging and content resonates by segment?",
          "How can segment programs be scaled efficiently?",
          "What channels work best for specific segments?",
          "How should segment programs integrate with broader campaigns?"
        ],
        trackPrompts: [
          "Which segment campaigns drive the highest Post Engagement Rate and Website Engagement?",
          "How does Message Consistency perform within segment-specific content?",
          "What segment campaign optimizations would most improve performance?",
          "Which segment themes show the strongest correlation with engagement?",
          "How should segment programs be adjusted based on recent data?"
        ]
      },
      {
        name: "Report segment performance",
        generalPrompts: [
          "How should segment marketing performance be measured?",
          "What segment metrics best demonstrate business impact?",
          "How do segment programs contribute to marketing strategy goals?",
          "What segment insights should inform broader strategy?",
          "How can segment reporting be improved?"
        ],
        trackPrompts: [
          "Create a segment performance summary using Awareness, Engagement, and Trust by segment.",
          "Which segments show the strongest improvement this quarter?",
          "What segment-specific insights should be escalated to leadership?",
          "How do segment performance trends compare to targets?",
          "What segment learnings should inform next-cycle planning?"
        ]
      }
    ]
  },
  "S&O: SOCS": {
    emoji: "📈",
    description: "Strategy & Operations - Sales Operations & Customer Success",
    jobs: [
      {
        name: "Align sales and marketing",
        generalPrompts: [
          "How well are sales and marketing aligned on priorities?",
          "Where are handoff gaps between marketing and sales?",
          "What insights should marketing share with sales?",
          "How can marketing better support sales goals?",
          "What alignment improvements would increase pipeline?"
        ],
        trackPrompts: [
          "How do marketing-sourced leads perform on engagement quality vs other sources?",
          "Which marketing activities correlate most strongly with Growth Indicators and revenue?",
          "Where do Message Consistency gaps between marketing and sales create friction?",
          "What marketing insights should be prioritized for sales enablement?",
          "How can marketing-sales alignment be improved based on performance data?"
        ]
      },
      {
        name: "Support customer success",
        generalPrompts: [
          "How can marketing better support customer retention and expansion?",
          "What content and messaging resonates with existing customers?",
          "Where are customer marketing gaps affecting retention?",
          "How do customers perceive Azure post-sale?",
          "What customer success opportunities is marketing missing?"
        ],
        trackPrompts: [
          "How does customer sentiment (Review Sentiment) compare to prospect sentiment?",
          "Which content themes resonate most with existing customers based on engagement?",
          "How does customer engagement with marketing content correlate with retention?",
          "What messaging improvements would strengthen customer relationships?",
          "Which customer marketing investments show the strongest correlation with expansion?"
        ]
      },
      {
        name: "Optimize operations",
        generalPrompts: [
          "Where are operational inefficiencies affecting marketing-sales performance?",
          "What process improvements would reduce friction?",
          "How can data and insights flow more effectively?",
          "What operational changes would improve results?",
          "Where should operations investments be prioritized?"
        ],
        trackPrompts: [
          "What operational metrics correlate with improved marketing performance?",
          "Where do process gaps create delays in acting on BlueOcean insights?",
          "What operational improvements would speed time-to-impact?",
          "How can data quality and freshness be improved for better decisions?",
          "Which operational changes should be prioritized for the next quarter?"
        ]
      }
    ]
  },
  "Market Research Manager": {
    emoji: "🔍",
    description: "Market intelligence, competitive analysis, and research insights",
    jobs: [
      {
        name: "Conduct competitive analysis",
        generalPrompts: [
          "What are the key competitive threats to Azure in the cloud/AI market right now?",
          "How does Azure's messaging compare to top competitors across key themes?",
          "Which competitors are gaining or losing share of voice in our category?",
          "What positioning gaps exist that Azure could own?",
          "Summarize competitive movements over the past quarter that should inform our strategy."
        ],
        trackPrompts: [
          "Compare Azure's Awareness Index and Brand Distinctiveness to top 3 competitors over the past 6 months.",
          "Which competitors are outperforming on Message Alignment or Trust metrics?",
          "What themes show the highest competitive differentiation opportunity based on Brand Theme Distinction?",
          "How has competitor Share of Voice shifted in Paid, Owned, and Earned channels?",
          "Which competitor messaging themes are resonating most based on Earned Engagement?"
        ]
      },
      {
        name: "Track market trends",
        generalPrompts: [
          "What emerging themes or topics are gaining traction in our market?",
          "How is customer sentiment shifting in the cloud/AI space?",
          "What market signals should inform upcoming campaign planning?",
          "Which audience segments are showing increased engagement with our category?",
          "What external factors are influencing brand perception right now?"
        ],
        trackPrompts: [
          "What Search Analytics trends indicate shifting customer interest or intent?",
          "Which themes show rising engagement across Social Platforms over the past 90 days?",
          "How has overall category Awareness changed and what's driving it?",
          "What sentiment shifts are visible in Reviews & Ratings or Earned media?",
          "Which Growth Indicators suggest emerging opportunities or threats?"
        ]
      },
      {
        name: "Deliver research insights",
        generalPrompts: [
          "Create an executive summary of market dynamics suitable for leadership review.",
          "What are the 3 most actionable insights from recent market data?",
          "How should research findings influence our messaging strategy?",
          "What assumptions should marketing teams validate based on current data?",
          "Summarize key findings in a format suitable for cross-functional sharing."
        ],
        trackPrompts: [
          "Create a research brief using Awareness, Competitive Analysis, and Search Analytics data.",
          "Which BlueOcean metrics best support or challenge our current market assumptions?",
          "What data points should be highlighted for the next strategy review?",
          "How can Track data complement primary research findings?",
          "What quarterly trends should be communicated to product and marketing teams?"
        ]
      }
    ]
  },
  "Integrated Marketing Director": {
    emoji: "🎯",
    description: "Cross-channel campaign orchestration and strategic alignment",
    jobs: [
      {
        name: "Orchestrate integrated campaigns",
        generalPrompts: [
          "How are our campaigns performing across Paid, Owned, and Earned channels?",
          "Where are there gaps or inconsistencies in our cross-channel messaging?",
          "Which campaign elements are driving the strongest results by channel?",
          "What optimizations would improve overall campaign integration?",
          "How should we allocate resources across channels based on performance?"
        ],
        trackPrompts: [
          "Compare performance across Paid Media Index, Owned Media Index, and Earned Engagement for active campaigns.",
          "Where does Message Consistency break down across channels?",
          "Which channels show the strongest lift in Awareness and Website Traffic?",
          "How does channel mix impact overall Brand Distinctiveness?",
          "What channel-level optimizations would most improve integrated campaign performance?"
        ]
      },
      {
        name: "Drive cross-functional alignment",
        generalPrompts: [
          "Create a summary of campaign performance suitable for cross-team alignment.",
          "Where are teams misaligned on messaging or priorities?",
          "What shared goals should guide the next planning cycle?",
          "How can we improve handoffs between campaign, content, and product marketing?",
          "What metrics should all teams be tracking together?"
        ],
        trackPrompts: [
          "What does Message Alignment data reveal about cross-team consistency?",
          "Which metrics indicate breakdown between planning and execution?",
          "How aligned are Brand Theme execution across different workstreams?",
          "What performance gaps suggest coordination issues between teams?",
          "Create a cross-functional scorecard using Track's key metrics."
        ]
      },
      {
        name: "Measure and report impact",
        generalPrompts: [
          "What's the overall impact of our integrated marketing efforts this quarter?",
          "Which campaigns delivered the strongest business results?",
          "How should we communicate marketing performance to leadership?",
          "What learnings should carry forward into next quarter's planning?",
          "Where should we increase or decrease investment based on results?"
        ],
        trackPrompts: [
          "Create an integrated marketing scorecard using Awareness, Engagement, Traffic, and Trust metrics.",
          "Which campaigns show the strongest correlation between spend and Growth Indicators?",
          "How has overall Brand Health changed over the measurement period?",
          "What metrics best demonstrate integrated marketing impact vs. channel-specific activity?",
          "Summarize quarterly performance with recommendations for leadership review."
        ]
      }
    ]
  },
  "Product Marketing Manager": {
    emoji: "📦",
    description: "Product positioning, messaging, and go-to-market strategy",
    jobs: [
      {
        name: "Develop product positioning",
        generalPrompts: [
          "How is [PRODUCT] currently perceived relative to competitors?",
          "What messaging themes resonate most with our target audience?",
          "Where are the gaps between our intended positioning and market perception?",
          "What proof points or themes should we emphasize in positioning?",
          "How should positioning evolve based on market dynamics?"
        ],
        trackPrompts: [
          "How does [PRODUCT] Brand Distinctiveness compare to key competitors?",
          "Which messaging themes show the highest Brand Theme Distinction?",
          "What does Search Analytics reveal about customer intent and perception?",
          "How aligned is our messaging across channels based on Message Consistency?",
          "What Earned Engagement patterns indicate positioning effectiveness?"
        ]
      },
      {
        name: "Support go-to-market launches",
        generalPrompts: [
          "What market conditions should inform our launch strategy?",
          "How are competitors positioned in the space we're entering?",
          "What audience segments should we prioritize for launch?",
          "What messaging will differentiate us at launch?",
          "How should we measure launch success?"
        ],
        trackPrompts: [
          "What baseline Awareness and Share of Voice metrics should we track pre-launch?",
          "Which competitor weaknesses represent launch opportunities based on Track data?",
          "What themes show whitespace based on Brand Theme Distinction analysis?",
          "How should we set targets for post-launch Awareness and Engagement lift?",
          "What Search Analytics trends indicate market readiness for our launch?"
        ]
      },
      {
        name: "Enable sales and partners",
        generalPrompts: [
          "What competitive insights should sales teams know right now?",
          "How can we better arm sales with proof points and differentiators?",
          "What market trends should inform sales conversations?",
          "Where are we winning or losing against competitors in the field?",
          "What customer objections can we address with data?"
        ],
        trackPrompts: [
          "Create a competitive battlecard using Brand Distinctiveness and Message Alignment data.",
          "What Trust and Sentiment trends should inform sales conversations?",
          "Which competitor weaknesses are most actionable for sales based on Track metrics?",
          "How does our Awareness compare to competitors in key segments?",
          "What Earned Engagement proof points demonstrate customer validation?"
        ]
      }
    ]
  },
  "Project 1212": {
    emoji: "🔬",
    description: "Azure competitive intelligence prompts designed for the Project 1212 pilot",
    jobs: [
      {
        name: "Competitive Positioning",
        generalPrompts: [],
        trackPrompts: [
          "Evaluate how AWS and GCP are positioning their cloud + AI platforms to enterprise TDMs across paid media, organic content, product messaging, and event narratives. Compare against Azure's current 'Intelligent Cloud Platform' positioning.",
          "Produce a competitive positioning map for the 'Migrate & Modernize Your Estate' solution play: what claims are AWS and GCP making? Where is Azure differentiated? Where are competitors silent?",
          "Analyze how AWS and GCP are targeting BDMs with industry-specific messaging in financial services, healthcare, and manufacturing. Identify where Azure's industry relevance narrative can be sharpened.",
          "Run a side-by-side comparison across three Azure Conversation pillars (AI platform, trusted cloud, innovation at scale) vs. equivalent AWS/GCP narratives. Identify where Azure's messaging is unique, commoditized, or losing ground."
        ]
      },
      {
        name: "White Space Discovery",
        generalPrompts: [],
        trackPrompts: [
          "Analyze the 'Innovate with Azure AI Apps and Agents' solution play: where are AWS and GCP investing messaging heavily, and where are content territories that neither competitor is addressing? Identify 3–5 specific angles Azure could own.",
          "Surface audience-specific white space for the SMB/e-Commerce segment: what topics and concerns are underserved by all three cloud providers? What content would drive new customer acquisition for Azure in this segment?",
          "Map the content landscape for 'responsible AI' and 'security and trust' messaging. Where is Azure's 'build trust with end-to-end security and responsible AI' narrative differentiated vs. AWS and GCP? Where is it underdeveloped?",
          "Run a channel-specific gap analysis: across paid search, paid social, organic content, and event messaging, where are competitors absent or weak for specific solution plays? Identify opportunities for the foundational marketing engine."
        ]
      },
      {
        name: "Audience-Tailored Messaging",
        generalPrompts: [],
        trackPrompts: [
          "Generate differentiated messaging for the Azure AI platform story targeted at two distinct audiences: (a) enterprise CTO/CIOs and (b) developers/IT Pros. Each should have distinct value propositions, proof points, and tone — tested against AWS and GCP.",
          "Recommend a content strategy for winning developer mindshare on the 'Innovate with Azure AI Apps and Agents' play. What topics, formats, and channels should Azure prioritize? How should messaging differ between acquisition vs. re-engagement (per MCEM)?",
          "Create BDM-specific messaging for three industries (financial services, healthcare, manufacturing). Each should include competitive positioning vs. AWS and GCP's industry narratives.",
          "Evaluate Azure's current ABM solution play messaging for the 'Migrate & Modernize' play and recommend refinements based on competitive analysis. Are Azure's claims differentiated? Where is messaging commoditized vs. AWS and GCP?"
        ]
      },
      {
        name: "Speed-to-Insight",
        generalPrompts: [],
        trackPrompts: [
          "TIMED EXERCISE: Select a real competitive research request that recently took the team weeks. Run the identical brief through Spark. Record wall-clock time from prompt to usable deliverable. Have the PMM who owned the original request evaluate quality parity.",
          "SPRINT SCENARIO: 'We need a competitive positioning brief for the Azure AI Foundry monthly moment launching in 48 hours. How does our messaging compare to AWS Bedrock and GCP Vertex AI?' Measure ability to deliver under time pressure.",
          "REFRESH SCENARIO: Take a competitive analysis Spark produced early in the pilot and ask for an updated version. Measure time to refresh and assess whether the update captures genuinely new competitive developments.",
          "MULTI-STEP WORKFLOW: Run a complete end-to-end sequence — competitive landscape (UC1) → white space identification (UC2) → audience-tailored messaging (UC3). Track cumulative time and evaluate whether outputs build on each other coherently."
        ]
      }
    ]
  }
};
