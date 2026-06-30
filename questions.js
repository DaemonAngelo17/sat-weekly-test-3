// SAT Practice Test Questions Database (40 items: 15 Reading & Writing, 25 Mathematics)
const satQuestions = [
  // ==================== READING & WRITING (15 ITEMS) ====================
  {
    id: 1,
    section: "rw",
    skill: "Verb Agreement (Number and Tense)",
    passage: "For several decades, oceanographers have suspected that geothermal vents on the ocean floor harbor unique organisms that thrive in environments once thought entirely uninhabitable. Recently, the team of molecular biologists at the research institute, having analyzed samples from over a dozen disparate deep-sea hydrothermal vents, ______ published a groundbreaking paper detailing several newly discovered extremophilic bacteria. These microscopic lifeforms utilize chemosynthesis rather than photosynthesis to produce energy, offering vital clues about the biochemical limitations of terrestrial life and where else it might exist in the solar system.",
    graph: "",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      "has",
      "have",
      "having",
      "has been"
    ],
    correctAnswer: 0, // 'has' matches singular subject 'team'
    explanation: "The subject of the sentence is the singular collective noun 'team' ('the team of molecular biologists'). Although 'biologists' is plural, it is part of a prepositional phrase modifying 'team'. The main verb must agree with 'team', which requires the singular 'has'."
  },
  {
    id: 2,
    section: "rw",
    skill: "Verb Agreement (Number and Tense)",
    passage: "Standard scientific consensus has long held that Mars lost its liquid water over three billion years ago due to the thinning of its atmosphere and the weakening of its magnetic field. However, recent geological surveys of the Martian plains suggest that liquid water, which researchers previously believed had evaporated billions of years ago, ______ in small, subsurface pockets protected from solar radiation. If verified, these underground reservoirs could contain active microbial ecosystems, profoundly changing our understanding of planetary habitability and resource availability for future human exploration.",
    graph: "",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      "exist",
      "exists",
      "existing",
      "to exist"
    ],
    correctAnswer: 1, // 'exists' matches singular subject 'liquid water'
    explanation: "The singular subject is 'liquid water' (with an intervening parenthetical relative clause 'which researchers... years ago'). Therefore, the singular verb 'exists' is required to maintain correct subject-verb agreement."
  },
  {
    id: 3,
    section: "rw",
    skill: "Verb Agreement (Number and Tense)",
    passage: "The Laki eruption of 1783 was one of the most catastrophic volcanic events in recorded history, releasing massive quantities of sulfur dioxide that caused global temperature drops and widespread crop failures. Although the early volcanic history of Iceland is well-documented, the precise geochemical processes that triggered the Laki eruption of 1783 ______ remain a subject of intense academic debate. Geophysicists continue to analyze basaltic glass and isotopic compositions from the site, hoping to resolve whether a deep-mantle plume or shallow crustal interactions played the dominant role.",
    graph: "",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      "stills",
      "still",
      "stilled",
      "to still"
    ],
    correctAnswer: 1, // 'still' matches plural subject 'processes'
    explanation: "The subject of the subordinate clause is the plural noun phrase 'the precise geochemical processes.' Thus, the plural adverbial verb construct 'still remain' is grammatically correct."
  },
  {
    id: 4,
    section: "rw",
    skill: "Complete Sentences vs. Fragments",
    passage: "Prior to the digital era, historical museums struggled to share inventory records with researchers from other institutions. Before the implementation of the new digital cataloging system in 1998, museum archivists manually recorded every acquisition on physical index cards ______ a tedious task that restricted cross-referencing capabilities. This cumbersome archiving method meant that finding related artifacts often required days of manual sorting, highlighting the urgent need for database computerization.",
    graph: "",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      "; which was",
      ",",
      "—",
      ". Which was"
    ],
    correctAnswer: 2, // '—' is correct as an em-dash separating an appositive clause
    explanation: "An em-dash is appropriate here to connect the main clause with the modifying noun phrase 'a tedious task...' that serves as an appositive, describing the entire manual recording process."
  },
  {
    id: 5,
    section: "rw",
    skill: "Commas",
    passage: "For years, medical textbooks described the adult human brain as a static organ incapable of generating new cells or structural pathways. Today, Dr. Evelyn Green's research on neuroplasticity demonstrates that the human brain can adapt to damage by rerouting neural pathways ______ a finding that has profound implications for stroke rehabilitation. By studying how patients regain motor control after neural trauma, her lab has developed targeted cognitive therapies that encourage cortical reorganization and functional recovery.",
    graph: "",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      ",",
      ";",
      ":",
      "and"
    ],
    correctAnswer: 0, // comma is correct here to attach the appositive phrase
    explanation: "A comma is required to separate the main clause from the non-essential descriptive appositive phrase 'a finding that has...' at the end of the sentence."
  },
  {
    id: 6,
    section: "rw",
    skill: "Semicolons",
    passage: "In the mid-20th century, publishing a book was a major financial and logistical undertaking controlled by a small group of large publishing houses. The transition from mechanical typesetting to digital desktop publishing revolutionized the print industry ______ it dramatically reduced production overhead and allowed independent writers to self-publish. Consequently, the volume of niche periodicals and self-published literature expanded exponentially, democratizing access to the written word.",
    graph: "",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      ",",
      ";",
      ", and although",
      "because,"
    ],
    correctAnswer: 1, // Semicolon separates two independent clauses
    explanation: "The sentence contains two independent clauses: 'The transition... industry' and 'it dramatically... self-publish.' A semicolon is the correct punctuation to link them without coordinating conjunctions."
  },
  {
    id: 7,
    section: "rw",
    skill: "Colons",
    passage: "The bronze age trade networks in the Mediterranean were far more extensive and integrated than previously recognized. Archaeologists excavating the ruins of the ancient city-state discovered artifacts that suggested the society imported a wide range of goods ______ raw copper from Cyprus, tin from Cornwall, and pottery from Mycenae. These discoveries prove that even smaller regional hubs maintained active trade relations with distant regions, exchanging raw resources for high-quality finished products.",
    graph: "",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      ":",
      ";",
      ",",
      "— such as:"
    ],
    correctAnswer: 0, // Colon introduces a list
    explanation: "A colon is used after an independent clause to introduce a list of items ('raw copper... tin... and pottery...')."
  },
  {
    id: 8,
    section: "rw",
    skill: "Dashes",
    passage: "Ecologists have long warned that urban expansion in coastal regions destroys critical nesting habitats for migratory birds, leading to rapid species decline. The restoration of the wetlands—an initiative that cost local governments millions of dollars ______ has successfully revived the native bird populations in the delta. Recent bird counts indicate a three-fold increase in nesting pairs of several threatened waterfowl species, proving that targeted environmental spending can yield significant ecological dividends.",
    graph: "",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      ",",
      "—",
      ";",
      "no punctuation needed"
    ],
    correctAnswer: 1, // Matching dash to close parenthetical element
    explanation: "The parenthetical clause 'an initiative... dollars' begins with an em-dash. To maintain parallel punctuation, it must be closed with a matching em-dash before the main verb 'has successfully revived'."
  },
  {
    id: 9,
    section: "rw",
    skill: "Apostrophes",
    passage: "Dietary adaptations played a crucial role in the evolutionary trajectory of early hominids, influencing jaw structure and tooth development over millions of years. While analyzing the fossilized teeth of ancient hominids, the anthropologist noted that the ______ enamel was significantly thicker than that of modern humans. This structural difference indicates that our ancestors consumed a diet consisting of much tougher, fibrous vegetation, which required prolonged chewing and high bite forces to process.",
    graph: "",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      "specimens",
      "specimen's",
      "specimens'",
      "specimens's"
    ],
    correctAnswer: 2, // Plural possessive referring to ancient hominids (specimens')
    explanation: "The anthropologist is studying multiple teeth from multiple hominids (plural). Thus, we require the plural possessive form 'specimens'' to describe the enamel of all analyzed samples."
  },
  {
    id: 10,
    section: "rw",
    skill: "Apostrophes",
    passage: "Designing robotic space probes to survive the harsh atmospheric conditions of other planets requires building multiple redundant hardware systems. Although the planetary rover lost contact with the control station during the sandstorm, ______ solar arrays continued to generate power, allowing it to reboot. Mission directors at NASA confirmed that the automated dust-clearing protocol kept the cells functional, enabling the rover to restore its communications link once the atmosphere cleared.",
    graph: "",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      "it's",
      "its",
      "its'",
      "their"
    ],
    correctAnswer: 1, // Singular possessive 'its'
    explanation: "The singular noun 'rover' requires a singular possessive pronoun. 'Its' is the correct possessive form, whereas 'it's' is a contraction for 'it is'."
  },
  {
    id: 11,
    section: "rw",
    skill: "Parentheses",
    passage: "Finding habitable environments in outer space has been a primary objective of modern astronomy, driving the deployment of advanced space telescopes. The discovery of Kepler-186f ______ the first Earth-sized planet found in the habitable zone of another star) sparked renewed interest in astrobiology. Located approximately 500 light-years from Earth in the constellation Cygnus, this planet orbits a red dwarf star, suggesting that liquid water could potentially pool on its surface.",
    graph: "",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      "(-",
      ", (",
      "(",
      "no punctuation needed"
    ],
    correctAnswer: 2, // Opening parenthesis to match closing parenthesis
    explanation: "A closing parenthesis is already present after 'another star'. To maintain parallel structure, an opening parenthesis must be inserted before 'the first Earth-sized'."
  },
  {
    id: 12,
    section: "rw",
    skill: "Question Marks",
    passage: "City planners recently proposed high-density commercial zoning for the historic downtown district to stimulate economic growth. A debate arose among the committee members regarding whether the proposed zoning changes would help or hinder local businesses, and many began to wonder: ______",
    graph: "",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      "how would the local economy react.",
      "how the local economy would react?",
      "how would the local economy react?",
      "would the local economy react."
    ],
    correctAnswer: 2, // Direct question format with question mark after colon
    explanation: "The colon introduces a direct question expressing the committee's uncertainty. Therefore, standard question word order ('how would the...') and a terminal question mark are appropriate."
  },
  {
    id: 13,
    section: "rw",
    skill: "Modifier Placement",
    passage: "Polar scientific teams gather atmospheric data trapped in glaciers to reconstruct global temperature fluctuations over hundreds of thousands of years. Having spent months analyzing the ice core samples from Antarctica, ______",
    graph: "",
    question: "Which choice completes the text so that it transitions logically and conforms to the conventions of Standard English?",
    options: [
      "the scientists finally published their climatic reports.",
      "the climatic reports were finally published by the scientists.",
      "the publication of climatic reports was finished.",
      "Antarctic databases were compiled by the scientists."
    ],
    correctAnswer: 0, // 'the scientists' is the correct logical subject for 'Having spent...'
    explanation: "The introductory modifying phrase 'Having spent months...' must describe the subject immediately following the comma. 'The scientists' is the only logical agent that spent months analyzing samples."
  },
  {
    id: 14,
    section: "rw",
    skill: "Transitions",
    passage: "For generations, textbooks have asserted that Gutenberg's movable-type printing press was the sole catalyst for the rapid spread of the Protestant Reformation in Europe. ______ recent research suggests that rising literacy rates and established trade routes were equally crucial in distributing Luther's pamphlets. These socioeconomic factors created a receptive audience that was already capable of reading and sharing the printed material across regional borders.",
    graph: "",
    question: "Which choice completes the text with the most logical transition?",
    options: [
      "However,",
      "Furthermore,",
      "Consequently,",
      "Indeed,"
    ],
    correctAnswer: 0, // 'However,' indicates the contrast
    explanation: "'However' is the correct transition because it signals a contrast between the traditional belief (sole catalyst) and the new findings of recent research (other crucial factors)."
  },
  {
    id: 15,
    section: "rw",
    skill: "Transitions",
    passage: "In the early 1900s, the expansion of the passenger rail network made long-distance travel affordable and convenient for the general public. ______ demand for domestic tourism surged, leading to the rapid development of resort towns. Middle-class families could easily escape the crowded industrial cities for weekend coastal getaways, creating entirely new service economies in formerly isolated communities.",
    graph: "",
    question: "Which choice completes the text with the most logical transition?",
    options: [
      "In contrast,",
      "Consequently,",
      "Nevertheless,",
      "Similarly,"
    ],
    correctAnswer: 1, // 'Consequently,' indicates cause-effect
    explanation: "The rail expansion directly caused the increase in domestic tourism. 'Consequently' marks this cause-and-effect relationship appropriately."
  },

  // ==================== MATHEMATICAL REASONING (25 ITEMS) ====================
  {
    id: 16,
    section: "math",
    skill: "Probability",
    passage: "A probability experiment involving drawing colored marbles from a bag.",
    graph: "",
    question: "A bag contains 15 red marbles, 10 blue marbles, and 5 green marbles. Two marbles are drawn at random one after another without replacement. What is the probability that both drawn marbles are blue?",
    options: [
      "$\\frac{1}{9}$",
      "$\\frac{3}{29}$",
      "$\\frac{1}{3}$",
      "$\\frac{5}{58}$"
    ],
    correctAnswer: 1, // P(First Blue) = 10/30 = 1/3. P(Second Blue) = 9/29. Product = 1/3 * 9/29 = 3/29.
    explanation: "Total marbles = $15 + 10 + 5 = 30$. Probability of first blue = $\\frac{10}{30} = \\frac{1}{3}$. Since draws are without replacement, 29 marbles remain, 9 of which are blue. Probability of second blue = $\\frac{9}{29}$. Joint probability = $\\frac{1}{3} \\times \\frac{9}{29} = \\frac{3}{29}$."
  },
  {
    id: 17,
    section: "math",
    skill: "Graph Interpretation",
    passage: "Analyze the line graph to determine monthly revenue adjustments.",
    graph: "<div class=\"svg-container\"><svg viewBox=\"0 0 300 200\" class=\"graph-svg\" style=\"max-width:500px;\"><rect width=\"300\" height=\"200\" fill=\"rgba(0,0,0,0.05)\" stroke=\"#ccc\"/><grid><line x1=\"50\" y1=\"30\" x2=\"270\" y2=\"30\" stroke=\"#eee\"/><line x1=\"50\" y1=\"70\" x2=\"270\" y2=\"70\" stroke=\"#eee\"/><line x1=\"50\" y1=\"110\" x2=\"270\" y2=\"110\" stroke=\"#eee\"/><line x1=\"50\" y1=\"150\" x2=\"270\" y2=\"150\" stroke=\"#eee\"/></grid><line x1=\"50\" y1=\"170\" x2=\"270\" y2=\"170\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"50\" y1=\"20\" x2=\"50\" y2=\"170\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"40\" y=\"173\" font-size=\"8\" text-anchor=\"end\">0</text><text x=\"40\" y=\"153\" font-size=\"8\" text-anchor=\"end\">10</text><text x=\"40\" y=\"113\" font-size=\"8\" text-anchor=\"end\">20</text><text x=\"40\" y=\"73\" font-size=\"8\" text-anchor=\"end\">30</text><text x=\"40\" y=\"33\" font-size=\"8\" text-anchor=\"end\">40</text><circle cx=\"70\" cy=\"150\" r=\"4\" fill=\"var(--primary-accent)\"/><circle cx=\"120\" cy=\"110\" r=\"4\" fill=\"var(--primary-accent)\"/><circle cx=\"170\" cy=\"70\" r=\"4\" fill=\"var(--primary-accent)\"/><circle cx=\"220\" cy=\"110\" r=\"4\" fill=\"var(--primary-accent)\"/><circle cx=\"270\" cy=\"30\" r=\"4\" fill=\"var(--primary-accent)\"/><path d=\"M 70 150 L 120 110 L 170 70 L 220 110 L 270 30\" fill=\"none\" stroke=\"var(--primary-accent)\" stroke-width=\"2\"/><text x=\"70\" y=\"185\" font-size=\"8\" text-anchor=\"middle\">Jan</text><text x=\"120\" y=\"185\" font-size=\"8\" text-anchor=\"middle\">Feb</text><text x=\"170\" y=\"185\" font-size=\"8\" text-anchor=\"middle\">Mar</text><text x=\"220\" y=\"185\" font-size=\"8\" text-anchor=\"middle\">Apr</text><text x=\"270\" y=\"185\" font-size=\"8\" text-anchor=\"middle\">May</text><text x=\"160\" y=\"197\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\">Month</text><text x=\"15\" y=\"100\" font-size=\"9\" font-weight=\"bold\" transform=\"rotate(-90 15 100)\" text-anchor=\"middle\">Revenue ($K)</text></svg></div>",
    question: "Based on the provided line graph, which month experienced the largest absolute dollar change in monthly revenue?",
    options: [
      "January to February",
      "February to March",
      "March to April",
      "April to May"
    ],
    correctAnswer: 3, // April to May changed from 20 to 40 (diff 20). Other changes are 10.
    explanation: "Calculate the revenue changes for each interval: \n- Jan to Feb: $20 - 10 = 10$\n- Feb to Mar: $30 - 20 = 10$\n- Mar to Apr: $20 - 30 = -10$ (absolute change of 10)\n- Apr to May: $40 - 20 = 20$\nThe largest absolute change is 20 units ($20,000) from April to May."
  },
  {
    id: 18,
    section: "math",
    skill: "Scatterplots",
    passage: "Examine the peak outdoor temperatures and corresponding sales volumes in the scatterplot.",
    graph: "<div class=\"svg-container\"><svg viewBox=\"0 0 300 200\" class=\"graph-svg\" style=\"max-width:500px;\"><rect width=\"300\" height=\"200\" fill=\"rgba(0,0,0,0.05)\" stroke=\"#ccc\"/><g stroke=\"#eee\" stroke-width=\"1\"><line x1=\"50\" y1=\"140\" x2=\"280\" y2=\"140\"/><line x1=\"50\" y1=\"110\" x2=\"280\" y2=\"110\"/><line x1=\"50\" y1=\"80\" x2=\"280\" y2=\"80\"/><line x1=\"50\" y1=\"50\" x2=\"280\" y2=\"50\"/><line x1=\"50\" y1=\"20\" x2=\"280\" y2=\"20\"/></g><line x1=\"50\" y1=\"170\" x2=\"280\" y2=\"170\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"50\" y1=\"20\" x2=\"50\" y2=\"170\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"40\" y=\"173\" font-size=\"8\" text-anchor=\"end\">0</text><text x=\"40\" y=\"143\" font-size=\"8\" text-anchor=\"end\">100</text><text x=\"40\" y=\"113\" font-size=\"8\" text-anchor=\"end\">200</text><text x=\"40\" y=\"83\" font-size=\"8\" text-anchor=\"end\">300</text><text x=\"40\" y=\"53\" font-size=\"8\" text-anchor=\"end\">400</text><text x=\"40\" y=\"23\" font-size=\"8\" text-anchor=\"end\">500</text><circle cx=\"80\" cy=\"145\" r=\"3.5\" fill=\"var(--secondary-accent)\"/><circle cx=\"110\" cy=\"130\" r=\"3.5\" fill=\"var(--secondary-accent)\"/><circle cx=\"140\" cy=\"105\" r=\"3.5\" fill=\"var(--secondary-accent)\"/><circle cx=\"170\" cy=\"95\" r=\"3.5\" fill=\"var(--secondary-accent)\"/><circle cx=\"200\" cy=\"70\" r=\"3.5\" fill=\"var(--secondary-accent)\"/><circle cx=\"230\" cy=\"55\" r=\"3.5\" fill=\"var(--secondary-accent)\"/><circle cx=\"260\" cy=\"35\" r=\"3.5\" fill=\"var(--secondary-accent)\"/><line x1=\"50\" y1=\"160\" x2=\"280\" y2=\"30\" stroke=\"var(--danger-color)\" stroke-dasharray=\"3\" stroke-width=\"1.5\"/><text x=\"80\" y=\"182\" font-size=\"8\" text-anchor=\"middle\">15°C</text><text x=\"140\" y=\"182\" font-size=\"8\" text-anchor=\"middle\">25°C</text><text x=\"200\" y=\"182\" font-size=\"8\" text-anchor=\"middle\">35°C</text><text x=\"260\" y=\"182\" font-size=\"8\" text-anchor=\"middle\">45°C</text><text x=\"165\" y=\"195\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\">Peak Outdoor Temperature</text><text x=\"15\" y=\"100\" font-size=\"9\" font-weight=\"bold\" transform=\"rotate(-90 15 100)\" text-anchor=\"middle\">Ice Cream Sales ($)</text></svg></div>",
    question: "Using the line of best fit in the scatterplot, which choice closest estimates the projected dollar increase in ice cream sales for every 1°C rise in temperature?",
    options: [
      "$5.00",
      "$10.00",
      "$15.00",
      "$20.00"
    ],
    correctAnswer: 1, // $10.00 is the closest estimate.
    explanation: "At 15°C the line of best fit projects approximately $85 in sales, and at 35°C it projects $285 in sales. The slope is $\\frac{285 - 85}{35 - 15} = \\frac{200}{20} = 10$ dollars per degree Celsius, which matches option $10.00$."
  },
  {
    id: 19,
    section: "math",
    skill: "Histograms",
    passage: "A histogram charting student score categories for a recent midterm evaluation.",
    graph: "<div class=\"svg-container\"><svg viewBox=\"0 0 300 200\" class=\"graph-svg\" style=\"max-width:500px;\"><rect width=\"300\" height=\"200\" fill=\"rgba(0,0,0,0.05)\" stroke=\"#ccc\"/><g stroke=\"#eee\" stroke-width=\"1\"><line x1=\"40\" y1=\"140\" x2=\"280\" y2=\"140\"/><line x1=\"40\" y1=\"110\" x2=\"280\" y2=\"110\"/><line x1=\"40\" y1=\"80\" x2=\"280\" y2=\"80\"/><line x1=\"40\" y1=\"50\" x2=\"280\" y2=\"50\"/><line x1=\"40\" y1=\"20\" x2=\"280\" y2=\"20\"/></g><line x1=\"40\" y1=\"170\" x2=\"280\" y2=\"170\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"170\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"32\" y=\"173\" font-size=\"8\" text-anchor=\"end\">0</text><text x=\"32\" y=\"143\" font-size=\"8\" text-anchor=\"end\">2</text><text x=\"32\" y=\"113\" font-size=\"8\" text-anchor=\"end\">4</text><text x=\"32\" y=\"83\" font-size=\"8\" text-anchor=\"end\">6</text><text x=\"32\" y=\"53\" font-size=\"8\" text-anchor=\"end\">8</text><text x=\"32\" y=\"23\" font-size=\"8\" text-anchor=\"end\">10</text><rect x=\"60\" y=\"140\" width=\"40\" height=\"30\" fill=\"var(--primary-accent)\" stroke=\"currentColor\" opacity=\"0.8\"/><rect x=\"110\" y=\"80\" width=\"40\" height=\"90\" fill=\"var(--primary-accent)\" stroke=\"currentColor\" opacity=\"0.8\"/><rect x=\"160\" y=\"50\" width=\"40\" height=\"120\" fill=\"var(--primary-accent)\" stroke=\"currentColor\" opacity=\"0.8\"/><rect x=\"210\" y=\"110\" width=\"40\" height=\"60\" fill=\"var(--primary-accent)\" stroke=\"currentColor\" opacity=\"0.8\"/><text x=\"80\" y=\"182\" font-size=\"8\" text-anchor=\"middle\">60-69</text><text x=\"130\" y=\"182\" font-size=\"8\" text-anchor=\"middle\">70-79</text><text x=\"180\" y=\"182\" font-size=\"8\" text-anchor=\"middle\">80-89</text><text x=\"230\" y=\"182\" font-size=\"8\" text-anchor=\"middle\">90-99</text><text x=\"160\" y=\"195\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\">Score Range</text><text x=\"12\" y=\"100\" font-size=\"9\" font-weight=\"bold\" transform=\"rotate(-90 12 100)\" text-anchor=\"middle\">Frequency (Students)</text></svg></div>",
    question: "What is the total number of students who scored 80 or higher on the midterm evaluation?",
    options: [
      "10",
      "12",
      "14",
      "16"
    ],
    correctAnswer: 1, // 80-89 range is 8 students, 90-99 range is 4 students. Total = 12.
    explanation: "From the histogram, identify the heights of the bars for the ranges 80-89 and 90-99:\n- Range 80-89: 8 students\n- Range 90-99: 4 students\nTotal scoring 80 or higher = $8 + 4 = 12$ students."
  },
  {
    id: 20,
    section: "math",
    skill: "Tables",
    passage: "A joint frequency table comparing treatment outcomes in a clinical survey.",
    graph: "",
    question: "The table below records outcomes from a medical efficacy survey: \n\n <table class=\"data-table\"><thead><tr><th>Treatment Category</th><th>Favorable Response</th><th>Unfavorable Response</th><th>Total</th></tr></thead><tbody><tr><td>Treatment Alpha</td><td>34</td><td>16</td><td>50</td></tr><tr><td>Treatment Beta</td><td>41</td><td>9</td><td>50</td></tr><tr><td>Total</td><td>75</td><td>25</td><td>100</td></tr></tbody></table> \n\n If a patient who reported an unfavorable response is selected at random, what is the probability that this patient received Treatment Alpha?",
    options: [
      "$\\frac{16}{25}$",
      "$\\frac{16}{50}$",
      "$\\frac{16}{100}$",
      "$\\frac{34}{75}$"
    ],
    correctAnswer: 0, // Unfavorable Total = 25. Treatment Alpha unfavorable = 16. P = 16/25.
    explanation: "The condition restricts the sample space to patients with an unfavorable response (total = $25$). Within this group, the frequency of patients who received Treatment Alpha is $16$. Therefore, the probability is $\\frac{16}{25}$."
  },
  {
    id: 21,
    section: "math",
    skill: "Box Plots",
    passage: "Analyze the task completion times shown on the box plot.",
    graph: "<div class=\"svg-container\"><svg viewBox=\"0 0 300 120\" class=\"graph-svg\" style=\"max-width:500px;\"><rect width=\"300\" height=\"120\" fill=\"rgba(0,0,0,0.05)\" stroke=\"#ccc\"/><line x1=\"30\" y1=\"85\" x2=\"270\" y2=\"85\" stroke=\"currentColor\" stroke-width=\"1.5\"/><g stroke=\"currentColor\" stroke-dasharray=\"2\"><line x1=\"50\" y1=\"85\" x2=\"50\" y2=\"92\"/><line x1=\"110\" y1=\"85\" x2=\"110\" y2=\"92\"/><line x1=\"170\" y1=\"85\" x2=\"170\" y2=\"92\"/><line x1=\"230\" y1=\"85\" x2=\"230\" y2=\"92\"/><line x1=\"260\" y1=\"85\" x2=\"260\" y2=\"92\"/></g><text x=\"50\" y=\"105\" font-size=\"8\" text-anchor=\"middle\">10</text><text x=\"110\" y=\"105\" font-size=\"8\" text-anchor=\"middle\">20</text><text x=\"170\" y=\"105\" font-size=\"8\" text-anchor=\"middle\">30</text><text x=\"230\" y=\"105\" font-size=\"8\" text-anchor=\"middle\">40</text><text x=\"260\" y=\"105\" font-size=\"8\" text-anchor=\"middle\">45</text><line x1=\"50\" y1=\"50\" x2=\"110\" y2=\"50\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"230\" y1=\"50\" x2=\"260\" y2=\"50\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"110\" y=\"30\" width=\"120\" height=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"170\" y1=\"30\" x2=\"170\" y2=\"70\" stroke=\"var(--secondary-accent)\" stroke-width=\"2\"/><line x1=\"50\" y1=\"40\" x2=\"50\" y2=\"60\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"260\" y1=\"40\" x2=\"260\" y2=\"60\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"150\" y=\"18\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\">Task Duration (Minutes)</text></svg></div>",
    question: "According to the box-and-whisker plot, what is the interquartile range (IQR) of the task completion times?",
    options: [
      "10 minutes",
      "20 minutes",
      "30 minutes",
      "35 minutes"
    ],
    correctAnswer: 1, // Q1 = 20, Q3 = 40. IQR = Q3 - Q1 = 20.
    explanation: "In a box plot, the boundaries of the rectangle define the first quartile ($Q_1$) and third quartile ($Q_3$):\n- $Q_1 = 20$\n- $Q_3 = 40$\n$\\text{IQR} = Q_3 - Q_1 = 40 - 20 = 20$ minutes."
  },
  {
    id: 22,
    section: "math",
    skill: "Linear and Exponential Growth",
    passage: "An ecology model calculating bacterial propagation rates under optimal temperature settings.",
    graph: "",
    question: "The quantity of bacteria in a petri dish increases exponentially according to the function $B(t) = 350(1.28)^t$, where $t$ represents the elapsed time in hours. Which choice correctly interprets this growth function?",
    options: [
      "The bacterial population increases by 28% every hour.",
      "The bacterial population increases by 128% every hour.",
      "The bacterial population increases by 28% every minute.",
      "The initial bacterial population is 1.28."
    ],
    correctAnswer: 0,
    explanation: "In the exponential growth function $B(t) = a(1 + r)^t$, the base $1 + r = 1.28$. Thus, the rate of increase $r = 0.28$, representing a 28% hourly increase."
  },
  {
    id: 23,
    section: "math",
    skill: "Interpreting Constants and Functions",
    passage: "A linear equation modeling the service costs of technician call outs.",
    graph: "",
    question: "A service provider uses the equation $C(h) = 85h + 120$ to calculate the final invoice cost in dollars, where $h$ is the number of labor hours performed. Which choice correctly interprets the constant $120$ in the function?",
    options: [
      "The hourly rate for labor is $120.",
      "The call-out fee is $120.",
      "The initial service charge is $85.",
      "The service charge decreases for each labor hour."
    ],
    correctAnswer: 1,
    explanation: "In the linear cost equation $C(h) = 85h + 120$, the constant term $120$ represents the base price ($y$-intercept), which is the fixed call-out fee before labor hours are accumulated."
  },
  {
    id: 24,
    section: "math",
    skill: "Rectangle Area",
    passage: "A layout dimensions algebra problem regarding a rectangular layout.",
    graph: "",
    question: "The area of a rectangular garden is 240 square meters. The length of the garden is 4 meters less than twice its width. What is the width of the garden in meters?",
    options: [
      "10 meters",
      "12 meters",
      "16 meters",
      "20 meters"
    ],
    correctAnswer: 1, // w(2w - 8) = 240 -> 2w^2 - 8w - 240 = 0 -> w^2 - 4w - 120 = 0. Roots: (w-12)(w+10)=0 -> w=12.
    explanation: "Let width be $w$. Length is $2w - 8$. Area = $w(2w - 8) = 240 \\implies 2w^2 - 8w - 240 = 0 \\implies w^2 - 4w - 120 = 0$. Factoring gives $(w-12)(w+10) = 0$. Since width must be positive, $w = 12$ meters."
  },
  {
    id: 25,
    section: "math",
    skill: "Triangle Area",
    passage: "A geometry problem calculating the area of an isosceles triangle.",
    graph: "",
    question: "An isosceles triangle has side lengths of 13 centimeters, 13 centimeters, and a base of 10 centimeters. What is the area of this triangle in square centimeters?",
    options: [
      "30",
      "60",
      "65",
      "120"
    ],
    correctAnswer: 1, // Height = sqrt(13^2 - 5^2) = 12. Area = 0.5 * 10 * 12 = 60.
    explanation: "Divide the isosceles triangle into two congruent right triangles by drawing the altitude. The altitude bisects the base, creating two right triangles with a base leg of $5$ cm and hypotenuse of $13$ cm. Using Pythagoras: $h = \\sqrt{13^2 - 5^2} = 12$ cm. Area = $\\frac{1}{2} \\times \\text{base} \\times \\text{height} = \\frac{1}{2} \\times 10 \\times 12 = 60\\text{ cm}^2$."
  },
  {
    id: 26,
    section: "math",
    skill: "Perimeter of Polygons",
    passage: "A problem calculating boundaries of composite shapes.",
    graph: "",
    question: "A regular hexagon is inscribed in a circle. If the perimeter of the regular hexagon is 36 inches, what is the exact circumference of the circle in inches?",
    options: [
      "$6\\pi$",
      "$12\\pi$",
      "$18\\pi$",
      "$36\\pi$"
    ],
    correctAnswer: 1, // Side length s = 36/6 = 6. Inscribed regular hexagon side equals radius. Radius r = 6. C = 2*pi*6 = 12*pi.
    explanation: "Perimeter of the regular hexagon = $36 \\implies$ side length $s = \\frac{36}{6} = 6$ inches. For a regular hexagon inscribed in a circle, the radius $r$ of the circle equals the side length $s$. Thus, $r = 6$ inches. Circumference = $2\\pi r = 2\\pi(6) = 12\\pi$ inches."
  },
  {
    id: 27,
    section: "math",
    skill: "Parallelogram Area",
    passage: "Area analysis of a parallelogram with trigonometric factors.",
    graph: "",
    question: "A parallelogram has adjacent side lengths of 8 meters and 12 meters. If the measure of the angle between these adjacent sides is 150°, what is the area of this parallelogram in square meters?",
    options: [
      "48",
      "96",
      "$48\\sqrt{3}$",
      "$96\\sqrt{2}$"
    ],
    correctAnswer: 0, // Area = a * b * sin(150°) = 8 * 12 * sin(30°) = 96 * 0.5 = 48.
    explanation: "The area of a parallelogram is calculated by $A = a b \\sin(\\theta)$, where $a$ and $b$ are adjacent sides and $\\theta$ is the angle between them. $\\sin(150^\\circ) = \\sin(30^\\circ) = 0.5$. Thus, Area = $8 \\times 12 \\times 0.5 = 48\\text{ m}^2$."
  },
  {
    id: 28,
    section: "math",
    skill: "Trapezoid Area",
    passage: "A coordinate solving geometry problem for trapezoidal area.",
    graph: "",
    question: "A trapezoid has bases of lengths 14 centimeters and 22 centimeters. If the area of the trapezoid is 180 square centimeters, what is the height in centimeters?",
    options: [
      "5 cm",
      "10 cm",
      "12 cm",
      "15 cm"
    ],
    correctAnswer: 1, // Area = (b1+b2)/2 * h -> 180 = 18 * h -> h = 10.
    explanation: "The formula for the area of a trapezoid is $A = \\frac{b_1 + b_2}{2} h$. Substituting the known quantities: $180 = \\frac{14 + 22}{2} h \\implies 180 = 18h \\implies h = 10\\text{ cm}$."
  },
  {
    id: 29,
    section: "math",
    skill: "Surface Area",
    passage: "A 3D geometry problem calculating the surface area of a rectangular solid.",
    graph: "<div class=\"svg-container\"><svg viewBox=\"0 0 200 150\" class=\"graph-svg\" style=\"max-width:350px;\"><rect width=\"200\" height=\"150\" fill=\"rgba(0,0,0,0.03)\" stroke=\"#ccc\"/><path d=\"M 30 110 L 110 110 L 110 50 L 30 50 Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M 110 110 L 160 80 L 160 20 L 110 50\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M 30 50 L 80 20 L 160 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M 80 20 L 80 80\" fill=\"none\" stroke=\"currentColor\" stroke-dasharray=\"2\" stroke-width=\"1\"/><text x=\"70\" y=\"125\" font-size=\"10\" text-anchor=\"middle\">10 cm</text><text x=\"145\" y=\"105\" font-size=\"10\">4 cm</text><text x=\"170\" y=\"50\" font-size=\"10\">6 cm</text></svg></div>",
    question: "A rectangular solid has a length of 10 centimeters, a width of 4 centimeters, and a height of 6 centimeters. What is the total surface area of this solid in square centimeters?",
    options: [
      "124",
      "240",
      "248",
      "280"
    ],
    correctAnswer: 2, // SA = 2(lw + lh + wh) = 2(40 + 60 + 24) = 2(124) = 248.
    explanation: "Surface Area = $2(lw + lh + wh)$. Given $l = 10$, $w = 4$, $h = 6$:\n$\\text{SA} = 2(10(4) + 10(6) + 4(6)) = 2(40 + 60 + 24) = 2(124) = 248\\text{ cm}^2$."
  },
  {
    id: 30,
    section: "math",
    skill: "Volume of a Box, Cylinder, Sphere, Cone, and Pyramid",
    passage: "A capacity calculation question for a rectangular packing box.",
    graph: "",
    question: "A cargo box measures 15 inches by 8 inches by 6 inches. How many cubic blocks with a side length of 2 inches can be packed entirely inside this box?",
    options: [
      "90",
      "84",
      "72",
      "60"
    ],
    correctAnswer: 1, // Divisible counts along dimensions: 15/2 = 7 blocks. 8/2 = 4 blocks. 6/2 = 3 blocks. Total blocks = 7 * 4 * 3 = 84 blocks.
    explanation: "To find the number of 2-inch cubes that can fit in the box, determine how many blocks fit along each dimension:\n- Along length (15 in): $\\lfloor 15/2 \\rfloor = 7$ blocks\n- Along width (8 in): $\\lfloor 8/2 \\rfloor = 4$ blocks\n- Along height (6 in): $\\lfloor 6/2 \\rfloor = 3$ blocks\nTotal cubes = $7 \\times 4 \\times 3 = 84$ blocks."
  },
  {
    id: 31,
    section: "math",
    skill: "Volume of a Box, Cylinder, Sphere, Cone, and Pyramid",
    passage: "Proportional analysis of cylindrical storage volumes.",
    graph: "",
    question: "Cylinder X has a radius of $r$ and a height of $h$. Cylinder Y has a radius of $2r$ and a height of $\\frac{1}{2}h$. What is the ratio of the volume of Cylinder Y to the volume of Cylinder X?",
    options: [
      "1 : 2",
      "1 : 1",
      "2 : 1",
      "4 : 1"
    ],
    correctAnswer: 2, // V_X = pi * r^2 * h. V_Y = pi * (2r)^2 * (0.5h) = pi * 4r^2 * 0.5h = 2 V_X. Ratio Y to X = 2 : 1.
    explanation: "Volume of Cylinder X: $V_X = \\pi r^2 h$.\nVolume of Cylinder Y: $V_Y = \\pi (2r)^2 (\\frac{1}{2}h) = \\pi (4r^2) (\\frac{1}{2}h) = 2\\pi r^2 h$.\nThus, the volume of Cylinder Y is twice that of Cylinder X, representing a ratio of $2 : 1$."
  },
  {
    id: 32,
    section: "math",
    skill: "Volume of a Box, Cylinder, Sphere, Cone, and Pyramid",
    passage: "A ratio calculation regarding spherical expansion.",
    graph: "",
    question: "A spherical balloon's radius is doubled by inflating it with more air. By what factor does the volume of the balloon increase?",
    options: [
      "2",
      "4",
      "6",
      "8"
    ],
    correctAnswer: 3, // V proportional to r^3. Doubling r increases V by 2^3 = 8.
    explanation: "The volume of a sphere is given by $V = \\frac{4}{3}\\pi r^3$. The volume is proportional to the cube of the radius ($r^3$). When the radius is doubled ($2r$), the new volume increases by a factor of $2^3 = 8$."
  },
  {
    id: 33,
    section: "math",
    skill: "Volume of a Box, Cylinder, Sphere, Cone, and Pyramid",
    passage: "A conical geometry dimensions solving problem.",
    graph: "",
    question: "A cone has a circular base with a diameter of 12 meters. If the volume of the cone is $96\\pi$ cubic meters, what is the height of the cone in meters?",
    options: [
      "6 meters",
      "8 meters",
      "12 meters",
      "16 meters"
    ],
    correctAnswer: 1, // radius r = 6. V = 1/3 * pi * 36 * h = 12 * pi * h = 96 * pi -> h = 8.
    explanation: "Diameter = $12\\text{ m} \\implies$ radius $r = 6\\text{ m}$. Formula for volume of a cone: $V = \\frac{1}{3}\\pi r^2 h$. Substituting values: $96\\pi = \\frac{1}{3}\\pi(6^2)h \\implies 96\\pi = 12\\pi h \\implies h = 8\\text{ meters}$."
  },
  {
    id: 34,
    section: "math",
    skill: "Volume of a Box, Cylinder, Sphere, Cone, and Pyramid",
    passage: "Volume calculation of a regular square pyramid.",
    graph: "",
    question: "A square pyramid has a height of 15 feet. If the base of the pyramid is a square with side lengths of 8 feet, what is the volume of the pyramid in cubic feet?",
    options: [
      "120",
      "320",
      "480",
      "960"
    ],
    correctAnswer: 1, // V = 1/3 * Area * h = 1/3 * 64 * 15 = 64 * 5 = 320.
    explanation: "The volume of a pyramid is $V = \\frac{1}{3} B h$, where $B$ is the area of the base. Base area $B = 8^2 = 64\\text{ ft}^2$. Height $h = 15\\text{ ft}$. Volume = $\\frac{1}{3} \\times 64 \\times 15 = 64 \\times 5 = 320\\text{ cubic feet}$."
  },
  {
    id: 35,
    section: "math",
    skill: "Supplementary Angles",
    passage: "An angle analysis problem depicting supplementary linear pairs.",
    graph: "<div class=\"svg-container\"><svg viewBox=\"0 0 200 120\" class=\"graph-svg\" style=\"max-width:350px;\"><rect width=\"200\" height=\"120\" fill=\"rgba(0,0,0,0.03)\" stroke=\"#ccc\"/><line x1=\"20\" y1=\"90\" x2=\"180\" y2=\"90\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"100\" y1=\"90\" x2=\"150\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"50\" y=\"80\" font-size=\"10\">(3x - 10)°</text><text x=\"135\" y=\"80\" font-size=\"10\">(x + 30)°</text></svg></div>",
    question: "In the figure, a straight line is intersected by a ray. What is the value of $x$?",
    options: [
      "20",
      "30",
      "40",
      "50"
    ],
    correctAnswer: 2, // (3x - 10) + (x + 30) = 180 -> 4x + 20 = 180 -> 4x = 160 -> x = 40.
    explanation: "The two adjacent angles form a linear pair, which means they are supplementary and sum to $180^\\circ$. Therefore, $(3x - 10) + (x + 30) = 180 \\implies 4x + 20 = 180 \\implies 4x = 160 \\implies x = 40$."
  },
  {
    id: 36,
    section: "math",
    skill: "Vertical Angles",
    passage: "Solving angles from intersecting segments.",
    graph: "",
    question: "Two straight lines intersect to form vertical angles. If one angle is represented by $(5x - 22)^\\circ$ and the other vertical angle is $(3x + 18)^\\circ$, what is the measure of one of these angles in degrees?",
    options: [
      "20°",
      "78°",
      "102°",
      "158°"
    ],
    correctAnswer: 1, // 5x - 22 = 3x + 18 -> 2x = 40 -> x = 20. Angle = 3(20) + 18 = 78.
    explanation: "Vertical angles are equal in measure. Therefore, $5x - 22 = 3x + 18 \\implies 2x = 40 \\implies x = 20$. Substitute $x = 20$ into either expression: $3(20) + 18 = 78^\\circ$."
  },
  {
    id: 37,
    section: "math",
    skill: "Parallel Lines and a Transversal",
    passage: "A parallel line transversal system diagram outlining coordinate relations.",
    graph: "<div class=\"svg-container\"><svg viewBox=\"0 0 200 160\" class=\"graph-svg\" style=\"max-width:350px;\"><rect width=\"200\" height=\"160\" fill=\"rgba(0,0,0,0.03)\" stroke=\"#ccc\"/><line x1=\"20\" y1=\"50\" x2=\"180\" y2=\"50\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"20\" y1=\"110\" x2=\"180\" y2=\"110\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"50\" y1=\"140\" x2=\"150\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"135\" y=\"45\" font-size=\"9\">(4x + 15)°</text><text x=\"75\" y=\"125\" font-size=\"9\">(6x - 25)°</text><text x=\"165\" y=\"45\" font-size=\"8\">L1</text><text x=\"165\" y=\"105\" font-size=\"8\">L2</text></svg></div>",
    question: "In the figure, parallel lines $L_1$ and $L_2$ are intersected by a transversal. What is the value of $x$?",
    options: [
      "10",
      "15",
      "20",
      "25"
    ],
    correctAnswer: 2, // Alternate interior angles are equal: 4x + 15 = 6x - 25 -> 2x = 40 -> x = 20.
    explanation: "Since lines $L_1$ and $L_2$ are parallel, alternate interior angles are congruent. Setting the expressions equal: $4x + 15 = 6x - 25 \\implies 2x = 40 \\implies x = 20$."
  },
  {
    id: 38,
    section: "math",
    skill: "Angles, Triangles, and Quadrilaterals",
    passage: "Interior angle calculations for a standard 4-sided polygon.",
    graph: "<div class=\"svg-container\"><svg viewBox=\"0 0 200 150\" class=\"graph-svg\" style=\"max-width:350px;\"><rect width=\"200\" height=\"150\" fill=\"rgba(0,0,0,0.03)\" stroke=\"#ccc\"/><polygon points=\"40,110 160,110 130,40 50,45\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"48\" y=\"100\" font-size=\"9\">105°</text><text x=\"135\" y=\"100\" font-size=\"9\">70°</text><text x=\"115\" y=\"58\" font-size=\"9\">110°</text><text x=\"58\" y=\"60\" font-size=\"9\">y°</text></svg></div>",
    question: "What is the value of $y$ in the quadrilateral shown in the figure?",
    options: [
      "75",
      "80",
      "85",
      "90"
    ],
    correctAnswer: 0, // Sum = 360. 105 + 70 + 110 = 285. y = 360 - 285 = 75.
    explanation: "The sum of interior angles in a quadrilateral is $360^\\circ$. Summing the known angles: $105^\\circ + 70^\\circ + 110^\\circ + y^\\circ = 360^\\circ \\implies 285 + y = 360 \\implies y = 75$."
  },
  {
    id: 39,
    section: "math",
    skill: "Tables",
    passage: "A conditional distribution survey comparing student language enrollments.",
    graph: "",
    question: "A high school counselor gathers data on students enrolled in foreign language courses: \n\n <table class=\"data-table\"><thead><tr><th>Grade Level</th><th>Spanish</th><th>French</th><th>German</th><th>Total</th></tr></thead><tbody><tr><td>Grade 10</td><td>45</td><td>15</td><td>10</td><td>70</td></tr><tr><td>Grade 11</td><td>38</td><td>22</td><td>20</td><td>80</td></tr><tr><td>Total</td><td>83</td><td>37</td><td>30</td><td>150</td></tr></tbody></table> \n\n If a Grade 10 student is selected at random from the survey, what is the probability that this student is enrolled in French?",
    options: [
      "$\\frac{15}{70}$",
      "$\\frac{15}{37}$",
      "$\\frac{15}{150}$",
      "$\\frac{37}{70}$"
    ],
    correctAnswer: 0, // 15 out of 70.
    explanation: "The survey selects from the Grade 10 students (total = $70$). The number of Grade 10 students taking French is $15$. The conditional probability is $\\frac{15}{70}$."
  },
  {
    id: 40,
    section: "math",
    skill: "Scatterplots",
    passage: "Scatterplot residuals analysis comparing study hours and final scores.",
    graph: "<div class=\"svg-container\"><svg viewBox=\"0 0 300 200\" class=\"graph-svg\" style=\"max-width:500px;\"><rect width=\"300\" height=\"200\" fill=\"rgba(0,0,0,0.05)\" stroke=\"#ccc\"/><g stroke=\"#eee\" stroke-width=\"1\"><line x1=\"40\" y1=\"150\" x2=\"280\" y2=\"150\"/><line x1=\"40\" y1=\"110\" x2=\"280\" y2=\"110\"/><line x1=\"40\" y1=\"70\" x2=\"280\" y2=\"70\"/><line x1=\"40\" y1=\"30\" x2=\"280\" y2=\"30\"/></g><line x1=\"40\" y1=\"170\" x2=\"280\" y2=\"170\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"170\" stroke=\"currentColor\" stroke-width=\"1.5\"/><text x=\"32\" y=\"173\" font-size=\"8\" text-anchor=\"end\">0</text><text x=\"32\" y=\"153\" font-size=\"8\" text-anchor=\"end\">40</text><text x=\"32\" y=\"113\" font-size=\"8\" text-anchor=\"end\">60</text><text x=\"32\" y=\"73\" font-size=\"8\" text-anchor=\"end\">80</text><text x=\"32\" y=\"33\" font-size=\"8\" text-anchor=\"end\">100</text><circle cx=\"90\" cy=\"150\" r=\"3.5\" fill=\"var(--primary-accent)\"/><circle cx=\"140\" cy=\"100\" r=\"3.5\" fill=\"var(--primary-accent)\"/><circle cx=\"190\" cy=\"65\" r=\"3.5\" fill=\"var(--primary-accent)\"/><circle cx=\"240\" cy=\"45\" r=\"3.5\" fill=\"var(--primary-accent)\"/><line x1=\"40\" y1=\"150\" x2=\"280\" y2=\"30\" stroke=\"var(--secondary-accent)\" stroke-width=\"1.5\"/><text x=\"90\" y=\"182\" font-size=\"8\" text-anchor=\"middle\">2 hrs</text><text x=\"140\" y=\"182\" font-size=\"8\" text-anchor=\"middle\">4 hrs</text><text x=\"190\" y=\"182\" font-size=\"8\" text-anchor=\"middle\">6 hrs</text><text x=\"240\" y=\"182\" font-size=\"8\" text-anchor=\"middle\">8 hrs</text><text x=\"160\" y=\"195\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\">Hours Studied</text><text x=\"12\" y=\"100\" font-size=\"9\" font-weight=\"bold\" transform=\"rotate(-90 12 100)\" text-anchor=\"middle\">Test Score (%)</text></svg></div>",
    question: "For the student who studied for 6 hours (at x = 6 hrs), what is the residual score (the difference between the actual score and the score predicted by the line of best fit)?",
    options: [
      "-5%",
      "+5%",
      "-10%",
      "+10%"
    ],
    correctAnswer: 1, // Residual = Actual - Predicted = 82.5% - 77.5% = +5%
    explanation: "At 6 hours studied, the actual student score plotted is $82.5\\%$ (y = 65). The line of best fit predicts a score of approximately $77.5\\%$ (y = 75). Residual = Actual - Predicted = $82.5\\% - 77.5\\% = +5\\%$."
  },
  {
    id: 41,
    section: "rw",
    skill: "Verb Agreement (Number and Tense)",
    passage: "A pioneering study on bioluminescence in abyssal marine life reveals that several species of lanternfish, which inhabit the bathypelagic zone where solar radiation never penetrates, ______ evolved highly specialized photophores. These organs not only help them navigate the pitch-black waters but also serve as a crucial mechanism for signaling potential mates and disorienting predators.",
    graph: "",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      "has",
      "have",
      "having",
      "to have"
    ],
    correctAnswer: 1,
    explanation: "The plural subject 'several species of lanternfish' requires the plural verb form 'have' to maintain subject-verb agreement."
  },
  {
    id: 42,
    section: "rw",
    skill: "Commas",
    passage: "In her seminal historical essay, Dr. Helen Vance argues that the rapid dissemination of print technologies in sixteenth-century Venice ______ a bustling port city known for its literacy rates and cosmopolitan population, created an ideal environment for intellectual exchanges. This phenomenon fostered the development of early literary salons that challenged established canonical dogmas.",
    graph: "",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      ", which was",
      "; which was",
      "—which was:",
      "that was,"
    ],
    correctAnswer: 0,
    explanation: "The non-essential relative clause beginning with 'which was' should be set off with a comma to maintain standard punctuation conventions."
  },
  {
    id: 43,
    section: "rw",
    skill: "Semicolons",
    passage: "Archaeological excavations at the ancient settlement of Caral-Supe have uncovered sophisticated irrigation networks ______ these agricultural structures suggest that the civilization possessed a highly organized labor system. Furthermore, the absence of defensive fortifications suggests that their society thrived primarily on peaceful trade rather than warfare.",
    graph: "",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      ",",
      ";",
      ":",
      "—and"
    ],
    correctAnswer: 1,
    explanation: "A semicolon is required to separate two independent clauses that are not joined by a coordinating conjunction."
  },
  {
    id: 44,
    section: "rw",
    skill: "Transitions",
    passage: "Many environmental scientists hypothesize that the rapid decline in the local bee population was primarily caused by the widespread application of systemic insecticides. ______ subsequent research suggests that habitat fragmentation and rising temperatures have also played a significant, if not dominant, role in disrupting their nesting cycles.",
    graph: "",
    question: "Which choice completes the text with the most logical transition?",
    options: [
      "However,",
      "Furthermore,",
      "Consequently,",
      "Similarly,"
    ],
    correctAnswer: 0,
    explanation: "The transition 'However,' logically introduces a contrasting research perspective that challenges the primary pesticide hypothesis."
  },
  {
    id: 45,
    section: "rw",
    skill: "Complete Sentences vs. Fragments",
    passage: "Although the research team spent nearly a decade cataloging the vocalizations of the migratory blue whale population in the North Atlantic, ______ which prevented them from drawing definitive conclusions about the long-term changes in acoustic patterns.",
    graph: "",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      "their final database remained incomplete,",
      "but their final database remained incomplete,",
      "having an incomplete final database,",
      "which left their final database incomplete,"
    ],
    correctAnswer: 0,
    explanation: "The dependent clause starting with 'Although' must be resolved by an independent main clause to form a complete sentence. 'their final database remained incomplete,' provides this structure."
  },
  {
    id: 46,
    section: "math",
    skill: "Volume of a Box, Cylinder, Sphere, Cone, and Pyramid",
    passage: "A problem calculating the volume of a right circular cylinder.",
    graph: "",
    question: "A right circular cylinder has a height of 10 inches and a base radius of 3 inches. What is the volume of the cylinder in cubic inches?",
    options: [
      "$30\\pi$",
      "$60\\pi$",
      "$90\\pi$",
      "$180\\pi$"
    ],
    correctAnswer: 2,
    explanation: "The volume of a cylinder is given by $V = \\pi r^2 h$. Substituting $r = 3$ and $h = 10$ yields $V = \\pi (3^2)(10) = 90\\pi$ cubic inches."
  },
  {
    id: 47,
    section: "math",
    skill: "Geometry and Trigonometry",
    passage: "Trigonometric relations in a right triangle.",
    graph: "<div class=\"svg-container\"><svg viewBox=\"0 0 200 120\" class=\"graph-svg\" style=\"max-width:350px;\"><rect width=\"200\" height=\"120\" fill=\"rgba(0,0,0,0.03)\" stroke=\"#ccc\"/><polygon points=\"40,95 160,95 160,25\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><rect x=\"152\" y=\"87\" width=\"8\" height=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\"/><text x=\"32\" y=\"102\" font-size=\"9\">A</text><text x=\"165\" y=\"102\" font-size=\"9\">B</text><text x=\"165\" y=\"22\" font-size=\"9\">C</text><text x=\"100\" y=\"107\" font-size=\"9\">12</text><text x=\"168\" y=\"65\" font-size=\"9\">5</text></svg></div>",
    question: "In the right triangle ABC shown, angle B is a right angle, AB = 12, and BC = 5. What is the value of $\\cos(A)$?",
    options: [
      "$\\frac{5}{13}$",
      "$\\frac{12}{13}$",
      "$\\frac{5}{12}$",
      "$\\frac{12}{5}$"
    ],
    correctAnswer: 1,
    explanation: "Using the Pythagorean theorem, the hypotenuse $AC = \\sqrt{AB^2 + BC^2} = \\sqrt{12^2 + 5^2} = 13$. The cosine of angle $A$ is the ratio of the adjacent side to the hypotenuse: $\\cos(A) = \\frac{AB}{AC} = \\frac{12}{13}$."
  },
  {
    id: 48,
    section: "math",
    skill: "Probability",
    passage: "A conditional probability calculations problem using data surveys.",
    graph: "",
    question: "A box contains 4 red pens, 6 blue pens, and 10 black pens. If a pen is selected at random, what is the probability that it is NOT a blue pen?",
    options: [
      "$\\frac{3}{10}$",
      "$\\frac{7}{10}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$"
    ],
    correctAnswer: 1,
    explanation: "Total number of pens = $4 + 6 + 10 = 20$. The number of pens that are not blue is $4 + 10 = 14$. The probability is $\\frac{14}{20} = \\frac{7}{10}$."
  },
  {
    id: 49,
    section: "math",
    skill: "Linear and Exponential Growth",
    passage: "A compound interest growth algebra problem.",
    graph: "",
    question: "An investment account starts with $5,000 and earns a fixed 6% annual interest compounded annually. Which of the following functions represents the value $V(t)$, in dollars, of the account after $t$ years?",
    options: [
      "$V(t) = 5000(0.06)^t$",
      "$V(t) = 5000(1.06)^t$",
      "$V(t) = 5000 + 1.06t$",
      "$V(t) = 5000 + 300t$"
    ],
    correctAnswer: 1,
    explanation: "Compounded interest represents exponential growth. An annual interest rate of $6\\%$ means the value is multiplied by a growth factor of $1 + 0.06 = 1.06$ each year. Thus, $V(t) = 5000(1.06)^t$."
  },
  {
    id: 50,
    section: "math",
    skill: "Area, Perimeter, and Volume",
    passage: "Area of a trapezoid calculation problem.",
    graph: "",
    question: "A trapezoid has parallel bases of lengths 8 meters and 12 meters, and a height of 6 meters. What is the area of this trapezoid in square meters?",
    options: [
      "60",
      "120",
      "48",
      "96"
    ],
    correctAnswer: 0,
    explanation: "The area of a trapezoid is calculated as $A = \\frac{b_1 + b_2}{2} h$. Substituting the bases $8$ and $12$, and height $6$ yields $A = \\frac{8 + 12}{2} \\times 6 = 10 \\times 6 = 60$ square meters."
  }
];
