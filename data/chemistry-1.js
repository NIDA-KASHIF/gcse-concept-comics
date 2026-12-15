/* Chemistry 1CH0: Topic 1 (Key concepts), Topic 2 (States of matter and mixtures), Topic 3 (Chemical changes) */

/* ===================== TOPIC 1 ===================== */

addLesson({
  id:'chem-atoms', subject:'chemistry', topic:1, title:'Atomic structure', emoji:'⚛️', mins:9,
  spec:'Topic 1: Key concepts in chemistry (atomic structure)',
  terms:{
    'atom':'The smallest part of an element that can exist.',
    'nucleus':'The tiny centre of an atom, containing protons and neutrons.',
    'atomic number':'The number of protons in an atom.',
    'mass number':'The total number of protons and neutrons in an atom.',
    'electron shell':'An energy level around the nucleus where electrons are found.'
  },
  steps:[
    {k:'p', cap:'Zara wonders what everything is made of.', vis:{t:'emoji',v:'🪨💧🌬️⚛️'}, lines:[
      {w:'k',t:'Everything is made of [[atom|atoms]]. But our idea of what an atom looks like has changed a lot.'}]},
    {k:'p', cap:'How the model changed', vis:{t:'tl',items:[['Dalton (1803)','atoms are solid spheres that can’t be divided'],['Thomson (1897)','discovered electrons: the “plum pudding” model'],['Rutherford (1911)','gold foil experiment: a tiny, dense, positive nucleus'],['Bohr (1913)','electrons orbit in shells at fixed distances']]}, lines:[
      {w:'k',t:'Each model changed when new evidence came along. That’s how science works.'}]},
    {k:'p', cap:'Inside an atom', vis:{t:'table',head:['Particle','Relative mass','Relative charge','Where'],rows:[['Proton','1','+1','nucleus'],['Neutron','1','0','nucleus'],['Electron','1/1836 (tiny)','−1','shells']]}, lines:[
      {w:'k',t:'The [[nucleus]] is tiny compared with the whole atom, but holds almost all its mass.'},
      {w:'z',t:'And an atom has no overall charge because protons and electrons cancel out.'}]},
    {k:'c', q:'Which particle has no charge?', o:[
      ['Proton',0,'Protons are +1.'],
      ['Neutron',1,'Correct.'],
      ['Electron',0,'Electrons are −1.']]},
    {k:'p', cap:'Reading the periodic table', vis:{t:'cards',items:[['23','Mass number','protons + neutrons'],['Na','Sodium',''],['11','Atomic number','number of protons']]}, lines:[
      {w:'k',t:'[[Atomic number]] = protons (= electrons in an atom). [[Mass number]] = protons + neutrons.'},
      {w:'z',t:'So sodium has 11 protons, 11 electrons and 23 − 11 = 12 neutrons.'}]},
    {k:'p', cap:'Electrons in shells', vis:{t:'table',head:['Element','Electrons','Arrangement'],rows:[['Hydrogen','1','1'],['Carbon','6','2, 4'],['Sodium','11','2, 8, 1'],['Chlorine','17','2, 8, 7'],['Calcium','20','2, 8, 8, 2']]}, lines:[
      {w:'k',t:'Fill [[electron shell|shells]] from the inside: 2 in the first, then 8, then 8.'}]},
    {k:'c', q:'An atom of aluminium has atomic number 13 and mass number 27. How many neutrons?', o:[
      ['13',0,'13 is the number of protons.'],
      ['14',1,'Correct: 27 − 13 = 14.'],
      ['27',0,'27 is protons plus neutrons.']]},
    {k:'r', points:['Models: Dalton → Thomson → Rutherford → Bohr','Proton (+1, mass 1), neutron (0, mass 1), electron (−1, tiny mass)','Atomic number = protons; mass number = protons + neutrons','Electrons fill shells 2, 8, 8'],
      tip:'Neutrons = mass number − atomic number. Practise this until it’s automatic.'}
  ],
  design:{obj:'Describe the structure of the atom and how the model developed.', mis:['Electrons are heavy','Atoms are mostly solid'], dec:['History first, so the modern model makes sense as the result of evidence']}
});

addLesson({
  id:'chem-isotopes', subject:'chemistry', topic:1, title:'Isotopes and relative atomic mass', emoji:'⚖️', mins:7,
  spec:'Topic 1: Key concepts in chemistry',
  terms:{'isotopes':'Atoms of the same element with the same number of protons but different numbers of neutrons.','relative atomic mass':'The average mass of an element’s atoms, taking into account its isotopes and how common they are.'},
  steps:[
    {k:'p', cap:'Zara notices chlorine’s mass is 35.5. Half a neutron?', vis:{t:'emoji',v:'🤔 35.5'}, lines:[
      {w:'k',t:'No! It’s an average, because chlorine has [[isotopes]].'}]},
    {k:'p', cap:'Isotopes', vis:{t:'table',head:['','Chlorine-35','Chlorine-37'],rows:[['Protons','17','17'],['Neutrons','18','20'],['Electrons','17','17']]}, lines:[
      {w:'k',t:'Isotopes have the same number of protons, but different numbers of neutrons. Their chemistry is the same.'}]},
    {k:'c', q:'What is different between isotopes of the same element?', o:[
      ['The number of neutrons',1,'Correct.'],
      ['The number of protons',0,'Same element means same number of protons.'],
      ['Their chemical reactions',0,'They have the same electrons, so they react the same way.']]},
    {k:'p', cap:'Working out relative atomic mass', vis:{t:'code',v:'Chlorine: 75% is Cl-35, 25% is Cl-37\n\nAr = (35 × 75 + 37 × 25) ÷ 100\n   = (2625 + 925) ÷ 100\n   = 35.5'}, lines:[
      {w:'k',t:'[[Relative atomic mass]] is a weighted average: multiply each mass by its abundance, add, divide by 100.'}]},
    {k:'c', q:'An element is 90% mass 20 and 10% mass 22. What is its relative atomic mass?', o:[
      ['21',0,'That’s a simple average. Weight it by abundance.'],
      ['20.2',1,'Correct: (20 × 90 + 22 × 10) ÷ 100 = 20.2.'],
      ['22',0,'Most atoms are mass 20, so the average is close to 20.']]},
    {k:'r', points:['Isotopes: same protons, different neutrons','Same chemical properties','Ar = Σ(mass × abundance) ÷ 100'],
      tip:'Check your answer lies between the isotope masses and is closest to the most common one.'}
  ],
  design:{obj:'Explain isotopes and calculate relative atomic mass.', mis:['Isotopes have different numbers of protons','Ar is a simple average'], dec:['Starts from a puzzling number on the periodic table']}
});

addLesson({
  id:'chem-periodic', subject:'chemistry', topic:1, title:'The periodic table', emoji:'🧮', mins:7,
  spec:'Topic 1: Key concepts in chemistry',
  terms:{'group':'A vertical column of the periodic table; elements have the same number of outer electrons.','period':'A horizontal row of the periodic table; elements have the same number of electron shells.','mendeleev':'A Russian chemist who arranged elements into an early periodic table in 1869, leaving gaps for undiscovered elements.'},
  steps:[
    {k:'p', cap:'1869: Mendeleev plays “chemical patience”.', vis:{t:'emoji',v:'🃏🧪'}, lines:[
      {w:'k',t:'[[Mendeleev]] arranged elements by atomic mass and grouped elements with similar properties.'}]},
    {k:'p', cap:'Mendeleev’s clever ideas', vis:{t:'cards',items:[['⬜','Left gaps','for elements not yet discovered'],['🔮','Made predictions','e.g. germanium, found later, matched them'],['🔄','Swapped some pairs','e.g. tellurium and iodine, to fit properties']]}, lines:[
      {w:'z',t:'His predictions came true. That’s strong evidence he was right.'}]},
    {k:'p', cap:'The modern table', vis:{t:'cards',items:[['🔢','Order','by atomic number'],['⬇️','Groups','same number of outer electrons'],['➡️','Periods','same number of shells'],['🔩','Metals','on the left; non-metals on the right']]}, lines:[
      {w:'k',t:'Once protons were discovered, it made sense: elements are in order of atomic number. That explains the pairs Mendeleev swapped.'}]},
    {k:'c', q:'Why did Mendeleev leave gaps in his table?', o:[
      ['For elements that hadn’t been discovered yet',1,'Correct.'],
      ['Because he ran out of space',0,'The gaps were deliberate.'],
      ['For the noble gases',0,'He didn’t know about the noble gases when he made the gaps.']]},
    {k:'p', cap:'Group and period from electrons', vis:{t:'table',head:['Arrangement','Group','Period'],rows:[['2, 8, 1 (sodium)','1','3'],['2, 8, 7 (chlorine)','7','3'],['2, 6 (oxygen)','6','2']]}, lines:[
      {w:'k',t:'Outer electrons tell you the [[group]]. Number of shells tells you the [[period]].'}]},
    {k:'c', q:'An element has the arrangement 2, 8, 3. Which group is it in?', o:[
      ['Group 3',1,'Correct: 3 outer electrons.'],
      ['Group 13',0,'Use the number of outer electrons: 3.'],
      ['Group 2',0,'Count the electrons in the last shell.']]},
    {k:'r', points:['Mendeleev: ordered by mass, left gaps, predicted elements','Modern table: ordered by atomic number','Group = outer electrons; period = shells','Metals left, non-metals right'],
      tip:'Explain why Mendeleev’s table was accepted: his predictions were later confirmed.'}
  ],
  design:{obj:'Explain how the periodic table developed and link position to electron arrangement.', mis:['The modern table is ordered by mass','Group number = number of shells'], dec:['Ends by linking electron arrangement directly to position']}
});

addLesson({
  id:'chem-ionic', subject:'chemistry', topic:1, title:'Ionic bonding', emoji:'🧲', mins:9,
  spec:'Topic 1: Key concepts in chemistry (bonding)',
  terms:{'ion':'An atom or group of atoms with an electric charge, from losing or gaining electrons.','ionic bond':'The strong electrostatic attraction between oppositely charged ions.','giant ionic lattice':'A regular 3D structure of oppositely charged ions held by strong ionic bonds.'},
  steps:[
    {k:'p', cap:'Sodium is a dangerous metal. Chlorine is a toxic gas. Together…', vis:{t:'emoji',v:'💥➡️🧂'}, lines:[
      {w:'z',t:'…they make table salt? How?'},
      {w:'k',t:'They form [[ion|ions]] and stick together with ionic bonds.'}]},
    {k:'p', cap:'Electron transfer', vis:{t:'table',head:['','Sodium','Chlorine'],rows:[['Atom','2, 8, 1','2, 8, 7'],['Change','loses 1 electron','gains 1 electron'],['Ion','Na⁺ (2, 8)','Cl⁻ (2, 8, 8)']]}, lines:[
      {w:'k',t:'Metals lose electrons to form positive ions. Non-metals gain electrons to form negative ions. Both end with full outer shells.'}]},
    {k:'c', q:'What charge does a magnesium ion have? (Magnesium is in group 2.)', o:[
      ['2+',1,'Correct. It loses its 2 outer electrons.'],
      ['2−',0,'Metals lose electrons, so they become positive.'],
      ['1+',0,'Group 2 means 2 outer electrons to lose.']]},
    {k:'p', cap:'The ionic bond', vis:{t:'cards',items:[['➕➖','Opposites attract','strong electrostatic forces'],['🧊','Giant lattice','millions of ions in a regular 3D pattern']]}, lines:[
      {w:'k',t:'An [[ionic bond]] is the attraction between oppositely charged ions. They form a [[giant ionic lattice]].'}]},
    {k:'p', cap:'Properties of ionic compounds', vis:{t:'table',head:['Property','Why'],rows:[['High melting point','lots of energy needed to break the strong bonds'],['Conduct when molten or dissolved','ions are free to move'],['Don’t conduct when solid','ions are held in place']]}, lines:[
      {w:'z',t:'So salt only conducts electricity when it’s melted or in water.'}]},
    {k:'p', cap:'Writing formulas', vis:{t:'table',head:['Ions','Formula'],rows:[['Na⁺ and Cl⁻','NaCl'],['Mg²⁺ and O²⁻','MgO'],['Ca²⁺ and Cl⁻','CaCl₂'],['Al³⁺ and O²⁻','Al₂O₃']]}, lines:[
      {w:'k',t:'Balance the charges so the total is zero. Names: chlorine becomes chlorid**e**; “-ate” means oxygen is included, e.g. sulfate SO₄²⁻.'}]},
    {k:'c', q:'Why does solid sodium chloride NOT conduct electricity?', o:[
      ['Its ions can’t move',1,'Correct. They are fixed in the lattice.'],
      ['It has no ions',0,'It is made of ions, but they are held in place.'],
      ['It has no electrons',0,'It has electrons, but conduction here needs moving ions.']]},
    {k:'r', points:['Metals lose electrons → positive ions; non-metals gain → negative ions','Ionic bond: attraction between oppositely charged ions','Giant ionic lattice: high melting point','Conducts only when molten or dissolved','Formulas: balance the charges'],
      tip:'Use the phrase “strong electrostatic forces of attraction between oppositely charged ions”.'}
  ],
  design:{obj:'Explain ionic bonding, the properties of ionic compounds and how to write their formulas.', mis:['Ionic compounds conduct when solid','Ionic bonds are between molecules'], dec:['Properties are paired with reasons in one table']}
});

addLesson({
  id:'chem-covalent', subject:'chemistry', topic:1, title:'Covalent and metallic bonding', emoji:'🔗', mins:10,
  spec:'Topic 1: Key concepts in chemistry (bonding and structure)',
  terms:{
    'covalent bond':'A shared pair of electrons between two atoms (usually non-metals).',
    'simple molecular':'Made of small molecules with strong covalent bonds inside but weak forces between molecules.',
    'giant covalent':'A huge network of atoms joined by covalent bonds, e.g. diamond and graphite.',
    'delocalised electrons':'Electrons that are free to move through a structure.',
    'metallic bonding':'Attraction between positive metal ions and a “sea” of delocalised electrons.'
  },
  steps:[
    {k:'p', cap:'Non-metals share instead of swapping', vis:{t:'cards',items:[['💧','H₂O','oxygen shares electrons with 2 hydrogens'],['🔥','CH₄','carbon shares with 4 hydrogens'],['🫧','O₂','a double bond: two shared pairs']]}, lines:[
      {w:'k',t:'A [[covalent bond]] is a shared pair of electrons. It forms between non-metal atoms.'}]},
    {k:'p', cap:'Simple molecules', vis:{t:'table',head:['Property','Why'],rows:[['Low melting and boiling points','only weak forces between molecules need breaking'],['Don’t conduct','no charged particles that can move']]}, lines:[
      {w:'k',t:'In [[simple molecular]] substances, the covalent bonds are strong, but the forces between molecules are weak.'},
      {w:'z',t:'So boiling water breaks the forces between molecules, not the bonds inside them.'}]},
    {k:'c', q:'Why does methane have a low boiling point?', o:[
      ['The forces between its molecules are weak',1,'Correct.'],
      ['Its covalent bonds are weak',0,'The covalent bonds are strong; they don’t break when it boils.'],
      ['It is an ionic compound',0,'Methane is covalent.']]},
    {k:'p', cap:'Giant covalent structures', vis:{t:'table',head:['','Diamond','Graphite'],rows:[['Bonds per carbon','4','3'],['Structure','rigid 3D network','layers that slide'],['Hardness','very hard','soft, slippery'],['Conducts?','no','yes: delocalised electrons']]}, lines:[
      {w:'k',t:'[[Giant covalent]] structures have very high melting points: millions of strong bonds must break.'},
      {w:'z',t:'Graphene is one layer of graphite, and fullerenes like C₆₀ are hollow balls of carbon.'}]},
    {k:'p', cap:'Metallic bonding', vis:{t:'cards',items:[['➕','Positive ions','in a regular lattice'],['🌊','Sea of electrons','delocalised, free to move'],['⚡','Conduct','electrons carry charge'],['🔨','Malleable','layers of ions can slide']]}, lines:[
      {w:'k',t:'[[Metallic bonding]] is the attraction between positive ions and [[delocalised electrons]].'}]},
    {k:'c', q:'Why does graphite conduct electricity?', o:[
      ['Each carbon has one delocalised electron that can move',1,'Correct.'],
      ['Its layers are slippery',0,'Slippery layers explain softness, not conduction.'],
      ['It contains ions',0,'Graphite is made of carbon atoms, not ions.']]},
    {k:'r', points:['Covalent bond: shared pair of electrons between non-metals','Simple molecules: low mp/bp, weak forces between molecules, don’t conduct','Diamond: 4 bonds, hard; graphite: 3 bonds, layers, conducts','Metallic: positive ions in a sea of delocalised electrons'],
      tip:'Always say whether a process breaks covalent bonds or intermolecular forces.'}
  ],
  design:{obj:'Explain covalent and metallic bonding and relate structure to properties.', mis:['Boiling breaks covalent bonds in simple molecules','Graphite conducts because it is a metal'], dec:['Diamond and graphite are compared row by row']}
});

addLesson({
  id:'chem-equations', subject:'chemistry', topic:1, title:'Formulae and equations', emoji:'✍️', mins:8,
  spec:'Topic 1: Key concepts in chemistry',
  terms:{'balanced equation':'A chemical equation with the same number of each type of atom on both sides.','state symbols':'(s) solid, (l) liquid, (g) gas, (aq) dissolved in water.','conservation of mass':'No atoms are made or destroyed in a reaction, so total mass stays the same.'},
  steps:[
    {k:'p', cap:'Writing reactions in chemistry’s language', vis:{t:'eq',l:['magnesium','oxygen'],r:['magnesium oxide'],sub:'word equation'}, lines:[
      {w:'k',t:'Word equations name the substances. Symbol equations show the atoms.'}]},
    {k:'p', cap:'Balancing', vis:{t:'table',head:['Step','Equation'],rows:[['Unbalanced','H₂ + O₂ → H₂O'],['Balance O','H₂ + O₂ → 2H₂O'],['Balance H','2H₂ + O₂ → 2H₂O']]}, lines:[
      {w:'k',t:'You can only change the big numbers in front, never the small ones in a formula.'},
      {w:'z',t:'Now there are 4 H and 2 O on each side.'}]},
    {k:'c', q:'Which is balanced?', o:[
      ['Mg + HCl → MgCl₂ + H₂',0,'There are 2 Cl on the right but only 1 on the left.'],
      ['Mg + 2HCl → MgCl₂ + H₂',1,'Correct.'],
      ['Mg + HCl₂ → MgCl₂ + H₂',0,'You can’t change the formula of HCl.']]},
    {k:'p', cap:'State symbols', vis:{t:'table',head:['Symbol','Meaning'],rows:[['(s)','solid'],['(l)','liquid'],['(g)','gas'],['(aq)','aqueous: dissolved in water']]}, lines:[
      {w:'k',t:'Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)'}]},
    {k:'p', cap:'Conservation of mass', vis:{t:'cards',items:[['⚖️','Closed system','total mass stays the same'],['💨','Gas escapes','mass seems to go down'],['🫧','Gas absorbed','e.g. oxygen added: mass goes up']]}, lines:[
      {w:'k',t:'[[Conservation of mass]]: atoms are rearranged, never created or destroyed.'},
      {w:'z',t:'So if mass “disappears”, a gas probably escaped.'}]},
    {k:'c', q:'Magnesium is heated in air and its mass increases. Why?', o:[
      ['Oxygen from the air has combined with it',1,'Correct.'],
      ['New atoms were created',0,'Atoms are never created in a reaction.'],
      ['Heat has mass',0,'Heat has no mass.']]},
    {k:'r', points:['Balance by changing numbers in front of formulas only','State symbols: (s), (l), (g), (aq)','Mass is conserved; changes mean gas entered or left'],
      tip:'Count atoms of each element on both sides after balancing, every time.'}
  ],
  design:{obj:'Write balanced symbol equations with state symbols and explain conservation of mass.', mis:['Changing subscripts to balance','Mass is lost in reactions'], dec:['Balancing shown one element at a time']}
});

addLesson({
  id:'chem-moles', subject:'chemistry', topic:1, title:'Moles and calculations', emoji:'🧪', mins:10,
  spec:'Topic 1: Key concepts in chemistry (calculations; moles are Higher)',
  terms:{'relative formula mass':'The sum of the relative atomic masses of all atoms in a formula (Mr).','mole':'An amount of substance containing 6.02 × 10²³ particles (Avogadro constant).','empirical formula':'The simplest whole-number ratio of atoms in a compound.','concentration':'The amount of solute in a given volume of solution, e.g. g dm⁻³.'},
  steps:[
    {k:'p', cap:'Relative formula mass (Mr)', vis:{t:'code',v:'H = 1, C = 12, O = 16\n\nH₂O: 1 + 1 + 16     = 18\nCO₂: 12 + 16 + 16   = 44'}, lines:[
      {w:'k',t:'Add the relative atomic masses of every atom to get the [[relative formula mass]].'}]},
    {k:'c', q:'What is the Mr of CH₄? (C = 12, H = 1)', o:[
      ['13',0,'There are 4 hydrogens: 12 + 4.'],
      ['16',1,'Correct: 12 + (4 × 1) = 16.'],
      ['48',0,'Only the H is multiplied by 4.']]},
    {k:'p', cap:'Concentration', vis:{t:'code',v:'concentration (g dm⁻³) = mass (g) ÷ volume (dm³)\n\n10 g in 0.5 dm³ → 10 ÷ 0.5 = 20 g dm⁻³\n(1 dm³ = 1000 cm³)'}, lines:[
      {w:'k',t:'[[Concentration]] tells you how much is dissolved in each dm³.'}]},
    {k:'p', cap:'The mole (Higher)', vis:{t:'code',v:'moles = mass (g) ÷ Mr\n\n36 g of water: 36 ÷ 18 = 2 mol\n1 mol contains 6.02 × 10²³ particles'}, lines:[
      {w:'k',t:'A [[mole]] is just a very big number of particles: the Avogadro constant.'},
      {w:'z',t:'Like a “dozen”, but way bigger.'}]},
    {k:'p', cap:'Empirical formula', vis:{t:'table',head:['','C','H'],rows:[['Mass (g)','24','6'],['÷ Ar','24 ÷ 12 = 2','6 ÷ 1 = 6'],['÷ smallest','1','3'],['Formula','CH₃','']]}, lines:[
      {w:'k',t:'The [[empirical formula]] is the simplest whole-number ratio of atoms.'}]},
    {k:'c', q:'How many moles are in 88 g of CO₂ (Mr 44)?', o:[
      ['2 mol',1,'Correct: 88 ÷ 44 = 2.'],
      ['0.5 mol',0,'That’s Mr ÷ mass; it should be mass ÷ Mr.'],
      ['132 mol',0,'Divide; don’t add.']]},
    {k:'r', points:['Mr = sum of Ar values','concentration = mass ÷ volume (g dm⁻³)','Higher: moles = mass ÷ Mr; 1 mol = 6.02 × 10²³ particles','Empirical formula: divide by Ar, then by the smallest'],
      tip:'Convert cm³ to dm³ by dividing by 1000 before using the concentration formula.'}
  ],
  design:{obj:'Calculate relative formula mass, concentration, moles and empirical formulae.', mis:['Forgetting to multiply by the number of atoms','Using cm³ directly in g dm⁻³'], dec:['Each formula comes with a worked example in the same panel']}
});

/* ===================== TOPIC 2 ===================== */

addLesson({
  id:'chem-states', subject:'chemistry', topic:2, title:'States of matter', emoji:'🧊', mins:6,
  spec:'Topic 2: States of matter and mixtures',
  terms:{'melting point':'The temperature at which a solid turns into a liquid.','boiling point':'The temperature at which a liquid turns into a gas.','physical change':'A change of state that can be reversed; no new substance is made.'},
  steps:[
    {k:'p', cap:'Ice, water, steam: same particles, different arrangements.', vis:{t:'emoji',v:'🧊💧♨️'}, lines:[
      {w:'k',t:'The particle model explains the three states.'}]},
    {k:'p', cap:'The particle model', vis:{t:'table',head:['State','Arrangement','Movement'],rows:[['Solid','close together, regular pattern','vibrate in place'],['Liquid','close together, random','move past each other'],['Gas','far apart, random','move fast in all directions']]}, lines:[
      {w:'z',t:'So gases can be squashed because there’s lots of space between particles.'}]},
    {k:'p', cap:'Changing state', vis:{t:'cards',items:[['🔥','Heating','particles gain energy; forces between them are overcome'],['❄️','Cooling','particles lose energy; forces pull them together'],['↩️','Physical change','reversible; no new substance']]}, lines:[
      {w:'k',t:'Melting, boiling, condensing and freezing are [[physical change|physical changes]].'}]},
    {k:'c', q:'A substance melts at −7 °C and boils at 59 °C. What state is it at 25 °C?', o:[
      ['Liquid',1,'Correct. 25 °C is between its melting and boiling points.'],
      ['Solid',0,'It’s above the melting point, so it has melted.'],
      ['Gas',0,'It’s below the boiling point.']]},
    {k:'c', q:'What happens to particles when a liquid boils?', o:[
      ['They gain enough energy to overcome the forces between them',1,'Correct.'],
      ['The particles themselves get bigger',0,'Particles don’t change size.'],
      ['Covalent bonds inside molecules break',0,'Boiling separates molecules; it doesn’t break them.']]},
    {k:'r', points:['Solid: fixed, vibrate; liquid: close, move past; gas: far apart, fast','Changes of state are physical and reversible','Use melting and boiling points to predict state'],
      tip:'Compare the temperature with BOTH the melting point and the boiling point.'}
  ],
  design:{obj:'Use the particle model to explain states and changes of state.', mis:['Particles expand when heated','Boiling breaks molecules apart'], dec:['A single table holds all three states']}
});

addLesson({
  id:'chem-separation', subject:'chemistry', topic:2, title:'Separating mixtures', emoji:'🫗', mins:8,
  spec:'Topic 2: States of matter and mixtures',
  terms:{'mixture':'Two or more substances not chemically joined, which can be separated by physical methods.','pure substance':'A single element or compound, not mixed with anything else.','filtration':'Separating an insoluble solid from a liquid.','crystallisation':'Getting a soluble solid from a solution by evaporating some solvent and leaving it to form crystals.','distillation':'Separating a liquid from a mixture by boiling and condensing it.'},
  steps:[
    {k:'p', cap:'Pure in chemistry means something different', vis:{t:'cards',items:[['🥛','“Pure” milk','in everyday life: nothing added'],['🧪','Pure in chemistry','a single element or compound'],['🌡️','Test','a pure substance melts at one sharp temperature']]}, lines:[
      {w:'k',t:'Milk is actually a [[mixture]]. A [[pure substance]] has a sharp melting point; a mixture melts over a range.'}]},
    {k:'p', cap:'Which method?', vis:{t:'table',head:['Method','Separates','Example'],rows:[['[[Filtration]]','insoluble solid from a liquid','sand from water'],['[[Crystallisation]]','soluble solid from a solution','salt from salty water'],['Simple [[distillation]]','solvent from a solution','pure water from seawater'],['Fractional distillation','liquids with different boiling points','ethanol from water']]}, lines:[
      {w:'z',t:'So it depends on what you want to keep!'}]},
    {k:'c', q:'How would you get pure water from salty water?', o:[
      ['Simple distillation',1,'Correct. The water boils off and is condensed.'],
      ['Filtration',0,'Salt is dissolved, so it would pass through the filter.'],
      ['Crystallisation',0,'Crystallisation keeps the salt, not the water.']]},
    {k:'p', cap:'Fractional distillation', vis:{t:'tl',items:[['1','The mixture is heated.'],['2','The liquid with the lowest boiling point boils first.'],['3','It rises up the fractionating column and is condensed.'],['4','Raise the temperature to collect the next liquid.']]}, lines:[
      {w:'k',t:'This works for liquids that mix, as long as their boiling points are different.'}]},
    {k:'c', q:'What does a sharp melting point tell you?', o:[
      ['The substance is pure',1,'Correct.'],
      ['The substance is a mixture',0,'Mixtures melt over a range of temperatures.'],
      ['The substance is a gas',0,'Gases are already above their melting point.']]},
    {k:'r', points:['Pure: one element or compound; sharp melting point','Filtration: insoluble solid','Crystallisation: soluble solid','Simple distillation: solvent from solution','Fractional distillation: liquids with different boiling points'],
      tip:'Name the method AND say what property it uses (solubility, boiling point).'}
  ],
  design:{obj:'Choose and describe methods to separate mixtures.', mis:['Filtration removes dissolved salt','Pure means natural'], dec:['One decision table matches mixture type to method']}
});

addLesson({
  id:'chem-chromatography', subject:'chemistry', topic:2, title:'Chromatography and pure water', emoji:'🎨', mins:7,
  spec:'Topic 2: States of matter and mixtures',
  terms:{'chromatography':'A method of separating substances in a mixture as a solvent carries them different distances along paper.','rf value':'Distance moved by a spot ÷ distance moved by the solvent front.','potable water':'Water that is safe to drink.'},
  steps:[
    {k:'p', cap:'Which pen wrote the ransom note?', vis:{t:'emoji',v:'🖊️📄🔍'}, lines:[
      {w:'k',t:'[[Chromatography]] separates the dyes in ink. Each pen gives its own pattern.'}]},
    {k:'p', cap:'Paper chromatography', vis:{t:'tl',items:[['1','Draw a start line in pencil (pencil doesn’t dissolve).'],['2','Put spots of ink on the line.'],['3','Dip the paper in solvent, keeping the line above the solvent.'],['4','The solvent moves up and carries the dyes different distances.']]}, lines:[
      {w:'z',t:'Dyes that dissolve better travel further.'}]},
    {k:'p', cap:'Calculating Rf', vis:{t:'code',v:'Rf = distance moved by spot ÷ distance moved by solvent\n\nSpot 3 cm, solvent 6 cm → Rf = 3 ÷ 6 = 0.5'}, lines:[
      {w:'k',t:'An [[Rf value]] is always between 0 and 1. Matching Rf values (with the same solvent) suggest the same substance.'}]},
    {k:'c', q:'A spot moves 4 cm and the solvent front moves 8 cm. What is the Rf value?', o:[
      ['0.5',1,'Correct: 4 ÷ 8.'],
      ['2',0,'Divide the spot distance by the solvent distance, not the other way round.'],
      ['12',0,'Divide; don’t add.']]},
    {k:'p', cap:'Making water safe to drink', vis:{t:'table',head:['Source','Treatment'],rows:[['Fresh water (UK)','sedimentation → filtration → chlorination'],['Seawater','distillation (desalination): needs lots of energy'],['Water for lab tests','distilled or deionised, so no ions interfere']]}, lines:[
      {w:'k',t:'[[Potable water]] is safe to drink, but it isn’t chemically pure: it still contains dissolved substances.'}]},
    {k:'c', q:'Why is chlorine added to drinking water?', o:[
      ['To kill microorganisms',1,'Correct.'],
      ['To remove salt',0,'Chlorine doesn’t remove salt.'],
      ['To make it chemically pure',0,'Drinking water still contains dissolved substances.']]},
    {k:'r', points:['Chromatography separates substances by how far they travel','Start line in pencil, above the solvent','Rf = spot distance ÷ solvent distance','Potable water: sedimentation, filtration, chlorination; desalination for seawater'],
      tip:'Explain why the start line is drawn in pencil: ink would dissolve and spread.'}
  ],
  design:{obj:'Carry out and interpret paper chromatography and describe how potable water is produced.', mis:['Potable water is pure water','Rf can be greater than 1'], dec:['A detective hook makes chromatography purposeful']}
});

/* ===================== TOPIC 3 ===================== */

addLesson({
  id:'chem-acids', subject:'chemistry', topic:3, title:'Acids, alkalis and pH', emoji:'🍋', mins:8,
  spec:'Topic 3: Chemical changes',
  terms:{'acid':'A substance that releases hydrogen ions (H⁺) in water; pH below 7.','alkali':'A soluble base that releases hydroxide ions (OH⁻) in water; pH above 7.','indicator':'A substance that changes colour depending on pH.','strong acid':'An acid that fully dissociates into ions in water (Higher).'},
  steps:[
    {k:'p', cap:'Lemon juice, soap, pure water: where are they on the scale?', vis:{t:'table',head:['pH','Example'],rows:[['1','stomach acid'],['3','lemon juice'],['7','pure water: neutral'],['10','soap'],['13','oven cleaner']]}, lines:[
      {w:'k',t:'[[Acid|Acids]] are below 7, [[alkali|alkalis]] above 7, and neutral is 7.'}]},
    {k:'p', cap:'What makes something acidic?', vis:{t:'cards',items:[['H⁺','Acids','release hydrogen ions in water'],['OH⁻','Alkalis','release hydroxide ions in water']]}, lines:[
      {w:'k',t:'The more H⁺ ions, the lower the pH.'}]},
    {k:'p', cap:'Indicators', vis:{t:'table',head:['Indicator','In acid','In alkali'],rows:[['Litmus','red','blue'],['Methyl orange','red','yellow'],['Phenolphthalein','colourless','pink']]}, lines:[
      {w:'k',t:'An [[indicator]] changes colour with pH. Universal indicator shows the whole range of colours.'}]},
    {k:'c', q:'What colour is phenolphthalein in an alkali?', o:[
      ['Pink',1,'Correct.'],
      ['Colourless',0,'It is colourless in acid.'],
      ['Yellow',0,'Methyl orange turns yellow in alkali.']]},
    {k:'p', cap:'Strong vs concentrated (Higher)', vis:{t:'table',head:['Word','Means'],rows:[['[[Strong acid|Strong]]','fully dissociates into ions'],['Weak','only partly dissociates'],['Concentrated','lots of acid in a given volume'],['Dilute','little acid in a given volume']]}, lines:[
      {w:'k',t:'Strength and concentration are different ideas. When H⁺ concentration goes up 10 times, pH goes down by 1.'}]},
    {k:'c', q:'What is the difference between a strong and a weak acid?', o:[
      ['A strong acid fully dissociates into ions; a weak one only partly does',1,'Correct.'],
      ['A strong acid has more acid in it',0,'That describes concentration.'],
      ['A weak acid has a higher pH because it is cold',0,'Temperature isn’t the difference.']]},
    {k:'r', points:['pH < 7 acid, 7 neutral, > 7 alkali','Acids release H⁺; alkalis release OH⁻','Litmus, methyl orange, phenolphthalein colours','Higher: strong/weak (dissociation) vs concentrated/dilute (amount)'],
      tip:'Never use “strong” to mean “concentrated” in an answer.'}
  ],
  design:{obj:'Describe the pH scale, indicators, and the difference between strength and concentration.', mis:['Strong means concentrated','Neutral means no ions'], dec:['Everyday substances anchor the pH scale']}
});

addLesson({
  id:'chem-salts', subject:'chemistry', topic:3, title:'Neutralisation and making salts', emoji:'🧂', mins:9,
  spec:'Topic 3: Chemical changes',
  terms:{'neutralisation':'A reaction between an acid and a base that produces a salt and water.','base':'A substance that neutralises an acid, e.g. a metal oxide or hydroxide.','salt':'A compound formed when the hydrogen in an acid is replaced by a metal.','precipitate':'An insoluble solid formed when two solutions react.'},
  steps:[
    {k:'p', cap:'Indigestion tablets cure an acidic stomach.', vis:{t:'emoji',v:'💊🔥➡️😌'}, lines:[
      {w:'k',t:'That’s [[neutralisation]]: an acid reacts with a [[base]].'}]},
    {k:'p', cap:'Three reactions of acids', vis:{t:'table',head:['Acid +','Gives'],rows:[['base (metal oxide or hydroxide)','salt + water'],['metal','salt + hydrogen'],['metal carbonate','salt + water + carbon dioxide']]}, lines:[
      {w:'k',t:'In every neutralisation: H⁺ + OH⁻ → H₂O.'}]},
    {k:'p', cap:'Naming salts', vis:{t:'table',head:['Acid','Salt name'],rows:[['hydrochloric','…chloride'],['sulfuric','…sulfate'],['nitric','…nitrate']]}, lines:[
      {w:'z',t:'So zinc + sulfuric acid gives zinc sulfate and hydrogen.'}]},
    {k:'c', q:'What gas is made when an acid reacts with a metal carbonate?', o:[
      ['Carbon dioxide',1,'Correct. It turns limewater milky.'],
      ['Hydrogen',0,'Hydrogen is made when an acid reacts with a metal.'],
      ['Oxygen',0,'Oxygen isn’t produced.']]},
    {k:'p', cap:'Making a soluble salt from an insoluble base', vis:{t:'tl',items:[['1','Warm the acid and add the base (e.g. copper oxide) until no more dissolves, so it’s in excess.'],['2','Filter to remove the excess base.'],['3','Heat the solution to evaporate some water.'],['4','Leave to crystallise, then dry the crystals.']]}, lines:[
      {w:'k',t:'Adding excess base makes sure all the acid is used up.'}]},
    {k:'p', cap:'Soluble or not?', vis:{t:'table',head:['Usually soluble','Usually insoluble'],rows:[['all sodium, potassium and ammonium salts','most carbonates and hydroxides'],['all nitrates','silver and lead chlorides'],['most chlorides and sulfates','lead, barium and calcium sulfates']]}, lines:[
      {w:'k',t:'An insoluble salt can be made by mixing two solutions: it forms a [[precipitate]], which you filter, wash and dry.'}]},
    {k:'c', q:'Why is excess base added when making a salt?', o:[
      ['To make sure all the acid reacts',1,'Correct.'],
      ['To make the salt bigger',0,'It’s about using up all the acid.'],
      ['To speed up crystallisation',0,'Excess base is filtered off before crystallising.']]},
    {k:'r', points:['acid + base → salt + water; acid + metal → salt + hydrogen; acid + carbonate → salt + water + CO₂','H⁺ + OH⁻ → H₂O','Hydrochloric → chloride; sulfuric → sulfate; nitric → nitrate','Soluble salt: excess insoluble base, filter, evaporate, crystallise','Insoluble salt: precipitation'],
      tip:'Tests: hydrogen gives a squeaky pop with a lit splint; CO₂ turns limewater milky.'}
  ],
  design:{obj:'Write equations for acid reactions, name salts and describe how to prepare salts.', mis:['All salts are sodium chloride','Excess base is left in the final product'], dec:['The method is a numbered timeline, as in required practicals']}
});

addLesson({
  id:'chem-electrolysis', subject:'chemistry', topic:3, title:'Electrolysis', emoji:'🔋', mins:10,
  spec:'Topic 3: Chemical changes',
  terms:{'electrolysis':'Breaking down an ionic compound using electricity.','electrolyte':'A molten or dissolved ionic compound that conducts electricity.','cathode':'The negative electrode; positive ions move to it.','anode':'The positive electrode; negative ions move to it.','oxidation':'Loss of electrons (or gain of oxygen).','reduction':'Gain of electrons (or loss of oxygen).'},
  steps:[
    {k:'p', cap:'Using electricity to split compounds', vis:{t:'cards',items:[['➖','Cathode (−)','positive ions go here'],['➕','Anode (+)','negative ions go here'],['🫗','Electrolyte','molten or dissolved, so ions can move']]}, lines:[
      {w:'k',t:'In [[electrolysis]], ions move to the oppositely charged electrodes.'},
      {w:'z',t:'PANIC: Positive is Anode, Negative Is Cathode.'}]},
    {k:'p', cap:'Molten lead bromide', vis:{t:'table',head:['Electrode','Product'],rows:[['[[Cathode]] (−)','lead (Pb²⁺ gains electrons)'],['[[Anode]] (+)','bromine (Br⁻ loses electrons)']]}, lines:[
      {w:'k',t:'With a molten compound there are only two kinds of ion, so the products are easy to predict.'}]},
    {k:'p', cap:'Solutions: water joins in', vis:{t:'cards',items:[['➖','At the cathode','hydrogen forms, unless the metal is less reactive than hydrogen (e.g. copper)'],['➕','At the anode','oxygen forms, unless a halide is present (then the halogen forms)']]}, lines:[
      {w:'k',t:'Water provides H⁺ and OH⁻ ions too, so they compete.'}]},
    {k:'p', cap:'Examples', vis:{t:'table',head:['Solution','Cathode','Anode'],rows:[['sodium chloride','hydrogen','chlorine'],['copper sulfate (inert electrodes)','copper','oxygen'],['sulfuric acid','hydrogen','oxygen']]}, lines:[
      {w:'z',t:'Sodium is more reactive than hydrogen, so hydrogen forms instead.'}]},
    {k:'c', q:'What forms at the cathode when sodium chloride solution is electrolysed?', o:[
      ['Hydrogen',1,'Correct. Sodium is more reactive than hydrogen.'],
      ['Sodium',0,'Sodium is too reactive to be discharged from a solution.'],
      ['Chlorine',0,'Chlorine forms at the anode.']]},
    {k:'p', cap:'OIL RIG', vis:{t:'cards',items:[['📤','Oxidation Is Loss','of electrons: happens at the anode'],['📥','Reduction Is Gain','of electrons: happens at the cathode']]}, lines:[
      {w:'k',t:'Higher: write half equations, e.g. Cu²⁺ + 2e⁻ → Cu at the cathode.'},
      {w:'z',t:'And with copper electrodes, copper can be purified: the anode dissolves and pure copper builds up on the cathode.'}]},
    {k:'c', q:'At which electrode does oxidation happen?', o:[
      ['The anode',1,'Correct. Negative ions lose electrons there.'],
      ['The cathode',0,'Reduction happens at the cathode.'],
      ['Both',0,'Each electrode has one process.']]},
    {k:'r', points:['Positive ions → cathode (−); negative ions → anode (+)','Molten: metal at cathode, non-metal at anode','Solutions: hydrogen at cathode unless metal is less reactive; oxygen at anode unless a halide is present','OIL RIG: oxidation at anode, reduction at cathode'],
      tip:'Learn PANIC and OIL RIG; together they answer most electrolysis questions.'}
  ],
  design:{obj:'Predict the products of electrolysis of molten and aqueous ionic compounds.', mis:['Sodium forms at the cathode from salt solution','Electrons flow through the electrolyte'], dec:['Molten case first, then the extra rules for solutions']}
});
