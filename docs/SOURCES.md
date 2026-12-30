# Source verification log

Last checked: **November 4, 2026**

Every citation lists all of its authors; no author lists are shortened to "et al." Every fact in IBS Domination that cites a source was checked three ways before it went into the app:

1. **The record:** the source's official listing (PubMed, or the organization's own site), confirming the title, authors, journal and year.
2. **A second listing:** the publisher's or organization's own page, confirming the record and the link the app uses.
3. **The claim:** the specific statement the app makes, found in that source (abstract, guideline text, or page).

A source or claim that failed any check was corrected or removed (see the end of this file).

> **Direct reads (November 4, 2026):** after more sites were allowed, the Michigan and Monash food lists, NICE CG61 and the NIDDK page were downloaded and read directly; see their entries. **PubMed** returned a browser-check page instead of article records, and NCBI's official E-utilities API (`eutils.ncbi.nlm.nih.gov`) isn't allowed yet, so journal records are still verified through searches.
>
> **How the checks were done:** the build environment couldn't open these sites directly, so each check used web searches restricted to the official domain (for example `pubmed.ncbi.nlm.nih.gov`, `journals.lww.com`, `nice.org.uk`, `monashfodmap.com`). Before publishing widely, someone should open each "Read more" link and confirm it once more by hand.

## Clinical guidelines

### ACG Clinical Guideline: Management of Irritable Bowel Syndrome (2021)
**Authors:** Lacy BE, Pimentel M, Brenner DM, Chey WD, Keefer LA, Long MD, Moshiree B. *Am J Gastroenterol.* 2021;116(1):17–44. doi:10.14309/ajg.0000000000001036
- Record: [PubMed 33315591](https://pubmed.ncbi.nlm.nih.gov/33315591/) ✓
- Second listing: [journal full text](https://journals.lww.com/ajg/fulltext/10.14309/ajg.0000000000001036~acg-clinical-guideline-management-of-irritable-bowel) and the January 2021 issue contents ✓
- Claims ✓:
  - Recommends a *limited trial* of a low FODMAP diet; the evidence is rated very low quality
  - Suggests celiac blood tests for people with IBS and diarrhea
  - Prefers soluble fiber (such as psyllium) over insoluble fiber (such as wheat bran)
  - Suggests *against* probiotics for overall IBS symptoms
  - Suggests gut-directed psychotherapy
  - Alarm features: rectal bleeding, unintentional weight loss, iron-deficiency anemia, and a family history of colorectal cancer, IBD or celiac disease. Sources disagree on the age cut-off for "new symptoms at an older age" (45 or 50), so the app says "later in life" without a number.

### NICE CG61: Irritable bowel syndrome in adults (last updated 2017)
- **Read directly on nice.org.uk on November 4, 2026** (the Recommendations chapter), after the site was allowed. Confirmed word for word: the red-flag wording (assess for "signs and symptoms of cancer in line with the NICE guideline on suspected cancer" and "inflammatory markers for inflammatory bowel disease"); "Have regular meals and take time to eat"; "at least 8 cups of fluid per day"; "Restrict tea and coffee to 3 cups per day"; "Reduce intake of alcohol and fizzy drinks"; "Limit fresh fruit to 3 portions per day"; low FODMAP advice "only… by a healthcare professional with expertise in dietary management"; "discouraged from eating insoluble fibre (for example, bran)", and soluble fibre "such as ispaghula powder" or oats.
- **Added after the direct read:** NICE 1.2.1.6 (2008), which says people who choose to try probiotics should take one for at least 4 weeks while monitoring the effect. The app now shows this next to the ACG's 2021 advice against probiotics.
- Record: [nice.org.uk/guidance/cg61](https://www.nice.org.uk/guidance/cg61) ✓
- Second listing: [Recommendations chapter](https://www.nice.org.uk/guidance/cg61/chapter/Recommendations), [public information page](https://www.nice.org.uk/guidance/cg61/ifp/chapter/managing-irritable-bowel-syndrome), and the NCBI Bookshelf addendum ✓
- Claims ✓:
  - Assess everyone for "red flag" indicators and refer if present (the current version points to NICE's suspected-cancer guideline, plus inflammatory markers for IBD). The original list included unexplained weight loss, rectal bleeding, a family history of bowel or ovarian cancer, and a lasting change to looser or more frequent stools.
  - Diet and lifestyle advice: regular meals, take time to eat, don't skip meals, at least 8 cups of fluid a day, tea and coffee limited to 3 cups, less alcohol and fewer fizzy drinks, fresh fruit limited to 3 portions a day
  - Further diet advice, such as low FODMAP, should come from a healthcare professional with dietary expertise

### AGA Clinical Practice Update on the Role of Diet in IBS: Expert Review (2022)
**Authors:** Chey WD, Hashash JG, Manning L, Chang L. *Gastroenterology.* 2022;162(6):1737–1745.e5. doi:10.1053/j.gastro.2021.12.248. PMID 35337654. [PubMed](https://pubmed.ncbi.nlm.nih.gov/35337654/) (American Gastroenterological Association)
- Record: [Gastroenterology full text](https://www.gastrojournal.org/article/S0016-5085(21)04084-1/fulltext) ✓
- Second listing: [AGA clinical guidance summary](https://gastro.org/clinical-guidance/the-role-of-diet-in-irritable-bowel-syndrome-ibs/) and the AGA Institute IBS quality indicators, which repeat the same limit ✓
- Claim ✓: the low FODMAP restriction phase should last "no more than 4–6 weeks", followed by reintroduction and personalisation, and patients should be told the expected length of any restrictive diet trial. (The AGA patient page says 2–4 weeks.)

### Canadian Association of Gastroenterology IBS guideline
- Record: [PubMed 31294724](https://pubmed.ncbi.nlm.nih.gov/31294724/) ✓
- Second listing: [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC6507291/) ✓
- Claim ✓: suggests a low FODMAP diet trial and advises *against* a gluten-free diet for IBS (conditional recommendation, very low-quality evidence)

### ACG Guidelines Update: Diagnosis and Management of Celiac Disease (2023)
**Authors:** Rubio-Tapia A, Hill ID, Semrad C, Kelly CP, Greer KB, Limketkai BN, Lebwohl B. *Am J Gastroenterol.* 2023;118(1):59–76. doi:10.14309/ajg.0000000000002075
- Record: [PubMed 36602836](https://pubmed.ncbi.nlm.nih.gov/36602836/) ✓
- Second listing: [journal full text](https://journals.lww.com/ajg/fulltext/2023/01000/american_college_of_gastroenterology_guidelines.17.aspx) and [gi.org](http://gi.org/guideline/diagnosis-and-management-of-celiac-disease/) ✓
- Claim ✓: diagnostic testing should be done while eating gluten. For people already gluten-free, HLA testing comes first, then a supervised gluten challenge.

### BSG guidelines on the management of IBS (2021)
**Authors:** Vasant DH, Paine PA, Black CJ, Houghton LA, Everitt HA, Corsetti M, Agrawal A, Aziz I, Farmer AD, Eugenicos MP, Moss-Morris R, Yiannakou Y, Ford AC. *Gut.* 2021;70:1214–1240. doi:10.1136/gutjnl-2021-324598. (All 13 authors and their order were **confirmed against the Gut article page by the project owner on November 4, 2026**. The seventh author is Anurag Agrawal, so "Agrawal A" is correct; the University of Manchester record's "Aggarwal A" is a misspelling.)
- Record: [PubMed 33903147](https://pubmed.ncbi.nlm.nih.gov/33903147/) ✓ (citation confirmed in several reference lists)
- Second listing: [BSG guideline page](https://www.bsg.org.uk/clinical-resource/british-society-of-gastroenterology-guidelines) and the [Gut full text](https://gut.bmj.com/content/70/7/1214.long) ✓
- Claims ✓: **confirmed by the project owner reading the full text on November 4, 2026:**
  - "First-line dietary advice should be offered to all patients with IBS" (strong; quality of evidence weak)
  - "Food elimination diets based on IgG antibodies are not recommended" (strong; moderate)
  - Soluble fibre such as ispaghula is effective, while insoluble fibre (such as wheat bran) "should be avoided as it may exacerbate symptoms". Soluble fibre should start "at a low dose (3–4 g/day)" and be built up gradually (strong; moderate).
  - Low FODMAP is "a second-line dietary therapy" whose "implementation should be supervised by a trained dietitian", with FODMAPs "reintroduced according to tolerance" (weak; very low)
  - "A gluten-free diet is not recommended in IBS" (weak; very low). The guideline also says any benefit may come mainly from "a reduction in dietary fructan content" rather than from removing gluten.
  - A low FODMAP diet needs close monitoring "to avoid nutritional deficiencies or the development of overly restrictive eating habits", and the guideline recommends screening high-risk patients (for example with the SCOFF questionnaire) before starting.
  - A low FODMAP diet may reduce Bifidobacteria and total bacterial count, and "the long-term consequences of this are unknown".

## University research

### Monash University (developers of the low FODMAP diet)
| Page | Claims ✓ |
|---|---|
| [The 3 steps of the FODMAP diet](https://www.monashfodmap.com/blog/3-phases-low-fodmap-diet/) + [2026 info sheet](https://monashfodmap.com/documents/203/3-step_FODMAP_Diet_2026_A4_info_sheet.pdf) + [Monash Lens history](https://lens.monash.edu/20-years-of-fodmap-the-monash-discovery-that-revolutionised-ibs-care/) | Three steps (restriction, reintroduction, personalisation); restriction lasts 2–6 weeks; swap foods rather than cut out food groups; reintroduction takes about 6–8 weeks (blog) to 8–12 weeks (info sheet), shown in the app as "about 6 to 12 weeks" |
| [Practical tips for reintroduction](https://www.monashfodmap.com/blog/practical-tips-fodmap-reintroduction/), [diary function](https://www.monashfodmap.com/blog/reintroduction-using-diary-function/), [interpreting challenges](https://www.monashfodmap.com/blog/interpreting-reintroduction-challenges/) | Test one group at a time with a food that mainly contains that FODMAP (for example, mango for fructose); Day 1 moderate serve, Day 2 high serve, Day 3 higher or usual serve; a challenge is passed with no symptoms or only minor ones; return to low FODMAP for a few days between challenges |
| [Reintroduction update (2025)](https://www.monashfodmap.com/blog/reintroduction-update/) | Challenge foods and serve sizes were revised in April 2025 |
| [Serving size and FODMAPs](https://www.monashfodmap.com/blog/serving-size-and-fodmaps-why-it-so-important/) | Many foods are low FODMAP in small serves and high in large ones |
| [Garlic and onion infused oils](https://www.monashfodmap.com/blog/all-about-onion-garlic-and-infused-oils-on-the-low-fodmap-diet/) + [FAQ](http://www.monashfodmap.com/about-fodmap-and-ibs/frequently-asked-questions/) + Monash recipes | Fructans dissolve in water but not in fat, so infused oil is low FODMAP; remove the garlic pieces |
| [About FODMAPs and IBS](https://www.monashfodmap.com/about-fodmap-and-ibs/) + [Monash research page](https://monashfodmap.com/about-fodmap-and-ibs/research-monash-university/) | FODMAPs are poorly absorbed, draw water into the bowel, and are fermented by gut bacteria into gas, which stretches the bowel and triggers symptoms |
| [Not a lifetime diet](https://www.monashfodmap.com/blog/low-fodmap-diet-not-lifetime-diet/) | Strict low FODMAP isn't meant to be followed long-term |

### Monash: the "FODMAP gentle" approach
- Record and second listing: [Gentle FODMAP approach](https://www.monashfodmap.com/blog/gentle-fodmap-diet/) and [The FODMAP gentle diet](https://www.monashfodmap.com/blog/the-fodmap-gentle-diet/) on monashfodmap.com ✓
- Claim ✓: a gentler, "bottom-up" approach that limits only the biggest FODMAP sources. A 2022 review states its effect "has not been formally studied", and a later Monash pilot trial is small. So the app describes it only as promising but not fully tested, and gives no response rates.

### *Gastroenterology* 2014 trial (Monash University)
**Authors:** Halmos EP, Power VA, Shepherd SJ, Gibson PR, Muir JG. A diet low in FODMAPs reduces symptoms of irritable bowel syndrome. *Gastroenterology.* 2014;146(1):67–75
- Record: [PubMed 24076059](https://pubmed.ncbi.nlm.nih.gov/24076059/) ✓
- Second listing: [Monash research portal](https://research.monash.edu/en/publications/a-diet-low-in-fodmaps-reduces-symptoms-of-irritable-bowel-syndrom/) and the [journal PDF](https://www.gastrojournal.org/article/s0016-5085(13)01407-8/pdf) ✓
- Claim ✓: in a controlled crossover trial, overall symptom scores were lower on the low FODMAP diet than on a typical Australian diet (22.8 vs 44.9 mm, P < .001)

### *J Nutr* 2012 trial (King's College London)
**Authors:** Staudacher HM, Lomer MCE, Anderson JL, Barrett JS, Muir JG, Irving PM, Whelan K. Fermentable carbohydrate restriction reduces luminal bifidobacteria and gastrointestinal symptoms in patients with IBS. *J Nutr.* 2012;142(8):1510–1518. doi:10.3945/jn.112.159285
- Record: [PubMed 22739368](https://pubmed.ncbi.nlm.nih.gov/22739368/) ✓
- Second listing: [ScienceDirect](https://www.sciencedirect.com/science/article/pii/S0022316622027122) ✓
- Claim ✓: 4 weeks of restriction lowered the concentration and proportion of bifidobacteria

### *Clin Gastroenterol Hepatol* 2025 reintroduction trial (University of Michigan)
**Authors:** Eswaran S, Jencks KJ, Singh P, Rifkin S, Han-Markey T, Chey WD. All FODMAPs Aren't Created Equal: Results of a Randomized Reintroduction Trial in Patients With IBS. *Clin Gastroenterol Hepatol.* 2025;23(2):351–358.e5. doi:10.1016/j.cgh.2024.03.047
- Record: [PubMed 38729390](https://pubmed.ncbi.nlm.nih.gov/38729390/) ✓
- Second listing: [CGH journal PDF](https://www.cghjournal.org/article/S1542-3565(24)00413-0/pdf) and [ClinicalTrials.gov NCT03052439](https://clinicaltrials.gov/study/NCT03052439) ✓
- Claims ✓: patients "reacted to an average of 2 FODMAPs per patient"; fructans (P = .007) and GOS (P = .04) were associated with worse abdominal pain, and fructans and GOS were the most likely to worsen pain and/or bloating. (Search snippets disagree on enrollment numbers, so the app doesn't state a sample size.)

### *Scand J Gastroenterol* 1997: the Bristol Stool Form Scale
**Authors:** Lewis SJ, Heaton KW. Stool form scale as a useful guide to intestinal transit time. *Scand J Gastroenterol.* 1997;32(9):920–924. [doi:10.3109/00365529709011203](https://doi.org/10.3109/00365529709011203)
- Record and second listing: the citation and DOI were confirmed in multiple citing papers, and the scale runs from type 1 (hard lumps) to type 7 (liquid) ✓
- Claim ✓: types 3 and 4 are generally seen as the ideal range (an NHS dietetics leaflet and peer-reviewed reviews). Note that some frameworks also count type 5 as normal.

## Independent trials and reviews (beyond Monash)

### *Gastroenterology* 2017 sham-controlled trial (King's College London)
**Authors:** Staudacher HM, Lomer MCE, Farquharson FM, Louis P, Fava F, Franciosi E, Scholz M, Tuohy KM, Lindsay JO, Irving PM, Whelan K. A diet low in FODMAPs reduces symptoms in patients with IBS and a probiotic restores Bifidobacterium species. *Gastroenterology.* 2017;153(4):936–947. doi:10.1053/j.gastro.2017.06.010
- Record: [PubMed 28625832](https://pubmed.ncbi.nlm.nih.gov/28625832/) ✓
- Second listing: [Gastroenterology full text](https://www.gastrojournal.org/article/S0016-5085(17)35744-X/fulltext) and the [King's College London repository](https://kclpure.kcl.ac.uk/ws/files/75711310/Diet_Low_in_FODMAPs_STAUDACHER_Publishedonline15June2017_GREEN_AAM_CC_BY_NC_ND_.pdf) ✓
- Claim ✓: blinded, sham-diet-controlled trial. In the per-protocol analysis (people who completed the trial), 61% on low FODMAP reported adequate relief vs 39% on the sham diet (P = .042). The app says "people who completed".

### *Am J Gastroenterol* 2016 trial (University of Michigan)
**Authors:** Eswaran SL, Chey WD, Han-Markey T, Ball S, Jackson K. A randomized controlled trial comparing the low FODMAP diet vs. modified NICE guidelines in US adults with IBS-D. *Am J Gastroenterol.* 2016;111(12):1824–1832
- Record: [journal abstract](https://journals.lww.com/ajg/abstract/2016/12000/a_randomized_controlled_trial_comparing_the_low.31.aspx) ✓ (the citation is also confirmed in several PubMed reference lists; the PubMed record itself didn't come up in search)
- Second listing: [Michigan Medicine news release](https://www.michiganmedicine.org/health-lab/clinical-trial-demonstrates-success-low-fodmap-diet) ✓
- Claim ✓: the primary composite endpoint didn't differ (P = .13); low FODMAP gave greater reductions in pain, bloating and urgency; 40–50% reported adequate relief with either diet. The news release's "20% of controls" figure wasn't confirmed, so the app doesn't use it.

### *Gastroenterology* 2015 trial (University of Gothenburg)
**Authors:** Böhn L, Störsrud S, Liljebo T, Collin L, Lindfors P, Törnblom H, Simrén M. Diet low in FODMAPs reduces symptoms of IBS as well as traditional dietary advice. *Gastroenterology.* 2015;149(6):1399–1407
- Record: [PubMed 26255043](https://pubmed.ncbi.nlm.nih.gov/26255043/) ✓
- Second listing: the [Gastroenterology issue contents](https://www.gastrojournal.org/issue/S0016-5085(15)X0012-6) and [trial registry NCT02107625](https://clinicaltrials.gov/study/NCT02107625) (Göteborg University) ✓
- Claim ✓: the abstract reports 50% (low FODMAP) vs 46% (traditional advice) responders after 4 weeks (P = .72), with no evidence that low FODMAP was superior. Note: some later meta-analyses report different responder figures for this trial (for example 57% vs 50%), probably because they used different definitions. The app uses the abstract's numbers.

### *Clin Gastroenterol Hepatol* 2022 trial (University of Sheffield)
**Authors:** Rej A, Sanders DS, Shaw CC, Buckle R, Trott N, Agrawal A, Aziz I. Efficacy and acceptability of dietary therapies in non-constipated IBS: traditional dietary advice vs low FODMAP vs gluten-free. 2022;20(12):2876–2887. PMID 35240330
- Record: [PubMed 35240330](https://pubmed.ncbi.nlm.nih.gov/35240330/) ✓ (PMID and DOI 10.1016/j.cgh.2022.02.045 confirmed via a PubMed reference listing)
- Second listing: [CGH journal PDF](https://www.cghjournal.org/article/S1542-3565(22)00202-6/pdf), [White Rose repository](https://eprints.whiterose.ac.uk/id/eprint/184498/) and [ClinicalTrials.gov NCT04072991](https://clinicaltrials.gov/study/NCT04072991) ✓
- Claim ✓: no difference in response between the three diets; traditional advice was easier and cheaper to follow (the authors' conclusion, plus a UK consensus summary)

### *Gut* 2022 network meta-analysis (University of Leeds)
**Authors:** Black CJ, Staudacher HM, Ford AC. Efficacy of a low FODMAP diet in IBS: systematic review and network meta-analysis. *Gut.* 2022;71(6):1117–1126
- Record: [White Rose university repository](https://eprints.whiterose.ac.uk/id/eprint/182000/) with the [accepted manuscript](https://eprints.whiterose.ac.uk/id/eprint/182000/3/gutjnl-2021-325214R2%20CLEAN.pdf) ✓
- Second listing: the citation (Gut 2022;71:1117–1126) confirmed in several PubMed and PMC reference lists ✓
- Claim ✓: low FODMAP ranked first for all endpoints studied, including global symptoms, abdominal pain and bloating. For bowel habit it ranked first but wasn't statistically superior, so the app mentions only symptoms, pain and bloating.

### MyGINutrition (Michigan Medicine patient resource)
- Record: [myginutrition.com](https://myginutrition.com/) (tools page and low FODMAP food list) ✓
- Second listing: [Michigan Medicine GI Nutrition Therapy page](https://www.uofmhealth.org/conditions-treatments/digestive-and-liver-health/gi-nutrition-therapy), which lists it as a patient resource ✓
- Claim ✓: it's a Michigan Medicine low FODMAP education site (confirmed by the Feb 2018 Health Lab article and a Michigan Medicine story quoting William Chey), with food lists, recipes, label-reading tips and a tracking worksheet. The app links to it as a resource only and doesn't take facts from it.

### Michigan Medicine Health Lab: "The Low FODMAP Diet: A 'Liberating' Route to IBS Relief"
Rene Wisely, Michigan Medicine Health Lab (University of Michigan's academic medical center), **February 26, 2018**. Interview with gastroenterologist Shanti Eswaran, MD
- Record: [the article on michiganmedicine.org](https://www.michiganmedicine.org/health-lab/low-fodmap-diet-liberating-route-ibs-relief), found by a search of the official domain ✓
- Second listing: the article describes Eswaran's US trial, which matches the verified Eswaran 2016 study above ✓
- Full text: **supplied by the project owner on November 4, 2026**, and every quote below was checked against it word for word ✓
- Claims ✓:
  - "At first, the diet is very restrictive… but once patients go through the process and discover what they can and can't eat, they actually find it liberating. That's because they are then able to eat without fear of their meal causing unwanted symptoms." (The app joins the two halves around the article's "says Shanti Eswaran, M.D." attribution.)
  - "The elimination part of the diet is restrictive and not nutritionally complete… Furthermore, it can change the gut flora in ways that we don't completely understand."
  - "Patients like this approach because they get control of their symptoms and they like that it's not a medication-based treatment."
  - The diet is "safest — and most likely to be successful — with guidance from a dietitian".
  - This is a news article, so it's used for context and quotes, not for research findings. Its "about two weeks" of elimination describes the Michigan clinic's protocol; the app keeps Monash's 2–6 weeks.

### Considered but not included
- **Dionne J, Ford AC, Yuan Y, and co-authors (full list not verified), *Am J Gastroenterol* 2018** (McMaster University meta-analysis of gluten-free and low FODMAP diets). The record was confirmed, but its findings were confirmed only once, so it isn't cited.

## Food lists (used by the menu checker, diet score and meal ideas)

The app's master food list (265 flagged words and 182 low-FODMAP words) is in [docs/FOOD_LIST.md](FOOD_LIST.md), with the sources for every food. It's generated from `js/fodmap-data.js` by `scripts/build-food-list.js`, so the document always matches the app.

### Canadian Digestive Health Foundation (C)
**Authors:** Moore K (BSc, RD), Senchuk A (RD). *Understanding the Low FODMAP Diet: Foods, Phases and Tips for Managing IBS.* Canadian Digestive Health Foundation. Updated June 10, 2026. [cdhf.ca](https://cdhf.ca/en/understanding-the-fodmap-diet/)
- What it is: a national charity's patient guide, written by registered dietitians. Not a university or journal source.
- How it was checked: the **full text was supplied by the project owner on November 4, 2026** and read in full. Every food tagged C comes from its Table 1 (high FODMAP) or Table 2 (low FODMAP, with serving sizes).

### Alberta Health Services (A)
**Authors:** Alberta Health Services Nutrition Services registered dietitians (no individual authors named). *Low FODMAP Eating* (404120-NFS). December 2017. [albertahealthservices.ca (PDF)](https://www.albertahealthservices.ca/assets/info/nutrition/if-nfs-low-fodmap-eating-form.pdf)
- What it is: a patient handout from a Canadian provincial public health authority, written by registered dietitians. Not a university or journal source.
- How it was checked: the **full PDF was supplied by the project owner on November 4, 2026** and read in full. The same handout is on AHS's own site at the link above (confirmed by a search of albertahealthservices.ca). Every food tagged A comes from its "Foods to Choose" (with serving sizes) or "Foods to Avoid" tables.
- Note: it's from 2017, before Monash's 2025 retesting.

### Michigan Medicine, MyGINutrition food lists (M)
- [High FODMAP Foods (PDF)](https://myginutrition.com/downloads/High_FODMAP_foods.pdf) and [Low FODMAP Foods (PDF)](https://myginutrition.com/downloads/Low_FODMAP_foods.pdf). **Both were downloaded and read in full on November 4, 2026**, after myginutrition.com was allowed in the build environment.
- The PDFs mark each food's FODMAP group with graphics that can't be read as text, so foods tagged M take their group from the other sources.
- The lists are undated and look roughly 10 years old.

### Monash University, "High and low FODMAP foods" (N)
- [monashfodmap.com page](https://www.monashfodmap.com/about-fodmap-and-ibs/high-and-low-fodmap-foods/) (page copyright 2019). **Downloaded and read in full on November 4, 2026.** It names the main FODMAP group in each food group (for example, celery is rich in mannitol).
- Monash says internet food lists can be inaccurate, and that its app is the authoritative source.

### Accuracy fix after user testing (November 9, 2026)
A tester found that "pretzel" was shown as fine. Two causes were fixed:
1. **Missing foods.** 58 common foods that none of the four sources list were added as the app's inference, each labelled with its reason. They include products usually made with wheat (pretzels, scones, donuts, wontons, quesadillas), dishes usually or often made with onion or garlic (samosas, fried rice, pad thai, curries, kebabs), and sauces, dressings and dips. Monash says sauces "can contain garlic and onion", with soy sauce, barbecue sauce and mayonnaise listed as low. Cereal is tagged N, because Monash lists breakfast cereals as high.
2. **"Not on the list" was treated as "fine".** The menu checker and recipe checker now say "Likely OK" only when they recognise low-FODMAP foods and find nothing high. If nothing is recognised, they say **"Not recognised: ask"**. The daily diet score is no longer given when none of the foods are recognised.

### Online ingredient look-ups and two real menus (November 9, 2026)
- **What the look-up does.** For a food the app doesn't recognise, it searches Open Food Facts for packaged products with that name and counts how many products' ingredients match the app's food list (for example "wheat in 3 of 3 products"). It also shows the Wikipedia summary. These are **not** clinical sources: they say what a food often contains, and the FODMAP judgement still comes from the four food lists.
- **Ingredient language.** Open Food Facts' English ingredient text is sometimes left in French ("farine blanche de blé"). The app now reads the standard English ingredient tags (`en:wheat-flour`) and uses the text only as a fallback.
- **Menu splitting.** Testing with two real menus (a Bavarian restaurant and a curry house) showed that dish descriptions were judged as separate dishes, and that headings such as "SOUPS" and "O12 CURRIES" were treated as dishes. Each dish is now its name plus the description lines under it, and a line is a heading only if every word is a section word (soups, curries, specials and so on).
- **Added as the app's inference:** pakora and bhaji (gram flour batter), tikka and tandoori (yogurt and garlic marinade), spaetzle, chowder, potato salad, Obatzda and dry rubs. "Gram flour" and "chickpea flour" are flagged for GOS (dried legumes), and are no longer read as wheat flour. Other non-wheat flours named by CDHF (rice, corn, buckwheat, millet, quinoa, sorghum, arrowroot) are no longer flagged.

### Changes after reading Michigan and Monash in full
- **Added 26 flagged foods and 56 low-FODMAP foods.** The flagged additions include boysenberry, custard apple, savoy cabbage, tomato paste, carob, textured vegetable protein and vegetarian mince, sausage and salami, and sweeteners such as lactitol, glycerol, polydextrose and fruit juice concentrate.
- **Restored, now sourced (Michigan or Monash):** olives, polenta, canned coconut milk, basil, ginger and other herbs, and asafoetida as an onion swap.
- **Moved from "good" to "amount matters":** almonds and hazelnuts (Michigan: more than 10 is high) and molasses (sources disagree).
- **No longer flagged:** barbecue sauce (Monash lists it as low; the app had guessed it was often made with onion).
- **Reclassified as "amount matters", because the sources disagree:** corn syrup, molasses, rice milk, soy milk (whole soybean vs soy protein), pumpkin, raisins, dried fruit, erythritol, cola, chamomile and oolong tea.
- **Moved from the app's guess to sourced:** falafel (Monash: high in GOS), gravy and marinades (Monash), biscuits and crackers (Monash), gelato (Michigan).
- **Corrected group:** celery is mannitol (Monash), not an unspecified polyol.
- **Not used:** Michigan lists "chia tea", which may be a typo for chai. Because it's unclear, chai keeps only its CDHF source.

### What changed in the app after building the master list
- **Corrected:** grapes had been praised as a low-FODMAP food and suggested as a swap, but CDHF and AHS list them as high. Mozzarella was flagged, but CDHF, AHS and Monash list hard cheeses including mozzarella as low.
- **Removed (no source lists them):** sun-dried tomato, ketchup, taco, burrata, olives, popcorn, polenta, coconut milk, ginger, basil and "asafoetida" as an onion swap.
- **Labelled as the app's own inference:** dish and product words (bread, pasta, pizza, gravy, curry, salsa and so on). The menu checker says "app's guess" for these.
- **Amount matters:** 35 foods where a source gives a low-FODMAP serving or the sources disagree (for example asparagus, grapes, red bell pepper, milk and yogurt). These are flagged "ask or modify" with the serving sizes shown.

## Government health information

### NIH / NIDDK: Eating, Diet, & Nutrition for IBS
- **Read directly on niddk.nih.gov on November 4, 2026.** Confirmed: "Adding fiber to your diet slowly, by 2 to 3 grams a day, may help prevent gas and bloating"; "soluble fiber is more helpful"; trying the low FODMAP diet "for a few weeks", then "slowly adding foods that contain FODMAPs back".
- **Added after the direct read:** NIDDK lists "avoid gluten" as an option a doctor may recommend. The app now notes that this differs from the BSG and Canadian guidelines, rather than presenting one view.
- Record: [niddk.nih.gov page](https://www.niddk.nih.gov/health-information/digestive-diseases/irritable-bowel-syndrome/eating-diet-nutrition) ✓
- Second listing: the NIDDK [IBS overview](https://www.niddk.nih.gov/health-information/digestive-diseases/irritable-bowel-syndrome) and [treatment](https://www.niddk.nih.gov/health-information/digestive-diseases/irritable-bowel-syndrome/treatment) pages ✓
- Claims ✓: add fiber slowly, 2 to 3 grams a day, to prevent gas and bloating; a doctor may suggest trying a low FODMAP diet for a few weeks

## Kidney stones (kidney mode, December 2026)

Every fact in kidney mode was checked against the source pages themselves on December 25, 2026, and each one appears in at least two of the sources below unless noted.

| Fact in the app | Sources |
|---|---|
| Drinking enough, mainly water, is the most important prevention step | NIDDK diet page; NIDDK treatment page; NICE NG118 1.5 |
| Adults: 2.5 to 3 litres of water a day | NICE NG118 1.5 ("adults to drink 2.5 to 3 litres of water per day") |
| Six to eight 8-ounce glasses a day unless you have kidney failure | NIDDK diet and treatment pages |
| Aim for at least 2.5 litres of urine a day | AUA guideline 2014 (Pearle MS, Goldfarb DS, Assimos DG, Curhan G, Denu-Ciocca CJ, Matlaga BR, Monga M, Penniston KL, Preminger GM, Turk TM, White JR), J Urol 192(2):316–324, PMID 24857648; restated in the 2026 AUA update summary. Not quoted: AUA restricts reuse of its guideline text, so the app only states the number and links PubMed. |
| Add fresh lemon juice; avoid carbonated drinks | NICE NG118 1.5; NIDDK treatment page (citrus drinks contain citrate) |
| Salt no more than 6 g a day / sodium under 2,300 mg a day | NICE NG118 1.5; NIDDK diet page |
| Don't restrict calcium; normal 700 to 1,200 mg a day | NICE NG118 1.5; NIDDK diet page ("get enough calcium from foods") |
| High-oxalate foods: nuts and nut products, peanuts, rhubarb, spinach, wheat bran | NIDDK diet page (one source: NIDDK's own list) |
| Limit animal protein; swap in beans, dried peas, lentils | NIDDK diet page. NICE says the evidence is inconclusive, and the app says so. |
| Calcium oxalate stones are the most common type | NIDDK Definition & Facts page |
| DASH diet lowers risk; being overweight raises it | NIDDK diet page (cites Taylor, Fung, Curhan, JASN 2009) |
| Symptoms that need a doctor right away | NIDDK Symptoms & Causes page |
| Vomiting and dehydration may need hospital IV fluids | NIDDK treatment page |
| Fever or chills with a stone: infected stone, risk of sepsis, emergency | Yoo MJ, Pelletier J, Koyfman A, Long B. Am J Emerg Med 2024;75:137–142, PMID 37950981; NIDDK lists fever and chills as symptoms |
| Stone analysis; blood calcium test | NICE NG118 1.4 |
| 24-hour urine test; potassium citrate and other medicines | NIDDK treatment page; NICE NG118 1.6 (potassium citrate) |

Links:
- NIDDK, Eating, Diet, & Nutrition for Kidney Stones: https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/eating-diet-nutrition
- NIDDK, Symptoms & Causes: https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/symptoms-causes
- NIDDK, Treatment: https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/treatment
- NIDDK, Definition & Facts: https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/definition-facts
- NICE NG118 recommendations: https://www.nice.org.uk/guidance/ng118/chapter/Recommendations
- AUA guideline on PubMed: https://pubmed.ncbi.nlm.nih.gov/24857648/
- Infected urolithiasis review on PubMed: https://pubmed.ncbi.nlm.nih.gov/37950981/

Still to check: the full 2026 AUA guideline text (auanet.org isn't reachable from the build environment).

## Migraine (migraine mode, December 2026)

Checked against NICE CG150 (read in full, last updated June 3, 2025) and the PubMed abstracts below on December 30, 2026.

| Fact in the app | Sources |
|---|---|
| Keep a headache diary for at least 8 weeks: frequency, duration, severity, symptoms, all medicines, possible triggers, link to periods | NICE CG150 1.1.3, 1.1.4; use it to monitor treatment, 1.3.1 |
| Menstrual-related migraine is diagnosed from at least 2 cycles of diary | NICE CG150 1.2 (menstrual-related migraine) |
| Medication overuse headache: triptans, opioids, ergots or combination painkillers on 10+ days a month, or paracetamol, aspirin or an NSAID on 15+ days a month, for 3+ months | NICE CG150 1.2.7; treated by withdrawing the overused medicine (NICE, medication overuse headache section) |
| Warning signs: sudden onset peaking within 5 minutes, new neurological deficit, worsening with fever, recent head injury, a big change in the headache | NICE CG150 1.1.1; SNNOOP10 red flags (Do TP, Remmers A, Schytz HW, Schankin C, Nelson SE, Obermann M, Hansen JM, Sinclair AJ, Gantenbein AR, Schoonman GG. Neurology 2019;92(3):134–144, PMID 30587518) |
| Typical aura: flickering lights, spots or lines, partial loss of vision, numbness or pins and needles, speech disturbance | NICE CG150 1.2 |
| Don't routinely offer combined hormonal contraception with migraine with aura | NICE CG150 (combined hormonal contraceptive use) |
| Trigger percentages (stress 79.7%, hormones in women 65.1%, not eating 57.3%, weather 53.2%, sleep disturbance 49.8%, perfume or odour 43.7%, neck pain 38.4%, lights 38.1%, alcohol 37.8%, smoke 35.7%, sleeping late 32.0%, heat 30.3%, food 26.9%, exercise 22.1%); 75.9% reported triggers | Kelman L. Cephalalgia 2007;27(5):394–402, PMID 17403039 (one study of 1,207 patients; quoted exactly) |
| Alcohol and caffeine are the most common diet triggers; overall evidence is low quality | Hindiyeh NA, Zhang N, Farrar M, Banerjee P, Lombard L, Aurora SK. Headache 2020;60(7):1300–1316, PMID 32449944; Poboży T, Janowski K, Michalak K, Poboży K, Domańska-Poboża J, Konarski W, Chuść I. Nutrients 2025;17(21):3471, PMID 41228543 |
| Caffeine withdrawal and MSG (in liquid) have the strongest provocation evidence; aspartame mixed (2 positive, 2 negative); gluten, histamine foods and alcohol modest, observational | Martin VT, Vij B. Headache 2016;56(9):1543–1552, PMID 27699780 |
| Mediterranean-style eating linked to fewer migraine days (observational) | Poboży et al. 2025, PMID 41228543 |

App design choices, not medical claims: the 4-week one-at-a-time trigger test, counting a trigger for headaches on the same or next day, and the "heads up" shown 2 days before each NICE medicine threshold.

Links:
- NICE CG150 recommendations: https://www.nice.org.uk/guidance/cg150/chapter/Recommendations
- https://pubmed.ncbi.nlm.nih.gov/17403039/ · https://pubmed.ncbi.nlm.nih.gov/32449944/ · https://pubmed.ncbi.nlm.nih.gov/27699780/ · https://pubmed.ncbi.nlm.nih.gov/41228543/ · https://pubmed.ncbi.nlm.nih.gov/30587518/

## App data (not medical)
- Safari's 7-day limit on website storage, and the home-screen exemption: [WebKit blog (2020)](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/), [WebKit tracking prevention](https://webkit.org/tracking-prevention/), and WebKit bug reports ✓

## Corrected or removed after checking
| Previously in the app | What changed |
|---|---|
| "In a University of Michigan study, patients reacted to an average of two groups" | **Removed, then restored.** The first search didn't find it. A later search found it in the paper itself ("patients reacted to an average of 2 FODMAPs per patient"), so it now passes all three checks and is back in the app. |
| Red flags: "symptoms that started after age 50", "fever, symptoms that wake you at night", "family history of celiac disease" | **Corrected** to the NICE and ACG lists. The age number was removed because sources disagree. |
| NIDDK: "write down what you eat… share with your doctor" | **Removed.** That advice is on NIDDK's *gas* page, not its IBS page. |
| NIDDK: "several smaller meals may help" | **Removed.** It came from an archived 2012 page and isn't on the current site. It was replaced with NICE's regular-meals advice. |
| "Return to strict low FODMAP for 2–3 days" between challenges | **Corrected** to "a few days, until symptoms settle". Monash gives no fixed number. |
| Reintroduction "8 to 12 weeks" | **Corrected** to "about 6 to 12 weeks", to cover both Monash figures. |
| BSG credited for dietitian supervision and the gluten-free advice | **Changed** to NICE and the Canadian guideline until the BSG wording was confirmed. **BSG reinstated** after the owner checked the full text, which also added: soluble fibre starting at 3–4 g/day, avoiding wheat bran, no IgG food tests, and eating-disorder screening. |
| Specific challenge amounts (for example "½ cup milk on Day 1") | **Removed.** They weren't from a verified source. The app now uses Monash's verified structure (moderate serve, then a larger serve, then your usual amount) and tells people to ask their dietitian for exact amounts. |
| "Mango or honey" for the fructose test | **Changed** to mango only, which is Monash's verified example. |
| ACG credited for "long-term restriction reduces gut bacteria" | **Changed** to Staudacher 2012, the primary study. |
| "Most people know whether it's helping by 2 to 4 weeks" (check-in card) | **Replaced** with the AGA guidance: no more than 4–6 weeks. The original sentence had no source. |
| "Fatty meals" in the NICE drinks-and-meals advice | **Removed.** It wasn't in the verified NICE text. |
| "Spread fruit out: one serve per meal" tip | **Changed** to NICE's "about 3 portions a day". |
| "Spread fruit out" in Learn, Phase 1 | **Changed** to NICE's "about 3 portions a day". |
| NIDDK credited for "rule out other conditions first" | **Changed** to NICE and ACG. |
| Monash app has serving sizes for "thousands of foods" | **Removed** the number, which wasn't verified. |
| NICE first-line advice included "gradual soluble fiber" | **Removed.** It wasn't in the verified NICE text. Fiber advice is credited to ACG and NIDDK instead. |
| BSG credited alongside ACG in several places | **Removed.** Only verified sources are cited. |

## About the Monash FODMAP app
The Monash University FODMAP Diet app is made by the Monash department that developed the diet, but it's a paid app that couldn't be checked for this project. So the app is **not used as a source of facts**. IBS Domination cites only Monash's public university web pages, which passed all three checks, and mentions the app only as an optional food guide. Exact serving sizes are left to each person's dietitian.

## Not yet verified (please review)
- **Example test foods** other than mango (milk, mushrooms, wheat bread, garlic, onion, lentils). These are labeled as common examples, and the app tells people to confirm them with their dietitian.
- **The book quotes** on the Today screen. These are from public-domain classics; check them against the original texts.
- **Tips without a "Read more" link** (for example "hard cheeses are low in lactose"). These are general knowledge and don't cite a source.
