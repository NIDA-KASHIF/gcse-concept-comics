/* Syllabus map: Pearson Edexcel GCSE (9–1).
   Each lesson is [id, title, emoji]. A lesson appears as "Coming soon" until
   a subject file adds it with addLesson(). */
var SUBJECTS = [
{
  id:'biology', name:'Biology', code:'1BI0', icon:'🧬', c:'#06b37f', t:'#e3fbf3',
  papers:['Paper 1: Topics 1–5','Paper 2: Topics 1, 6–9','Foundation & Higher tiers'],
  topics:[
    {n:1, title:'Key concepts in biology', lessons:[
      ['bio-cells','Cells: eukaryotic and prokaryotic','🔬'],['bio-microscopes','Microscopes and magnification','🔭'],
      ['bio-enzymes','Enzymes','🔑'],['bio-transport','Diffusion, osmosis and active transport','🚪']]},
    {n:2, title:'Cells and control', lessons:[
      ['bio-mitosis','Mitosis and the cell cycle','➗'],['bio-stemcells','Growth, differentiation and stem cells','🌱'],
      ['bio-nervous','The nervous system','⚡'],['bio-brain-eye','The brain and the eye','👁️']]},
    {n:3, title:'Genetics', lessons:[
      ['bio-meiosis','Reproduction and meiosis','🧫'],['bio-dna','DNA and protein synthesis','🧬'],
      ['bio-inheritance','Inheritance and genetic diagrams','👪'],['bio-variation','Variation and mutation','🎲']]},
    {n:4, title:'Natural selection and genetic modification', lessons:[
      ['bio-evolution','Evolution by natural selection','🦒'],['bio-human-evolution','Evidence for human evolution','🦴'],
      ['bio-classification','Classification','🗂️'],['bio-gm','Selective breeding and genetic engineering','🌽']]},
    {n:5, title:'Health, disease and the development of medicines', lessons:[
      ['bio-health','Health and non-communicable disease','❤️'],['bio-pathogens','Pathogens and communicable disease','🦠'],
      ['bio-immune','The immune system and vaccination','🛡️'],['bio-medicines','Antibiotics and new medicines','💊']]},
    {n:6, title:'Plant structures and their functions', lessons:[
      ['bio-photosynthesis','Photosynthesis: food from light','🌿'],['bio-plant-transport','Transport in plants','💧'],
      ['bio-plant-hormones','Plant hormones','🌻']]},
    {n:7, title:'Animal coordination, control and homeostasis', lessons:[
      ['bio-hormones','Hormones and the endocrine system','🧪'],['bio-glucose','Blood glucose and diabetes','🍬'],
      ['bio-menstrual','The menstrual cycle and contraception','📅'],['bio-homeostasis','Thermoregulation, osmoregulation and the kidneys','🌡️']]},
    {n:8, title:'Exchange and transport in animals', lessons:[
      ['bio-lungs','Gas exchange and the lungs','🫁'],['bio-heart','The heart and blood vessels','🫀'],
      ['bio-blood','Blood','🩸'],['bio-respiration','Aerobic and anaerobic respiration','🏃']]},
    {n:9, title:'Ecosystems and material cycles', lessons:[
      ['bio-ecosystems','Ecosystems and interdependence','🐺'],['bio-biodiversity','Biodiversity and human impact','🌍'],
      ['bio-cycles','The carbon, water and nitrogen cycles','♻️'],['bio-food-security','Food security','🌾']]}
  ]
},
{
  id:'chemistry', name:'Chemistry', code:'1CH0', icon:'⚗️', c:'#e8590c', t:'#fff0e6',
  papers:['Paper 1: Topics 1–5','Paper 2: Topics 1, 6–9','Foundation & Higher tiers'],
  topics:[
    {n:1, title:'Key concepts in chemistry', lessons:[
      ['chem-atoms','Atomic structure','⚛️'],['chem-isotopes','Isotopes and relative atomic mass','⚖️'],
      ['chem-periodic','The periodic table','🧮'],['chem-ionic','Ionic bonding','🧲'],
      ['chem-covalent','Covalent and metallic bonding','🔗'],['chem-equations','Formulae and equations','✍️'],
      ['chem-moles','Moles and calculations','🧪']]},
    {n:2, title:'States of matter and mixtures', lessons:[
      ['chem-states','States of matter','🧊'],['chem-separation','Separating mixtures','🫗'],
      ['chem-chromatography','Chromatography and pure water','🎨']]},
    {n:3, title:'Chemical changes', lessons:[
      ['chem-acids','Acids, alkalis and pH','🍋'],['chem-salts','Neutralisation and making salts','🧂'],
      ['chem-electrolysis','Electrolysis','🔋']]},
    {n:4, title:'Extracting metals and equilibria', lessons:[
      ['chem-reactivity','The reactivity series','🔥'],['chem-extraction','Extracting metals','⛏️'],
      ['chem-lca','Recycling and life-cycle assessment','♻️'],['chem-equilibrium','Reversible reactions and equilibrium','⇄']]},
    {n:5, title:'Separate chemistry 1', lessons:[
      ['chem-transition','Transition metals, alloys and corrosion','🔩'],['chem-quantitative','Yield, atom economy and titration','📐'],
      ['chem-haber','Dynamic equilibria and the Haber process','🏭'],['chem-cells','Chemical cells and fuel cells','🔋']]},
    {n:6, title:'Groups in the periodic table', lessons:[
      ['chem-group1','Group 1: the alkali metals','💥'],['chem-group7','Group 7: the halogens','🟢'],
      ['chem-group0','Group 0: the noble gases','🎈']]},
    {n:7, title:'Rates of reaction and energy changes', lessons:[
      ['chem-rates','Rates of reaction','⏱️'],['chem-catalysts','Catalysts','🏃'],
      ['chem-energy','Exothermic and endothermic reactions','🌡️']]},
    {n:8, title:'Fuels and Earth science', lessons:[
      ['chem-crude','Crude oil and fractional distillation','🛢️'],['chem-combustion','Combustion and pollutants','🚗'],
      ['chem-atmosphere','The atmosphere and climate change','🌎']]},
    {n:9, title:'Separate chemistry 2', lessons:[
      ['chem-ion-tests','Tests for ions','🧫'],['chem-hydrocarbons','Alkanes and alkenes','⛽'],
      ['chem-alcohols','Alcohols and carboxylic acids','🍶'],['chem-polymers','Polymers','🧵'],
      ['chem-nano','Materials and nanoparticles','🔬']]}
  ]
},
{
  id:'physics', name:'Physics', code:'1PH0', icon:'🧲', c:'#7048e8', t:'#f0ebff',
  papers:['Paper 1: Topics 1–7','Paper 2: Topics 1, 8–15','Foundation & Higher tiers'],
  topics:[
    {n:1, title:'Key concepts of physics', lessons:[['phy-units','SI units, prefixes and standard form','📏']]},
    {n:2, title:'Motion and forces', lessons:[
      ['phy-speed','Speed, velocity and acceleration','🏎️'],['phy-graphs','Distance–time and velocity–time graphs','📈'],
      ['phy-newton','Newton’s laws of motion','🍎'],['phy-momentum','Momentum','🎱'],['phy-stopping','Stopping distances','🛑']]},
    {n:3, title:'Conservation of energy', lessons:[
      ['phy-energy','Energy stores and transfers','🔋'],['phy-efficiency','Efficiency','📉'],['phy-resources','Energy resources','☀️']]},
    {n:4, title:'Waves', lessons:[['phy-waves','Wave properties','🌊'],['phy-sound','Sound and ultrasound','🔊']]},
    {n:5, title:'Light and the electromagnetic spectrum', lessons:[
      ['phy-light','Reflection, refraction and lenses','🔍'],['phy-em','The electromagnetic spectrum','🌈']]},
    {n:6, title:'Radioactivity', lessons:[
      ['phy-atom','The atom and isotopes','⚛️'],['phy-decay','Radioactive decay and radiation','☢️'],
      ['phy-halflife','Half-life','⏳'],['phy-fission','Fission and fusion','💥']]},
    {n:7, title:'Astronomy', lessons:[
      ['phy-orbits','The Solar System and orbits','🪐'],['phy-stars','The life cycle of stars','⭐'],['phy-bigbang','The Big Bang and red-shift','🌌']]},
    {n:8, title:'Energy: forces doing work', lessons:[['phy-work','Work done and power','🏋️']]},
    {n:9, title:'Forces and their effects', lessons:[['phy-vectors','Vectors and resultant forces','➡️'],['phy-moments','Moments, levers and gears','⚙️']]},
    {n:10, title:'Electricity and circuits', lessons:[
      ['phy-circuits','Current and potential difference','💡'],['phy-resistance','Resistance and I–V graphs','〰️'],
      ['phy-series','Series and parallel circuits','🔀'],['phy-mains','Power and mains electricity','🔌']]},
    {n:11, title:'Static electricity', lessons:[['phy-static','Static electricity and electric fields','🎈']]},
    {n:12, title:'Magnetism and the motor effect', lessons:[['phy-magnets','Magnets and magnetic fields','🧲'],['phy-motor','The motor effect','🌀']]},
    {n:13, title:'Electromagnetic induction', lessons:[['phy-induction','Generators and transformers','⚡']]},
    {n:14, title:'Particle model', lessons:[
      ['phy-density','Density','🧱'],['phy-heat','Specific heat capacity and latent heat','♨️'],['phy-gas','Gas pressure and temperature','🎈']]},
    {n:15, title:'Forces and matter', lessons:[['phy-springs','Elasticity and springs','➰'],['phy-pressure','Pressure in fluids','🌊']]}
  ]
},
{
  id:'cs', name:'Computer Science', code:'1CP2', icon:'💻', c:'#3a86ff', t:'#eaf2ff',
  papers:['Paper 1: Topics 1–5 (written)','Paper 2: Topic 6 (on-screen Python)'],
  topics:[
    {n:1, title:'Computational thinking', lessons:[
      ['cs-decomp','Decomposition and abstraction','🧩'],['cs-algorithms','Algorithms: flowcharts and pseudocode','🗺️'],
      ['cs-search','Linear search and binary search','🔎'],['cs-sort','Bubble sort and merge sort','📊'],
      ['cs-logic','Logic: AND, OR, NOT and truth tables','🔌']]},
    {n:2, title:'Data', lessons:[
      ['cs-binary','Binary and denary','🔢'],['cs-binadd','Binary addition and overflow','➕'],
      ['cs-twos','Negative numbers: two’s complement','➖'],['cs-shifts','Binary shifts','↔️'],
      ['cs-hex','Hexadecimal','🔠'],['cs-chars','Characters and ASCII','🔤'],
      ['cs-images','Images: pixels and colour depth','🖼️'],['cs-sound','Sound: sampling','🎵'],
      ['cs-units','Data units and file sizes','📦'],['cs-compress','Compression: lossless and lossy','🗜️']]},
    {n:3, title:'Computers', lessons:[
      ['cs-cpu','Inside the CPU: fetch–decode–execute','🧠'],['cs-memory','Memory and storage','💾'],
      ['cs-os','Operating systems and utility software','⚙️'],['cs-languages','Programming languages and translators','🗣️']]},
    {n:4, title:'Networks', lessons:[
      ['cs-networks','Networks, the internet and IP addresses','🌐'],['cs-wired','Wired, wireless and network speed','📶'],
      ['cs-protocols','Protocols and the TCP/IP model','📮'],['cs-topologies','Network topologies','🕸️'],
      ['cs-netsec','Network security','🛡️']]},
    {n:5, title:'Issues and impact', lessons:[
      ['cs-environment','Environmental impact of technology','🌱'],['cs-ethics','Personal data, AI and the law','⚖️'],
      ['cs-ip','Protecting intellectual property','©️'],['cs-cyber','Cybersecurity: threats and protection','🦠']]},
    {n:6, title:'Problem solving with programming (Python)', lessons:[
      ['cs-py-vars','Variables, data types and operators','🐍'],['cs-py-selection','Selection: if, elif, else','🔀'],
      ['cs-py-loops','Iteration: for and while loops','🔁'],['cs-py-lists','Lists and 2D lists','📋'],
      ['cs-py-strings','Working with strings','🧵'],['cs-py-subs','Subprograms: functions and procedures','🧰'],
      ['cs-py-files','Files and validation','📁'],['cs-py-testing','Errors and testing','🐞']]}
  ]
},
{
  id:'geography', name:'Geography B', code:'1GB0', icon:'🌍', c:'#f08c00', t:'#fff3e0',
  papers:['Paper 1: Global geographical issues','Paper 2: UK geographical issues','Paper 3: People and environment issues'],
  note:'Edexcel offers two Geography courses, A (1GA0) and B (1GB0). This map follows Geography B; check which one your school takes.',
  topics:[
    {n:1, title:'Hazardous Earth', lessons:[
      ['geo-circulation','Global atmospheric circulation','🌬️'],['geo-climate-change','Climate change: causes and evidence','🌡️'],
      ['geo-cyclones','Tropical cyclones','🌀'],['geo-tectonic','Plate margins: why the ground shakes','🌋'],
      ['geo-tectonic-hazards','Earthquakes and volcanoes: impacts and responses','🏚️']]},
    {n:2, title:'Development dynamics', lessons:[
      ['geo-development','Measuring development','📊'],['geo-dev-theories','Theories of development','💡'],
      ['geo-emerging','Development in an emerging country','🏙️']]},
    {n:3, title:'Challenges of an urbanising world', lessons:[
      ['geo-urban-trends','Urbanisation trends','🏢'],['geo-megacity','Life in a megacity','🚇']]},
    {n:4, title:'The UK’s evolving physical landscape', lessons:[
      ['geo-uk-landscapes','The UK’s physical landscapes','⛰️'],['geo-coasts','Coastal processes and landforms','🏖️'],
      ['geo-coast-management','Managing coastal change','🧱'],['geo-rivers','River processes and landforms','🏞️'],
      ['geo-floods','River flooding and management','🌧️']]},
    {n:5, title:'The UK’s evolving human landscape', lessons:[
      ['geo-uk-human','The UK’s changing population and economy','🇬🇧'],['geo-uk-city','A dynamic UK city','🌆']]},
    {n:6, title:'Geographical investigations (fieldwork)', lessons:[
      ['geo-fieldwork','Planning a fieldwork enquiry','📋'],['geo-data','Presenting and analysing data','📈']]},
    {n:7, title:'People and the biosphere', lessons:[['geo-biomes','Global biomes','🌳'],['geo-biosphere-resources','The biosphere as a resource','🪵']]},
    {n:8, title:'Forests under threat', lessons:[['geo-rainforest','Tropical rainforests','🦜'],['geo-taiga','The taiga','🌲'],['geo-forest-threats','Threats and protection','🪓']]},
    {n:9, title:'Consuming energy resources', lessons:[['geo-energy','Energy resources and their impacts','⚡'],['geo-energy-future','Securing future energy','🔋']]}
  ]
},
{
  id:'history', name:'History', code:'1HI0', icon:'📜', c:'#8338ec', t:'#f1e8ff',
  papers:['Paper 1: Thematic study + historic environment','Paper 2: Period study + British depth study','Paper 3: Modern depth study'],
  note:'Schools choose options. This map covers the most commonly taught ones: Medicine in Britain with the Western Front, the Cold War, Early Elizabethan England and Weimar and Nazi Germany.',
  topics:[
    {n:1, title:'Medicine in Britain, c1250–present', lessons:[
      ['his-med-medieval','Medieval medicine, c1250–c1500','🕯️'],['his-med-renaissance','The Renaissance, c1500–c1700','📖'],
      ['his-med-1700s','Medicine in the 18th and 19th centuries','🔬'],['his-med-modern','Modern medicine, c1900–present','🧬']]},
    {n:2, title:'The British sector of the Western Front, 1914–18', lessons:[
      ['his-ww1-background','Background: why the First World War started','📜'],
      ['his-wf-trenches','The trench system and conditions','🪖'],['his-wf-treatment','Injuries, treatment and the chain of evacuation','🚑']]},
    {n:3, title:'Superpower relations and the Cold War, 1941–91', lessons:[
      ['his-cw-origins','Origins of the Cold War, 1941–58','🧊'],['his-cw-crises','Cold War crises, 1958–70','🚀'],
      ['his-cw-end','The end of the Cold War, 1970–91','🧱']]},
    {n:4, title:'Early Elizabethan England, 1558–88', lessons:[
      ['his-eliz-government','Queen, government and religion, 1558–69','👑'],['his-eliz-challenges','Challenges at home and abroad, 1569–88','⚔️'],
      ['his-eliz-society','Society and exploration, 1558–88','⛵']]},
    {n:5, title:'Weimar and Nazi Germany, 1918–39', lessons:[
      ['his-weimar','The Weimar Republic, 1918–29','🏛️'],['his-hitler-rise','Hitler’s rise to power, 1919–33','📢'],
      ['his-nazi-control','Nazi control and dictatorship, 1933–39','🔒'],['his-nazi-life','Life in Nazi Germany, 1933–39','🏘️']]}
  ]
}
];
