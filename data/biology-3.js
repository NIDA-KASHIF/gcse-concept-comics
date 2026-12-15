/* Biology 1BI0: Topic 7 (Animal coordination and homeostasis), Topic 8 (Exchange and transport), Topic 9 (Ecosystems) */

/* ===================== TOPIC 7 ===================== */

addLesson({
  id:'bio-hormones', subject:'biology', topic:7, title:'Hormones and the endocrine system', emoji:'🧪', mins:8,
  spec:'Topic 7: Animal coordination, control and homeostasis',
  terms:{
    'hormone':'A chemical messenger made by a gland and carried in the blood to a target organ.',
    'endocrine system':'The system of glands that release hormones into the blood.',
    'target organ':'The organ a hormone acts on.',
    'adrenaline':'A hormone from the adrenal glands that prepares the body for “fight or flight”.',
    'negative feedback':'A response that reverses a change, bringing a level back to normal.'
  },
  steps:[
    {k:'p', cap:'Zara has to give a speech. Her heart pounds.', vis:{t:'emoji',v:'🎤😰💓'}, lines:[
      {w:'k',t:'That’s [[adrenaline]], a [[hormone]]. Hormones are chemical messengers carried in the blood.'},
      {w:'z',t:'Slower than nerves, but the effect lasts longer.'}]},
    {k:'p', cap:'The main glands', vis:{t:'table',head:['Gland','Hormone(s)'],rows:[['Pituitary','FSH, LH, TSH, ADH, growth hormone'],['Thyroid','thyroxine'],['Adrenal glands','adrenaline'],['Pancreas','insulin, glucagon'],['Ovaries','oestrogen, progesterone'],['Testes','testosterone']]}, lines:[
      {w:'k',t:'Together these make the [[endocrine system]]. The pituitary is called the “master gland” because it controls other glands.'}]},
    {k:'c', q:'Which gland releases insulin?', o:[
      ['Thyroid',0,'The thyroid releases thyroxine.'],
      ['Pancreas',1,'Correct.'],
      ['Pituitary',0,'The pituitary releases hormones like FSH and ADH.']]},
    {k:'p', cap:'Fight or flight', vis:{t:'cards',items:[['💓','Heart rate','increases'],['🫁','Breathing','faster'],['💪','Muscles','get more blood, oxygen and glucose'],['🍬','Liver','turns glycogen into glucose']]}, lines:[
      {w:'k',t:'Adrenaline gets the body ready to fight or run away. Its [[target organ|target organs]] include the heart and liver.'}]},
    {k:'p', cap:'Thyroxine and negative feedback (Higher)', vis:{t:'tl',items:[['1','Thyroxine level falls.'],['2','The pituitary releases more TSH.'],['3','TSH makes the thyroid release more thyroxine.'],['4','When thyroxine is high, TSH release is reduced.']]}, lines:[
      {w:'k',t:'Thyroxine controls metabolic rate. Its level is kept steady by [[negative feedback]].'}]},
    {k:'c', q:'What is negative feedback?', o:[
      ['A response that reverses a change to bring a level back to normal',1,'Correct.'],
      ['A response that makes a change even bigger',0,'That would be positive feedback.'],
      ['When a hormone stops working',0,'Negative feedback is normal control.']]},
    {k:'r', points:['Hormones: chemical messengers carried in the blood to target organs','Glands: pituitary, thyroid, adrenal, pancreas, ovaries, testes','Adrenaline: fight or flight','Higher: thyroxine controlled by negative feedback'],
      tip:'Compare nerves and hormones: nerves are fast and short-lived; hormones are slower and longer-lasting.'}
  ],
  design:{obj:'Describe the endocrine system, the effects of adrenaline and negative feedback.', mis:['Hormones travel along nerves','The pituitary only makes one hormone'], dec:['A familiar feeling (nerves before a speech) introduces adrenaline']}
});

addLesson({
  id:'bio-glucose', subject:'biology', topic:7, title:'Blood glucose and diabetes', emoji:'🍬', mins:8,
  spec:'Topic 7: Animal coordination, control and homeostasis',
  terms:{
    'insulin':'A hormone from the pancreas that lowers blood glucose by helping cells take in glucose and the liver store it as glycogen.',
    'glucagon':'A hormone from the pancreas that raises blood glucose by making the liver convert glycogen to glucose (Higher).',
    'glycogen':'A storage carbohydrate made from glucose, stored in the liver and muscles.',
    'homeostasis':'Keeping the internal conditions of the body constant.'
  },
  steps:[
    {k:'p', cap:'After lunch, Zara’s blood glucose rises.', vis:{t:'emoji',v:'🍝📈'}, lines:[
      {w:'k',t:'Your body keeps blood glucose steady. Keeping conditions constant is called [[homeostasis]].'}]},
    {k:'p', cap:'Glucose too high', vis:{t:'tl',items:[['1','The pancreas detects high blood glucose.'],['2','It releases [[insulin]].'],['3','Cells take in glucose; the liver stores it as [[glycogen]].'],['4','Blood glucose falls back to normal.']]}, lines:[
      {w:'z',t:'Insulin is the “store it away” hormone.'}]},
    {k:'p', cap:'Glucose too low (Higher)', vis:{t:'tl',items:[['1','The pancreas detects low blood glucose.'],['2','It releases [[glucagon]].'],['3','The liver converts glycogen back into glucose.'],['4','Blood glucose rises back to normal.']]}, lines:[
      {w:'k',t:'Insulin and glucagon work against each other to keep glucose in range.'}]},
    {k:'c', q:'What does insulin do?', o:[
      ['Raises blood glucose',0,'That is glucagon.'],
      ['Lowers blood glucose',1,'Correct.'],
      ['Turns glycogen into glucose',0,'That is glucagon’s effect.']]},
    {k:'p', cap:'Diabetes', vis:{t:'table',head:['','Type 1','Type 2'],rows:[['Cause','pancreas makes little or no insulin','cells stop responding to insulin properly'],['Usually starts','in childhood','in adults; linked to obesity'],['Treatment','insulin injections','diet, exercise, sometimes medicine']]}, lines:[
      {w:'k',t:'Obesity, measured using BMI or waist:hip ratio, is a major risk factor for type 2 diabetes.'}]},
    {k:'c', q:'Which describes type 2 diabetes?', o:[
      ['The body’s cells no longer respond properly to insulin',1,'Correct.'],
      ['The pancreas has stopped making any insulin',0,'That describes type 1.'],
      ['It is caused by a virus',0,'Diabetes is non-communicable.']]},
    {k:'r', points:['Homeostasis keeps internal conditions constant','High glucose → insulin → cells take in glucose; liver stores glycogen','Higher: low glucose → glucagon → glycogen to glucose','Type 1: no insulin; insulin injections','Type 2: cells resist insulin; diet and exercise'],
      tip:'Don’t confuse glycogen (a store), glucagon (a hormone) and glucose (a sugar).'}
  ],
  design:{obj:'Explain how blood glucose is controlled and compare types of diabetes.', mis:['Glycogen and glucagon are the same','Type 2 diabetes means no insulin is made'], dec:['High and low glucose follow the same timeline shape']}
});

addLesson({
  id:'bio-menstrual', subject:'biology', topic:7, title:'The menstrual cycle and contraception', emoji:'📅', mins:8,
  spec:'Topic 7: Animal coordination, control and homeostasis',
  terms:{'menstrual cycle':'The monthly cycle of changes in the uterus lining and the release of an egg.','ovulation':'The release of an egg from an ovary.','fsh':'Follicle-stimulating hormone: from the pituitary; makes an egg mature.','lh':'Luteinising hormone: from the pituitary; triggers ovulation.','contraception':'Methods of preventing pregnancy.'},
  steps:[
    {k:'p', cap:'Four hormones control the cycle', vis:{t:'table',head:['Hormone','Made in','Job'],rows:[['[[FSH]]','pituitary','makes an egg mature in the ovary'],['Oestrogen','ovaries','thickens the uterus lining'],['[[LH]]','pituitary','triggers [[ovulation]]'],['Progesterone','ovaries','keeps the lining thick']]}, lines:[
      {w:'k',t:'The [[menstrual cycle]] lasts about 28 days.'}]},
    {k:'p', cap:'Through the cycle', vis:{t:'tl',items:[['Days 1–4','the uterus lining breaks down (a period)'],['Days 4–14','the lining builds up again; an egg matures'],['About day 14','ovulation: an egg is released'],['Days 14–28','the lining is kept thick; if no egg is fertilised, progesterone falls and the cycle restarts']]}, lines:[
      {w:'k',t:'The hormones also control each other. For example, oestrogen stops FSH release.'}]},
    {k:'c', q:'Which hormone triggers ovulation?', o:[
      ['LH',1,'Correct.'],
      ['FSH',0,'FSH makes the egg mature.'],
      ['Progesterone',0,'Progesterone maintains the uterus lining.']]},
    {k:'p', cap:'Contraception', vis:{t:'table',head:['Method','How it works'],rows:[['Pill (oestrogen and progesterone)','stops FSH, so no egg matures'],['Implant or injection','slowly releases progesterone'],['Condom','a barrier: stops sperm reaching the egg, and also protects against STIs']]}, lines:[
      {w:'k',t:'Hormonal [[contraception]] is very effective. Barrier methods also reduce the spread of sexually transmitted infections.'}]},
    {k:'p', cap:'Helping people have children (Higher)', vis:{t:'cards',items:[['💊','Clomifene','helps a woman ovulate'],['🧪','IVF','eggs fertilised outside the body, then embryos placed in the uterus']]}, lines:[
      {w:'k',t:'Hormones can also be used to help people who are struggling to conceive.'}]},
    {k:'c', q:'Which contraception method also protects against STIs?', o:[
      ['The pill',0,'The pill doesn’t stop infections spreading.'],
      ['Condoms',1,'Correct. They are a physical barrier.'],
      ['An implant',0,'Implants don’t stop infections spreading.']]},
    {k:'r', points:['FSH (egg matures), oestrogen (lining builds), LH (ovulation), progesterone (lining maintained)','Ovulation around day 14','Hormonal contraception stops eggs maturing or being released','Condoms are a barrier and protect against STIs','Higher: clomifene and IVF'],
      tip:'Learn which gland makes each hormone: FSH and LH come from the pituitary.'}
  ],
  design:{obj:'Describe the hormones of the menstrual cycle and how contraception works.', mis:['All contraception protects against STIs','Ovulation happens during a period'], dec:['A single table holds all four hormones for quick revision']}
});

addLesson({
  id:'bio-homeostasis', subject:'biology', topic:7, title:'Thermoregulation, osmoregulation and the kidneys', emoji:'🌡️', mins:9,
  spec:'Topic 7: Animal coordination, control and homeostasis (Biology only)',
  terms:{
    'thermoregulation':'Keeping body temperature constant (about 37 °C).',
    'hypothalamus':'The part of the brain that monitors and controls body temperature and water balance.',
    'vasodilation':'Widening of blood vessels near the skin, so more heat is lost.',
    'vasoconstriction':'Narrowing of blood vessels near the skin, so less heat is lost.',
    'osmoregulation':'Controlling the water balance of the body.',
    'adh':'Anti-diuretic hormone: from the pituitary; makes the kidneys reabsorb more water.'
  },
  steps:[
    {k:'p', cap:'Hot day, cold day: Zara stays at about 37 °C.', vis:{t:'emoji',v:'☀️🧍❄️'}, lines:[
      {w:'k',t:'That’s [[thermoregulation]], controlled by the [[hypothalamus]] in the brain.'}]},
    {k:'p', cap:'Too hot or too cold', vis:{t:'table',head:['Too hot','Too cold'],rows:[['[[Vasodilation]]: more blood near the skin','[[Vasoconstriction]]: less blood near the skin'],['Sweating: evaporation cools the skin','Shivering: muscles release heat'],['Hairs lie flat','Hairs stand up to trap air']]}, lines:[
      {w:'z',t:'So I go red when hot because blood moves near my skin.'}]},
    {k:'c', q:'What happens to blood vessels near the skin when you are too cold?', o:[
      ['They widen (vasodilation)',0,'That happens when you’re too hot.'],
      ['They narrow (vasoconstriction)',1,'Correct. Less heat is lost from the skin.'],
      ['They move deeper into the body',0,'Blood vessels don’t move; they narrow.']]},
    {k:'p', cap:'The kidneys', vis:{t:'tl',items:[['Filtration','small molecules are filtered out of the blood into the nephron'],['Selective reabsorption','all glucose, some ions and the water needed are taken back into the blood'],['Excretion','urea, excess water and ions leave as urine']]}, lines:[
      {w:'k',t:'Kidneys control water balance, called [[osmoregulation]], and remove urea.'}]},
    {k:'p', cap:'ADH: water control', vis:{t:'cards',items:[['💧','Too little water','pituitary releases more ADH → more water reabsorbed → small amount of concentrated urine'],['🌊','Too much water','less ADH → less water reabsorbed → lots of dilute urine']]}, lines:[
      {w:'k',t:'[[ADH]] makes the collecting ducts more permeable to water.'}]},
    {k:'p', cap:'Kidney failure', vis:{t:'table',head:['Treatment','Pros','Cons'],rows:[['Dialysis','keeps the person alive','hours, several times a week'],['Transplant','normal life','donor shortage; rejection risk; lifelong drugs']]}, lines:[
      {w:'z',t:'Both have serious downsides.'}]},
    {k:'c', q:'What does ADH do?', o:[
      ['Makes the kidneys reabsorb more water',1,'Correct.'],
      ['Lowers blood glucose',0,'That is insulin.'],
      ['Increases sweating',0,'Sweating is part of thermoregulation.']]},
    {k:'r', points:['Hypothalamus controls temperature and water balance','Too hot: vasodilation, sweating; too cold: vasoconstriction, shivering','Kidneys: filtration, selective reabsorption, excretion of urea','ADH increases water reabsorption','Kidney failure: dialysis or transplant'],
      tip:'Vasodilation and vasoconstriction describe blood vessels changing width; they don’t move.'}
  ],
  design:{obj:'Explain how body temperature and water balance are controlled.', mis:['Blood vessels move closer to the skin','Kidneys filter out glucose permanently'], dec:['Hot and cold responses are paired in one table']}
});

/* ===================== TOPIC 8 ===================== */

addLesson({
  id:'bio-lungs', subject:'biology', topic:8, title:'Gas exchange and the lungs', emoji:'🫁', mins:7,
  spec:'Topic 8: Exchange and transport in animals',
  terms:{'alveoli':'Tiny air sacs in the lungs where gas exchange happens.','gas exchange':'Oxygen diffusing into the blood and carbon dioxide diffusing out.','surface area to volume ratio':'How much surface there is compared with the size of an organism or structure.'},
  steps:[
    {k:'p', cap:'Why can’t we just absorb oxygen through our skin?', vis:{t:'emoji',v:'🐛🧍'}, lines:[
      {w:'k',t:'Small organisms can. But big organisms have a small [[surface area to volume ratio]], so they need special exchange surfaces like lungs.'}]},
    {k:'p', cap:'Inside the lungs', vis:{t:'cards',items:[['🫁','Alveoli','millions of tiny air sacs'],['➡️','Oxygen','diffuses from the air into the blood'],['⬅️','Carbon dioxide','diffuses from the blood into the air']]}, lines:[
      {w:'k',t:'[[Gas exchange]] happens in the [[alveoli]], by diffusion.'}]},
    {k:'p', cap:'Why alveoli are so good at it', vis:{t:'cards',items:[['📐','Huge surface area','millions of alveoli'],['📄','Thin walls','one cell thick: short diffusion distance'],['🩸','Rich blood supply','keeps a steep concentration gradient'],['🌬️','Breathing','brings in fresh air']]}, lines:[
      {w:'z',t:'Big area, short distance, steep gradient. That’s everything that speeds up diffusion.'}]},
    {k:'c', q:'Why does a rich blood supply help gas exchange?', o:[
      ['It keeps a steep concentration gradient',1,'Correct. Oxygen is carried away as soon as it arrives.'],
      ['It makes the alveoli bigger',0,'Blood supply doesn’t change their size.'],
      ['It pushes oxygen in by force',0,'Gases move by diffusion.']]},
    {k:'p', cap:'Fick’s law (Biology only)', vis:{t:'code',v:'rate of diffusion ∝\n  surface area × concentration difference\n  ─────────────────────────────────────\n           thickness of membrane'}, lines:[
      {w:'k',t:'Bigger surface area and gradient speed diffusion up; a thicker membrane slows it down.'}]},
    {k:'c', q:'How thick are the walls of the alveoli?', o:[
      ['One cell thick',1,'Correct. That gives a short diffusion distance.'],
      ['Many cells thick, for strength',0,'Thick walls would slow diffusion.'],
      ['They have no walls',0,'They have very thin walls.']]},
    {k:'r', points:['Large organisms need exchange surfaces (low surface area to volume ratio)','Gas exchange in alveoli by diffusion','Adaptations: large surface area, thin walls, rich blood supply, ventilation','Fick’s law: rate ∝ area × difference ÷ thickness'],
      tip:'For any exchange surface, think: surface area, distance, gradient.'}
  ],
  design:{obj:'Explain why large organisms need exchange surfaces and how alveoli are adapted.', mis:['Oxygen is pumped into the blood','Alveoli walls are thick for protection'], dec:['Adaptations are linked to the three factors affecting diffusion']}
});

addLesson({
  id:'bio-heart', subject:'biology', topic:8, title:'The heart and blood vessels', emoji:'🫀', mins:9,
  spec:'Topic 8: Exchange and transport in animals',
  terms:{
    'double circulation':'Blood passes through the heart twice in each full circuit: once to the lungs and once to the body.',
    'artery':'A blood vessel that carries blood away from the heart at high pressure.',
    'vein':'A blood vessel that carries blood back to the heart at low pressure; has valves.',
    'capillary':'A tiny blood vessel with walls one cell thick, where substances are exchanged.',
    'cardiac output':'The volume of blood pumped by the heart per minute.'
  },
  steps:[
    {k:'p', cap:'The heart is two pumps side by side.', vis:{t:'cards',items:[['🔵','Right side','pumps deoxygenated blood to the lungs'],['🔴','Left side','pumps oxygenated blood to the body']]}, lines:[
      {w:'k',t:'Humans have a [[double circulation]]: blood goes through the heart twice in each full trip.'}]},
    {k:'p', cap:'The route of blood', vis:{t:'tl',items:[['1','Vena cava → right atrium → right ventricle'],['2','Pulmonary artery → lungs (blood picks up oxygen)'],['3','Pulmonary vein → left atrium → left ventricle'],['4','Aorta → body']]}, lines:[
      {w:'k',t:'Valves stop blood flowing backwards.'},
      {w:'z',t:'And the left ventricle has the thickest wall, because it pumps blood all round the body.'}]},
    {k:'c', q:'Which blood vessel carries blood from the heart to the lungs?', o:[
      ['Aorta',0,'The aorta carries blood to the body.'],
      ['Pulmonary artery',1,'Correct.'],
      ['Vena cava',0,'The vena cava brings blood back from the body.']]},
    {k:'p', cap:'Three types of blood vessel', vis:{t:'table',head:['Vessel','Job','Structure'],rows:[['[[Artery]]','away from the heart, high pressure','thick muscular, elastic walls'],['[[Vein]]','back to the heart, low pressure','thin walls, large space inside, valves'],['[[Capillary]]','exchange with cells','walls one cell thick']]}, lines:[
      {w:'k',t:'Each vessel’s structure fits its job.'}]},
    {k:'p', cap:'Cardiac output', vis:{t:'code',v:'cardiac output = stroke volume × heart rate\n\nExample: 70 cm³ per beat × 72 beats/min\n= 5040 cm³ per minute'}, lines:[
      {w:'k',t:'[[Cardiac output]] is how much blood the heart pumps each minute.'}]},
    {k:'c', q:'Why do veins have valves?', o:[
      ['To stop blood flowing backwards at low pressure',1,'Correct.'],
      ['To speed up the blood',0,'Valves only stop backflow.'],
      ['Because blood in veins is at high pressure',0,'Blood in veins is at low pressure.']]},
    {k:'r', points:['Double circulation: right side → lungs, left side → body','Route: vena cava → RA → RV → pulmonary artery → lungs → pulmonary vein → LA → LV → aorta','Left ventricle has the thickest wall','Arteries (thick, elastic), veins (valves), capillaries (one cell thick)','Cardiac output = stroke volume × heart rate'],
      tip:'Arteries go Away from the heart: A for Away.'}
  ],
  design:{obj:'Describe the structure of the heart and blood vessels and calculate cardiac output.', mis:['All arteries carry oxygenated blood','The right ventricle has the thickest wall'], dec:['The route is given as an ordered list, matching exam questions']}
});

addLesson({
  id:'bio-blood', subject:'biology', topic:8, title:'Blood', emoji:'🩸', mins:6,
  spec:'Topic 8: Exchange and transport in animals',
  terms:{'red blood cell':'A cell that carries oxygen; contains haemoglobin and has no nucleus.','haemoglobin':'The red protein in red blood cells that binds to oxygen.','plasma':'The liquid part of blood that carries dissolved substances.','platelets':'Cell fragments that help blood clot.'},
  steps:[
    {k:'p', cap:'Zara cuts her finger. The bleeding soon stops.', vis:{t:'emoji',v:'🩹🩸'}, lines:[
      {w:'k',t:'Blood is made of four parts, each with its own job.'}]},
    {k:'p', cap:'The four components', vis:{t:'table',head:['Part','Job'],rows:[['[[Red blood cell|Red blood cells]]','carry oxygen'],['White blood cells','fight infection'],['[[Platelets]]','help blood clot'],['[[Plasma]]','carries CO₂, glucose, urea, hormones, antibodies']]}, lines:[
      {w:'z',t:'So platelets stopped my cut bleeding.'}]},
    {k:'p', cap:'Red blood cells are adapted', vis:{t:'cards',items:[['🍩','Biconcave shape','large surface area for oxygen'],['🚫','No nucleus','more room for haemoglobin'],['❤️','[[Haemoglobin]]','binds to oxygen']]}, lines:[
      {w:'k',t:'Every feature helps carry more oxygen.'}]},
    {k:'c', q:'Why do red blood cells have no nucleus?', o:[
      ['To make more room for haemoglobin',1,'Correct.'],
      ['So they can divide faster',0,'Without a nucleus they can’t divide at all.'],
      ['To help blood clot',0,'Clotting is the job of platelets.']]},
    {k:'c', q:'Which part of the blood carries urea to the kidneys?', o:[
      ['Plasma',1,'Correct. Urea is dissolved in the plasma.'],
      ['Red blood cells',0,'Red blood cells carry oxygen.'],
      ['Platelets',0,'Platelets help clotting.']]},
    {k:'r', points:['Red blood cells: carry oxygen; biconcave, no nucleus, haemoglobin','White blood cells: fight infection','Platelets: clotting','Plasma: carries dissolved substances'],
      tip:'For adaptation questions, give the feature AND explain how it helps.'}
  ],
  design:{obj:'Describe the components of blood and how red blood cells are adapted.', mis:['Plasma carries oxygen','Red blood cells have a nucleus'], dec:['A short lesson: one table, one adaptation panel']}
});

addLesson({
  id:'bio-respiration', subject:'biology', topic:8, title:'Aerobic and anaerobic respiration', emoji:'🏃', mins:8,
  spec:'Topic 8: Exchange and transport in animals',
  terms:{
    'respiration':'An exothermic reaction in cells that releases energy from glucose.',
    'aerobic respiration':'Respiration that uses oxygen; releases a lot of energy.',
    'anaerobic respiration':'Respiration without oxygen; releases much less energy.',
    'oxygen debt':'The extra oxygen needed after exercise to break down lactic acid.'
  },
  steps:[
    {k:'p', cap:'Zara sprints for the bus. Her legs burn.', vis:{t:'emoji',v:'🏃‍♀️🚌🔥'}, lines:[
      {w:'k',t:'Her muscles need energy fast. That energy comes from [[respiration]], which happens in every living cell.'}]},
    {k:'p', cap:'Aerobic respiration', vis:{t:'eq',l:['glucose','oxygen'],r:['carbon dioxide','water'],sub:'Happens in mitochondria. Releases a lot of energy.'}, lines:[
      {w:'k',t:'[[Aerobic respiration]] uses oxygen. It’s exothermic: it releases energy.'}]},
    {k:'p', cap:'Anaerobic respiration in muscles', vis:{t:'eq',l:['glucose'],r:['lactic acid'],sub:'No oxygen needed. Releases much less energy.'}, lines:[
      {w:'k',t:'When muscles can’t get enough oxygen, they use [[anaerobic respiration]]. Lactic acid builds up and causes fatigue.'},
      {w:'z',t:'That’s the burning feeling!'}]},
    {k:'p', cap:'Paying it back', vis:{t:'cards',items:[['😮‍💨','Oxygen debt','extra oxygen needed after exercise'],['🫁','Why you keep panting','oxygen is used to break down lactic acid']]}, lines:[
      {w:'k',t:'After exercise, you breathe hard to repay the [[oxygen debt]].'}]},
    {k:'p', cap:'Anaerobic in plants and yeast', vis:{t:'eq',l:['glucose'],r:['ethanol','carbon dioxide'],sub:'This is fermentation: used in bread and brewing.'}, lines:[
      {w:'z',t:'The carbon dioxide makes bread rise!'}]},
    {k:'c', q:'What is produced by anaerobic respiration in human muscles?', o:[
      ['Lactic acid',1,'Correct.'],
      ['Ethanol and carbon dioxide',0,'That is anaerobic respiration in yeast and plants.'],
      ['Carbon dioxide and water',0,'Those are the products of aerobic respiration.']]},
    {k:'c', q:'Which type of respiration releases more energy per glucose?', o:[
      ['Aerobic',1,'Correct. It releases much more energy.'],
      ['Anaerobic',0,'Anaerobic respiration releases much less.'],
      ['They release the same',0,'Aerobic releases far more energy.']]},
    {k:'r', points:['Respiration is exothermic and happens in all living cells','Aerobic: glucose + oxygen → carbon dioxide + water (lots of energy)','Anaerobic in muscles: glucose → lactic acid (less energy)','Oxygen debt is repaid after exercise','Yeast and plants: glucose → ethanol + carbon dioxide'],
      tip:'Respiration is not breathing. Breathing moves air; respiration is a chemical reaction in cells.'}
  ],
  design:{obj:'Compare aerobic and anaerobic respiration in humans, plants and yeast.', mis:['Respiration is the same as breathing','Plants don’t respire'], dec:['All three reactions use the same equation layout']}
});

/* ===================== TOPIC 9 ===================== */

addLesson({
  id:'bio-ecosystems', subject:'biology', topic:9, title:'Ecosystems and interdependence', emoji:'🐺', mins:9,
  spec:'Topic 9: Ecosystems and material cycles',
  terms:{
    'ecosystem':'All the organisms in an area, together with their non-living environment.',
    'community':'All the populations of different species living in an area.',
    'interdependence':'Species depending on each other, e.g. for food or pollination.',
    'abiotic':'Non-living factors, e.g. temperature, light, water.',
    'biotic':'Living factors, e.g. predators, competition, disease.',
    'quadrat':'A square frame used to sample organisms in an area.'
  },
  steps:[
    {k:'p', cap:'Levels of organisation', vis:{t:'tl',items:[['Individual','one organism'],['Population','all of one species in an area'],['Community','all the populations in an area'],['Ecosystem','the community plus the non-living environment']]}, lines:[
      {w:'k',t:'An [[ecosystem]] includes living and non-living parts.'}]},
    {k:'p', cap:'What affects a community?', vis:{t:'table',head:['Abiotic (non-living)','Biotic (living)'],rows:[['temperature','predators'],['light','competition'],['water','disease'],['pollutants','food availability']]}, lines:[
      {w:'k',t:'Organisms are affected by [[abiotic]] and [[biotic]] factors.'}]},
    {k:'p', cap:'Depending on each other', vis:{t:'cards',items:[['🐝','Interdependence','e.g. plants need bees for pollination'],['🦗','Parasitism','one gains, the host is harmed: fleas, head lice, tapeworms'],['🤝','Mutualism','both gain: oxpeckers on buffalo; nitrogen-fixing bacteria in legumes']]}, lines:[
      {w:'k',t:'[[Interdependence]] means a change in one species can affect the whole [[community]].'}]},
    {k:'c', q:'Oxpeckers eat ticks off buffalo. Both benefit. This is…', o:[
      ['Mutualism',1,'Correct.'],
      ['Parasitism',0,'In parasitism, one organism is harmed.'],
      ['Competition',0,'Competition is when organisms need the same resource.']]},
    {k:'p', cap:'Sampling with quadrats', vis:{t:'code',v:'estimated population =\n  mean number per quadrat\n  × (total area ÷ quadrat area)\n\nExample: mean 4 daisies per 1 m² quadrat,\nfield 200 m²: 4 × 200 = 800 daisies'}, lines:[
      {w:'k',t:'Place [[quadrat|quadrats]] randomly to estimate population size. Use a belt transect to see how distribution changes across an area.'}]},
    {k:'c', q:'Which is an abiotic factor?', o:[
      ['Light intensity',1,'Correct. It is non-living.'],
      ['Number of predators',0,'Predators are living: biotic.'],
      ['A new disease',0,'Pathogens are living: biotic.']]},
    {k:'r', points:['Individual → population → community → ecosystem','Abiotic (non-living) and biotic (living) factors','Interdependence; parasitism; mutualism','Quadrats estimate population size; transects show distribution'],
      tip:'Place quadrats randomly to avoid bias.'}
  ],
  design:{obj:'Describe ecosystem levels, factors affecting communities, relationships between species, and sampling.', mis:['A community includes non-living things','Parasitism helps both organisms'], dec:['A worked quadrat example comes before any checkpoint']}
});

addLesson({
  id:'bio-biodiversity', subject:'biology', topic:9, title:'Biodiversity and human impact', emoji:'🌍', mins:7,
  spec:'Topic 9: Ecosystems and material cycles',
  terms:{'biodiversity':'The variety of different species in an area.','eutrophication':'When excess nutrients in water cause algae to grow quickly, leading to low oxygen and the death of aquatic life.','non-indigenous species':'A species introduced to an area where it doesn’t naturally live.'},
  steps:[
    {k:'p', cap:'More species means a more stable ecosystem.', vis:{t:'emoji',v:'🐞🦋🐸🌿'}, lines:[
      {w:'k',t:'High [[biodiversity]] means if one species declines, others can fill the gap.'}]},
    {k:'p', cap:'Eutrophication', vis:{t:'tl',items:[['1','Fertiliser washes into a lake.'],['2','Algae grow fast and cover the surface.'],['3','Light is blocked; plants below die.'],['4','Bacteria decompose the dead plants, using up oxygen.'],['5','Fish and other animals die.']]}, lines:[
      {w:'k',t:'[[Eutrophication]] shows how one human action can harm a whole ecosystem.'}]},
    {k:'c', q:'In eutrophication, why do fish die?', o:[
      ['Bacteria decomposing dead plants use up the oxygen',1,'Correct.'],
      ['The fertiliser poisons them',0,'The fertiliser feeds the algae; the lack of oxygen kills the fish.'],
      ['The algae eat the fish',0,'Algae don’t eat fish.']]},
    {k:'p', cap:'Other human impacts', vis:{t:'table',head:['Harmful','Helpful'],rows:[['fish farming: pollution and disease spread to wild fish','conservation of habitats and species'],['[[non-indigenous species|non-indigenous species]]: outcompete local ones','reforestation'],['deforestation, pollution','breeding programmes']]}, lines:[
      {w:'z',t:'So people can reduce biodiversity, but also protect it.'}]},
    {k:'c', q:'Grey squirrels, brought to the UK, outcompeted red squirrels. This is an example of…', o:[
      ['A non-indigenous species reducing biodiversity',1,'Correct.'],
      ['Reforestation',0,'Reforestation is replanting forests.'],
      ['Mutualism',0,'In mutualism both species benefit.']]},
    {k:'r', points:['High biodiversity makes ecosystems more stable','Eutrophication: fertiliser → algae → plants die → decomposers use oxygen → fish die','Harmful: fish farming, non-indigenous species, deforestation','Helpful: conservation, reforestation, breeding programmes'],
      tip:'Eutrophication is a sequence question. Learn the steps in order.'}
  ],
  design:{obj:'Explain how humans affect biodiversity, including eutrophication, and how it can be protected.', mis:['Fertiliser directly kills fish','All introduced species are harmful'], dec:['Eutrophication is shown as a five-step chain']}
});

addLesson({
  id:'bio-cycles', subject:'biology', topic:9, title:'The carbon, water and nitrogen cycles', emoji:'♻️', mins:9,
  spec:'Topic 9: Ecosystems and material cycles',
  terms:{
    'decomposers':'Organisms such as bacteria and fungi that break down dead material and waste.',
    'nitrogen-fixing bacteria':'Bacteria that turn nitrogen gas into nitrogen compounds plants can use; some live in legume root nodules.',
    'nitrifying bacteria':'Bacteria that turn ammonium compounds into nitrates.',
    'denitrifying bacteria':'Bacteria that turn nitrates back into nitrogen gas, often in waterlogged soil.'
  },
  steps:[
    {k:'p', cap:'Atoms get recycled again and again.', vis:{t:'emoji',v:'♻️🌍'}, lines:[
      {w:'k',t:'The carbon in your body may once have been in a dinosaur. Materials cycle through living things and the environment.'}]},
    {k:'p', cap:'The carbon cycle', vis:{t:'table',head:['Removes CO₂ from the air','Adds CO₂ to the air'],rows:[['photosynthesis','respiration'],['','combustion (burning fuels)'],['','decomposition by microorganisms']]}, lines:[
      {w:'k',t:'Carbon moves through organisms by feeding, and [[decomposers]] return it to the air when they respire.'}]},
    {k:'p', cap:'The water cycle', vis:{t:'tl',items:[['Evaporation','water turns to vapour'],['Transpiration','water vapour leaves plants'],['Condensation','vapour cools to form clouds'],['Precipitation','rain, snow and hail fall']]}, lines:[
      {w:'z',t:'And in dry places, people can make drinking water by desalination: removing salt from seawater.'}]},
    {k:'c', q:'Which process removes carbon dioxide from the atmosphere?', o:[
      ['Photosynthesis',1,'Correct.'],
      ['Respiration',0,'Respiration releases CO₂.'],
      ['Combustion',0,'Burning releases CO₂.']]},
    {k:'p', cap:'The nitrogen cycle', vis:{t:'table',head:['Bacteria','What they do'],rows:[['[[Nitrogen-fixing bacteria]]','nitrogen gas → nitrogen compounds (in soil and legume root nodules)'],['Decomposers','dead material and waste → ammonium compounds'],['[[Nitrifying bacteria]]','ammonium → nitrates'],['[[Denitrifying bacteria]]','nitrates → nitrogen gas (in waterlogged soil)']]}, lines:[
      {w:'k',t:'Plants absorb nitrates to make proteins. Farmers can add nitrates with fertilisers or by planting legumes in crop rotation.'}]},
    {k:'c', q:'What do nitrifying bacteria do?', o:[
      ['Turn ammonium compounds into nitrates',1,'Correct.'],
      ['Turn nitrates into nitrogen gas',0,'That is denitrifying bacteria.'],
      ['Absorb nitrogen gas directly into plants',0,'Plants can’t use nitrogen gas.']]},
    {k:'r', points:['Carbon: photosynthesis removes CO₂; respiration, combustion, decomposition add it','Water: evaporation, transpiration, condensation, precipitation','Nitrogen: fixing, decomposing, nitrifying, denitrifying bacteria','Plants take up nitrates to make proteins'],
      tip:'Learn each type of bacteria with its exact before → after.'}
  ],
  design:{obj:'Describe the carbon, water and nitrogen cycles and the role of microorganisms.', mis:['Plants absorb nitrogen gas','Decomposers don’t respire'], dec:['Each cycle is a short table or timeline, not one crowded diagram']}
});

addLesson({
  id:'bio-food-security', subject:'biology', topic:9, title:'Food security', emoji:'🌾', mins:6,
  spec:'Topic 9: Ecosystems and material cycles (Biology only)',
  terms:{'food security':'Having enough safe, nutritious food for everyone.','biofuel':'A fuel made from plants or plant products, e.g. ethanol from sugar cane.'},
  steps:[
    {k:'p', cap:'The world’s population keeps growing.', vis:{t:'emoji',v:'🌍👨‍👩‍👧‍👦🍞'}, lines:[
      {w:'k',t:'[[Food security]] means everyone having enough safe, nutritious food.'}]},
    {k:'p', cap:'Threats to food security', vis:{t:'cards',items:[['📈','Population growth','more people to feed'],['🥩','Changing diets','more meat needs more land and crops'],['🐛','Pests and pathogens','new ones can destroy crops'],['🌡️','Environmental change','droughts and floods'],['⛽','Biofuels','land used for fuel, not food'],['💰','Costs and conflict','high farming costs; war disrupts farming']]}, lines:[
      {w:'z',t:'So it isn’t just about growing more food.'}]},
    {k:'c', q:'Why can growing crops for biofuels threaten food security?', o:[
      ['Land is used for fuel instead of food',1,'Correct.'],
      ['Biofuels make crops poisonous',0,'They don’t make other crops poisonous.'],
      ['Biofuels increase rainfall',0,'That isn’t the issue.']]},
    {k:'p', cap:'Possible solutions', vis:{t:'cards',items:[['🧬','GM crops','higher yields; pest resistance'],['🐞','Biological control','natural predators instead of pesticides'],['🍽️','Less waste','eat food that is currently thrown away'],['🌱','Sustainable farming','protect soil and water for the future']]}, lines:[
      {w:'k',t:'Each solution has benefits and drawbacks, so a mix is usually needed.'}]},
    {k:'c', q:'Which change in diet puts more pressure on food supplies?', o:[
      ['Eating more meat',1,'Correct. Feeding animals needs extra land and crops.'],
      ['Eating more vegetables',0,'Plants are usually a more efficient use of land.'],
      ['Eating seasonal food',0,'That doesn’t increase pressure.']]},
    {k:'r', points:['Food security: enough safe, nutritious food for all','Threats: population, diets, pests, climate, biofuels, costs, conflict','Solutions: GM crops, biological control, less waste, sustainable farming'],
      tip:'In a “discuss” answer, link each threat to a possible solution.'}
  ],
  design:{obj:'Describe factors that affect food security and possible solutions.', mis:['Food security only depends on how much is grown','Biofuels have no effect on food'], dec:['Threats and solutions are laid out as matching card sets']}
});
