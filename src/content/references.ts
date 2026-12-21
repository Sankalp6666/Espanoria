/**
 * Sources for every research-based or factual claim on the home page.
 * Claims link to these by id, and the full list is shown at the bottom of the
 * page (Indian advertising rules require the source and date of research claims).
 *
 * Date-sensitive items to re-check before publishing updates: speaker numbers
 * (Instituto Cervantes publishes a new yearbook each October), university
 * admission pages, and exam-board syllabuses.
 */
export type Reference = {
  /** Short in-text label, e.g. "Cepeda et al., 2006". */
  short: string;
  citation: string;
  url?: string;
};

export const references = {
  bahrick1984: {
    short: "Bahrick, 1984",
    citation:
      "Bahrick, H. P. (1984). Semantic memory content in permastore: Fifty years of memory for Spanish learned in school. Journal of Experimental Psychology: General, 113(1), 1–29.",
    url: "https://doi.org/10.1037/0096-3445.113.1.1",
  },
  cepeda2006: {
    short: "Cepeda et al., 2006",
    citation:
      "Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. Psychological Bulletin, 132(3), 354–380.",
    url: "https://doi.org/10.1037/0033-2909.132.3.354",
  },
  dunlosky2013: {
    short: "Dunlosky et al., 2013",
    citation:
      "Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving students' learning with effective learning techniques: Promising directions from cognitive and educational psychology. Psychological Science in the Public Interest, 14(1), 4–58.",
    url: "https://doi.org/10.1177/1529100612453266",
  },
  roediger2006: {
    short: "Roediger & Karpicke, 2006",
    citation:
      "Roediger, H. L., III, & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255.",
    url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x",
  },
  karpicke2008: {
    short: "Karpicke & Roediger, 2008",
    citation:
      "Karpicke, J. D., & Roediger, H. L., III (2008). The critical importance of retrieval for learning. Science, 319(5865), 966–968.",
    url: "https://doi.org/10.1126/science.1152408",
  },
  craik1975: {
    short: "Craik & Tulving, 1975",
    citation:
      "Craik, F. I. M., & Tulving, E. (1975). Depth of processing and the retention of words in episodic memory. Journal of Experimental Psychology: General, 104(3), 268–294.",
    url: "https://doi.org/10.1037/0096-3445.104.3.268",
  },
  hulstijn2001: {
    short: "Hulstijn & Laufer, 2001",
    citation:
      "Hulstijn, J. H., & Laufer, B. (2001). Some empirical evidence for the involvement load hypothesis in vocabulary acquisition. Language Learning, 51(3), 539–558.",
    url: "https://doi.org/10.1111/0023-8333.00164",
  },
  norris2000: {
    short: "Norris & Ortega, 2000",
    citation:
      "Norris, J. M., & Ortega, L. (2000). Effectiveness of L2 instruction: A research synthesis and quantitative meta-analysis. Language Learning, 50(3), 417–528.",
    url: "https://doi.org/10.1111/0023-8333.00136",
  },
  spada2010: {
    short: "Spada & Tomita, 2010",
    citation:
      "Spada, N., & Tomita, Y. (2010). Interactions between type of instruction and type of language feature: A meta-analysis. Language Learning, 60(2), 263–308.",
    url: "https://doi.org/10.1111/j.1467-9922.2010.00562.x",
  },
  swain1985: {
    short: "Swain, 1985",
    citation:
      "Swain, M. (1985). Communicative competence: Some roles of comprehensible input and comprehensible output in its development. In S. Gass & C. Madden (Eds.), Input in Second Language Acquisition (pp. 235–253). Rowley, MA: Newbury House.",
  },
  mackey2007: {
    short: "Mackey & Goo, 2007",
    citation:
      "Mackey, A., & Goo, J. (2007). Interaction research in SLA: A meta-analysis and research synthesis. In A. Mackey (Ed.), Conversational Interaction in Second Language Acquisition (pp. 407–453). Oxford: Oxford University Press.",
  },
  lyster2010: {
    short: "Lyster & Saito, 2010",
    citation:
      "Lyster, R., & Saito, K. (2010). Oral feedback in classroom SLA: A meta-analysis. Studies in Second Language Acquisition, 32(2), 265–302.",
    url: "https://doi.org/10.1017/S0272263109990520",
  },
  teimouri2019: {
    short: "Teimouri et al., 2019",
    citation:
      "Teimouri, Y., Goetze, J., & Plonsky, L. (2019). Second language anxiety and achievement: A meta-analysis. Studies in Second Language Acquisition, 41(2), 363–387.",
    url: "https://doi.org/10.1017/S0272263118000311",
  },
  horwitz1986: {
    short: "Horwitz et al., 1986",
    citation:
      "Horwitz, E. K., Horwitz, M. B., & Cope, J. (1986). Foreign language classroom anxiety. The Modern Language Journal, 70(2), 125–132.",
    url: "https://doi.org/10.1111/j.1540-4781.1986.tb05256.x",
  },
  hartshorne2018: {
    short: "Hartshorne et al., 2018",
    citation:
      "Hartshorne, J. K., Tenenbaum, J. B., & Pinker, S. (2018). A critical period for second language acquisition: Evidence from 2/3 million English speakers. Cognition, 177, 263–277.",
    url: "https://doi.org/10.1016/j.cognition.2018.04.007",
  },
  munoz2006: {
    short: "Muñoz, 2006",
    citation:
      "Muñoz, C. (Ed.) (2006). Age and the Rate of Foreign Language Learning. Clevedon: Multilingual Matters.",
  },
  ibDpLanguage: {
    short: "IB, Learning a language in the DP",
    citation:
      "International Baccalaureate Organization. Learning a language in the Diploma Programme (accessed October 2026); and Language ab initio guide, first assessment 2020 (2018).",
    url: "https://ibo.org/programmes/diploma-programme/what-is-the-dp/learning-a-language/",
  },
  ibMypLanguage: {
    short: "IB, MYP language acquisition",
    citation:
      "International Baccalaureate Organization. MYP Language acquisition (accessed October 2026); and MYP Subject Brief: Language acquisition (2020).",
    url: "https://ibo.org/programmes/middle-years-programme/curriculum/language-acquisition/",
  },
  ibLanguageB: {
    short: "IB Language B guide",
    citation:
      "International Baccalaureate Organization (2018, updated 2019). Diploma Programme Language B guide and Language ab initio guide, first assessment 2020. New courses begin teaching in August 2027 (first assessment May 2029).",
  },
  cambridge0530: {
    short: "Cambridge IGCSE Spanish 0530 syllabus",
    citation:
      "Cambridge University Press & Assessment (2022). Cambridge IGCSE Spanish 0530: Syllabus for examination in 2025, 2026 and 2027.",
    url: "https://www.cambridgeinternational.org/Images/664626-2025-2027-syllabus.pdf",
  },
  oxfordaqa9269: {
    short: "OxfordAQA 9269 qualification page",
    citation: "OxfordAQA. International GCSE Spanish (9269): qualification page (accessed October 2026).",
    url: "https://www.oxfordaqa.com/qualification/international-gcse-spanish-9269/",
  },
  cisceSpanish: {
    short: "CISCE ICSE Spanish syllabus",
    citation:
      "Council for the Indian School Certificate Examinations. ICSE Regulations and Syllabuses: Modern Foreign Languages — Spanish, Classes IX–X.",
  },
  universities: {
    short: "University admission pages, 2026",
    citation:
      "Harvard College, 'Are there secondary school course requirements for admission?'; Princeton University, 'Before You Apply'; Stanford University, 'Preparing for Stanford Academics'; University of California, 'Subject requirement (A–G)'. All accessed October 2026.",
    url: "https://college.harvard.edu/resources/faq/are-there-secondary-school-course-requirements-admission",
  },
  nep2020: {
    short: "NEP 2020, para 4.20",
    citation:
      "Ministry of Human Resource Development, Government of India (2020). National Education Policy 2020, paragraph 4.20.",
    url: "https://ncert.nic.in/pdf/nep/NEP_2020.pdf",
  },
  cenoz2003: {
    short: "Cenoz, 2003",
    citation:
      "Cenoz, J. (2003). The additive effect of bilingualism on third language acquisition: A review. International Journal of Bilingualism, 7(1), 71–87.",
    url: "https://doi.org/10.1177/13670069030070010501",
  },
  hirosh2018: {
    short: "Hirosh & Degani, 2018",
    citation:
      "Hirosh, Z., & Degani, T. (2018). Direct and indirect effects of multilingualism on novel language learning: An integrative review. Psychonomic Bulletin & Review, 25(3), 892–916.",
    url: "https://doi.org/10.3758/s13423-017-1315-7",
  },
  adesope2010: {
    short: "Adesope et al., 2010",
    citation:
      "Adesope, O. O., Lavin, T., Thompson, T., & Ungerleider, C. (2010). A systematic review and meta-analysis of the cognitive correlates of bilingualism. Review of Educational Research, 80(2), 207–245.",
    url: "https://doi.org/10.3102/0034654310368803",
  },
  bialystok2012: {
    short: "Bialystok & Barac, 2012",
    citation:
      "Bialystok, E., & Barac, R. (2012). Emerging bilingualism: Dissociating advantages for metalinguistic awareness and executive control. Cognition, 122(1), 67–73.",
    url: "https://doi.org/10.1016/j.cognition.2011.08.003",
  },
  lehtonen2018: {
    short: "Lehtonen et al., 2018",
    citation:
      "Lehtonen, M., Soveri, A., Laine, A., Järvenpää, J., de Bruin, A., & Antfolk, J. (2018). Is bilingualism associated with enhanced executive functioning in adults? A meta-analytic review. Psychological Bulletin, 144(4), 394–425.",
    url: "https://doi.org/10.1037/bul0000142",
  },
  mukadam2017: {
    short: "Mukadam et al., 2017",
    citation:
      "Mukadam, N., Sommerlad, A., & Livingston, G. (2017). The relationship of bilingualism compared to monolingualism to the risk of cognitive decline or dementia: A systematic review and meta-analysis. Journal of Alzheimer's Disease, 58(1), 45–54.",
    url: "https://doi.org/10.3233/JAD-170131",
  },
  cervantes2025: {
    short: "Instituto Cervantes, 2025",
    citation:
      "Instituto Cervantes (2025). El español: lengua para el mundo 2025, in El español en el mundo. Anuario del Instituto Cervantes 2025. Madrid: Instituto Cervantes.",
    url: "https://cvc.cervantes.es/lengua/anuario/anuario_25/elm/p01.htm",
  },
  unLanguages: {
    short: "United Nations",
    citation: "United Nations. Official languages (accessed October 2026).",
    url: "https://www.un.org/en/our-work/official-languages",
  },
  fsi: {
    short: "US Foreign Service Institute",
    citation:
      "U.S. Department of State, Foreign Service Institute. Foreign Language Training: language difficulty categories (accessed October 2026).",
    url: "https://www.state.gov/foreign-language-training/",
  },
  seymour2003: {
    short: "Seymour et al., 2003",
    citation:
      "Seymour, P. H. K., Aro, M., & Erskine, J. M. (2003). Foundation literacy acquisition in European orthographies. British Journal of Psychology, 94(2), 143–174.",
    url: "https://doi.org/10.1348/000712603321661859",
  },
  hualde2005: {
    short: "Hualde, 2005; Ohala, 1994",
    citation:
      "Hualde, J. I. (2005). The Sounds of Spanish. Cambridge: Cambridge University Press; and Ohala, M. (1994). Hindi. Journal of the International Phonetic Association, 24(1), 35–38.",
  },
  lubliner2011: {
    short: "Lubliner & Hiebert, 2011",
    citation:
      "Lubliner, S., & Hiebert, E. H. (2011). An analysis of English–Spanish cognates as a source of general academic language. Bilingual Research Journal, 34(1), 76–93.",
    url: "https://doi.org/10.1080/15235882.2011.568589",
  },
  nobelUnesco: {
    short: "Nobel Prize; UNESCO",
    citation:
      "Nobel Prize Outreach. All Nobel Prizes in Literature (to 2025); UNESCO Representative List of the Intangible Cultural Heritage of Humanity: Flamenco (2010), Tango (2009), Indigenous festivity dedicated to the dead (2008).",
    url: "https://www.nobelprize.org/prizes/lists/all-nobel-prizes-in-literature/",
  },
  meaSpain2026: {
    short: "MEA, India–Spain brief, 2026",
    citation:
      "Ministry of External Affairs, Government of India (April 2026). India–Spain Bilateral Brief.",
    url: "https://www.mea.gov.in/Portal/ForeignRelation/India-Spain_Bilateral_Brief_17042026_1.pdf",
  },
  dele: {
    short: "Instituto Cervantes, DELE",
    citation: "Instituto Cervantes. ¿Qué son los DELE? (accessed October 2026).",
    url: "https://examenes.cervantes.es/es/dele/que-es",
  },
  ibMypGuide: {
    short: "IB, MYP Language acquisition guide",
    citation:
      "International Baccalaureate Organization (2020). MYP: Language acquisition guide, for use from September 2020 or January 2021. Copy hosted on a school website.",
    url: "https://franklin2017.s3.amazonaws.com/2/ckeditor/Language%20acquisition%20Sept%2020%20Jan%2021_v14yCq_pQG.pdf",
  },
  ibMypBrief: {
    short: "IB, MYP subject brief: Language acquisition",
    citation:
      "International Baccalaureate Organization (2020). MYP Subject Brief: Language acquisition (from 2020). Copy hosted on a school website.",
    url: "https://www.woodstockschool.in/wp-content/uploads/2021/07/myp-brief-language-acquisition-2020-en.pdf",
  },
  ibLanguageBGuide: {
    short: "IB, DP Language B guide",
    citation:
      "International Baccalaureate Organization (2018). Diploma Programme: Language B guide, first assessment 2020. Copy hosted on a school website.",
    url: "https://dp.uwcea.org/docs/Language%20B%20Guide.pdf",
  },
  ibAbInitioGuide: {
    short: "IB, DP Language ab initio guide",
    citation:
      "International Baccalaureate Organization (2018). Diploma Programme: Language ab initio guide, first assessment 2020. Copy hosted on a school website.",
    url: "https://dp.uwcea.org/docs/Language%20ab%20initio%20Guide.pdf",
  },
  cisceRegs2027: {
    short: "CISCE, ICSE Regulations, Year 2027",
    citation:
      "Council for the Indian School Certificate Examinations (2025). ICSE Year 2027: Regulations for Examination, Indian Certificate of Secondary Education (ICSE), February 2025. Copy hosted on a school website.",
    url: "https://www.sfcjhs.org/img/NoticeBoard/ICSE_2027_Regulations.pdf",
  },
  cisceSpanish2027: {
    short: "CISCE, ICSE Year 2027, Modern Foreign Languages Group-I",
    citation:
      "Council for the Indian School Certificate Examinations (2025). ICSE Examination Year 2027: Modern Foreign Languages, Group-I (includes Spanish, 36), February 2025. Copy hosted on an education portal.",
    url: "https://cdn.aglasem.com/aglasem-doc/400e15a6-f4b6-11e9-a7a2-02f21f5619c4/400e15a6-f4b6-11e9-a7a2-02f21f5619c4.pdf",
  },
  cisceSpanish2028: {
    short: "CISCE, ICSE Year 2028, Modern Foreign Languages Group-I",
    citation:
      "Council for the Indian School Certificate Examinations (2026). ICSE Examination Year 2028: Modern Foreign Languages, Group-I (includes Spanish, 36), January 2026. Copy hosted on an education portal.",
    url: "https://cdn.aglasem.com/aglasem-doc/49abe20e-014c-11ee-a7cf-0a5e36bc6706/49abe20e-014c-11ee-a7cf-0a5e36bc6706.pdf",
  },
  cisceMflGroup2Y2027: {
    short: "CISCE, ICSE Year 2027, Modern Foreign Languages Group-II",
    citation:
      "Council for the Indian School Certificate Examinations (2025). ICSE Examination Year 2027: Modern Foreign Languages, Group-II (includes Spanish, 85), February 2025. Copy hosted on an education portal.",
    url: "https://cdn.aglasem.com/aglasem-doc/9cf244cb-cca5-4fb5-b45f-02a3cef69689/9cf244cb-cca5-4fb5-b45f-02a3cef69689.pdf",
  },
  cisceMflGroup3Y2027: {
    short: "CISCE, ICSE Year 2027, Modern Foreign Languages Group-III",
    citation:
      "Council for the Indian School Certificate Examinations (2025). ICSE Examination Year 2027: Modern Foreign Languages, Group-III (includes Spanish, 54), February 2025. Copy hosted on an education portal.",
    url: "https://cdn.aglasem.com/aglasem-doc/5af1423c-b95f-4203-a165-6464643c009a/5af1423c-b95f-4203-a165-6464643c009a.pdf",
  },
  cbseCircular2026: {
    short: "CBSE, Circular Acad-49/2026 (three-language scheme)",
    citation:
      "Central Board of Secondary Education (2026). Circular No. Acad-49/2026, 10 July 2026: Guidelines for Implementation of Three-Language Scheme from academic Session 2026-27 onwards.",
    url: "https://cbseacademic.nic.in/web_material/Circulars/2026/49_Circular_2026.pdf",
  },
  cbseSpanish2026: {
    short: "CBSE, Spanish (Code 096), Classes IX and X, 2026-27",
    citation:
      "Central Board of Secondary Education. Spanish (Code 096), Classes IX and X, curriculum 2026-27: syllabus and examination structure.",
    url: "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Spanish_SecP1_2026-27.pdf",
  },
  cbseCurriculum2026: {
    short: "CBSE, Introduction to Secondary Curriculum, Part 1, 2026-27",
    citation:
      "Central Board of Secondary Education. Introduction to Secondary Curriculum, Part 1, 2026-27: the three-language scheme, school autonomy and the list of subjects.",
    url: "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Curriculum_SecP1_2026-27.pdf",
  },
  cambridge0530New: {
    short: "Cambridge IGCSE Spanish 0530, syllabus for 2028–2030",
    citation:
      "Cambridge University Press & Assessment (2025). Cambridge IGCSE Spanish 0530: Syllabus for examination in 2028, 2029 and 2030.",
    url: "https://www.cambridgeinternational.org/Images/743350-2028-2030-syllabus.pdf",
  },
  oxfordaqa9269Spec: {
    short: "OxfordAQA 9269 specification (PDF)",
    citation: "OxfordAQA. International GCSE Spanish (9269) specification, for exams from May/June 2025.",
    url: "https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-gcse-spanish-specification.pdf",
  },
  deleMinistry: {
    short: "Spain's Ministry of Education, DELE",
    citation:
      "Ministry of Education, Vocational Training and Sports, Spain. DELE: Diplomas de Español como Lengua Extranjera (Instituto Cervantes), UK and Ireland education office (accessed October 2026).",
    url: "https://www.educacionfpydeportes.gob.es/reinounido/en/dele-ic.html",
  },
  deleLaw: {
    short: "Real Decreto 1137/2002 (DELE)",
    citation:
      "Real Decreto 1137/2002, por el que se regulan los diplomas de español como lengua extranjera (DELE). Boletín Oficial del Estado, consolidated text (BOE-A-2002-21672).",
    url: "https://www.boe.es/buscar/pdf/2002/BOE-A-2002-21672-consolidado.pdf",
  },
  deleEscolar: {
    short: "BOE-A-2021-1902, DELE for school students",
    citation:
      "Boletín Oficial del Estado (2021), BOE-A-2021-1902, Annex I: Instituto Cervantes DELE exam-centre rules, including the age range for DELE A1 and A2/B1 for school students.",
    url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2021-1902",
  },
  deleTerms: {
    short: "Instituto Cervantes, DELE terms (2024)",
    citation: "Instituto Cervantes (2024). DELE diploma application form and terms and conditions (English).",
    url: "https://www.exteriores.gob.es/Embajadas/pretoria/es/Comunicacion/Noticias/Documents/application_form_dele_diploma_2024_instituto_cervantes_eng.pdf",
  },
} satisfies Record<string, Reference>;

export type ReferenceId = keyof typeof references;
