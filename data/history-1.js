/* History 1HI0 Paper 1: Medicine in Britain c1250–present, and the British sector of the Western Front 1914–18 */

/* ===================== TOPIC 1: MEDICINE ===================== */

addLesson({
  id:'his-med-medieval', subject:'history', topic:1, title:'Medieval medicine, c1250–c1500', emoji:'🕯️', mins:9,
  spec:'Medicine in Britain: c1250–c1500',
  terms:{'four humours':'The idea that the body has four liquids (blood, phlegm, yellow bile, black bile) that must be kept in balance.','miasma':'The belief that disease was caused by bad air from rotting matter.','galen':'A Roman doctor whose ideas, based on Hippocrates, dominated medieval medicine.','black death':'The plague that reached England in 1348 and killed perhaps a third to a half of the population.'},
  steps:[
    {k:'p', cap:'England, 1348. A terrifying disease arrives.', vis:{t:'emoji',v:'🕯️🐀😷'}, lines:[
      {w:'z',t:'What did people think was making them ill?'},
      {w:'k',t:'They had no idea about germs. Their explanations came from religion and from ancient Greek and Roman doctors.'}]},
    {k:'p', cap:'Ideas about cause', vis:{t:'table',head:['Type','Explanation'],rows:[['Religious','God sent disease as a punishment for sin'],['Supernatural','the position of the stars and planets (astrology)'],['Rational','the [[Four Humours]] were out of balance; [[miasma]] (bad air)']]}, lines:[
      {w:'k',t:'The Four Humours came from Hippocrates and [[Galen]]. Too much of one humour made you ill.'}]},
    {k:'p', cap:'Why did the old ideas last so long?', vis:{t:'cards',items:[['⛪','The Church','controlled universities and taught Galen'],['📜','Respect for the past','Galen’s books were treated as correct'],['🚫','No dissection','doctors rarely questioned what they were taught']]}, lines:[
      {w:'z',t:'So nobody was allowed to prove Galen wrong.'}]},
    {k:'c', q:'According to the Four Humours, what caused illness?', o:[
      ['An imbalance of the body’s four liquids',1,'Correct.'],
      ['Germs entering the body',0,'Germ theory wasn’t developed until the 1860s.'],
      ['Bad luck only',0,'People had several explanations, including the humours, God and miasma.']]},
    {k:'p', cap:'Treatment and prevention', vis:{t:'table',head:['Treatment','Based on'],rows:[['bloodletting and purging','rebalancing the humours'],['prayer and pilgrimage','religious ideas'],['herbal remedies','long tradition; some worked'],['carrying sweet herbs, cleaning streets','avoiding miasma']]}, lines:[
      {w:'k',t:'Care came from physicians, apothecaries, barber-surgeons, and hospitals run by the Church.'}]},
    {k:'p', cap:'The Black Death, 1348–49', vis:{t:'cards',items:[['🙏','Religious','prayer, fasting, flagellants whipping themselves'],['🌿','Miasma','burning herbs, avoiding bad air'],['🩸','Humours','bloodletting'],['🏃','Avoid it','some fled the towns']]}, lines:[
      {w:'k',t:'None of these stopped the [[Black Death]], because nobody knew it was spread by fleas on rats.'}]},
    {k:'c', q:'Why did people burn sweet-smelling herbs during the Black Death?', o:[
      ['They believed bad air (miasma) spread disease',1,'Correct.'],
      ['To kill the fleas',0,'They didn’t know fleas spread plague.'],
      ['To make the patient sleep',0,'The aim was to clean the air.']]},
    {k:'r', points:['Causes: God, astrology, Four Humours, miasma','The Church and respect for Galen kept ideas the same','Treatments: bloodletting, purging, prayer, herbs','Black Death 1348–49: responses based on religion, miasma and humours'],
      tip:'Use the key factors: religion, government, individuals, science and technology, attitudes.'}
  ],
  design:{obj:'Explain medieval ideas about the cause, treatment and prevention of disease.', mis:['Medieval people were simply stupid','All medieval treatments were useless'], dec:['Ideas grouped as religious, supernatural and rational to match exam language']}
});

addLesson({
  id:'his-med-renaissance', subject:'history', topic:1, title:'The Renaissance, c1500–c1700', emoji:'📖', mins:9,
  spec:'Medicine in Britain: c1500–c1700',
  terms:{'renaissance':'A period of renewed interest in learning and science from about 1500.','vesalius':'Andreas Vesalius, who in 1543 published accurate anatomy drawings and proved Galen wrong on several points.','harvey':'William Harvey, who in 1628 showed that blood circulates around the body, pumped by the heart.','royal society':'A society founded in 1660 to share scientific ideas and experiments.'},
  steps:[
    {k:'p', cap:'New ideas spread faster than ever.', vis:{t:'cards',items:[['🖨️','Printing press','books copied quickly and accurately'],['🔬','Observation','learning by looking and experimenting'],['🏛️','Royal Society (1660)','scientists shared and checked each other’s work']]}, lines:[
      {w:'k',t:'In the [[Renaissance]], people began questioning old authorities like Galen.'}]},
    {k:'p', cap:'Three key individuals', vis:{t:'table',head:['Person','Discovery'],rows:[['[[Vesalius]] (1543)','accurate anatomy from dissection; showed Galen made mistakes'],['[[Harvey]] (1628)','blood circulates; the heart is a pump'],['Sydenham','careful observation of patients and symptoms']]}, lines:[
      {w:'z',t:'So people started trusting what they could see over what old books said.'}]},
    {k:'c', q:'What did William Harvey discover?', o:[
      ['That blood circulates, pumped by the heart',1,'Correct.'],
      ['Germs cause disease',0,'That came from Pasteur in the 1860s.'],
      ['The first vaccine',0,'That was Jenner in 1796.']]},
    {k:'p', cap:'But treatments barely changed', vis:{t:'cards',items:[['🩸','Still used','bloodletting and purging'],['🐸','Transference','trying to move disease to an object or animal'],['🙏','Religion','still mattered to people']]}, lines:[
      {w:'k',t:'Knowledge of the body improved, but doctors still couldn’t explain what caused disease.'}]},
    {k:'p', cap:'The Great Plague, 1665', vis:{t:'table',head:['Action','Reason'],rows:[['houses with plague sealed and marked with a red cross','stop it spreading'],['searchers recorded deaths','find out how many died'],['cats and dogs killed; fires lit in streets','believed to spread miasma'],['public gatherings banned','avoid contact']]}, lines:[
      {w:'k',t:'Local governments took more action than in 1348, but still didn’t know plague was spread by fleas.'}]},
    {k:'c', q:'Why was the printing press important for medicine?', o:[
      ['New ideas, like Vesalius’s, could be copied and shared quickly',1,'Correct.'],
      ['It cured the plague',0,'It didn’t treat disease directly.'],
      ['It made dissection illegal',0,'It had nothing to do with dissection laws.']]},
    {k:'r', points:['Printing press, observation and the Royal Society spread new ideas','Vesalius (anatomy, 1543), Harvey (circulation, 1628), Sydenham (observation)','Treatments changed little','Great Plague 1665: more government action, still no knowledge of cause'],
      tip:'Explain both change (knowledge) and continuity (treatment) in this period.'}
  ],
  design:{obj:'Assess how far medicine changed in the Renaissance.', mis:['Vesalius and Harvey changed treatments immediately','The Great Plague was understood'], dec:['Change and continuity panels placed side by side']}
});

addLesson({
  id:'his-med-1700s', subject:'history', topic:1, title:'Medicine in the 18th and 19th centuries', emoji:'🔬', mins:10,
  spec:'Medicine in Britain: c1700–c1900',
  terms:{'vaccination':'Giving a weakened or related form of a disease to create immunity. Jenner used cowpox against smallpox in 1796.','germ theory':'Pasteur’s theory (1861) that microorganisms cause disease.','anaesthetic':'A substance that stops pain during surgery, e.g. chloroform.','antiseptic':'A substance that kills germs, e.g. Lister’s carbolic acid.','public health act':'Laws to improve living conditions. The 1875 Act forced councils to provide clean water and sewers.'},
  steps:[
    {k:'p', cap:'Smallpox: the deadliest disease of the 1700s', vis:{t:'tl',items:[['1796','Edward Jenner notices milkmaids who catch cowpox don’t get smallpox'],['Test','he gives a boy cowpox, then smallpox: the boy stays healthy'],['1853','[[vaccination]] against smallpox made compulsory']]}, lines:[
      {w:'z',t:'But he didn’t know WHY it worked?'},
      {w:'k',t:'No, that came later. Some people also opposed it, for religious reasons or out of fear.'}]},
    {k:'p', cap:'Germ theory changes everything', vis:{t:'cards',items:[['🇫🇷','Pasteur (1861)','[[germ theory]]: microorganisms cause disease'],['🇩🇪','Koch','identified specific bacteria: TB (1882), cholera (1883)']]}, lines:[
      {w:'k',t:'For the first time, doctors knew the real cause of infectious disease.'}]},
    {k:'c', q:'Who published germ theory in 1861?', o:[
      ['Louis Pasteur',1,'Correct.'],
      ['Edward Jenner',0,'Jenner developed vaccination in 1796.'],
      ['William Harvey',0,'Harvey discovered blood circulation.']]},
    {k:'p', cap:'Safer surgery', vis:{t:'table',head:['Problem','Solution'],rows:[['Pain','[[anaesthetic|anaesthetics]]: chloroform, James Simpson (1847)'],['Infection','[[antiseptic|antiseptics]]: carbolic acid, Joseph Lister (1867)'],['Dirty hospitals','Florence Nightingale: clean wards and trained nurses']]}, lines:[
      {w:'z',t:'Some surgeons resisted Lister: carbolic acid stung and slowed operations down.'}]},
    {k:'p', cap:'Public health', vis:{t:'tl',items:[['1854','John Snow links cholera to a water pump on Broad Street, London'],['1858','the “Great Stink” leads to Bazalgette’s London sewers'],['1875','[[Public Health Act]]: councils must provide clean water and sewers']]}, lines:[
      {w:'k',t:'Government began to take responsibility for people’s health.'}]},
    {k:'c', q:'What did John Snow show in 1854?', o:[
      ['Cholera was linked to contaminated water from a pump',1,'Correct.'],
      ['Chloroform stopped pain',0,'That was Simpson.'],
      ['Smallpox could be prevented with cowpox',0,'That was Jenner.']]},
    {k:'r', points:['Jenner: smallpox vaccination (1796)','Pasteur: germ theory (1861); Koch: identified bacteria','Simpson: chloroform (1847); Lister: carbolic acid (1867); Nightingale: hospitals','Snow (1854), Great Stink (1858), Public Health Act (1875)'],
      tip:'Link each development to a factor: individuals, science and technology, government.'}
  ],
  design:{obj:'Explain key developments in medicine in the 18th and 19th centuries.', mis:['Jenner understood germs','Everyone welcomed new ideas immediately'], dec:['Grouped by problem: disease cause, surgery, public health']}
});

addLesson({
  id:'his-med-modern', subject:'history', topic:1, title:'Modern medicine, c1900–present', emoji:'🧬', mins:9,
  spec:'Medicine in Britain: c1900–present',
  terms:{'penicillin':'The first antibiotic, discovered by Fleming in 1928 and developed for mass use by Florey and Chain in the 1940s.','nhs':'National Health Service: free healthcare for everyone in Britain, set up in 1948.','dna':'The molecule that carries genetic information; its structure was identified in 1953.','magic bullet':'A chemical that targets a specific microbe without harming the body, e.g. Salvarsan 606 (1909).'},
  steps:[
    {k:'p', cap:'A mouldy dish, 1928', vis:{t:'tl',items:[['1928','Alexander Fleming notices mould killing bacteria: [[penicillin]]'],['1940s','Florey and Chain develop it as a medicine'],['WWII','US government funding allows mass production']]}, lines:[
      {w:'k',t:'Fleming discovered it, but war, government money and teamwork turned it into a life-saving drug.'}]},
    {k:'p', cap:'Earlier: the first magic bullet', vis:{t:'cards',items:[['🎯','Salvarsan 606 (1909)','a [[magic bullet]] against syphilis, by Ehrlich’s team']]}, lines:[
      {w:'z',t:'606 because they tried hundreds of compounds first!'}]},
    {k:'c', q:'Why was penicillin mass-produced in the 1940s?', o:[
      ['War created demand and governments funded production',1,'Correct.'],
      ['Fleming produced it alone',0,'Florey, Chain and government funding were essential.'],
      ['It was discovered in the 1940s',0,'It was discovered in 1928.']]},
    {k:'p', cap:'Diagnosis and genetics', vis:{t:'cards',items:[['📸','X-rays and scans','see inside the body (CT, MRI)'],['🩸','Blood tests','find disease early'],['🧬','[[DNA]] (1953)','structure found by Crick and Watson, using Franklin’s data'],['🗺️','Human Genome Project','mapped human genes (completed 2003)']]}, lines:[
      {w:'k',t:'Science and technology transformed diagnosis.'}]},
    {k:'p', cap:'The NHS, 1948', vis:{t:'cards',items:[['🏥','Free care','for everyone, paid for by taxes'],['💉','Prevention','vaccination campaigns, screening'],['🚭','Lifestyle','campaigns, e.g. the 2007 smoking ban in public places']]}, lines:[
      {w:'k',t:'The [[NHS]] made government central to health care.'}]},
    {k:'p', cap:'Case study: lung cancer', vis:{t:'table',head:['Area','Developments'],rows:[['Cause','1950s research linked smoking to lung cancer'],['Diagnosis','X-rays, CT scans, biopsies'],['Treatment','surgery, radiotherapy, chemotherapy, transplants'],['Prevention','advertising bans, warnings, smoking ban (2007)']]}, lines:[
      {w:'z',t:'So it combines science, technology and government action.'}]},
    {k:'c', q:'When was the NHS set up?', o:[
      ['1948',1,'Correct.'],
      ['1875',0,'1875 was the Public Health Act.'],
      ['1928',0,'1928 was Fleming’s discovery of penicillin.']]},
    {k:'r', points:['Magic bullet: Salvarsan 606 (1909)','Penicillin: Fleming 1928; Florey and Chain 1940s; government funding','Diagnosis: X-rays, scans, blood tests; DNA (1953); Human Genome Project','NHS (1948); prevention campaigns','Lung cancer: cause, diagnosis, treatment, prevention'],
      tip:'For “how far” questions, weigh the role of individuals against government and technology.'}
  ],
  design:{obj:'Explain developments in modern medicine and the role of government.', mis:['Fleming alone made penicillin available','The NHS started in the 1800s'], dec:['Lung cancer case study pulls all factors together']}
});

/* ===================== TOPIC 2: WESTERN FRONT ===================== */

addLesson({
  id:'his-wf-trenches', subject:'history', topic:2, title:'The trench system and conditions', emoji:'🪖', mins:9,
  spec:'The British sector of the Western Front, 1914–18',
  terms:{'trench system':'The network of front-line, support, reserve and communication trenches.','no man’s land':'The ground between the two sides’ front-line trenches.','trench foot':'A painful condition caused by standing in cold, wet trenches, which could lead to gangrene.','shrapnel':'Pieces of metal from exploding shells.','gas gangrene':'A deadly infection caused by bacteria from the soil entering wounds.'},
  steps:[
    {k:'p', cap:'The Western Front: a line of trenches through Belgium and France', vis:{t:'tl',items:[['Front line','faced the enemy across [[no man’s land]]'],['Support trench','behind the front, for back-up'],['Reserve trench','further back, for reinforcements'],['Communication trenches','linked them all, for men and supplies']]}, lines:[
      {w:'k',t:'Trenches were dug in a zigzag pattern so that an explosion or attacker couldn’t sweep along the whole line.'}]},
    {k:'p', cap:'Conditions', vis:{t:'cards',items:[['💧','Mud and water','caused [[trench foot]]'],['🐀','Rats and lice','spread disease; lice caused trench fever'],['🥶','Cold','frostbite in winter'],['😵','Shell shock','severe mental trauma']]}, lines:[
      {w:'z',t:'Even without fighting, the trenches made men ill.'}]},
    {k:'p', cap:'Weapons and wounds', vis:{t:'table',head:['Weapon','Injury'],rows:[['Rifles and machine guns','bullet wounds'],['Artillery shells','[[shrapnel]] wounds: the most common'],['Gas (chlorine from 1915, then phosgene and mustard gas)','burns, blindness, choking']]}, lines:[
      {w:'k',t:'Farm soil got into wounds, causing infections like [[gas gangrene]]. Brodie helmets (from 1915) reduced head wounds.'}]},
    {k:'c', q:'What caused most wounds on the Western Front?', o:[
      ['Shrapnel from artillery shells',1,'Correct.'],
      ['Bayonets',0,'Bayonet wounds were rare.'],
      ['Gas',0,'Gas caused fewer casualties than shellfire.']]},
    {k:'p', cap:'Key battles', vis:{t:'table',head:['Battle','Year','Medical point'],rows:[['Ypres','1914–17','first major chlorine gas attack (1915)'],['Somme','1916','huge casualties; system overwhelmed'],['Arras','1917','tunnels with an underground hospital'],['Cambrai','1917','tanks; stored blood used']]}, lines:[
      {w:'k',t:'Know where these were and what they show about medical care.'}]},
    {k:'c', q:'What caused trench foot?', o:[
      ['Standing for long periods in cold, wet trenches',1,'Correct.'],
      ['Gas attacks',0,'Gas damaged lungs, eyes and skin.'],
      ['Rats biting soldiers',0,'Rats spread disease but didn’t cause trench foot.']]},
    {k:'r', points:['Front line, support, reserve and communication trenches; zigzag layout','Conditions: trench foot, lice, rats, cold, shell shock','Wounds: shrapnel, bullets, gas; infection from soil','Battles: Ypres, Somme, Arras, Cambrai'],
      tip:'This is the historic environment. Expect source questions about what a source shows and how useful it is.'}
  ],
  design:{obj:'Describe the trench system, conditions and the injuries soldiers suffered.', mis:['Most deaths were from gas','Trenches were straight lines'], dec:['Links to the background lesson on why the war started']}
});

addLesson({
  id:'his-wf-treatment', subject:'history', topic:2, title:'Injuries, treatment and the chain of evacuation', emoji:'🚑', mins:9,
  spec:'The British sector of the Western Front, 1914–18',
  terms:{'chain of evacuation':'The system that moved wounded soldiers from the front line to hospitals, getting more specialist care at each stage.','casualty clearing station':'A medical unit a few miles behind the lines where surgery was done.','thomas splint':'A splint that kept a broken leg straight and still, greatly reducing deaths from leg fractures.','fany':'First Aid Nursing Yeomanry: women volunteers who drove ambulances and ran supply lines.'},
  steps:[
    {k:'p', cap:'A soldier is wounded in no man’s land.', vis:{t:'emoji',v:'🪖💥🚑'}, lines:[
      {w:'k',t:'He’d move through the [[chain of evacuation]], getting better care at each stage.'}]},
    {k:'p', cap:'The chain of evacuation', vis:{t:'tl',items:[['1','Stretcher bearers carry him from the battlefield'],['2','Regimental Aid Post: basic first aid, close to the front'],['3','Dressing stations: wounds cleaned and dressed'],['4','[[Casualty Clearing Station]]: surgery, a few miles back'],['5','Base hospital on the coast'],['6','Britain, for long-term care']]}, lines:[
      {w:'z',t:'The further back, the more specialist the care.'}]},
    {k:'c', q:'Where were most operations carried out in the chain of evacuation?', o:[
      ['Casualty Clearing Stations',1,'Correct.'],
      ['Regimental Aid Posts',0,'They gave first aid only.'],
      ['In the front-line trench',0,'Surgery wasn’t possible there.']]},
    {k:'p', cap:'Medical developments', vis:{t:'table',head:['Development','Impact'],rows:[['[[Thomas splint]]','deaths from broken thigh bones fell dramatically'],['Mobile X-ray units','found bullets and shrapnel'],['Blood transfusions and storage','blood stored and used at Cambrai (1917)'],['Wound irrigation (Carrel–Dakin)','a constant antiseptic flow cleaned wounds'],['Plastic surgery (Harold Gillies)','rebuilt faces with skin grafts']]}, lines:[
      {w:'k',t:'War pushed doctors to try new methods quickly.'}]},
    {k:'p', cap:'Who helped', vis:{t:'cards',items:[['👩‍⚕️','Nurses','in hospitals and clearing stations'],['🚑','[[FANY]]','women drove ambulances'],['🐴','Transport','horses, then motor ambulances, trains and barges']]}, lines:[
      {w:'z',t:'Getting the wounded back quickly saved many lives.'}]},
    {k:'c', q:'What did the Thomas splint do?', o:[
      ['Kept broken legs still, greatly reducing deaths',1,'Correct.'],
      ['Removed shrapnel from wounds',0,'Shrapnel was found with X-rays and removed by surgeons.'],
      ['Stored blood',0,'Blood storage was a separate development.']]},
    {k:'r', points:['Chain: stretcher bearers → RAP → dressing stations → CCS → base hospital → Britain','Developments: Thomas splint, mobile X-rays, blood storage, wound irrigation, plastic surgery','FANY, nurses and transport were vital'],
      tip:'Learn the chain in order; questions often ask about one stage.'}
  ],
  design:{obj:'Describe the chain of evacuation and medical developments on the Western Front.', mis:['Surgery happened in the trenches','Women had no role at the front'], dec:['The chain is shown as numbered stages']}
});
