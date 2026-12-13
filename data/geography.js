/* Geography B 1GB0 lessons */
SVG.layers = '<svg viewBox="0 0 330 190" role="img" aria-label="Cross-section of the Earth: crust, mantle, outer core, inner core">'+
    '<circle cx="95" cy="95" r="84" fill="#ff8a65" stroke="#6d4c41" stroke-width="7"/><circle cx="95" cy="95" r="48" fill="#ffb300"/><circle cx="95" cy="95" r="23" fill="#fff176"/>'+
    '<g stroke="#1d1b2f" stroke-width="1.5"><line x1="156" y1="34" x2="198" y2="26"/><line x1="148" y1="80" x2="198" y2="72"/><line x1="128" y1="108" x2="198" y2="120"/><line x1="104" y1="100" x2="198" y2="166"/></g>'+
    '<text x="202" y="30" font-size="13">Crust (thin, solid)</text><text x="202" y="76" font-size="13">Mantle</text><text x="202" y="124" font-size="13">Outer core (liquid)</text><text x="202" y="170" font-size="13">Inner core (solid)</text></svg>';
SVG.constructive = '<svg viewBox="0 0 320 180" role="img" aria-label="Constructive margin: two plates move apart and magma rises between them">'+MK+
    '<rect x="0" y="95" width="320" height="85" fill="#ffccbc"/>'+
    '<path d="M148 180 C150 140 144 110 151 72 L169 72 C176 110 170 140 172 180 Z" fill="#ff5722"/>'+
    '<rect x="8" y="70" width="138" height="26" fill="#8d6e63" stroke="#1d1b2f" stroke-width="2"/><rect x="174" y="70" width="138" height="26" fill="#8d6e63" stroke="#1d1b2f" stroke-width="2"/>'+
    '<path d="M146 72 L160 50 L174 72 Z" fill="#ff7043" stroke="#1d1b2f" stroke-width="2"/>'+
    '<line x1="125" y1="40" x2="40" y2="40" stroke="#1d1b2f" stroke-width="3" marker-end="url(#ah)"/><line x1="195" y1="40" x2="280" y2="40" stroke="#1d1b2f" stroke-width="3" marker-end="url(#ah)"/>'+
    '<text x="82" y="30" text-anchor="middle" font-size="12">plate moves</text><text x="238" y="30" text-anchor="middle" font-size="12">plate moves</text>'+
    '<text x="180" y="145" font-size="12">magma rises</text><text x="12" y="170" font-size="12">mantle</text></svg>';
SVG.destructive = '<svg viewBox="0 0 320 185" role="img" aria-label="Destructive margin: the denser oceanic plate sinks under the continental plate; a volcano forms above">'+MK+
    '<rect x="0" y="100" width="320" height="85" fill="#ffccbc"/>'+
    '<polygon points="0,76 176,76 262,172 238,182 164,96 0,96" fill="#5d4037" stroke="#1d1b2f" stroke-width="2"/>'+
    '<rect x="172" y="60" width="148" height="44" fill="#a1887f" stroke="#1d1b2f" stroke-width="2"/>'+
    '<path d="M236 150 C226 120 238 95 228 62" stroke="#ff5722" stroke-width="5" fill="none" stroke-dasharray="7 5"/>'+
    '<polygon points="206,61 228,24 250,61" fill="#6d4c41" stroke="#1d1b2f" stroke-width="2"/><ellipse cx="228" cy="25" rx="6" ry="3" fill="#ff5722"/>'+
    '<line x1="30" y1="60" x2="120" y2="60" stroke="#1d1b2f" stroke-width="3" marker-end="url(#ah)"/>'+
    '<text x="8" y="117" font-size="12">oceanic plate (denser)</text><text x="314" y="88" text-anchor="end" font-size="12">continental plate</text>'+
    '<text x="120" y="160" font-size="12">subduction</text><text x="186" y="118" font-size="16">✸</text></svg>';
SVG.conservative = '<svg viewBox="0 0 320 180" role="img" aria-label="Conservative margin seen from above: two plates slide past each other along a fault">'+MK+
    '<rect x="10" y="18" width="300" height="70" fill="#a1887f" stroke="#1d1b2f" stroke-width="2"/><rect x="10" y="92" width="300" height="70" fill="#8d6e63" stroke="#1d1b2f" stroke-width="2"/>'+
    '<polyline points="10,90 60,85 110,95 160,86 210,94 260,85 310,90" fill="none" stroke="#d62828" stroke-width="3.5"/>'+
    '<line x1="235" y1="54" x2="95" y2="54" stroke="#1d1b2f" stroke-width="3.5" marker-end="url(#ah)"/><line x1="85" y1="127" x2="225" y2="127" stroke="#1d1b2f" stroke-width="3.5" marker-end="url(#ah)"/>'+
    '<text x="18" y="36" font-size="12" fill="#fff">Plate A</text><text x="18" y="155" font-size="12" fill="#fff">Plate B</text>'+
    '<text x="302" y="80" text-anchor="end" font-size="12" fill="#fff">fault</text><text x="160" y="177" text-anchor="middle" font-size="11">view from above</text></svg>';

addLesson({
  id:'geo-tectonic', subject:'geography', topic:1, title:'Plate Margins: Why the Ground Shakes', emoji:'🌋', mins:9,
  spec:'Topic 1: Hazardous Earth (tectonic hazards)',
  terms:{
    'tectonic plates':'Huge slabs of the Earth’s crust and upper mantle that slowly move.',
    'crust':'The thin, solid outer layer of the Earth.',
    'mantle':'The thick layer under the crust. It is mostly solid rock but can flow very slowly.',
    'constructive margin':'A plate margin where plates move apart and new crust is made.',
    'destructive margin':'A plate margin where plates move towards each other and one sinks.',
    'subduction':'When a denser plate sinks beneath another plate into the mantle.',
    'conservative margin':'A plate margin where plates slide past each other; no crust is made or destroyed.'
  },
  steps:[
    {k:'p', cap:'Zara is watching a news report about an earthquake.', vis:{t:'emoji',v:'📺🌍🌋'}, lines:[
      {w:'z',t:'Why do earthquakes and volcanoes keep happening in the same places?'},
      {w:'k',t:'Because the Earth’s surface is cracked into giant pieces called [[tectonic plates]]. Most earthquakes and volcanoes happen where plates meet.', s:'The Earth’s outer layer is broken into huge pieces. Most earthquakes happen where the pieces meet.'}]},
    {k:'p', cap:'Inside the Earth', vis:{t:'svg',v:'layers'}, lines:[
      {w:'k',t:'The [[crust]] is the thin outer layer. Under it is the [[mantle]], then the outer core and the inner core.'},
      {w:'z',t:'Compared with the whole Earth, the crust is thinner than the skin on an apple!'}]},
    {k:'p', cap:'Two kinds of plate', vis:{t:'cards',items:[['🌊','Oceanic plate','Thinner (about 5–10 km) and denser'],['🏔️','Continental plate','Thicker (about 30–70 km) and less dense']]}, lines:[
      {w:'k',t:'Remember this difference. It explains what happens when plates push together.'},
      {w:'z',t:'Denser one sinks. Noted.'}]},
    {k:'p', cap:'Why do plates move?', vis:{t:'cards',items:[['⬇️','Slab pull','The heavy, sinking edge of a plate pulls the rest along'],['⬆️','Ridge push','New crust at ridges sits higher, so plates slide away from them'],['♨️','Mantle convection','Heat from the core sets up slow currents in the mantle']]}, lines:[
      {w:'k',t:'Plates move a few centimetres a year, about as fast as your fingernails grow.', s:'Plates move very slowly, about as fast as your nails grow.'},
      {w:'z',t:'Slow, but over millions of years that’s a whole ocean.'}],
      tip:'Check which explanation your exam board expects. Many textbooks now say slab pull is the main force.'},
    {k:'p', cap:'Margin 1: Constructive', vis:{t:'svg',v:'constructive'}, lines:[
      {w:'k',t:'At a [[constructive margin]], plates move apart. Magma rises to fill the gap and forms new crust.', s:'Plates pull apart. Melted rock comes up and makes new crust.'},
      {w:'z',t:'So you get volcanoes, but gentler ones, like in Iceland on the Mid-Atlantic Ridge.'}]},
    {k:'p', cap:'Margin 2: Destructive', vis:{t:'svg',v:'destructive'}, lines:[
      {w:'k',t:'At a [[destructive margin]], the denser oceanic plate sinks under the continental plate. This is called [[subduction]].'},
      {w:'z',t:'Then what happens to the sinking plate?'},
      {w:'k',t:'It melts as it goes down. Friction causes earthquakes, and rising magma forms explosive volcanoes, like the Andes, where the Nazca plate sinks under the South American plate.', s:'The rubbing plates cause earthquakes. Melted rock rises and makes dangerous volcanoes.'}]},
    {k:'c', q:'At a destructive margin, which plate sinks?', o:[
      ['The continental plate',0,'Continental crust is less dense, so it stays on top.'],
      ['The oceanic plate',1,'Yes. It is denser, so it is subducted under the continental plate.'],
      ['Both plates sink',0,'Only one plate is subducted: the denser oceanic one.']]},
    {k:'p', cap:'Margin 3: Conservative', vis:{t:'svg',v:'conservative'}, lines:[
      {w:'k',t:'At a [[conservative margin]], plates slide past each other. They get stuck, pressure builds, then they suddenly slip. That’s an earthquake.', s:'Plates slide past each other. They get stuck, then jerk free. That causes an earthquake.'},
      {w:'z',t:'Like the San Andreas Fault in California!'},
      {w:'k',t:'Exactly. But no crust is made or destroyed, so there’s no magma and no volcanoes.'}]},
    {k:'c', q:'Why are there no volcanoes at conservative margins?', o:[
      ['No crust is made or destroyed, so no magma rises',1,'Correct. Without magma there can be no volcanoes.'],
      ['The rocks there are too cold',0,'Temperature isn’t the reason. The key is that no magma is produced.'],
      ['Earthquakes stop the magma',0,'Earthquakes don’t block magma. There simply isn’t any magma at this kind of margin.']]},
    {k:'r', points:['The crust is split into oceanic (denser) and continental (less dense) plates','Constructive: plates move apart → gentle volcanoes, small earthquakes (Mid-Atlantic Ridge)','Destructive: oceanic plate subducts → explosive volcanoes, strong earthquakes (Andes)','Conservative: plates slide past → earthquakes, no volcanoes (San Andreas Fault)','Collision margins (two continental plates) push up fold mountains, like the Himalayas'],
      tip:'For top marks, name a real place and the plates involved, e.g. “the Nazca plate subducts under the South American plate”.'}
  ],
  design:{
    obj:'Describe the three main types of plate margin, explain the processes at each, and name an example of each.',
    prior:'Basic idea of earthquakes and volcanoes from KS3.',
    seq:'A real-world question (why the same places?) → structure of the Earth → oceanic vs continental density, which is needed to understand subduction → why plates move → the three margins in order of complexity, each with the same diagram style.',
    mis:['The mantle is a liquid ocean of lava','The continental plate sinks at destructive margins','Every plate margin has volcanoes'],
    dec:['Density is taught before margins so the destructive margin needs no new idea','All three margin diagrams share colours and scale so students compare them easily','The exam tip pushes students to use named plates and places']
  }
});
