/* Biology 1BI0: Topic 1 (Key concepts), Topic 2 (Cells and control), Topic 3 (Genetics) */

/* ===================== TOPIC 1 ===================== */

addLesson({
  id:'bio-cells', subject:'biology', topic:1, title:'Cells: eukaryotic and prokaryotic', emoji:'🔬', mins:9,
  spec:'Topic 1: Key concepts in biology (cell structure)',
  terms:{
    'eukaryotic':'Cells that have a nucleus, e.g. animal and plant cells.',
    'prokaryotic':'Cells with no nucleus; their DNA is loose in the cytoplasm, e.g. bacteria.',
    'mitochondria':'Where aerobic respiration happens, releasing energy for the cell.',
    'ribosomes':'Where proteins are made.',
    'plasmid':'A small ring of DNA found in bacteria, in addition to the main chromosomal DNA.',
    'specialised':'Having a structure adapted to carry out a particular job.'
  },
  steps:[
    {k:'p', cap:'Zara looks at onion skin and her cheek cells under a microscope.', vis:{t:'emoji',v:'🧅🔬👅'}, lines:[
      {w:'z',t:'They look so different. Are they both really cells?'},
      {w:'k',t:'Yes. Plant and animal cells share some parts, and plants have a few extras.'}]},
    {k:'p', cap:'Parts found in animal AND plant cells', vis:{t:'cards',items:[['🟣','Nucleus','contains genetic material and controls the cell'],['🫧','Cytoplasm','where most chemical reactions happen'],['🧱','Cell membrane','controls what enters and leaves'],['⚡','Mitochondria','aerobic respiration releases energy'],['🧩','Ribosomes','make proteins']]}, lines:[
      {w:'k',t:'[[Mitochondria]] release energy and [[ribosomes]] build proteins. Every animal and plant cell needs both.'}]},
    {k:'p', cap:'Plant cell extras', vis:{t:'cards',items:[['🟫','Cell wall','made of cellulose; strengthens the cell'],['🟢','Chloroplasts','absorb light for photosynthesis'],['💧','Permanent vacuole','filled with cell sap; keeps the cell firm']]}, lines:[
      {w:'z',t:'So onion cells have a wall, but no chloroplasts, because they grow underground.'},
      {w:'k',t:'Good spotting. Not every plant cell has chloroplasts.'}]},
    {k:'c', q:'Which part is found in plant cells but NOT animal cells?', o:[
      ['Mitochondria',0,'Both animal and plant cells have mitochondria for respiration.'],
      ['Cell wall',1,'Correct. Animal cells only have a cell membrane.'],
      ['Cell membrane',0,'Both have a cell membrane; plants also have a wall outside it.']]},
    {k:'p', cap:'Bacteria: a different kind of cell', vis:{t:'cards',items:[['🧬','Chromosomal DNA','one loop, loose in the cytoplasm; no nucleus'],['⭕','Plasmids','small extra rings of DNA'],['🧱','Cell wall','not made of cellulose'],['〰️','Flagellum','a tail for movement (some bacteria)']]}, lines:[
      {w:'k',t:'Animal and plant cells are [[eukaryotic]]: they have a nucleus. Bacteria are [[prokaryotic]]: no nucleus, and they can have [[plasmid|plasmids]].', s:'Animal and plant cells have a nucleus. Bacteria don’t.'},
      {w:'z',t:'And bacteria are much smaller too.'}]},
    {k:'p', cap:'Specialised cells', vis:{t:'table',head:['Cell','Job','Adaptation'],rows:[['Sperm','reach and fertilise an egg','tail to swim; many mitochondria; acrosome with enzymes'],['Egg','be fertilised; feed the embryo','cytoplasm full of nutrients; membrane changes after fertilisation'],['Ciliated epithelial','move mucus','tiny hairs (cilia) on the surface']]}, lines:[
      {w:'k',t:'[[Specialised]] cells have structures that suit their job.'}]},
    {k:'c', q:'Why do sperm cells contain lots of mitochondria?', o:[
      ['To make proteins',0,'Proteins are made by ribosomes.'],
      ['To release energy for swimming',1,'Correct. Respiration in mitochondria powers the tail.'],
      ['To store genetic information',0,'Genetic information is in the nucleus.']]},
    {k:'r', points:['Animal and plant cells: nucleus, cytoplasm, membrane, mitochondria, ribosomes','Plant extras: cellulose cell wall, chloroplasts, permanent vacuole','Bacteria are prokaryotic: no nucleus; chromosomal DNA and plasmids','Specialised cells: sperm, egg, ciliated epithelial cells'],
      tip:'Always link a structure to its function: “many mitochondria to release energy for swimming”.'}
  ],
  design:{obj:'Describe the structures of animal, plant and bacterial cells and explain how specialised cells are adapted.', mis:['All plant cells have chloroplasts','Bacteria have a nucleus'], dec:['Shared parts come before differences, to reduce load']}
});

addLesson({
  id:'bio-microscopes', subject:'biology', topic:1, title:'Microscopes and magnification', emoji:'🔭', mins:8,
  spec:'Topic 1: Key concepts in biology (microscopy)',
  terms:{
    'magnification':'How many times bigger an image is than the real object.',
    'resolution':'The ability to see two points that are close together as separate; how much detail can be seen.',
    'micrometre':'One thousandth of a millimetre (µm).',
    'electron microscope':'A microscope that uses beams of electrons; much higher magnification and resolution than a light microscope.'
  },
  steps:[
    {k:'p', cap:'A cell is far too small to see with your eyes.', vis:{t:'emoji',v:'👁️❌🦠'}, lines:[
      {w:'z',t:'So how did scientists first see cells?'},
      {w:'k',t:'With light microscopes, from the 1600s. Electron microscopes came much later, in the 1930s, and showed far more detail.'}]},
    {k:'p', cap:'Light vs electron microscopes', vis:{t:'table',head:['','Light','Electron'],rows:[['Uses','light','beams of electrons'],['Magnification','up to about ×2000','over ×1,000,000'],['[[Resolution]]','lower','much higher: shows ribosomes and inside mitochondria'],['Specimens','can be alive','must be dead']]}, lines:[
      {w:'k',t:'An [[electron microscope]] can see much smaller structures, like ribosomes.'}]},
    {k:'p', cap:'The magnification formula', vis:{t:'code',v:'magnification = image size ÷ real size\n\nimage size    = magnification × real size\nreal size     = image size ÷ magnification'}, lines:[
      {w:'k',t:'[[Magnification]] = image size ÷ real size. Both sizes must be in the same units.', s:'How many times bigger? Divide the picture size by the real size.'}],
      tip:'Use a formula triangle: image size on top; magnification and real size below.'},
    {k:'p', cap:'Units for tiny things', vis:{t:'table',head:['Unit','Size'],rows:[['millimetre (mm)','1 mm'],['[[micrometre]] (µm)','1 mm = 1000 µm'],['nanometre (nm)','1 µm = 1000 nm']]}, lines:[
      {w:'z',t:'Each step down is ÷ 1000. A typical animal cell is around 10 to 20 µm.'}]},
    {k:'p', cap:'Worked example', vis:{t:'code',v:'Image of a cell = 50 mm\nReal size       = 0.025 mm\n\nmagnification = 50 ÷ 0.025\n              = ×2000'}, lines:[
      {w:'k',t:'Check that your answer makes sense: a light microscope at ×2000 is realistic.'}]},
    {k:'c', q:'An image is 30 mm long. The real object is 0.1 mm. What is the magnification?', o:[
      ['×3',0,'Divide image size by real size: 30 ÷ 0.1.'],
      ['×300',1,'Correct: 30 ÷ 0.1 = 300.'],
      ['×0.003',0,'That is real size ÷ image size; it’s the wrong way round.']]},
    {k:'c', q:'Why can an electron microscope show ribosomes but a light microscope can’t?', o:[
      ['It has a higher resolution',1,'Correct. It can separate tiny details that look blurred together in a light microscope.'],
      ['It uses coloured stains',0,'Stains help contrast, but the key reason is resolution.'],
      ['It can view living cells',0,'It actually needs dead specimens.']]},
    {k:'r', points:['Electron microscopes: higher magnification and resolution than light microscopes','magnification = image size ÷ real size','1 mm = 1000 µm; 1 µm = 1000 nm','Convert units so both sizes match'],
      tip:'Write the answer in standard form if it’s very big or very small, e.g. 2.5 × 10⁻² mm.'}
  ],
  design:{obj:'Compare light and electron microscopes and calculate magnification with unit conversions.', mis:['Magnification and resolution mean the same','Mixing units in the formula'], dec:['A worked example comes before the checkpoint calculation']}
});

addLesson({
  id:'bio-enzymes', subject:'biology', topic:1, title:'Enzymes', emoji:'🔑', mins:9,
  spec:'Topic 1: Key concepts in biology (enzymes)',
  terms:{
    'enzyme':'A protein that acts as a biological catalyst: it speeds up reactions without being used up.',
    'active site':'The part of an enzyme where the substrate fits.',
    'substrate':'The molecule an enzyme acts on.',
    'denatured':'When an enzyme’s active site changes shape, so the substrate no longer fits.',
    'optimum':'The condition (e.g. temperature or pH) at which an enzyme works fastest.'
  },
  steps:[
    {k:'p', cap:'Zara chews bread for a long time. It starts to taste sweet!', vis:{t:'emoji',v:'🍞😋🍬'}, lines:[
      {w:'k',t:'An [[enzyme]] in your saliva, amylase, is breaking starch down into sugars. Enzymes are biological catalysts.'}]},
    {k:'p', cap:'Lock and key', vis:{t:'cards',items:[['🔑','Substrate','the key'],['🔒','Active site','the lock: a specific shape'],['✂️','Reaction','products are released; the enzyme is reused']]}, lines:[
      {w:'k',t:'Each enzyme has an [[active site]] with a specific shape. Only its [[substrate]] fits, like a key in a lock.', s:'Each enzyme only works on one thing, because only that thing fits its shape.'}]},
    {k:'p', cap:'Too hot!', vis:{t:'cards',items:[['🌡️','Warmer','molecules move faster; more collisions'],['📈','Optimum','fastest rate (around 37 °C in humans)'],['🔥','Too hot','active site changes shape: denatured']]}, lines:[
      {w:'k',t:'Above the [[optimum]], the active site changes shape. The substrate no longer fits, so the enzyme is [[denatured]].'},
      {w:'z',t:'And that can’t be undone, like a boiled egg.'}]},
    {k:'p', cap:'pH and concentration', vis:{t:'cards',items:[['🧪','pH','each enzyme has an optimum pH; extremes denature it'],['➕','More substrate','faster, until all active sites are busy']]}, lines:[
      {w:'k',t:'Stomach enzymes like pepsin work best in acid. Most others prefer around neutral.'}]},
    {k:'c', q:'Why does an enzyme stop working at a very high temperature?', o:[
      ['The enzyme gets used up',0,'Enzymes are not used up in reactions.'],
      ['The active site changes shape, so the substrate no longer fits',1,'Correct. The enzyme is denatured.'],
      ['The enzyme dies',0,'Enzymes are proteins, not living things, so they can’t die.']]},
    {k:'p', cap:'Digestive enzymes', vis:{t:'table',head:['Enzyme','Breaks down','Into'],rows:[['Carbohydrases (e.g. amylase)','starch','simple sugars'],['Proteases','proteins','amino acids'],['Lipases','lipids (fats)','fatty acids and glycerol']]}, lines:[
      {w:'k',t:'Big molecules are broken into small ones that can be absorbed into the blood.'}]},
    {k:'p', cap:'Food tests', vis:{t:'table',head:['Test for','Reagent','Positive result'],rows:[['Starch','iodine','orange-brown → blue-black'],['Reducing sugar','Benedict’s, heated','blue → brick red'],['Protein','biuret','blue → purple'],['Lipid','ethanol, then water','cloudy white emulsion']]}, lines:[
      {w:'z',t:'Benedict’s needs heating. The others don’t.'}]},
    {k:'c', q:'Which enzymes break proteins into amino acids?', o:[
      ['Lipases',0,'Lipases break down lipids.'],
      ['Proteases',1,'Correct.'],
      ['Carbohydrases',0,'Carbohydrases break down carbohydrates like starch.']]},
    {k:'r', points:['Enzymes are protein catalysts with a specific active site','Lock and key: only the substrate fits the active site','High temperature or extreme pH changes the active site: denatured','Carbohydrases, proteases, lipases','Food tests: iodine, Benedict’s, biuret, ethanol emulsion'],
      tip:'Say “the active site changes shape”; never say the enzyme “dies”.'}
  ],
  design:{obj:'Explain how enzymes work and how temperature, pH and substrate concentration affect them.', mis:['Enzymes are alive and can die','Enzymes are used up'], dec:['Starts with a taste students can try themselves']}
});

addLesson({
  id:'bio-transport', subject:'biology', topic:1, title:'Diffusion, osmosis and active transport', emoji:'🚪', mins:9,
  spec:'Topic 1: Key concepts in biology (transport in cells)',
  terms:{
    'diffusion':'The net movement of particles from an area of higher concentration to an area of lower concentration.',
    'osmosis':'The net movement of water across a partially permeable membrane from a less concentrated solution to a more concentrated solution.',
    'active transport':'Moving substances against a concentration gradient, using energy from respiration.',
    'concentration gradient':'A difference in concentration between two areas.',
    'partially permeable':'Lets some molecules through, but not others.'
  },
  steps:[
    {k:'p', cap:'Someone sprays perfume in the corner of the room.', vis:{t:'emoji',v:'🌸💨👃'}, lines:[
      {w:'z',t:'A few seconds later I can smell it over here.'},
      {w:'k',t:'That’s [[diffusion]]: particles spread from where there are lots to where there are few.'}]},
    {k:'p', cap:'Diffusion', vis:{t:'cards',items:[['⬇️','Down a gradient','high concentration → low concentration'],['🆓','Passive','needs no energy from the cell'],['🫁','Example','oxygen into blood in the lungs']]}, lines:[
      {w:'k',t:'Particles move down a [[concentration gradient]]. A bigger difference, a higher temperature or a larger surface area all make it faster.'}]},
    {k:'p', cap:'Osmosis: diffusion of water', vis:{t:'cards',items:[['💧','Water moves','from a dilute solution to a more concentrated one'],['🧱','Through','a partially permeable membrane']]}, lines:[
      {w:'k',t:'[[Osmosis]] is the movement of water across a [[partially permeable]] membrane, from a less concentrated solution to a more concentrated one.', s:'Water moves through the membrane towards the side with more stuff dissolved in it.'}]},
    {k:'c', q:'A potato cube is put in a very salty solution. What happens?', o:[
      ['It gains water and gets heavier',0,'The solution outside is more concentrated, so water moves out of the potato.'],
      ['It loses water by osmosis and gets lighter',1,'Correct.'],
      ['Nothing changes',0,'There is a concentration difference, so water moves.']]},
    {k:'p', cap:'The osmosis practical', vis:{t:'code',v:'percentage change in mass\n= (final mass − start mass) ÷ start mass × 100\n\nExample: 2.0 g → 1.6 g\n= (1.6 − 2.0) ÷ 2.0 × 100 = −20%'}, lines:[
      {w:'k',t:'Use percentage change so pieces with different starting masses can be compared fairly.'}]},
    {k:'p', cap:'Active transport: uphill', vis:{t:'cards',items:[['⬆️','Against the gradient','low concentration → high concentration'],['⚡','Needs energy','from respiration'],['🌱','Example','mineral ions into root hair cells']]}, lines:[
      {w:'k',t:'[[Active transport]] moves substances against the gradient, so it needs energy from respiration.'},
      {w:'z',t:'Like pushing a ball uphill instead of letting it roll down.'}]},
    {k:'c', q:'Which process needs energy from respiration?', o:[
      ['Diffusion',0,'Diffusion is passive.'],
      ['Osmosis',0,'Osmosis is passive too.'],
      ['Active transport',1,'Correct. It moves substances against the concentration gradient.']]},
    {k:'r', points:['Diffusion: high → low concentration; passive','Osmosis: water across a partially permeable membrane, dilute → concentrated','Active transport: low → high; needs energy from respiration','Percentage change in mass compares results fairly'],
      tip:'In osmosis answers, say “partially permeable membrane” and describe the concentration of the solutions.'}
  ],
  design:{obj:'Explain diffusion, osmosis and active transport and calculate percentage change in mass.', mis:['Osmosis moves solute particles','Diffusion needs energy'], dec:['The three processes share one layout so students can compare direction and energy']}
});

/* ===================== TOPIC 2 ===================== */

addLesson({
  id:'bio-mitosis', subject:'biology', topic:2, title:'Mitosis and the cell cycle', emoji:'➗', mins:8,
  spec:'Topic 2: Cells and control (mitosis)',
  terms:{
    'mitosis':'Cell division that produces two genetically identical daughter cells.',
    'chromosome':'A long molecule of DNA, carrying many genes.',
    'diploid':'A cell with two sets of chromosomes (46 in humans).',
    'cancer':'A disease caused by cells dividing in an uncontrolled way.'
  },
  steps:[
    {k:'p', cap:'Zara grazes her knee. A week later it has healed.', vis:{t:'emoji',v:'🩹➡️✨'}, lines:[
      {w:'z',t:'Where did the new skin come from?'},
      {w:'k',t:'Your cells divided by [[mitosis]], making exact copies of themselves.'}]},
    {k:'p', cap:'Why mitosis?', vis:{t:'cards',items:[['📏','Growth','more cells'],['🩹','Repair','replace damaged cells'],['🌱','Asexual reproduction','e.g. strawberry runners']]}, lines:[
      {w:'k',t:'Mitosis makes two cells that are genetically identical to the parent cell and to each other.'}]},
    {k:'p', cap:'The cell cycle', vis:{t:'tl',items:[['Interphase','the cell grows, copies its [[chromosome|chromosomes]] and makes more organelles'],['Prophase','chromosomes condense; the nuclear membrane breaks down'],['Metaphase','chromosomes line up across the middle'],['Anaphase','copies are pulled to opposite ends'],['Telophase','new nuclear membranes form'],['Cytokinesis','the cytoplasm and membrane divide: two cells']]}, lines:[
      {w:'z',t:'Prophase, Metaphase, Anaphase, Telophase: PMAT.'}]},
    {k:'c', q:'In which stage do the chromosomes line up across the middle of the cell?', o:[
      ['Prophase',0,'In prophase the chromosomes condense.'],
      ['Metaphase',1,'Correct. M for middle.'],
      ['Anaphase',0,'In anaphase the copies are pulled apart.']]},
    {k:'p', cap:'Two identical diploid cells', vis:{t:'cards',items:[['🧬','Parent cell','46 chromosomes'],['👯','Two daughter cells','46 chromosomes each, identical']]}, lines:[
      {w:'k',t:'Human body cells are [[diploid]]: 46 chromosomes in 23 pairs. Mitosis keeps that number the same.'}]},
    {k:'p', cap:'When division goes wrong', vis:{t:'emoji',v:'🔁🔁🔁⚠️'}, lines:[
      {w:'k',t:'If changes in a cell’s genes make it divide uncontrollably, a lump called a tumour forms. This is [[cancer]].'}]},
    {k:'c', q:'What does mitosis produce?', o:[
      ['Four genetically different cells',0,'That describes meiosis.'],
      ['Two genetically identical cells',1,'Correct.'],
      ['Two cells with half the chromosomes',0,'Mitosis keeps the full number of chromosomes.']]},
    {k:'r', points:['Mitosis: growth, repair, asexual reproduction','Interphase (copy DNA) → prophase → metaphase → anaphase → telophase → cytokinesis','Result: two genetically identical diploid cells','Uncontrolled division can cause cancer'],
      tip:'Learn one key event for each stage; exam questions often show a diagram to identify.'}
  ],
  design:{obj:'Describe the stages of the cell cycle and the outcome and uses of mitosis.', mis:['Mitosis halves the chromosome number','Cells copy their DNA during prophase'], dec:['PMAT mnemonic given after the full sequence, not instead of it']}
});

addLesson({
  id:'bio-stemcells', subject:'biology', topic:2, title:'Growth, differentiation and stem cells', emoji:'🌱', mins:8,
  spec:'Topic 2: Cells and control (growth and stem cells)',
  terms:{
    'differentiation':'The process where a cell becomes specialised for a particular job.',
    'stem cell':'An undifferentiated cell that can divide and become different types of specialised cell.',
    'meristem':'Tissue in plants, at the tips of roots and shoots, where cells divide and can differentiate.',
    'percentile':'Shows the percentage of the population below a measurement, used on growth charts.'
  },
  steps:[
    {k:'p', cap:'Every person started as a single cell.', vis:{t:'emoji',v:'🥚➡️👶'}, lines:[
      {w:'z',t:'One cell turned into muscle, nerves, bone… how?'},
      {w:'k',t:'Cells divide, then they specialise. Specialising is called [[differentiation]].'}]},
    {k:'p', cap:'How organisms grow', vis:{t:'cards',items:[['➗','Cell division','mitosis makes more cells'],['🎯','Differentiation','cells specialise'],['📏','Elongation','plant cells get longer']]}, lines:[
      {w:'k',t:'Animals grow by division and differentiation. Plants also grow by cell elongation.'}]},
    {k:'p', cap:'Growth charts', vis:{t:'cards',items:[['📈','Percentile charts','track babies’ growth'],['50th percentile','Average','half of babies are smaller']]}, lines:[
      {w:'k',t:'On a [[percentile]] chart, a baby on the 75th percentile is heavier than 75% of babies the same age.'},
      {w:'z',t:'So doctors look for a baby moving across the lines, not just being on a low one.'}]},
    {k:'p', cap:'Stem cells', vis:{t:'table',head:['Type','Found in','Can become'],rows:[['Embryonic','early embryos','any type of cell'],['Adult','e.g. bone marrow','only a few types'],['Plant','[[meristem|meristems]] (root and shoot tips)','any plant cell, all its life']]}, lines:[
      {w:'k',t:'A [[stem cell]] is undifferentiated: it can divide and turn into specialised cells.'}]},
    {k:'c', q:'Which stem cells can become any type of human cell?', o:[
      ['Adult stem cells',0,'Adult stem cells can only become a few types.'],
      ['Embryonic stem cells',1,'Correct.'],
      ['Red blood cells',0,'Red blood cells are specialised, not stem cells.']]},
    {k:'p', cap:'Using stem cells: benefits and risks', vis:{t:'table',head:['Benefits','Risks and issues'],rows:[['could replace damaged cells, e.g. in diabetes or paralysis','cells could divide uncontrollably (cancer)'],['meristems clone useful plants quickly','embryos are destroyed: an ethical issue for some people'],['','rejection by the immune system']]}, lines:[
      {w:'z',t:'So there are scientific AND ethical questions.'}]},
    {k:'c', q:'Where are stem cells found in plants?', o:[
      ['In meristems at root and shoot tips',1,'Correct.'],
      ['In the leaves only',0,'Most leaf cells are already specialised.'],
      ['In chloroplasts',0,'Chloroplasts are organelles, not cells.']]},
    {k:'r', points:['Growth: division, differentiation; plants also elongate','Percentile charts monitor growth','Embryonic stem cells → any cell; adult → a few types; plant meristems → any plant cell','Stem cell therapy: big potential, but risks and ethical issues'],
      tip:'For “evaluate” questions on stem cells, give a benefit, a risk and a conclusion.'}
  ],
  design:{obj:'Explain growth, differentiation and the uses and risks of stem cells.', mis:['Plants stop growing new types of cell as adults','All stem cells can become anything'], dec:['Benefits and risks are in one table so evaluation is balanced']}
});

addLesson({
  id:'bio-nervous', subject:'biology', topic:2, title:'The nervous system', emoji:'⚡', mins:9,
  spec:'Topic 2: Cells and control (nervous system)',
  terms:{
    'neurone':'A nerve cell that carries electrical impulses.',
    'synapse':'The gap between two neurones, crossed by chemical neurotransmitters.',
    'reflex':'A fast, automatic response that doesn’t involve the conscious brain.',
    'myelin sheath':'A fatty layer around some neurones that insulates them and speeds up impulses.',
    'effector':'A muscle or gland that responds to a stimulus.'
  },
  steps:[
    {k:'p', cap:'Zara touches a hot pan and pulls away before she even thinks.', vis:{t:'emoji',v:'🍳🔥✋'}, lines:[
      {w:'z',t:'How was my hand so fast?'},
      {w:'k',t:'That was a [[reflex]]. Your nervous system skipped the thinking part to protect you.'}]},
    {k:'p', cap:'Stimulus to response', vis:{t:'flow',items:[['proc','Stimulus (heat)'],['proc','Receptor (in the skin)'],['proc','Coordinator (brain or spinal cord)'],['proc','Effector (muscle)'],['proc','Response (hand moves)']]}, lines:[
      {w:'k',t:'Receptors detect a stimulus. An [[effector]], a muscle or gland, produces the response.'}]},
    {k:'p', cap:'Three types of neurone', vis:{t:'cards',items:[['➡️','Sensory','receptor → CNS'],['🔀','Relay','inside the CNS'],['💪','Motor','CNS → effector']]}, lines:[
      {w:'k',t:'A [[neurone]] carries electrical impulses. Many have a [[myelin sheath]] that speeds them up.'}]},
    {k:'p', cap:'Crossing the gap', vis:{t:'tl',items:[['1','An impulse arrives at the end of a neurone.'],['2','Neurotransmitter chemicals are released.'],['3','They diffuse across the synapse.'],['4','A new impulse starts in the next neurone.']]}, lines:[
      {w:'k',t:'Neurones don’t touch. At a [[synapse]], chemicals carry the signal across the gap.'}]},
    {k:'c', q:'How does a signal cross a synapse?', o:[
      ['As an electrical impulse jumping the gap',0,'The impulse can’t jump the gap.'],
      ['Neurotransmitters diffuse across the gap',1,'Correct.'],
      ['Through the myelin sheath',0,'The myelin sheath insulates the neurone; it isn’t in the synapse.']]},
    {k:'p', cap:'The reflex arc', vis:{t:'flow',items:[['proc','Receptor'],['proc','Sensory neurone'],['proc','Relay neurone (spinal cord)'],['proc','Motor neurone'],['proc','Effector (muscle)']]}, lines:[
      {w:'k',t:'The relay neurone in the spinal cord passes the message straight to a motor neurone. The conscious brain isn’t involved, so it’s fast.'},
      {w:'z',t:'Fast reflexes protect us from harm.'}]},
    {k:'c', q:'Why is a reflex faster than a thought-out response?', o:[
      ['It skips the conscious part of the brain',1,'Correct. The pathway is shorter.'],
      ['It uses hormones',0,'Hormones are much slower than nerves.'],
      ['It has no synapses',0,'A reflex arc still has synapses.']]},
    {k:'r', points:['Stimulus → receptor → coordinator → effector → response','Sensory, relay and motor neurones','Myelin sheath speeds impulses','Synapse: neurotransmitters diffuse across the gap','Reflex arcs are fast and automatic'],
      tip:'Learn the reflex arc in order; it’s a common 4–6 mark question.'}
  ],
  design:{obj:'Describe the structure and function of neurones, synapses and reflex arcs.', mis:['The impulse jumps across the synapse','Reflexes are controlled by the conscious brain'], dec:['The same flowchart shape is used for the general pathway and the reflex arc']}
});

addLesson({
  id:'bio-brain-eye', subject:'biology', topic:2, title:'The brain and the eye', emoji:'👁️', mins:9,
  spec:'Topic 2: Cells and control (brain and eye; Biology only)',
  terms:{
    'cerebrum':'The largest part of the brain; controls thinking, memory, language and conscious movement.',
    'cerebellum':'Part of the brain that coordinates movement and balance.',
    'medulla oblongata':'Part of the brain that controls automatic actions like heart rate and breathing.',
    'retina':'The light-sensitive layer at the back of the eye, containing rods and cones.',
    'lens':'Focuses light onto the retina.'
  },
  steps:[
    {k:'p', cap:'Three parts of the brain to know', vis:{t:'cards',items:[['🧠','Cerebrum','thinking, memory, language, voluntary movement'],['🤸','Cerebellum','balance and coordination'],['❤️','Medulla oblongata','heart rate, breathing']]}, lines:[
      {w:'k',t:'The [[cerebrum]] does conscious work, the [[cerebellum]] keeps you steady, and the [[medulla oblongata]] runs automatic actions.'}]},
    {k:'p', cap:'Seeing inside the brain', vis:{t:'cards',items:[['📸','CT scan','X-rays show structure, e.g. tumours or bleeds'],['🌈','PET scan','shows which areas are active']]}, lines:[
      {w:'k',t:'Treating brain problems is hard: the brain is delicate, and damage can be permanent.'}]},
    {k:'c', q:'Which part of the brain controls breathing and heart rate?', o:[
      ['Cerebellum',0,'The cerebellum controls balance and coordination.'],
      ['Medulla oblongata',1,'Correct.'],
      ['Cerebrum',0,'The cerebrum controls conscious actions.']]},
    {k:'p', cap:'Parts of the eye', vis:{t:'table',head:['Part','Job'],rows:[['Cornea','transparent front; refracts light'],['Iris','controls the size of the pupil'],['[[Lens]]','focuses light onto the retina'],['[[Retina]]','contains light receptors: rods and cones'],['Optic nerve','carries impulses to the brain']]}, lines:[
      {w:'k',t:'Rods work in dim light. Cones detect colour.'}]},
    {k:'p', cap:'Eye problems', vis:{t:'table',head:['Problem','What happens','Correction'],rows:[['Short-sighted (myopia)','light focuses in front of the retina','concave (diverging) lens'],['Long-sighted (hyperopia)','light focuses behind the retina','convex (converging) lens'],['Cataracts','the lens becomes cloudy','replace the lens'],['Colour blindness','some cones don’t work','no cure']]}, lines:[
      {w:'z',t:'So my glasses use concave lenses because I can’t see the board!'}]},
    {k:'c', q:'Which lens corrects short-sightedness?', o:[
      ['Convex (converging)',0,'That corrects long-sightedness.'],
      ['Concave (diverging)',1,'Correct. It spreads light out so it focuses on the retina.'],
      ['No lens can help',0,'Glasses or contact lenses correct it.']]},
    {k:'r', points:['Cerebrum: conscious thought; cerebellum: balance; medulla: automatic actions','CT and PET scans help study the brain','Eye: cornea, iris, lens, retina (rods and cones), optic nerve','Myopia → concave lens; hyperopia → convex lens; cataracts; colour blindness'],
      tip:'This lesson is Biology-only content (not in Combined Science).'}
  ],
  design:{obj:'Describe the main parts of the brain and eye and explain common eye defects.', mis:['Short sight is fixed with convex lenses','Rods detect colour'], dec:['Tables pair each structure with one function']}
});

/* ===================== TOPIC 3 ===================== */

addLesson({
  id:'bio-meiosis', subject:'biology', topic:3, title:'Reproduction and meiosis', emoji:'🧫', mins:8,
  spec:'Topic 3: Genetics (reproduction and meiosis)',
  terms:{
    'meiosis':'Cell division that produces four genetically different gametes, each with half the number of chromosomes.',
    'gamete':'A sex cell: sperm or egg in animals; pollen and egg cells in plants.',
    'haploid':'A cell with one set of chromosomes (23 in humans).',
    'fertilisation':'When a male and female gamete join.'
  },
  steps:[
    {k:'p', cap:'Zara has her mum’s eyes but her dad’s hair.', vis:{t:'emoji',v:'👩+👨=👧'}, lines:[
      {w:'z',t:'How did I get a mix of both?'},
      {w:'k',t:'Sexual reproduction mixes genes from two parents. It all starts with special cells called [[gamete|gametes]].'}]},
    {k:'p', cap:'Sexual vs asexual', vis:{t:'table',head:['','Sexual','Asexual'],rows:[['Parents','two','one'],['Offspring','genetically different','clones'],['Advantage','variation helps survival when things change','fast; no partner needed'],['Disadvantage','slower; needs a mate','no variation: a disease could wipe out all']]}, lines:[
      {w:'k',t:'Each type has advantages in different conditions.'}]},
    {k:'p', cap:'Meiosis', vis:{t:'cards',items:[['🧬','Starts with','one diploid cell (46 chromosomes)'],['➗➗','Two divisions','in the testes or ovaries'],['4️⃣','Ends with','four haploid gametes (23 each), all different']]}, lines:[
      {w:'k',t:'[[Meiosis]] halves the chromosome number, making [[haploid]] gametes. Each one is genetically different.', s:'Meiosis makes four sex cells, each with half the chromosomes, and each one different.'}]},
    {k:'p', cap:'Fertilisation', vis:{t:'eq',l:['sperm (23)','egg (23)'],r:['zygote (46)'],over:'fertilisation'}, lines:[
      {w:'k',t:'At [[fertilisation]], two haploid gametes join, making a diploid cell again.'},
      {w:'z',t:'That’s why the number has to be halved first, or it would double every generation!'}]},
    {k:'c', q:'How many chromosomes are in a human egg cell?', o:[
      ['46',0,'46 is the number in body cells. Gametes have half.'],
      ['23',1,'Correct. Gametes are haploid.'],
      ['92',0,'That would be double a body cell.']]},
    {k:'c', q:'Which is a difference between meiosis and mitosis?', o:[
      ['Meiosis makes genetically different cells; mitosis makes identical ones',1,'Correct.'],
      ['Meiosis is used for growth and repair',0,'That is mitosis.'],
      ['Mitosis makes four cells',0,'Mitosis makes two cells; meiosis makes four.']]},
    {k:'r', points:['Sexual reproduction: two parents, variation; asexual: one parent, clones','Meiosis: two divisions → four haploid, genetically different gametes','Human gametes have 23 chromosomes; body cells 46','Fertilisation restores the diploid number'],
      tip:'Compare meiosis and mitosis in a table: number of cells, chromosome number, identical or different, where and why.'}
  ],
  design:{obj:'Compare sexual and asexual reproduction and explain the role of meiosis.', mis:['Meiosis makes two cells','Gametes have 46 chromosomes'], dec:['Fertilisation is shown as an equation to make the halving logic visible']}
});

addLesson({
  id:'bio-dna', subject:'biology', topic:3, title:'DNA and protein synthesis', emoji:'🧬', mins:9,
  spec:'Topic 3: Genetics (DNA and protein synthesis)',
  terms:{
    'dna':'A polymer made of two strands twisted into a double helix, carrying genetic information.',
    'nucleotide':'The repeating unit of DNA: a sugar, a phosphate and a base.',
    'gene':'A section of DNA that codes for a specific protein.',
    'genome':'The entire genetic material of an organism.',
    'complementary base pairing':'A always pairs with T, and C always pairs with G.'
  },
  steps:[
    {k:'p', cap:'Every cell carries an instruction manual.', vis:{t:'emoji',v:'📖🧬'}, lines:[
      {w:'k',t:'It’s written in [[DNA]], a long molecule shaped like a twisted ladder: a double helix.'}]},
    {k:'p', cap:'The structure of DNA', vis:{t:'cards',items:[['🔗','Two strands','twisted into a double helix'],['🧱','Nucleotides','sugar + phosphate + base'],['🔤','Four bases','A, T, C and G']]}, lines:[
      {w:'k',t:'DNA is a polymer of repeating [[nucleotide|nucleotides]]. The bases on the two strands pair up.'}]},
    {k:'p', cap:'Base pairing', vis:{t:'table',head:['Strand 1','A','T','C','G','A'],rows:[['Strand 2','T','A','G','C','T']],center:1}, lines:[
      {w:'k',t:'[[Complementary base pairing]]: A pairs with T, C pairs with G. Weak hydrogen bonds hold the pairs together.'}]},
    {k:'c', q:'One strand reads A C G T. What is the complementary strand?', o:[
      ['T G C A',1,'Correct: A–T, C–G, G–C, T–A.'],
      ['A C G T',0,'The other strand pairs with it; it isn’t a copy.'],
      ['G T A C',0,'A pairs with T, not G.']]},
    {k:'p', cap:'Genes and proteins', vis:{t:'cards',items:[['📍','Gene','a section of DNA'],['🔢','Triplets','every 3 bases code for 1 amino acid'],['🧩','Protein','a chain of amino acids in a specific order']]}, lines:[
      {w:'k',t:'A [[gene]] codes for a protein. The order of bases decides the order of amino acids.'}]},
    {k:'p', cap:'Making a protein (Higher)', vis:{t:'tl',items:[['Transcription','in the nucleus, the gene is copied into mRNA'],['Travel','mRNA leaves the nucleus to a ribosome'],['Translation','tRNA brings amino acids; the ribosome joins them in order']]}, lines:[
      {w:'z',t:'So DNA stays safe in the nucleus and sends out a copy.'}]},
    {k:'p', cap:'The genome', vis:{t:'cards',items:[['🌍','Human Genome Project','mapped all human genes (completed 2003)'],['💊','Uses','find genes linked to disease; develop treatments']]}, lines:[
      {w:'k',t:'Your [[genome]] is all of your genetic material.'}]},
    {k:'c', q:'How many bases code for one amino acid?', o:[
      ['1',0,'One base on its own isn’t enough.'],
      ['3',1,'Correct: a triplet.'],
      ['4',0,'There are 4 types of base, but 3 bases code for one amino acid.']]},
    {k:'r', points:['DNA: double helix of nucleotides (sugar, phosphate, base)','A–T and C–G complementary pairs','A gene is a section of DNA that codes for a protein','Three bases code for one amino acid','Higher: transcription (mRNA) then translation at ribosomes'],
      tip:'Use the exact words: “complementary base pairing” and “triplet code”.'}
  ],
  design:{obj:'Describe the structure of DNA and how genes code for proteins.', mis:['A pairs with G','Each base codes for one amino acid'], dec:['Base pairing is practised before genes and proteins are introduced']}
});

addLesson({
  id:'bio-inheritance', subject:'biology', topic:3, title:'Inheritance and genetic diagrams', emoji:'👪', mins:10,
  spec:'Topic 3: Genetics (inheritance)',
  terms:{
    'allele':'A different version of the same gene.',
    'dominant':'An allele that is expressed even if only one copy is present.',
    'recessive':'An allele that is only expressed if two copies are present.',
    'genotype':'The alleles an organism has, e.g. Bb.',
    'phenotype':'The characteristic that is expressed, e.g. brown eyes.',
    'homozygous':'Having two identical alleles, e.g. BB or bb.',
    'heterozygous':'Having two different alleles, e.g. Bb.'
  },
  steps:[
    {k:'p', cap:'Zara’s parents both have dimples, but her brother doesn’t.', vis:{t:'emoji',v:'😊😊➡️🙂'}, lines:[
      {w:'z',t:'How can two parents with dimples have a child without them?'},
      {w:'k',t:'Because each gene comes in versions called [[allele|alleles]], and some hide others.'}]},
    {k:'p', cap:'Key words', vis:{t:'table',head:['Word','Example'],rows:[['[[Dominant]] allele','D (dimples): shows with one copy'],['[[Recessive]] allele','d (no dimples): needs two copies'],['[[Homozygous]]','DD or dd'],['[[Heterozygous]]','Dd'],['[[Genotype]]','the letters: Dd'],['[[Phenotype]]','what you see: dimples']]}, lines:[
      {w:'k',t:'Use a capital letter for the dominant allele and the same lower-case letter for the recessive one.'}]},
    {k:'p', cap:'A Punnett square: Dd × Dd', vis:{t:'table',head:['','D','d'],rows:[['D','DD','Dd'],['d','Dd','dd']],center:1}, lines:[
      {w:'k',t:'Each parent passes on one allele. Fill in every box.'},
      {w:'z',t:'3 out of 4 have at least one D: dimples. 1 out of 4 is dd: no dimples. That’s my brother!'}],
      tip:'Write the ratio (3:1), the probability (0.25) or the percentage (25%), whichever the question asks for.'},
    {k:'c', q:'In a Dd × Dd cross, what is the probability of a dd child?', o:[
      ['50%',0,'Only one of the four boxes is dd.'],
      ['25%',1,'Correct: 1 in 4.'],
      ['0%',0,'Both parents carry d, so dd is possible.']]},
    {k:'p', cap:'Boy or girl?', vis:{t:'table',head:['','X','Y'],rows:[['X','XX','XY'],['X','XX','XY']],center:1}, lines:[
      {w:'k',t:'Females are XX and males are XY. Every pregnancy has a 50% chance of a boy and 50% of a girl.'}]},
    {k:'p', cap:'Mendel and family trees', vis:{t:'cards',items:[['🌱','Gregor Mendel','bred pea plants in the 1800s; found that “units” are inherited'],['🌳','Family trees','show how a characteristic is passed through generations']]}, lines:[
      {w:'k',t:'Mendel worked this out before anyone knew about genes or DNA.'}]},
    {k:'c', q:'A person has the genotype Bb. What does this mean?', o:[
      ['They are heterozygous',1,'Correct: two different alleles.'],
      ['They are homozygous recessive',0,'That would be bb.'],
      ['They show the recessive phenotype',0,'With one dominant B, the dominant phenotype shows.']]},
    {k:'r', points:['Alleles: dominant (capital) and recessive (lower case)','Genotype = alleles; phenotype = characteristic','Homozygous: same alleles; heterozygous: different','Punnett squares give ratios and probabilities','XX female, XY male: 50:50 chance'],
      tip:'In genetic diagrams, always show the parents’ genotypes, the gametes, the offspring genotypes and phenotypes.'}
  ],
  design:{obj:'Use genetic terms and Punnett squares to predict inheritance.', mis:['Dominant means more common','A 3:1 ratio guarantees 3 of 4 children'], dec:['A family puzzle opens the lesson and is solved by the Punnett square']}
});

addLesson({
  id:'bio-variation', subject:'biology', topic:3, title:'Variation and mutation', emoji:'🎲', mins:7,
  spec:'Topic 3: Genetics (variation)',
  terms:{
    'variation':'Differences between individuals of the same species.',
    'mutation':'A change in the base sequence of DNA.',
    'continuous variation':'Variation with a range of values, e.g. height.',
    'discontinuous variation':'Variation that falls into separate groups, e.g. blood group.'
  },
  steps:[
    {k:'p', cap:'Zara and her identical twin cousins.', vis:{t:'emoji',v:'👯🤔'}, lines:[
      {w:'z',t:'They have exactly the same genes, but one is taller and one has a scar.'},
      {w:'k',t:'[[Variation]] comes from genes AND from the environment.'}]},
    {k:'p', cap:'Causes of variation', vis:{t:'cards',items:[['🧬','Genetic','eye colour, blood group'],['🌍','Environmental','scars, language, accent'],['🔀','Both','height, weight, many diseases']]}, lines:[
      {w:'k',t:'Most characteristics are affected by both genes and the environment.'}]},
    {k:'p', cap:'Two types of variation', vis:{t:'cards',items:[['📈','Continuous','any value in a range: height, mass'],['📊','Discontinuous','separate groups: blood group, eye colour']]}, lines:[
      {w:'k',t:'[[Continuous variation]] is shown on a line graph or histogram; [[discontinuous variation]] on a bar chart.'}]},
    {k:'c', q:'Which is an example of discontinuous variation?', o:[
      ['Height',0,'Height can be any value in a range: continuous.'],
      ['Blood group',1,'Correct. You are in one group or another.'],
      ['Mass',0,'Mass is continuous.']]},
    {k:'p', cap:'Mutations', vis:{t:'cards',items:[['✏️','Mutation','a change in the DNA base sequence'],['😐','Most','have no effect'],['⚠️','Some','change a protein’s shape and function']]}, lines:[
      {w:'k',t:'A [[mutation]] can change the protein a gene makes. Rarely, a mutation is helpful.'},
      {w:'z',t:'And mutations are the original source of new alleles.'}]},
    {k:'c', q:'Identical twins have different scars. What causes this variation?', o:[
      ['Genes',0,'Identical twins have the same genes.'],
      ['The environment',1,'Correct.'],
      ['Meiosis',0,'Meiosis makes gametes; it doesn’t cause scars.']]},
    {k:'r', points:['Variation is genetic, environmental or both','Continuous: a range of values; discontinuous: separate groups','Mutations change the base sequence; most have no effect','Mutations are the source of new alleles'],
      tip:'Identical twins are useful evidence: any differences between them must be environmental.'}
  ],
  design:{obj:'Explain the causes and types of variation and the effects of mutations.', mis:['All mutations are harmful','Variation is only genetic'], dec:['Identical twins make the gene vs environment idea concrete']}
});
