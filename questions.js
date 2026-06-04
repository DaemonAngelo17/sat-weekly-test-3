// SAT Practice Test Questions Database
// Section 1: Reading and Writing (Items 1-20)
// Section 2: Math (Items 21-40)

const satQuestions = [
  // --- READING AND WRITING: Central Ideas and Details (1-5) ---
  {
    id: 1,
    section: "rw",
    skill: "Central Ideas and Details",
    passage: "The following passage is adapted from a scholarly essay on nineteenth-century British literature.\n\nIn her seminal study of Gothic realism, literary theorist Clara Vance argues that the typical mid-nineteenth-century British novel did not merely utilize supernatural elements as superficial set dressing to shock gullible readers, but rather integrated them as crucial, structurally integrated psychological vectors that mapped contemporary sociopolitical realities. Vance asserts that prominent authors of the era, such as Charlotte Brontë, Thomas Hardy, and Charles Dickens, employed the uncanny and spectral to depict the otherwise unspeakable anxieties associated with rapid class mobility and restrictive gender stratification in an increasingly industrializing England. According to Vance, the Gothic mode in these works does not represent an escape from reality, but rather functions as a direct, hyper-calibrated engagement with it—a structural mechanism through which the domestic interior becomes a highly charged battleground for gendered and economic agency. By rendering familiar domestic spaces strange and threatening, these realist texts forced Victorian readers to confront the intense psychological friction of an era caught between traditional theological structures and mechanistic modernity. In doing so, these novels effectively subverted the sanitizing, optimistic narratives of industrial progress by revealing the hidden, haunted costs of Victorian middle-class domestic stability, showing that the domestic sphere was itself structured by the same economic exploitation that characterized the public sphere.",
    question: "Which choice best summarizes the main idea of Clara Vance's argument as described in the passage?",
    options: [
      "A) Clara Vance posits that mid-nineteenth-century British novelists utilized Gothic conventions primarily as an escapist mechanism, allowing Victorian readers to temporarily retreat from the grim socioeconomic realities of industrialization into supernatural realms that deliberately avoided addressing contemporary concerns.",
      "B) Clara Vance argues that Victorian writers integrated supernatural elements into realist novels to construct complex psychological representations of contemporary sociopolitical tensions, thereby challenging the period's sanitizing narratives of progress.",
      "C) Clara Vance claims that the use of Gothic conventions in nineteenth-century literature was a regressive aesthetic choice that sought to preserve traditional theological systems against the rise of mechanistic modernity and scientific rationalism.",
      "D) Clara Vance demonstrates that Charlotte Brontë and Thomas Hardy rejected the tenets of realism entirely, choosing instead to write pure Gothic romances that prioritized aesthetic sensationalism over sociopolitical commentary and realistic character development."
    ],
    correctAnswer: 1, // B
    explanation: "Choice B is correct because the passage details Vance's thesis that Victorian writers used the Gothic mode not as an escape (refuting A) or a regressive choice (refuting C), but as a psychological vector to engage with and represent socioeconomic anxieties, class mobility, and gender stratification. Choice D is incorrect because the passage describes these novels as 'Gothic realism' that integrated supernatural elements to engage with reality, not a rejection of realism in favor of pure sensationalism."
  },
  {
    id: 2,
    section: "rw",
    skill: "Central Ideas and Details",
    passage: "Astronomers studying the hyper-velocity star HE 0437-5439, located in the Large Magellanic Cloud (LMC), have struggled to determine its origin since its discovery. Traveling at a blistering speed of 1.6 million miles per hour relative to the Milky Way, the star's youth—estimated at only 35 million years—initially presented a profound chronological paradox to researchers. Given its current trajectory and speed, it would have taken approximately 100 million years to travel from the Milky Way's core, meaning it must have been born long after its journey began if it originated there. A recent computational model suggests that HE 0437-5439 was actually ejected from a binary black hole system within the LMC itself, resolving the chronological inconsistency by shifting the point of origin. This hypothesis suggests that hyper-velocity stars may not be exclusive products of our galaxy's supermassive black hole, Sagittarius A*, but rather common phenomena in satellite galaxies hosting smaller binary black hole dynamics, which can accelerate stars to escaping speeds through three-body gravitational interactions. Consequently, the discovery of HE 0437-5439 provides crucial evidence that massive stellar ejections can occur in smaller, dwarf galaxies, expanding our understanding of binary black hole dynamics and stellar migration across intergalactic space.",
    question: "Based on the passage, what is the primary function of the computational model mentioned in the text?",
    options: [
      "A) It establishes HE 0437-5439 as the oldest and most massive hyper-velocity star ever observed in the Large Magellanic Cloud, proving that satellite galaxies are capable of stellar synthesis under extreme gravitational forces.",
      "B) It demonstrates that Sagittarius A* is capable of ejecting binary black holes into satellite galaxies, thereby expanding the boundary of the Milky Way's gravitational influence to encompass neighboring dwarf galaxies.",
      "C) It provides a plausible explanation that resolves a chronological conflict regarding the star's origin and transit duration by proposing a closer point of departure within the Large Magellanic Cloud.",
      "D) It proves that all hyper-velocity stars in the Milky Way originated in neighboring satellite galaxies rather than near our supermassive black hole, necessitating a revision of galactic migration models."
    ],
    correctAnswer: 2, // C
    explanation: "Choice C is correct because the computational model resolves the paradox where the star's age (35 million years) is shorter than the transit time from the Milky Way (100 million years) by suggesting it originated in the LMC. Choice A is incorrect because the model doesn't establish the star as the oldest or most massive. Choice B describes Sagittarius A* ejecting black holes, which is not the model's claim. Choice D is incorrect because the model does not state that 'all' hyper-velocity stars originated in satellite galaxies."
  },
  {
    id: 3,
    section: "rw",
    skill: "Central Ideas and Details",
    passage: "Historically, the development of agricultural societies has been viewed as a linear, teleological progression: the adoption of farming led directly to sedentary communities, which in turn fostered labor specialization, hierarchical social structures, and ultimately, urbanization and bureaucratic statehood. However, anthropologist David Wengrow challenges this rigid evolutionary model by pointing to archaeological sites in the Ukrainian steppe. Wengrow highlights massive, circular settlements dating back to 4000 BCE that housed thousands of people but show no evidence of centralized administration, wealth disparity, or bureaucratic governance. Instead, seasonal patterns of aggregation and dispersal suggest a highly fluid, cooperative social structure. Wengrow argues that early human societies were conscious experimenters, shifting between authoritarian and egalitarian frameworks depending on the season, rather than passive travelers along an inevitable path toward statehood. This demonstrates that massive scale does not naturally demand hierarchical control, and that human political structures have historically been far more flexible and imaginative than contemporary evolutionary narratives allow.",
    question: "Which choice best describes the relationship between the historical view of agricultural development and Wengrow's perspective?",
    options: [
      "A) Wengrow provides empirical evidence that supports the historical view but suggests that the transition to urbanization and statehood occurred much faster than previously believed in the Ukrainian steppe.",
      "B) Wengrow refutes the idea that early farming societies were sedentary, arguing instead that they remained completely nomadic until the rise of modern states and global trade networks in the late nineteenth century.",
      "C) Wengrow critiques the historical view's assumption of an inevitable, linear progression by presenting archaeological evidence of large-scale societies that successfully rejected hierarchical centralization.",
      "D) Wengrow argues that agricultural development did not begin in the Fertile Crescent, but rather in the Ukrainian steppe, thereby relocating the geographic origin of modern statehood and bureaucratic governance."
    ],
    correctAnswer: 2, // C
    explanation: "Choice C is correct because Wengrow challenges the linear progression (evolutionary teleology) of agricultural societies by showing that the Ukrainian mega-sites had high population density without centralized, hierarchical structures. Choice A is incorrect because Wengrow challenges, rather than supports, the linear historical view. Choice B is incorrect because Wengrow doesn't claim they remained nomadic; they aggregate and disperse seasonally. Choice D is incorrect because the passage focuses on social structures and linearity, not the geographic location of agriculture's origin."
  },
  {
    id: 4,
    section: "rw",
    skill: "Central Ideas and Details",
    passage: "In his analysis of public art, urban geographer Marcus West contends that modern street murals serve as sites of 'spatial reclamation' for marginalized communities. According to West, the physical act of painting on public structures functions as a visual counter-narrative to corporate and municipal dominance of cityscapes. He cautions, however, that this reclamation is often short-lived and co-opted. As municipal governments recognize the aesthetic and economic value of street art, they frequently co-opt these visual spaces through state-sponsored initiatives, gentrifying neighborhoods, or restrictive zoning changes. This institutional validation, West warns, paradoxically sanitizes the political subversion inherent in the original grassroots artworks, transforming expressions of resistance into gentrifying advertisements that attract real estate development and displace the very communities that created them. Consequently, what begins as an organic, rebellious cultural expression is transformed into a corporate branding exercise disguised as public art, illustrating the challenges marginalized groups face in retaining spatial autonomy in rapidly changing urban centers.",
    question: "According to the passage, what is the 'paradox' of municipal governments validating grassroots street art?",
    options: [
      "A) Murals intended to increase public safety end up attracting more crime and vandalism to urban neighborhoods because they mark the area as neglected by police and municipal authorities.",
      "B) Artistic endeavors designed to protest corporate dominance become funded directly by those same corporations, leading to internal conflicts among the artists and community organizers.",
      "C) The official recognition and institutional validation of street art destroys its rebellious nature and turns it into a tool that displaces the community that produced it.",
      "D) Community murals created to beautify public spaces are often quickly painted over by other local street artists who reject the municipal intervention and demand absolute creative freedom."
    ],
    correctAnswer: 2, // C
    explanation: "Choice C is correct because the paradox West describes is that the 'institutional validation... sanitizes the political subversion inherent in the original artworks,' converting them into 'gentrifying advertisements' that displace the original community. Choice A is incorrect because public safety and crime are not mentioned. Choice B is incorrect because corporate funding of the murals is not the core paradox mentioned. Choice D is incorrect because the threat of erasure is by gentrification and co-optation, not other local artists."
  },
  {
    id: 5,
    section: "rw",
    skill: "Central Ideas and Details",
    passage: "For decades, evolutionary biologists hypothesized that the unique, complex vocalizations of the male lyrebird (*Menura novaehollandiae*) developed primarily as a result of sexual selection. The hypothesis held that females preferred mates with the most diverse and accurate repertoires of mimicked calls. However, a new study led by Dr. Elena Soto suggests that the lyrebird's mimicry serves a cooperative ecological purpose. Soto's team discovered that male lyrebirds mimic the alarm calls of multiple bird species in rapid succession specifically during courtship and copulation. Rather than merely demonstrating vocal prowess, this mimicry convinces the target female that a predator is nearby, causing her to remain hidden in the male's display territory longer than she otherwise would. This behavioral manipulation increases the likelihood of successful copulation, representing a deceptive survival-simulation strategy rather than a simple aesthetic display of vocal diversity. By tricking females into staying, the male secures more opportunities for mating, indicating that deceptive sensory traps can play a critical role in reproductive success.",
    question: "Based on the text, how does Dr. Soto's study differ from the traditional hypothesis regarding male lyrebird vocalizations?",
    options: [
      "A) Soto's study asserts that the mimicry is used to defend display territories from actual predators rather than to attract potential mates.",
      "B) Soto's study argues that female lyrebirds do not listen to male vocalizations and select mates based solely on plumage quality and dance movements.",
      "C) Soto's study suggests that male vocalizations act as a deceptive sensory trap simulating danger, rather than functioning purely as an aesthetic display of vocal diversity.",
      "D) Soto's study proves that the vocalizations are learned behaviors passed down from mother to chick rather than genetically inherited traits."
    ],
    correctAnswer: 2, // C
    explanation: "Choice C is correct because Soto's study reveals a 'deceptive survival-simulation strategy' where the male mimics alarm calls to trick the female into thinking a predator is nearby (a sensory trap), rather than the traditional view of a simple 'aesthetic display' of vocal diversity. Choice A is incorrect because the behavior is still related to mating, not actual defense. Choice B is incorrect because females still listen, but are manipulated. Choice D is incorrect because the passage does not discuss the inheritance or learning pathways of these vocalizations."
  },

  // --- READING AND WRITING: Textual Evidence (6-10) ---
  {
    id: 6,
    section: "rw",
    skill: "Textual Evidence",
    passage: "Under extreme pressures, like those deep inside the interiors of gas giants such as Jupiter and Saturn, hydrogen changes from a molecular gas into a liquid metal. Researchers led by Dr. Hiroshi Sato hypothesized that this metallic transition is not a gradual, continuous progression but rather an abrupt 'first-order' phase transition, where the density and electrical conductivity of the hydrogen jump discontinuously at a specific pressure threshold. To test this controversial hypothesis, the researchers simulated hydrogen behavior at pressures exceeding 100 gigapascals and temperatures of 2,000 Kelvin, measuring the change in optical reflectivity (which directly indicates metallic conductivity) as pressure steadily increased. If Dr. Sato's hypothesis is correct, the reflectivity of the hydrogen sample should exhibit a sudden, vertical step-up at a specific threshold pressure rather than a continuous, sloping curve. This sudden increase would confirm a distinct thermodynamic boundary between the molecular and metallic states of hydrogen, providing crucial insights into the internal magnetic field generation of gas giants, which relies on the convection currents of this highly conductive metallic fluid.",
    question: "Which finding from Dr. Sato's experiment, if true, would most directly support the researchers' hypothesis?",
    options: [
      "A) The optical reflectivity of the hydrogen sample remained constant at 5% until the pressure reached 120 gigapascals, at which point it immediately jumped to 48% within a range of less than 1 gigapascal and remained stable as pressure rose further.",
      "B) The optical reflectivity of the hydrogen sample increased steadily and linearly from 5% to 50% as the pressure was raised from 50 to 150 gigapascals, showing a uniform rate of transition without any sudden shifts.",
      "C) The optical reflectivity of the hydrogen sample fluctuated unpredictably between 10% and 40% throughout the entire compression process, showing no clear correlation with the pressure increases or temperature thresholds.",
      "D) The hydrogen sample turned into a solid crystalline structure instead of a metallic liquid at 100 gigapascals, reducing its overall electrical reflectivity to near zero and indicating a second-order transition."
    ],
    correctAnswer: 0, // A
    explanation: "Choice A is correct because a jump from 5% to 48% at a specific threshold pressure (120 gigapascals) represents a discontinuous, 'first-order' phase transition, which directly supports Dr. Sato's hypothesis. Choice B represents a gradual, continuous transition, which contradicts the hypothesis. Choice C represents noise or instability, not a first-order phase transition. Choice D describes solidification and a decrease in reflectivity, which contradicts the transition into a reflective metallic liquid."
  },
  {
    id: 7,
    section: "rw",
    skill: "Textual Evidence",
    passage: "Psychologists studying cognitive fatigue have long debated the relative efficacy of 'nature breaks'—short periods spent looking at natural scenery—versus 'mindless technology breaks' like scrolling through social media feeds. Dr. Aris Thorne hypothesized that nature breaks restore attentional capacity by allowing the brain's executive control network to rest, whereas social media scrolling exacerbates cognitive fatigue because it demands active, continuous sorting of micro-information. To evaluate this, Thorne designed an experiment where participants completed a grueling 45-minute working memory task, took a 10-minute break of either nature viewing, social media scrolling, or sitting in a blank room, and then completed a second working memory task to measure cognitive decline. Thorne monitored pre- and post-break performance, expecting that the nature group would show the lowest decline in task performance, while the social media group would show the highest decline due to the cognitive load of rapid information processing.",
    question: "Which outcome, if true, would most strongly support Dr. Thorne's hypothesis?",
    options: [
      "A) Participants who took nature breaks and those who scrolled social media both showed an identical 15% improvement in their performance on the second working memory task, suggesting that any diversion is equally effective at restoring cognitive function.",
      "B) Participants who scrolled social media during their break showed a significant decrease in performance on the second task, while those who took nature breaks showed maintained or slightly improved performance, showing the restorative effect of nature.",
      "C) Participants who sat in a blank room performed significantly better on the second task than those who took nature breaks, suggesting that complete sensory deprivation is more restorative than exposure to natural stimuli.",
      "D) Participants who scrolled social media reported feeling more subjectively entertained, although their physiological stress markers and cognitive response times remained elevated throughout the second testing phase."
    ],
    correctAnswer: 1, // B
    explanation: "Choice B is correct because if social media scrolling increases cognitive fatigue (causing a decrease in performance) while nature breaks restore attention (maintaining or improving performance), it directly confirms Dr. Thorne's hypothesis. Choice A contradicts the hypothesis by showing no difference between nature and social media. Choice C shows blank room breaks are superior to nature breaks, which does not support the restoration benefits of nature specifically. Choice D focuses on subjective entertainment rather than objective cognitive restoration."
  },
  {
    id: 8,
    section: "rw",
    skill: "Textual Evidence",
    passage: "Ecologist Dr. Priya Nair investigated how the loss of apex predators, such as wolves, impacts the structural diversity of forest understories. Nair hypothesized that without apex predators, hyper-abundant herbivores (like deer) overgraze palatable hardwood saplings, which allows unpalatable or invasive plant species to dominate the understory, thereby reducing overall plant species richness. Nair set up several fenced exclosures (where deer were excluded) and unfenced control plots in a national park experiencing high deer density to monitor sapling growth and species composition over five years. If Nair's hypothesis is correct, the fenced exclosures should show a diverse mix of sapling species, while the unfenced control plots should show a decline in species richness, dominated by unpalatable or invasive plants that deer avoid eating, demonstrating a trophic cascade that restructures the forest plant community.",
    question: "Which observation from the study would most directly support Dr. Nair's hypothesis?",
    options: [
      "A) The unfenced control plots showed a dramatic increase in the height and density of all sapling species, including palatable hardwoods, compared to the fenced exclosures over the five-year period.",
      "B) The fenced exclosures maintained a diverse mix of palatable hardwood saplings, whereas the unfenced control plots became almost entirely dominated by a single invasive, unpalatable shrub species, reducing species richness.",
      "C) Both the fenced exclosures and unfenced control plots showed a severe decline in species richness due to an unexpected insect outbreak that affected all plants, masking the impact of deer grazing.",
      "D) The invasive plant species grew faster inside the fenced exclosures because they were protected from soil compaction caused by the deer, suggesting deer grazing helps control invasive spread."
    ],
    correctAnswer: 1, // B
    explanation: "Choice B is correct because Dr. Nair hypothesized that herbivore overgrazing (in the unfenced control plots) leads to invasive/unpalatable species dominance and a loss of diversity, while protection from herbivores (fenced exclosures) allows palatable hardwoods to survive. Choice B demonstrates exactly this contrast. Choice A contradicts the hypothesis by showing saplings thrived when exposed to herbivores. Choice C attributes changes to insects, not predators/herbivores. Choice D shows invasive plants doing better *inside* the fence, which contradicts the logic of Nair's hypothesis."
  },
  {
    id: 9,
    section: "rw",
    skill: "Textual Evidence",
    passage: "Historically, economic historians assumed that the introduction of steam-powered textile mills in 19th-century England immediately reduced labor costs, making handloom weavers obsolete within a decade. However, Dr. Julian Vance hypothesized that the transition was highly protracted because handloom weavers adapted by specializing in complex, high-quality fabric patterns that early steam looms could not replicate without tearing the delicate threads. To test this hypothesis, Vance examined the business ledgers of several textile merchant firms from 1810 to 1850, tracking the volume and pricing of hand-woven fabrics versus machine-woven fabrics. If Vance's hypothesis is correct, the ledgers should show that merchants continued to buy hand-woven fabrics for high-end, patterned goods at premium prices long after machine-woven plain textiles dominated the low-end market, proving that specialization delayed obsolescence.",
    question: "Which finding from the merchant ledgers, if true, would most directly support Dr. Vance's hypothesis?",
    options: [
      "A) The total volume of machine-woven plain cotton fabrics purchased by merchants decreased steadily after 1820 as steam power became increasingly unreliable and expensive to maintain in rural districts.",
      "B) The market price for simple, unpatterned hand-woven fabrics remained high and competitive with machine-woven fabrics until 1850, indicating machine production failed to reduce costs for basic goods.",
      "C) Merchants continued to purchase large volumes of high-grade, patterned jacquard fabrics from handloom weavers at premium prices well into the 1840s, while purchasing only basic utility cloth from steam-powered mills.",
      "D) Handloom weavers organized widespread strikes in 1815, which forced steam-powered mills to shut down operations for several years, artificially extending the market dominance of hand-woven goods."
    ],
    correctAnswer: 2, // C
    explanation: "Choice C is correct because it shows handloom weavers continuing to produce high-grade, patterned fabrics (which steam looms couldn't replicate) at premium prices long after steam mills emerged, proving the transition was protracted and driven by specialization. Choice A is incorrect because steam power did not become unreliable. Choice B is incorrect because handloom weavers could not compete on 'simple, unpatterned' fabrics, which steam looms did easily. Choice D describes political actions (strikes) rather than market/technological specialization."
  },
  {
    id: 10,
    section: "rw",
    skill: "Textual Evidence",
    passage: "Biologists studying the evolutionary history of the 'desert adaptive' *Drosophila* species hypothesized that their tolerance to extreme heat is a relatively recent evolutionary novelty driven by the rapid expansion of arid environments during the late Pleistocene epoch. If this hypothesis is correct, then the genes responsible for thermal tolerance in desert-dwelling *Drosophila* species should show signatures of strong, positive selection dating back to the late Pleistocene, whereas closely related, non-desert *Drosophila* species should retain ancestral, non-mutated forms of these genes without signatures of recent selection. This genomic contrast would provide evidence that the expansion of deserts acted as a strong selective pressure, driving rapid adaptation in populations that colonized the newly formed arid zones while leaving forest-dwelling populations unchanged.",
    question: "Which genetic evidence would most strongly support the biologists' hypothesis?",
    options: [
      "A) Both desert-dwelling and non-desert *Drosophila* species share identical sequence variations in thermal tolerance genes, and these variations show no signs of selection over the past 2 million years.",
      "B) Desert-dwelling *Drosophila* exhibit high rates of mutation across their entire genome, indicating that heat tolerance is a byproduct of generalized genetic instability rather than specific selection.",
      "C) The thermal tolerance genes in desert-dwelling *Drosophila* display extremely low genetic diversity and high frequency of a specific beneficial mutation that arose 20,000 years ago, while non-desert species lack this mutation.",
      "D) Non-desert *Drosophila* species show strong signatures of selection in thermal tolerance genes that date back to the early Miocene epoch, 15 million years ago, suggesting ancient adaptation."
    ],
    correctAnswer: 2, // C
    explanation: "Choice C is correct because low genetic diversity around a specific beneficial mutation (a classic signature of a selective sweep) arising recently (20,000 years ago, which aligns with the late Pleistocene) in the desert species, but absent in non-desert species, supports the hypothesis. Choice A suggests an ancient, shared ancestral trait. Choice B attributes tolerance to general genetic instability. Choice D suggests selection occurred millions of years ago in non-desert species, contradicting the late Pleistocene desert adaptation timeline."
  },

  // --- READING AND WRITING: Quantitative Evidence (11-15) ---
  {
    id: 11,
    section: "rw",
    skill: "Quantitative Evidence",
    passage: "Dr. Evelyn Cole conducted research on how variations in forest canopy density affect the ambient soil temperature and moisture levels of forest floors during peak summer months. Cole hypothesized that dense canopies (>75% coverage) act as thermal buffers, preventing extreme heat and keeping soil moisture high. The table displays the environmental measurements Cole collected across three different forest plots. Plot A represents a clear-cut area with minimal canopy cover, Plot B represents a semi-dense managed forest, and Plot C represents an undisturbed old-growth forest with a dense, closed canopy. By comparing soil temperature and moisture levels across these plots, Cole sought to quantify the protective buffering capacity of intact forest structures against solar radiation and soil desiccation.",
    graph: `
      <div class="svg-container" style="flex-direction:column; gap:8px;">
        <span style="font-family:var(--font-display); font-weight:600; font-size:0.9rem; color:var(--text-main); text-align:center;">Figure 1: Summer Forest Floor Microclimate Data</span>
        <svg viewBox="0 0 360 260" class="graph-svg" style="max-width:360px;">
          <!-- Grid Lines -->
          <line x1="50" y1="30" x2="310" y2="30" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="50" y1="75" x2="310" y2="75" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="50" y1="120" x2="310" y2="120" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="50" y1="165" x2="310" y2="165" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="50" y1="210" x2="310" y2="210" stroke="var(--text-color)" stroke-width="1.5" />
          
          <!-- Vertical grid lines for X-axis (Canopy Cover) -->
          <line x1="50" y1="30" x2="50" y2="210" stroke="var(--text-color)" stroke-width="1.5" />
          <line x1="115" y1="30" x2="115" y2="210" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="180" y1="30" x2="180" y2="210" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="245" y1="30" x2="245" y2="210" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="310" y1="30" x2="310" y2="210" stroke="var(--text-color)" stroke-width="1.5" />

          <!-- X-axis Labels (Canopy Cover %) -->
          <text x="50" y="225" font-size="8" fill="var(--text-muted)" text-anchor="middle">0%</text>
          <text x="115" y="225" font-size="8" fill="var(--text-muted)" text-anchor="middle">25%</text>
          <text x="180" y="225" font-size="8" fill="var(--text-muted)" text-anchor="middle">50%</text>
          <text x="245" y="225" font-size="8" fill="var(--text-muted)" text-anchor="middle">75%</text>
          <text x="310" y="225" font-size="8" fill="var(--text-muted)" text-anchor="middle">100%</text>
          <text x="180" y="242" font-size="9" fill="var(--text-color)" font-weight="600" text-anchor="middle">Canopy Cover (%)</text>

          <!-- Left Y-axis Labels (Soil Temp °C) -->
          <text x="42" y="213" font-size="8" fill="var(--graph-rose)" text-anchor="end">0</text>
          <text x="42" y="168" font-size="8" fill="var(--graph-rose)" text-anchor="end">10</text>
          <text x="42" y="123" font-size="8" fill="var(--graph-rose)" text-anchor="end">20</text>
          <text x="42" y="78" font-size="8" fill="var(--graph-rose)" text-anchor="end">30</text>
          <text x="42" y="33" font-size="8" fill="var(--graph-rose)" text-anchor="end">40</text>
          
          <text x="15" y="120" font-size="9" fill="var(--graph-rose)" font-weight="600" text-anchor="middle" transform="rotate(-90 15 120)">Mean Soil Temp (°C) (●)</text>

          <!-- Right Y-axis Labels (Soil Moisture %) -->
          <text x="318" y="213" font-size="8" fill="var(--graph-blue)" text-anchor="start">0%</text>
          <text x="318" y="168" font-size="8" fill="var(--graph-blue)" text-anchor="start">10%</text>
          <text x="318" y="123" font-size="8" fill="var(--graph-blue)" text-anchor="start">20%</text>
          <text x="318" y="78" font-size="8" fill="var(--graph-blue)" text-anchor="start">30%</text>
          <text x="318" y="33" font-size="8" fill="var(--graph-blue)" text-anchor="start">40%</text>
          
          <text x="345" y="120" font-size="9" fill="var(--graph-blue)" font-weight="600" text-anchor="middle" transform="rotate(90 345 120)">Mean Soil Moisture (%) (■)</text>

          <!-- Lines -->
          <path d="M 89,80 L 167,101.5 L 263.2,130" fill="none" stroke="var(--graph-rose)" stroke-width="2" />
          <path d="M 89,155 L 167,126.7 L 263.2,53.8" fill="none" stroke="var(--graph-blue)" stroke-width="2" stroke-dasharray="4" />

          <!-- Plot A -->
          <circle cx="89" cy="80" r="4" fill="var(--graph-rose)" />
          <rect x="85" y="151" width="8" height="8" fill="var(--graph-blue)" />
          <text x="89" y="68" font-size="7" fill="var(--text-color)" font-weight="600" text-anchor="middle">Plot A</text>

          <!-- Plot B -->
          <circle cx="167" cy="101.5" r="4" fill="var(--graph-rose)" />
          <rect x="163" y="122.7" width="8" height="8" fill="var(--graph-blue)" />
          <text x="167" y="90" font-size="7" fill="var(--text-color)" font-weight="600" text-anchor="middle">Plot B</text>

          <!-- Plot C -->
          <circle cx="263.2" cy="130" r="4" fill="var(--graph-rose)" />
          <rect x="259" y="49.8" width="8" height="8" fill="var(--graph-blue)" />
          <text x="263.2" y="142" font-size="7" fill="var(--text-color)" font-weight="600" text-anchor="middle">Plot C</text>
        </svg>
      </div>
    `,
    question: "Which choice best uses data from the graph to support Dr. Cole's hypothesis?",
    options: [
      "A) Plot A, with only 15% canopy cover, had a mean soil temperature of 28.9°C, which was higher than the mean daily max air temperature of Plot C, indicating that soil temperatures are independent of canopy shading.",
      "B) While the mean daily max air temperature varied by only 1.3°C across all plots, Plot C (82% canopy cover) exhibited a mean soil temperature that was 11.1°C cooler than Plot A (15% canopy cover) and a soil moisture level nearly triple that of Plot A.",
      "C) Plot B had a mean soil moisture of 18.5%, which represents a larger absolute increase from Plot A than the increase observed between Plot B and Plot C, showing that initial canopy increases have the greatest effect.",
      "D) The mean soil temperature of Plot B (24.1°C) was closer to the mean soil temperature of Plot A than it was to the mean soil temperature of Plot C, suggesting that moderate canopy cover is ineffective."
    ],
    correctAnswer: 1, // B
    explanation: "Choice B is correct because it directly uses the data to support the hypothesis that dense canopies (Plot C) act as thermal buffers (keeping soil temperature significantly cooler by 11.1°C compared to open Plot A, despite minor air temperature differences) and preserve moisture (34.7% vs 12.2%, which is nearly triple). Choice A makes an incorrect comparison. Choice C is incorrect because the moisture increase from B to C (16.2%) is larger than A to B (6.3%). Choice D is incorrect and does not support the hypothesis regarding dense canopies."
  },
  {
    id: 12,
    section: "rw",
    skill: "Quantitative Evidence",
    passage: "To investigate the economic impact of carbon taxes on industrial emissions, researcher Sonia Patel compiled emissions and tax rate data for four manufacturing regions between 2018 and 2024. Patel hypothesized that a carbon tax is only effective at driving substantial emissions reductions (greater than 15%) when the tax rate exceeds \\$40 per metric ton of CO₂ equivalent (tCO₂e). Region D implemented the highest tax rate, whereas Region A remained a control with no tax. Region B and C represented intermediate policies, allowing Patel to analyze whether emissions reductions scale linearly with tax rates or if a critical price threshold exists below which emissions behavior remains largely unchanged.",
    graph: `
      <div class="svg-container" style="flex-direction:column; gap:8px;">
        <span style="font-family:var(--font-display); font-weight:600; font-size:0.9rem; color:var(--text-main); text-align:center;">Figure 2: Carbon Taxes and Emissions Changes (2018-2024)</span>
        <svg viewBox="0 0 340 220" class="graph-svg" style="max-width:340px;">
          <!-- Grid Lines -->
          <line x1="50" y1="30" x2="50" y2="180" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="110" y1="30" x2="110" y2="180" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="170" y1="30" x2="170" y2="180" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="230" y1="30" x2="230" y2="180" stroke="var(--text-color)" stroke-width="1.5" /> <!-- Zero line -->
          <line x1="290" y1="30" x2="290" y2="180" stroke="var(--grid-color)" stroke-dasharray="2" />
          
          <!-- X-axis Labels -->
          <text x="50" y="195" font-size="8" fill="var(--text-muted)" text-anchor="middle">-25%</text>
          <text x="110" y="195" font-size="8" fill="var(--text-muted)" text-anchor="middle">-15%</text>
          <text x="170" y="195" font-size="8" fill="var(--text-muted)" text-anchor="middle">-5%</text>
          <text x="230" y="195" font-size="8" fill="var(--text-muted)" text-anchor="middle">0%</text>
          <text x="290" y="195" font-size="8" fill="var(--text-muted)" text-anchor="middle">+10%</text>
          <text x="170" y="212" font-size="9" fill="var(--text-color)" font-weight="600" text-anchor="middle">Change in Industrial Emissions (%)</text>

          <!-- Region A -->
          <rect x="230" y="40" width="30" height="20" fill="var(--primary-accent)" rx="2" />
          <text x="220" y="53" font-size="9" fill="var(--text-color)" font-weight="600" text-anchor="end">Region A ($0)</text>
          <text x="265" y="53" font-size="8" fill="var(--text-color)" text-anchor="start">+4.2%</text>

          <!-- Region B -->
          <rect x="203" y="75" width="27" height="20" fill="var(--secondary-accent)" rx="2" />
          <text x="220" y="88" font-size="9" fill="var(--text-color)" font-weight="600" text-anchor="end">Region B ($22)</text>
          <text x="195" y="88" font-size="8" fill="var(--text-color)" text-anchor="end">-3.8%</text>

          <!-- Region C -->
          <rect x="162" y="110" width="68" height="20" fill="var(--secondary-accent)" rx="2" />
          <text x="220" y="123" font-size="9" fill="var(--text-color)" font-weight="600" text-anchor="end">Region C ($35)</text>
          <text x="154" y="123" font-size="8" fill="var(--text-color)" text-anchor="end">-9.5%</text>

          <!-- Region D -->
          <rect x="72" y="145" width="158" height="20" fill="var(--danger-color)" rx="2" />
          <text x="220" y="158" font-size="9" fill="var(--text-color)" font-weight="600" text-anchor="end">Region D ($55)</text>
          <text x="64" y="158" font-size="8" fill="var(--text-color)" text-anchor="end">-22.1%</text>
        </svg>
      </div>
    `,
    question: "Which choice best uses data from the graph to support Sonia Patel's hypothesis?",
    options: [
      "A) Region B and Region C both had positive carbon taxes and successfully reduced their emissions by 3.8% and 9.5%, respectively, proving that any carbon tax rate is effective at driving reductions.",
      "B) Region D, which had a carbon tax of \\$55/tCO₂e, achieved a 22.1% reduction in emissions, whereas Region B and C (with taxes of \\$22 and \\$35, respectively) failed to meet the 15% reduction threshold, supporting the price threshold hypothesis.",
      "C) Region A, with no carbon tax, saw emissions increase by 4.2% while investing only \\$12 million in clean energy, suggesting that tax policy is secondary to direct technological investment.",
      "D) The clean energy investment in Region D (\\$210 million) was more than double the combined investments of Region B and Region C, indicating that emissions reductions are driven by capital expenditure rather than tax policy."
    ],
    correctAnswer: 1, // B
    explanation: "Choice B is correct because it directly tests Patel's hypothesis that a tax *exceeding \\$40* is required to drive emissions reductions *greater than 15%*. Region D (\\$55) achieved 22.1% reduction (meeting the criteria), while Region B (\\$22) and Region C (\\$35) failed to reach a 15% reduction. Choice A is true but does not address the specific >15% and >\\$40 thresholds. Choice C and D are true but do not directly evaluate the hypothesis thresholds."
  },
  {
    id: 13,
    section: "rw",
    skill: "Quantitative Evidence",
    passage: "Linguist Dr. Samuel Vance studied the rate of language acquisition in bilingual children versus monolingual children between the ages of 2 and 4. Vance hypothesized that while bilingual children initially exhibit a slightly smaller active vocabulary in each individual language at age 2 compared to monolinguals, their total combined conceptual vocabulary (unique words known across both languages) exceeds that of monolingual children by age 3 and continues to expand rapidly. By tracking children over a 24-month period, Vance aimed to demonstrate that the cognitive overhead of managing two language systems does not delay overall semantic development, but rather expands the child's vocabulary scope when both languages are integrated into a single conceptual measure.",
    graph: `
      <div class="svg-container" style="flex-direction:column; gap:8px;">
        <span style="font-family:var(--font-display); font-weight:600; font-size:0.9rem; color:var(--text-main); text-align:center;">Figure 3: Vocabulary Size Development (24-48 Months)</span>
        <svg viewBox="0 0 340 250" class="graph-svg" style="max-width:340px;">
          <!-- Grid Lines -->
          <line x1="50" y1="40" x2="310" y2="40" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="50" y1="80" x2="310" y2="80" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="50" y1="120" x2="310" y2="120" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="50" y1="160" x2="310" y2="160" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="50" y1="200" x2="310" y2="200" stroke="var(--text-color)" stroke-width="1.5" />
          
          <!-- Vertical grid lines -->
          <line x1="50" y1="40" x2="50" y2="200" stroke="var(--text-color)" stroke-width="1.5" />
          <line x1="70" y1="40" x2="70" y2="200" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="180" y1="40" x2="180" y2="200" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="290" y1="40" x2="290" y2="200" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="310" y1="40" x2="310" y2="200" stroke="var(--text-color)" stroke-width="1.5" />

          <!-- Y-axis Labels -->
          <text x="42" y="203" font-size="8" fill="var(--text-muted)" text-anchor="end">0</text>
          <text x="42" y="163" font-size="8" fill="var(--text-muted)" text-anchor="end">300</text>
          <text x="42" y="123" font-size="8" fill="var(--text-muted)" text-anchor="end">600</text>
          <text x="42" y="83" font-size="8" fill="var(--text-muted)" text-anchor="end">900</text>
          <text x="42" y="43" font-size="8" fill="var(--text-muted)" text-anchor="end">1200</text>
          <text x="15" y="120" font-size="9" fill="var(--text-color)" font-weight="600" text-anchor="middle" transform="rotate(-90 15 120)">Mean Vocabulary (Words)</text>

          <!-- X-axis Labels -->
          <text x="70" y="215" font-size="8" fill="var(--text-muted)" text-anchor="middle">24 Mo</text>
          <text x="180" y="215" font-size="8" fill="var(--text-muted)" text-anchor="middle">36 Mo</text>
          <text x="290" y="215" font-size="8" fill="var(--text-muted)" text-anchor="middle">48 Mo</text>
          <text x="180" y="232" font-size="9" fill="var(--text-color)" font-weight="600" text-anchor="middle">Child Age (Months)</text>

          <!-- Monolingual Line -->
          <path d="M 70,163 L 180,127 L 290,77" fill="none" stroke="var(--graph-purple)" stroke-width="2" />
          <!-- Bilingual L1 Line -->
          <path d="M 70,176 L 180,149 L 290,109" fill="none" stroke="var(--graph-teal)" stroke-width="2" stroke-dasharray="3" />
          <!-- Bilingual Combined Line -->
          <path d="M 70,168 L 180,121 L 290,51" fill="none" stroke="var(--graph-indigo)" stroke-width="2.5" />

          <!-- Points -->
          <circle cx="70" cy="163" r="3" fill="var(--graph-purple)" />
          <circle cx="180" cy="127" r="3" fill="var(--graph-purple)" />
          <circle cx="290" cy="77" r="3" fill="var(--graph-purple)" />

          <circle cx="70" cy="176" r="3" fill="var(--graph-teal)" />
          <circle cx="180" cy="149" r="3" fill="var(--graph-teal)" />
          <circle cx="290" cy="109" r="3" fill="var(--graph-teal)" />

          <circle cx="70" cy="168" r="4" fill="var(--graph-indigo)" />
          <circle cx="180" cy="121" r="4" fill="var(--graph-indigo)" />
          <circle cx="290" cy="51" r="4" fill="var(--graph-indigo)" />

          <!-- Legend -->
          <rect x="50" y="5" width="260" height="28" fill="rgba(0,0,0,0.15)" rx="4" stroke="var(--panel-border)" />
          <line x1="58" y1="18" x2="72" y2="18" stroke="var(--graph-indigo)" stroke-width="2" />
          <text x="76" y="21" font-size="7" fill="var(--text-main)">Bilingual Combined</text>

          <line x1="148" y1="18" x2="162" y2="18" stroke="var(--graph-purple)" stroke-width="2" />
          <text x="166" y="21" font-size="7" fill="var(--text-main)">Monolingual</text>

          <line x1="216" y1="18" x2="230" y2="18" stroke="var(--graph-teal)" stroke-width="2" stroke-dasharray="2" />
          <text x="234" y="21" font-size="7" fill="var(--text-main)">Bilingual L1</text>
        </svg>
      </div>
    `,
    question: "Which choice best uses data from the graph to support Dr. Vance's hypothesis?",
    options: [
      "A) At 24 months, bilingual children have a combined conceptual vocabulary of 240 words, which is smaller than the monolingual vocabulary of 280 words, but by 36 months, their combined vocabulary (590 words) surpasses the monolingual vocabulary (550 words).",
      "B) Bilingual children know 680 words in L1 at 48 months, which is lower than the 920 words known by monolinguals at the same age, indicating a permanent deficit in individual language proficiency.",
      "C) The vocabulary in L2 for bilingual children grows from 120 words at 24 months to 590 words at 48 months, representing the fastest growth rate in the study and suggesting rapid catch-up.",
      "D) At 36 months, the difference between monolingual vocabulary and bilingual L1 vocabulary is 170 words, which is smaller than the difference at 48 months, indicating a widening gap over time."
    ],
    correctAnswer: 0, // A
    explanation: "Choice A is correct because it directly highlights the two components of Vance's hypothesis: (1) bilinguals initially have a smaller vocabulary at age 2 (240 combined vs 280 monolingual), but (2) their combined conceptual vocabulary exceeds that of monolinguals by age 3 (590 vs 550) and expands rapidly by 48 months (1,120 vs 920). Choice B, C, and D do not capture the comparative trajectory of the hypothesis."
  },
  {
    id: 14,
    section: "rw",
    skill: "Quantitative Evidence",
    passage: "Marine biologist Dr. Clara Silva investigated the physiological stress levels of coral colonies exposed to varying degrees of ocean acidification and warming. Silva hypothesized that the synergistic effect of simultaneous acidification and warming causes a disproportionately higher stress response (measured by polyp mortality rate) than the sum of their individual effects. The data from her 90-day laboratory trial are shown in the table. Silva subjected different colonies to four distinct environmental treatments: a control group with ambient conditions, an acidification-only group, a warming-only group, and a combined treatment to isolate the interaction between these two major climate stressors.",
    graph: `
      <div class="svg-container" style="flex-direction:column; gap:8px;">
        <span style="font-family:var(--font-display); font-weight:600; font-size:0.9rem; color:var(--text-main); text-align:center;">Figure 4: Coral Polyp Mortality Rates by Condition after 90 Days</span>
        <svg viewBox="0 0 340 240" class="graph-svg" style="max-width:340px;">
          <!-- Grid Lines -->
          <line x1="45" y1="40" x2="310" y2="40" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="45" y1="67" x2="310" y2="67" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="45" y1="94" x2="310" y2="94" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="45" y1="120" x2="310" y2="120" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="45" y1="147" x2="310" y2="147" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="45" y1="173" x2="310" y2="173" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="45" y1="200" x2="310" y2="200" stroke="var(--text-color)" stroke-width="1.5" />
          
          <line x1="45" y1="40" x2="45" y2="200" stroke="var(--text-color)" stroke-width="1.5" />
          <line x1="310" y1="40" x2="310" y2="200" stroke="var(--text-color)" stroke-width="1.5" />

          <!-- Y-axis Labels -->
          <text x="38" y="203" font-size="8" fill="var(--text-muted)" text-anchor="end">0%</text>
          <text x="38" y="176" font-size="8" fill="var(--text-muted)" text-anchor="end">10%</text>
          <text x="38" y="150" font-size="8" fill="var(--text-muted)" text-anchor="end">20%</text>
          <text x="38" y="123" font-size="8" fill="var(--text-muted)" text-anchor="end">30%</text>
          <text x="38" y="97" font-size="8" fill="var(--text-muted)" text-anchor="end">40%</text>
          <text x="38" y="70" font-size="8" fill="var(--text-muted)" text-anchor="end">50%</text>
          <text x="38" y="43" font-size="8" fill="var(--text-muted)" text-anchor="end">60%</text>
          <text x="12" y="120" font-size="9" fill="var(--text-color)" font-weight="600" text-anchor="middle" transform="rotate(-90 12 120)">Polyp Mortality Rate (%)</text>

          <!-- Control Bar -->
          <rect x="60" y="189" width="40" height="11" fill="var(--secondary-accent-contrast)" rx="2" />
          <text x="80" y="184" font-size="7" fill="var(--text-color)" text-anchor="middle">4.2%</text>
          <text x="80" y="215" font-size="8" fill="var(--text-muted)" text-anchor="middle">Control</text>

          <!-- Acidification Bar -->
          <rect x="120" y="167" width="40" height="33" fill="var(--graph-blue)" rx="2" />
          <text x="140" y="162" font-size="7" fill="var(--text-color)" text-anchor="middle">12.5%</text>
          <text x="140" y="215" font-size="8" fill="var(--text-muted)" text-anchor="middle">Acid. Only</text>

          <!-- Warming Bar -->
          <rect x="180" y="152" width="40" height="48" fill="var(--graph-amber)" rx="2" />
          <text x="200" y="147" font-size="7" fill="var(--text-color)" text-anchor="middle">18.1%</text>
          <text x="200" y="215" font-size="8" fill="var(--text-muted)" text-anchor="middle">Warm Only</text>

          <!-- Combined Bar -->
          <rect x="240" y="48" width="40" height="152" fill="var(--danger-color)" rx="2" />
          <text x="260" y="43" font-size="7" fill="var(--text-color)" text-anchor="middle">56.8%</text>
          <text x="260" y="215" font-size="8" fill="var(--text-muted)" text-anchor="middle">Combined</text>
        </svg>
      </div>
    `,
    question: "Which choice best uses data from the graph to support Dr. Silva's hypothesis?",
    options: [
      "A) Acidification alone (12.5% mortality) and warming alone (18.1% mortality) both caused increases in polyp mortality compared to the control group's baseline mortality rate of 4.2%, indicating individual stressors are harmful.",
      "B) The combined acidification and warming condition caused a polyp mortality rate of 56.8%, which is significantly greater than the 30.6% sum of the individual mortality rates from acidification and warming, supporting the synergistic hypothesis.",
      "C) Warming alone resulted in an 18.1% mortality rate, which represents a 5.6% higher rate than the mortality caused by acidification alone, suggesting warming is a more severe stressor.",
      "D) The control group's mortality rate of 4.2% was less than half of the mortality rate observed in the acidification-only group, demonstrating the sensitivity of corals to minor pH changes."
    ],
    correctAnswer: 1, // B
    explanation: "Choice B is correct because it directly tests the synergistic hypothesis: the combined mortality (56.8%) is greater than the sum of the individual effects (12.5% + 18.1% = 30.6%). Choice A, C, and D describe correct observations but do not compare the combined effect against the sum of the individual parts to validate the synergistic hypothesis."
  },
  {
    id: 15,
    section: "rw",
    skill: "Quantitative Evidence",
    passage: "A public policy group analyzed the relationship between municipal investments in public transit and the corresponding change in commuter greenhouse gas (GHG) emissions. The researchers hypothesized that cities must invest at least \\$150 per capita annually in transit infrastructure to achieve an annual decline in commute-related emissions of 5.0% or greater. The table outlines funding and emissions data for five cities. By comparing transit budgets with annual emissions shifts, the group aimed to determine whether a minimum investment threshold is required to trigger significant shifts in commuter behavior and drive meaningful reductions in urban carbon footprints.",
    graph: `
      <table class="data-table">
        <caption>Table 5: Transit Investment and Commuter Emissions Change</caption>
        <thead>
          <tr>
            <th>City</th>
            <th>Per Capita Investment ($)</th>
            <th>Annual Commuter GHG Change (%)</th>
            <th>Commuter Ridership Growth (%)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>City A</th>
            <td>$45</td>
            <td>+1.8%</td>
            <td>+0.4%</td>
          </tr>
          <tr>
            <th>City B</th>
            <td>$90</td>
            <td>-1.2%</td>
            <td>+2.1%</td>
          </tr>
          <tr>
            <th>City C</th>
            <td>$135</td>
            <td>-3.9%</td>
            <td>+4.2%</td>
          </tr>
          <tr>
            <th>City D</th>
            <td>$160</td>
            <td>-5.8%</td>
            <td>+6.5%</td>
          </tr>
          <tr>
            <th>City E</th>
            <td>$210</td>
            <td>-7.4%</td>
            <td>+8.8%</td>
          </tr>
        </tbody>
      </table>
    `,
    question: "Which choice best uses data from Table 5 to support the researchers' hypothesis?",
    options: [
      "A) City C invested \\$135 per capita and saw emissions decrease by 3.9%, which is less than the 5.0% reduction target, indicating that underfunded transit networks fail to meet climate goals.",
      "B) Cities D and E, which both invested over the \\$150 threshold (\\$160 and \\$210, respectively), achieved emissions reductions of 5.8% and 7.4%, while Cities A, B, and C (all investing less than \\$150) failed to achieve a 5.0% decline.",
      "C) City E invested \\$210 per capita and achieved a ridership increase of 8.8%, which was the highest among all the cities studied, demonstrating that funding scales ridership growth.",
      "D) The per capita transit investment in City D (\\$160) was more than triple the investment in City A (\\$45), showing a wide disparity in public transit commitment across municipalities."
    ],
    correctAnswer: 1, // B
    explanation: "Choice B is correct because it directly tests the hypothesis with both parts of the threshold: investments >= \\$150 (City D and E) achieved >= 5.0% emissions reductions (-5.8% and -7.4%), whereas cities with investments < \\$150 (A, B, C) failed to reach the 5.0% threshold. Choice A is true but only addresses one city. Choice C focuses on ridership, which is not the primary emissions reduction hypothesis. Choice D is a simple ratio comparison."
  },

  // --- READING AND WRITING: Inferences (16-20) ---
  {
    id: 16,
    section: "rw",
    skill: "Inferences",
    passage: "Micro-organisms living near deep-sea hydrothermal vents face extreme environments characterized by complete darkness, crushing hydrostatic pressures, temperatures exceeding 300°C, and high concentrations of toxic heavy metals and hydrogen sulfide. Lacking access to sunlight, these communities cannot rely on photosynthesis for energy. Instead, primary production is driven by chemolithoautotrophic bacteria and archaea, which synthesize organic molecules by oxidizing inorganic compounds such as hydrogen sulfide, methane, or iron. A molecular biologist analyzing the metabolic pathways of a newly discovered hyperthermophilic archaeon near a mid-ocean ridge vent identified functional genes encoding for sulfur reduction, but found no genes associated with carbon fixation pathways. This metabolic signature indicates that this archaeon, while adapted to the chemical-rich vent environment, cannot synthesize its own organic carbon and must instead rely on organic carbon compounds produced by other vent organisms. Therefore, it can be inferred that this organism's ecological survival is strictly dependent on the primary production of other microbes, and that its metabolic profile prevents it from functioning as a primary producer in the vent ecosystem.",
    question: "Which choice most logically completes the text?",
    options: [
      "A) It is a primary producer that forms the absolute foundational trophic layer of the deep-sea hydrothermal vent food web, supporting larger multicellular organisms.",
      "B) It is a heterotrophic consumer that depends on the chemolithoautotrophic activity of neighboring vent microbes for survival and organic carbon acquisition.",
      "C) It is capable of switching to photosynthetic energy production if it drifts to shallower, sunlit zones of the ocean, displaying high metabolic plasticity.",
      "D) It is uniquely able to survive in environments completely devoid of any other living microbial organisms because it reduces sulfur directly."
    ],
    correctAnswer: 1, // B
    explanation: "Choice B is correct because the passage establishes that the archaeon lacks carbon fixation genes and must rely on organic carbon produced by other organisms, meaning it is heterotrophic and relies on chemolithoautotrophic primary producers. Choice A is incorrect because it cannot fix carbon, so it is not a primary producer. Choice C is incorrect because hydrothermal vent organisms are highly adapted to deep-sea conditions and there is no evidence it can perform photosynthesis. Choice D is incorrect because it is dependent on organic carbon from other organisms, so it cannot survive in isolation."
  },
  {
    id: 17,
    section: "rw",
    skill: "Inferences",
    passage: "The Hanseatic League, a commercial and defensive confederation of merchant guilds and market towns in northwestern and central Europe, dominated Baltic maritime trade from the thirteenth to the seventeenth century. The League's monopoly was maintained not through centralized military force, but by enforcing strict trade privileges, mutual defense pacts, and the threat of economic embargoes against non-member towns. By controlling the primary distribution networks for essential northern commodities like timber, wax, amber, and grain, the League forced foreign merchants to trade exclusively on its terms. However, by the late sixteenth century, the rise of powerful, centralized nation-states in England, France, and Sweden led to the establishment of rival domestic merchant companies. These national enterprises bypassed Hanseatic ports, trading directly with Baltic suppliers and offering cheaper shipping rates. This structural shift in European commerce suggests that the long-term survival of the Hanseatic League's trade monopoly depended on the continued fragmentation of surrounding European political powers and their lack of competing merchant infrastructure.",
    question: "Which choice most logically completes the text?",
    options: [
      "A) The League's long-term survival depended on the continued fragmentation of surrounding European political powers and their lack of competing merchant infrastructure.",
      "B) The League's monopoly would have succeeded if it had deployed large, centralized naval fleets to actively patrol Baltic shipping lanes and destroy rival vessels.",
      "C) The League was forced to shift from trading primary commodities, like grain and timber, to high-value manufactured luxury goods to maintain its economic relevance.",
      "D) The League successfully excluded all English and French merchants from trading within any port located in central Europe, extending its dominance."
    ],
    correctAnswer: 0, // A
    explanation: "Choice A is correct because the League's monopoly collapsed when centralized nation-states (England, France, Sweden) emerged and established rival companies that bypassed the League. This implies the League's dominance was predicated on the fragmentation of surrounding states. Choice B is incorrect because the passage notes the League did *not* maintain its monopoly through centralized military force. Choice C and D are unsupported by the historical facts presented."
  },
  {
    id: 18,
    section: "rw",
    skill: "Inferences",
    passage: "In avian biology, the neurophysiology of sleep remains an active area of investigation, particularly regarding how migratory birds manage cognitive demands during long-distance flights. Research indicates that during migration, some species can engage in unihemispheric slow-wave sleep (USWS), a state in which one cerebral hemisphere enters slow-wave sleep while the other remains active. This allows the bird to maintain visual monitoring of its environment and control flight dynamics. In a laboratory study of white-crowned sparrows (*Zonotrichia leucophrys*), researchers observed that during the migratory season, the sparrows experienced a 60% reduction in sleep duration yet showed no impairment in cognitive performance on working memory tasks. In contrast, during the non-migratory season, equivalent sleep deprivation resulted in severe cognitive deficits. This difference suggests that white-crowned sparrows possess a seasonal physiological adaptation that protects their cognitive functioning from the detrimental effects of sleep loss specifically during the migration period.",
    question: "Which choice most logically completes the text?",
    options: [
      "A) The adaptation completely eliminates their biological requirement for slow-wave sleep during the non-migratory winter months, allowing them to remain active.",
      "B) The adaptation protects their cognitive functioning from the detrimental effects of sleep loss specifically during the migration period, maintaining performance.",
      "C) The adaptation enables them to fly continuously for several years without ever needing to land or enter any form of sleep, maximizing transit.",
      "D) The adaptation increases their visual acuity in the hemisphere corresponding to the sleeping portion of the brain, improving navigation."
    ],
    correctAnswer: 1, // B
    explanation: "Choice B is correct because the study showed sparrows suffered no cognitive deficits from sleep loss *only during the migratory season*, pointing to a seasonal adaptation that shields them from the effects of sleep deprivation during migration. Choice A is incorrect because the adaptation is active during migration, not winter, and does not eliminate the need for sleep entirely. Choice C is an extreme and biologically unrealistic extrapolation. Choice D is incorrect because USWS keeps the *awake* hemisphere active, not the sleeping one, and doesn't increase visual acuity."
  },
  {
    id: 19,
    section: "rw",
    skill: "Inferences",
    passage: "To protect marine ecosystems, governments designate Marine Protected Areas (MPAs) where commercial fishing is restricted or banned. Proponents of MPAs point to the 'spillover effect,' where populations of commercially valuable fish species rebuild inside the reserve and eventually migrate across the boundaries, boosting catches in adjacent, non-protected fishing grounds. Critics, however, argue that MPAs merely concentrate fishing effort into the remaining open areas, increasing the rate of depletion there. A recent study tracked the movements of tagged tuna around a large Pacific MPA. The researchers found that while tuna density inside the MPA rose by 40%, the fishing vessels in the surrounding waters experienced no increase in catch rates, and the density of tuna in the open areas remained static or declined. This finding suggests that for highly migratory species like tuna, the spillover effect may be insufficient to offset the intense fishing pressure concentrated immediately outside the reserve boundaries.",
    question: "Which choice most logically completes the text?",
    options: [
      "A) The study suggests that MPAs are completely ineffective at increasing highly migratory fish populations, even within the boundaries of the protected reserve.",
      "B) The study suggests that the spillover effect may be insufficient to offset the intense fishing pressure concentrated immediately outside the reserve boundaries.",
      "C) The study suggests that commercial fishing vessels are unable to locate migratory fish unless they are permitted to enter the MPA itself.",
      "D) The study suggests that the establishment of MPAs causes migratory fish to permanently lose their natural instincts to migrate across the ocean."
    ],
    correctAnswer: 1, // B
    explanation: "Choice B is correct because the study showed that while tuna populations grew inside the MPA, surrounding areas saw static/declining tuna density and no increase in catch rates. This indicates that spillover is not helping surrounding waters, likely because intense fishing pressure concentrated outside the MPA depletes the migrating fish immediately. Choice A is incorrect because the MPA did increase populations inside by 40%. Choice C is unsupported. Choice D is highly speculative and unsupported by the biological facts in the passage."
  },
  {
    id: 20,
    section: "rw",
    skill: "Inferences",
    passage: "In psychology, the 'affective forecasting' bias refers to the tendency of individuals to overestimate the duration and intensity of their future emotional reactions to major life events, such as winning the lottery or losing a job. Researchers suggest this bias occurs because of 'focalism,' where people focus too heavily on the target event itself while ignoring the buffering influence of other, day-to-day occurrences that will occupy their attention. It follows that if people are explicitly prompted to think about the routine activities they will perform after a major event (such as cooking dinner, commuting to work, or talking to friends), they should make more realistic predictions about their future emotional states, showing a reduction in their affective forecasting bias.",
    question: "Which choice most logically completes the text?",
    options: [
      "A) The prompting causes individuals to exhibit an even stronger affective forecasting bias, predicting that their emotional state will remain permanently altered.",
      "B) The prompting causes individuals to become highly pessimistic and report lower levels of current life satisfaction regardless of their future prospects.",
      "C) The prompting causes individuals to make more realistic predictions about their future emotional states, showing a reduction in their affective forecasting bias.",
      "D) The prompting causes individuals to completely lose the ability to feel happiness or sadness in response to positive or negative life changes."
    ],
    correctAnswer: 2, // C
    explanation: "Choice C is correct because the bias is caused by 'focalism'—ignoring day-to-day buffer events. If people are explicitly prompted to consider these routine, day-to-day activities, the cause of the bias is mitigated, leading them to make more realistic predictions (reducing the bias). Choice A is incorrect because it predicts the opposite effect. Choice B is incorrect because it assumes a shift to general pessimism. Choice D is an extreme, unrealistic outcome."
  },

  // --- MATH: PEMDAS (21-22) ---
  {
    id: 21,
    section: "math",
    skill: "PEMDAS",
    passage: "Evaluate the mathematical expression under the given conditions.",
    graph: "",
    question: "If $x = -3$, $y = 4$, and $z = -2$, what is the value of the following expression?\n\n$$\\frac{-x^2 - 2|y - 2z| + (2y + z)^2}{2(y + z)^2 - 5(x - z)}$$",
    options: [
      "A) $-\\frac{11}{13}$",
      "B) $\\frac{5}{13}$",
      "C) $\\frac{8}{13}$",
      "D) $\\frac{11}{13}$"
    ],
    correctAnswer: 3, // D
    explanation: "First, substitute the values of $x = -3$, $y = 4$, and $z = -2$ into the expression:\n\n$$\\text{Numerator} = -x^2 - 2|y - 2z| + (2y + z)^2$$\n$$-(-3)^2 - 2|4 - 2(-2)| + (2(4) + (-2))^2$$\n$$-9 - 2|4 + 4| + (8 - 2)^2$$\n$$-9 - 2|8| + (6)^2$$\n$$-9 - 16 + 36 = 11$$\n\n$$\\text{Denominator} = 2(y + z)^2 - 5(x - z)$$\n$$2(4 + (-2))^2 - 5(-3 - (-2))$$\n$$2(2)^2 - 5(-3 + 2)$$\n$$2(4) - 5(-1)$$\n$$8 + 5 = 13$$\n\nThus, the value of the fraction is $\\frac{11}{13}$."
  },
  {
    id: 22,
    section: "math",
    skill: "PEMDAS",
    passage: "Evaluate the given algebraic expression.",
    graph: "",
    question: "For non-zero variables $a$ and $b$, let the operation $\\otimes$ be defined as $a \\otimes b = \\frac{a^2 - 2ab + b^2}{(a-b)^{-1}}$. What is the value of the expression $(3 \\otimes 5) \\otimes (-2)$?",
    options: [
      "A) $-216$",
      "B) $-64$",
      "C) $64$",
      "D) $216$"
    ],
    correctAnswer: 0, // A
    explanation: "First, simplify the operator definition:\n$$a \\otimes b = \\frac{a^2 - 2ab + b^2}{(a - b)^{-1}} = \\frac{(a - b)^2}{\\frac{1}{a - b}} = (a - b)^2 \\cdot (a - b) = (a - b)^3$$\n\nNow, evaluate the inner expression, $3 \\otimes 5$:\n$$3 \\otimes 5 = (3 - 5)^3 = (-2)^3 = -8$$\n\nNow, substitute this result back into the outer expression:\n$$-8 \\otimes (-2) = (-8 - (-2))^3 = (-8 + 2)^3 = (-6)^3 = -216$$"
  },

  // --- MATH: Solving Fractions (23-24) ---
  {
    id: 23,
    section: "math",
    skill: "Solving Fractions",
    passage: "Solve the equation involving rational expressions.",
    graph: "",
    question: "Solve the following equation for $x$:\n\n$$\\frac{x}{x - 2} + \\frac{2}{x + 3} = \\frac{10}{x^2 + x - 6}$$",
    options: [
      "A) $x = 2$ only",
      "B) $x = -7$ and $x = 2$",
      "C) $x = -7$ only",
      "D) There are no real solutions for $x$."
    ],
    correctAnswer: 2, // C
    explanation: "First, factor the denominator on the right: $x^2 + x - 6 = (x - 2)(x + 3)$.\nMultiply the entire equation by the lowest common denominator $(x - 2)(x + 3)$, noting that $x \\neq 2$ and $x \\neq -3$ (since these values would cause division by zero):\n$$x(x + 3) + 2(x - 2) = 10$$\n$$x^2 + 3x + 2x - 4 = 10$$\n$$x^2 + 5x - 14 = 0$$\nFactor the quadratic equation:\n$$(x + 7)(x - 2) = 0$$\nThis yields potential solutions $x = -7$ or $x = 2$.\nHowever, we must check for extraneous solutions. If $x = 2$, the denominators $(x-2)$ and $(x^2+x-6)$ become $0$, which is undefined. Therefore, $x = 2$ is extraneous. The only valid solution is $x = -7$."
  },
  {
    id: 24,
    section: "math",
    skill: "Solving Fractions",
    passage: "Solve the algebraic equation for $x$.",
    graph: "",
    question: "If $x > 0$ and $\\frac{1}{\\frac{1}{x+2} + \\frac{1}{x-2}} = \\frac{5}{6}$, what is the value of $x$?",
    options: [
      "A) $2$",
      "B) $3$",
      "C) $4$",
      "D) $6$"
    ],
    correctAnswer: 1, // B
    explanation: "Simplify the complex fraction on the left side first:\n$$\\frac{1}{x+2} + \\frac{1}{x-2} = \\frac{(x - 2) + (x + 2)}{(x + 2)(x - 2)} = \\frac{2x}{x^2 - 4}$$\nTaking the reciprocal of this expression gives:\n$$\\frac{x^2 - 4}{2x}$$\nSet this equal to the right side of the equation:\n$$\\frac{x^2 - 4}{2x} = \\frac{5}{6}$$\nCross-multiply to solve for $x$:\n$$6(x^2 - 4) = 5(2x)$$\n$$6x^2 - 24 = 10x$$\n$$6x^2 - 10x - 24 = 0$$\nDivide by 2:\n$$3x^2 - 5x - 12 = 0$$\nFactor the quadratic:\n$$(3x + 4)(x - 3) = 0$$\nThis gives $x = -4/3$ or $x = 3$. Since the problem states $x > 0$, we choose $x = 3$."
  },

  // --- MATH: Solving equations (25-26) ---
  {
    id: 25,
    section: "math",
    skill: "Solving equations",
    passage: "Consider the system of linear equations with variable parameters.",
    graph: "",
    question: "In the system of equations below, $k$ is a constant. For what value of $k$ does the system have infinitely many solutions?\n\n$$\\begin{aligned} 4x - 6y &= 15 \\\\ kx - 9y &= 22.5 \\end{aligned}$$",
    options: [
      "A) $k = 6$",
      "B) $k = -6$",
      "C) $k = 9$",
      "D) $k = 13.5$"
    ],
    correctAnswer: 0, // A
    explanation: "For a system of two linear equations to have infinitely many solutions, the equations must represent the same line. This means their coefficients must be proportional:\n$$\\frac{k}{4} = \\frac{-9}{-6} = \\frac{22.5}{15}$$\nSimplify the middle ratio:\n$$\\frac{-9}{-6} = \\frac{3}{2} = 1.5$$\nVerify the constant ratio:\n$$\\frac{22.5}{15} = 1.5$$\nNow, solve for $k$:\n$$\\frac{k}{4} = 1.5 \\implies k = 4 \\times 1.5 = 6$$"
  },
  {
    id: 26,
    section: "math",
    skill: "Solving equations",
    passage: "Solve the radical equation for the unknown variable.",
    graph: "",
    question: "Find the sum of all real values of $x$ that satisfy the following radical equation:\n\n$$\\sqrt{2x + 7} - x = 2$$",
    options: [
      "A) $-3$",
      "B) $-2$",
      "C) $1$",
      "D) $2$"
    ],
    correctAnswer: 2, // C
    explanation: "Isolate the radical on one side of the equation:\n$$\\sqrt{2x + 7} = x + 2$$\nSquare both sides of the equation:\n$$2x + 7 = (x + 2)^2$$\n$$2x + 7 = x^2 + 4x + 4$$\nRearrange the terms into a quadratic form:\n$$x^2 + 2x - 3 = 0$$\nFactor the quadratic equation:\n$$(x + 3)(x - 1) = 0$$\nThis gives two potential solutions: $x = -3$ or $x = 1$.\nWe must verify these solutions in the original equation:\n1. For $x = -3$:\n$$\\sqrt{2(-3) + 7} - (-3) = \\sqrt{1} + 3 = 1 + 3 = 4 \\neq 2$$ (Extraneous)\n2. For $x = 1$:\n$$\\sqrt{2(1) + 7} - 1 = \\sqrt{9} - 1 = 3 - 1 = 2$$ (Valid)\nSince $x=1$ is the only valid solution, the sum of all valid solutions is 1."
  },

  // --- MATH: Pattern Recognition (27-28) ---
  {
    id: 27,
    section: "math",
    skill: "Pattern Recognition",
    passage: "The table represents a quadratic relation between $n$ and $f(n)$. Analyze the sequence and determine the pattern.",
    graph: `
      <table class="data-table">
        <caption>Table 6: Values of the sequence f(n)</caption>
        <thead>
          <tr>
            <th>n</th>
            <th>1</th>
            <th>2</th>
            <th>3</th>
            <th>4</th>
            <th>5</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>f(n)</th>
            <td>5</td>
            <td>14</td>
            <td>29</td>
            <td>50</td>
            <td>77</td>
          </tr>
        </tbody>
      </table>
    `,
    question: "Based on the pattern in Table 6, which quadratic function represents $f(n)$, and what is the value of $f(10)$?",
    options: [
      "A) $f(n) = 3n^2 + 2$; $f(10) = 302$",
      "B) $f(n) = 3n^2 + n + 1$; $f(10) = 311$",
      "C) $f(n) = 2n^2 + 5$; $f(10) = 205$",
      "D) $f(n) = 3n^2 - n + 3$; $f(10) = 293$"
    ],
    correctAnswer: 0, // A
    explanation: "Let the quadratic pattern be of the form $f(n) = an^2 + bn + c$.\nUsing the first three data points from Table 6:\n1) For $n = 1$: $a + b + c = 5$\n2) For $n = 2$: $4a + 2b + c = 14$\n3) For $n = 3$: $9a + 3b + c = 29$\n\nSubtract the first equation from the second:\n$$3a + b = 9 \\quad (\\text{Eq. 4})$$\nSubtract the second equation from the third:\n$$5a + b = 15 \\quad (\\text{Eq. 5})$$\n\nSubtract Equation 4 from Equation 5:\n$$2a = 6 \\implies a = 3$$\nSubstitute $a = 3$ back into Equation 4:\n$$3(3) + b = 9 \\implies 9 + b = 9 \\implies b = 0$$\nSubstitute $a = 3, b = 0$ back into Equation 1:\n$$3 + 0 + c = 5 \\implies c = 2$$\n\nThus, the quadratic function is $f(n) = 3n^2 + 2$.\nEvaluating for $f(10)$:\n$$f(10) = 3(10)^2 + 2 = 3(100) + 2 = 302$$"
  },
  {
    id: 28,
    section: "math",
    skill: "Pattern Recognition",
    passage: "A sequence of numbers starts with $T_1 = 3$. Each subsequent term is defined recursively by the formula $T_{k+1} = -2T_k + 4$ for all integers $k \\ge 1$.",
    graph: `
      <table class="data-table">
        <caption>Table 7: First Four Terms of Sequence T_k</caption>
        <thead>
          <tr>
            <th>k</th>
            <th>1</th>
            <th>2</th>
            <th>3</th>
            <th>4</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>T_k</th>
            <td>3</td>
            <td>-2</td>
            <td>8</td>
            <td>-12</td>
          </tr>
        </tbody>
      </table>
    `,
    question: "Analyze the sequence in Table 7. What is the value of the 7th term ($T_7$) in this sequence?",
    options: [
      "A) $-44$",
      "B) $52$",
      "C) $-92$",
      "D) $108$"
    ],
    correctAnswer: 3, // D
    explanation: "We are given the recursive formula $T_{k+1} = -2T_k + 4$ and the first few terms:\n- $T_1 = 3$\n- $T_2 = -2$\n- $T_3 = 8$\n- $T_4 = -12$\n\nWe continue calculating term-by-term:\n- $T_5 = -2(T_4) + 4 = -2(-12) + 4 = 24 + 4 = 28$\n- $T_6 = -2(T_5) + 4 = -2(28) + 4 = -56 + 4 = -52$\n- $T_7 = -2(T_6) + 4 = -2(-52) + 4 = 104 + 4 = 108$\n\nThus, the 7th term is 108."
  },

  // --- MATH: Inequalities (29-30) ---
  {
    id: 29,
    section: "math",
    skill: "Inequalities",
    passage: "The graph below represents a system of linear inequalities. Shaded regions are defined by standard inequality equations.",
    graph: `
      <div class="svg-container">
        <svg viewBox="-10 -10 220 220" class="graph-svg">
          <!-- Grid lines -->
          <line x1="0" y1="0" x2="200" y2="0" stroke="var(--grid-color)" stroke-width="1" />
          <line x1="0" y1="50" x2="200" y2="50" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="0" y1="100" x2="200" y2="100" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="0" y1="150" x2="200" y2="150" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="0" y1="200" x2="200" y2="200" stroke="var(--grid-color)" stroke-width="1" />
          
          <line x1="0" y1="0" x2="0" y2="200" stroke="var(--grid-color)" stroke-width="1" />
          <line x1="50" y1="0" x2="50" y2="200" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="100" y1="0" x2="100" y2="200" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="150" y1="0" x2="150" y2="200" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="200" y1="0" x2="200" y2="200" stroke="var(--grid-color)" stroke-width="1" />
          
          <!-- Axes -->
          <line x1="0" y1="100" x2="200" y2="100" stroke="var(--text-color)" stroke-width="2" />
          <line x1="100" y1="0" x2="100" y2="200" stroke="var(--text-color)" stroke-width="2" />
          
          <!-- Arrows -->
          <path d="M 200,100 L 195,97 L 195,103 Z" fill="var(--text-color)" />
          <path d="M 100,0 L 97,5 L 103,5 Z" fill="var(--text-color)" />
          
          <!-- Tick Labels -->
          <text x="190" y="115" font-size="10" fill="var(--text-color)">x</text>
          <text x="85" y="15" font-size="10" fill="var(--text-color)">y</text>
          <text x="150" y="115" font-size="8" fill="var(--text-color)">5</text>
          <text x="50" y="115" font-size="8" fill="var(--text-color)">-5</text>
          <text x="105" y="50" font-size="8" fill="var(--text-color)">5</text>
          <text x="105" y="150" font-size="8" fill="var(--text-color)">-5</text>
          
          <!-- Boundary Lines -->
          <line x1="70" y1="0" x2="150" y2="160" stroke="var(--danger-color)" stroke-width="2" />
          <line x1="20" y1="200" x2="200" y2="20" stroke="var(--graph-blue)" stroke-width="2" stroke-dasharray="4" />
          <polygon points="120,100 200,20 200,200 150,160" fill="var(--primary-accent)" fill-opacity="0.2" />
        </svg>
      </div>
    `,
    question: "A system of inequalities consists of:\n\n$$\\begin{aligned} y &\\ge -2x + 4 \\\\ y &< x - 2 \\end{aligned}$$\n\nWhich of the following points $(x, y)$ is a solution to the system?",
    options: [
      "A) $(1, -2)$",
      "B) $(3, -1)$",
      "C) $(2, -1)$",
      "D) $(4, 3)$"
    ],
    correctAnswer: 1, // B
    explanation: "To determine which point is a solution, we must test each coordinates in both inequalities:\n\nLet's test $(3, -1)$:\n1) Substitute in the first inequality $y \\ge -2x + 4$:\n$$-1 \\ge -2(3) + 4$$\n$$-1 \\ge -6 + 4$$\n$$-1 \\ge -2$$ (This statement is **True**)\n\n2) Substitute in the second inequality $y < x - 2$:\n$$-1 < 3 - 2$$\n$$-1 < 1$$ (This statement is **True**)\n\nSince both statements are true, the point $(3, -1)$ is a solution. Other options fail at least one of the inequalities."
  },
  {
    id: 30,
    section: "math",
    skill: "Inequalities",
    passage: "A company produces customized electronics. The costs and constraints are described below.",
    graph: "",
    question: "A manufacturer makes two types of devices: standard tablets ($x$) and premium laptops ($y$). Due to resource limits, they cannot produce more than 80 total devices per day. Additionally, the assembly time required for a tablet is 2 hours, and a laptop requires 5 hours; the total assembly time available is at most 300 hours per day. If they must produce at least 15 laptops daily, which system of inequalities represents this situation?",
    options: [
      "A) $x + y \\le 80$, $2x + 5y \\le 300$, $y \\ge 15$",
      "B) $x + y \\ge 80$, $2x + 5y \\ge 300$, $y \\ge 15$",
      "C) $x + y \\le 80$, $5x + 2y \\le 300$, $x \\ge 15$",
      "D) $x + y \\le 80$, $2x + 5y \\le 300$, $x \\ge 15$"
    ],
    correctAnswer: 0, // A
    explanation: "Let's translate each statement into an algebraic inequality:\n1) 'cannot produce more than 80 total devices per day' translates to: $x + y \\le 80$\n2) 'assembly time required for a tablet is 2 hours, and a laptop is 5 hours; total time is at most 300 hours' translates to: $2x + 5y \\le 300$\n3) 'must produce at least 15 laptops daily' ($y$ represents laptops) translates to: $y \\ge 15$\n\nThus, the correct system of inequalities is: $x + y \\le 80$, $2x + 5y \\le 300$, $y \\ge 15$."
  },

  // --- MATH: Absolute Value (31-32) ---
  {
    id: 31,
    section: "math",
    skill: "Absolute Value",
    passage: "Solve the absolute value equation for all possible real solutions.",
    graph: "",
    question: "What is the product of all real solutions to the equation $|x^2 - 7x + 6| = 6$?",
    options: [
      "A) $-72$",
      "B) $0$",
      "C) $42$",
      "D) $72$"
    ],
    correctAnswer: 1, // B
    explanation: "The absolute value equation $|x^2 - 7x + 6| = 6$ splits into two cases:\n\n**Case 1:**\n$$x^2 - 7x + 6 = 6$$\n$$x^2 - 7x = 0$$\n$$x(x - 7) = 0 \\implies x = 0 \\text{ or } x = 7$$\n\n**Case 2:**\n$$x^2 - 7x + 6 = -6$$\n$$x^2 - 7x + 12 = 0$$\nFactor the quadratic:\n$$(x - 3)(x - 4) = 0 \\implies x = 3 \\text{ or } x = 4$$\n\nSo, the set of all real solutions is $\\{0, 3, 4, 7\\}$.\nThe product of all these solutions is:\n$$0 \\times 3 \\times 4 \\times 7 = 0$$"
  },
  {
    id: 32,
    section: "math",
    skill: "Absolute Value",
    passage: "Solve the absolute value inequality and find the range of integer solutions.",
    graph: "",
    question: "How many integer values of $x$ satisfy the following absolute value inequality?\n\n$$\\left|\\frac{3 - 2x}{4}\\right| \\le 3$$",
    options: [
      "A) $11$",
      "B) $12$",
      "C) $13$",
      "D) $14$"
    ],
    correctAnswer: 1, // B
    explanation: "Multiply both sides of the inequality by 4:\n$$|3 - 2x| \\le 12$$\nThis absolute value inequality is equivalent to the compound inequality:\n$$-12 \\le 3 - 2x \\le 12$$\nSubtract 3 from all parts:\n$$-15 \\le -2x \\le 9$$\nDivide all parts by $-2$ and reverse the inequality signs:\n$$\\frac{-15}{-2} \\ge x \\ge \\frac{9}{-2}$$\n$$7.5 \\ge x \\ge -4.5$$\nOr written in ascending order:\n$$-4.5 \\le x \\le 7.5$$\n\nThe integer values of $x$ in this range are: $\\{-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7\\}$.\nCounting these values: $7 - (-4) + 1 = 12$ integers."
  },

  // --- MATH: Function Notation (33-34) ---
  {
    id: 33,
    section: "math",
    skill: "Function Notation",
    passage: "The functions $f(x)$ and $g(x)$ are defined for all real numbers. Analyze their composite forms.",
    graph: "",
    question: "If $f(x) = 3x^2 - 4x + 1$ and $g(x) = 2x - 3$, what is the value of $f(g(2)) - g(f(2))$?",
    options: [
      "A) $-12$",
      "B) $-7$",
      "C) $5$",
      "D) $12$"
    ],
    correctAnswer: 1, // B
    explanation: "Step 1: Find $g(2)$:\n$$g(x) = 2x - 3 \\implies g(2) = 2(2) - 3 = 4 - 3 = 1$$\n\nStep 2: Find $f(g(2)) = f(1)$:\n$$f(x) = 3x^2 - 4x + 1 \\implies f(1) = 3(1)^2 - 4(1) + 1 = 3 - 4 + 1 = 0$$\n\nStep 3: Find $f(2)$:\n$$f(2) = 3(2)^2 - 4(2) + 1 = 12 - 8 + 1 = 5$$\n\nStep 4: Find $g(f(2)) = g(5)$:\n$$g(5) = 2(5) - 3 = 10 - 3 = 7$$\n\nStep 5: Calculate the final difference:\n$$f(g(2)) - g(f(2)) = 0 - 7 = -7$$"
  },
  {
    id: 34,
    section: "math",
    skill: "Function Notation",
    passage: "The graph of $y = f(x)$ is shown below.",
    graph: `
      <div class="svg-container">
        <svg viewBox="-10 -10 220 220" class="graph-svg">
          <!-- Grid lines -->
          <line x1="0" y1="0" x2="200" y2="0" stroke="var(--grid-color)" stroke-width="1" />
          <line x1="0" y1="50" x2="200" y2="50" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="0" y1="100" x2="200" y2="100" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="0" y1="150" x2="200" y2="150" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="0" y1="200" x2="200" y2="200" stroke="var(--grid-color)" stroke-width="1" />
          
          <line x1="0" y1="0" x2="0" y2="200" stroke="var(--grid-color)" stroke-width="1" />
          <line x1="50" y1="0" x2="50" y2="200" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="100" y1="0" x2="100" y2="200" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="150" y1="0" x2="150" y2="200" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="200" y1="0" x2="200" y2="200" stroke="var(--grid-color)" stroke-width="1" />
          
          <!-- Axes -->
          <line x1="0" y1="100" x2="200" y2="100" stroke="var(--text-color)" stroke-width="2" />
          <line x1="100" y1="0" x2="100" y2="200" stroke="var(--text-color)" stroke-width="2" />
          
          <!-- V-shaped function f(x) = |x - 2| - 3 -->
          <polyline points="20,40 140,160 200,100" fill="none" stroke="var(--primary-accent)" stroke-width="3" />
          <circle cx="140" cy="160" r="4" fill="var(--danger-color)" />
          <circle cx="100" cy="120" r="4" fill="var(--danger-color)" />
          
          <!-- Labels -->
          <text x="145" y="170" font-size="8" fill="var(--text-color)">(2, -3)</text>
          <text x="105" y="125" font-size="8" fill="var(--text-color)">(0, -1)</text>
          <text x="190" y="115" font-size="10" fill="var(--text-color)">x</text>
          <text x="85" y="15" font-size="10" fill="var(--text-color)">y</text>
        </svg>
      </div>
    `,
    question: "The graph of $y = f(x)$ is shown above. If a new function $g(x)$ is defined as $g(x) = f(x + 3) - 2$, what is the value of $g(-1)$?",
    options: [
      "A) $-5$",
      "B) $-3$",
      "C) $-1$",
      "D) $1$"
    ],
    correctAnswer: 0, // A
    explanation: "To find the value of $g(-1)$, substitute $-1$ for $x$ in the definition of $g(x)$:\n$$g(-1) = f(-1 + 3) - 2 = f(2) - 2$$\n\nNow, look at the graph of $y = f(x)$ to determine the value of $f(2)$. The graph has a vertex at the point $(2, -3)$, which means:\n$$f(2) = -3$$\n\nSubstitute this value back into the equation:\n$$g(-1) = -3 - 2 = -5$$"
  },

  // --- MATH: Word Problems (35-37) ---
  {
    id: 35,
    section: "math",
    skill: "SWord PRoblems",
    passage: "A finance problem regarding compound interest modeling and projections.",
    graph: "",
    question: "An investor allocates \\$15,000 to an account that earns an annual nominal interest rate of 6%, compounded monthly. If no additional deposits or withdrawals are made, which of the following functions models the value, $V(t)$, in dollars, of the investment after $t$ years?",
    options: [
      "A) $V(t) = 15000(1.06)^t$",
      "B) $V(t) = 15000(1.005)^t$",
      "C) $V(t) = 15000(1.005)^{12t}$",
      "D) $V(t) = 15000(1.06)^{12t}$"
    ],
    correctAnswer: 2, // C
    explanation: "The formula for compound interest is $A = P(1 + \\frac{r}{n})^{nt}$, where:\n- $P = 15,000$ (principal amount)\n- $r = 0.06$ (annual interest rate)\n- $n = 12$ (compounded monthly, 12 times a year)\n- $t$ is the time in years.\n\nSubstitute these values into the formula:\n$$V(t) = 15000\\left(1 + \\frac{0.06}{12}\\right)^{12t}$$\n$$V(t) = 15000(1 + 0.005)^{12t}$$\n$$V(t) = 15000(1.005)^{12t}$$"
  },
  {
    id: 36,
    section: "math",
    skill: "SWord PRoblems",
    passage: "A mixture concentration chemistry word problem.",
    graph: "",
    question: "A chemist has 4 liters of a 25% acid solution. How many liters of a 60% acid solution must she add to create a mixture that is exactly 40% acid?",
    options: [
      "A) $2.0\\text{ liters}$",
      "B) $3.0\\text{ liters}$",
      "C) $4.0\\text{ liters}$",
      "D) $4.5\\text{ liters}$"
    ],
    correctAnswer: 1, // B
    explanation: "Let $x$ be the number of liters of the 60% acid solution that needs to be added.\n1) The amount of pure acid in the initial 4 liters of 25% solution is:\n$$4 \\times 0.25 = 1 \\text{ liter}$$\n2) The amount of pure acid in the added $x$ liters of 60% solution is:\n$$x \\times 0.60 = 0.6x \\text{ liters}$$\n3) The total volume of the final mixture is $4 + x$, and the amount of acid in it must be 40% of this total volume:\n$$0.40(4 + x)$$\n\nSet up the equation representing the conservation of acid:\n$$1 + 0.6x = 0.40(4 + x)$$\n$$1 + 0.6x = 1.6 + 0.4x$$\nSubtract $0.4x$ from both sides:\n$$1 + 0.2x = 1.6$$\nSubtract 1 from both sides:\n$$0.2x = 0.6$$\n$$x = \\frac{0.6}{0.2} = 3 \\text{ liters}$$"
  },
  {
    id: 37,
    section: "math",
    skill: "SWord PRoblems",
    passage: "A motion problem comparing two different travel speeds and starting times.",
    graph: "",
    question: "Train A leaves a station at 8:00 AM traveling north at a constant speed of 50 miles per hour. Train B leaves the same station at 9:00 AM traveling north along a parallel track at a constant speed of 70 miles per hour. At what time will Train B catch up to Train A?",
    options: [
      "A) 11:00 AM",
      "B) 11:30 AM",
      "C) 12:00 PM",
      "D) 12:30 PM"
    ],
    correctAnswer: 1, // B
    explanation: "Let $t$ be the number of hours Train B has traveled since 9:00 AM.\n- Train A starts 1 hour earlier, so at time $t$ it has traveled for $t + 1$ hours.\n- The distance traveled by Train A is: $D_A = 50(t + 1)$\n- The distance traveled by Train B is: $D_B = 70(t)$\n\nTrain B catches up to Train A when their distances are equal:\n$$70t = 50(t + 1)$$\n$$70t = 50t + 50$$\n$$20t = 50 \\implies t = 2.5 \\text{ hours}$$\n\nTrain B catches up 2.5 hours after its departure at 9:00 AM, which is 11:30 AM."
  },

  // --- MATH: finding the slope using two points (38-40) ---
  {
    id: 38,
    section: "math",
    skill: "finding the slope using two points",
    passage: "Find the slope of a line passing through coordinate points with variables.",
    graph: "",
    question: "Line $L$ passes through the points $(k, 2k + 3)$ and $(k + 4, 4k - 1)$ on the Cartesian coordinate plane. If the slope of line $L$ is exactly $3$, what is the value of the constant parameter $k$?",
    options: [
      "A) $5$",
      "B) $8$",
      "C) $10$",
      "D) $12$"
    ],
    correctAnswer: 1, // B
    explanation: "The slope $m$ of a line passing through $(x_1, y_1)$ and $(x_2, y_2)$ is given by the formula:\n$$m = \\frac{y_2 - y_1}{x_2 - x_1}$$\n\nSubstitute the given points $(k, 2k + 3)$ and $(k + 4, 4k - 1)$ into the formula:\n$$m = \\frac{(4k - 1) - (2k + 3)}{(k + 4) - k}$$\n$$m = \\frac{4k - 1 - 2k - 3}{4}$$\n$$m = \\frac{2k - 4}{4} = \\frac{k - 2}{2}$$\n\nWe are given that the slope of the line is 3. Set the expression equal to 3:\n$$\\frac{k - 2}{2} = 3$$\n$$k - 2 = 6 \\implies k = 8$$"
  },
  {
    id: 39,
    section: "math",
    skill: "finding the slope using two points",
    passage: "Find the slope of a line perpendicular to a given line from graphical points.",
    graph: `
      <div class="svg-container">
        <svg viewBox="-10 -10 220 220" class="graph-svg">
          <!-- Grid lines -->
          <line x1="0" y1="0" x2="200" y2="0" stroke="var(--grid-color)" stroke-width="1" />
          <line x1="0" y1="50" x2="200" y2="50" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="0" y1="100" x2="200" y2="100" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="0" y1="150" x2="200" y2="150" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="0" y1="200" x2="200" y2="200" stroke="var(--grid-color)" stroke-width="1" />
          
          <line x1="0" y1="0" x2="0" y2="200" stroke="var(--grid-color)" stroke-width="1" />
          <line x1="50" y1="0" x2="50" y2="200" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="100" y1="0" x2="100" y2="200" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="150" y1="0" x2="150" y2="200" stroke="var(--grid-color)" stroke-dasharray="2" />
          <line x1="200" y1="0" x2="200" y2="200" stroke="var(--grid-color)" stroke-width="1" />
          
          <!-- Axes -->
          <line x1="0" y1="100" x2="200" y2="100" stroke="var(--text-color)" stroke-width="2" />
          <line x1="100" y1="0" x2="100" y2="200" stroke="var(--text-color)" stroke-width="2" />
          
          <!-- Line passing through (-3, -1) and (2, 2) -->
          <line x1="0" y1="144" x2="200" y2="24" stroke="var(--danger-color)" stroke-width="3" />
          <circle cx="40" cy="120" r="4" fill="var(--primary-accent)" />
          <circle cx="140" cy="60" r="4" fill="var(--primary-accent)" />
          
          <!-- Labels -->
          <text x="25" y="135" font-size="8" fill="var(--text-color)">(-3, -1)</text>
          <text x="145" y="55" font-size="8" fill="var(--text-color)">(2, 2)</text>
          <text x="190" y="115" font-size="10" fill="var(--text-color)">x</text>
          <text x="85" y="15" font-size="10" fill="var(--text-color)">y</text>
        </svg>
      </div>
    `,
    question: "Line $k$ is graphed on the coordinate plane above and passes through the points $(-3, -1)$ and $(2, 2)$. If Line $p$ is perpendicular to Line $k$, what is the slope of Line $p$?",
    options: [
      "A) $\\frac{3}{5}$",
      "B) $-\\frac{3}{5}$",
      "C) $\\frac{5}{3}$",
      "D) $-\\frac{5}{3}$"
    ],
    correctAnswer: 3, // D
    explanation: "Step 1: Find the slope of Line $k$ using the two points $(-3, -1)$ and $(2, 2)$:\n$$m_k = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{2 - (-1)}{2 - (-3)} = \\frac{3}{5}$$\n\nStep 2: Find the slope of Line $p$, which is perpendicular to Line $k$. The slopes of perpendicular lines are negative reciprocals of each other ($m_p = -\\frac{1}{m_k}$):\n$$m_p = -\\frac{1}{3/5} = -\\frac{5}{3}$$"
  },
  {
    id: 40,
    section: "math",
    skill: "finding the slope using two points",
    passage: "Find the slope from coordinates in a linear word problem.",
    graph: "",
    question: "The temperature of a gas in an experiment increases linearly. At $4$ minutes after the start of the experiment, the temperature of the gas is $18^\\circ\\text{C}$. At $12$ minutes, the temperature of the gas is $34^\\circ\\text{C}$. What is the rate of change of the temperature of the gas, in degrees Celsius per minute?",
    options: [
      "A) $1.5$",
      "B) $2.0$",
      "C) $2.5$",
      "D) $4.0$"
    ],
    correctAnswer: 1, // B
    explanation: "The relationship between time and temperature is linear. We can represent the data as two points $(t, T)$, where $t$ is the time in minutes and $T$ is the temperature in °C:\n- Point 1: $(4, 18)$\n- Point 2: $(12, 34)$\n\nThe rate of change of temperature is the slope of the line passing through these two points:\n$$\\text{Rate of Change} = \\frac{T_2 - T_1}{t_2 - t_1} = \\frac{34 - 18}{12 - 4} = \\frac{16}{8} = 2.0 \\text{ °C per minute}$$"
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = satQuestions;
}
