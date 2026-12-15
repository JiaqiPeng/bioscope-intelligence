// December 14 supplied stories and original images.
Object.assign(sources,{
  "dec14milvexian": {
    "publisher": "Bristol Myers Squibb / Johnson & Johnson",
    "title": "LIBREXIA Stroke misses primary endpoint; AF trial continues",
    "url": "https://news.bms.com/news/corporate-financial/2026/Update-on-Phase-3-LIBREXIA-Stroke-Trial/default.aspx",
    "date": "2026-12-14",
    "kind": "Company announcement",
    "accessed": "2026-12-15"
  },
  "dec14milvexianReuters": {
    "publisher": "Reuters",
    "title": "Milvexian stroke trial setback and market reaction",
    "url": "https://www.reuters.com/business/healthcare-pharmaceuticals/bristol-myers-jj-stroke-drug-fails-main-goal-late-stage-trial-2026-12-14/",
    "date": "2026-12-14",
    "kind": "Independent reporting",
    "accessed": "2026-12-15"
  },
  "dec14milvexianTrade": {
    "publisher": "Fierce Biotech",
    "title": "Second Phase 3 setback leaves atrial fibrillation readout ahead",
    "url": "https://www.fiercebiotech.com/biotech/bms-and-jjs-blood-thinner-suffers-second-phase-3-flop-leaving-blockbuster-hopes-afib",
    "date": "2026-12-14",
    "kind": "Independent industry reporting",
    "accessed": "2026-12-15"
  },
  "dec14chugai": {
    "publisher": "Chugai / Frontier Medicines",
    "title": "Covalent oncology discovery licence agreement",
    "url": "https://www.chugai-pharm.co.jp/english/news/detail/20261214210000_1314.html",
    "date": "2026-12-14",
    "kind": "Company announcement",
    "accessed": "2026-12-15"
  },
  "dec14frontierTrade": {
    "publisher": "Fierce Biotech",
    "title": "Chugai taps Frontier for oncology discovery",
    "url": "https://www.fiercebiotech.com/biotech/roches-chugai-taps-frontier-1b-oncology-discovery-pact",
    "date": "2026-12-14",
    "kind": "Independent industry reporting",
    "accessed": "2026-12-15"
  },
  "dec14erasca": {
    "publisher": "Erasca",
    "title": "Worldwide licence for ERAS-182 (GTA182)",
    "url": "https://www.globenewswire.com/news-release/2026/12/14/3421179/0/en/erasca-announces-exclusive-worldwide-license-for-clinical-stage-next-generation-prmt5-inhibitor-eras-182.html",
    "date": "2026-12-14",
    "kind": "Company announcement",
    "accessed": "2026-12-15"
  },
  "dec14erascaSEC": {
    "publisher": "Erasca / SEC",
    "title": "Form 8-K: Ex-PRC and PRC licensing agreements",
    "url": "https://www.sec.gov/Archives/edgar/data/1761918/000119312526495901/eras-20261214.htm",
    "date": "2026-12-14",
    "kind": "Corporate disclosure",
    "accessed": "2026-12-15"
  }
});
companies.push(...[
  {
    "id": "chugai",
    "name": "Chugai Pharmaceutical",
    "full": "Chugai Pharmaceutical",
    "country": "Japan",
    "hq": "Tokyo, Japan",
    "focus": "Oncology · Drug discovery",
    "areas": [
      "Oncology",
      "Drug discovery"
    ],
    "technologies": [
      "AI discovery",
      "Antibody"
    ],
    "about": "Roche Group member retaining autonomy and management independence; develops medicines using internal research and external partnerships.",
    "snapshot": "Frontier agreement: $20m upfront plus up to $1.026bn conditional milestones; research costs and royalties additional.",
    "programs": [
      [
        "Frontier discovery collaboration",
        "Covalent small-molecule discovery",
        "Multiple undisclosed oncology targets",
        "Discovery; no new clinical candidates disclosed",
        "2026-12-14",
        "dec14chugai"
      ]
    ],
    "sources": [
      "dec14chugai"
    ],
    "reviewed": "2026-12-15"
  },
  {
    "id": "frontier",
    "name": "Frontier Medicines",
    "full": "Frontier Medicines",
    "country": "United States",
    "hq": "Boston and South San Francisco, United States",
    "focus": "Oncology · Precision medicine",
    "areas": [
      "Oncology",
      "Precision medicine"
    ],
    "technologies": [
      "AI discovery",
      "Small molecule"
    ],
    "about": "Clinical-stage developer using CovalentAI, which combines chemoproteomics, covalent chemistry and AI.",
    "snapshot": "Chugai owns worldwide rights to products generated under the new discovery collaboration; FMC-376 remains a separate pipeline program.",
    "programs": [
      [
        "CovalentAI / Chugai collaboration",
        "Covalent ligand discovery",
        "Multiple undisclosed oncology targets",
        "Lead identification; Chugai handles lead optimization onward",
        "2026-12-14",
        "dec14chugai"
      ]
    ],
    "sources": [
      "dec14chugai"
    ],
    "reviewed": "2026-12-15"
  },
  {
    "id": "erasca",
    "name": "Erasca",
    "full": "Erasca",
    "country": "United States",
    "hq": "San Diego, California, United States",
    "focus": "Oncology · RAS pathway",
    "areas": [
      "Oncology",
      "RAS pathway"
    ],
    "technologies": [
      "Small molecule"
    ],
    "about": "Clinical-stage precision oncology company developing RAS/MAPK-directed medicines and combinations.",
    "snapshot": "ERAS-182 worldwide rights licensed through two agreements. $80m initial cash plus $170m stock; up to $270m milestones; royalties additional.",
    "programs": [
      [
        "ERAS-182 / GTA182",
        "MTA-cooperative PRMT5 inhibitor",
        "MTAP-deleted solid tumors",
        "Clinical-stage; U.S. PRISMATIC-1 planned between 2027 and H1 2028",
        "2026-12-14",
        "dec14erasca"
      ]
    ],
    "sources": [
      "dec14erascaSEC"
    ],
    "reviewed": "2026-12-15"
  },
  {
    "id": "apeiron",
    "name": "Apeiron Therapeutics",
    "full": "Apeiron Therapeutics",
    "country": "China",
    "hq": "China / international affiliated entities",
    "focus": "Precision oncology",
    "areas": [
      "Precision oncology"
    ],
    "technologies": [
      "Small molecule"
    ],
    "about": "Developer and licensor of GTA182, renamed ERAS-182, through mainland-China and ex-mainland-China agreements with Erasca.",
    "snapshot": "China-origin program licensed worldwide. Initial equity consideration creates an ownership interest in Erasca; clinical combination benefits remain unproven.",
    "programs": [
      [
        "GTA182 / ERAS-182 licence",
        "MTA-cooperative PRMT5 inhibition",
        "MTAP-deleted solid tumors",
        "Worldwide rights licensed to Erasca; investigational",
        "2026-12-14",
        "dec14erasca"
      ]
    ],
    "sources": [
      "dec14erascaSEC"
    ],
    "reviewed": "2026-12-15"
  }
]);
articles.unshift(...[
  {
    "id": "bms-jnj-milvexian-librexia-stroke-2026",
    "title": "Bristol Myers Squibb and Johnson & Johnson Suffer Major Phase 3 Setback for Experimental Blood Thinner Milvexian",
    "deck": "Bristol Myers Squibb and Johnson & Johnson report that milvexian failed the primary endpoint of the Phase 3 LIBREXIA Stroke trial. The atrial fibrillation trial continues, with results expected in the first quarter of 2027.",
    "type": "News",
    "category": "Clinical trials",
    "region": "United States / Global",
    "tech": "Small molecule",
    "tags": [
      "Cardiovascular",
      "Phase 3",
      "Factor XIa",
      "Milvexian"
    ],
    "companies": [
      "bristol-myers-squibb",
      "johnson-johnson",
      "bayer"
    ],
    "deals": [],
    "sources": [
      "dec14milvexian",
      "dec14milvexianReuters",
      "dec14milvexianTrade"
    ],
    "relatedArticles": [
      "bms-halia-acquisition-2026"
    ],
    "image": {
      "src": "images/dec14-milvexian.webp",
      "thumbnail": "images/dec14-milvexian.webp",
      "width": 1448,
      "height": 1086,
      "alt": "Illustrative Bristol Myers Squibb sign on a glass facade.",
      "caption": "User-supplied illustrative image; not documentary photography of the reported event."
    },
    "paragraphs": [
      [
        "American pharmaceutical companies Bristol Myers Squibb (BMS) and Johnson & Johnson announced on December 14 that their experimental oral blood thinner, milvexian, failed to demonstrate a statistically significant benefit in preventing recurrent strokes in a pivotal Phase 3 trial. The announcement dealt a significant blow to a closely watched development program, and BMS shares fell sharply on Monday.",
        [
          "dec14milvexian",
          "dec14milvexianReuters",
          "dec14milvexianTrade"
        ]
      ],
      [
        "LIBREXIA Stroke enrolled more than 12,000 patients after a non-cardioembolic ischemic stroke or a high-risk transient ischemic attack (TIA). Non-cardioembolic means the stroke was not caused by a clot originating in the heart. An ischemic stroke occurs when obstructed blood flow deprives brain tissue of oxygen; a TIA causes temporary neurological symptoms and can warn of future stroke risk. Survivors face an elevated risk of another event.",
        [
          "dec14milvexian",
          "dec14milvexianReuters",
          "dec14milvexianTrade"
        ]
      ],
      [
        "The randomized, double-blind trial evaluated whether adding milvexian to antiplatelet treatment could prevent recurrent stroke. Antiplatelet medicines reduce the tendency of platelets, blood components involved in clotting, to stick together. Neither patients nor investigators knew whether participants received milvexian or placebo.",
        [
          "dec14milvexian",
          "dec14milvexianReuters",
          "dec14milvexianTrade"
        ]
      ],
      [
        "Although milvexian recipients experienced numerically fewer strokes, the difference did not meet the trial's statistical threshold for superiority. The results therefore did not establish that milvexian reduced recurrent stroke beyond standard treatment; they do not prove the true effect is exactly zero.",
        [
          "dec14milvexian",
          "dec14milvexianReuters",
          "dec14milvexianTrade"
        ]
      ],
      [
        "The companies reported similar adverse-event rates and no increase in major bleeding versus placebo. Detailed efficacy and safety results have not been released and are expected at a future medical conference. The summary safety findings do not establish efficacy or an overall benefit-risk advantage.",
        [
          "dec14milvexian",
          "dec14milvexianReuters",
          "dec14milvexianTrade"
        ]
      ],
      [
        "Milvexian is a Factor XIa inhibitor, targeting a protein in the process through which blood forms clots. Researchers hope that selective inhibition can reduce harmful clots while preserving more of the body's ability to stop bleeding after injury. That proposed clinical advantage still requires evidence in each studied population.",
        [
          "dec14milvexian",
          "dec14milvexianReuters",
          "dec14milvexianTrade"
        ]
      ],
      [
        "Conventional anticoagulants, including Eliquis (apixaban) and Xarelto (rivaroxaban), can increase serious bleeding risk. Finding effective clot prevention with less bleeding has become an important goal in cardiovascular development, but a favorable bleeding result alone is insufficient if a trial fails to establish protection against stroke.",
        [
          "dec14milvexian",
          "dec14milvexianReuters",
          "dec14milvexianTrade"
        ]
      ],
      [
        "This is milvexian's second major late-stage setback. In 2025, the companies discontinued a separate Phase 3 study after acute coronary syndrome, conditions caused by reduced blood flow to the heart, when an interim review found it unlikely to achieve its primary efficacy objective.",
        [
          "dec14milvexian",
          "dec14milvexianReuters",
          "dec14milvexianTrade"
        ]
      ],
      [
        "Development continues in atrial fibrillation, an abnormal heart rhythm that can allow blood to pool and clot within the heart. This is a different cause of stroke risk from the population in LIBREXIA Stroke.",
        [
          "dec14milvexian",
          "dec14milvexianReuters",
          "dec14milvexianTrade"
        ]
      ],
      [
        "The ongoing LIBREXIA AF trial compares milvexian 100 mg twice daily with apixaban, versus the 25 mg twice-daily dose used in the stroke trial. Topline results are expected in the first quarter of 2027. A different dose and population mean the stroke result does not determine the AF outcome, although it increases uncertainty around the program.",
        [
          "dec14milvexian",
          "dec14milvexianReuters",
          "dec14milvexianTrade"
        ]
      ],
      [
        "Competition is advancing. Bayer's asundexian, marketed as Sunharbo, has received approval in China for secondary stroke prevention. That geographic qualification matters: approval is not automatically global. Bayer previously stopped an atrial fibrillation study after an unfavorable result, illustrating the challenges of applying this mechanism across cardiovascular settings.",
        [
          "dec14milvexian",
          "dec14milvexianReuters",
          "dec14milvexianTrade"
        ]
      ],
      [
        "For BMS, the implications extend beyond cardiovascular research. Its approaching patent cliff, when key medicines lose exclusivity and face lower-cost competition, threatens revenue from major products including Eliquis and Opdivo.",
        [
          "dec14milvexian",
          "dec14milvexianReuters",
          "dec14milvexianTrade"
        ]
      ],
      [
        "Eliquis, commercialized with Pfizer, generated approximately $14 billion for BMS in 2025. Milvexian has been viewed as a potential future contributor to offset revenue losses, alongside other programs. The failed stroke endpoint makes that prospect more uncertain.",
        [
          "dec14milvexian",
          "dec14milvexianReuters",
          "dec14milvexianTrade"
        ]
      ],
      [
        "The setback comes days after BMS agreed to acquire Halia Therapeutics for $1.8 billion cash at closing plus undisclosed future payments. That transaction remains subject to closing conditions. The contrast highlights BMS's reliance on both acquired assets and internal development to replenish its pipeline.",
        [
          "dec14milvexian",
          "dec14milvexianReuters",
          "dec14milvexianTrade"
        ]
      ],
      [
        "The results underscore the uncertainty of drug development: a plausible biological mechanism and encouraging earlier research do not guarantee success in a large randomized trial.",
        [
          "dec14milvexian",
          "dec14milvexianReuters",
          "dec14milvexianTrade"
        ]
      ],
      [
        "LIBREXIA AF is now the next key disclosed milestone for milvexian. Its results will clarify whether a meaningful opportunity remains in that population; neither a positive nor a negative outcome can yet be assumed.",
        [
          "dec14milvexian",
          "dec14milvexianReuters",
          "dec14milvexianTrade"
        ]
      ]
    ],
    "date": "2026-12-14",
    "editionDate": "2026-12-14",
    "eventDate": "2026-12-14",
    "sourceCutoff": "2026-12-14",
    "reviewedDate": "2026-12-15",
    "minutes": 3
  },
  {
    "id": "chugai-frontier-covalentai-license-2026",
    "title": "Roche's Chugai Signs $1.05 Billion Oncology Discovery Partnership With U.S. Biotech Frontier Medicines",
    "deck": "Chugai and Frontier Medicines agree an oncology discovery partnership combining AI, chemoproteomics and covalent chemistry. The terms include $20 million upfront and up to $1.026 billion in conditional milestones, with research funding and royalties additional.",
    "type": "News",
    "category": "Deals & strategy",
    "region": "Japan / United States",
    "tech": "AI discovery",
    "tags": [
      "Oncology",
      "AI",
      "Covalent discovery",
      "Licensing"
    ],
    "companies": [
      "chugai",
      "frontier",
      "roche"
    ],
    "deals": [
      "chugai-frontier-2026"
    ],
    "sources": [
      "dec14chugai",
      "dec14frontierTrade"
    ],
    "relatedArticles": [],
    "image": {
      "src": "images/dec14-chugai-frontier.png",
      "thumbnail": "images/dec14-chugai-frontier.png",
      "width": 1448,
      "height": 1086,
      "alt": "Illustrative scientists wearing Chugai laboratory coats.",
      "caption": "User-supplied illustrative image; not documentary photography of the reported event."
    },
    "paragraphs": [
      [
        "Japan's Chugai Pharmaceutical and American biotechnology company Frontier Medicines announced a licensing agreement on December 14 to discover and develop cancer treatments using Frontier's AI-powered discovery platform. The potential upfront-plus-milestone value is $1.046 billion, approximately $1.05 billion, excluding research funding and sales royalties.",
        [
          "dec14chugai",
          "dec14frontierTrade"
        ]
      ],
      [
        "Chugai will pay $20 million upfront and bear collaboration research and development costs. Frontier may receive up to $1.026 billion more tied to research, development, regulatory and commercial success. If resulting products reach the market, royalties will provide Frontier with a share of sales.",
        [
          "dec14chugai",
          "dec14frontierTrade"
        ]
      ],
      [
        "Most of the headline value is therefore conditional, rather than immediate or guaranteed funding. Such agreements give early discovery companies research resources and future participation while allowing pharmaceutical partners to advance programs through defined milestones.",
        [
          "dec14chugai",
          "dec14frontierTrade"
        ]
      ],
      [
        "The collaboration centers on Frontier's CovalentAI platform, integrating artificial intelligence, covalent chemistry and chemoproteomics. Chemoproteomics examines how chemical compounds interact with proteins across biological systems.",
        [
          "dec14chugai",
          "dec14frontierTrade"
        ]
      ],
      [
        "Many small-molecule medicines alter protein activity by binding temporarily to particular regions. Some disease-associated proteins lack easily accessible binding sites, making them difficult to target through conventional approaches. The historical description undruggable reflects that challenge, rather than proof that no medicine could ever affect them.",
        [
          "dec14chugai",
          "dec14frontierTrade"
        ]
      ],
      [
        "Covalent discovery develops compounds that form durable chemical bonds with specific sites on a protein. In suitable targets, that can support binding and sustained activity that are difficult to achieve with conventional compounds.",
        [
          "dec14chugai",
          "dec14frontierTrade"
        ]
      ],
      [
        "Frontier combines experimental protein analysis with computational tools to find binding sites and chemical starting points. AI helps analyze data and prioritize compounds, while laboratory research is needed to test the predictions.",
        [
          "dec14chugai",
          "dec14frontierTrade"
        ]
      ],
      [
        "Covalent medicines targeting KRAS G12C have provided an example of progress against formerly difficult cancer targets. Nevertheless, identifying a binding site does not establish clinical benefit. A candidate must also engage the intended target selectively and avoid unacceptable effects elsewhere in the body.",
        [
          "dec14chugai",
          "dec14frontierTrade"
        ]
      ],
      [
        "Frontier will conduct initial research through lead-compound identification. Chugai takes responsibility from lead optimization, the refinement of promising compounds, through further development and commercialization. Chugai receives exclusive worldwide rights across multiple target proteins; the target identities were not disclosed.",
        [
          "dec14chugai",
          "dec14frontierTrade"
        ]
      ],
      [
        "Frontier's own portfolio includes FMC-376, an investigational oral covalent inhibitor designed to target active and inactive KRAS G12C. It is in a Phase 1/2 study in advanced solid tumors. That existing program is separate from the newly announced collaboration and should not be represented as a product licensed under it.",
        [
          "dec14chugai",
          "dec14frontierTrade"
        ]
      ],
      [
        "For Chugai, the partnership adds specialized discovery technology to its development capabilities. Chugai is a member of the Roche Group while maintaining autonomy and management independence, with established expertise in oncology and antibody engineering.",
        [
          "dec14chugai",
          "dec14frontierTrade"
        ]
      ],
      [
        "The agreement illustrates a platform-based partnership model: a pharmaceutical company accesses technology that may generate several medicines, rather than acquiring the developer or licensing a single late-stage drug.",
        [
          "dec14chugai",
          "dec14frontierTrade"
        ]
      ],
      [
        "This structure can provide a smaller company with research funding and an established development partner, while extending the larger company's scientific capabilities.",
        [
          "dec14chugai",
          "dec14frontierTrade"
        ]
      ],
      [
        "It also illustrates how computational discovery is being combined with experimental chemistry and biology. The platform's clinical value will depend on whether resulting candidates progress through laboratory testing, trials and regulatory review.",
        [
          "dec14chugai",
          "dec14frontierTrade"
        ]
      ],
      [
        "For Frontier, the deal provides commercial support for its platform and a route to extend it beyond its own pipeline. For Chugai, it offers a potential source of differentiated cancer candidates against challenging targets.",
        [
          "dec14chugai",
          "dec14frontierTrade"
        ]
      ],
      [
        "The program remains at an early discovery stage. No specific candidate from the collaboration has demonstrated clinical effectiveness; its eventual significance depends on the medicines the partnership can produce.",
        [
          "dec14chugai",
          "dec14frontierTrade"
        ]
      ]
    ],
    "date": "2026-12-14",
    "editionDate": "2026-12-14",
    "eventDate": "2026-12-14",
    "sourceCutoff": "2026-12-14",
    "reviewedDate": "2026-12-15",
    "minutes": 3
  },
  {
    "id": "erasca-apeiron-eras182-license-2026",
    "title": "U.S. Biotech Erasca Signs $520 Million Global Licensing Deal With China's Apeiron Therapeutics for Next-Generation Cancer Drug",
    "deck": "American biotechnology company Erasca has secured exclusive worldwide rights to an experimental cancer treatment developed by China's Apeiron Therapeutics through licensing agreements worth up to $520 million, excluding royalties. The transaction includes $250 million in initial cash and equity consideration and strengthens Erasca's strategy of combining targeted therapies to address difficult-to-treat cancers.",
    "type": "News",
    "category": "Deals & strategy",
    "region": "United States / China",
    "tech": "Small molecule",
    "tags": [
      "China",
      "PRMT5",
      "MTAP",
      "Licensing",
      "Precision oncology"
    ],
    "companies": [
      "erasca",
      "apeiron"
    ],
    "deals": [
      "erasca-apeiron-2026"
    ],
    "sources": [
      "dec14erasca",
      "dec14erascaSEC"
    ],
    "relatedArticles": [],
    "image": {
      "src": "images/dec14-erasca-apeiron.webp",
      "thumbnail": "images/dec14-erasca-apeiron.webp",
      "width": 1672,
      "height": 941,
      "alt": "Illustrative Erasca sign on a building.",
      "caption": "User-supplied illustrative image; not documentary photography of the reported event."
    },
    "paragraphs": [
      [
        "California-based precision oncology company Erasca announced on December 14 that it has entered into two exclusive licensing agreements with Apeiron Therapeutics and its affiliated entities, securing worldwide development and commercialization rights to ERAS-182, an experimental oral cancer treatment previously known as GTA182. The transaction, valued at up to $520 million excluding future royalties, represents another significant cross-border pharmaceutical partnership between American and Chinese biotechnology companies.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "Under the agreements, Erasca will provide $80 million in upfront cash and issue $170 million worth of its common stock to Apeiron, bringing the initial consideration to $250 million. By accepting shares as part of the transaction, Apeiron will acquire an ownership interest in Erasca, allowing it to participate in the American company's future financial performance while reducing the amount of cash Erasca must commit immediately. The SEC filing specifies $46.3 million cash under the ex-mainland-China agreement and $33.7 million under the mainland-China agreement. Of that $80 million, $7.5 million is initially withheld for specified intellectual-property costs, with any remaining balance released under contractual conditions.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "Apeiron will also be eligible for a $20 million development milestone payment, up to $150 million linked to regulatory achievements across the United States, Europe and Japan, and an additional $100 million tied to future commercial sales. The Chinese developer will receive royalties in the mid-single-digit percentage range on net sales of licensed products. Regulatory milestones may be paid in cash or equity at Erasca's discretion.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "Unlike many pharmaceutical licensing agreements in which most of the announced transaction value depends on uncertain future milestones, nearly half of this agreement's potential $520 million value consists of initial cash and equity consideration. The structure reflects a relatively substantial commitment to a treatment that remains under clinical development.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "At the center of the transaction is ERAS-182, a small-molecule inhibitor targeting protein arginine methyltransferase 5 (PRMT5), an enzyme involved in several essential cellular processes, including the regulation of gene expression and RNA processing. Although PRMT5 performs important functions in healthy cells, certain cancer cells become particularly dependent on its activity because of specific genetic alterations.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "ERAS-182 is designed primarily to target tumors characterized by the deletion of a gene known as methylthioadenosine phosphorylase (MTAP). The loss of this gene occurs in several forms of cancer, including subsets of pancreatic cancer, non-small cell lung cancer and glioblastoma, an aggressive form of brain cancer.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "When cancer cells lose the MTAP gene, a naturally occurring molecule called methylthioadenosine (MTA) accumulates and partially suppresses PRMT5 activity. This creates a biological vulnerability that researchers can potentially exploit by further inhibiting the enzyme.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "The therapeutic strategy is based on a concept known as synthetic lethality, in which two biological disruptions that may individually be tolerable become fatal to a cell when they occur together. By targeting a vulnerability created by the loss of MTAP, researchers hope to eliminate cancer cells more selectively while limiting damage to healthy cells that retain normal MTAP function.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "ERAS-182 belongs to an emerging generation of PRMT5 inhibitors designed to preferentially act in the presence of accumulated MTA. This approach seeks to improve the therapeutic selectivity of PRMT5 inhibition, potentially addressing some of the safety limitations associated with earlier drugs targeting the same enzyme.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "The candidate has already been administered to more than 200 patients with MTAP-deleted solid tumors, both independently and in combination with other treatments. According to Erasca, preliminary clinical findings have demonstrated encouraging safety, tolerability and antitumor activity, including evidence of tumor shrinkage in certain patients with cancer lesions inside the brain.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "Another potentially important feature of ERAS-182 is its ability to penetrate the central nervous system, which includes the brain and spinal cord. Many cancer treatments struggle to reach tumors within the brain because of the blood-brain barrier, a protective biological structure that restricts the movement of substances from the bloodstream into brain tissue.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "This characteristic could create additional development opportunities in primary brain cancers and cancers that have spread to the brain. However, the company's December announcement did not establish definitive response rates or long-term clinical benefits, and the treatment has not been shown to be superior to competing PRMT5 inhibitors.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "For Erasca, the acquisition of ERAS-182's licensing rights is particularly significant because of its potential use alongside ERAS-0015, the company's investigational oral pan-RAS inhibitor.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "RAS proteins are important regulators of cellular growth and division. Mutations affecting these proteins can cause uncontrolled signaling that drives tumor development. While some existing targeted cancer medicines inhibit individual RAS mutations, pan-RAS inhibitors are designed to interfere with a broader range of RAS signaling activity.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "By combining RAS inhibition with PRMT5 inhibition, Erasca hopes to simultaneously disrupt cancer-promoting signals and exploit additional genetic vulnerabilities within tumor cells. This strategy could potentially produce deeper or more durable treatment responses than targeting either biological mechanism independently, although the benefits of the proposed combination have yet to be established clinically.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "Following the transfer of relevant technology and development materials from Apeiron, Erasca plans to initiate its U.S. Phase 1 PRISMATIC-1 study between 2027 and the first half of 2028. The trial will investigate ERAS-182 both as an independent treatment and in combination with ERAS-0015 in patients with MTAP-deleted solid tumors.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "The transaction also positions Erasca within an increasingly competitive area of precision oncology. Major pharmaceutical companies, including Bristol Myers Squibb and Amgen, are pursuing experimental PRMT5 inhibitors designed to exploit similar vulnerabilities. Successfully differentiating ERAS-182 through clinical effectiveness, safety, central nervous system penetration or combination treatment potential will therefore be important to its eventual commercial prospects.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "Beyond the scientific implications, the agreement highlights the evolving nature of U.S.–China pharmaceutical collaboration. Unlike many cross-border licensing transactions in which Chinese biotechnology companies retain commercialization rights within their domestic market, Erasca has secured rights covering both mainland China and international territories through separate licensing agreements.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "The inclusion of a substantial equity component also creates a closer financial relationship between the companies than a conventional cash-based licensing arrangement. Apeiron's ability to benefit from Erasca's future business performance extends its potential financial exposure beyond milestone payments associated with the licensed drug.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "More broadly, the agreement illustrates how American biotechnology companies are increasingly incorporating Chinese-developed clinical assets into their own research and commercialization strategies. Rather than developing every component of a drug portfolio internally, companies can license complementary treatments from international partners to accelerate development and establish more diversified therapeutic approaches.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "For Erasca, ERAS-182 represents an opportunity to strengthen its precision oncology pipeline and develop combination treatments around its existing RAS-targeting programs. For Apeiron, the transaction provides access to international clinical development capabilities, substantial initial financial consideration and potential participation in future commercial growth.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ],
      [
        "Although ERAS-182 remains investigational, the agreement underscores the growing strategic importance of Chinese-developed targeted cancer therapies and the increasingly interconnected nature of pharmaceutical innovation across the United States and China.",
        [
          "dec14erasca",
          "dec14erascaSEC"
        ]
      ]
    ],
    "date": "2026-12-14",
    "editionDate": "2026-12-14",
    "eventDate": "2026-12-14",
    "sourceCutoff": "2026-12-14",
    "reviewedDate": "2026-12-15",
    "minutes": 5
  }
]);
deals.unshift(...[
  {
    "id": "chugai-frontier-2026",
    "company": "chugai",
    "companies": [
      "chugai",
      "frontier",
      "roche"
    ],
    "partner": "Frontier Medicines",
    "asset": "CovalentAI discovery collaboration across multiple oncology targets",
    "tech": "Other",
    "area": "Oncology",
    "stage": "Discovery; no collaboration clinical candidates disclosed",
    "type": "Licensing",
    "country": "United States",
    "upfront": 20,
    "value": 1046,
    "valueLabel": "Maximum upfront plus contingent milestones; research funding and royalties additional",
    "status": "License agreement announced",
    "notes": "$20m upfront plus up to $1.026bn research, development, regulatory and commercial milestones. Arithmetic ceiling $1.046bn, rounded to approximately $1.05bn in reporting; research costs and sales royalties additional. Frontier conducts discovery through lead identification; Chugai handles lead optimization, further development and commercialization with exclusive worldwide rights. Targets undisclosed. FMC-376 is separate. U.S.-origin platform licensed to Japanese Chugai, a Roche Group member; not a China-origin deal.",
    "crossChina": false,
    "date": "2026-12-14",
    "reviewed": "2026-12-15",
    "year": "2026",
    "sources": [
      "dec14chugai",
      "dec14frontierTrade"
    ]
  },
  {
    "id": "erasca-apeiron-2026",
    "company": "erasca",
    "companies": [
      "erasca",
      "apeiron"
    ],
    "partner": "Apeiron Therapeutics and affiliates",
    "asset": "ERAS-182 / GTA182, worldwide PRMT5 inhibitor rights",
    "tech": "Small molecule",
    "area": "Oncology",
    "stage": "Clinical-stage; U.S. Phase 1 planned 2027–H1 2028",
    "type": "Licensing",
    "country": "China",
    "upfront": 80,
    "upfrontDisplay": "$80m cash + $170m stock",
    "value": 520,
    "valueLabel": "Maximum cash, equity and contingent milestones; royalties additional",
    "status": "Two exclusive licence agreements executed",
    "notes": "Initial $250m consists of $80m cash and $170m in Erasca shares, not $250m cash. Upfront numeric aggregate records cash only. SEC: ex-PRC $46.3m cash and PRC $33.7m; $7.5m combined IP-cost holdbacks subject to contractual release. Additional $20m development, up to $150m regulatory (cash or equity at Erasca discretion) and $100m sales milestones; mid-single-digit royalties additional. Two agreements cover mainland China and ex-mainland-China rights, together worldwide. Maximum $520m includes initial equity, which is not added again. China-origin asset licensed to U.S. developer. More than 200 patients exposed; no definitive comparative clinical benefit established.",
    "crossChina": true,
    "date": "2026-12-14",
    "reviewed": "2026-12-15",
    "year": "2026",
    "sources": [
      "dec14erasca",
      "dec14erascaSEC"
    ]
  }
]);
function applyDec14CompanyUpdates(){
 for(const id of ['bristol-myers-squibb','johnson-johnson']){const c=companies.find(c=>c.id===id);c.sources=[...new Set([...c.sources,'dec14milvexian'])];c.reviewed='2026-12-15';c.programs.unshift(['Milvexian / LIBREXIA','Oral Factor XIa inhibitor','Secondary stroke prevention / atrial fibrillation','Stroke Phase 3 endpoint missed; AF ongoing, topline Q1 2027; investigational','2026-12-14','dec14milvexian']);}
 const ro=companies.find(c=>c.id==='roche');ro.sources=[...new Set([...ro.sources,'dec14chugai'])];ro.reviewed='2026-12-15';
 companies.find(c=>c.id==='chugai').aliases=['Chugai Pharmaceutical Co., Ltd.','4519'];companies.find(c=>c.id==='frontier').aliases=['CovalentAI','FMC-376'];companies.find(c=>c.id==='erasca').aliases=['ERAS','ERAS-182','ERAS-0015','PRISMATIC-1'];companies.find(c=>c.id==='apeiron').aliases=['GTA182','Apeiron Therapeutics Inc.'];
}
signals.splice(0,signals.length,...articles.slice(0,3).map(a=>({title:a.title,text:a.deck,article:a.id})));
