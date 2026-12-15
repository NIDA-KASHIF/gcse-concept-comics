/* Chemistry 1CH0: Topic 7 (Rates and energy), Topic 8 (Fuels and Earth science), Topic 9 (Separate chemistry 2) */

/* ===================== TOPIC 7 ===================== */

addLesson({
  id:'chem-rates', subject:'chemistry', topic:7, title:'Rates of reaction', emoji:'⏱️', mins:9,
  spec:'Topic 7: Rates of reaction and energy changes',
  terms:{'rate of reaction':'How quickly reactants are used up or products are made.','collision theory':'Particles must collide with enough energy (the activation energy) to react.','activation energy':'The minimum energy particles need to react when they collide.','surface area':'The area of a solid exposed to other reactants; powder has a bigger surface area than lumps.'},
  steps:[
    {k:'p', cap:'Fireworks are fast. Rusting is slow.', vis:{t:'emoji',v:'🎆⚡ vs 🔩🐢'}, lines:[
      {w:'k',t:'The [[rate of reaction]] is how fast reactants turn into products.'}]},
    {k:'p', cap:'Collision theory', vis:{t:'cards',items:[['💥','Collide','particles must hit each other'],['⚡','With enough energy','at least the activation energy'],['📈','More successful collisions per second','faster reaction']]}, lines:[
      {w:'k',t:'[[Collision theory]]: a reaction only happens when particles collide with at least the [[activation energy]].'}]},
    {k:'p', cap:'Four ways to speed it up', vis:{t:'table',head:['Change','Why it’s faster'],rows:[['Higher temperature','particles move faster: more frequent collisions, and more have enough energy'],['Higher concentration (or pressure for gases)','more particles in the same space: more frequent collisions'],['Larger [[surface area]] (powder)','more particles exposed: more frequent collisions'],['Catalyst','lowers the activation energy']]}, lines:[
      {w:'z',t:'Temperature is special: it increases both how often AND how hard they collide.'}]},
    {k:'c', q:'Why does powdered marble react faster with acid than marble chips?', o:[
      ['Larger surface area, so more frequent collisions',1,'Correct.'],
      ['Powder particles have more energy',0,'The particles have the same energy; more are exposed.'],
      ['Powder is a catalyst',0,'The powder is a reactant, not a catalyst.']]},
    {k:'p', cap:'Measuring rate', vis:{t:'cards',items:[['💨','Gas syringe','volume of gas over time'],['⚖️','Balance','mass lost as gas escapes'],['❌','Disappearing cross','time for a precipitate to hide a cross (sodium thiosulfate + acid)']]}, lines:[
      {w:'k',t:'Rate = amount of product formed ÷ time. On a graph, a steeper line means a faster rate.'}]},
    {k:'c', q:'On a graph of gas volume against time, the line levels off. What does this show?', o:[
      ['The reaction has finished',1,'Correct. A reactant has been used up.'],
      ['The reaction is speeding up',0,'A steeper line would show speeding up.'],
      ['More gas is being made',0,'A flat line means no more gas is made.']]},
    {k:'r', points:['Particles must collide with at least the activation energy','Faster with: higher temperature, concentration or pressure, surface area, a catalyst','Measure with gas volume, mass loss or a disappearing cross','Steeper graph = faster rate; flat = finished'],
      tip:'Always say “more frequent collisions”, not just “more collisions”.'}
  ],
  design:{obj:'Use collision theory to explain factors affecting rate and describe ways to measure rate.', mis:['Higher concentration gives particles more energy','More collisions in total means faster (rather than more per second)'], dec:['One table pairs each factor with its collision explanation']}
});

addLesson({
  id:'chem-catalysts', subject:'chemistry', topic:7, title:'Catalysts', emoji:'🏃', mins:6,
  spec:'Topic 7: Rates of reaction and energy changes',
  terms:{'catalyst':'A substance that speeds up a reaction without being used up, by providing a route with lower activation energy.','enzymes':'Biological catalysts.','reaction profile':'A diagram showing the energy of reactants and products and the activation energy.'},
  steps:[
    {k:'p', cap:'A shortcut over the mountain', vis:{t:'emoji',v:'⛰️➡️🚇'}, lines:[
      {w:'k',t:'A [[catalyst]] gives the reaction a different route that needs less energy, like a tunnel through a mountain.'}]},
    {k:'p', cap:'What a catalyst does', vis:{t:'cards',items:[['⬇️','Lowers activation energy','more collisions are successful'],['♻️','Not used up','same mass at the end'],['🎯','Specific','different reactions need different catalysts']]}, lines:[
      {w:'z',t:'So you only need a little, and you can reuse it.'}]},
    {k:'p', cap:'Reading a reaction profile', vis:{t:'cards',items:[['⛰️','Hump','the activation energy'],['🏃','With catalyst','a lower hump'],['↕️','Products level','the same with or without a catalyst']]}, lines:[
      {w:'k',t:'On a [[reaction profile]], a catalyst makes the hump lower, but doesn’t change the energy of the reactants or products.'}]},
    {k:'c', q:'How does a catalyst speed up a reaction?', o:[
      ['It provides a route with lower activation energy',1,'Correct.'],
      ['It gives particles more energy',0,'It lowers the energy needed instead.'],
      ['It is used up quickly',0,'Catalysts are not used up.']]},
    {k:'p', cap:'Catalysts in life and industry', vis:{t:'cards',items:[['🧬','Enzymes','biological catalysts, e.g. amylase'],['🏭','Iron','in the Haber process'],['🚗','Catalytic converters','clean car exhaust']]}, lines:[
      {w:'k',t:'[[Enzymes]] are catalysts made by living things.'}]},
    {k:'c', q:'What happens to the mass of a catalyst during a reaction?', o:[
      ['It stays the same',1,'Correct. It isn’t used up.'],
      ['It decreases',0,'Catalysts are not used up.'],
      ['It increases',0,'It doesn’t gain mass.']]},
    {k:'r', points:['Catalysts lower the activation energy by giving another route','They are not used up','Reaction profile: lower hump, same reactant and product energies','Enzymes are biological catalysts'],
      tip:'Draw both humps on the same reaction profile and label the activation energies.'}
  ],
  design:{obj:'Explain how catalysts work and show their effect on a reaction profile.', mis:['Catalysts give particles more energy','Catalysts change the products'], dec:['The tunnel analogy makes “lower activation energy” concrete']}
});

addLesson({
  id:'chem-energy', subject:'chemistry', topic:7, title:'Exothermic and endothermic reactions', emoji:'🌡️', mins:8,
  spec:'Topic 7: Rates of reaction and energy changes',
  terms:{'exothermic':'A reaction that transfers energy to the surroundings, so the temperature rises.','endothermic':'A reaction that takes in energy from the surroundings, so the temperature falls.','bond energy':'The energy needed to break one mole of a particular bond (Higher).'},
  steps:[
    {k:'p', cap:'Hand warmers get hot. Sports ice packs get cold.', vis:{t:'emoji',v:'🔥🧤 vs 🧊🩹'}, lines:[
      {w:'k',t:'Some reactions give out energy; others take it in.'}]},
    {k:'p', cap:'Two types', vis:{t:'table',head:['','Exothermic','Endothermic'],rows:[['Energy','given out to surroundings','taken in from surroundings'],['Temperature','rises','falls'],['Examples','combustion, neutralisation, respiration','thermal decomposition, dissolving ammonium salts, photosynthesis']]}, lines:[
      {w:'k',t:'[[Exothermic]] reactions heat things up; [[endothermic]] ones cool things down.'}]},
    {k:'c', q:'The temperature falls during a reaction. It is…', o:[
      ['Endothermic',1,'Correct. Energy is taken in from the surroundings.'],
      ['Exothermic',0,'Exothermic reactions make the temperature rise.'],
      ['A catalyst',0,'A catalyst is a substance, not a type of reaction.']]},
    {k:'p', cap:'Bonds: break and make', vis:{t:'cards',items:[['🔨','Breaking bonds','takes in energy (endothermic)'],['🔗','Making bonds','gives out energy (exothermic)']]}, lines:[
      {w:'k',t:'If making new bonds gives out more energy than breaking old ones took in, the reaction is exothermic.'}]},
    {k:'p', cap:'Bond energy calculation (Higher)', vis:{t:'code',v:'H₂ + Cl₂ → 2HCl\n(H–H 436, Cl–Cl 242, H–Cl 431 kJ/mol)\n\nbreaking:  436 + 242   = 678\nmaking:    2 × 431     = 862\nchange = 678 − 862 = −184 kJ/mol (exothermic)'}, lines:[
      {w:'k',t:'Energy change = energy to break bonds − energy released making bonds. Negative means exothermic.'}]},
    {k:'c', q:'Which process releases energy?', o:[
      ['Making bonds',1,'Correct.'],
      ['Breaking bonds',0,'Breaking bonds needs energy.'],
      ['Both',0,'Only making bonds releases energy.']]},
    {k:'r', points:['Exothermic: energy out, temperature rises','Endothermic: energy in, temperature falls','Breaking bonds takes in energy; making bonds gives out energy','Higher: ΔH = bonds broken − bonds made'],
      tip:'Watch the sign: negative ΔH = exothermic.'}
  ],
  design:{obj:'Distinguish exothermic and endothermic reactions and explain them using bond energies.', mis:['Breaking bonds releases energy','Endothermic reactions are always slow'], dec:['Everyday products open the lesson']}
});

/* ===================== TOPIC 8 ===================== */

addLesson({
  id:'chem-crude', subject:'chemistry', topic:8, title:'Crude oil and fractional distillation', emoji:'🛢️', mins:8,
  spec:'Topic 8: Fuels and Earth science',
  terms:{'crude oil':'A finite mixture of hydrocarbons, formed over millions of years from ancient sea creatures.','hydrocarbon':'A compound containing only hydrogen and carbon.','fraction':'A group of hydrocarbons with similar boiling points, collected together.','cracking':'Breaking long-chain hydrocarbons into shorter, more useful ones.','homologous series':'A family of compounds with the same general formula and similar chemical properties.'},
  steps:[
    {k:'p', cap:'A thick black liquid that runs the world', vis:{t:'emoji',v:'🛢️⛽✈️'}, lines:[
      {w:'k',t:'[[Crude oil]] is a mixture of [[hydrocarbon|hydrocarbons]]. It’s finite: it will run out.'}]},
    {k:'p', cap:'Fractional distillation', vis:{t:'tl',items:[['1','Crude oil is heated until most of it turns to vapour.'],['2','Vapour rises up a column that is hot at the bottom and cool at the top.'],['3','Each substance condenses where the temperature drops below its boiling point.'],['4','[[Fraction|Fractions]] are collected at different heights.']]}, lines:[
      {w:'z',t:'Small molecules go all the way to the top; big ones condense near the bottom.'}]},
    {k:'p', cap:'The fractions', vis:{t:'table',head:['Fraction (top to bottom)','Use'],rows:[['gases','heating, cooking'],['petrol','cars'],['kerosene','aircraft fuel'],['diesel oil','lorries, trains'],['fuel oil','ships, power stations'],['bitumen','roads, roofs']]}, lines:[
      {w:'k',t:'Lower down: longer chains, higher boiling points, thicker (more viscous), harder to ignite.'}]},
    {k:'c', q:'Which fraction has the longest molecules?', o:[
      ['Bitumen',1,'Correct. It is collected at the bottom.'],
      ['Gases',0,'Gases have the shortest molecules.'],
      ['Petrol',0,'Petrol molecules are short.']]},
    {k:'p', cap:'Cracking', vis:{t:'eq',l:['long-chain alkane'],r:['shorter alkane','alkene'],over:'heat + catalyst'}, lines:[
      {w:'k',t:'There’s more long-chain oil than people need, and not enough petrol. [[Cracking]] breaks long chains into useful shorter ones, plus alkenes for making plastics.'}]},
    {k:'c', q:'Why is cracking needed?', o:[
      ['To meet demand for shorter-chain fuels like petrol',1,'Correct.'],
      ['To make crude oil thicker',0,'Cracking makes smaller molecules.'],
      ['To remove sulfur',0,'That isn’t the purpose of cracking.']]},
    {k:'r', points:['Crude oil: finite mixture of hydrocarbons (mostly alkanes, a [[homologous series]])','Fractional distillation separates by boiling point','Fractions: gases, petrol, kerosene, diesel oil, fuel oil, bitumen','Down the column: longer chains, higher boiling point, more viscous','Cracking: long chains → shorter alkanes + alkenes'],
      tip:'Learn the six fractions in order, with one use each.'}
  ],
  design:{obj:'Describe how crude oil is separated and why cracking is needed.', mis:['Crude oil is a compound','Fractions are pure substances'], dec:['Column trends are given after the fractions table']}
});

addLesson({
  id:'chem-combustion', subject:'chemistry', topic:8, title:'Combustion and pollutants', emoji:'🚗', mins:7,
  spec:'Topic 8: Fuels and Earth science',
  terms:{'complete combustion':'Burning with plenty of oxygen, producing carbon dioxide and water.','incomplete combustion':'Burning with too little oxygen, producing carbon monoxide and/or soot.','carbon monoxide':'A toxic, colourless, odourless gas that stops blood carrying oxygen.','acid rain':'Rain made acidic by sulfur dioxide (and nitrogen oxides) dissolving in it.'},
  steps:[
    {k:'p', cap:'Burning fuels', vis:{t:'eq',l:['hydrocarbon','oxygen'],r:['carbon dioxide','water'],sub:'complete combustion: plenty of oxygen'}, lines:[
      {w:'k',t:'[[Complete combustion]] releases the most energy and makes carbon dioxide and water.'}]},
    {k:'p', cap:'Not enough oxygen', vis:{t:'cards',items:[['☠️','Carbon monoxide','toxic: binds to haemoglobin so blood carries less oxygen'],['⚫','Soot (carbon)','blackens buildings; causes breathing problems']]}, lines:[
      {w:'k',t:'[[Incomplete combustion]] makes [[carbon monoxide]] and soot.'},
      {w:'z',t:'That’s why homes need carbon monoxide alarms. You can’t see or smell it.'}]},
    {k:'c', q:'Why is carbon monoxide dangerous?', o:[
      ['It reduces the blood’s ability to carry oxygen',1,'Correct.'],
      ['It causes acid rain',0,'Sulfur dioxide causes acid rain.'],
      ['It is a greenhouse gas that cools the Earth',0,'That isn’t its danger.']]},
    {k:'p', cap:'More pollutants', vis:{t:'table',head:['Pollutant','From','Problem'],rows:[['Sulfur dioxide','sulfur impurities in fuel','[[acid rain]]'],['Nitrogen oxides','nitrogen and oxygen reacting in hot engines','acid rain, breathing problems'],['Carbon dioxide','all combustion','climate change']]}, lines:[
      {w:'k',t:'Acid rain damages buildings, trees and lakes.'}]},
    {k:'p', cap:'Hydrogen as a fuel', vis:{t:'table',head:['Advantages','Disadvantages'],rows:[['only product is water','hard to store'],['releases lots of energy','often made using fossil fuels']]}, lines:[
      {w:'z',t:'Same debate as fuel cells!'}]},
    {k:'c', q:'Where do nitrogen oxides come from in car engines?', o:[
      ['Nitrogen and oxygen from the air react at high temperatures',1,'Correct.'],
      ['Nitrogen in petrol',0,'They come from nitrogen in the air.'],
      ['Incomplete combustion',0,'Incomplete combustion makes carbon monoxide and soot.']]},
    {k:'r', points:['Complete combustion → CO₂ + H₂O','Incomplete → carbon monoxide (toxic) and soot','Sulfur dioxide and nitrogen oxides → acid rain','Hydrogen fuel: clean but hard to store'],
      tip:'Learn where each pollutant comes from AND the problem it causes.'}
  ],
  design:{obj:'Compare complete and incomplete combustion and describe pollutants from fuels.', mis:['Nitrogen oxides come from the fuel','Carbon monoxide causes acid rain'], dec:['Each pollutant is a row: source and problem together']}
});

addLesson({
  id:'chem-atmosphere', subject:'chemistry', topic:8, title:'The atmosphere and climate change', emoji:'🌎', mins:8,
  spec:'Topic 8: Fuels and Earth science',
  terms:{'greenhouse effect':'Gases in the atmosphere absorb heat radiated from the Earth, keeping it warm.','greenhouse gas':'A gas that absorbs heat radiation, e.g. carbon dioxide, methane, water vapour.','climate change':'Long-term changes in the Earth’s climate, including global warming.','carbon footprint':'The total amount of greenhouse gases released by an activity or product.'},
  steps:[
    {k:'p', cap:'Earth’s early atmosphere', vis:{t:'tl',items:[['Early Earth','volcanoes released mostly carbon dioxide and water vapour; little or no oxygen'],['Oceans form','water vapour condensed as the Earth cooled'],['CO₂ falls','dissolved in oceans and locked into sedimentary rocks'],['Oxygen rises','photosynthesis by early plants and algae']]}, lines:[
      {w:'k',t:'The atmosphere has changed hugely over billions of years.'}]},
    {k:'p', cap:'Today’s atmosphere (approx.)', vis:{t:'table',head:['Gas','Percentage'],rows:[['nitrogen','78%'],['oxygen','21%'],['argon','0.9%'],['carbon dioxide','0.04%']]}, lines:[
      {w:'z',t:'Test for oxygen: it relights a glowing splint.'}]},
    {k:'p', cap:'The greenhouse effect', vis:{t:'tl',items:[['1','Sunlight warms the Earth’s surface.'],['2','The Earth radiates heat.'],['3','[[Greenhouse gas|Greenhouse gases]] absorb some of it and re-radiate it.'],['4','This keeps the Earth warm enough for life.']]}, lines:[
      {w:'k',t:'The [[greenhouse effect]] is natural and needed. The problem is that humans are making it stronger.'}]},
    {k:'c', q:'Which is a greenhouse gas?', o:[
      ['Methane',1,'Correct.'],
      ['Nitrogen',0,'Nitrogen does not absorb heat radiation in this way.'],
      ['Argon',0,'Argon is not a greenhouse gas.']]},
    {k:'p', cap:'Human activity', vis:{t:'cards',items:[['🏭','Burning fossil fuels','more CO₂'],['🌳','Deforestation','fewer trees to absorb CO₂'],['🐄','Farming','cattle and rice fields release methane']]}, lines:[
      {w:'k',t:'Most scientists agree this extra greenhouse gas is causing [[climate change]]: rising temperatures, sea levels and extreme weather.'},
      {w:'z',t:'And we can lower our [[carbon footprint]] with renewable energy, efficiency and planting trees.'}]},
    {k:'c', q:'How did oxygen first build up in the atmosphere?', o:[
      ['Photosynthesis by early plants and algae',1,'Correct.'],
      ['Volcanoes',0,'Volcanoes released mostly carbon dioxide and water vapour.'],
      ['Oceans released it',0,'Oceans absorbed carbon dioxide.']]},
    {k:'r', points:['Early atmosphere: mostly CO₂ and water vapour from volcanoes','CO₂ fell (oceans, rocks); O₂ rose (photosynthesis)','Now: ~78% N₂, ~21% O₂, ~0.9% Ar, ~0.04% CO₂','Greenhouse gases: CO₂, methane, water vapour','Human activity strengthens the greenhouse effect → climate change'],
      tip:'Explain uncertainty too: historical data is less accurate, and climate models are complex.'}
  ],
  design:{obj:'Describe how the atmosphere developed and explain the greenhouse effect and climate change.', mis:['The greenhouse effect is entirely bad','The early atmosphere was like today’s'], dec:['A timeline links the history to today’s composition']}
});

/* ===================== TOPIC 9 ===================== */

addLesson({
  id:'chem-ion-tests', subject:'chemistry', topic:9, title:'Tests for ions', emoji:'🧫', mins:9,
  spec:'Topic 9: Separate chemistry 2 (qualitative analysis)',
  terms:{'flame test':'Identifying metal ions by the colour they make in a flame.','precipitate':'An insoluble solid formed when two solutions react.','flame photometry':'An instrumental method that measures the wavelengths and intensity of light from a flame to identify and measure metal ions.'},
  steps:[
    {k:'p', cap:'Chemical detective work', vis:{t:'emoji',v:'🕵️🧪'}, lines:[
      {w:'k',t:'Every ion has a test with a result you can see.'}]},
    {k:'p', cap:'Flame tests (metal ions)', vis:{t:'table',head:['Ion','Flame colour'],rows:[['Lithium Li⁺','crimson red'],['Sodium Na⁺','yellow'],['Potassium K⁺','lilac'],['Calcium Ca²⁺','orange-red'],['Copper Cu²⁺','blue-green']]}, lines:[
      {w:'k',t:'A [[flame test]] uses a clean nichrome wire loop. A mixture of ions can hide colours.'}]},
    {k:'p', cap:'Sodium hydroxide test (metal ions)', vis:{t:'table',head:['Ion','Precipitate'],rows:[['Copper Cu²⁺','blue'],['Iron(II) Fe²⁺','green'],['Iron(III) Fe³⁺','orange-brown'],['Aluminium Al³⁺','white, dissolves in excess'],['Calcium Ca²⁺','white, stays in excess'],['Ammonium NH₄⁺','(warm) ammonia gas turns damp red litmus blue']]}, lines:[
      {w:'z',t:'Excess sodium hydroxide tells aluminium and calcium apart.'}]},
    {k:'c', q:'Adding sodium hydroxide gives a green precipitate. Which ion is present?', o:[
      ['Iron(II)',1,'Correct.'],
      ['Iron(III)',0,'Iron(III) gives orange-brown.'],
      ['Copper',0,'Copper gives blue.']]},
    {k:'p', cap:'Tests for negative ions', vis:{t:'table',head:['Ion','Test','Positive result'],rows:[['Carbonate','add dilute acid; bubble gas through limewater','limewater turns milky'],['Sulfate','add dilute HCl, then barium chloride','white precipitate'],['Chloride','add dilute nitric acid, then silver nitrate','white precipitate'],['Bromide','same as chloride','cream precipitate'],['Iodide','same as chloride','yellow precipitate']]}, lines:[
      {w:'k',t:'Acid is added first to remove carbonate ions, which would give a false result.'}]},
    {k:'c', q:'Silver nitrate gives a yellow precipitate. Which ion is present?', o:[
      ['Iodide',1,'Correct.'],
      ['Chloride',0,'Chloride gives white.'],
      ['Bromide',0,'Bromide gives cream.']]},
    {k:'p', cap:'Instrumental methods', vis:{t:'cards',items:[['📊','[[Flame photometry]]','identifies ions and measures how much is present'],['✅','Advantages','fast, accurate, sensitive (works with tiny amounts)']]}, lines:[
      {w:'k',t:'Machines can identify and measure ions more accurately than our eyes.'}]},
    {k:'r', points:['Flame tests: Li crimson, Na yellow, K lilac, Ca orange-red, Cu blue-green','NaOH: Cu²⁺ blue, Fe²⁺ green, Fe³⁺ orange-brown, Al³⁺ white (dissolves), Ca²⁺ white','Ammonium: NaOH + warm → ammonia turns damp red litmus blue','Carbonate: acid → CO₂; sulfate: BaCl₂ white; halides: AgNO₃ white/cream/yellow','Flame photometry: fast, accurate, sensitive'],
      tip:'Give the reagent AND the result. “Add barium chloride” alone gets no marks without “white precipitate”.'}
  ],
  design:{obj:'Identify positive and negative ions using chemical tests and describe instrumental methods.', mis:['Bromide gives a yellow precipitate','No acid is needed before the sulfate test'], dec:['Reference tables are grouped by test type for revision']}
});

addLesson({
  id:'chem-hydrocarbons', subject:'chemistry', topic:9, title:'Alkanes and alkenes', emoji:'⛽', mins:7,
  spec:'Topic 9: Separate chemistry 2',
  terms:{'alkane':'A saturated hydrocarbon with only single C–C bonds; general formula CₙH₂ₙ₊₂.','alkene':'An unsaturated hydrocarbon with a C=C double bond; general formula CₙH₂ₙ.','saturated':'Containing only single bonds between carbon atoms.','unsaturated':'Containing at least one C=C double bond.'},
  steps:[
    {k:'p', cap:'Two families of hydrocarbons', vis:{t:'table',head:['','Alkanes','Alkenes'],rows:[['Bonds','single only: [[saturated]]','one C=C double bond: [[unsaturated]]'],['General formula','CₙH₂ₙ₊₂','CₙH₂ₙ'],['Examples','methane, ethane, propane, butane','ethene, propene, butene']]}, lines:[
      {w:'k',t:'[[Alkane|Alkanes]] and [[alkene|alkenes]] are both homologous series.'}]},
    {k:'p', cap:'Naming', vis:{t:'table',head:['Carbons','Alkane','Alkene'],rows:[['1','methane CH₄','–'],['2','ethane C₂H₆','ethene C₂H₄'],['3','propane C₃H₈','propene C₃H₆'],['4','butane C₄H₁₀','butene C₄H₈']]}, lines:[
      {w:'z',t:'Meth, eth, prop, but: “Monkeys Eat Peanut Butter”.'}]},
    {k:'c', q:'What is the formula of the alkane with 5 carbon atoms?', o:[
      ['C₅H₁₂',1,'Correct: CₙH₂ₙ₊₂ with n = 5.'],
      ['C₅H₁₀',0,'That fits the alkene formula CₙH₂ₙ.'],
      ['C₅H₅',0,'Use the general formula CₙH₂ₙ₊₂.']]},
    {k:'p', cap:'Testing for alkenes', vis:{t:'cards',items:[['🟠','Bromine water','orange'],['⚪','+ alkene','turns colourless'],['🟠','+ alkane','stays orange']]}, lines:[
      {w:'k',t:'Bromine adds across the C=C double bond. Alkanes have no double bond, so nothing happens.'}]},
    {k:'c', q:'What happens when bromine water is added to an alkene?', o:[
      ['It turns from orange to colourless',1,'Correct.'],
      ['It turns from colourless to orange',0,'Bromine water starts orange.'],
      ['Nothing happens',0,'That’s what happens with an alkane.']]},
    {k:'r', points:['Alkanes: single bonds, saturated, CₙH₂ₙ₊₂','Alkenes: C=C, unsaturated, CₙH₂ₙ','Names: meth-, eth-, prop-, but-','Bromine water: orange → colourless with alkenes'],
      tip:'Draw displayed formulas carefully: every carbon makes exactly 4 bonds.'}
  ],
  design:{obj:'Compare alkanes and alkenes and describe the bromine water test.', mis:['Alkanes decolourise bromine water','Saturated means wet'], dec:['A naming table shows both series side by side']}
});

addLesson({
  id:'chem-alcohols', subject:'chemistry', topic:9, title:'Alcohols and carboxylic acids', emoji:'🍶', mins:7,
  spec:'Topic 9: Separate chemistry 2',
  terms:{'alcohol':'An organic compound containing the –OH functional group.','carboxylic acid':'An organic compound containing the –COOH functional group.','fermentation':'Using yeast to convert sugar into ethanol and carbon dioxide, without oxygen.','functional group':'The group of atoms that gives a family of compounds its reactions.'},
  steps:[
    {k:'p', cap:'Alcohols', vis:{t:'table',head:['Name','Formula'],rows:[['methanol','CH₃OH'],['ethanol','C₂H₅OH'],['propanol','C₃H₇OH'],['butanol','C₄H₉OH']]}, lines:[
      {w:'k',t:'[[Alcohol|Alcohols]] contain the –OH [[functional group]].'}]},
    {k:'p', cap:'Making ethanol by fermentation', vis:{t:'eq',l:['glucose'],r:['ethanol','carbon dioxide'],over:'yeast',sub:'about 30 °C, no oxygen; then fractional distillation to concentrate the ethanol'}, lines:[
      {w:'k',t:'[[Fermentation]] stops when the ethanol level gets too high for the yeast.'},
      {w:'z',t:'Too hot and the yeast enzymes denature. Biology again!'}]},
    {k:'c', q:'Why must fermentation happen without oxygen?', o:[
      ['With oxygen, yeast respires aerobically and doesn’t make ethanol',1,'Correct.'],
      ['Oxygen would make the ethanol explode',0,'That isn’t the reason.'],
      ['Yeast is killed by oxygen',0,'Yeast survives in oxygen, but makes CO₂ and water instead.']]},
    {k:'p', cap:'Carboxylic acids', vis:{t:'table',head:['Name','Formula'],rows:[['methanoic acid','HCOOH'],['ethanoic acid (in vinegar)','CH₃COOH'],['propanoic acid','C₂H₅COOH'],['butanoic acid','C₃H₇COOH']]}, lines:[
      {w:'k',t:'[[Carboxylic acid|Carboxylic acids]] contain –COOH. They are weak acids and form when alcohols are oxidised.'}]},
    {k:'c', q:'Which functional group is in all carboxylic acids?', o:[
      ['–COOH',1,'Correct.'],
      ['–OH only',0,'That is the alcohol group.'],
      ['C=C',0,'That is the alkene group.']]},
    {k:'r', points:['Alcohols: –OH (methanol, ethanol, propanol, butanol)','Fermentation: glucose → ethanol + CO₂ (yeast, ~30 °C, no oxygen)','Fractional distillation concentrates ethanol','Carboxylic acids: –COOH; weak acids; from oxidising alcohols'],
      tip:'Learn the first four of each series; names follow the same meth/eth/prop/but pattern.'}
  ],
  design:{obj:'Describe alcohols and carboxylic acids and how ethanol is made by fermentation.', mis:['Ethanoic acid is a strong acid','Fermentation needs oxygen'], dec:['Links fermentation back to Biology (enzymes, respiration)']}
});

addLesson({
  id:'chem-polymers', subject:'chemistry', topic:9, title:'Polymers', emoji:'🧵', mins:8,
  spec:'Topic 9: Separate chemistry 2',
  terms:{'polymer':'A very long molecule made from many small repeating units called monomers.','monomer':'A small molecule that joins with others to make a polymer.','addition polymerisation':'Alkene monomers join when their C=C double bonds open up.','condensation polymerisation':'Monomers join and a small molecule, usually water, is lost (Higher).','biodegradable':'Can be broken down by microorganisms.'},
  steps:[
    {k:'p', cap:'Plastic bags, nylon, DNA: all polymers!', vis:{t:'emoji',v:'🛍️🧦🧬'}, lines:[
      {w:'k',t:'A [[polymer]] is a huge molecule made of many [[monomer|monomers]] joined in a chain.'}]},
    {k:'p', cap:'Addition polymerisation', vis:{t:'eq',l:['many ethene'],r:['poly(ethene)'],sub:'The C=C double bonds open, and the monomers join into a long chain.'}, lines:[
      {w:'k',t:'In [[addition polymerisation]], alkene monomers join. Nothing else is made.'}]},
    {k:'p', cap:'Polymers and their uses', vis:{t:'table',head:['Polymer','Property','Use'],rows:[['poly(ethene)','flexible, cheap','bags, bottles'],['poly(propene)','strong, tough','crates, ropes'],['poly(chloroethene) PVC','tough, durable','window frames, pipes'],['PTFE','non-stick, slippery','pan coatings']]}, lines:[
      {w:'z',t:'Each polymer’s properties suit its use.'}]},
    {k:'c', q:'Which monomer makes poly(propene)?', o:[
      ['Propene',1,'Correct.'],
      ['Propane',0,'Propane is an alkane; it has no C=C double bond.'],
      ['Ethene',0,'Ethene makes poly(ethene).']]},
    {k:'p', cap:'Condensation polymers and natural polymers', vis:{t:'cards',items:[['💧','Condensation (Higher)','e.g. polyesters: water lost each time monomers join'],['🧬','DNA','made of nucleotides'],['🥩','Proteins','made of amino acids'],['🍞','Starch, cellulose','made of glucose']]}, lines:[
      {w:'k',t:'In [[condensation polymerisation]], a small molecule like water is lost each time two monomers join.'}]},
    {k:'p', cap:'The plastic problem', vis:{t:'table',head:['Option','Problem'],rows:[['Landfill','most polymers are not [[biodegradable]]'],['Burning','releases toxic gases and CO₂'],['Recycling','plastics must be sorted; costs energy']]}, lines:[
      {w:'z',t:'Every option has a downside. Using less is best.'}]},
    {k:'c', q:'Why do many plastics cause landfill problems?', o:[
      ['They are not biodegradable',1,'Correct.'],
      ['They are too heavy',0,'Weight isn’t the main issue.'],
      ['They dissolve in rain',0,'Most plastics don’t dissolve.']]},
    {k:'r', points:['Polymers: long chains of monomers','Addition polymerisation: alkene C=C bonds open; nothing else made','Higher: condensation polymerisation loses a small molecule (water)','Natural polymers: DNA, proteins, starch, cellulose','Disposal: landfill, burning, recycling all have problems'],
      tip:'To draw an addition polymer, take the monomer, turn C=C into C–C, add bonds out of each side and brackets with n.'}
  ],
  design:{obj:'Describe addition and condensation polymerisation, natural polymers and polymer disposal.', mis:['Propane makes poly(propene)','All polymers are man-made'], dec:['Natural polymers link to Biology']}
});

addLesson({
  id:'chem-nano', subject:'chemistry', topic:9, title:'Materials and nanoparticles', emoji:'🔬', mins:6,
  spec:'Topic 9: Separate chemistry 2',
  terms:{'nanoparticle':'A particle between 1 and 100 nanometres across.','composite':'A material made of two or more materials combined, with better properties than each alone.','ceramic':'A hard, brittle material such as glass, clay or porcelain.'},
  steps:[
    {k:'p', cap:'Choosing the right material', vis:{t:'table',head:['Material','Properties','Example'],rows:[['Metals','strong, malleable, conduct','steel beams'],['[[Ceramic|Ceramics]]','hard, brittle, insulate, heat resistant','plates, bricks'],['Polymers','light, flexible, insulate','plastic bottles'],['[[Composite|Composites]]','combine properties','carbon fibre, reinforced concrete']]}, lines:[
      {w:'k',t:'Engineers pick materials by their properties, cost and how long they need to last.'}]},
    {k:'c', q:'Why is a ceramic used for a cooking dish?', o:[
      ['It is heat resistant and hard',1,'Correct.'],
      ['It conducts electricity well',0,'Ceramics are insulators.'],
      ['It is flexible',0,'Ceramics are brittle, not flexible.']]},
    {k:'p', cap:'Nanoparticles', vis:{t:'cards',items:[['📏','1–100 nm','a few hundred atoms'],['🔍','Huge surface area to volume ratio','so they can behave very differently'],['☀️','Uses','sunscreens, catalysts, antibacterial dressings']]}, lines:[
      {w:'k',t:'[[Nanoparticle|Nanoparticles]] are tiny, and their huge surface area makes them very good catalysts.'}]},
    {k:'p', cap:'Are they safe?', vis:{t:'cards',items:[['❓','Unknown effects','they may enter the body and cells'],['🌍','Environment','hard to remove once released']]}, lines:[
      {w:'z',t:'Useful, but we don’t know all the long-term risks yet.'}]},
    {k:'c', q:'Why are nanoparticles good catalysts?', o:[
      ['They have a very large surface area to volume ratio',1,'Correct.'],
      ['They are heavier than normal particles',0,'They are tiny, not heavy.'],
      ['They are always made of gold',0,'They can be made of many substances.']]},
    {k:'r', points:['Metals, ceramics, polymers and composites have different properties','Choose materials by properties, cost and durability','Nanoparticles: 1–100 nm; huge surface area to volume ratio','Uses: sunscreen, catalysts; risks are not fully known'],
      tip:'Link a material’s use directly to a named property.'}
  ],
  design:{obj:'Compare materials and evaluate the uses and risks of nanoparticles.', mis:['Nanoparticles are just small pieces with the same properties','Ceramics are flexible'], dec:['Ends with an evaluation of uncertain risks']}
});
