// December 13 user-selected reports; original images retained.
Object.assign(sources,{
  "dec13rhythmReuters": {
    "publisher": "Reuters",
    "title": "AstraZeneca nears Rhythm deal, FT reports",
    "url": "https://www.reuters.com/legal/transactional/astrazeneca-nears-deal-buy-rare-disease-biotech-rhythm-10-billion-ft-reports-2026-12-13/",
    "date": "2026-12-13",
    "kind": "Independent reporting of unconfirmed talks",
    "accessed": "2026-12-14"
  },
  "dec13rhythmWSJ": {
    "publisher": "The Wall Street Journal",
    "title": "AstraZeneca nears Rhythm deal that could top $10.5bn",
    "url": "https://www.wsj.com/health/pharma/astrazeneca-nears-rhythm-deal-that-could-top-10-5-billion-29877e77",
    "date": "2026-12-13",
    "kind": "Independent reporting; terms not confirmed by companies",
    "accessed": "2026-12-14"
  },
  "dec13rhythmQ3": {
    "publisher": "Rhythm Pharmaceuticals",
    "title": "Third-quarter 2026 financial results and business update",
    "url": "https://ir.rhythmtx.com/news-releases/news-release-details/rhythm-pharmaceuticals-reports-third-quarter-2026-financial",
    "date": "2026-11-03",
    "kind": "Company announcement",
    "accessed": "2026-12-14"
  },
  "dec13rhythmApproval": {
    "publisher": "Rhythm Pharmaceuticals",
    "title": "FDA approval of Imcivree for acquired hypothalamic obesity",
    "url": "https://ir.rhythmtx.com/news-releases/news-release-details/rhythm-pharmaceuticals-announces-fda-approval-imcivreer-1/",
    "date": "2026-03-19",
    "kind": "Company announcement",
    "accessed": "2026-12-14"
  },
  "dec13azCspc": {
    "publisher": "AstraZeneca",
    "title": "Weight-management collaboration with CSPC",
    "url": "https://www.astrazeneca.com/media-centre/press-releases/2026/astrazeneca-agrees-obesity-and-t2d-deal-with-cspc.html",
    "date": "2026-01-30",
    "kind": "Company announcement",
    "accessed": "2026-12-14"
  },
  "dec13legend": {
    "publisher": "Legend Biotech",
    "title": "Expanded LB2501 ASH 2026 data",
    "url": "https://www.globenewswire.com/news-release/2026/12/13/3420358/0/en/legend-biotech-presents-expanded-lb2501-data-at-ash-2026-showing-early-clinical-activity-of-cd19-cd20-dual-targeting-in-vivo-car-t-in-relapsed-or-refractory-b-cell-non-hodgkin-lymp.html",
    "date": "2026-12-13",
    "kind": "Company announcement",
    "accessed": "2026-12-14"
  },
  "dec13legendQ3": {
    "publisher": "Legend Biotech",
    "title": "Third-quarter 2026 financial results",
    "url": "https://investors.legendbiotech.com/news-releases/news-release-details/legend-biotech-reports-third-quarter-2026-results-and-recent",
    "date": "2026-11-10",
    "kind": "Company announcement",
    "accessed": "2026-12-14"
  },
  "dec13legendIND": {
    "publisher": "Legend Biotech",
    "title": "FDA IND clearance for LB2501",
    "url": "https://investors.legendbiotech.com/news-releases/news-release-details/legend-biotech-announces-us-fda-clearance-ind-application-lb2501",
    "date": "2026-10-15",
    "kind": "Company announcement",
    "accessed": "2026-12-14"
  }
});
companies.push(...[
  {
    "id": "rhythm",
    "name": "Rhythm Pharmaceuticals",
    "full": "Rhythm Pharmaceuticals",
    "country": "United States",
    "hq": "Boston, Massachusetts, United States",
    "focus": "Rare disease · Obesity",
    "areas": [
      "Rare disease",
      "Obesity"
    ],
    "technologies": [
      "Peptide therapy"
    ],
    "about": "Commercial-stage company focused on rare neuroendocrine diseases affecting MC4R pathway signaling.",
    "snapshot": "Imcivree commercialized for defined rare obesity indications; AstraZeneca acquisition talks reported December 13 remain unconfirmed.",
    "programs": [
      [
        "Imcivree / setmelanotide",
        "MC4R agonist",
        "Acquired hypothalamic obesity, ages four and older; other rare-obesity labels vary",
        "FDA expanded indication March 19, 2026; commercial",
        "2026-03-19",
        "dec13rhythmApproval"
      ]
    ],
    "sources": [
      "dec13rhythmQ3"
    ],
    "reviewed": "2026-12-14"
  },
  {
    "id": "legend",
    "name": "Legend Biotech",
    "full": "Legend Biotech",
    "country": "United States / China-founded",
    "hq": "Bridgewater, New Jersey, United States",
    "focus": "Oncology · Cell therapy",
    "areas": [
      "Oncology",
      "Cell therapy"
    ],
    "technologies": [
      "Cell therapy"
    ],
    "about": "Chinese-founded global cell therapy company developing and marketing Carvykti with Johnson & Johnson and advancing in vivo CAR-T programs.",
    "snapshot": "LB2501 remains investigational: nine of nine complete responses at dose level 2, versus 13 of 23 across all doses. Short, non-randomized follow-up; serious adverse events occurred.",
    "programs": [
      [
        "LB2501",
        "In vivo CD19/CD20 dual-target CAR-T",
        "Relapsed or refractory B-cell non-Hodgkin lymphoma",
        "China Phase 1; U.S. Phase 1/2 initiated, active enrollment expected by end-Q1 2027",
        "2026-12-13",
        "dec13legend"
      ]
    ],
    "sources": [
      "dec13legend"
    ],
    "reviewed": "2026-12-14"
  }
]);
articles.unshift(...[
  {
    "id": "astrazeneca-rhythm-near-deal-2026",
    "title": "AstraZeneca Nears $10.5 Billion Acquisition of Rhythm Pharmaceuticals, Expanding Its Obesity Drug Portfolio",
    "deck": "AstraZeneca is reportedly nearing a deal for Rhythm Pharmaceuticals that could exceed $10.5 billion including contingent payments. Neither company had confirmed an agreement by December 13; Rhythm's rare-obesity medicines would expand AstraZeneca's metabolic and rare disease portfolio.",
    "type": "News",
    "category": "Deals & strategy",
    "region": "Europe / United States",
    "tech": "Peptide therapy",
    "tags": [
      "Obesity",
      "Rare diseases",
      "Acquisition",
      "Reported talks",
      "China"
    ],
    "companies": [
      "astrazeneca",
      "rhythm"
    ],
    "deals": [
      "astrazeneca-rhythm-reported-proposal-2026"
    ],
    "sources": [
      "dec13rhythmReuters",
      "dec13rhythmWSJ",
      "dec13rhythmQ3",
      "dec13rhythmApproval",
      "dec13azCspc"
    ],
    "relatedArticles": [
      "astrazeneca-rhythm-reported-proposal"
    ],
    "image": {
      "src": "images/dec13-astrazeneca-rhythm.webp",
      "thumbnail": "images/dec13-astrazeneca-rhythm.webp",
      "width": 1448,
      "height": 1086,
      "alt": "Illustrative AstraZeneca reception sign on a glass building.",
      "caption": "User-supplied illustrative image; not documentary photography of the reported event."
    },
    "paragraphs": [
      [
        "British-Swedish pharmaceutical giant AstraZeneca is reportedly approaching an agreement to acquire Boston-based biotechnology company Rhythm Pharmaceuticals in a transaction that could exceed $10.5 billion, according to reports published by the Financial Times and The Wall Street Journal on December 13. The potential acquisition represents a significant step in AstraZeneca's efforts to establish a stronger presence in the obesity treatment market, currently dominated by Eli Lilly and Novo Nordisk.",
        [
          "dec13rhythmReuters",
          "dec13rhythmWSJ",
          "dec13rhythmQ3",
          "dec13rhythmApproval",
          "dec13azCspc"
        ]
      ],
      [
        "According to The Wall Street Journal, AstraZeneca is expected to offer approximately $130 per share for Rhythm, alongside a contingent value right that could increase the total value beyond $10.5 billion if milestones are met. A contingent value right entitles shareholders to additional payments if specified future objectives are achieved. Such structures can distribute development risk between buyer and seller. The reported figure is not a confirmed cash payment or an agreed maximum.",
        [
          "dec13rhythmReuters",
          "dec13rhythmWSJ",
          "dec13rhythmQ3",
          "dec13rhythmApproval",
          "dec13azCspc"
        ]
      ],
      [
        "The proposed terms follow an earlier acquisition offer made by AstraZeneca in October. The Financial Times reported that AstraZeneca has arranged financing from major financial institutions to support the potential transaction. Neither company has formally announced an agreement, and negotiations could still change or conclude without a transaction. AstraZeneca declined to comment to Reuters, while Rhythm did not respond to its request outside regular business hours.",
        [
          "dec13rhythmReuters",
          "dec13rhythmWSJ",
          "dec13rhythmQ3",
          "dec13rhythmApproval",
          "dec13azCspc"
        ]
      ],
      [
        "Unlike companies primarily developing treatments for common forms of obesity, Rhythm specializes in rare neuroendocrine disorders, conditions involving disruption of the systems through which the brain regulates hormones, hunger and metabolism.",
        [
          "dec13rhythmReuters",
          "dec13rhythmWSJ",
          "dec13rhythmQ3",
          "dec13rhythmApproval",
          "dec13azCspc"
        ]
      ],
      [
        "At the center of Rhythm's commercial portfolio is Imcivree (setmelanotide), a once-daily injectable medication that activates the melanocortin-4 receptor (MC4R), a protein involved in appetite, energy expenditure and body-weight regulation. Disruption of this pathway can cause hyperphagia, persistent and excessive hunger that can lead to severe obesity.",
        [
          "dec13rhythmReuters",
          "dec13rhythmWSJ",
          "dec13rhythmQ3",
          "dec13rhythmApproval",
          "dec13azCspc"
        ]
      ],
      [
        "The treatment differs from widely used GLP-1-based medicines such as Novo Nordisk's Wegovy and Eli Lilly's Zepbound. Those therapies act through hormone receptors involved in appetite and metabolism; Imcivree targets the MC4R pathway implicated in certain rare genetic and acquired forms of obesity. It is not a general treatment for all obesity.",
        [
          "dec13rhythmReuters",
          "dec13rhythmWSJ",
          "dec13rhythmQ3",
          "dec13rhythmApproval",
          "dec13azCspc"
        ]
      ],
      [
        "In March 2026, the FDA expanded Imcivree's approval to include patients aged four years and older with acquired hypothalamic obesity. The condition can develop after damage to the hypothalamus, a brain region regulating hunger, metabolism and other functions. Such damage may follow brain tumors, surgery or other neurological injuries.",
        [
          "dec13rhythmReuters",
          "dec13rhythmWSJ",
          "dec13rhythmQ3",
          "dec13rhythmApproval",
          "dec13azCspc"
        ]
      ],
      [
        "The decision was supported by the Phase 3 TRANSCEND trial in 142 patients. At 52 weeks, average body mass index (BMI), weight relative to height, fell 15.8% with setmelanotide and rose 2.6% with placebo. The placebo-adjusted difference was 18.4 percentage points. Imcivree became the first FDA-approved therapy specifically for acquired hypothalamic obesity.",
        [
          "dec13rhythmReuters",
          "dec13rhythmWSJ",
          "dec13rhythmQ3",
          "dec13rhythmApproval",
          "dec13azCspc"
        ]
      ],
      [
        "The expanded indication has contributed to commercial growth. Rhythm reported $92.1 million in global Imcivree net product revenue in the third quarter of 2026, compared with $51.3 million a year earlier, an increase of approximately 80%. It is also advancing bivamelagon, an investigational oral MC4R agonist, and RM-718, an experimental longer-acting treatment.",
        [
          "dec13rhythmReuters",
          "dec13rhythmWSJ",
          "dec13rhythmQ3",
          "dec13rhythmApproval",
          "dec13azCspc"
        ]
      ],
      [
        "For AstraZeneca, an acquisition would complement its Alexion rare disease business, acquired for $39 billion in 2021. Rare disease therapies often address conditions with few alternatives, but commercial outcomes depend on identifying eligible patients, treatment access and reimbursement.",
        [
          "dec13rhythmReuters",
          "dec13rhythmWSJ",
          "dec13rhythmQ3",
          "dec13rhythmApproval",
          "dec13azCspc"
        ]
      ],
      [
        "The potential transaction also builds on AstraZeneca's metabolic research partnerships, including Chinese-developed assets. In January 2026, AstraZeneca agreed a collaboration with CSPC Pharmaceuticals involving $1.2 billion upfront, up to $3.5 billion in development and regulatory milestones, and further potential sales milestones and royalties. That existing partnership is separate from the unconfirmed Rhythm talks.",
        [
          "dec13rhythmReuters",
          "dec13rhythmWSJ",
          "dec13rhythmQ3",
          "dec13rhythmApproval",
          "dec13azCspc"
        ]
      ],
      [
        "These investments illustrate a strategy of combining internal research with external innovation across metabolic disease. Rhythm would add an already commercialized treatment for defined rare obesity conditions, alongside experimental programs, rather than an approved medicine for the entire common-obesity market.",
        [
          "dec13rhythmReuters",
          "dec13rhythmWSJ",
          "dec13rhythmQ3",
          "dec13rhythmApproval",
          "dec13azCspc"
        ]
      ],
      [
        "The reports also reflect interest in obesity therapies beyond conventional GLP-1 approaches. Differentiated mechanisms may serve patients whose disease involves specific biological pathways, although results in one rare disorder cannot be assumed to apply to broader obesity populations.",
        [
          "dec13rhythmReuters",
          "dec13rhythmWSJ",
          "dec13rhythmQ3",
          "dec13rhythmApproval",
          "dec13azCspc"
        ]
      ],
      [
        "For AstraZeneca, Rhythm could provide a distinctive position in obesity while expanding its rare disease franchise. As of the December 13 reporting cutoff, the acquisition remains unconfirmed. Its implications depend on whether a definitive agreement is reached, the final financial terms and the long-term performance of Rhythm's therapies.",
        [
          "dec13rhythmReuters",
          "dec13rhythmWSJ",
          "dec13rhythmQ3",
          "dec13rhythmApproval",
          "dec13azCspc"
        ]
      ]
    ],
    "date": "2026-12-13",
    "editionDate": "2026-12-13",
    "eventDate": "2026-12-13",
    "sourceCutoff": "2026-12-13",
    "reviewedDate": "2026-12-14",
    "minutes": 3
  },
  {
    "id": "legend-lb2501-ash-2026",
    "title": "China's Legend Biotech Reports 100% Complete Response Rate in Selected Patient Group With Next-Generation In Vivo CAR-T Therapy",
    "deck": "Chinese-founded Legend Biotech has reported encouraging early-stage clinical results for LB2501, an experimental CAR-T therapy designed to genetically modify immune cells directly inside the patient's body. All nine patients receiving a selected dose achieved a complete response, highlighting the potential of a new generation of cancer treatments that could simplify manufacturing, reduce treatment costs and expand patient access.",
    "type": "News",
    "category": "Clinical trials",
    "region": "China / United States",
    "tech": "Cell therapy",
    "tags": [
      "China",
      "CAR-T",
      "In vivo CAR-T",
      "Lymphoma",
      "Phase 1"
    ],
    "companies": [
      "legend"
    ],
    "deals": [],
    "sources": [
      "dec13legend",
      "dec13legendQ3",
      "dec13legendIND"
    ],
    "relatedArticles": [],
    "image": {
      "src": "images/dec13-legend-lb2501.webp",
      "thumbnail": "images/dec13-legend-lb2501.webp",
      "width": 1448,
      "height": 1086,
      "alt": "Illustrative scientist wearing a Legend Biotech laboratory coat.",
      "caption": "User-supplied illustrative image; not documentary photography of the reported event."
    },
    "paragraphs": [
      [
        "Global cell therapy developer Legend Biotech announced updated clinical results on December 13 for LB2501, an investigational cancer treatment that generates genetically engineered immune cells directly inside the patient's body. Presented at the 68th American Society of Hematology (ASH) Annual Meeting in New Orleans, the findings provide encouraging early evidence that this emerging therapeutic approach, known as in vivo CAR-T therapy, could address some of the most significant limitations associated with conventional cell-based cancer treatments.",
        [
          "dec13legend"
        ]
      ],
      [
        "The ongoing Phase 1 clinical trial is evaluating LB2501 in patients with relapsed or refractory B-cell non-Hodgkin lymphoma, a group of blood cancers originating in B cells, a type of white blood cell involved in the body's immune response. Patients with relapsed disease have experienced a return of their cancer following previous treatment, while refractory disease refers to cancer that does not respond adequately to treatment.",
        [
          "dec13legend"
        ]
      ],
      [
        "The updated analysis included 23 patients treated across three dose levels, with a median follow-up of 5.7 months. Participants had previously received a median of three treatment regimens, and approximately two-thirds had cancer that was resistant to their most recent therapy. The data cutoff was September 8, 2026.",
        [
          "dec13legend"
        ]
      ],
      [
        "Among the nine patients receiving the second tested dose level, all achieved a complete response, meaning conventional clinical assessments could no longer detect signs of their cancer. Five of the six patients in this group who could be evaluated at six months remained in complete response.",
        [
          "dec13legend"
        ]
      ],
      [
        "Across the entire 23-patient study population, however, the overall response rate was 65.2%, while the complete response rate was 56.5%. Although the findings are encouraging, the reported 100% complete response rate applies specifically to the nine-patient dose group rather than the entire clinical trial. A complete response also does not necessarily indicate that a patient has been permanently cured.",
        [
          "dec13legend"
        ]
      ],
      [
        "The scientific significance of LB2501 lies in its fundamentally different approach to delivering chimeric antigen receptor T-cell therapy, commonly known as CAR-T therapy. Conventional CAR-T treatment involves collecting a patient's T cells, which are immune cells capable of identifying and destroying abnormal cells, and genetically modifying them in a specialized manufacturing facility. The engineered cells are equipped with receptors that enable them to recognize specific proteins on cancer cells before being infused back into the patient.",
        [
          "dec13legend"
        ]
      ],
      [
        "Although conventional CAR-T therapies have demonstrated remarkable effectiveness against several forms of blood cancer, their manufacturing and delivery processes remain complex. Producing a personalized treatment for each patient can take several weeks, requires specialized facilities and contributes to treatment costs that can reach hundreds of thousands of dollars before additional hospital expenses.",
        [
          "dec13legend"
        ]
      ],
      [
        "Legend's LB2501 seeks to overcome these limitations by performing the genetic modification directly inside the patient's body. The treatment uses an engineered viral vector, a modified virus designed to deliver genetic instructions without reproducing, to introduce the necessary genetic material into T cells. These instructions enable the cells to produce specialized receptors that recognize CD19 and CD20, two proteins commonly found on malignant B cells.",
        [
          "dec13legend"
        ]
      ],
      [
        "By targeting both proteins simultaneously, LB2501 may reduce the likelihood of certain forms of treatment resistance that occur when cancer cells lose or reduce the expression of an individual molecular target.",
        [
          "dec13legend"
        ]
      ],
      [
        "Another potentially important advantage is that LB2501 is being evaluated without lymphodepletion, a preparatory chemotherapy regimen commonly administered before conventional CAR-T treatment to reduce the number of existing immune cells and create favorable conditions for the engineered cells. Avoiding this procedure could reduce treatment complexity and certain chemotherapy-associated complications if the approach proves sufficiently effective and safe in larger studies.",
        [
          "dec13legend"
        ]
      ],
      [
        "The updated findings also provided evidence that genetically modified T cells could successfully expand and persist within patients. Researchers detected CAR-T cell expansion in 22 of the 23 participants, with engineered cells remaining detectable for as long as 269 days in one patient. Such persistence may be important for maintaining an ongoing immune response against cancer, although its relationship with long-term clinical outcomes requires further investigation.",
        [
          "dec13legend"
        ]
      ],
      [
        "Despite these encouraging findings, safety remains a significant consideration. Cytokine release syndrome, an inflammatory reaction resulting from immune cell activation, occurred in 18 of the 23 patients. Most cases were mild or moderate, although one patient experienced a life-threatening reaction. Two serious treatment-related adverse events were reported, and both patients subsequently recovered. No deaths attributed to LB2501 were reported.",
        [
          "dec13legend"
        ]
      ],
      [
        "The small study population, relatively short follow-up period and absence of a randomized comparison group also limit conclusions about the treatment's effectiveness relative to existing cancer therapies. Larger clinical studies will be necessary to determine the most appropriate dosage, establish the durability of patient responses and evaluate potential long-term risks associated with genetically modifying cells inside the body.",
        [
          "dec13legend"
        ]
      ],
      [
        "For Legend Biotech, LB2501 represents an opportunity to expand beyond its established conventional CAR-T business. The company currently develops and commercializes Carvykti (ciltacabtagene autoleucel), an approved treatment for multiple myeloma, in partnership with Johnson & Johnson. Global net trade sales of Carvykti reached approximately $710 million during the third quarter of 2026, representing a 36% increase compared with the same period in 2025.",
        [
          "dec13legendQ3"
        ]
      ],
      [
        "An effective in vivo CAR-T platform could introduce a substantially different commercial model by replacing individualized cell manufacturing with standardized, ready-to-use products. Such a transition could potentially reduce manufacturing bottlenecks and allow a greater number of healthcare facilities to deliver cell therapies. However, whether these operational advantages will translate into lower treatment prices or broader patient access remains uncertain.",
        [
          "dec13legend"
        ]
      ],
      [
        "The development also carries broader significance for China's biotechnology industry. Originally established in China and now headquartered in New Jersey, Legend Biotech has become an important example of how Chinese-origin pharmaceutical innovation can develop into an internationally commercialized biotechnology business.",
        [
          "dec13legend"
        ]
      ],
      [
        "The company received clearance from the U.S. Food and Drug Administration (FDA) in October 2026 to begin clinical testing of LB2501 in the United States. Following the ongoing Phase 1 study in China, Legend has initiated a U.S. Phase 1/2 clinical trial for patients with previously treated diffuse large B-cell lymphoma, with active patient enrollment expected to begin by the end of the first quarter of 2027.",
        [
          "dec13legendIND",
          "dec13legend"
        ]
      ],
      [
        "More broadly, Legend's progress highlights an emerging competitive frontier within the biotechnology industry. While conventional CAR-T therapies have demonstrated the therapeutic potential of genetically engineered immune cells, the next generation of cell therapies increasingly focuses on making these treatments more accessible, scalable and commercially sustainable.",
        [
          "dec13legend"
        ]
      ],
      [
        "If LB2501 successfully advances through larger clinical studies, it could contribute to a fundamental transformation in how personalized cancer therapies are produced and administered. For now, the results represent an important early clinical milestone rather than definitive evidence of superiority over existing CAR-T treatments.",
        [
          "dec13legend"
        ]
      ]
    ],
    "date": "2026-12-13",
    "editionDate": "2026-12-13",
    "eventDate": "2026-12-13",
    "sourceCutoff": "2026-12-13",
    "reviewedDate": "2026-12-14",
    "minutes": 5
  }
]);
const rhythmReported=deals.find(d=>d.id==='astrazeneca-rhythm-reported-proposal-2026');
Object.assign(rhythmReported,{companies:['astrazeneca','rhythm'],upfront:null,value:null,upfrontDisplay:'Reported approximately $130/share; unconfirmed',valueDisplay:'Reported potential >$10.5bn including conditional CVR',valueLabel:'Unconfirmed reported terms; no agreed maximum',status:'Reported advanced talks; no definitive agreement confirmed as of December 13',date:'2026-12-13',reviewed:'2026-12-14',notes:'WSJ reported approximately $130 per share plus a contingent value right, with potential value exceeding $10.5bn if milestones are met. FT/Reuters reported talks near roughly $10bn and financing arrangements. These are reported negotiating terms, not company-confirmed cash or a completed acquisition. CVR amount and triggers remain undisclosed. Existing November proposal record updated, not a second transaction. U.S.-origin target and European acquirer; not a China-origin licence. Both numeric values remain null and excluded from exact aggregates.',sources:[...rhythmReported.sources,'dec13rhythmReuters','dec13rhythmWSJ']});
function applyDec13CompanyUpdates(){
 const a=companies.find(c=>c.id==='astrazeneca');a.sources=[...new Set([...a.sources,'dec13rhythmReuters','dec13rhythmWSJ','dec13azCspc'])];a.reviewed='2026-12-14';
 companies.find(c=>c.id==='rhythm').aliases=['RYTM','Imcivree','Setmelanotide','Bivamelagon','RM-718'];companies.find(c=>c.id==='legend').aliases=['LEGN','LB2501','Carvykti'];
 const old=articles.find(a=>a.id==='astrazeneca-rhythm-reported-proposal');if(old){old.companies=[...new Set([...old.companies,'rhythm'])];old.relatedArticles=[...new Set([...(old.relatedArticles||[]),'astrazeneca-rhythm-near-deal-2026'])];}
}
signals.splice(0,signals.length,...articles.slice(0,3).map(a=>({title:a.title,text:a.deck,article:a.id})));
