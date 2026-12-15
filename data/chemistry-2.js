/* Chemistry 1CH0: Topic 4 (Extracting metals and equilibria), Topic 5 (Separate chemistry 1), Topic 6 (Groups in the periodic table) */

/* ===================== TOPIC 4 ===================== */

addLesson({
  id:'chem-reactivity', subject:'chemistry', topic:4, title:'The reactivity series', emoji:'🔥', mins:8,
  spec:'Topic 4: Extracting metals and equilibria',
  terms:{'reactivity series':'A list of metals in order of how readily they react.','displacement reaction':'A reaction where a more reactive metal takes the place of a less reactive metal in a compound.','oxidation':'Gain of oxygen, or loss of electrons.','reduction':'Loss of oxygen, or gain of electrons.'},
  steps:[
    {k:'p', cap:'Potassium fizzes on water. Gold stays shiny for thousands of years.', vis:{t:'emoji',v:'💥💧 vs 🥇'}, lines:[
      {w:'k',t:'Metals can be put in order of how reactive they are: the [[reactivity series]].'}]},
    {k:'p', cap:'The reactivity series', vis:{t:'table',head:['Metal','Reactivity'],rows:[['potassium, sodium, calcium','very reactive'],['magnesium, aluminium','reactive'],['(carbon)',''],['zinc, iron','fairly reactive'],['(hydrogen)',''],['copper, silver, gold','unreactive']]}, lines:[
      {w:'k',t:'More reactive metals lose electrons more easily to form positive ions.'}]},
    {k:'p', cap:'Displacement', vis:{t:'eq',l:['magnesium','copper sulfate'],r:['magnesium sulfate','copper'],sub:'Magnesium is more reactive, so it pushes copper out of the compound.'}, lines:[
      {w:'k',t:'In a [[displacement reaction]], a more reactive metal takes the place of a less reactive one.'},
      {w:'z',t:'If I put copper in magnesium sulfate, nothing happens.'}]},
    {k:'c', q:'Which reaction would happen?', o:[
      ['zinc + copper sulfate',1,'Correct. Zinc is more reactive than copper.'],
      ['copper + zinc sulfate',0,'Copper is less reactive, so it can’t displace zinc.'],
      ['gold + iron sulfate',0,'Gold is less reactive than iron.']]},
    {k:'p', cap:'Oxidation and reduction', vis:{t:'table',head:['','Oxygen','Electrons'],rows:[['[[Oxidation]]','gained','lost'],['[[Reduction]]','lost','gained']]}, lines:[
      {w:'k',t:'In displacement, the more reactive metal is oxidised (loses electrons) and the other metal ion is reduced (gains electrons).'}]},
    {k:'c', q:'When iron oxide loses oxygen to become iron, the iron oxide is…', o:[
      ['Reduced',1,'Correct. Loss of oxygen is reduction.'],
      ['Oxidised',0,'Oxidation is gain of oxygen.'],
      ['Neutralised',0,'Neutralisation is acid + base.']]},
    {k:'r', points:['Reactivity series: K, Na, Ca, Mg, Al, (C), Zn, Fe, (H), Cu, Ag, Au','More reactive metals form positive ions more easily','A more reactive metal displaces a less reactive one','Oxidation: gain O / lose e⁻; reduction: lose O / gain e⁻'],
      tip:'Learn the order with a mnemonic, including carbon and hydrogen.'}
  ],
  design:{obj:'Use the reactivity series to predict displacement reactions and identify oxidation and reduction.', mis:['Any metal can displace any other','Oxidation always involves oxygen'], dec:['Carbon and hydrogen are placed in the series now, ready for extraction and electrolysis']}
});

addLesson({
  id:'chem-extraction', subject:'chemistry', topic:4, title:'Extracting metals', emoji:'⛏️', mins:8,
  spec:'Topic 4: Extracting metals and equilibria',
  terms:{'ore':'A rock containing enough of a metal compound to make extracting it worthwhile.','bioleaching':'Using bacteria to extract metals from low-grade ores (Higher).','phytoextraction':'Using plants to absorb metal compounds from the soil; the plants are burned and the metal extracted from the ash (Higher).'},
  steps:[
    {k:'p', cap:'Most metals are found as compounds in rocks.', vis:{t:'emoji',v:'🪨⛏️🔩'}, lines:[
      {w:'k',t:'An [[ore]] is a rock with enough metal compound to be worth extracting. Very unreactive metals, like gold, are found as the pure metal.'}]},
    {k:'p', cap:'The method depends on reactivity', vis:{t:'table',head:['Metal','Method'],rows:[['more reactive than carbon (e.g. aluminium)','electrolysis'],['less reactive than carbon (e.g. iron, zinc, copper)','heat with carbon (reduction)'],['very unreactive (e.g. gold)','found native: no extraction needed']]}, lines:[
      {w:'z',t:'So the reactivity series decides the method.'}]},
    {k:'p', cap:'Reduction with carbon', vis:{t:'eq',l:['iron oxide','carbon'],r:['iron','carbon dioxide'],over:'heat'}, lines:[
      {w:'k',t:'Carbon takes the oxygen away from the metal oxide. The metal oxide is reduced.'}]},
    {k:'p', cap:'Aluminium by electrolysis', vis:{t:'cards',items:[['⚡','Electrolysis','of molten aluminium oxide, dissolved in cryolite'],['💸','Expensive','needs lots of electricity to melt and split it']]}, lines:[
      {w:'k',t:'Aluminium is more reactive than carbon, so carbon can’t reduce it.'}]},
    {k:'c', q:'Why is aluminium extracted by electrolysis, not by heating with carbon?', o:[
      ['Aluminium is more reactive than carbon',1,'Correct.'],
      ['Aluminium is found as a pure metal',0,'It is found in compounds, in an ore.'],
      ['Electrolysis is cheaper',0,'Electrolysis is expensive.']]},
    {k:'p', cap:'Biological methods (Higher)', vis:{t:'cards',items:[['🦠','[[Bioleaching]]','bacteria release metal from low-grade ores'],['🌱','[[Phytoextraction]]','plants absorb metal; burn them, collect from ash']]}, lines:[
      {w:'k',t:'Slow, but good for low-grade ores and less damage to the environment than mining.'}]},
    {k:'c', q:'Which metal could be extracted by heating its oxide with carbon?', o:[
      ['Zinc',1,'Correct. Zinc is less reactive than carbon.'],
      ['Potassium',0,'Potassium is too reactive.'],
      ['Magnesium',0,'Magnesium is more reactive than carbon.']]},
    {k:'r', points:['Ores contain metal compounds; gold is found native','Less reactive than carbon: reduce with carbon','More reactive than carbon: electrolysis (expensive)','Higher: bioleaching and phytoextraction for low-grade ores'],
      tip:'Explain the method using the metal’s position relative to carbon.'}
  ],
  design:{obj:'Explain how metals are extracted depending on their reactivity.', mis:['All metals are extracted by electrolysis','Carbon can reduce any metal oxide'], dec:['A decision table links the reactivity series to the method']}
});

addLesson({
  id:'chem-lca', subject:'chemistry', topic:4, title:'Recycling and life-cycle assessment', emoji:'♻️', mins:6,
  spec:'Topic 4: Extracting metals and equilibria',
  terms:{'life-cycle assessment':'An assessment of the environmental impact of a product at every stage of its life.','recycling':'Processing used materials so they can be used again.'},
  steps:[
    {k:'p', cap:'Recycling a can saves energy and resources.', vis:{t:'emoji',v:'🥫♻️'}, lines:[
      {w:'k',t:'Metal ores are finite. [[Recycling]] saves ores, energy and landfill space.'}]},
    {k:'p', cap:'Recycling: pros and cons', vis:{t:'table',head:['Advantages','Disadvantages'],rows:[['saves finite ores','collecting and sorting costs money'],['uses less energy than extraction','transport uses fuel'],['less mining and landfill','some materials are hard to separate']]}, lines:[
      {w:'z',t:'So it’s usually better, but not free.'}]},
    {k:'p', cap:'Life-cycle assessment', vis:{t:'tl',items:[['1','Getting the raw materials'],['2','Manufacturing and packaging'],['3','Using the product'],['4','Disposal at the end of its life']]}, lines:[
      {w:'k',t:'A [[life-cycle assessment]] looks at energy, resources and pollution at every stage.'}]},
    {k:'c', q:'Which is NOT a stage of a life-cycle assessment?', o:[
      ['Advertising the product',1,'Correct. LCA covers raw materials, manufacture, use and disposal.'],
      ['Disposal',0,'Disposal is a stage.'],
      ['Extracting raw materials',0,'That is the first stage.']]},
    {k:'c', q:'Why does recycling aluminium save energy?', o:[
      ['It avoids extracting it from its ore by electrolysis',1,'Correct.'],
      ['Recycled aluminium is lighter',0,'Its mass is the same.'],
      ['Aluminium doesn’t need melting',0,'It is melted, but that uses far less energy than extraction.']]},
    {k:'r', points:['Recycling saves finite resources, energy and landfill','LCA stages: raw materials, manufacture, use, disposal','LCAs can involve judgements, so they can be biased'],
      tip:'Compare two products stage by stage when given LCA data.'}
  ],
  design:{obj:'Evaluate recycling and use life-cycle assessments.', mis:['Recycling uses no energy','LCAs are always objective'], dec:['LCA stages shown as a timeline of a product’s life']}
});

addLesson({
  id:'chem-equilibrium', subject:'chemistry', topic:4, title:'Reversible reactions and equilibrium', emoji:'⇄', mins:8,
  spec:'Topic 4: Extracting metals and equilibria',
  terms:{'reversible reaction':'A reaction where the products can react to form the reactants again.','dynamic equilibrium':'When the forward and backward reactions happen at the same rate, so concentrations stay constant.','closed system':'A system where nothing can get in or out.'},
  steps:[
    {k:'p', cap:'Some reactions can go backwards.', vis:{t:'eq',l:['ammonium chloride'],r:['ammonia','hydrogen chloride'],over:'heat',arrow:'⇌',sub:'Heating breaks it down; cooling makes it re-form.'}, lines:[
      {w:'k',t:'A [[reversible reaction]] is shown with ⇌.'}]},
    {k:'p', cap:'Dynamic equilibrium', vis:{t:'cards',items:[['↔️','Both directions','forward and backward reactions keep happening'],['⚖️','Same rate','so amounts don’t change'],['🔒','Needs','a [[closed system]]']]}, lines:[
      {w:'k',t:'At [[dynamic equilibrium]], the forward and backward reactions happen at the same rate.'},
      {w:'z',t:'Like walking up a down escalator at the same speed: moving, but staying in place.'}]},
    {k:'c', q:'At dynamic equilibrium…', o:[
      ['the forward and backward reactions have the same rate',1,'Correct.'],
      ['both reactions have stopped',0,'They keep going; that’s why it’s “dynamic”.'],
      ['there are equal amounts of reactants and products',0,'The amounts are constant, but not necessarily equal.']]},
    {k:'p', cap:'The Haber process', vis:{t:'eq',l:['nitrogen','hydrogen'],r:['ammonia'],arrow:'⇌',sub:'N₂ + 3H₂ ⇌ 2NH₃ · about 450 °C, 200 atmospheres, iron catalyst'}, lines:[
      {w:'k',t:'Ammonia is made this way for fertilisers. Nitrogen comes from the air; hydrogen from natural gas.'}]},
    {k:'p', cap:'Shifting the equilibrium (Higher)', vis:{t:'table',head:['Change','Effect'],rows:[['raise pressure','shifts towards fewer gas molecules'],['raise temperature','shifts in the endothermic direction'],['add more reactant','shifts towards products']]}, lines:[
      {w:'k',t:'In the Haber process there are 4 gas molecules on the left and 2 on the right, so high pressure gives more ammonia.'}]},
    {k:'c', q:'In N₂ + 3H₂ ⇌ 2NH₃, what does increasing pressure do?', o:[
      ['Increases the yield of ammonia',1,'Correct. The right side has fewer gas molecules.'],
      ['Decreases the yield of ammonia',0,'Pressure favours the side with fewer molecules: the right.'],
      ['Has no effect',0,'The number of gas molecules is different on each side.']]},
    {k:'r', points:['Reversible reactions use ⇌','Dynamic equilibrium: equal rates, constant amounts, closed system','Haber: N₂ + 3H₂ ⇌ 2NH₃; 450 °C, 200 atm, iron catalyst','Higher: pressure favours fewer gas molecules; heat favours the endothermic direction'],
      tip:'Count gas molecules on each side before answering pressure questions.'}
  ],
  design:{obj:'Describe reversible reactions, dynamic equilibrium and the Haber process.', mis:['Reactions stop at equilibrium','Equilibrium means equal amounts'], dec:['The escalator analogy explains “dynamic”']}
});

/* ===================== TOPIC 5 ===================== */

addLesson({
  id:'chem-transition', subject:'chemistry', topic:5, title:'Transition metals, alloys and corrosion', emoji:'🔩', mins:9,
  spec:'Topic 5: Separate chemistry 1',
  terms:{'transition metals':'Metals in the central block of the periodic table, e.g. iron, copper.','alloy':'A mixture of a metal with other elements, usually harder than the pure metal.','corrosion':'The gradual destruction of a metal by reacting with substances in its environment.','sacrificial protection':'Attaching a more reactive metal that corrodes instead of the metal being protected.','galvanising':'Coating iron with zinc to protect it from rusting.'},
  steps:[
    {k:'p', cap:'Transition metals', vis:{t:'cards',items:[['🌡️','High melting points','except mercury'],['🧱','High density',''],['🎨','Coloured compounds','e.g. blue copper sulfate'],['⚙️','Catalysts','e.g. iron in the Haber process']]}, lines:[
      {w:'k',t:'[[Transition metals]] are in the middle block of the periodic table.'}]},
    {k:'p', cap:'Rusting', vis:{t:'cards',items:[['💧','Needs water',''],['🌬️','Needs oxygen',''],['🟤','Rust','hydrated iron(III) oxide']]}, lines:[
      {w:'k',t:'Rusting is the [[corrosion]] of iron. It needs both water and oxygen.'},
      {w:'z',t:'So a nail in dry air, or in boiled water with oil on top, won’t rust.'}]},
    {k:'p', cap:'Stopping rust', vis:{t:'table',head:['Method','How it works'],rows:[['Barrier','paint, oil or plastic keeps water and oxygen away'],['[[Galvanising]]','a zinc coating: a barrier AND sacrificial'],['[[Sacrificial protection]]','a more reactive metal corrodes instead'],['Electroplating','a thin layer of another metal, using electrolysis']]}, lines:[
      {w:'k',t:'Zinc is more reactive than iron, so it is oxidised first, even if the coating is scratched.'}]},
    {k:'c', q:'Why does zinc protect iron even when scratched?', o:[
      ['Zinc is more reactive, so it corrodes instead of the iron',1,'Correct: sacrificial protection.'],
      ['Zinc is less reactive than iron',0,'If it were less reactive, iron would corrode first.'],
      ['Zinc makes iron waterproof',0,'Once scratched, water can reach the iron, but zinc still corrodes first.']]},
    {k:'p', cap:'Alloys', vis:{t:'table',head:['Alloy','Made of','Used for'],rows:[['Steel','iron + carbon','buildings, cars'],['Brass','copper + zinc','musical instruments, fittings'],['Aluminium alloys','aluminium + other metals','aircraft'],['Gold alloys','gold + copper or silver','jewellery (24 carat = pure gold)']]}, lines:[
      {w:'k',t:'An [[alloy]] is harder because different-sized atoms disrupt the layers, so they can’t slide as easily.'}]},
    {k:'c', q:'Why are alloys harder than pure metals?', o:[
      ['Different-sized atoms stop the layers sliding easily',1,'Correct.'],
      ['Alloys contain no metal',0,'Alloys are mostly metal.'],
      ['Alloys have stronger ionic bonds',0,'Metals have metallic bonding, not ionic bonding.']]},
    {k:'r', points:['Transition metals: high melting point and density, coloured compounds, catalysts','Rusting needs water and oxygen','Prevention: barriers, galvanising, sacrificial protection, electroplating','Alloys are harder: different-sized atoms disrupt layers'],
      tip:'Explain sacrificial protection using reactivity: the more reactive metal is oxidised first.'}
  ],
  design:{obj:'Describe transition metals, prevent corrosion and explain the properties of alloys.', mis:['Rust only needs water','Alloys are compounds'], dec:['Rust prevention links back to the reactivity series']}
});

addLesson({
  id:'chem-quantitative', subject:'chemistry', topic:5, title:'Yield, atom economy and titration', emoji:'📐', mins:10,
  spec:'Topic 5: Separate chemistry 1 (quantitative analysis)',
  terms:{'percentage yield':'Actual yield ÷ theoretical yield × 100.','atom economy':'The percentage of the mass of reactants that ends up in the useful product.','titration':'A method to find exactly how much of one solution reacts with a known volume of another.','molar volume':'At room temperature and pressure, one mole of any gas takes up 24 dm³ (Higher).'},
  steps:[
    {k:'p', cap:'Zara expected 10 g of product. She got 8 g.', vis:{t:'code',v:'percentage yield = actual ÷ theoretical × 100\n\n= 8 ÷ 10 × 100 = 80%'}, lines:[
      {w:'k',t:'[[Percentage yield]] compares what you got with the maximum possible.'},
      {w:'z',t:'Why not 100%?'},
      {w:'k',t:'Some product is lost when transferring or filtering, the reaction may be reversible, or side reactions happen.'}]},
    {k:'c', q:'Theoretical yield is 20 g; actual yield is 15 g. What is the percentage yield?', o:[
      ['75%',1,'Correct: 15 ÷ 20 × 100.'],
      ['133%',0,'That’s theoretical ÷ actual. Yield can’t be over 100%.'],
      ['5%',0,'Divide, then multiply by 100.']]},
    {k:'p', cap:'Atom economy', vis:{t:'code',v:'atom economy = Mr of useful product ÷ total Mr of reactants × 100\n\nCaCO₃ → CaO + CO₂  (want CaO)\n= 56 ÷ 100 × 100 = 56%'}, lines:[
      {w:'k',t:'[[Atom economy]] shows how much of the reactants ends up in the useful product. High atom economy means less waste.'}]},
    {k:'p', cap:'Titration', vis:{t:'tl',items:[['1','Measure a known volume of alkali with a pipette into a flask; add indicator.'],['2','Add acid from a burette until the indicator just changes colour.'],['3','Record the volume; repeat until results are concordant (within 0.10 cm³).']]}, lines:[
      {w:'k',t:'A [[titration]] measures exactly how much acid neutralises the alkali. Higher: use it to calculate concentration in mol dm⁻³.'}]},
    {k:'p', cap:'Gas volumes (Higher)', vis:{t:'code',v:'volume of gas (dm³) = moles × 24\n\n0.5 mol of CO₂ at room temperature → 0.5 × 24 = 12 dm³'}, lines:[
      {w:'k',t:'The [[molar volume]] of any gas at room temperature and pressure is 24 dm³.'}]},
    {k:'c', q:'Why is high atom economy better for industry?', o:[
      ['Less waste and better use of resources',1,'Correct.'],
      ['The reaction is faster',0,'Atom economy isn’t about speed.'],
      ['The yield is always 100%',0,'Yield and atom economy are different measures.']]},
    {k:'r', points:['% yield = actual ÷ theoretical × 100','Yields are below 100% because of losses, reversible and side reactions','Atom economy = Mr useful product ÷ total Mr reactants × 100','Titration: pipette, burette, indicator, concordant results','Higher: 1 mol of gas = 24 dm³ at RTP'],
      tip:'Don’t confuse yield (what you actually got) with atom economy (what the equation allows).'}
  ],
  design:{obj:'Calculate percentage yield and atom economy, and describe titration.', mis:['Yield and atom economy are the same','Yield can be above 100%'], dec:['Each calculation has its formula and a worked example together']}
});

addLesson({
  id:'chem-haber', subject:'chemistry', topic:5, title:'Dynamic equilibria and fertilisers', emoji:'🏭', mins:7,
  spec:'Topic 5: Separate chemistry 1',
  terms:{'compromise conditions':'Conditions chosen to balance a good yield, a fast rate and reasonable cost.','fertiliser':'A substance added to soil to give plants the elements they need, such as nitrogen, phosphorus and potassium.'},
  steps:[
    {k:'p', cap:'Why 450 °C and 200 atmospheres?', vis:{t:'table',head:['Condition','Effect on yield','Effect on rate','Drawback'],rows:[['High pressure','higher (fewer gas molecules on the right)','faster','expensive, dangerous equipment'],['Low temperature','higher (forward reaction is exothermic)','too slow',''],['Iron catalyst','no effect','faster','']]}, lines:[
      {w:'k',t:'Haber conditions are [[compromise conditions]]: a reasonable yield, made quickly enough, at a sensible cost.'}]},
    {k:'c', q:'Why isn’t a very low temperature used, even though it gives a higher yield?', o:[
      ['The rate would be far too slow',1,'Correct.'],
      ['The catalyst would melt',0,'Low temperatures don’t melt catalysts.'],
      ['Ammonia would explode',0,'That isn’t the reason.']]},
    {k:'p', cap:'Making fertilisers', vis:{t:'cards',items:[['🌾','Fertilisers','supply nitrogen, phosphorus and potassium'],['🧪','From ammonia','ammonium nitrate, ammonium sulfate']]}, lines:[
      {w:'k',t:'Ammonia from the Haber process is used to make nitrogen [[fertiliser|fertilisers]].'}]},
    {k:'p', cap:'Lab vs industry: ammonium sulfate', vis:{t:'table',head:['','Lab','Industry'],rows:[['Scale','small batch, by titration','huge, continuous'],['Starting materials','bought ammonia and sulfuric acid','made from raw materials'],['Steps','few','many']]}, lines:[
      {w:'z',t:'Same chemistry, very different scale.'}]},
    {k:'c', q:'Which three elements do fertilisers mainly supply?', o:[
      ['Nitrogen, phosphorus, potassium',1,'Correct: NPK.'],
      ['Nitrogen, oxygen, carbon',0,'Plants get carbon and oxygen from air and water.'],
      ['Sodium, chlorine, iron',0,'These are not the main fertiliser elements.']]},
    {k:'r', points:['Haber conditions are a compromise between yield, rate and cost','High pressure: more ammonia but costly; low temperature: more ammonia but slow','Ammonia → ammonium nitrate and sulfate fertilisers (NPK)','Lab and industrial production differ in scale and steps'],
      tip:'For “explain the conditions” questions, cover yield, rate and cost for each one.'}
  ],
  design:{obj:'Explain the choice of conditions in the Haber process and how fertilisers are made.', mis:['Higher temperature always gives more product','Catalysts increase yield'], dec:['A four-column table shows the trade-offs directly']}
});

addLesson({
  id:'chem-cells', subject:'chemistry', topic:5, title:'Chemical cells and fuel cells', emoji:'🔋', mins:6,
  spec:'Topic 5: Separate chemistry 1',
  terms:{'chemical cell':'A device that produces a voltage from a chemical reaction until a reactant is used up.','fuel cell':'A cell that produces electricity from a fuel (e.g. hydrogen) and oxygen, as long as they are supplied.'},
  steps:[
    {k:'p', cap:'Why do batteries go flat?', vis:{t:'emoji',v:'🔋➡️🪫'}, lines:[
      {w:'k',t:'A [[chemical cell]] makes a voltage from a reaction. When a reactant runs out, the voltage stops.'}]},
    {k:'p', cap:'Hydrogen fuel cells', vis:{t:'eq',l:['hydrogen','oxygen'],r:['water'],sub:'produces electricity; the only product is water'}, lines:[
      {w:'k',t:'A [[fuel cell]] keeps working as long as hydrogen and oxygen are supplied.'}]},
    {k:'p', cap:'Good idea?', vis:{t:'table',head:['Advantages','Disadvantages'],rows:[['only product is water','hydrogen is hard to store safely'],['efficient','making hydrogen often uses fossil fuels'],['no recharging; just refuel','few refuelling stations']]}, lines:[
      {w:'z',t:'Clean at the car, but maybe not where the hydrogen is made.'}]},
    {k:'c', q:'What is the only product of a hydrogen fuel cell?', o:[
      ['Water',1,'Correct.'],
      ['Carbon dioxide',0,'There’s no carbon in the reactants.'],
      ['Hydrogen',0,'Hydrogen is the fuel, not the product.']]},
    {k:'c', q:'Why does a chemical cell eventually stop working?', o:[
      ['One of its reactants is used up',1,'Correct.'],
      ['The water inside freezes',0,'That isn’t the general reason.'],
      ['The voltage gets bigger',0,'The voltage falls, not rises.']]},
    {k:'r', points:['Chemical cells give a voltage until a reactant runs out','Hydrogen fuel cell: hydrogen + oxygen → water','Advantages: clean, efficient; disadvantages: storage, how hydrogen is made'],
      tip:'Always consider where the hydrogen comes from when evaluating fuel cells.'}
  ],
  design:{obj:'Describe chemical cells and evaluate hydrogen fuel cells.', mis:['Fuel cells need recharging','Hydrogen fuel cells are always zero-carbon'], dec:['Starts with a flat battery, a common experience']}
});

/* ===================== TOPIC 6 ===================== */

addLesson({
  id:'chem-group1', subject:'chemistry', topic:6, title:'Group 1: the alkali metals', emoji:'💥', mins:7,
  spec:'Topic 6: Groups in the periodic table',
  terms:{'alkali metals':'The elements in group 1: lithium, sodium, potassium and below.','metal hydroxide':'A compound formed when an alkali metal reacts with water; it dissolves to make an alkaline solution.'},
  steps:[
    {k:'p', cap:'Kept under oil, cut with a knife!', vis:{t:'emoji',v:'🔪🧈💥'}, lines:[
      {w:'k',t:'The [[alkali metals]] are soft, have low density and react quickly with air and water.'}]},
    {k:'p', cap:'Reaction with water', vis:{t:'eq',l:['sodium','water'],r:['sodium hydroxide','hydrogen'],sub:'2Na + 2H₂O → 2NaOH + H₂'}, lines:[
      {w:'k',t:'They form a [[metal hydroxide]] (an alkali) and hydrogen gas.'}]},
    {k:'p', cap:'Down the group', vis:{t:'table',head:['Metal','In water'],rows:[['Lithium','fizzes steadily'],['Sodium','fizzes fast, melts into a ball, moves around'],['Potassium','fizzes violently, lilac flame']]}, lines:[
      {w:'k',t:'Reactivity increases down the group.'}]},
    {k:'p', cap:'Why more reactive down the group?', vis:{t:'cards',items:[['🔵','One outer electron','lost to form a 1+ ion'],['📏','Further away','more shells, outer electron further from the nucleus'],['🪶','Weaker attraction','so it’s lost more easily']]}, lines:[
      {w:'z',t:'So rubidium and caesium would be even more violent.'}]},
    {k:'c', q:'Why is potassium more reactive than sodium?', o:[
      ['Its outer electron is further from the nucleus, so it is lost more easily',1,'Correct.'],
      ['It has more outer electrons',0,'All group 1 metals have one outer electron.'],
      ['It is heavier',0,'Mass isn’t the reason; distance and attraction are.']]},
    {k:'c', q:'What gas is made when lithium reacts with water?', o:[
      ['Hydrogen',1,'Correct.'],
      ['Oxygen',0,'Oxygen isn’t produced.'],
      ['Carbon dioxide',0,'There is no carbon in the reactants.']]},
    {k:'r', points:['Group 1: soft, low density, one outer electron','metal + water → metal hydroxide + hydrogen','Reactivity increases down the group','Outer electron further from nucleus → lost more easily'],
      tip:'Explain trends with electron arrangement, not just “it gets bigger”.'}
  ],
  design:{obj:'Describe the reactions of group 1 metals with water and explain the trend in reactivity.', mis:['Lower group 1 metals have more outer electrons','Group 1 metals are hard'], dec:['Observations come before the explanation']}
});

addLesson({
  id:'chem-group7', subject:'chemistry', topic:6, title:'Group 7: the halogens', emoji:'🟢', mins:8,
  spec:'Topic 6: Groups in the periodic table',
  terms:{'halogens':'The elements in group 7, e.g. fluorine, chlorine, bromine, iodine.','diatomic':'Made of molecules containing two atoms, e.g. Cl₂.','halide':'A negative ion of a halogen, e.g. chloride Cl⁻.'},
  steps:[
    {k:'p', cap:'Four very different-looking elements', vis:{t:'table',head:['Halogen','At room temperature'],rows:[['Fluorine','pale yellow gas'],['Chlorine','green gas'],['Bromine','red-brown liquid'],['Iodine','dark grey solid (purple vapour)']]}, lines:[
      {w:'k',t:'The [[halogens]] are [[diatomic]] non-metals: Cl₂, Br₂, I₂. Melting and boiling points increase down the group.'}]},
    {k:'p', cap:'Reactivity decreases down the group', vis:{t:'cards',items:[['7️⃣','Seven outer electrons','gain one to form a 1− ion'],['📏','Further down','outer shell further from the nucleus'],['🧲','Weaker attraction','so harder to gain an electron']]}, lines:[
      {w:'z',t:'The opposite trend to group 1!'}]},
    {k:'p', cap:'Displacement', vis:{t:'eq',l:['chlorine','potassium bromide'],r:['potassium chloride','bromine'],sub:'The solution turns orange as bromine forms.'}, lines:[
      {w:'k',t:'A more reactive halogen displaces a less reactive one from its [[halide]].'}]},
    {k:'c', q:'Which mixture would react?', o:[
      ['chlorine + sodium iodide',1,'Correct. Chlorine is more reactive than iodine.'],
      ['iodine + sodium chloride',0,'Iodine is less reactive than chlorine.'],
      ['bromine + potassium chloride',0,'Bromine is less reactive than chlorine.']]},
    {k:'p', cap:'Other reactions', vis:{t:'cards',items:[['🔩','With metals','metal halides, e.g. sodium chloride'],['💨','With hydrogen','hydrogen halides, which dissolve to form acids'],['🧪','Test for chlorine','bleaches damp blue litmus paper (it turns red, then white)']]}, lines:[
      {w:'k',t:'Hydrogen chloride gas dissolves in water to make hydrochloric acid.'}]},
    {k:'c', q:'Why does reactivity decrease down group 7?', o:[
      ['The outer shell is further from the nucleus, so gaining an electron is harder',1,'Correct.'],
      ['They have fewer outer electrons',0,'All halogens have 7 outer electrons.'],
      ['They become metals',0,'They are all non-metals.']]},
    {k:'r', points:['Halogens: diatomic; colours and states change down the group','Melting/boiling points increase down the group','Reactivity decreases down the group','More reactive halogen displaces a less reactive one','Chlorine test: bleaches damp litmus'],
      tip:'Compare group 1 (lose an electron) and group 7 (gain an electron) to explain opposite trends.'}
  ],
  design:{obj:'Describe the properties and reactions of the halogens and explain their trend in reactivity.', mis:['Halogens get more reactive down the group','Iodine is a liquid'], dec:['Explicit contrast with group 1 trend']}
});

addLesson({
  id:'chem-group0', subject:'chemistry', topic:6, title:'Group 0: the noble gases', emoji:'🎈', mins:5,
  spec:'Topic 6: Groups in the periodic table',
  terms:{'noble gases':'The elements in group 0: helium, neon, argon and below. Very unreactive.','inert':'Very unreactive.','monatomic':'Existing as single atoms.'},
  steps:[
    {k:'p', cap:'The quiet group', vis:{t:'cards',items:[['🎈','Helium','2 outer electrons'],['💡','Neon','8 outer electrons'],['🔦','Argon','8 outer electrons']]}, lines:[
      {w:'k',t:'The [[noble gases]] have full outer shells, so they are very unreactive and exist as single atoms: they’re [[monatomic]].'}]},
    {k:'p', cap:'Uses come from properties', vis:{t:'table',head:['Gas','Use','Property'],rows:[['Helium','balloons, airships','low density, non-flammable'],['Argon','filament lamps, welding','[[inert]]: stops metal reacting'],['Neon','advertising signs','glows when electricity passes through']]}, lines:[
      {w:'z',t:'Helium balloons float and can’t catch fire. Much safer than hydrogen!'}]},
    {k:'p', cap:'Trend', vis:{t:'cards',items:[['⬇️','Boiling point','increases down the group'],['⚖️','Density','increases down the group']]}, lines:[
      {w:'k',t:'Bigger atoms have stronger forces between them, so boiling points rise.'}]},
    {k:'c', q:'Why are noble gases so unreactive?', o:[
      ['They have full outer shells',1,'Correct.'],
      ['They are very dense',0,'Density doesn’t explain reactivity.'],
      ['They are diatomic',0,'They are monatomic.']]},
    {k:'c', q:'Why is argon used inside filament lamps?', o:[
      ['It is inert, so the hot filament doesn’t react',1,'Correct.'],
      ['It glows bright red',0,'That isn’t the reason argon is used.'],
      ['It is less dense than air',0,'Argon is denser than air; that isn’t the reason.']]},
    {k:'r', points:['Full outer shells → very unreactive, monatomic','Helium: low density, non-flammable; argon: inert; neon: glows','Boiling point and density increase down the group'],
      tip:'Always link a use to the property that makes it suitable.'}
  ],
  design:{obj:'Explain the properties, trends and uses of the noble gases.', mis:['Noble gases are diatomic','Helium is used because it’s reactive'], dec:['Use–property table makes the link explicit']}
});
