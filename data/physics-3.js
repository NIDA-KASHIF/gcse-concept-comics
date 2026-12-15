/* Physics 1PH0: Topics 10–15 (Electricity, Static, Magnetism, Induction, Particle model, Forces and matter) */

/* ===================== TOPIC 10 ===================== */

addLesson({
  id:'phy-circuits', subject:'physics', topic:10, title:'Current and potential difference', emoji:'💡', mins:9,
  spec:'Topic 10: Electricity and circuits',
  terms:{'current':'The rate of flow of electric charge, measured in amps (A).','charge':'A property of particles such as electrons, measured in coulombs (C).','potential difference':'The energy transferred per unit of charge between two points, measured in volts (V).','ammeter':'Measures current; connected in series.','voltmeter':'Measures potential difference; connected in parallel.'},
  steps:[
    {k:'p', cap:'Switch on: the bulb lights at once.', vis:{t:'emoji',v:'🔌💡'}, lines:[
      {w:'k',t:'[[Current]] is the flow of [[charge]]. In metal wires, it’s electrons moving.'}]},
    {k:'p', cap:'Charge and current', vis:{t:'code',v:'charge (C) = current (A) × time (s)\nQ = I × t\n\n2 A for 30 s:  Q = 2 × 30 = 60 C'}, lines:[
      {w:'k',t:'1 amp means 1 coulomb of charge flows past each second.'}]},
    {k:'p', cap:'Potential difference', vis:{t:'code',v:'energy (J) = charge (C) × potential difference (V)\nE = Q × V\n\n60 C through 12 V:  E = 60 × 12 = 720 J'}, lines:[
      {w:'k',t:'[[Potential difference]] (voltage) is the energy transferred per coulomb.'}]},
    {k:'c', q:'A current of 3 A flows for 10 s. How much charge flows?', o:[
      ['30 C',1,'Correct: 3 × 10.'],
      ['0.3 C',0,'Multiply current by time.'],
      ['13 C',0,'Multiply, don’t add.']]},
    {k:'p', cap:'Measuring', vis:{t:'table',head:['Meter','Measures','Connected'],rows:[['[[Ammeter]]','current (A)','in series'],['[[Voltmeter]]','potential difference (V)','in parallel, across the component']]}, lines:[
      {w:'z',t:'Ammeter in the loop, voltmeter across the part.'}]},
    {k:'c', q:'How is a voltmeter connected?', o:[
      ['In parallel, across the component',1,'Correct.'],
      ['In series with the component',0,'That’s how an ammeter is connected.'],
      ['It doesn’t matter',0,'It must be in parallel to measure the pd across a component.']]},
    {k:'r', points:['Current = rate of flow of charge (A)','Q = I × t','Potential difference = energy per charge (V)','E = Q × V','Ammeter in series; voltmeter in parallel'],
      tip:'Learn the units: coulomb (C), amp (A), volt (V), joule (J).'}
  ],
  design:{obj:'Define current and potential difference and use Q = It and E = QV.', mis:['Current is used up in a circuit','Voltmeters go in series'], dec:['Two equations, each with its own worked example']}
});

addLesson({
  id:'phy-resistance', subject:'physics', topic:10, title:'Resistance and I–V graphs', emoji:'〰️', mins:9,
  spec:'Topic 10: Electricity and circuits',
  terms:{'resistance':'How much a component opposes the current, measured in ohms (Ω).','ohmic conductor':'A component where current is directly proportional to potential difference at constant temperature.','diode':'A component that lets current flow in one direction only.','ldr':'Light-dependent resistor: resistance decreases as light intensity increases.','thermistor':'A resistor whose resistance decreases as temperature increases.'},
  steps:[
    {k:'p', cap:'V = I × R', vis:{t:'code',v:'potential difference (V) = current (A) × resistance (Ω)\nV = I × R\n\n12 V across 4 Ω:  I = 12 ÷ 4 = 3 A'}, lines:[
      {w:'k',t:'Higher [[resistance]] means less current for the same potential difference.'}]},
    {k:'c', q:'A current of 0.5 A flows through a 20 Ω resistor. What is the potential difference?', o:[
      ['10 V',1,'Correct: 0.5 × 20.'],
      ['40 V',0,'V = I × R, so multiply.'],
      ['0.025 V',0,'Multiply; don’t divide.']]},
    {k:'p', cap:'I–V graphs', vis:{t:'table',head:['Component','Graph shape','Why'],rows:[['Resistor (fixed temperature)','straight line through origin','[[ohmic conductor]]: constant resistance'],['Filament lamp','curve that flattens','gets hotter, so resistance increases'],['[[Diode]]','current only one way','very high resistance in reverse']]}, lines:[
      {w:'z',t:'The lamp’s resistance goes up as it heats up.'}]},
    {k:'p', cap:'Sensors', vis:{t:'table',head:['Component','Resistance falls when…','Used in'],rows:[['[[LDR]]','light gets brighter','automatic night lights'],['[[Thermistor]]','temperature rises','thermostats, fire alarms']]}, lines:[
      {w:'k',t:'These components let circuits respond to light and temperature.'}]},
    {k:'c', q:'What happens to the resistance of an LDR in the dark?', o:[
      ['It increases',1,'Correct.'],
      ['It decreases',0,'LDR resistance falls in bright light, not darkness.'],
      ['It stays the same',0,'It changes with light intensity.']]},
    {k:'p', cap:'Heating effect', vis:{t:'cards',items:[['🔥','Current heats wires','electrons collide with ions in the metal'],['✅','Useful','kettles, toasters, heaters'],['❌','Wasteful','energy dissipated in wires and devices']]}, lines:[
      {w:'k',t:'Low-resistance wires reduce wasted heating.'}]},
    {k:'r', points:['V = I × R; resistance in ohms','Resistor: straight line I–V graph; lamp: curve; diode: one direction','LDR resistance falls with more light; thermistor falls with higher temperature','Current causes heating: useful or wasteful'],
      tip:'Sketch all three I–V graphs from memory; they appear often.'}
  ],
  design:{obj:'Use V = IR and interpret I–V graphs and sensor behaviour.', mis:['A filament lamp has constant resistance','LDR resistance rises in light'], dec:['Graph shapes described in words with reasons, alongside sketches in class']}
});

addLesson({
  id:'phy-series', subject:'physics', topic:10, title:'Series and parallel circuits', emoji:'🔀', mins:8,
  spec:'Topic 10: Electricity and circuits',
  terms:{'series circuit':'A circuit with only one path for the current.','parallel circuit':'A circuit with more than one path (branch) for the current.'},
  steps:[
    {k:'p', cap:'Two ways to wire lights', vis:{t:'cards',items:[['🔗','Series','one loop; one bulb breaks, all go out'],['🌳','Parallel','several branches; each bulb works on its own']]}, lines:[
      {w:'k',t:'House lights are wired in parallel, so each can be switched separately.'}]},
    {k:'p', cap:'Rules', vis:{t:'table',head:['','Series','Parallel'],rows:[['Current','the same everywhere','splits between branches'],['Potential difference','shared between components','the same across each branch'],['Total resistance','R₁ + R₂','less than the smallest resistor']]}, lines:[
      {w:'z',t:'Adding resistors in parallel gives the current another path, so total resistance goes DOWN.'}]},
    {k:'c', q:'In a [[series circuit]], how does the current compare at different points?', o:[
      ['It is the same everywhere',1,'Correct.'],
      ['It decreases after each component',0,'Current isn’t used up.'],
      ['It splits between components',0,'That happens in a parallel circuit.']]},
    {k:'p', cap:'Series calculation', vis:{t:'code',v:'2 Ω and 4 Ω in series with a 12 V battery\n\ntotal R = 2 + 4 = 6 Ω\nI = V ÷ R = 12 ÷ 6 = 2 A'}, lines:[
      {w:'k',t:'Add resistances in series, then use V = IR.'}]},
    {k:'c', q:'In a [[parallel circuit]], each branch has…', o:[
      ['the same potential difference as the supply',1,'Correct.'],
      ['the same current',0,'Current splits, depending on each branch’s resistance.'],
      ['zero resistance',0,'Each branch has its own resistance.']]},
    {k:'r', points:['Series: same current; pd shared; R total = R₁ + R₂','Parallel: current splits; same pd across each branch; R total less than smallest','One break in series stops everything; parallel branches work separately'],
      tip:'In a parallel circuit, the branch currents add up to the total current.'}
  ],
  design:{obj:'Compare series and parallel circuits and calculate total resistance in series.', mis:['Current is used up in series','Adding parallel resistors increases total resistance'], dec:['A single rules table for both types']}
});

addLesson({
  id:'phy-mains', subject:'physics', topic:10, title:'Power and mains electricity', emoji:'🔌', mins:8,
  spec:'Topic 10: Electricity and circuits',
  terms:{'alternating current':'Current that keeps changing direction. UK mains is 230 V, 50 Hz a.c.','direct current':'Current that flows in one direction only, e.g. from a battery.','live wire':'The brown wire, at 230 V. Carries the alternating potential difference.','earth wire':'The green and yellow safety wire, which stops a metal case becoming live.','fuse':'A thin wire that melts and breaks the circuit if the current is too large.'},
  steps:[
    {k:'p', cap:'Electrical power', vis:{t:'code',v:'P = I × V        230 V × 5 A = 1150 W\nP = I² × R       2² × 10 = 40 W\nE = P × t        2000 W × 60 s = 120 000 J'}, lines:[
      {w:'k',t:'Power is the energy transferred per second. Choose the equation that matches the values you have.'}]},
    {k:'c', q:'A kettle draws 10 A from the 230 V mains. What is its power?', o:[
      ['2300 W',1,'Correct: 10 × 230.'],
      ['23 W',0,'Multiply current by potential difference.'],
      ['240 W',0,'Multiply, don’t add.']]},
    {k:'p', cap:'a.c. and d.c.', vis:{t:'table',head:['','Direct current (d.c.)','Alternating current (a.c.)'],rows:[['Direction','one way','keeps reversing'],['Source','batteries, cells','UK mains: 230 V, 50 Hz']]}, lines:[
      {w:'k',t:'UK mains is [[alternating current]]. Batteries supply [[direct current]].'}]},
    {k:'p', cap:'Inside a three-pin plug', vis:{t:'table',head:['Wire','Colour','Job'],rows:[['[[Live wire|Live]]','brown','carries the 230 V supply'],['Neutral','blue','completes the circuit, at about 0 V'],['[[Earth wire|Earth]]','green and yellow','safety: carries current away if the case becomes live']]}, lines:[
      {w:'k',t:'The [[fuse]] is in the live wire. Too much current melts it and cuts off the supply.'},
      {w:'z',t:'Touching a live wire is dangerous because your body is at 0 V: current flows through you to earth.'}]},
    {k:'c', q:'What colour is the earth wire?', o:[
      ['Green and yellow',1,'Correct.'],
      ['Brown',0,'Brown is live.'],
      ['Blue',0,'Blue is neutral.']]},
    {k:'r', points:['P = IV; P = I²R; E = Pt','Mains: 230 V, 50 Hz a.c.; batteries: d.c.','Live brown, neutral blue, earth green/yellow','Fuse in the live wire; earth wire for safety'],
      tip:'Convert minutes or hours to seconds before using E = Pt.'}
  ],
  design:{obj:'Calculate electrical power and energy and describe mains electricity and plug safety.', mis:['Neutral is the dangerous wire','Mains is direct current'], dec:['All three power equations shown together with examples']}
});

/* ===================== TOPIC 11 ===================== */

addLesson({
  id:'phy-static', subject:'physics', topic:11, title:'Static electricity and electric fields', emoji:'🎈', mins:7,
  spec:'Topic 11: Static electricity (Physics only)',
  terms:{'static electricity':'Charge that builds up on an insulator and stays there.','insulator':'A material that does not let charge flow through it easily.','electric field':'The region around a charged object where another charge feels a force.'},
  steps:[
    {k:'p', cap:'Rub a balloon on your hair…', vis:{t:'emoji',v:'🎈💇‍♀️⚡'}, lines:[
      {w:'k',t:'Friction moves electrons from one [[insulator]] to the other. That’s [[static electricity]].'}]},
    {k:'p', cap:'Who gains, who loses?', vis:{t:'cards',items:[['➖','Gains electrons','becomes negatively charged'],['➕','Loses electrons','becomes positively charged'],['🚫','Only electrons move','positive charges stay put']]}, lines:[
      {w:'z',t:'So the balloon and my hair end up with opposite charges.'}]},
    {k:'p', cap:'Forces between charges', vis:{t:'cards',items:[['↔️','Like charges','repel'],['➡️⬅️','Opposite charges','attract'],['📏','Closer','stronger force']]}, lines:[
      {w:'k',t:'Opposites attract, so my hair sticks to the balloon.'}]},
    {k:'c', q:'A polythene rod gains electrons when rubbed. What is its charge?', o:[
      ['Negative',1,'Correct. Electrons are negative.'],
      ['Positive',0,'Gaining electrons makes it negative.'],
      ['Neutral',0,'It has gained extra negative charge.']]},
    {k:'p', cap:'Uses and dangers', vis:{t:'table',head:['Uses','Dangers'],rows:[['paint spraying: charged droplets spread evenly','sparks when refuelling: can ignite fuel'],['inkjet printers','shocks from charged objects'],['photocopiers','']]}, lines:[
      {w:'k',t:'Earthing removes static charge safely, e.g. fuel tankers are connected to the ground.'}]},
    {k:'c', q:'Why are fuel tankers earthed when refuelling aircraft?', o:[
      ['To stop charge building up and causing a spark',1,'Correct.'],
      ['To make the fuel flow faster',0,'That isn’t the reason.'],
      ['To charge the fuel',0,'The aim is to stop charge building up.']]},
    {k:'p', cap:'Electric fields', vis:{t:'cards',items:[['⚡','Electric field','a region where a charge feels a force'],['➡️','Field lines','point from + to −'],['📈','Stronger','closer to the charge']]}, lines:[
      {w:'k',t:'An [[electric field]] surrounds every charged object.'}]},
    {k:'r', points:['Friction transfers electrons between insulators','Gain electrons → negative; lose → positive','Like charges repel; opposites attract','Uses: paint spraying, printers; dangers: sparks, shocks','Electric field lines point from + to −'],
      tip:'Only ever say electrons move. Positive charges don’t move in static electricity.'}
  ],
  design:{obj:'Explain how static charge builds up, its uses and dangers, and electric fields.', mis:['Positive charges move','Charge is created by rubbing'], dec:['Starts with a classic demonstration students may have tried']}
});

/* ===================== TOPIC 12 ===================== */

addLesson({
  id:'phy-magnets', subject:'physics', topic:12, title:'Magnets and magnetic fields', emoji:'🧲', mins:7,
  spec:'Topic 12: Magnetism and the motor effect',
  terms:{'magnetic field':'The region around a magnet where a magnetic material feels a force.','permanent magnet':'A magnet that produces its own magnetic field all the time.','induced magnet':'A material that becomes magnetic only when it is in a magnetic field.','solenoid':'A coil of wire that produces a magnetic field when current flows through it.'},
  steps:[
    {k:'p', cap:'North and south', vis:{t:'cards',items:[['↔️','Like poles','repel'],['➡️⬅️','Unlike poles','attract'],['🧭','Field lines','go from north to south']]}, lines:[
      {w:'k',t:'A [[magnetic field]] is strongest at the poles, where field lines are closest together.'}]},
    {k:'p', cap:'Permanent vs induced', vis:{t:'table',head:['','Permanent magnet','Induced magnet'],rows:[['Field','always','only inside another field'],['Force','attract or repel','always attracted']]}, lines:[
      {w:'k',t:'An [[induced magnet]] loses most of its magnetism when taken out of the field.'}]},
    {k:'c', q:'Which materials are magnetic?', o:[
      ['Iron, steel, nickel and cobalt',1,'Correct.'],
      ['All metals',0,'Copper and aluminium, for example, aren’t magnetic.'],
      ['Plastic and wood',0,'These aren’t magnetic.']]},
    {k:'p', cap:'Electromagnetism', vis:{t:'cards',items:[['🔁','Wire with current','circular field around it'],['🌀','[[Solenoid]]','field like a bar magnet'],['🔩','Add an iron core','much stronger: an electromagnet']]}, lines:[
      {w:'k',t:'Electromagnets can be switched on and off. Stronger with more current or more turns.'},
      {w:'z',t:'Scrapyard cranes use them to pick up cars!'}]},
    {k:'c', q:'How can an electromagnet be made stronger?', o:[
      ['Increase the current or the number of turns',1,'Correct.'],
      ['Use a plastic core',0,'An iron core makes it stronger.'],
      ['Reverse the current',0,'That reverses the poles, not the strength.']]},
    {k:'r', points:['Like poles repel; unlike attract','Field lines N → S; strongest at the poles','Permanent vs induced magnets','Current in a wire makes a magnetic field; solenoid + iron core = electromagnet'],
      tip:'The Earth has a magnetic field: compasses point to its magnetic north.'}
  ],
  design:{obj:'Describe magnetic fields, permanent and induced magnets, and electromagnets.', mis:['All metals are magnetic','Field lines go from south to north'], dec:['Permanent and induced magnets compared in one table']}
});

addLesson({
  id:'phy-motor', subject:'physics', topic:12, title:'The motor effect', emoji:'🌀', mins:7,
  spec:'Topic 12: Magnetism and the motor effect',
  terms:{'motor effect':'A current-carrying wire in a magnetic field experiences a force.','magnetic flux density':'The strength of a magnetic field, measured in tesla (T).','fleming’s left-hand rule':'A rule to find the direction of the force on a current-carrying wire in a magnetic field.'},
  steps:[
    {k:'p', cap:'Current + magnet = movement', vis:{t:'emoji',v:'⚡🧲➡️🌀'}, lines:[
      {w:'k',t:'A wire carrying current in a magnetic field feels a force. That’s the [[motor effect]].'}]},
    {k:'p', cap:'Fleming’s left-hand rule', vis:{t:'cards',items:[['1️⃣','thuMb','Motion (force)'],['2️⃣','First finger','Field (N → S)'],['3️⃣','seCond finger','Current']]}, lines:[
      {w:'k',t:'Hold thumb, first and second fingers at right angles. That’s [[Fleming’s left-hand rule]].'}]},
    {k:'p', cap:'Size of the force (Higher)', vis:{t:'code',v:'force (N) = magnetic flux density (T) × current (A) × length (m)\nF = B × I × l\n\n0.5 T, 2 A, 0.1 m:  F = 0.5 × 2 × 0.1 = 0.1 N'}, lines:[
      {w:'k',t:'[[Magnetic flux density]] is the strength of the field, in tesla.'}]},
    {k:'c', q:'How could you reverse the force on the wire?', o:[
      ['Reverse the current or the magnetic field',1,'Correct.'],
      ['Use a thicker wire',0,'That doesn’t change the direction.'],
      ['Reverse both the current and the field',0,'Reversing both keeps the force in the same direction.']]},
    {k:'p', cap:'Electric motors', vis:{t:'cards',items:[['🔄','Coil in a field','forces on each side act in opposite directions'],['🔁','Commutator','reverses the current every half turn, so it keeps spinning']]}, lines:[
      {w:'z',t:'Fans, drills, electric cars: all use the motor effect.'}]},
    {k:'c', q:'What is the force on a 0.2 m wire carrying 3 A in a 0.5 T field?', o:[
      ['0.3 N',1,'Correct: 0.5 × 3 × 0.2.'],
      ['3.7 N',0,'Multiply all three values.'],
      ['7.5 N',0,'Multiply; don’t divide by 0.2.']]},
    {k:'r', points:['Motor effect: current in a magnetic field → force','Fleming’s left-hand rule: thumb motion, first finger field, second finger current','Higher: F = BIl','Motors use a coil and commutator'],
      tip:'Reversing current OR field reverses the force; reversing both doesn’t.'}
  ],
  design:{obj:'Explain the motor effect and use F = BIl and Fleming’s left-hand rule.', mis:['Reversing both current and field reverses the force','The wire is pushed along the field lines'], dec:['The finger rule is broken into three cards']}
});

/* ===================== TOPIC 13 ===================== */

addLesson({
  id:'phy-induction', subject:'physics', topic:13, title:'Generators and transformers', emoji:'⚡', mins:9,
  spec:'Topic 13: Electromagnetic induction',
  terms:{'electromagnetic induction':'A potential difference is induced when a wire moves through a magnetic field, or a field changes around it.','generator':'A device that uses electromagnetic induction to turn kinetic energy into electrical energy.','transformer':'A device that changes the size of an alternating potential difference.','national grid':'The network of cables and transformers that carries electricity across the country.'},
  steps:[
    {k:'p', cap:'Move a magnet into a coil…', vis:{t:'emoji',v:'🧲➡️🌀⚡'}, lines:[
      {w:'k',t:'…and a potential difference is induced. That’s [[electromagnetic induction]].'},
      {w:'z',t:'The opposite of the motor effect: movement makes electricity!'}]},
    {k:'p', cap:'Bigger induced pd', vis:{t:'cards',items:[['💨','Move faster',''],['🧲','Stronger magnet',''],['🌀','More turns on the coil','']]}, lines:[
      {w:'k',t:'Reverse the movement or the magnet and the pd reverses.'}]},
    {k:'p', cap:'Generators', vis:{t:'table',head:['Type','Output'],rows:[['Alternator','a.c. (alternating)'],['Dynamo','d.c. (uses a commutator)']]}, lines:[
      {w:'k',t:'A [[generator]] spins a coil in a magnetic field. Power stations use huge ones.'}]},
    {k:'c', q:'Which change would NOT increase the induced potential difference?', o:[
      ['Using fewer turns on the coil',1,'Correct: that would decrease it.'],
      ['Moving the magnet faster',0,'Faster movement increases it.'],
      ['Using a stronger magnet',0,'A stronger magnet increases it.']]},
    {k:'p', cap:'Transformers', vis:{t:'code',v:'Vp ÷ Vs = Np ÷ Ns\n230 V, 1000 primary turns, 50 secondary turns:\nVs = 230 × 50 ÷ 1000 = 11.5 V\n\nVp × Ip = Vs × Is   (100% efficient)\n230 × 0.5 = 11.5 × Is  →  Is = 10 A'}, lines:[
      {w:'k',t:'A [[transformer]] changes alternating pd. Step-up: more turns on the secondary. Step-down: fewer.'}]},
    {k:'p', cap:'The National Grid', vis:{t:'tl',items:[['Power station','generates electricity'],['Step-up transformer','raises pd to very high values, so current is low'],['Cables','low current means less energy wasted as heat'],['Step-down transformer','lowers pd to 230 V for homes']]}, lines:[
      {w:'k',t:'The [[National Grid]] uses high pd and low current to reduce energy losses in cables.'}]},
    {k:'c', q:'Why is electricity transmitted at a very high potential difference?', o:[
      ['To reduce the current, so less energy is wasted heating the cables',1,'Correct.'],
      ['To make the electricity travel faster',0,'Speed isn’t the reason.'],
      ['Because homes need high voltages',0,'Homes need 230 V, so it’s stepped down.']]},
    {k:'r', points:['Moving wire or changing field induces a pd','Bigger pd: faster, stronger magnet, more turns','Alternator a.c., dynamo d.c.','Vp/Vs = Np/Ns; VpIp = VsIs','National Grid: step up to reduce current and losses, step down for homes'],
      tip:'Transformers only work with alternating current.'}
  ],
  design:{obj:'Explain electromagnetic induction, generators, transformers and the National Grid.', mis:['High voltage is used because it travels faster','Transformers work with d.c.'], dec:['Induction is introduced as the reverse of the motor effect']}
});

/* ===================== TOPIC 14 ===================== */

addLesson({
  id:'phy-density', subject:'physics', topic:14, title:'Density', emoji:'🧱', mins:7,
  spec:'Topic 14: Particle model',
  terms:{'density':'Mass per unit volume: ρ = m ÷ V.','displacement':'Finding the volume of an irregular object by measuring how much water it pushes aside.'},
  steps:[
    {k:'p', cap:'Why does a ship float but a coin sink?', vis:{t:'emoji',v:'🚢🪙'}, lines:[
      {w:'k',t:'It’s about [[density]]: how much mass is packed into each unit of volume.'}]},
    {k:'p', cap:'Calculating density', vis:{t:'code',v:'density (kg/m³) = mass (kg) ÷ volume (m³)\nρ = m ÷ V\n\n2 kg in 0.001 m³:  ρ = 2 ÷ 0.001 = 2000 kg/m³\n600 g in 200 cm³:  ρ = 600 ÷ 200 = 3 g/cm³'}, lines:[
      {w:'k',t:'Water is 1000 kg/m³ (1 g/cm³). Less dense objects float on it.'}]},
    {k:'c', q:'A block has mass 400 g and volume 50 cm³. What is its density?', o:[
      ['8 g/cm³',1,'Correct: 400 ÷ 50.'],
      ['20 000 g/cm³',0,'Divide mass by volume.'],
      ['0.125 g/cm³',0,'That’s volume ÷ mass.']]},
    {k:'p', cap:'Density and states', vis:{t:'table',head:['State','Particles','Density'],rows:[['solid','closely packed','high'],['liquid','close but random','high (a little lower)'],['gas','far apart','very low']]}, lines:[
      {w:'z',t:'Same particles, different spacing.'}]},
    {k:'p', cap:'Measuring volume', vis:{t:'cards',items:[['📦','Regular shape','measure and calculate: length × width × height'],['🪨','Irregular shape','[[displacement]]: measure the water it pushes out']]}, lines:[
      {w:'k',t:'For a stone, use a eureka can or measuring cylinder.'}]},
    {k:'c', q:'Why are gases much less dense than solids?', o:[
      ['Their particles are much further apart',1,'Correct.'],
      ['Their particles are lighter',0,'The particles are the same; the spacing changes.'],
      ['Gases have no mass',0,'Gases do have mass.']]},
    {k:'r', points:['ρ = m ÷ V; kg/m³ or g/cm³','Water: 1000 kg/m³','Gases are less dense: particles far apart','Irregular objects: volume by displacement'],
      tip:'Check units match: grams with cm³, or kilograms with m³.'}
  ],
  design:{obj:'Calculate density and explain it with the particle model.', mis:['Heavy objects always sink','Gas particles are lighter'], dec:['Two worked examples show both unit systems']}
});

addLesson({
  id:'phy-heat', subject:'physics', topic:14, title:'Specific heat capacity and latent heat', emoji:'♨️', mins:9,
  spec:'Topic 14: Particle model',
  terms:{'specific heat capacity':'The energy needed to raise the temperature of 1 kg of a substance by 1 °C.','specific latent heat':'The energy needed to change the state of 1 kg of a substance with no change in temperature.','internal energy':'The total kinetic and potential energy of all the particles in a system.'},
  steps:[
    {k:'p', cap:'Sand at the beach is scorching; the sea is still cool.', vis:{t:'emoji',v:'🏖️🔥🌊'}, lines:[
      {w:'k',t:'Water has a very high [[specific heat capacity]]: it needs lots of energy to warm up.'}]},
    {k:'p', cap:'Heating up', vis:{t:'code',v:'change in energy (J) = mass (kg) × c (J/kg °C) × temperature change (°C)\nΔQ = m × c × Δθ\n\n2 kg of water (c = 4200) heated by 10 °C:\nΔQ = 2 × 4200 × 10 = 84 000 J'}, lines:[
      {w:'k',t:'Heating increases the [[internal energy]] of a substance.'}]},
    {k:'c', q:'How much energy heats 0.5 kg of water (c = 4200 J/kg °C) by 20 °C?', o:[
      ['42 000 J',1,'Correct: 0.5 × 4200 × 20.'],
      ['84 000 J',0,'Use 0.5 kg, not 1 kg.'],
      ['2100 J',0,'Multiply by the temperature change as well.']]},
    {k:'p', cap:'Changing state', vis:{t:'cards',items:[['📏','Flat parts of a heating graph','temperature stays the same while melting or boiling'],['⚡','Energy goes into','breaking bonds between particles, not raising temperature']]}, lines:[
      {w:'z',t:'So the water stays at 100 °C while it boils, even though it’s still being heated.'}]},
    {k:'p', cap:'Latent heat', vis:{t:'code',v:'energy (J) = mass (kg) × specific latent heat (J/kg)\nQ = m × L\n\nMelting 0.5 kg of ice (L = 334 000 J/kg):\nQ = 0.5 × 334 000 = 167 000 J'}, lines:[
      {w:'k',t:'[[Specific latent heat]] of fusion is for melting; of vaporisation is for boiling.'}]},
    {k:'c', q:'Why does temperature stay constant while ice melts?', o:[
      ['The energy is used to break bonds between particles',1,'Correct.'],
      ['The heater has switched off',0,'Energy is still being supplied.'],
      ['Ice cannot absorb energy',0,'It absorbs energy, but it changes state rather than warming.']]},
    {k:'r', points:['ΔQ = m × c × Δθ','Water: c = 4200 J/kg °C (high)','During a change of state, temperature stays constant','Q = m × L (fusion: melting; vaporisation: boiling)'],
      tip:'Use ΔQ = mcΔθ when temperature changes, and Q = mL when the state changes.'}
  ],
  design:{obj:'Use specific heat capacity and specific latent heat in calculations and explain heating curves.', mis:['Temperature rises while boiling','Temperature and internal energy are the same'], dec:['Two equations separated by the heating-curve idea that decides which to use']}
});

addLesson({
  id:'phy-gas', subject:'physics', topic:14, title:'Gas pressure and temperature', emoji:'🎈', mins:8,
  spec:'Topic 14: Particle model',
  terms:{'gas pressure':'The force per unit area caused by gas particles colliding with the walls of their container.','absolute zero':'The lowest possible temperature, 0 K (−273 °C), where particles have the least kinetic energy.','kelvin':'The SI unit of temperature. K = °C + 273.'},
  steps:[
    {k:'p', cap:'Why does a football feel harder on a hot day?', vis:{t:'emoji',v:'⚽☀️'}, lines:[
      {w:'k',t:'Gas particles move fast and collide with the walls. Those collisions cause [[gas pressure]].'}]},
    {k:'p', cap:'Hotter gas, higher pressure', vis:{t:'tl',items:[['1','Temperature rises.'],['2','Particles move faster (more kinetic energy).'],['3','They hit the walls more often and harder.'],['4','Pressure increases (if volume stays the same).']]}, lines:[
      {w:'z',t:'So my football is harder because the air inside is warmer.'}]},
    {k:'p', cap:'The kelvin scale', vis:{t:'code',v:'K = °C + 273\n\n27 °C = 300 K\nabsolute zero = 0 K = −273 °C'}, lines:[
      {w:'k',t:'At [[absolute zero]], particles have the least possible kinetic energy. The [[kelvin]] scale starts there.'}]},
    {k:'c', q:'What is 100 °C in kelvin?', o:[
      ['373 K',1,'Correct: 100 + 273.'],
      ['−173 K',0,'Add 273; don’t subtract.'],
      ['100 K',0,'Kelvin and Celsius have different zero points.']]},
    {k:'p', cap:'Squashing a gas (fixed temperature)', vis:{t:'code',v:'p × V = constant\n\n100 kPa in 2 m³, squashed to 1 m³:\n100 × 2 = p × 1  →  p = 200 kPa'}, lines:[
      {w:'k',t:'Halve the volume, double the pressure: particles hit the walls more often.'}]},
    {k:'c', q:'Why does pressure increase when a gas is squashed into a smaller volume?', o:[
      ['Particles hit the walls more often',1,'Correct.'],
      ['Particles get bigger',0,'Particles don’t change size.'],
      ['Particles move faster',0,'At the same temperature, their speed is the same.']]},
    {k:'r', points:['Gas pressure comes from particle collisions with walls','Higher temperature → faster particles → higher pressure','K = °C + 273; absolute zero = 0 K','pV = constant at fixed temperature'],
      tip:'Explain pressure changes with collisions: how often and how hard.'}
  ],
  design:{obj:'Explain gas pressure using the particle model and use pV = constant and the kelvin scale.', mis:['Particles expand when heated','Kelvin and Celsius have the same zero'], dec:['Football example links to everyday experience']}
});

/* ===================== TOPIC 15 ===================== */

addLesson({
  id:'phy-springs', subject:'physics', topic:15, title:'Elasticity and springs', emoji:'➰', mins:7,
  spec:'Topic 15: Forces and matter',
  terms:{'elastic deformation':'A change of shape that is reversed when the force is removed.','inelastic deformation':'A permanent change of shape.','spring constant':'The force needed per metre of extension, k, in N/m.','limit of proportionality':'The point beyond which extension is no longer proportional to force.'},
  steps:[
    {k:'p', cap:'Stretch a spring, then let go.', vis:{t:'cards',items:[['↩️','Elastic','returns to its original shape'],['🫠','Inelastic','stays permanently stretched']]}, lines:[
      {w:'k',t:'[[Elastic deformation]] is reversible; [[inelastic deformation]] is permanent.'}]},
    {k:'p', cap:'Hooke’s law', vis:{t:'code',v:'force (N) = spring constant (N/m) × extension (m)\nF = k × x\n\nk = 50 N/m, extension 0.1 m:  F = 50 × 0.1 = 5 N'}, lines:[
      {w:'k',t:'A stiffer spring has a bigger [[spring constant]]. Extension is proportional to force, up to the [[limit of proportionality]].'}]},
    {k:'c', q:'A spring stretches 0.2 m under a 10 N force. What is k?', o:[
      ['50 N/m',1,'Correct: 10 ÷ 0.2.'],
      ['2 N/m',0,'k = F ÷ x.'],
      ['0.02 N/m',0,'That’s x ÷ F.']]},
    {k:'p', cap:'Energy stored', vis:{t:'code',v:'energy (J) = ½ × k × x²\n\nk = 50 N/m, x = 0.1 m:  E = ½ × 50 × 0.1² = 0.25 J'}, lines:[
      {w:'z',t:'That’s the energy in its elastic store, ready to be released.'}]},
    {k:'p', cap:'The graph', vis:{t:'cards',items:[['📈','Straight line','extension ∝ force: Hooke’s law'],['〰️','Curves','beyond the limit of proportionality']]}, lines:[
      {w:'k',t:'Measure extension, not total length: extension = new length − original length.'}]},
    {k:'c', q:'A spring’s original length is 10 cm and its new length is 14 cm. What is the extension?', o:[
      ['4 cm',1,'Correct: 14 − 10.'],
      ['14 cm',0,'That’s the new length.'],
      ['24 cm',0,'Subtract the original length.']]},
    {k:'r', points:['Elastic vs inelastic deformation','F = k × x (until the limit of proportionality)','Energy stored = ½kx²','Extension = new length − original length'],
      tip:'Convert cm to m before using F = kx.'}
  ],
  design:{obj:'Use Hooke’s law and calculate energy stored in a spring.', mis:['Using total length instead of extension','Springs obey Hooke’s law for any force'], dec:['Measurement mistake is targeted with its own checkpoint']}
});

addLesson({
  id:'phy-pressure', subject:'physics', topic:15, title:'Pressure in fluids', emoji:'🌊', mins:8,
  spec:'Topic 15: Forces and matter',
  terms:{'pressure':'Force per unit area: p = F ÷ A, in pascals (Pa).','pascal':'The unit of pressure: 1 Pa = 1 N/m².','upthrust':'The upward force a fluid exerts on an object in it (Physics only).','atmospheric pressure':'The pressure caused by the weight of the air above; it decreases with height.'},
  steps:[
    {k:'p', cap:'Why do snowshoes stop you sinking?', vis:{t:'emoji',v:'❄️👟➡️🎾'}, lines:[
      {w:'k',t:'They spread your weight over a bigger area, so the [[pressure]] is lower.'}]},
    {k:'p', cap:'Calculating pressure', vis:{t:'code',v:'pressure (Pa) = force (N) ÷ area (m²)\np = F ÷ A\n\n600 N on 0.03 m²:  p = 600 ÷ 0.03 = 20 000 Pa'}, lines:[
      {w:'k',t:'1 [[pascal]] = 1 N per square metre.'}]},
    {k:'c', q:'A 500 N force acts on 0.25 m². What is the pressure?', o:[
      ['2000 Pa',1,'Correct: 500 ÷ 0.25.'],
      ['125 Pa',0,'Divide force by area; don’t multiply.'],
      ['0.0005 Pa',0,'That’s area ÷ force.']]},
    {k:'p', cap:'Pressure in liquids', vis:{t:'code',v:'pressure (Pa) = height (m) × density (kg/m³) × g (N/kg)\np = h × ρ × g\n\n10 m deep in water:  p = 10 × 1000 × 10 = 100 000 Pa'}, lines:[
      {w:'k',t:'Deeper means more liquid above, so higher pressure. That’s why dam walls are thicker at the bottom.'}]},
    {k:'p', cap:'Air and upthrust', vis:{t:'cards',items:[['🏔️','Atmospheric pressure','lower at higher altitude: less air above'],['🛟','Upthrust','pressure is bigger at the bottom of an object than the top'],['🚢','Floating','upthrust = weight']]}, lines:[
      {w:'k',t:'[[Atmospheric pressure]] falls with height. [[Upthrust]] makes things float when it equals their weight.'}]},
    {k:'c', q:'Why is water pressure greater at the bottom of a swimming pool?', o:[
      ['There is more water above pushing down',1,'Correct.'],
      ['Water is colder at the bottom',0,'Temperature isn’t the main reason.'],
      ['The water is less dense at the bottom',0,'Water’s density stays roughly the same.']]},
    {k:'r', points:['p = F ÷ A, in pascals','Bigger area → lower pressure','Liquid pressure: p = hρg; increases with depth','Atmospheric pressure decreases with height','Upthrust: floating when upthrust = weight'],
      tip:'Areas in cm² must be converted to m²: divide by 10 000.'}
  ],
  design:{obj:'Calculate pressure, pressure in liquids, and explain atmospheric pressure and upthrust.', mis:['Bigger area means more pressure','Converting cm² to m² by dividing by 100'], dec:['Snowshoes example before the formula']}
});
