/* Physics 1PH0: Topics 6–9 (Radioactivity, Astronomy, Energy: forces doing work, Forces and their effects) */

/* ===================== TOPIC 6 ===================== */

addLesson({
  id:'phy-atom', subject:'physics', topic:6, title:'The atom and isotopes', emoji:'⚛️', mins:7,
  spec:'Topic 6: Radioactivity',
  terms:{'nucleus':'The tiny, dense centre of an atom, containing protons and neutrons.','isotopes':'Atoms of the same element with different numbers of neutrons.','energy levels':'Fixed distances from the nucleus where electrons can be found.','ion':'An atom that has lost or gained electrons, so it has a charge.'},
  steps:[
    {k:'p', cap:'An atom is mostly empty space.', vis:{t:'cards',items:[['⚛️','Atom radius','about 1 × 10⁻¹⁰ m'],['🔴','Nucleus','about 100 000 times smaller than the atom'],['⚖️','Mass','almost all in the nucleus']]}, lines:[
      {w:'k',t:'If an atom were a football stadium, the [[nucleus]] would be a pea in the middle.'}]},
    {k:'p', cap:'Particles', vis:{t:'table',head:['Particle','Charge','Relative mass','Where'],rows:[['proton','+1','1','nucleus'],['neutron','0','1','nucleus'],['electron','−1','about 1/2000','energy levels']]}, lines:[
      {w:'k',t:'Atoms have equal numbers of protons and electrons, so they’re neutral overall.'}]},
    {k:'p', cap:'Electrons and light', vis:{t:'cards',items:[['⬆️','Absorb EM radiation','electron moves to a higher [[energy levels|energy level]]'],['⬇️','Emit EM radiation','electron drops back down'],['➕','Lose an electron','the atom becomes a positive [[ion]]']]}, lines:[
      {w:'z',t:'So atoms can give out light when electrons drop down.'}]},
    {k:'c', q:'Where is almost all the mass of an atom?', o:[
      ['In the nucleus',1,'Correct.'],
      ['In the electrons',0,'Electrons have tiny mass.'],
      ['Spread evenly through the atom',0,'The atom is mostly empty space.']]},
    {k:'p', cap:'Isotopes', vis:{t:'table',head:['','Carbon-12','Carbon-14'],rows:[['Protons','6','6'],['Neutrons','6','8'],['Stable?','yes','no: radioactive']]}, lines:[
      {w:'k',t:'[[Isotopes]] have the same protons but different neutrons. Some isotopes are unstable and radioactive.'}]},
    {k:'c', q:'How many neutrons does uranium-238 have? (Atomic number 92)', o:[
      ['146',1,'Correct: 238 − 92.'],
      ['92',0,'92 is the number of protons.'],
      ['238',0,'238 is protons + neutrons.']]},
    {k:'r', points:['Atom radius ~1 × 10⁻¹⁰ m; nucleus far smaller but holds most mass','Protons +1, neutrons 0, electrons −1','Electrons move between energy levels by absorbing or emitting EM radiation','Isotopes: same protons, different neutrons; some are radioactive'],
      tip:'Neutrons = mass number − atomic number.'}
  ],
  design:{obj:'Describe the structure of the atom, energy levels and isotopes.', mis:['Electrons are in the nucleus','The nucleus is most of the atom’s volume'], dec:['Scale analogy before numbers']}
});

addLesson({
  id:'phy-decay', subject:'physics', topic:6, title:'Radioactive decay and radiation', emoji:'☢️', mins:9,
  spec:'Topic 6: Radioactivity',
  terms:{'radioactive decay':'When an unstable nucleus gives out radiation to become more stable. It is random.','alpha particle':'Two protons and two neutrons (a helium nucleus). Highly ionising, stopped by paper.','beta particle':'A high-speed electron from the nucleus. Stopped by a few mm of aluminium.','gamma ray':'High-energy EM radiation from the nucleus. Reduced by thick lead or concrete.','background radiation':'Low-level radiation around us all the time, from natural and man-made sources.','irradiation':'Being exposed to radiation from an outside source.','contamination':'Radioactive atoms getting onto or into an object.'},
  steps:[
    {k:'p', cap:'Some nuclei are unstable.', vis:{t:'emoji',v:'⚛️➡️☢️'}, lines:[
      {w:'k',t:'[[Radioactive decay]] is random: you can’t predict when a nucleus will decay.'}]},
    {k:'p', cap:'Types of radiation', vis:{t:'table',head:['Type','What it is','Stopped by','Ionising'],rows:[['[[Alpha particle|Alpha]] α','2 protons + 2 neutrons','paper, skin, a few cm of air','strongly'],['[[Beta particle|Beta]] β⁻','fast electron','a few mm of aluminium','medium'],['[[Gamma ray|Gamma]] γ','EM wave','thick lead or concrete (reduces it)','weakly'],['Neutron','neutron','thick concrete','indirectly']]}, lines:[
      {w:'z',t:'The most ionising is the easiest to stop.'}]},
    {k:'c', q:'Which radiation is stopped by a sheet of paper?', o:[
      ['Alpha',1,'Correct.'],
      ['Beta',0,'Beta needs a few mm of aluminium.'],
      ['Gamma',0,'Gamma needs thick lead or concrete.']]},
    {k:'p', cap:'Nuclear equations', vis:{t:'code',v:'Alpha decay: mass number −4, atomic number −2\n²²⁶Ra → ²²²Rn + ⁴He\n\nBeta decay: mass number same, atomic number +1\n(a neutron turns into a proton and an electron)'}, lines:[
      {w:'k',t:'Mass numbers and atomic numbers must balance on both sides. Gamma doesn’t change either.'}]},
    {k:'p', cap:'Background radiation', vis:{t:'cards',items:[['🪨','Natural','rocks (radon gas), cosmic rays, food'],['🏥','Man-made','medical X-rays, nuclear tests and accidents']]}, lines:[
      {w:'k',t:'[[Background radiation]] is always around. Subtract it from readings in experiments.'}]},
    {k:'p', cap:'Irradiation vs contamination', vis:{t:'table',head:['','Irradiation','Contamination'],rows:[['What','exposed to radiation from outside','radioactive atoms get on or in you'],['Stops when','you move away from the source','only when the material is removed or decays'],['Protection','distance, shielding, limited time','gloves, masks, tongs']]}, lines:[
      {w:'k',t:'[[Irradiation]] doesn’t make an object radioactive. [[Contamination]] does.'}]},
    {k:'c', q:'In beta decay, what happens to the atomic number?', o:[
      ['It increases by 1',1,'Correct: a neutron becomes a proton.'],
      ['It decreases by 2',0,'That happens in alpha decay.'],
      ['It stays the same',0,'That’s gamma emission.']]},
    {k:'r', points:['Decay is random','Alpha: helium nucleus, stopped by paper, most ionising','Beta: electron, stopped by aluminium','Gamma: EM wave, reduced by lead/concrete, least ionising','Alpha: mass −4, atomic −2; beta: atomic +1','Irradiation vs contamination'],
      tip:'Check nuclear equations by adding mass numbers and atomic numbers on each side.'}
  ],
  design:{obj:'Describe alpha, beta, gamma and neutron radiation, write nuclear equations and compare irradiation and contamination.', mis:['Irradiated food becomes radioactive','Gamma is the most ionising'], dec:['A single comparison table for the four radiation types']}
});

addLesson({
  id:'phy-halflife', subject:'physics', topic:6, title:'Half-life and uses of radiation', emoji:'⏳', mins:8,
  spec:'Topic 6: Radioactivity',
  terms:{'half-life':'The time taken for half the radioactive nuclei in a sample to decay, or for the activity to halve.','activity':'The rate at which a source decays, measured in becquerels (Bq).','tracer':'A radioactive substance put into the body to show how an organ is working.'},
  steps:[
    {k:'p', cap:'Random, but predictable in bulk', vis:{t:'emoji',v:'🎲🎲🎲➡️📉'}, lines:[
      {w:'k',t:'You can’t predict one nucleus, but a large sample always halves in the same time: its [[half-life]].'}]},
    {k:'p', cap:'Halving', vis:{t:'table',head:['Half-lives passed','Activity (Bq)'],rows:[['0','800'],['1','400'],['2','200'],['3','100']]}, lines:[
      {w:'k',t:'[[Activity]] is measured in becquerels: 1 Bq = 1 decay per second.'}]},
    {k:'c', q:'A source has activity 240 Bq and a half-life of 2 days. What is its activity after 6 days?', o:[
      ['30 Bq',1,'Correct: 6 days is 3 half-lives: 240 → 120 → 60 → 30.'],
      ['80 Bq',0,'It halves each time; it doesn’t divide by 3.'],
      ['0 Bq',0,'It never quite reaches zero.']]},
    {k:'p', cap:'Using radiation in medicine', vis:{t:'cards',items:[['🧪','Tracers','gamma emitters with short half-lives, to image organs'],['🎯','Radiotherapy','gamma beams or implants to kill cancer cells'],['🧼','Sterilising','gamma kills bacteria on equipment']]}, lines:[
      {w:'k',t:'A [[tracer]] needs a short half-life so it doesn’t stay radioactive in the body for long.'}]},
    {k:'p', cap:'Benefits and risks', vis:{t:'table',head:['Benefits','Risks'],rows:[['diagnose and treat disease','damage to healthy cells'],['sterilise without heat','mutations, cancer'],['','staff exposure: minimise time, keep distance, use shielding']]}, lines:[
      {w:'z',t:'Doctors weigh up the benefit against the risk for each patient.'}]},
    {k:'c', q:'Why should a medical tracer have a short half-life?', o:[
      ['So it doesn’t stay radioactive in the body for long',1,'Correct.'],
      ['So it is more ionising',0,'Half-life doesn’t decide how ionising it is.'],
      ['So it lasts for years',0,'That would be dangerous for the patient.']]},
    {k:'r', points:['Half-life: time for activity (or number of nuclei) to halve','Activity in becquerels (Bq)','Count half-lives, halving each time','Medical uses: tracers, radiotherapy, sterilising','Balance benefits and risks'],
      tip:'Read half-life from a graph: find the starting activity, halve it, read across to the time.'}
  ],
  design:{obj:'Use half-life in calculations and evaluate medical uses of radiation.', mis:['After two half-lives, nothing is left','Half-life depends on sample size'], dec:['Halving table precedes the multi-step checkpoint']}
});

addLesson({
  id:'phy-fission', subject:'physics', topic:6, title:'Fission and fusion', emoji:'💥', mins:7,
  spec:'Topic 6: Radioactivity (Physics only)',
  terms:{'nuclear fission':'The splitting of a large nucleus, such as uranium-235, into two smaller nuclei, releasing energy and neutrons.','chain reaction':'When neutrons released by fission cause further fissions.','control rods':'Rods that absorb neutrons to control the rate of fission in a reactor.','moderator':'A material that slows neutrons down so they can cause fission.','nuclear fusion':'Joining two light nuclei to make a heavier one, releasing energy.'},
  steps:[
    {k:'p', cap:'Splitting the atom', vis:{t:'tl',items:[['1','A slow neutron is absorbed by a uranium-235 nucleus.'],['2','The nucleus splits into two smaller nuclei.'],['3','2 or 3 neutrons and lots of energy are released.'],['4','Those neutrons can cause more fissions: a [[chain reaction]].']]}, lines:[
      {w:'k',t:'That’s [[nuclear fission]].'}]},
    {k:'p', cap:'Inside a nuclear reactor', vis:{t:'cards',items:[['🪨','Fuel rods','uranium'],['💧','Moderator','slows neutrons down (e.g. graphite or water)'],['🛑','Control rods','absorb neutrons; lowered to slow the reaction'],['♨️','Coolant','carries heat away to make steam']]}, lines:[
      {w:'k',t:'[[Control rods]] keep the chain reaction steady. The [[moderator]] slows neutrons so they can be absorbed.'}]},
    {k:'c', q:'What do control rods do in a reactor?', o:[
      ['Absorb neutrons to control the rate of fission',1,'Correct.'],
      ['Slow neutrons down',0,'That’s the moderator.'],
      ['Produce extra neutrons',0,'They absorb neutrons.']]},
    {k:'p', cap:'Fusion: the power of the Sun', vis:{t:'cards',items:[['☀️','Fusion','hydrogen nuclei join to make helium'],['🌡️','Needs','huge temperatures and pressures'],['⚡','Releases','more energy per kg than fission']]}, lines:[
      {w:'k',t:'[[Nuclear fusion]] powers stars. It’s very hard to do on Earth because nuclei repel each other.'}]},
    {k:'c', q:'Why is fusion hard to achieve on Earth?', o:[
      ['Nuclei are positive and repel, so huge temperatures and pressures are needed',1,'Correct.'],
      ['There’s no hydrogen on Earth',0,'There’s plenty of hydrogen.'],
      ['It releases too little energy',0,'It releases a lot of energy.']]},
    {k:'r', points:['Fission: neutron + U-235 → two smaller nuclei + 2–3 neutrons + energy','Chain reaction; controlled by control rods; moderator slows neutrons','Fusion: light nuclei join; powers stars; needs extreme conditions'],
      tip:'Fission splits, fusion fuses. Don’t mix them up.'}
  ],
  design:{obj:'Describe fission, chain reactions, reactor control and fusion.', mis:['Control rods slow neutrons','Fusion happens in nuclear power stations today'], dec:['Fission and fusion in separate panels with matching layout']}
});

/* ===================== TOPIC 7 ===================== */

addLesson({
  id:'phy-orbits', subject:'physics', topic:7, title:'The Solar System and orbits', emoji:'🪐', mins:7,
  spec:'Topic 7: Astronomy (Physics only)',
  terms:{'geocentric model':'An old model with the Earth at the centre of the universe.','heliocentric model':'A model with the Sun at the centre of the Solar System.','orbit':'The curved path of one object around another, caused by gravity.'},
  steps:[
    {k:'p', cap:'What’s at the centre?', vis:{t:'tl',items:[['Ptolemy','[[geocentric model]]: Earth at the centre'],['Copernicus (1500s)','[[heliocentric model]]: Sun at the centre'],['Galileo (1610)','used a telescope to see moons orbiting Jupiter: evidence that not everything orbits Earth']]}, lines:[
      {w:'k',t:'Better observations changed the model.'}]},
    {k:'p', cap:'Our Solar System', vis:{t:'cards',items:[['☀️','One star','the Sun'],['🌍','Eight planets','orbit the Sun'],['🌙','Moons','orbit planets'],['☄️','Others','dwarf planets, comets, asteroids']]}, lines:[
      {w:'k',t:'Gravity keeps everything in [[orbit]].'}]},
    {k:'p', cap:'Orbits', vis:{t:'cards',items:[['🎯','Gravity','pulls towards the centre'],['🔄','Constant speed','but direction changes, so velocity changes'],['📏','Smaller orbit','must move faster to stay in orbit']]}, lines:[
      {w:'z',t:'It’s circular motion again, with gravity as the centre-seeking force.'}]},
    {k:'c', q:'What did Galileo observe that supported the heliocentric model?', o:[
      ['Moons orbiting Jupiter',1,'Correct.'],
      ['The Sun orbiting the Earth',0,'That would support the geocentric model.'],
      ['Black holes',0,'Black holes weren’t known then.']]},
    {k:'c', q:'A satellite moves to a smaller orbit. What must happen to its speed?', o:[
      ['It must increase',1,'Correct. Gravity is stronger closer in.'],
      ['It must decrease',0,'Closer orbits need higher speeds.'],
      ['It stays the same',0,'The speed must change to stay in a stable orbit.']]},
    {k:'r', points:['Geocentric → heliocentric model, supported by Galileo','Solar System: Sun, 8 planets, moons, dwarf planets, comets, asteroids','Gravity provides the force for orbits','Smaller stable orbit → faster speed'],
      tip:'In orbits, speed can be constant while velocity changes.'}
  ],
  design:{obj:'Describe models of the Solar System and explain orbital motion.', mis:['Satellites stay up because there’s no gravity in space','Speed and velocity both stay constant in orbit'], dec:['Historical timeline shows evidence-driven change']}
});

addLesson({
  id:'phy-stars', subject:'physics', topic:7, title:'The life cycle of stars', emoji:'⭐', mins:7,
  spec:'Topic 7: Astronomy (Physics only)',
  terms:{'nebula':'A cloud of dust and gas where stars form.','main sequence':'The long, stable stage of a star’s life, when fusion pushes out as hard as gravity pulls in.','supernova':'A huge explosion at the end of a very massive star’s life.','black hole':'A region where gravity is so strong that not even light can escape.'},
  steps:[
    {k:'p', cap:'Stars are born in clouds', vis:{t:'tl',items:[['Nebula','gravity pulls dust and gas together'],['Protostar','it gets hotter as it collapses'],['Main sequence','fusion starts; outward pressure balances gravity']]}, lines:[
      {w:'k',t:'A star is born in a [[nebula]] and spends most of its life on the [[main sequence]].'}]},
    {k:'p', cap:'A star like the Sun', vis:{t:'tl',items:[['Red giant','hydrogen runs out; the star swells'],['White dwarf','the core shrinks and cools']]}, lines:[
      {w:'z',t:'Our Sun will become a red giant in about 5 billion years.'}]},
    {k:'p', cap:'A much bigger star', vis:{t:'tl',items:[['Red supergiant','swells hugely'],['[[Supernova]]','explodes'],['Neutron star or [[black hole]]','depending on the mass left behind']]}, lines:[
      {w:'k',t:'Supernovae spread heavy elements through space. The atoms in your body were made inside stars!'}]},
    {k:'c', q:'What keeps a main-sequence star stable?', o:[
      ['Outward pressure from fusion balances inward gravity',1,'Correct.'],
      ['It has stopped fusion',0,'Fusion is happening throughout the main sequence.'],
      ['It is very cold',0,'Stars are extremely hot.']]},
    {k:'c', q:'What will our Sun become at the very end of its life?', o:[
      ['A white dwarf',1,'Correct.'],
      ['A black hole',0,'Only much more massive stars can form black holes.'],
      ['A supernova',0,'The Sun isn’t massive enough to explode.']]},
    {k:'r', points:['Nebula → protostar → main sequence','Sun-sized: red giant → white dwarf','Massive: red supergiant → supernova → neutron star or black hole','Main sequence: fusion pressure balances gravity'],
      tip:'Learn both paths as two separate chains.'}
  ],
  design:{obj:'Describe the life cycles of stars of different masses.', mis:['All stars become black holes','Stars burn like fires'], dec:['Two branches shown as separate timelines']}
});

addLesson({
  id:'phy-bigbang', subject:'physics', topic:7, title:'The Big Bang and red-shift', emoji:'🌌', mins:7,
  spec:'Topic 7: Astronomy (Physics only)',
  terms:{'red-shift':'An increase in the wavelength of light from galaxies moving away from us.','big bang theory':'The theory that the universe began from a very small, hot, dense point and has been expanding ever since.','cmb radiation':'Cosmic microwave background radiation: microwaves coming from all directions, left over from the early universe.','steady state theory':'An old theory that the universe has always existed and new matter is created as it expands.'},
  steps:[
    {k:'p', cap:'Light from distant galaxies is stretched', vis:{t:'cards',items:[['🔴','Red-shift','light’s wavelength is longer than expected'],['🏃','Means','the galaxy is moving away'],['📏','Further galaxies','have bigger red-shift: moving away faster']]}, lines:[
      {w:'k',t:'[[Red-shift]] shows that the universe is expanding.'},
      {w:'z',t:'Like a siren sounding lower as an ambulance drives away.'}]},
    {k:'p', cap:'Two theories', vis:{t:'table',head:['','Big Bang','Steady State'],rows:[['Beginning','started from a tiny, hot, dense point','always existed'],['Expanding?','yes','yes, with new matter created'],['Explains CMB?','yes','no']]}, lines:[
      {w:'k',t:'Both theories explain red-shift, but only the [[Big Bang theory]] explains [[CMB radiation]].'}]},
    {k:'c', q:'What does red-shift tell us about distant galaxies?', o:[
      ['They are moving away from us',1,'Correct.'],
      ['They are getting hotter',0,'Red-shift is about movement, not temperature.'],
      ['They are moving towards us',0,'That would be blue-shift.']]},
    {k:'p', cap:'The evidence that decided it', vis:{t:'cards',items:[['📡','CMB radiation','discovered in 1965; comes from every direction'],['🌡️','Explained by Big Bang','leftover radiation from the hot early universe']]}, lines:[
      {w:'k',t:'The [[steady state theory]] couldn’t explain the CMB, so most scientists now accept the Big Bang.'}]},
    {k:'c', q:'Which evidence supports the Big Bang but not the Steady State theory?', o:[
      ['Cosmic microwave background radiation',1,'Correct.'],
      ['Red-shift',0,'Both theories can explain red-shift.'],
      ['The Moon’s orbit',0,'That isn’t evidence for either.']]},
    {k:'r', points:['Red-shift: galaxies moving away; further ones faster','Universe is expanding','Big Bang: started small, hot, dense','CMB radiation supports the Big Bang, not Steady State'],
      tip:'Name both pieces of evidence: red-shift AND CMB.'}
  ],
  design:{obj:'Explain red-shift and the evidence for the Big Bang theory.', mis:['Red-shift means stars are red','The Big Bang was an explosion in space'], dec:['Theories compared in one table, with the deciding evidence last']}
});

/* ===================== TOPIC 8 ===================== */

addLesson({
  id:'phy-work', subject:'physics', topic:8, title:'Work done and power', emoji:'🏋️', mins:7,
  spec:'Topic 8: Energy – forces doing work',
  terms:{'work done':'Energy transferred when a force moves an object: force × distance.','power':'The rate of energy transfer: energy ÷ time. Measured in watts (W).','watt':'1 watt = 1 joule per second.'},
  steps:[
    {k:'p', cap:'Pushing a box across the floor', vis:{t:'code',v:'work done (J) = force (N) × distance (m)\nE = F × d\n\n50 N push over 4 m:  E = 50 × 4 = 200 J'}, lines:[
      {w:'k',t:'[[Work done]] is the energy transferred when a force moves something.'},
      {w:'z',t:'If the box doesn’t move, no work is done, however hard I push!'}]},
    {k:'p', cap:'Power', vis:{t:'code',v:'power (W) = energy transferred (J) ÷ time (s)\nP = E ÷ t\n\n200 J in 10 s:  P = 200 ÷ 10 = 20 W'}, lines:[
      {w:'k',t:'[[Power]] is how fast energy is transferred. 1 [[watt]] = 1 J per second.'}]},
    {k:'c', q:'A lift transfers 6000 J in 20 s. What is its power?', o:[
      ['300 W',1,'Correct: 6000 ÷ 20.'],
      ['120 000 W',0,'Divide energy by time.'],
      ['0.003 W',0,'That’s time ÷ energy.']]},
    {k:'p', cap:'Same work, different power', vis:{t:'cards',items:[['🐢','Walk upstairs','same work, takes longer: less power'],['🏃','Run upstairs','same work, quicker: more power']]}, lines:[
      {w:'z',t:'Running and walking up the same stairs does the same work. Only the power changes.'}]},
    {k:'c', q:'How much work is done lifting a 20 N bag 1.5 m?', o:[
      ['30 J',1,'Correct: 20 × 1.5.'],
      ['13.3 J',0,'Multiply force by distance.'],
      ['21.5 J',0,'Multiply, don’t add.']]},
    {k:'r', points:['Work done = force × distance (J)','Power = energy ÷ time (W)','1 W = 1 J/s','Same work done faster = more power'],
      tip:'Work done and energy transferred are the same thing, both in joules.'}
  ],
  design:{obj:'Calculate work done and power.', mis:['Holding something still does work','Power and energy are the same'], dec:['Stairs comparison separates work from power']}
});

/* ===================== TOPIC 9 ===================== */

addLesson({
  id:'phy-vectors', subject:'physics', topic:9, title:'Vectors and resultant forces', emoji:'➡️', mins:7,
  spec:'Topic 9: Forces and their effects',
  terms:{'resultant force':'The single force with the same effect as all the forces acting together.','free body diagram':'A diagram showing all the forces acting on one object, as arrows.','equilibrium':'When the resultant force on an object is zero.'},
  steps:[
    {k:'p', cap:'A tug of war', vis:{t:'emoji',v:'🧑‍🤝‍🧑⬅️🪢➡️🧑‍🤝‍🧑'}, lines:[
      {w:'k',t:'Forces are vectors. What matters is the [[resultant force]].'}]},
    {k:'p', cap:'Adding forces in a line', vis:{t:'table',head:['Forces','Resultant'],rows:[['10 N right + 6 N right','16 N right'],['10 N right + 6 N left','4 N right'],['8 N right + 8 N left','0 N: balanced']]}, lines:[
      {w:'k',t:'Same direction: add. Opposite directions: subtract.'}]},
    {k:'c', q:'A 30 N force acts right and a 12 N force acts left. What is the resultant?', o:[
      ['18 N right',1,'Correct: 30 − 12, in the direction of the bigger force.'],
      ['42 N right',0,'Opposite forces subtract.'],
      ['18 N left',0,'The bigger force is to the right.']]},
    {k:'p', cap:'Free body diagrams', vis:{t:'cards',items:[['⬆️','Normal reaction','from the surface'],['⬇️','Weight','from gravity'],['⬅️','Friction / drag','opposes motion'],['➡️','Thrust / driving force','pushes forward']]}, lines:[
      {w:'k',t:'A [[free body diagram]] shows every force on ONE object, with arrows sized to the force.'}]},
    {k:'p', cap:'Balanced forces', vis:{t:'cards',items:[['⚖️','Equilibrium','resultant force = 0'],['🧍','If still','stays still'],['🚗','If moving','keeps the same velocity']]}, lines:[
      {w:'k',t:'When forces are balanced, the object is in [[equilibrium]]. Higher: you can resolve forces at angles with a scale drawing.'}]},
    {k:'c', q:'A car moves at constant velocity. What is the resultant force on it?', o:[
      ['Zero',1,'Correct: constant velocity means balanced forces.'],
      ['Forwards',0,'A forward resultant would make it accelerate.'],
      ['Equal to its weight',0,'Weight is balanced by the normal force.']]},
    {k:'r', points:['Same direction: add; opposite: subtract','Free body diagrams show all forces on one object','Resultant zero = equilibrium: still or constant velocity','Higher: resolve forces with scale drawings'],
      tip:'Give the direction with every resultant force.'}
  ],
  design:{obj:'Calculate resultant forces and draw free body diagrams.', mis:['A moving object always has a resultant force','Forgetting direction in answers'], dec:['Tug of war introduces vectors intuitively']}
});

addLesson({
  id:'phy-moments', subject:'physics', topic:9, title:'Moments, levers and gears', emoji:'⚙️', mins:8,
  spec:'Topic 9: Forces and their effects (Physics only)',
  terms:{'moment':'The turning effect of a force: force × perpendicular distance from the pivot.','pivot':'The point an object turns around.','principle of moments':'For balance, total clockwise moments = total anticlockwise moments.'},
  steps:[
    {k:'p', cap:'Why is a door handle far from the hinge?', vis:{t:'emoji',v:'🚪↩️'}, lines:[
      {w:'k',t:'Further from the [[pivot]], the same force gives a bigger turning effect: a bigger [[moment]].'}]},
    {k:'p', cap:'Calculating moments', vis:{t:'code',v:'moment (N m) = force (N) × perpendicular distance from pivot (m)\n\n20 N pushed 0.5 m from the hinge:  20 × 0.5 = 10 N m'}, lines:[
      {w:'z',t:'So a long spanner makes undoing a bolt easier.'}]},
    {k:'p', cap:'Balancing a see-saw', vis:{t:'code',v:'principle of moments:\nclockwise moments = anticlockwise moments\n\n300 N child sits 2 m left of the pivot.\nHow much force is needed 3 m to the right?\n300 × 2 = F × 3  →  F = 600 ÷ 3 = 200 N'}, lines:[
      {w:'k',t:'The [[principle of moments]] lets a smaller force balance a bigger one, if it acts further away.'}]},
    {k:'c', q:'A 40 N force acts 0.25 m from a pivot. What is the moment?', o:[
      ['10 N m',1,'Correct: 40 × 0.25.'],
      ['160 N m',0,'Multiply force by distance; don’t divide.'],
      ['40.25 N m',0,'Multiply, don’t add.']]},
    {k:'p', cap:'Levers and gears', vis:{t:'cards',items:[['🔧','Levers','a small force far from the pivot moves a big load'],['⚙️','Gears','a small gear turning a big gear: slower turning but a bigger moment']]}, lines:[
      {w:'k',t:'Levers and gears transmit the rotational effect of forces.'}]},
    {k:'c', q:'Why is it easier to open a door by pushing far from the hinge?', o:[
      ['A bigger distance gives a bigger moment for the same force',1,'Correct.'],
      ['The door is lighter there',0,'The door’s mass is the same.'],
      ['There is less friction there',0,'Friction isn’t the reason.']]},
    {k:'r', points:['Moment = force × perpendicular distance (N m)','Balanced: clockwise moments = anticlockwise moments','Levers: small force far from pivot moves a big load','Gears transmit turning effects'],
      tip:'Use the perpendicular distance from the pivot to the line of the force.'}
  ],
  design:{obj:'Calculate moments, apply the principle of moments and explain levers and gears.', mis:['Moment depends only on force','Using distance along the object, not perpendicular'], dec:['Door handle opener uses an everyday action']}
});
