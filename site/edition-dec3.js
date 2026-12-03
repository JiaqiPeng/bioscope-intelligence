// December 3 edition; supplied December 2 publication dates preserved.
Object.assign(sources,{
  "dec3treasury": {
    "publisher": "U.S. Treasury",
    "title": "Outbound Investment Security Program",
    "url": "https://home.treasury.gov/policy-issues/international/outbound-investment-program",
    "date": null,
    "kind": "Official program information",
    "accessed": "2026-12-03"
  },
  "dec3proposal": {
    "publisher": "Federal Register / Treasury",
    "title": "Proposed COINS Act implementing regulations, 31 CFR Parts 850 and 851",
    "url": "https://www.govinfo.gov/content/pkg/FR-2026-10-26/html/2026-21786.htm",
    "date": "2026-10-26",
    "kind": "Proposed rule; not effective biotechnology restrictions",
    "accessed": "2026-12-03"
  },
  "dec3reuters": {
    "publisher": "Reuters",
    "title": "Proposed U.S. curbs force rethink of China biotech deals",
    "url": "https://www.reuters.com/legal/litigation/proposed-us-curbs-force-rethink-china-biotech-deals-2026-12-03/",
    "date": "2026-12-03",
    "kind": "Independent reporting",
    "accessed": "2026-12-03"
  },
  "dec3sidley": {
    "publisher": "Sidley Austin",
    "title": "Treasury proposes to prohibit U.S. investment in Chinese biotech: implications for licensing",
    "url": "https://www.sidley.com/en/insights/newsupdates/2026/10/treasury-proposes-to-prohibit-us-investment-in-chinese-biotech-what-it-means-for-china-licensing",
    "date": "2026-10-28",
    "kind": "Legal interpretation of proposed rules",
    "accessed": "2026-12-03"
  },
  "dec3arnold": {
    "publisher": "Arnold & Porter / Legal 500",
    "title": "U.S. Treasury and China MOFCOM propose restrictions on biotechnology transactions",
    "url": "https://www.legal500.com/intelligence/united-states/food-drugs-healthcare-life-sciences/us-treasury-department-and-chinas-mofcom-propose-restrictions-on-biotechnology-transactions",
    "date": "2026-11-13",
    "kind": "Legal analysis; separate U.S. and Chinese proposals",
    "accessed": "2026-12-03"
  },
  "dec2argenx": {
    "publisher": "argenx / SEC",
    "title": "Positive topline results from Phase 3 EMPASSION in multifocal motor neuropathy",
    "url": "https://www.sec.gov/Archives/edgar/data/1697862/000110465926133612/tm2631030d1_ex99-1.htm",
    "date": "2026-12-02",
    "kind": "Company clinical announcement / SEC exhibit",
    "accessed": "2026-12-03"
  },
  "dec2empassion": {
    "publisher": "ClinicalTrials.gov",
    "title": "EMPASSION (NCT06742190)",
    "url": "https://clinicaltrials.gov/study/NCT06742190",
    "date": null,
    "kind": "Trial registry / design reference",
    "accessed": "2026-12-03"
  },
  "dec2genesis": {
    "publisher": "Genesis Molecular AI / GlobeNewswire",
    "title": "Genesis expands strategic collaboration with Gilead Sciences",
    "url": "https://www.globenewswire.com/news-release/2026/12/02/3413837/0/en/genesis-molecular-ai-expands-strategic-collaboration-with-gilead-sciences-to-advance-ai-driven-drug-discovery.html",
    "date": "2026-12-02",
    "kind": "Company collaboration announcement",
    "accessed": "2026-12-03"
  },
  "dec2genesis2024": {
    "publisher": "Gilead Sciences",
    "title": "Gilead and Genesis Therapeutics announce strategic collaboration",
    "url": "https://www.gilead.com/news/news-details/2024/gilead-and-genesis-therapeutics-announce-strategic-collaboration-to-discover-and-develop-novel-therapies",
    "date": null,
    "kind": "Original collaboration announcement; historical terms",
    "accessed": "2026-12-03"
  }
});
companies.push(...[
  {
    "id": "argenx",
    "name": "argenx",
    "full": "argenx SE",
    "country": "Netherlands",
    "hq": "Amsterdam, Netherlands",
    "ticker": "ARGX · Nasdaq / Euronext",
    "focus": "Immunology · Neurology",
    "areas": [
      "Immunology",
      "Neurology"
    ],
    "technologies": [
      "Antibody"
    ],
    "about": "argenx develops antibody medicines for severe autoimmune diseases. Empasiprubart targets complement C2 and remains investigational.",
    "snapshot": "EMPASSION met the primary noninferiority endpoint versus IVIg in MMN and demonstrated superiority on key secondary strength and disability measures. Full results and longer-term follow-up remain important.",
    "programs": [
      [
        "Empasiprubart / EMPASSION",
        "Complement C2 inhibition",
        "Multifocal motor neuropathy",
        "Phase 3 primary noninferiority and key secondary superiority; investigational",
        "2026-12-02",
        "dec2argenx"
      ]
    ],
    "sources": [
      "dec2argenx"
    ],
    "reviewed": "2026-12-03"
  },
  {
    "id": "genesis",
    "name": "Genesis Molecular AI",
    "full": "Genesis Molecular AI, Inc. (formerly Genesis Therapeutics)",
    "country": "United States",
    "hq": "San Francisco Bay Area, California, United States",
    "focus": "AI drug discovery · Small-molecule design",
    "areas": [
      "Drug discovery"
    ],
    "technologies": [
      "AI",
      "Small molecule"
    ],
    "about": "Genesis applies generative and predictive AI and physics-based modeling to small-molecule drug discovery through its GEMS platform. Previously known as Genesis Therapeutics.",
    "snapshot": "Gilead collaboration expanded from three to five targets: $25m new upfront, $1.3bn potential milestones across all five targets and additional royalties. No partnered clinical efficacy disclosed.",
    "programs": [
      [
        "Gilead five-target collaboration",
        "GEMS AI-assisted small-molecule design",
        "Individual targets and indications undisclosed",
        "Discovery; Gilead leads preclinical testing, clinical development and commercialization",
        "2026-12-02",
        "dec2genesis"
      ]
    ],
    "sources": [
      "dec2genesis",
      "dec2genesis2024"
    ],
    "reviewed": "2026-12-03"
  }
]);
articles.unshift(...[
  {
    "id": "us-china-biotech-investment-restructuring-2026",
    "title": "Proposed U.S. Investment Restrictions Force Biotech Firms to Rethink China Partnerships",
    "deck": "Washington's proposed restrictions on American investment in Chinese biotechnology are prompting pharmaceutical companies and venture capital firms to reconsider cross-border partnerships, exposing growing tensions between national security priorities and access to global drug innovation.",
    "type": "News",
    "category": "Policy & regulation",
    "region": "United States / China",
    "tech": "Biotechnology",
    "tags": [
      "China",
      "Policy",
      "Investment",
      "Licensing",
      "COINS Act"
    ],
    "companies": [],
    "deals": [],
    "sources": [
      "dec3reuters",
      "dec3sidley",
      "dec3proposal",
      "dec3treasury",
      "dec3arnold"
    ],
    "relatedArticles": [
      "us-china-biotech-investment-proposal",
      "bayer-hansoh-hs20122-adc-license-2026"
    ],
    "image": {
      "src": "images/dec3-china-investment.webp",
      "thumbnail": "images/dec3-china-investment.webp",
      "width": 1448,
      "height": 1086,
      "alt": "Cleanroom workers beside a pharmaceutical vial production line.",
      "caption": "User-supplied illustrative image; not documentary photography of the reported event."
    },
    "paragraphs": [
      [
        "Proposed U.S. restrictions on investment in Chinese biotechnology companies are prompting American drug developers, venture capital firms, and pharmaceutical investors to reconsider how they structure international partnerships. New reporting published December 3 by Reuters indicates that uncertainty surrounding the rules is already delaying transactions and creating divisions across the U.S. biotechnology industry.",
        [
          "dec3reuters"
        ]
      ],
      [
        "The proposed measures, introduced by the U.S. Treasury Department on October 22, would expand existing outbound investment restrictions to cover certain biotechnology activities involving China and other designated countries of concern. The rules could prohibit American equity investments, joint ventures, and other covered financial transactions with companies conducting specified biotechnology research and development.",
        [
          "dec3sidley",
          "dec3proposal"
        ]
      ],
      [
        "However, conventional pharmaceutical licensing agreements, in which a U.S. company purchases rights to develop or commercialize a Chinese drug without acquiring an ownership interest, would generally remain outside the restrictions under the current proposal, provided the arrangement does not otherwise constitute a covered investment or joint venture.",
        [
          "dec3sidley",
          "dec3proposal"
        ]
      ],
      [
        "This distinction has become a central issue for pharmaceutical companies, as Chinese biotechnology developers increasingly supply innovative cancer medicines, immunotherapies, and other experimental treatments to international partners.",
        [
          "dec3treasury",
          "dec3proposal"
        ]
      ],
      [
        "The proposed regulations implement provisions of the Comprehensive Outbound Investment National Security Act, enacted in December 2025. The legislation builds on an existing framework targeting U.S. investments in sensitive technologies, including advanced semiconductors, artificial intelligence, and quantum computing.",
        [
          "dec3treasury",
          "dec3proposal"
        ]
      ],
      [
        "The Treasury Department's October proposal would add biotechnology to the restricted sectors, reflecting growing concern among U.S. policymakers about China's expanding capabilities in pharmaceutical development, biological manufacturing, and strategically sensitive life sciences technologies.",
        [
          "dec3treasury",
          "dec3proposal"
        ]
      ],
      [
        "Supporters argue that restricting certain investments could help prevent American capital and expertise from supporting technological capabilities that might undermine U.S. national security or weaken domestic biotechnology competitiveness.",
        [
          "dec3treasury",
          "dec3proposal"
        ]
      ],
      [
        "Critics counter that the restrictions could disrupt legitimate pharmaceutical research, reduce access to promising medicines, and make it more difficult for American companies to compete in an increasingly international drug development market.",
        [
          "dec3reuters"
        ]
      ],
      [
        "The debate comes during a period of rapid growth in China's biotechnology sector. Chinese drug developers have moved beyond traditional manufacturing and generic pharmaceuticals toward innovative biologics, antibody-drug conjugates, bispecific antibodies, and cell and gene therapies.",
        [
          "dec3treasury",
          "dec3proposal"
        ]
      ],
      [
        "Large multinational pharmaceutical companies have increasingly turned to Chinese developers to obtain experimental medicines through licensing agreements, frequently paying substantial upfront fees and offering additional development and commercialization milestones.",
        [
          "dec3sidley",
          "dec3proposal"
        ]
      ],
      [
        "These partnerships allow Chinese biotechnology companies to access international clinical development and commercial infrastructure while enabling Western drugmakers to strengthen their research pipelines without independently discovering every medicine.",
        [
          "dec3treasury",
          "dec3proposal"
        ]
      ],
      [
        "However, modern licensing arrangements are not always straightforward transactions involving intellectual property rights alone.",
        [
          "dec3sidley",
          "dec3proposal"
        ]
      ],
      [
        "Some partnerships include equity investments, joint development companies, shared ownership of assets, or contractual arrangements involving profit and loss sharing. Such structures allow companies to distribute financial risks while retaining exposure to the potential commercial success of experimental therapies.",
        [
          "dec3sidley",
          "dec3proposal"
        ]
      ],
      [
        "These hybrid arrangements could face additional regulatory scrutiny under the Treasury proposal.",
        [
          "dec3treasury",
          "dec3proposal"
        ]
      ],
      [
        "According to an analysis by advisory firm Arcstone Strategy Group cited by Reuters, at least nine of 56 China-related pharmaceutical licensing deals involving $50 million or more in cash and equity since January 2025 used structures that could be affected by the proposed restrictions.",
        [
          "dec3reuters"
        ]
      ],
      [
        "The findings suggest that although conventional licensing agreements would generally remain permissible, a meaningful portion of cross-border pharmaceutical investment activity could require restructuring.",
        [
          "dec3sidley",
          "dec3proposal"
        ]
      ],
      [
        "American investment firms have already begun adjusting their plans.",
        [
          "dec3treasury",
          "dec3proposal"
        ]
      ],
      [
        "Samsara BioCapital told Reuters that uncertainty surrounding the rules has complicated discussions with a Chinese biotechnology company about a potential partnership. The firm had considered establishing a joint venture but is now evaluating alternative structures because the proposed rules could affect the economic viability of the transaction.",
        [
          "dec3reuters"
        ]
      ],
      [
        "RA Capital Management has similarly reported reconsidering transactions that had already reached advanced stages of negotiation. The investment firm is exploring alternative contractual arrangements that could preserve potential partnerships if equity participation becomes restricted.",
        [
          "dec3reuters"
        ]
      ],
      [
        "Investment bank Locust Walk also reported that Chinese biotechnology clients were considering replacing equity components with alternative licensing structures in two potential transactions involving experimental treatments for cancer and autoimmune diseases.",
        [
          "dec3reuters"
        ]
      ],
      [
        "These developments suggest that the proposed restrictions are already influencing commercial decisions, even though the final regulatory requirements have not been established.",
        [
          "dec3treasury",
          "dec3proposal"
        ]
      ],
      [
        "The potential consequences extend beyond individual transactions. Early-stage biotechnology companies often depend on external investment to finance expensive clinical trials, manufacturing development, and regulatory submissions.",
        [
          "dec3treasury",
          "dec3proposal"
        ]
      ],
      [
        "If certain American investors are unable to participate in Chinese biotechnology projects, developers may need to seek capital from other regions or rely more heavily on conventional licensing agreements.",
        [
          "dec3sidley",
          "dec3proposal"
        ]
      ],
      [
        "At the same time, American companies could lose opportunities to participate financially in promising early-stage programs, potentially shifting those investments toward European or Asian competitors.",
        [
          "dec3treasury",
          "dec3proposal"
        ]
      ],
      [
        "Others, including major pharmaceutical manufacturers and biotechnology investors, warn that overly broad restrictions could reduce access to important drug candidates and undermine global pharmaceutical competitiveness.",
        [
          "dec3reuters"
        ]
      ],
      [
        "The Pharmaceutical Research and Manufacturers of America has argued that restrictions should focus narrowly on technologies presenting genuine national security risks rather than ordinary pharmaceutical research.",
        [
          "dec3reuters"
        ]
      ],
      [
        "RA Capital has also organized a letter seeking clarification and exemptions for certain pharmaceutical activities, including the treatment of minority equity investments by Chinese drug developers. More than 50 individuals, including biotechnology executives and investors, have signed the initiative.",
        [
          "dec3reuters"
        ]
      ],
      [
        "China has introduced its own proposals affecting the international transfer of sensitive biotechnology technologies.",
        [
          "dec3arnold"
        ]
      ],
      [
        "In October, Chinese authorities proposed additional export controls involving technologies such as cell and gene therapies and certain RNA-based platforms. These measures create a separate layer of uncertainty because a transaction considered permissible under U.S. rules may still encounter restrictions on the Chinese side. The proposed catalogue revisions are separate from an interim pre-export registration requirement that took effect on October 16. The proposals distinguish reusable platforms from product-specific technology and do not constitute a blanket prohibition on drug licensing.",
        [
          "dec3arnold"
        ]
      ],
      [
        "Together, the two countries' proposals could complicate how pharmaceutical companies transfer technology, establish joint ventures, share research resources, and finance international drug development.",
        [
          "dec3arnold"
        ]
      ],
      [
        "The issue is particularly relevant to the growing number of China-origin medicines advancing through global clinical trials.",
        [
          "dec3treasury",
          "dec3proposal"
        ]
      ],
      [
        "Recent agreements involving Chinese developers such as Akeso, Hansoh Pharma, and other oncology biotechnology companies demonstrate how international licensing has become an important pathway for bringing experimental treatments into Western markets.",
        [
          "dec3sidley",
          "dec3proposal"
        ]
      ],
      [
        "The proposed restrictions do not automatically invalidate these arrangements, and conventional licensing deals may continue. Nevertheless, future agreements involving ownership interests or shared development entities could require more complex legal and financial structures.",
        [
          "dec3sidley",
          "dec3proposal"
        ]
      ],
      [
        "For the broader pharmaceutical industry, the emerging challenge is balancing national security concerns with the scientific and commercial benefits of international collaboration.",
        [
          "dec3treasury",
          "dec3proposal"
        ]
      ],
      [
        "Drug development increasingly depends on research conducted across multiple countries, with clinical trials, manufacturing facilities, investors, and intellectual property frequently distributed across different markets.",
        [
          "dec3treasury",
          "dec3proposal"
        ]
      ],
      [
        "Restrictions affecting one part of this network can therefore influence decisions throughout the development process.",
        [
          "dec3treasury",
          "dec3proposal"
        ]
      ],
      [
        "The Treasury Department is accepting public comments on the proposed regulations until December 7, 2026. Reuters reported that the rules are expected to be finalized by March 2027, although the eventual requirements may differ substantially from the current proposal.",
        [
          "dec3reuters"
        ]
      ],
      [
        "The outcome will determine whether the restrictions remain primarily focused on equity investments and joint ventures or expand to affect additional pharmaceutical activities.",
        [
          "dec3sidley",
          "dec3proposal"
        ]
      ],
      [
        "For now, the uncertainty is already reshaping negotiations between American and Chinese biotechnology companies.",
        [
          "dec3treasury",
          "dec3proposal"
        ]
      ],
      [
        "The policy debate illustrates a broader transformation in global biotechnology: scientific innovation and national economic security are becoming increasingly intertwined, while companies must navigate competing regulatory priorities to maintain access to international research and investment.",
        [
          "dec3treasury",
          "dec3proposal"
        ]
      ],
      [
        "Whether the final restrictions strengthen U.S. biotechnology competitiveness or create barriers to valuable medical innovation will depend on how narrowly the rules are defined and how effectively companies adapt their partnership structures.",
        [
          "dec3treasury",
          "dec3proposal"
        ]
      ]
    ],
    "date": "2026-12-03",
    "editionDate": "2026-12-03",
    "eventDate": "2026-12-03",
    "sourceCutoff": "2026-12-03",
    "reviewedDate": "2026-12-03",
    "minutes": 5
  },
  {
    "id": "argenx-empasiprubart-empassion-mmn-2026",
    "title": "Argenx's Empasiprubart Beats Standard Treatment on Key Secondary Endpoints in Phase 3 Nerve Disease Trial",
    "deck": "The experimental complement C2 inhibitor demonstrates comparable grip-strength efficacy to intravenous immunoglobulin on the primary endpoint and superior improvements in hand strength and daily functioning, potentially establishing a new targeted treatment for multifocal motor neuropathy.",
    "type": "News",
    "category": "Clinical development",
    "region": "Europe / Global",
    "tech": "Antibody",
    "tags": [
      "Phase 3",
      "Immunology",
      "MMN",
      "Complement",
      "Empasiprubart"
    ],
    "companies": [
      "argenx"
    ],
    "deals": [],
    "sources": [
      "dec2argenx"
    ],
    "relatedArticles": [],
    "image": {
      "src": "images/dec2-argenx-empassion.webp",
      "thumbnail": "images/dec2-argenx-empassion.webp",
      "width": 1672,
      "height": 941,
      "alt": "Researchers working at laboratory benches.",
      "caption": "User-supplied illustrative image; not documentary photography of the reported event."
    },
    "paragraphs": [
      [
        "Argenx has announced positive Phase 3 results for empasiprubart (ARGX-117), an investigational antibody treatment for multifocal motor neuropathy (MMN), a rare autoimmune disorder that causes progressive muscle weakness. Announced December 2, the findings show that empasiprubart met the primary endpoint of noninferiority to intravenous immunoglobulin (IVIg), the established standard treatment, while achieving statistically significant superiority across several measures of muscle strength, dexterity, and daily functioning.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The results come from the global Phase 3 EMPASSION trial, which enrolled 154 adults with MMN across North America, South America, Europe, Asia, and Australia.",
        [
          "dec2argenx"
        ]
      ],
      [
        "At Week 24, patients receiving empasiprubart demonstrated an average 18.82-kilopascal greater improvement in grip strength of their most affected hand compared with patients receiving IVIg, based on the study's four-week average assessment.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The trial met its prespecified noninferiority objective, indicating that empasiprubart was not unacceptably less effective than IVIg according to the study's statistical criteria.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The treatment also demonstrated superiority on all prespecified key secondary endpoints, including a shorter-term measure of grip strength and a patient-reported assessment of functional ability.",
        [
          "dec2argenx"
        ]
      ],
      [
        "These findings represent an important milestone for argenx as it seeks to develop a new targeted treatment for a condition in which available treatment options remain limited.",
        [
          "dec2argenx"
        ]
      ],
      [
        "Multifocal motor neuropathy is a rare, chronic autoimmune disorder that affects peripheral motor nerves responsible for controlling voluntary muscle movements. The disease typically produces asymmetrical weakness, meaning that one side of the body may be affected more severely than the other.",
        [
          "dec2argenx"
        ]
      ],
      [
        "Patients often experience difficulty gripping objects, moving their fingers, lifting items, or performing tasks requiring fine motor control. Although the condition primarily affects the arms and hands, weakness can also develop in the legs, interfering with walking and balance.",
        [
          "dec2argenx"
        ]
      ],
      [
        "MMN is estimated to affect approximately one to two diagnosed individuals per 100,000 people worldwide, although the actual prevalence may be higher because the disorder can be difficult to recognize.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The underlying disease involves abnormal immune activity against peripheral motor nerves. In some patients, IgM autoantibodies recognize components of nerve-cell membranes and activate the complement system, a group of immune proteins that normally help protect the body against infections.",
        [
          "dec2argenx"
        ]
      ],
      [
        "When complement activation occurs inappropriately, it can damage healthy tissues and interfere with normal nerve signaling.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The resulting nerve dysfunction can progressively weaken muscles and impair movement. Although early treatment can help preserve function, some patients experience persistent symptoms or gradual deterioration despite existing therapy.",
        [
          "dec2argenx"
        ]
      ],
      [
        "Intravenous immunoglobulin has long been the principal approved treatment for MMN. IVIg consists of antibodies collected from donated human plasma and is administered through intravenous infusion.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The treatment modifies immune activity through several mechanisms and can improve muscle strength in many patients. However, repeated infusions are often required to maintain benefit, creating a substantial treatment burden.",
        [
          "dec2argenx"
        ]
      ],
      [
        "Some patients also experience fluctuations in muscle strength between infusions, while others have incomplete responses or difficulties tolerating treatment.",
        [
          "dec2argenx"
        ]
      ],
      [
        "Empasiprubart is designed to address the disease through a more selective mechanism.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The medicine is a humanized monoclonal antibody targeting complement component C2, a protein involved in activating the classical and lectin pathways of the complement system.",
        [
          "dec2argenx"
        ]
      ],
      [
        "These pathways help trigger immune responses, but inappropriate activation can contribute to damage involving nerve cells and surrounding structures.",
        [
          "dec2argenx"
        ]
      ],
      [
        "By binding to C2, empasiprubart is designed to inhibit the classical and lectin complement pathways while leaving the alternative complement pathway intact.",
        [
          "dec2argenx"
        ]
      ],
      [
        "This selective approach could potentially reduce antibody-driven nerve injury while preserving certain other components of immune defense.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The treatment also incorporates antibody-engineering features intended to extend its half-life, allowing administration at longer intervals.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The EMPASSION study was designed to determine whether this targeted approach could provide outcomes at least comparable to IVIg while offering meaningful functional improvements.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The randomized, double-blind, double-dummy trial assigned 154 patients in a 2:1 ratio to receive empasiprubart or IVIg.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The double-dummy design helped maintain blinding despite differences in treatment administration.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The primary endpoint assessed the change from baseline in grip strength of the most affected hand at Week 24, calculated using a four-week average.",
        [
          "dec2argenx"
        ]
      ],
      [
        "Empasiprubart achieved an average 18.82 kPa greater improvement compared with IVIg, with a reported 95% confidence interval of 14.32 to 23.33 kPa and a p-value below 0.0001.",
        [
          "dec2argenx"
        ]
      ],
      [
        "Although this result favored empasiprubart numerically, the primary endpoint was formally designed to demonstrate noninferiority rather than superiority.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The study separately evaluated prespecified key secondary endpoints to determine whether empasiprubart could demonstrate additional clinical advantages.",
        [
          "dec2argenx"
        ]
      ],
      [
        "On the three-day moving average measure of grip strength, patients receiving empasiprubart showed an average 20.75 kPa greater improvement than patients receiving IVIg, with a p-value below 0.0001.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The treatment also demonstrated a 10.56-point greater improvement in the Multifocal Motor Neuropathy Rasch-Built Overall Disability Scale (MMN-RODS), a patient-reported measure of limitations in everyday activities.",
        [
          "dec2argenx"
        ]
      ],
      [
        "This difference was statistically significant, with a p-value below 0.0001.",
        [
          "dec2argenx"
        ]
      ],
      [
        "Additional secondary measures, including the modified Medical Research Council muscle strength score and the Nine-Hole Peg Test, also favored empasiprubart.",
        [
          "dec2argenx"
        ]
      ],
      [
        "Together, these findings suggest that the treatment's benefits may extend beyond improvements measured by grip-strength equipment to functions that affect patients' ability to perform everyday tasks.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The company also reported that improvements appeared early and remained sustained throughout the 24-week study, without the between-dose fluctuations commonly associated with IVIg.",
        [
          "dec2argenx"
        ]
      ],
      [
        "Safety findings were generally consistent with the earlier empasiprubart clinical development program.",
        [
          "dec2argenx"
        ]
      ],
      [
        "Most reported adverse events were mild to moderate, and only three patients discontinued treatment during the trial: two receiving empasiprubart and one receiving IVIg.",
        [
          "dec2argenx"
        ]
      ],
      [
        "However, the company has not yet released the complete adverse-event dataset, and longer-term monitoring will be important to assess safety during prolonged complement inhibition.",
        [
          "dec2argenx"
        ]
      ],
      [
        "Patients may continue into the open-label portion of EMPASSION, where all participants can receive empasiprubart. This extension will generate additional evidence concerning treatment durability, longer-term safety, and sustained improvements in physical function.",
        [
          "dec2argenx"
        ]
      ],
      [
        "Empasiprubart is administered as a short intravenous infusion every four weeks following initial dosing. This could reduce the time and frequency associated with some conventional IVIg regimens, although treatment schedules and individual patient needs vary.",
        [
          "dec2argenx"
        ]
      ],
      [
        "For argenx, the Phase 3 success represents a potential expansion beyond its established position in autoimmune neurology.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The company has already built a significant commercial franchise around Vyvgart, a treatment targeting the neonatal Fc receptor (FcRn) to reduce disease-causing IgG antibodies in selected autoimmune disorders.",
        [
          "dec2argenx"
        ]
      ],
      [
        "Empasiprubart targets a different part of the immune system, allowing argenx to investigate diseases in which complement activation plays a central pathogenic role.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The company is also studying empasiprubart in other neurological autoimmune conditions, including chronic inflammatory demyelinating polyneuropathy and Guillain-Barré syndrome.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The positive MMN results may therefore provide valuable clinical evidence supporting the broader development of complement-targeting therapies, although effectiveness in other diseases must be independently demonstrated.",
        [
          "dec2argenx"
        ]
      ],
      [
        "Commercially, an approved targeted treatment for MMN could address an important unmet need among patients requiring repeated IVIg infusions or experiencing inadequate disease control.",
        [
          "dec2argenx"
        ]
      ],
      [
        "However, future adoption will depend on regulatory approval, long-term safety, comparative treatment convenience, reimbursement, and the durability of functional improvements.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The next important milestones will include presentation of the complete EMPASSION dataset, regulatory discussions, and any subsequent applications seeking marketing authorization.",
        [
          "dec2argenx"
        ]
      ],
      [
        "The results establish that empasiprubart achieved the trial's primary noninferiority objective and demonstrated statistically superior outcomes on key secondary measures of strength and disability.",
        [
          "dec2argenx"
        ]
      ],
      [
        "For patients with multifocal motor neuropathy, the findings offer encouraging evidence that selective complement inhibition could provide an alternative to conventional immunoglobulin treatment.",
        [
          "dec2argenx"
        ]
      ],
      [
        "Whether those benefits translate into a new approved standard of care will depend on regulatory review and continued clinical evaluation.",
        [
          "dec2argenx"
        ]
      ]
    ],
    "date": "2026-12-02",
    "editionDate": "2026-12-02",
    "eventDate": "2026-12-02",
    "sourceCutoff": "2026-12-02",
    "reviewedDate": "2026-12-03",
    "minutes": 5
  },
  {
    "id": "gilead-genesis-ai-expansion-2026",
    "title": "Gilead Expands AI Drug-Discovery Partnership With Genesis Therapeutics With Up to $1.3 Billion in Potential Milestones",
    "deck": "The U.S. pharmaceutical company adds two new research targets to its collaboration with Genesis Molecular AI, committing $25 million upfront and expanding the potential milestone value of the five-target partnership to $1.3 billion.",
    "type": "News",
    "category": "Deals & strategy",
    "region": "United States",
    "tech": "AI",
    "tags": [
      "AI",
      "Small molecule",
      "Drug discovery",
      "Genesis Therapeutics"
    ],
    "companies": [
      "gilead",
      "genesis"
    ],
    "deals": [
      "gilead-genesis-expansion-2026"
    ],
    "sources": [
      "dec2genesis",
      "dec2genesis2024"
    ],
    "relatedArticles": [
      "lilly-biolojic-ai-multibody-partnership-2026"
    ],
    "image": {
      "src": "images/dec2-gilead-genesis.webp",
      "thumbnail": "images/dec2-gilead-genesis.webp",
      "width": 1672,
      "height": 941,
      "alt": "Gilead sign outside a company building.",
      "caption": "User-supplied illustrative image; not documentary photography of the reported event."
    },
    "paragraphs": [
      [
        "Gilead Sciences has expanded its artificial intelligence-driven drug-discovery partnership with Genesis Molecular AI, adding two additional therapeutic targets to an existing collaboration focused on developing novel small-molecule medicines. Announced December 2, the agreement provides Genesis with a new $25 million upfront payment and increases the potential milestone value of the overall partnership to $1.3 billion.",
        [
          "dec2genesis"
        ]
      ],
      [
        "The expansion follows approximately two years of collaboration between the companies and reflects Gilead's growing investment in computational technologies designed to improve the discovery and optimization of experimental pharmaceutical compounds.",
        [
          "dec2genesis"
        ]
      ],
      [
        "Under the revised agreement, Genesis and Gilead will collaborate across five drug targets, compared with three under their original partnership established in 2024.",
        [
          "dec2genesis"
        ]
      ],
      [
        "Genesis will receive $25 million upfront and may earn up to $1.3 billion in combined preclinical, development, regulatory, and commercialization milestone payments across all five targets. The company is also eligible for tiered royalties on future net sales of medicines resulting from the collaboration.",
        [
          "dec2genesis"
        ]
      ],
      [
        "The $1.3 billion figure represents the total potential milestone consideration under the expanded agreement, including the original research targets. It does not represent a new payment exclusively associated with the two additional targets, and the majority of the amount remains contingent on future development and commercial success.",
        [
          "dec2genesis"
        ]
      ],
      [
        "The original 2024 agreement disclosed $35 million upfront across three targets. The new $25 million payment is separate, bringing disclosed upfront consideration across the original agreement and this expansion to $60 million. The $1.3 billion milestone opportunity spans the combined five-target collaboration and is not counted a second time as an incremental expansion value.",
        [
          "dec2genesis2024"
        ]
      ],
      [
        "Gilead will continue to lead preclinical testing, clinical development, and worldwide commercialization of resulting compounds.",
        [
          "dec2genesis"
        ]
      ],
      [
        "The agreement centers on Genesis' proprietary GEMS platform, short for Genesis Exploration of Molecular Space, which combines artificial intelligence, molecular modeling, and physics-based computational methods to design and optimize small-molecule medicines.",
        [
          "dec2genesis"
        ]
      ],
      [
        "Small-molecule drugs are chemically defined compounds that can interact with proteins and other biological structures involved in disease. Many widely used medicines belong to this category, including treatments for cancer, infectious diseases, and chronic inflammatory conditions.",
        [
          "dec2genesis"
        ]
      ],
      [
        "Developing a successful small-molecule therapy requires researchers to identify a biological target, discover compounds capable of interacting with it, and optimize those compounds so they possess properties suitable for administration to patients.",
        [
          "dec2genesis"
        ]
      ],
      [
        "This process is scientifically demanding because a molecule must satisfy numerous requirements simultaneously.",
        [
          "dec2genesis"
        ]
      ],
      [
        "A promising experimental compound must bind to its intended target with sufficient strength while minimizing unwanted interactions with other proteins. It must also demonstrate suitable absorption, distribution, metabolism, and elimination characteristics.",
        [
          "dec2genesis"
        ]
      ],
      [
        "Additional challenges include chemical stability, toxicity, solubility, and the ability to reach the relevant tissue at a therapeutically effective concentration.",
        [
          "dec2genesis"
        ]
      ],
      [
        "Traditional drug discovery relies heavily on experimental screening and repeated cycles of chemical synthesis and testing to improve these characteristics.",
        [
          "dec2genesis"
        ]
      ],
      [
        "Artificial intelligence-based approaches aim to make these cycles more efficient by predicting molecular properties and generating candidates that meet several design requirements at once.",
        [
          "dec2genesis"
        ]
      ],
      [
        "Genesis' GEMS platform uses generative and predictive computational models to explore molecular structures and estimate how they may interact with selected biological targets.",
        [
          "dec2genesis"
        ]
      ],
      [
        "The system incorporates both learned patterns from molecular datasets and physics-informed methods intended to improve predictions about three-dimensional structures and molecular interactions.",
        [
          "dec2genesis"
        ]
      ],
      [
        "One component of the platform is Pearl, a generative diffusion model designed for molecular structure prediction.",
        [
          "dec2genesis"
        ]
      ],
      [
        "By integrating structural modeling with drug-design algorithms, Genesis aims to identify compounds that may be difficult to discover through conventional experimental approaches.",
        [
          "dec2genesis"
        ]
      ],
      [
        "The platform also uses an AI-driven orchestration framework to coordinate different modeling and design processes, allowing computational systems to propose and refine molecular candidates through multiple stages of optimization.",
        [
          "dec2genesis"
        ]
      ],
      [
        "This could potentially help scientists navigate the enormous number of possible chemical structures more efficiently than approaches dependent primarily on laboratory trial and error.",
        [
          "dec2genesis"
        ]
      ],
      [
        "However, AI-generated molecules still require experimental validation. Computational predictions cannot establish that a candidate is safe, effective, or suitable for clinical development.",
        [
          "dec2genesis"
        ]
      ],
      [
        "The companies' expanded partnership is particularly focused on challenging biological targets where conventional small-molecule discovery methods have encountered limitations.",
        [
          "dec2genesis"
        ]
      ],
      [
        "Some disease-associated proteins possess binding sites that are difficult for drugs to access, while others require compounds with precise combinations of structural and chemical properties.",
        [
          "dec2genesis"
        ]
      ],
      [
        "Advanced computational models may help researchers identify unconventional molecular structures capable of interacting with such targets.",
        [
          "dec2genesis"
        ]
      ],
      [
        "Gilead's decision to expand the collaboration indicates that the company sees value in the work completed since the original agreement.",
        [
          "dec2genesis"
        ]
      ],
      [
        "According to the December 2 announcement, Gilead has been encouraged by Genesis' performance in multi-parameter optimization, a process that simultaneously evaluates several molecular properties rather than optimizing one characteristic in isolation.",
        [
          "dec2genesis"
        ]
      ],
      [
        "This capability is important because improvements in one property can create disadvantages elsewhere.",
        [
          "dec2genesis"
        ]
      ],
      [
        "For example, increasing a molecule's ability to bind its target may reduce solubility or introduce unwanted interactions with other proteins. Successful drug discovery therefore requires balancing numerous competing characteristics.",
        [
          "dec2genesis"
        ]
      ],
      [
        "By using computational models to evaluate these tradeoffs, researchers may be able to identify compounds with more favorable overall development profiles.",
        [
          "dec2genesis"
        ]
      ],
      [
        "Nevertheless, the companies have not publicly disclosed the specific biological targets included in the expanded collaboration or announced clinical efficacy results from medicines developed through the partnership.",
        [
          "dec2genesis"
        ]
      ],
      [
        "The expansion should therefore be interpreted as a research and development investment rather than proof that the platform has already produced a successful medicine.",
        [
          "dec2genesis"
        ]
      ],
      [
        "For Gilead, the agreement provides continued access to specialized AI technology that could complement its internal medicinal chemistry and drug-discovery operations.",
        [
          "dec2genesis"
        ]
      ],
      [
        "The pharmaceutical company has established businesses in antiviral medicines, oncology, and inflammatory diseases, with ongoing research programs across multiple therapeutic areas.",
        [
          "dec2genesis"
        ]
      ],
      [
        "AI-assisted drug discovery may help support future pipeline development by enabling researchers to investigate biological targets that are difficult to address through established methods.",
        [
          "dec2genesis"
        ]
      ],
      [
        "For Genesis, the expanded agreement represents an important commercial validation of its platform and provides additional capital to support computational research and pharmaceutical collaboration.",
        [
          "dec2genesis"
        ]
      ],
      [
        "The company has attracted significant investment from technology and life-sciences investors, including Andreessen Horowitz, NVIDIA, Menlo Ventures, and other institutional backers.",
        [
          "dec2genesis"
        ]
      ],
      [
        "Its business model focuses on applying computational drug-design technology to the discovery and optimization of medicines through both internal programs and external partnerships.",
        [
          "dec2genesis"
        ]
      ],
      [
        "The collaboration reflects a broader shift in the pharmaceutical industry as artificial intelligence moves from exploratory research toward integration into established drug-development workflows.",
        [
          "dec2genesis"
        ]
      ],
      [
        "Large pharmaceutical companies are increasingly partnering with specialized AI developers rather than attempting to create every computational technology internally.",
        [
          "dec2genesis"
        ]
      ],
      [
        "Recent agreements involving Eli Lilly, Biolojic Design, and other pharmaceutical technology companies illustrate the growing interest in combining sophisticated AI models with experimental drug-development capabilities.",
        [
          "dec2genesis"
        ]
      ],
      [
        "However, the long-term commercial value of AI-driven drug discovery remains difficult to measure.",
        [
          "dec2genesis"
        ]
      ],
      [
        "Although machine learning can potentially accelerate molecular design and improve early research efficiency, the success of a medicine ultimately depends on biological validation, clinical safety, therapeutic efficacy, regulatory approval, and commercial adoption.",
        [
          "dec2genesis"
        ]
      ],
      [
        "A faster computational discovery process does not necessarily mean that the entire drug-development timeline will be shortened.",
        [
          "dec2genesis"
        ]
      ],
      [
        "Human clinical trials, manufacturing development, and regulatory evaluation remain costly and time-consuming regardless of how the initial molecule was designed.",
        [
          "dec2genesis"
        ]
      ],
      [
        "The Gilead–Genesis collaboration will therefore be evaluated over time through the quality of its experimental candidates, their progression into clinical testing, and their eventual therapeutic performance.",
        [
          "dec2genesis"
        ]
      ],
      [
        "The additional $25 million upfront payment provides Genesis with immediate funding, while the larger milestone structure links much of the agreement's potential financial value to future success.",
        [
          "dec2genesis"
        ]
      ],
      [
        "For Gilead, this arrangement allows the company to expand its access to computational discovery capabilities while limiting the initial financial commitment relative to the potential value of successful medicines.",
        [
          "dec2genesis"
        ]
      ],
      [
        "The next important milestones will involve selection and optimization of compounds against the newly added targets, further preclinical research, and any subsequent decisions to advance candidates into human clinical development.",
        [
          "dec2genesis"
        ]
      ],
      [
        "The expansion highlights growing pharmaceutical confidence in AI-assisted molecular design, particularly for difficult small-molecule targets.",
        [
          "dec2genesis"
        ]
      ],
      [
        "Whether Genesis' technology ultimately produces commercially successful medicines remains uncertain, but Gilead's decision to broaden the partnership demonstrates the strategic importance major pharmaceutical companies increasingly assign to computational drug discovery.",
        [
          "dec2genesis"
        ]
      ]
    ],
    "date": "2026-12-02",
    "editionDate": "2026-12-02",
    "eventDate": "2026-12-02",
    "sourceCutoff": "2026-12-02",
    "reviewedDate": "2026-12-03",
    "minutes": 6
  }
]);
deals.unshift({
  "id": "gilead-genesis-expansion-2026",
  "company": "gilead",
  "companies": [
    "gilead",
    "genesis"
  ],
  "partner": "Genesis Molecular AI (formerly Genesis Therapeutics)",
  "asset": "Expanded GEMS small-molecule discovery collaboration: five targets",
  "tech": "AI",
  "area": "Other",
  "stage": "Discovery; no partnered clinical efficacy announced",
  "type": "Partnership",
  "country": "United States",
  "upfront": 25,
  "upfrontDisplay": "$25m new upfront; $60m disclosed cumulative upfront",
  "value": null,
  "valueDisplay": "Up to $1.3bn milestones across all five targets + upfront/royalties",
  "status": "Expanded collaboration announced",
  "notes": "Adds two targets to the original three-target 2024 collaboration. New upfront $25m is incremental; original upfront $35m, disclosed cumulative upfront $60m. Up to $1.3bn combined preclinical, development, regulatory and commercial milestones includes original targets; not an additional $1.3bn solely for two new targets. Royalties additional. No separate original tracker record is counted. Milestone opportunity is contingent; qualified total excluded from exact numeric aggregates. Gilead leads preclinical testing, clinical development and worldwide commercialization. U.S.-origin platform; not China-to-global.",
  "crossChina": false,
  "date": "2026-12-02",
  "reviewed": "2026-12-03",
  "year": "2026",
  "sources": [
    "dec2genesis",
    "dec2genesis2024"
  ]
});
const dec3ArgenxDeal=deals.find(d=>d.id==='argenx-unnatural-products-acquisition');
if(dec3ArgenxDeal){dec3ArgenxDeal.company='argenx';dec3ArgenxDeal.companies=[...new Set([...dec3ArgenxDeal.companies,'argenx'])];}
for(const a of articles){if(a.deals.includes('argenx-unnatural-products-acquisition')){a.companies=[...new Set([...a.companies,'argenx'])];a.relatedArticles=[...new Set([...(a.relatedArticles||[]),'argenx-empasiprubart-empassion-mmn-2026'])];}}
const dec3OldPolicy=articles.find(a=>a.id==='us-china-biotech-investment-proposal');
if(dec3OldPolicy)dec3OldPolicy.relatedArticles=[...new Set([...(dec3OldPolicy.relatedArticles||[]),'us-china-biotech-investment-restructuring-2026'])];
function applyDec3CompanyUpdates(){
 const c=companies.find(c=>c.id==='gilead');c.sources=[...new Set([...c.sources,'dec2genesis','dec2genesis2024'])];c.reviewed='2026-12-03';
 c.programs.unshift(['Genesis five-target collaboration','AI-assisted small-molecule discovery','Targets undisclosed','Discovery-stage expansion; no clinical efficacy established','2026-12-02','dec2genesis']);
 companies.find(c=>c.id==='genesis').aliases=['Genesis Therapeutics','Genesis Molecular AI'];
}
signals.splice(0,signals.length,...articles.slice(0,3).map(a=>({title:a.title,text:a.deck,article:a.id})));
