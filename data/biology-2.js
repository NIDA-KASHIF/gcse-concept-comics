/* Biology 1BI0: Topic 4 (Natural selection and GM), Topic 5 (Health and disease), Topic 6 (Plants; photosynthesis is in biology.js) */

/* ===================== TOPIC 4 ===================== */

addLesson({
  id:'bio-evolution', subject:'biology', topic:4, title:'Evolution by natural selection', emoji:'🦒', mins:9,
  spec:'Topic 4: Natural selection and genetic modification',
  terms:{
    'evolution':'The gradual change in the inherited characteristics of a population over time.',
    'natural selection':'The process where individuals best adapted to their environment are more likely to survive, reproduce and pass on their alleles.',
    'adaptation':'A feature that helps an organism survive in its environment.',
    'antibiotic resistance':'When bacteria are no longer killed by an antibiotic.'
  },
  steps:[
    {k:'p', cap:'Darwin visited the Galápagos Islands in 1835.', vis:{t:'emoji',v:'🐦🏝️🔍'}, lines:[
      {w:'k',t:'He noticed finches on different islands had different beaks, each suited to the food there.'},
      {w:'z',t:'So the birds changed to fit their islands?'},
      {w:'k',t:'Not on purpose. Nature “selected” them. That’s [[natural selection]].'}]},
    {k:'p', cap:'Natural selection, step by step', vis:{t:'tl',items:[['1','There is variation in a population, caused by mutations.'],['2','There is competition for food, mates and space, and there are predators and disease.'],['3','Individuals with useful characteristics are more likely to survive.'],['4','They reproduce and pass on their alleles.'],['5','Over many generations, the useful alleles become more common.']]}, lines:[
      {w:'k',t:'Over a long time this causes [[evolution]].', s:'The ones that fit best survive and have babies. Their genes spread over time.'}]},
    {k:'c', q:'Why do individuals with a helpful characteristic become more common over time?', o:[
      ['They decide to change',0,'Organisms can’t choose their alleles.'],
      ['They are more likely to survive and pass on their alleles',1,'Correct.'],
      ['Their bodies change during their lifetime and they pass that on',0,'Changes during a lifetime are not inherited.']]},
    {k:'p', cap:'Evolution you can watch', vis:{t:'tl',items:[['1','A random mutation makes one bacterium resistant to an antibiotic.'],['2','The antibiotic kills the other bacteria.'],['3','The resistant one survives and reproduces quickly.'],['4','Soon the population is resistant, e.g. MRSA.']]}, lines:[
      {w:'k',t:'[[Antibiotic resistance]] is evidence for natural selection happening right now.'},
      {w:'z',t:'That’s why doctors say finish the course and don’t use antibiotics for colds.'}]},
    {k:'p', cap:'Darwin and Wallace', vis:{t:'cards',items:[['📗','Darwin','published On the Origin of Species, 1859'],['🦋','Wallace','came up with the same idea independently']]}, lines:[
      {w:'k',t:'Many people objected at first, because the idea challenged religious beliefs and there was little evidence yet about how features were inherited.'}]},
    {k:'c', q:'Why is antibiotic resistance good evidence for evolution?', o:[
      ['It happens quickly enough to observe',1,'Correct. Bacteria reproduce very fast.'],
      ['Bacteria choose to become resistant',0,'Resistance comes from random mutations.'],
      ['Antibiotics cause the bacteria to grow bigger',0,'Size isn’t the change; resistance is.']]},
    {k:'r', points:['Variation → competition → survival of the best adapted → reproduction → alleles passed on','Over many generations this causes evolution','Antibiotic resistance is evidence of natural selection','Darwin and Wallace developed the theory'],
      tip:'Use the words “mutation”, “survive”, “reproduce” and “pass on alleles” in every natural selection answer.'}
  ],
  design:{obj:'Explain natural selection and evolution, using antibiotic resistance as evidence.', mis:['Organisms choose to adapt','Changes during a lifetime are inherited'], dec:['Two timelines with the same shape: theory, then a real example']}
});

addLesson({
  id:'bio-human-evolution', subject:'biology', topic:4, title:'Evidence for human evolution', emoji:'🦴', mins:7,
  spec:'Topic 4: Natural selection and genetic modification (human evolution)',
  terms:{'fossil':'The preserved remains or traces of an organism from millions of years ago.','hominid':'A member of the group that includes humans and their extinct ancestors.','stratigraphy':'Dating objects by the rock layer they are found in: deeper layers are usually older.'},
  steps:[
    {k:'p', cap:'Scientists dig for clues in East Africa.', vis:{t:'emoji',v:'⛏️🦴🌍'}, lines:[
      {w:'k',t:'[[Fossil|Fossils]] of human ancestors show how humans evolved over millions of years.'}]},
    {k:'p', cap:'Three famous fossils', vis:{t:'table',head:['Fossil','Age','Clues'],rows:[['Ardi','4.4 million years','long arms; feet could grasp; may have walked upright'],['Lucy','3.2 million years','walked upright; brain still small'],['Turkana Boy (Leakey team)','1.6 million years','tall, built like a modern human; bigger brain']]}, lines:[
      {w:'z',t:'Over time: more upright walking and bigger brains.'}]},
    {k:'c', q:'Which is the oldest of these fossils?', o:[
      ['Lucy',0,'Lucy is 3.2 million years old.'],
      ['Ardi',1,'Correct: 4.4 million years.'],
      ['Turkana Boy',0,'Turkana Boy is 1.6 million years old.']]},
    {k:'p', cap:'Stone tools', vis:{t:'cards',items:[['🪨','Older tools','simple, made by hitting stones together'],['🔪','Newer tools','more complex and carefully shaped'],['📏','Dating','[[stratigraphy]]: deeper layers are usually older']]}, lines:[
      {w:'k',t:'More complex tools suggest larger brains and better skills.'}]},
    {k:'c', q:'How can scientists estimate the age of stone tools?', o:[
      ['By the rock layer they’re found in',1,'Correct: that’s stratigraphy.'],
      ['By their colour',0,'Colour doesn’t show age.'],
      ['By how sharp they are',0,'Sharpness depends on the tool, not its age.']]},
    {k:'r', points:['Ardi (4.4 mya), Lucy (3.2 mya), Turkana Boy (1.6 mya)','Trend: more upright walking, bigger brains','Stone tools became more complex','Stratigraphy dates finds by rock layer'],
      tip:'Learn the three fossils with their ages in order.'}
  ],
  design:{obj:'Describe fossil and stone-tool evidence for human evolution.', mis:['Humans evolved from modern apes','Deeper layers are younger'], dec:['A single table lets students see the trends across fossils']}
});

addLesson({
  id:'bio-classification', subject:'biology', topic:4, title:'Classification', emoji:'🗂️', mins:6,
  spec:'Topic 4: Natural selection and genetic modification (classification)',
  terms:{'classification':'Sorting living things into groups based on their similarities.','three-domain system':'A classification system based on genetic analysis: Archaea, Bacteria and Eukarya.','binomial name':'A two-part scientific name: genus then species, e.g. Homo sapiens.'},
  steps:[
    {k:'p', cap:'There are millions of species. How do we keep track?', vis:{t:'emoji',v:'🐸🍄🌳🦠'}, lines:[
      {w:'k',t:'Scientists sort living things into groups. That’s [[classification]].'}]},
    {k:'p', cap:'The five kingdoms', vis:{t:'cards',items:[['🐾','Animals',''],['🌿','Plants',''],['🍄','Fungi',''],['🦠','Protists',''],['🔬','Prokaryotes','']]}, lines:[
      {w:'k',t:'Linnaeus’s system grouped organisms by the features you could see.'}]},
    {k:'p', cap:'Three domains', vis:{t:'cards',items:[['🌋','Archaea','primitive bacteria, often in extreme places'],['🦠','Bacteria','true bacteria'],['🧫','Eukarya','animals, plants, fungi, protists']]}, lines:[
      {w:'k',t:'In 1990, Carl Woese proposed the [[three-domain system]], based on genetic analysis. It showed Archaea are very different from other bacteria.'},
      {w:'z',t:'So new technology changed how we classify life.'}]},
    {k:'c', q:'Why was the three-domain system introduced?', o:[
      ['New genetic evidence showed some groups were more different than they looked',1,'Correct.'],
      ['Scientists found new animals',0,'New animals fit into existing groups.'],
      ['Linnaeus changed his mind',0,'Linnaeus lived in the 1700s; Woese proposed domains in 1990.']]},
    {k:'p', cap:'Scientific names', vis:{t:'cards',items:[['🧑','Homo sapiens','genus: Homo, species: sapiens'],['🐺','Canis lupus','the grey wolf']]}, lines:[
      {w:'k',t:'Every species has a two-part [[binomial name]], so scientists everywhere know exactly which one is meant.'}]},
    {k:'r', points:['Five kingdoms: animals, plants, fungi, protists, prokaryotes','Three domains (Woese): Archaea, Bacteria, Eukarya','Genetic analysis led to the change','Binomial names: genus + species'],
      tip:'Explain WHY classification changes: new evidence from new technology.'}
  ],
  design:{obj:'Describe classification systems and why they have changed.', mis:['Classification never changes','Archaea are a type of eukaryote'], dec:['Systems shown in historical order']}
});

addLesson({
  id:'bio-gm', subject:'biology', topic:4, title:'Selective breeding and genetic engineering', emoji:'🌽', mins:8,
  spec:'Topic 4: Natural selection and genetic modification',
  terms:{'selective breeding':'Humans choosing parents with useful characteristics to breed, over many generations.','genetic engineering':'Changing an organism’s genome, often by inserting a gene from another organism.','gm':'Genetically modified: an organism whose genes have been changed by genetic engineering.'},
  steps:[
    {k:'p', cap:'Wild cabbage became broccoli, cauliflower and kale.', vis:{t:'emoji',v:'🥬➡️🥦'}, lines:[
      {w:'k',t:'Farmers did that over centuries, with [[selective breeding]].'}]},
    {k:'p', cap:'Selective breeding', vis:{t:'tl',items:[['1','Choose parents with the characteristic you want.'],['2','Breed them together.'],['3','Choose the best offspring and breed them.'],['4','Repeat over many generations.']]}, lines:[
      {w:'z',t:'Like making cows that give more milk.'},
      {w:'k',t:'But it reduces variation, so a new disease could affect them all. Inbreeding can also cause health problems.'}]},
    {k:'p', cap:'Genetic engineering', vis:{t:'cards',items:[['💉','Insulin','the human insulin gene is put into bacteria, which make insulin'],['🐛','Pest-resistant crops','crops make a toxin that kills insects'],['🌾','Herbicide-resistant crops','spray weeds without harming the crop']]}, lines:[
      {w:'k',t:'[[Genetic engineering]] moves a gene from one organism into another, much faster than breeding.'}]},
    {k:'p', cap:'How a gene is moved (Higher)', vis:{t:'tl',items:[['Cut','Restriction enzymes cut out the gene, leaving sticky ends.'],['Open','The same enzymes cut open a plasmid (the vector).'],['Join','Ligase joins the gene into the plasmid.'],['Insert','The plasmid is put into a bacterium, which makes the protein.']]}, lines:[
      {w:'z',t:'Restriction enzymes cut, ligase joins.'}]},
    {k:'c', q:'What is a risk of selective breeding?', o:[
      ['Less variation, so a disease could affect the whole population',1,'Correct.'],
      ['It is much faster than genetic engineering',0,'It is slower, and speed isn’t a risk.'],
      ['It produces new species instantly',0,'It works over many generations.']]},
    {k:'p', cap:'Is GM a good idea?', vis:{t:'table',head:['Benefits','Concerns'],rows:[['higher yields, more food','genes could spread to wild plants'],['less pesticide used','long-term effects not fully known'],['medicines like insulin','some people think it’s unnatural']]}, lines:[
      {w:'k',t:'[[GM]] has big benefits, but people disagree about the risks.'}]},
    {k:'c', q:'In genetic engineering, which enzyme joins the gene into the plasmid?', o:[
      ['Restriction enzyme',0,'Restriction enzymes cut DNA.'],
      ['Ligase',1,'Correct.'],
      ['Amylase',0,'Amylase digests starch.']]},
    {k:'r', points:['Selective breeding: choose parents, breed, repeat over many generations','Risk: less variation, inbreeding','Genetic engineering: insert a gene from another organism','Higher: restriction enzymes cut, ligase joins, plasmid vector','GM benefits vs concerns'],
      tip:'“Evaluate” questions need benefits, risks and a judgement.'}
  ],
  design:{obj:'Compare selective breeding and genetic engineering and evaluate their use.', mis:['Selective breeding changes genes directly','GM always means unsafe'], dec:['The Higher-tier method is separated into its own panel']}
});

/* ===================== TOPIC 5 ===================== */

addLesson({
  id:'bio-health', subject:'biology', topic:5, title:'Health and non-communicable disease', emoji:'❤️', mins:8,
  spec:'Topic 5: Health, disease and the development of medicines',
  terms:{
    'health':'A state of complete physical, mental and social well-being, and not merely the absence of disease (WHO).',
    'communicable disease':'A disease that can spread from person to person, caused by a pathogen.',
    'non-communicable disease':'A disease that can’t be passed between people, e.g. heart disease.',
    'bmi':'Body mass index: mass (kg) ÷ height² (m²).',
    'cardiovascular disease':'Disease of the heart and blood vessels.'
  },
  steps:[
    {k:'p', cap:'What does being healthy actually mean?', vis:{t:'cards',items:[['💪','Physical','your body'],['🧠','Mental','your mind'],['👥','Social','your relationships']]}, lines:[
      {w:'k',t:'The World Health Organization says [[health]] is complete physical, mental and social well-being, not just not being ill.'}]},
    {k:'p', cap:'Two kinds of disease', vis:{t:'cards',items:[['🦠','Communicable','spread by pathogens, e.g. flu'],['🚭','Non-communicable','can’t spread, e.g. heart disease, most cancers']]}, lines:[
      {w:'k',t:'[[Communicable disease|Communicable diseases]] spread between people; [[non-communicable disease|non-communicable diseases]] don’t.'},
      {w:'z',t:'And having one disease can make you more likely to get another.'}]},
    {k:'p', cap:'Lifestyle risk factors', vis:{t:'cards',items:[['🍔','Poor diet','obesity, type 2 diabetes'],['🚬','Smoking','lung cancer, cardiovascular disease'],['🍺','Alcohol','liver disease (cirrhosis)'],['🛋️','Little exercise','obesity, heart disease']]}, lines:[
      {w:'k',t:'These factors increase the risk of disease. They don’t make it certain.'}]},
    {k:'p', cap:'Measuring body fat', vis:{t:'code',v:'BMI = mass (kg) ÷ height² (m²)\n\nExample: 70 kg, 1.75 m\n= 70 ÷ (1.75 × 1.75)\n= 70 ÷ 3.0625 ≈ 22.9'}, lines:[
      {w:'k',t:'[[BMI]] is one measure. Waist:hip ratio is another, because fat around the middle carries more risk.'}]},
    {k:'c', q:'Calculate the BMI of someone with mass 80 kg and height 2.0 m.', o:[
      ['40',0,'Square the height first: 2.0 × 2.0 = 4.0.'],
      ['20',1,'Correct: 80 ÷ 4.0 = 20.'],
      ['160',0,'Divide by height squared; don’t multiply.']]},
    {k:'p', cap:'Treating cardiovascular disease', vis:{t:'table',head:['Treatment','How','Drawback'],rows:[['Lifestyle changes','diet, exercise, stop smoking','takes time and effort'],['Medication','e.g. statins lower cholesterol','side effects; taken long-term'],['Surgery','stents, bypass, heart transplant','risks of infection and rejection']]}, lines:[
      {w:'k',t:'[[Cardiovascular disease]] can be treated in different ways, each with pros and cons.'}]},
    {k:'c', q:'Which is a non-communicable disease?', o:[
      ['Tuberculosis',0,'TB is caused by bacteria and can spread.'],
      ['Coronary heart disease',1,'Correct.'],
      ['Flu',0,'Flu is caused by a virus and spreads.']]},
    {k:'r', points:['Health: physical, mental and social well-being','Communicable (pathogens) vs non-communicable diseases','Risk factors: diet, smoking, alcohol, exercise','BMI = mass ÷ height²; waist:hip ratio','CVD treatments: lifestyle, statins, stents, surgery'],
      tip:'Risk factors increase the CHANCE of disease; they don’t mean someone will definitely get it.'}
  ],
  design:{obj:'Describe health and non-communicable disease, calculate BMI and evaluate CVD treatments.', mis:['Health just means not being ill','A risk factor guarantees disease'], dec:['A worked BMI example comes before the checkpoint']}
});

addLesson({
  id:'bio-pathogens', subject:'biology', topic:5, title:'Pathogens and communicable disease', emoji:'🦠', mins:9,
  spec:'Topic 5: Health, disease and the development of medicines',
  terms:{'pathogen':'A microorganism that causes disease: a bacterium, virus, fungus or protist.','vector':'An organism that carries a pathogen from one host to another, e.g. a mosquito.','sti':'Sexually transmitted infection, e.g. chlamydia or HIV.'},
  steps:[
    {k:'p', cap:'Four types of pathogen', vis:{t:'cards',items:[['🦠','Bacteria','e.g. cholera, TB'],['🧬','Viruses','e.g. HIV, Ebola, flu'],['🍄','Fungi','e.g. ash dieback (Chalara)'],['🔬','Protists','e.g. malaria']]}, lines:[
      {w:'k',t:'A [[pathogen]] is a microorganism that causes disease.'}]},
    {k:'p', cap:'Diseases to learn', vis:{t:'table',head:['Disease','Pathogen','Spread by','Prevention'],rows:[['Cholera','bacterium','dirty water','clean water'],['Tuberculosis','bacterium','air (coughs, sneezes)','vaccination, isolation'],['Malaria','protist','mosquito ([[vector]])','nets, insecticide'],['HIV','virus','body fluids','condoms, screening'],['Stomach ulcers','bacterium (H. pylori)','oral transmission','antibiotics'],['Ebola','virus','body fluids','isolation'],['Ash dieback','fungus','wind, moving infected trees','remove infected trees']]}, lines:[
      {w:'z',t:'That’s a lot. The “spread by” column helps me guess the prevention.'}]},
    {k:'c', q:'What type of pathogen causes malaria?', o:[
      ['A virus',0,'Malaria is not caused by a virus.'],
      ['A protist',1,'Correct. It is carried by mosquitoes.'],
      ['A bacterium',0,'Malaria is not bacterial.']]},
    {k:'p', cap:'Sexually transmitted infections', vis:{t:'cards',items:[['🧪','Chlamydia','a bacterium; can cause infertility'],['🩸','HIV','a virus; attacks the immune system, can lead to AIDS'],['🛡️','Reduce spread','condoms, screening, treatment']]}, lines:[
      {w:'k',t:'An [[STI]] spreads through sexual contact. HIV also spreads through shared needles and from mother to baby.'}]},
    {k:'p', cap:'How plants defend themselves (Biology only)', vis:{t:'cards',items:[['🛡️','Physical','waxy cuticle, cellulose cell walls'],['🧪','Chemical','antiseptics and poisons that kill or deter pests']]}, lines:[
      {w:'k',t:'Plants can’t move away, so they have built-in barriers and chemical defences.'}]},
    {k:'c', q:'How is cholera spread?', o:[
      ['Through dirty water',1,'Correct. Clean water supplies prevent it.'],
      ['By mosquitoes',0,'Mosquitoes spread malaria.'],
      ['Through the air',0,'Airborne spread is typical of TB and flu.']]},
    {k:'r', points:['Pathogens: bacteria, viruses, fungi, protists','Spread by water, air, vectors, body fluids','Learn the disease table: cholera, TB, malaria, HIV, ulcers, Ebola, ash dieback','STIs: chlamydia, HIV; condoms and screening','Plant defences: physical and chemical'],
      tip:'Link each prevention method to the way the disease spreads.'}
  ],
  design:{obj:'Describe pathogens and how specific communicable diseases spread and are prevented.', mis:['Antibiotics treat viral diseases','Malaria is caused by a mosquito'], dec:['One reference table, then focused panels']}
});

addLesson({
  id:'bio-immune', subject:'biology', topic:5, title:'The immune system and vaccination', emoji:'🛡️', mins:9,
  spec:'Topic 5: Health, disease and the development of medicines',
  terms:{
    'antigen':'A molecule on the surface of a pathogen that the immune system recognises.',
    'antibody':'A protein made by lymphocytes that binds to a specific antigen.',
    'lymphocyte':'A type of white blood cell that makes antibodies.',
    'memory cell':'A lymphocyte that stays in the blood and responds quickly if the same pathogen returns.',
    'vaccination':'Giving a dead or inactive form of a pathogen so the body makes memory cells.'
  },
  steps:[
    {k:'p', cap:'Your body’s first line of defence', vis:{t:'cards',items:[['🧴','Skin','a physical barrier'],['🤧','Mucus and cilia','trap and sweep out pathogens in the airways'],['🧪','Stomach acid','kills pathogens in food'],['😢','Lysozyme','an enzyme in tears that destroys bacteria']]}, lines:[
      {w:'k',t:'Physical and chemical barriers stop most pathogens getting in.'}]},
    {k:'p', cap:'If a pathogen gets in…', vis:{t:'tl',items:[['1','Pathogens have [[antigen|antigens]] on their surface.'],['2','A [[lymphocyte]] with the matching shape recognises them.'],['3','It divides and makes [[antibody|antibodies]] that fit those antigens.'],['4','Antibodies stick to the pathogens so they can be destroyed.'],['5','[[Memory cell|Memory cells]] stay in the blood.']]}, lines:[
      {w:'k',t:'Antibodies are specific: each one only fits one antigen shape.', s:'Your white blood cells make special proteins that grab one kind of germ.'}]},
    {k:'c', q:'What do lymphocytes produce?', o:[
      ['Antigens',0,'Antigens are on the pathogen’s surface.'],
      ['Antibodies',1,'Correct.'],
      ['Antibiotics',0,'Antibiotics are medicines.']]},
    {k:'p', cap:'Second time round', vis:{t:'cards',items:[['🐢','First infection','slow response; you get ill'],['⚡','Second infection','memory cells make antibodies fast; you don’t get ill']]}, lines:[
      {w:'z',t:'That’s why you usually only get chickenpox once!'}]},
    {k:'p', cap:'Vaccination', vis:{t:'tl',items:[['1','A dead or inactive form of the pathogen is injected.'],['2','Lymphocytes make antibodies and memory cells.'],['3','If the real pathogen arrives, the response is fast.']]}, lines:[
      {w:'k',t:'[[Vaccination]] gives immunity without having the disease. If enough people are vaccinated, the disease can’t spread easily: herd immunity.'}]},
    {k:'c', q:'Why does a vaccinated person not become ill when exposed to the pathogen?', o:[
      ['Memory cells quickly make lots of antibodies',1,'Correct.'],
      ['The vaccine kills every pathogen in the body forever',0,'The vaccine trains the immune system; it doesn’t keep killing pathogens itself.'],
      ['Vaccines contain antibiotics',0,'Vaccines contain dead or inactive pathogens.']]},
    {k:'r', points:['Barriers: skin, mucus and cilia, stomach acid, lysozyme','Lymphocytes make antibodies specific to antigens','Memory cells give a faster secondary response','Vaccination: inactive pathogen → memory cells → immunity','Herd immunity protects unvaccinated people'],
      tip:'Don’t mix up antigen (on the pathogen) and antibody (made by your body).'}
  ],
  design:{obj:'Describe the body’s defences, the immune response and how vaccination works.', mis:['Antibodies and antibiotics are the same','Vaccines contain live, harmful pathogens'], dec:['First and second infections are compared side by side']}
});

addLesson({
  id:'bio-medicines', subject:'biology', topic:5, title:'Antibiotics and new medicines', emoji:'💊', mins:8,
  spec:'Topic 5: Health, disease and the development of medicines',
  terms:{'antibiotic':'A medicine that kills bacteria or stops them growing. It doesn’t work on viruses.','clinical trial':'Testing a new drug on people to check it is safe and works.','placebo':'A dummy treatment with no drug, used for comparison.','double-blind':'A trial where neither the patients nor the doctors know who gets the drug and who gets the placebo.'},
  steps:[
    {k:'p', cap:'Zara has a cold and asks for antibiotics.', vis:{t:'emoji',v:'🤧💊❌'}, lines:[
      {w:'k',t:'Colds are caused by viruses. [[Antibiotic|Antibiotics]] only work on bacteria.'},
      {w:'z',t:'And using them when they’re not needed helps resistant bacteria spread.'}]},
    {k:'p', cap:'How a new drug is developed', vis:{t:'tl',items:[['Discovery','a possible drug is found, e.g. from plants or designed in a lab'],['Preclinical','tested on cells and tissues, then on animals'],['Clinical: stage 1','small doses on healthy volunteers: is it safe?'],['Clinical: stage 2+','patients: does it work, and what dose?']]}, lines:[
      {w:'k',t:'Each stage checks safety and effectiveness. It can take over 10 years.'}]},
    {k:'c', q:'Why are new drugs first tested on healthy volunteers?', o:[
      ['To check they are safe at low doses',1,'Correct.'],
      ['To see if they cure the disease',0,'Healthy volunteers don’t have the disease.'],
      ['To find out how much they cost',0,'Trials test safety and effectiveness, not price.']]},
    {k:'p', cap:'Fair trials', vis:{t:'cards',items:[['🍬','Placebo','a dummy pill for comparison'],['🙈','Double-blind','neither patients nor doctors know who gets what']]}, lines:[
      {w:'k',t:'A [[placebo]] shows whether improvement is due to the drug. A [[double-blind]] trial stops anyone’s expectations affecting the results.'}]},
    {k:'c', q:'Why is a clinical trial double-blind?', o:[
      ['To stop bias from patients and doctors',1,'Correct.'],
      ['To make the trial cheaper',0,'It’s about fairness, not cost.'],
      ['Because the drug might damage eyesight',0,'“Blind” here means not knowing who gets the drug.']]},
    {k:'r', points:['Antibiotics kill bacteria, not viruses','Overuse helps antibiotic-resistant bacteria spread','Drug development: discovery → preclinical (cells, tissues, animals) → clinical trials','Placebos and double-blind trials make results fair'],
      tip:'Learn the order of the stages, and what each stage tests.'}
  ],
  design:{obj:'Explain how antibiotics work and describe the stages of drug development.', mis:['Antibiotics treat colds and flu','Clinical trials start with patients'], dec:['Starts with a real request patients make to GPs']}
});

/* ===================== TOPIC 6 ===================== */

addLesson({
  id:'bio-plant-transport', subject:'biology', topic:6, title:'Transport in plants', emoji:'💧', mins:9,
  spec:'Topic 6: Plant structures and their functions',
  terms:{
    'xylem':'Dead, hollow tubes strengthened by lignin that carry water and mineral ions up the plant.',
    'phloem':'Living cells that carry sucrose around the plant, up and down.',
    'transpiration':'The loss of water vapour from the leaves, which pulls water up through the xylem.',
    'stomata':'Pores in the leaf surface, opened and closed by guard cells.',
    'translocation':'The movement of sucrose through the phloem.',
    'root hair cell':'A root cell with a long extension that gives a large surface area for absorbing water and minerals.'
  },
  steps:[
    {k:'p', cap:'A tree can be 100 m tall. It has no heart.', vis:{t:'emoji',v:'🌲💧⬆️'}, lines:[
      {w:'z',t:'How does water get all the way to the top?'},
      {w:'k',t:'It’s pulled up by water evaporating from the leaves. Let’s follow it from the roots.'}]},
    {k:'p', cap:'Into the roots', vis:{t:'cards',items:[['🌱','Root hair cells','huge surface area'],['💧','Water','enters by osmosis'],['⚡','Mineral ions','enter by active transport']]}, lines:[
      {w:'k',t:'[[Root hair cell|Root hair cells]] absorb water and minerals from the soil.'}]},
    {k:'p', cap:'Two transport tissues', vis:{t:'table',head:['','Xylem','Phloem'],rows:[['Carries','water and mineral ions','sucrose (sugar)'],['Direction','up only','up and down'],['Cells','dead, hollow, lignin walls','living: sieve tubes and companion cells']]}, lines:[
      {w:'k',t:'[[Xylem]] carries water up. [[Phloem]] moves sugar from leaves to where it’s needed: that’s [[translocation]].'}]},
    {k:'c', q:'Which tissue carries sucrose around a plant?', o:[
      ['Xylem',0,'Xylem carries water and mineral ions.'],
      ['Phloem',1,'Correct.'],
      ['Root hair cells',0,'Root hair cells absorb water and minerals.']]},
    {k:'p', cap:'Transpiration', vis:{t:'tl',items:[['1','Water evaporates from cells inside the leaf.'],['2','Water vapour diffuses out through the [[stomata]].'],['3','More water is pulled up the xylem to replace it.'],['4','A continuous stream flows from roots to leaves.']]}, lines:[
      {w:'k',t:'[[Transpiration]] is the loss of water vapour from leaves. Guard cells open and close the stomata.'}]},
    {k:'p', cap:'What speeds up transpiration?', vis:{t:'table',head:['Factor','Effect'],rows:[['More light','faster: stomata open wider'],['Higher temperature','faster: more evaporation'],['More wind','faster: vapour blown away'],['Higher humidity','slower: air already full of water']]}, lines:[
      {w:'z',t:'So washing dries fastest on a hot, windy, dry day. Same idea!'}]},
    {k:'c', q:'Which change SLOWS transpiration?', o:[
      ['More wind',0,'Wind speeds it up.'],
      ['Higher humidity',1,'Correct. The concentration gradient for water vapour is smaller.'],
      ['Higher temperature',0,'Warmth speeds up evaporation.']]},
    {k:'r', points:['Root hairs: water by osmosis, minerals by active transport','Xylem: dead, lignin; water and minerals upward','Phloem: living; sucrose up and down (translocation)','Transpiration: water vapour lost through stomata pulls water up','Faster with light, heat and wind; slower with humidity'],
      tip:'Explain factors using evaporation and diffusion, not just “it goes faster”.'}
  ],
  design:{obj:'Describe how water, minerals and sucrose are transported in plants and the factors affecting transpiration.', mis:['Phloem carries water','Plants suck water up like a straw by pumping'], dec:['Follows water’s route from soil to air']}
});

addLesson({
  id:'bio-plant-hormones', subject:'biology', topic:6, title:'Plant hormones', emoji:'🌻', mins:7,
  spec:'Topic 6: Plant structures and their functions (Biology only)',
  terms:{
    'auxin':'A plant hormone that controls growth at the tips of shoots and roots.',
    'phototropism':'Growth in response to light.',
    'gravitropism':'Growth in response to gravity.',
    'gibberellins':'Plant hormones involved in seed germination, flowering and fruit growth.',
    'ethene':'A gas that acts as a plant hormone and makes fruit ripen.'
  },
  steps:[
    {k:'p', cap:'Zara’s windowsill plant bends towards the window.', vis:{t:'emoji',v:'🪴➡️🪟'}, lines:[
      {w:'z',t:'It has no eyes. How does it know where the light is?'},
      {w:'k',t:'A hormone called [[auxin]] controls it.'}]},
    {k:'p', cap:'Shoots grow towards light', vis:{t:'tl',items:[['1','Light hits one side of the shoot tip.'],['2','Auxin moves to the shaded side.'],['3','Auxin makes cells on the shaded side elongate more.'],['4','The shoot bends towards the light.']]}, lines:[
      {w:'k',t:'That’s [[phototropism]]. More light means more photosynthesis.'}]},
    {k:'p', cap:'Roots grow down', vis:{t:'cards',items:[['⬇️','Gravity','auxin collects on the lower side of the root'],['🛑','In roots','auxin slows cell elongation'],['↘️','Result','the upper side grows more, so the root bends down']]}, lines:[
      {w:'k',t:'That’s [[gravitropism]]. Auxin has the opposite effect in roots to shoots.'}]},
    {k:'c', q:'Why does a shoot bend towards light?', o:[
      ['Auxin on the shaded side makes those cells grow longer',1,'Correct.'],
      ['The light side grows faster',0,'The shaded side grows faster, so the shoot bends towards the light.'],
      ['Light pulls the shoot',0,'Light doesn’t pull; uneven growth causes the bend.']]},
    {k:'p', cap:'Using plant hormones', vis:{t:'table',head:['Hormone','Use'],rows:[['Auxins','weedkillers; rooting powder for cuttings'],['[[Gibberellins]]','start germination; seedless fruit; bigger fruit'],['[[Ethene]]','ripen fruit after transport']]}, lines:[
      {w:'z',t:'So bananas are picked green and ripened with ethene when they reach the shops.'}]},
    {k:'c', q:'Which hormone is used to ripen fruit?', o:[
      ['Ethene',1,'Correct.'],
      ['Auxin',0,'Auxins are used in weedkillers and rooting powder.'],
      ['Insulin',0,'Insulin is an animal hormone.']]},
    {k:'r', points:['Auxin moves to the shaded side; shoots bend towards light (phototropism)','In roots, auxin slows growth; roots bend down (gravitropism)','Uses: auxins (weedkillers, rooting powder), gibberellins (germination, seedless fruit), ethene (ripening)'],
      tip:'Remember auxin has OPPOSITE effects in shoots (speeds elongation) and roots (slows it).'}
  ],
  design:{obj:'Explain how auxins cause tropisms and describe commercial uses of plant hormones.', mis:['The light side of a shoot grows faster','Auxin works the same way in roots and shoots'], dec:['Shoot and root are taught in separate panels to avoid confusion']}
});
