/* Physics 1PH0: Topics 1–5 (Key concepts, Motion and forces, Conservation of energy, Waves, Light and the EM spectrum) */

/* ===================== TOPIC 1 ===================== */

addLesson({
  id:'phy-units', subject:'physics', topic:1, title:'SI units, prefixes and standard form', emoji:'📏', mins:7,
  spec:'Topic 1: Key concepts of physics',
  terms:{'si units':'The standard international units scientists use, e.g. metre, kilogram, second.','prefix':'A word added to a unit to show a multiple, e.g. kilo = 1000.','standard form':'Writing a number as A × 10ⁿ, where A is between 1 and 10.'},
  steps:[
    {k:'p', cap:'Scientists everywhere use the same units.', vis:{t:'table',head:['Quantity','SI unit','Symbol'],rows:[['length','metre','m'],['mass','kilogram','kg'],['time','second','s'],['current','ampere','A'],['temperature','kelvin','K']]}, lines:[
      {w:'k',t:'[[SI units]] mean a result from one lab makes sense in every other lab.'}]},
    {k:'p', cap:'Prefixes', vis:{t:'table',head:['Prefix','Symbol','Multiply by'],rows:[['giga','G','10⁹'],['mega','M','10⁶'],['kilo','k','10³'],['centi','c','10⁻²'],['milli','m','10⁻³'],['micro','µ','10⁻⁶'],['nano','n','10⁻⁹']]}, lines:[
      {w:'k',t:'A [[prefix]] scales the unit. 4.5 km = 4500 m; 250 mA = 0.25 A.'}]},
    {k:'c', q:'How many watts is 3 kW?', o:[
      ['3000 W',1,'Correct: kilo means × 1000.'],
      ['0.003 W',0,'That divides by 1000; kilo multiplies.'],
      ['300 W',0,'Kilo is 10³, so × 1000.']]},
    {k:'p', cap:'Standard form', vis:{t:'table',head:['Number','Standard form'],rows:[['300 000 000 m/s (speed of light)','3 × 10⁸ m/s'],['0.000 001 m','1 × 10⁻⁶ m'],['5600 J','5.6 × 10³ J']]}, lines:[
      {w:'k',t:'[[Standard form]] makes very big and very small numbers easy to write and compare.'},
      {w:'z',t:'Positive power for big numbers, negative power for tiny ones.'}]},
    {k:'c', q:'What is 0.004 A in standard form?', o:[
      ['4 × 10⁻³ A',1,'Correct.'],
      ['4 × 10³ A',0,'A small number needs a negative power.'],
      ['0.4 × 10⁻²',0,'The first number must be between 1 and 10.']]},
    {k:'r', points:['SI units: m, kg, s, A, K','Prefixes: G 10⁹, M 10⁶, k 10³, c 10⁻², m 10⁻³, µ 10⁻⁶, n 10⁻⁹','Standard form: A × 10ⁿ with 1 ≤ A < 10'],
      tip:'Convert to SI units BEFORE putting numbers into an equation.'}
  ],
  design:{obj:'Use SI units, prefixes and standard form.', mis:['milli means million','Leaving values in km or g in equations'], dec:['Prefix table used as a reference throughout the course']}
});

/* ===================== TOPIC 2 ===================== */

addLesson({
  id:'phy-speed', subject:'physics', topic:2, title:'Speed, velocity and acceleration', emoji:'🏎️', mins:9,
  spec:'Topic 2: Motion and forces',
  terms:{'scalar':'A quantity with size (magnitude) only, e.g. speed, distance, mass.','vector':'A quantity with size and direction, e.g. velocity, displacement, force.','velocity':'Speed in a given direction.','acceleration':'The rate of change of velocity.'},
  steps:[
    {k:'p', cap:'Speed and velocity are not the same.', vis:{t:'table',head:['Scalar (size only)','Vector (size + direction)'],rows:[['distance','displacement'],['speed','velocity'],['mass','force, weight']]}, lines:[
      {w:'k',t:'A [[scalar]] has size only. A [[vector]] has size and direction. [[Velocity]] is speed in a direction.'},
      {w:'z',t:'So running round a track at a steady speed, my velocity keeps changing!'}]},
    {k:'p', cap:'Speed', vis:{t:'code',v:'speed (m/s) = distance (m) ÷ time (s)\n\n100 m in 20 s → 100 ÷ 20 = 5 m/s'}, lines:[
      {w:'k',t:'Typical speeds: walking about 1.5 m/s, cycling about 6 m/s, sound in air about 330 m/s.'}]},
    {k:'p', cap:'Acceleration', vis:{t:'code',v:'acceleration (m/s²) = change in velocity (m/s) ÷ time (s)\na = (v − u) ÷ t\n\n10 m/s → 30 m/s in 4 s: (30 − 10) ÷ 4 = 5 m/s²'}, lines:[
      {w:'k',t:'[[Acceleration]] is how quickly velocity changes. Slowing down is a negative acceleration (deceleration).'}]},
    {k:'c', q:'A car goes from 0 to 20 m/s in 5 s. What is its acceleration?', o:[
      ['4 m/s²',1,'Correct: 20 ÷ 5.'],
      ['100 m/s²',0,'Divide the change in velocity by time; don’t multiply.'],
      ['0.25 m/s²',0,'That is time ÷ velocity; it’s upside down.']]},
    {k:'p', cap:'Another motion equation', vis:{t:'code',v:'v² − u² = 2 × a × x\n\nStart at rest, a = 2 m/s², distance x = 25 m:\nv² = 0 + 2 × 2 × 25 = 100  →  v = 10 m/s'}, lines:[
      {w:'k',t:'Use this when you don’t know the time. u is the starting velocity, v the final one, x the distance.'}]},
    {k:'c', q:'Which is a vector?', o:[
      ['Velocity',1,'Correct: it has a direction.'],
      ['Speed',0,'Speed has no direction.'],
      ['Distance',0,'Distance has no direction.']]},
    {k:'r', points:['Scalars: size only; vectors: size and direction','speed = distance ÷ time','a = (v − u) ÷ t, in m/s²','v² − u² = 2ax'],
      tip:'Write the equation, substitute with units, then calculate. Method marks are given even if the final answer slips.'}
  ],
  design:{obj:'Distinguish scalars and vectors and calculate speed and acceleration.', mis:['Speed and velocity are the same','Deceleration can’t be negative acceleration'], dec:['Each equation appears with a worked example in the same panel']}
});

addLesson({
  id:'phy-graphs', subject:'physics', topic:2, title:'Distance–time and velocity–time graphs', emoji:'📈', mins:8,
  spec:'Topic 2: Motion and forces',
  terms:{'gradient':'The steepness of a line: change in y ÷ change in x.','distance–time graph':'A graph whose gradient shows speed.','velocity–time graph':'A graph whose gradient shows acceleration and whose area shows distance travelled.'},
  steps:[
    {k:'p', cap:'Distance–time graphs', vis:{t:'table',head:['Line','Meaning'],rows:[['flat (horizontal)','stationary'],['straight sloping','constant speed'],['steeper','faster'],['curving upwards','accelerating']]}, lines:[
      {w:'k',t:'On a [[distance–time graph]], the [[gradient]] = speed.'}]},
    {k:'p', cap:'Velocity–time graphs', vis:{t:'table',head:['Line','Meaning'],rows:[['flat','constant velocity'],['sloping up','accelerating'],['sloping down','decelerating'],['area under line','distance travelled']]}, lines:[
      {w:'k',t:'On a [[velocity–time graph]], gradient = acceleration and area = distance.'},
      {w:'z',t:'Flat means stopped on one graph but steady speed on the other. Easy to mix up!'}]},
    {k:'c', q:'On a velocity–time graph, a horizontal line means…', o:[
      ['Constant velocity',1,'Correct.'],
      ['The object is stationary',0,'That is what a flat distance–time line means.'],
      ['Constant acceleration',0,'Constant acceleration is a straight sloping line.']]},
    {k:'p', cap:'Area = distance', vis:{t:'code',v:'Speeds up from 0 to 10 m/s in 4 s (a triangle):\narea = ½ × base × height\n     = ½ × 4 × 10 = 20 m'}, lines:[
      {w:'k',t:'Split complicated shapes into triangles and rectangles, then add the areas.'}]},
    {k:'c', q:'What does the gradient of a distance–time graph show?', o:[
      ['Speed',1,'Correct.'],
      ['Acceleration',0,'That’s the gradient of a velocity–time graph.'],
      ['Distance travelled',0,'Distance is read from the y-axis.']]},
    {k:'r', points:['Distance–time: gradient = speed; flat = stationary','Velocity–time: gradient = acceleration; area = distance; flat = constant velocity','Split areas into triangles and rectangles'],
      tip:'Always check which graph it is before reading it.'}
  ],
  design:{obj:'Interpret and use distance–time and velocity–time graphs.', mis:['A flat line always means stationary','Area under a distance–time graph means something'], dec:['The two graph types are presented with matching tables to highlight the difference']}
});

addLesson({
  id:'phy-newton', subject:'physics', topic:2, title:'Newton’s laws of motion', emoji:'🍎', mins:9,
  spec:'Topic 2: Motion and forces',
  terms:{'resultant force':'The single force that has the same effect as all the forces acting on an object.','inertia':'The tendency of an object to stay at rest or keep moving at constant velocity.','weight':'The force of gravity on an object: W = m × g.','gravitational field strength':'The force of gravity per kilogram; about 10 N/kg on Earth.'},
  steps:[
    {k:'p', cap:'Newton’s first law', vis:{t:'cards',items:[['🧍','Resultant force zero','a still object stays still'],['🛹','Resultant force zero','a moving object keeps the same velocity'],['➡️','Resultant force not zero','velocity changes']]}, lines:[
      {w:'k',t:'If the [[resultant force]] is zero, velocity doesn’t change. Objects tend to keep doing what they’re doing: that’s [[inertia]].'}]},
    {k:'p', cap:'Newton’s second law', vis:{t:'code',v:'force (N) = mass (kg) × acceleration (m/s²)\nF = m × a\n\n1200 kg car accelerating at 2 m/s²:\nF = 1200 × 2 = 2400 N'}, lines:[
      {w:'k',t:'A bigger force gives a bigger acceleration; a bigger mass gives a smaller one.'}]},
    {k:'c', q:'A 5 kg object accelerates at 3 m/s². What is the resultant force?', o:[
      ['15 N',1,'Correct: 5 × 3.'],
      ['1.7 N',0,'Multiply mass by acceleration.'],
      ['8 N',0,'Multiply, don’t add.']]},
    {k:'p', cap:'Mass and weight', vis:{t:'code',v:'weight (N) = mass (kg) × gravitational field strength (N/kg)\nW = m × g     (g = 10 N/kg on Earth)\n\n60 kg person: W = 60 × 10 = 600 N'}, lines:[
      {w:'k',t:'Mass is the amount of stuff (kg). [[Weight]] is a force (N). On the Moon, your mass is the same but your weight is less, because [[gravitational field strength]] is lower.'}]},
    {k:'p', cap:'Newton’s third law', vis:{t:'cards',items:[['🚀','Rocket','pushes gas down; gas pushes the rocket up'],['🏊','Swimmer','pushes water back; water pushes the swimmer forward']]}, lines:[
      {w:'k',t:'When two objects interact, they exert equal and opposite forces on EACH OTHER.'},
      {w:'z',t:'The forces act on different objects, so they don’t cancel out.'}]},
    {k:'p', cap:'Circular motion (Higher)', vis:{t:'cards',items:[['🔄','Constant speed','but direction keeps changing'],['➡️','So velocity changes','it is accelerating'],['🎯','Centripetal force','acts towards the centre']]}, lines:[
      {w:'k',t:'An object moving in a circle at constant speed is accelerating, because its direction changes.'}]},
    {k:'c', q:'What is the weight of a 2 kg bag on Earth (g = 10 N/kg)?', o:[
      ['20 N',1,'Correct: 2 × 10.'],
      ['2 kg',0,'That’s its mass. Weight is a force, in newtons.'],
      ['0.2 N',0,'Multiply, don’t divide.']]},
    {k:'r', points:['1st law: zero resultant force → velocity stays constant','2nd law: F = m × a','W = m × g; g = 10 N/kg on Earth','3rd law: equal and opposite forces on different objects','Higher: circular motion is acceleration towards the centre'],
      tip:'Mass is in kg; weight is in N. Never mix them up in an answer.'}
  ],
  design:{obj:'Apply Newton’s three laws, F = ma and W = mg.', mis:['A moving object needs a force to keep moving','Third-law force pairs cancel out'], dec:['Third-law examples chosen where the forces clearly act on different objects']}
});

addLesson({
  id:'phy-momentum', subject:'physics', topic:2, title:'Momentum', emoji:'🎱', mins:8,
  spec:'Topic 2: Motion and forces (Higher)',
  terms:{'momentum':'Mass × velocity; a vector, measured in kg m/s.','conservation of momentum':'In a collision or explosion, total momentum before equals total momentum after, if no external forces act.'},
  steps:[
    {k:'p', cap:'A lorry is much harder to stop than a bike at the same speed.', vis:{t:'emoji',v:'🚚 vs 🚲'}, lines:[
      {w:'k',t:'That’s because it has more [[momentum]].'}]},
    {k:'p', cap:'Calculating momentum', vis:{t:'code',v:'momentum (kg m/s) = mass (kg) × velocity (m/s)\np = m × v\n\n0.2 kg ball at 15 m/s: p = 0.2 × 15 = 3 kg m/s'}, lines:[
      {w:'k',t:'Momentum is a vector: direction matters.'}]},
    {k:'p', cap:'Conservation of momentum', vis:{t:'code',v:'2 kg trolley at 3 m/s hits a still 1 kg trolley; they stick.\n\nbefore: 2 × 3 + 1 × 0 = 6 kg m/s\nafter:  (2 + 1) × v = 6\n        v = 2 m/s'}, lines:[
      {w:'k',t:'[[Conservation of momentum]]: total momentum before = total momentum after.'}]},
    {k:'c', q:'What is the momentum of a 50 kg skater moving at 4 m/s?', o:[
      ['200 kg m/s',1,'Correct: 50 × 4.'],
      ['12.5 kg m/s',0,'Multiply mass by velocity.'],
      ['54 kg m/s',0,'Multiply, don’t add.']]},
    {k:'p', cap:'Force and momentum change', vis:{t:'code',v:'force = change in momentum ÷ time\nF = (mv − mu) ÷ t'}, lines:[
      {w:'k',t:'If the change in momentum happens over a longer time, the force is smaller.'},
      {w:'z',t:'That’s why cars have crumple zones, airbags and seatbelts: they make the collision last longer.'}]},
    {k:'c', q:'How do airbags reduce injury?', o:[
      ['They increase the time to stop, which reduces the force',1,'Correct.'],
      ['They reduce the car’s momentum before the crash',0,'They act during the crash.'],
      ['They make the person heavier',0,'Mass isn’t changed.']]},
    {k:'r', points:['p = m × v (kg m/s); a vector','Total momentum is conserved in collisions','F = (mv − mu) ÷ t','Longer stopping time → smaller force (crumple zones, airbags, seatbelts)'],
      tip:'Give one direction as positive; momentum in the opposite direction is negative.'}
  ],
  design:{obj:'Calculate momentum, apply conservation of momentum and explain safety features.', mis:['Momentum is lost in collisions','Airbags stop the car faster'], dec:['A sticking-trolley example uses the simplest conservation case']}
});

addLesson({
  id:'phy-stopping', subject:'physics', topic:2, title:'Stopping distances', emoji:'🛑', mins:7,
  spec:'Topic 2: Motion and forces',
  terms:{'thinking distance':'The distance travelled during the driver’s reaction time.','braking distance':'The distance travelled after the brakes are applied, until the vehicle stops.','stopping distance':'Thinking distance + braking distance.','reaction time':'The time between seeing a hazard and reacting.'},
  steps:[
    {k:'p', cap:'A child runs into the road.', vis:{t:'emoji',v:'🚗🧒🛑'}, lines:[
      {w:'k',t:'[[Stopping distance]] = [[thinking distance]] + [[braking distance]].'}]},
    {k:'p', cap:'What affects each part?', vis:{t:'table',head:['Thinking distance','Braking distance'],rows:[['speed','speed'],['tiredness','mass of the vehicle'],['alcohol and drugs','wet or icy road'],['distractions, e.g. phones','worn brakes or tyres']]}, lines:[
      {w:'z',t:'Speed affects both. That’s why speed limits matter so much.'}]},
    {k:'p', cap:'Thinking distance', vis:{t:'code',v:'thinking distance = speed × reaction time\n\n20 m/s with a 0.7 s reaction time:\n20 × 0.7 = 14 m'}, lines:[
      {w:'k',t:'Typical [[reaction time]] is 0.2–0.9 s. The car keeps moving at full speed during this time.'}]},
    {k:'c', q:'Which factor affects braking distance, but NOT thinking distance?', o:[
      ['An icy road',1,'Correct. It reduces friction between the tyres and the road.'],
      ['Tiredness',0,'Tiredness affects reaction time: thinking distance.'],
      ['Speed',0,'Speed affects both.']]},
    {k:'p', cap:'Braking and energy (Higher)', vis:{t:'cards',items:[['🔥','Brakes do work','friction transfers kinetic energy to thermal energy'],['⚠️','Large decelerations','can overheat brakes, cause skidding and injure passengers']]}, lines:[
      {w:'k',t:'Work done by the brakes = the car’s kinetic energy. Doubling speed means four times the kinetic energy.'}]},
    {k:'c', q:'A car at 15 m/s, reaction time 0.6 s. What is the thinking distance?', o:[
      ['9 m',1,'Correct: 15 × 0.6.'],
      ['25 m',0,'Multiply speed by reaction time.'],
      ['0.04 m',0,'Multiply; don’t divide.']]},
    {k:'r', points:['Stopping = thinking + braking distance','Thinking: speed, tiredness, alcohol, drugs, distractions','Braking: speed, mass, road conditions, brakes, tyres','Thinking distance = speed × reaction time'],
      tip:'Always say which part of the stopping distance a factor affects.'}
  ],
  design:{obj:'Explain factors affecting stopping distance and calculate thinking distance.', mis:['Alcohol affects braking distance','Icy roads affect reaction time'], dec:['Factors are split into two columns matching the two distances']}
});

/* ===================== TOPIC 3 ===================== */

addLesson({
  id:'phy-energy', subject:'physics', topic:3, title:'Energy stores and transfers', emoji:'🔋', mins:9,
  spec:'Topic 3: Conservation of energy',
  terms:{'energy store':'A way energy is held, e.g. kinetic, gravitational, thermal, chemical, elastic, nuclear, magnetic, electrostatic.','conservation of energy':'Energy cannot be created or destroyed, only transferred between stores.','dissipated':'Spread out into the surroundings, usually as thermal energy, so it is less useful.'},
  steps:[
    {k:'p', cap:'Energy is stored in different ways', vis:{t:'cards',items:[['🏃','Kinetic','moving objects'],['⛰️','Gravitational','raised objects'],['🔥','Thermal','hot objects'],['🍔','Chemical','food, fuel, batteries'],['➰','Elastic','stretched or squashed objects'],['⚛️','Nuclear','atomic nuclei']]}, lines:[
      {w:'k',t:'Energy moves between [[energy store|energy stores]]. It is transferred by heating, by forces (work) and by electricity.'}]},
    {k:'p', cap:'Kinetic energy', vis:{t:'code',v:'KE (J) = ½ × mass (kg) × velocity² (m/s)²\n\n1000 kg car at 10 m/s:\nKE = ½ × 1000 × 10² = 50 000 J'}, lines:[
      {w:'z',t:'Velocity is squared, so doubling the speed gives four times the kinetic energy!'}]},
    {k:'p', cap:'Gravitational potential energy', vis:{t:'code',v:'GPE (J) = mass (kg) × g (N/kg) × height (m)\n\n2 kg book lifted 5 m: GPE = 2 × 10 × 5 = 100 J'}, lines:[
      {w:'k',t:'Lifting something higher stores more energy in its gravitational store.'}]},
    {k:'c', q:'What is the kinetic energy of a 2 kg ball moving at 3 m/s?', o:[
      ['9 J',1,'Correct: ½ × 2 × 3² = 9 J.'],
      ['3 J',0,'Remember to square the velocity.'],
      ['18 J',0,'Don’t forget the ½.']]},
    {k:'p', cap:'Conservation of energy', vis:{t:'cards',items:[['⬆️','Ball thrown up','kinetic → gravitational'],['⬇️','Ball falls','gravitational → kinetic'],['🔥','Some is dissipated','to thermal energy by air resistance']]}, lines:[
      {w:'k',t:'[[Conservation of energy]]: energy is never created or destroyed. Some is always [[dissipated]], becoming less useful.'}]},
    {k:'c', q:'When a skydiver falls at a steady speed, where is gravitational energy going?', o:[
      ['To thermal energy in the air and the skydiver, through air resistance',1,'Correct. The kinetic store doesn’t change at steady speed.'],
      ['Into the kinetic store',0,'At steady speed, the kinetic store stays the same.'],
      ['It is destroyed',0,'Energy is never destroyed.']]},
    {k:'r', points:['Energy stores: kinetic, gravitational, thermal, chemical, elastic, nuclear, magnetic, electrostatic','KE = ½mv²; GPE = mgh','Energy is conserved but some is dissipated (wasted) as heat'],
      tip:'Describe energy changes as transfers between stores, e.g. “chemical store → kinetic store”.'}
  ],
  design:{obj:'Describe energy stores and transfers and calculate kinetic and gravitational potential energy.', mis:['Energy is used up','Doubling speed doubles kinetic energy'], dec:['Equations come immediately after the stores they belong to']}
});

addLesson({
  id:'phy-efficiency', subject:'physics', topic:3, title:'Efficiency and reducing energy waste', emoji:'📉', mins:7,
  spec:'Topic 3: Conservation of energy',
  terms:{'efficiency':'The proportion of input energy that is transferred usefully.','thermal insulation':'Material that reduces the rate of energy transfer by heating.','lubrication':'Using oil or grease to reduce friction between moving parts.'},
  steps:[
    {k:'p', cap:'An old light bulb gets hot. Most of its energy is wasted.', vis:{t:'emoji',v:'💡🔥'}, lines:[
      {w:'k',t:'[[Efficiency]] tells you how much of the energy goes where you want it.'}]},
    {k:'p', cap:'Calculating efficiency', vis:{t:'code',v:'efficiency = useful energy out ÷ total energy in\n\n60 J useful out of 200 J in:\n60 ÷ 200 = 0.3 = 30%'}, lines:[
      {w:'k',t:'Efficiency is a decimal or a percentage. It can never be more than 1 (100%).'}]},
    {k:'c', q:'A motor uses 500 J and transfers 400 J usefully. What is its efficiency?', o:[
      ['80%',1,'Correct: 400 ÷ 500 = 0.8.'],
      ['125%',0,'That’s input ÷ output. Efficiency can’t exceed 100%.'],
      ['100 J',0,'100 J is the wasted energy, not the efficiency.']]},
    {k:'p', cap:'Reducing waste', vis:{t:'table',head:['Method','How'],rows:[['[[Lubrication]]','reduces friction in machines'],['[[Thermal insulation]]','loft insulation, cavity walls, double glazing'],['Thicker walls, lower conductivity materials','slower heat loss from buildings']]}, lines:[
      {w:'z',t:'So insulation keeps homes warm with less heating.'}]},
    {k:'c', q:'Why does oiling a bike chain increase efficiency?', o:[
      ['It reduces friction, so less energy is dissipated as heat',1,'Correct.'],
      ['It adds energy to the chain',0,'Oil doesn’t add energy.'],
      ['It makes the chain heavier',0,'That isn’t the reason.']]},
    {k:'r', points:['efficiency = useful energy out ÷ total energy in','Never more than 100%','Reduce waste: lubrication, insulation, low-conductivity walls'],
      tip:'If your efficiency is above 100%, you’ve divided the wrong way round.'}
  ],
  design:{obj:'Calculate efficiency and describe ways to reduce wasted energy.', mis:['Efficiency can exceed 100%','Wasted energy disappears'], dec:['A single worked example then a checkpoint with a classic upside-down mistake']}
});

addLesson({
  id:'phy-resources', subject:'physics', topic:3, title:'Energy resources', emoji:'☀️', mins:7,
  spec:'Topic 3: Conservation of energy',
  terms:{'renewable':'An energy resource that is being, or can be, replenished as it is used.','non-renewable':'An energy resource that will run out, e.g. fossil fuels.','reliable':'Available whenever it is needed.'},
  steps:[
    {k:'p', cap:'Where does our electricity come from?', vis:{t:'table',head:['Non-renewable','Renewable'],rows:[['coal, oil, gas (fossil fuels)','solar, wind'],['nuclear','hydroelectric, tidal, waves'],['','geothermal, biofuels']]}, lines:[
      {w:'k',t:'[[Non-renewable]] resources will run out. [[Renewable]] ones are replenished.'}]},
    {k:'p', cap:'Fossil fuels and nuclear', vis:{t:'table',head:['Resource','For','Against'],rows:[['Fossil fuels','reliable; cheap to extract','CO₂ → climate change; pollution'],['Nuclear','reliable; no CO₂ when running','radioactive waste; risk of accidents']]}, lines:[
      {w:'k',t:'These are [[reliable]]: they can provide power on demand.'}]},
    {k:'p', cap:'Renewables', vis:{t:'table',head:['Resource','For','Against'],rows:[['Solar','no CO₂ in use','only in daylight'],['Wind','no CO₂ in use','only when windy; noise, visual impact'],['Hydroelectric','reliable, quick to start','floods valleys'],['Tidal','predictable','few sites; affects habitats']]}, lines:[
      {w:'z',t:'Some renewables aren’t reliable. That’s why we use a mix.'}]},
    {k:'c', q:'Why is wind power not always reliable?', o:[
      ['It only works when the wind blows',1,'Correct.'],
      ['It produces lots of CO₂',0,'Wind turbines produce no CO₂ while running.'],
      ['It will run out',0,'Wind is renewable.']]},
    {k:'c', q:'Which resource is non-renewable?', o:[
      ['Natural gas',1,'Correct. It is a fossil fuel.'],
      ['Tidal',0,'Tidal power is renewable.'],
      ['Geothermal',0,'Geothermal is renewable.']]},
    {k:'r', points:['Non-renewable: coal, oil, gas, nuclear','Renewable: solar, wind, hydro, tidal, waves, geothermal, biofuels','Compare: reliability, cost, environmental impact','A mix of resources is needed'],
      tip:'For “evaluate” questions, give advantages AND disadvantages, then a judgement.'}
  ],
  design:{obj:'Compare renewable and non-renewable energy resources.', mis:['Nuclear is renewable','Renewables have no environmental impact'], dec:['Pros and cons laid out in matching tables']}
});

/* ===================== TOPIC 4 ===================== */

addLesson({
  id:'phy-waves', subject:'physics', topic:4, title:'Wave properties', emoji:'🌊', mins:9,
  spec:'Topic 4: Waves',
  terms:{'transverse wave':'A wave where the oscillations are at right angles to the direction of travel, e.g. light, water ripples.','longitudinal wave':'A wave where the oscillations are parallel to the direction of travel, e.g. sound.','amplitude':'The maximum displacement of a wave from its rest position.','wavelength':'The distance from one point on a wave to the same point on the next wave.','frequency':'The number of waves passing a point each second, in hertz (Hz).','refraction':'A change in direction when a wave changes speed at a boundary.'},
  steps:[
    {k:'p', cap:'Waves transfer energy, not matter.', vis:{t:'emoji',v:'🦆🌊'}, lines:[
      {w:'k',t:'A duck on a pond bobs up and down as ripples pass, but it isn’t carried along.'}]},
    {k:'p', cap:'Two types of wave', vis:{t:'table',head:['','Transverse','Longitudinal'],rows:[['Oscillations','at right angles to direction of travel','parallel to direction of travel'],['Examples','light, all EM waves, water ripples','sound, P-waves (seismic)'],['Features','peaks and troughs','compressions and rarefactions']]}, lines:[
      {w:'k',t:'[[Transverse wave|Transverse waves]] wiggle sideways; [[longitudinal wave|longitudinal waves]] squash and stretch.'}]},
    {k:'p', cap:'Describing waves', vis:{t:'cards',items:[['↕️','Amplitude','max height from the middle'],['↔️','Wavelength (λ)','length of one complete wave'],['🔁','Frequency (f)','waves per second, in Hz'],['⏱️','Period','time for one wave: 1 ÷ frequency']]}, lines:[
      {w:'k',t:'[[Amplitude]], [[wavelength]] and [[frequency]] describe any wave.'}]},
    {k:'p', cap:'The wave equation', vis:{t:'code',v:'wave speed (m/s) = frequency (Hz) × wavelength (m)\nv = f × λ\n\nf = 680 Hz, λ = 0.5 m:  v = 680 × 0.5 = 340 m/s\n\nAlso: v = distance ÷ time'}, lines:[
      {w:'z',t:'340 m/s is about the speed of sound in air. Nice.'}]},
    {k:'c', q:'A wave has frequency 50 Hz and wavelength 2 m. What is its speed?', o:[
      ['100 m/s',1,'Correct: 50 × 2.'],
      ['25 m/s',0,'Multiply frequency by wavelength.'],
      ['52 m/s',0,'Multiply, don’t add.']]},
    {k:'p', cap:'Refraction', vis:{t:'cards',items:[['🐢','Slows down','bends towards the normal (e.g. air → glass)'],['🐇','Speeds up','bends away from the normal'],['➡️','Along the normal','speed changes, but no bending']]}, lines:[
      {w:'k',t:'[[Refraction]] happens because the wave changes speed when it enters a new material. The frequency stays the same.'}]},
    {k:'c', q:'Which is a longitudinal wave?', o:[
      ['Sound',1,'Correct.'],
      ['Light',0,'Light is transverse.'],
      ['A ripple on water',0,'Water ripples are transverse.']]},
    {k:'r', points:['Waves transfer energy, not matter','Transverse: right angles (light); longitudinal: parallel (sound)','Amplitude, wavelength, frequency, period','v = f × λ; v = distance ÷ time','Refraction: change of speed causes change of direction'],
      tip:'Learn one example of each wave type and how to measure the speed of sound or water waves.'}
  ],
  design:{obj:'Describe transverse and longitudinal waves, use the wave equation and explain refraction.', mis:['Waves carry water or air along with them','Frequency changes during refraction'], dec:['Wave equation shown with a familiar answer (speed of sound)']}
});

addLesson({
  id:'phy-sound', subject:'physics', topic:4, title:'Sound and ultrasound', emoji:'🔊', mins:7,
  spec:'Topic 4: Waves (Physics only)',
  terms:{'ultrasound':'Sound with a frequency above 20 000 Hz, too high for humans to hear.','infrasound':'Sound with a frequency below 20 Hz.','echo':'A reflected sound wave.','seismic waves':'Waves produced by earthquakes, including P-waves (longitudinal) and S-waves (transverse).'},
  steps:[
    {k:'p', cap:'Humans hear 20 Hz to 20 000 Hz.', vis:{t:'cards',items:[['🐘','Infrasound','below 20 Hz'],['👂','Audible','20–20 000 Hz'],['🦇','Ultrasound','above 20 000 Hz']]}, lines:[
      {w:'k',t:'Sound is a longitudinal wave. It needs a medium; it can’t travel through a vacuum.'}]},
    {k:'p', cap:'Using ultrasound', vis:{t:'cards',items:[['🤰','Pre-natal scans','safe images of an unborn baby'],['🐟','Sonar','finding the depth of the sea or shoals of fish'],['🔍','Checking for cracks','in metal parts']]}, lines:[
      {w:'k',t:'[[Ultrasound]] partly reflects at each boundary between materials. The time for the [[echo]] tells you the distance.'}]},
    {k:'p', cap:'Echo calculation', vis:{t:'code',v:'Sonar pulse returns after 0.4 s; speed in water 1500 m/s\n\ndistance travelled = 1500 × 0.4 = 600 m\ndepth = 600 ÷ 2 = 300 m   (there and back!)'}, lines:[
      {w:'z',t:'Halve it, because the sound goes down and back up.'}]},
    {k:'c', q:'Why do you halve the distance in an echo calculation?', o:[
      ['The sound travels to the object and back',1,'Correct.'],
      ['Sound slows down by half underwater',0,'That isn’t the reason.'],
      ['Ultrasound has two waves',0,'There is one pulse that travels there and back.']]},
    {k:'p', cap:'Seismic waves', vis:{t:'table',head:['Wave','Type','Through liquid?'],rows:[['P-wave','longitudinal','yes'],['S-wave','transverse','no']]}, lines:[
      {w:'k',t:'[[Seismic waves|Seismic waves]] are infrasound. S-waves can’t travel through liquid, which is evidence that the Earth’s outer core is liquid.'}]},
    {k:'c', q:'What frequency is ultrasound?', o:[
      ['Above 20 000 Hz',1,'Correct.'],
      ['Below 20 Hz',0,'That is infrasound.'],
      ['Between 20 and 20 000 Hz',0,'That is the human hearing range.']]},
    {k:'r', points:['Hearing range: 20–20 000 Hz','Ultrasound > 20 000 Hz: scans, sonar, crack detection','Echo: distance = speed × time ÷ 2','P-waves longitudinal, S-waves transverse; S-waves don’t pass through liquid'],
      tip:'Remember to halve the distance in every echo question.'}
  ],
  design:{obj:'Describe uses of ultrasound and infrasound and calculate distances from echoes.', mis:['Forgetting to halve echo distances','Sound can travel through a vacuum'], dec:['A worked sonar calculation precedes the conceptual checkpoint']}
});

/* ===================== TOPIC 5 ===================== */

addLesson({
  id:'phy-light', subject:'physics', topic:5, title:'Reflection, refraction and lenses', emoji:'🔍', mins:8,
  spec:'Topic 5: Light and the electromagnetic spectrum',
  terms:{'normal':'An imaginary line at right angles to a surface, where a ray meets it.','total internal reflection':'When light hits a boundary from inside a denser material at more than the critical angle and is all reflected (Physics only).','converging lens':'A convex lens that brings light rays together at a focal point.','diverging lens':'A concave lens that spreads light rays out.'},
  steps:[
    {k:'p', cap:'Mirrors and the normal', vis:{t:'cards',items:[['📐','Normal','line at 90° to the surface'],['↘️↗️','Law of reflection','angle of incidence = angle of reflection']]}, lines:[
      {w:'k',t:'Angles are always measured from the [[normal]], not from the surface.'}]},
    {k:'p', cap:'Refraction of light', vis:{t:'cards',items:[['🪟','Air → glass','slows down, bends towards the normal'],['🌬️','Glass → air','speeds up, bends away from the normal']]}, lines:[
      {w:'z',t:'That’s why a straw looks bent in a glass of water.'}]},
    {k:'p', cap:'Total internal reflection (Physics only)', vis:{t:'cards',items:[['📏','Critical angle','above this, all light reflects back inside'],['💡','Optical fibres','carry light signals for broadband and endoscopes']]}, lines:[
      {w:'k',t:'[[Total internal reflection]] only happens going from a denser to a less dense material.'}]},
    {k:'c', q:'Light travels from air into glass. What happens?', o:[
      ['It slows down and bends towards the normal',1,'Correct.'],
      ['It speeds up and bends away from the normal',0,'That happens from glass into air.'],
      ['It reflects completely',0,'That is total internal reflection, from glass to air.']]},
    {k:'p', cap:'Lenses', vis:{t:'table',head:['','Converging (convex)','Diverging (concave)'],rows:[['Shape','fatter in the middle','thinner in the middle'],['Rays','brought together at a focal point','spread out'],['Uses','magnifying glass, cameras, long-sight glasses','short-sight glasses']]}, lines:[
      {w:'k',t:'A [[converging lens]] focuses light; a [[diverging lens]] spreads it out.'}]},
    {k:'p', cap:'Colour', vis:{t:'cards',items:[['🍎','A red apple','reflects red light, absorbs other colours'],['🔴','A red filter','lets only red light through']]}, lines:[
      {w:'z',t:'So a red apple under blue light looks black!'}]},
    {k:'c', q:'Which lens is used to correct short sight?', o:[
      ['Diverging (concave)',1,'Correct.'],
      ['Converging (convex)',0,'Converging lenses correct long sight.'],
      ['A mirror',0,'Glasses use lenses.']]},
    {k:'r', points:['Angles measured from the normal; incidence = reflection','Refraction: slower → towards normal','TIR above the critical angle (Physics only)','Converging lenses focus; diverging lenses spread','Colour: objects reflect some colours; filters transmit one'],
      tip:'Draw ray diagrams with a ruler, arrows on rays and the normal as a dashed line.'}
  ],
  design:{obj:'Explain reflection, refraction, total internal reflection, lenses and colour.', mis:['Angles measured from the surface','A red object reflects all colours'], dec:['Links to Biology eye defects lesson for lenses']}
});

addLesson({
  id:'phy-em', subject:'physics', topic:5, title:'The electromagnetic spectrum', emoji:'🌈', mins:8,
  spec:'Topic 5: Light and the electromagnetic spectrum',
  terms:{'electromagnetic spectrum':'The family of transverse waves that all travel at 3 × 10⁸ m/s in a vacuum, from radio waves to gamma rays.','ionising radiation':'Radiation with enough energy to remove electrons from atoms, e.g. UV, X-rays, gamma rays.'},
  steps:[
    {k:'p', cap:'One family of waves', vis:{t:'table',head:['Wave (long λ → short λ)','Use'],rows:[['radio','TV and radio broadcasts'],['microwaves','cooking, satellites, phones'],['infrared','heaters, remote controls, thermal cameras'],['visible light','seeing, optical fibres'],['ultraviolet','security marking, sun beds, killing bacteria'],['X-rays','medical images'],['gamma rays','sterilising, treating cancer']]}, lines:[
      {w:'k',t:'All [[electromagnetic spectrum|EM waves]] are transverse and travel at 3 × 10⁸ m/s in a vacuum.'},
      {w:'z',t:'Order: Rabbits Mate In Very Unusual eXpensive Gardens.'}]},
    {k:'p', cap:'Across the spectrum', vis:{t:'cards',items:[['📏','Wavelength','decreases from radio to gamma'],['🔁','Frequency','increases from radio to gamma'],['⚡','Energy','increases from radio to gamma']]}, lines:[
      {w:'k',t:'Higher frequency means more energy, and more danger.'}]},
    {k:'c', q:'Which EM wave has the highest frequency?', o:[
      ['Gamma rays',1,'Correct.'],
      ['Radio waves',0,'Radio waves have the lowest frequency.'],
      ['Visible light',0,'Visible light is in the middle.']]},
    {k:'p', cap:'Dangers', vis:{t:'table',head:['Wave','Harm'],rows:[['microwaves','heating of internal body cells'],['infrared','skin burns'],['ultraviolet','damage to skin and eyes, skin cancer'],['X-rays and gamma','[[ionising radiation]]: mutations and cancer']]}, lines:[
      {w:'k',t:'The higher the frequency, the more damage the wave can do.'}]},
    {k:'c', q:'Why are X-rays and gamma rays especially dangerous?', o:[
      ['They are ionising and can cause mutations',1,'Correct.'],
      ['They travel faster than other EM waves',0,'All EM waves travel at the same speed in a vacuum.'],
      ['They are longitudinal',0,'All EM waves are transverse.']]},
    {k:'r', points:['Radio, microwave, infrared, visible, UV, X-ray, gamma','All transverse; 3 × 10⁸ m/s in a vacuum','Radio → gamma: wavelength decreases, frequency and energy increase','Learn one use and one danger for each'],
      tip:'Link each use to a property, e.g. X-rays pass through soft tissue but are absorbed by bone.'}
  ],
  design:{obj:'Describe the EM spectrum, its properties, uses and dangers.', mis:['Different EM waves travel at different speeds in a vacuum','Radio waves are sound waves'], dec:['A single uses table ordered by wavelength']}
});
