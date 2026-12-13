/* Biology 1BI0 lessons */
SVG.light = '<svg viewBox="0 0 320 185" role="img" aria-label="Graph: the rate of photosynthesis rises as light intensity increases, then levels off">'+MK+
    '<line x1="45" y1="150" x2="305" y2="150" stroke="#1d1b2f" stroke-width="2.5" marker-end="url(#ah)"/>'+
    '<line x1="45" y1="150" x2="45" y2="14" stroke="#1d1b2f" stroke-width="2.5" marker-end="url(#ah)"/>'+
    '<path d="M45 150 L150 55 Q168 40 195 40 L295 40" fill="none" stroke="#06a77d" stroke-width="4.5" stroke-linecap="round"/>'+
    '<line x1="180" y1="44" x2="180" y2="150" stroke="#1d1b2f" stroke-dasharray="4 4" stroke-width="1.5"/>'+
    '<text x="175" y="174" text-anchor="middle" font-size="13">Light intensity</text>'+
    '<text x="20" y="85" font-size="13" text-anchor="middle" transform="rotate(-90 20 85)">Rate</text>'+
    '<text x="108" y="128" font-size="12" fill="#06764f">light is limiting</text>'+
    '<text x="245" y="28" font-size="12" text-anchor="middle" fill="#c2255c">something else is limiting</text></svg>';

addLesson({
  id:'bio-photosynthesis', subject:'biology', topic:6, title:'Photosynthesis: Food from Light', emoji:'🌿', mins:8,
  spec:'Topic 6: Plant structures and their functions',
  terms:{
    'photosynthesis':'The process where plants use light energy to turn carbon dioxide and water into glucose and oxygen.',
    'stomata':'Tiny pores, mostly on the underside of leaves, that let gases diffuse in and out.',
    'chloroplasts':'Small structures in plant cells where photosynthesis happens.',
    'chlorophyll':'The green pigment inside chloroplasts that absorbs light.',
    'endothermic':'A reaction that takes in energy from its surroundings.',
    'limiting factor':'Whatever is in shortest supply and stops the rate from going any higher.',
    'enzymes':'Proteins that speed up reactions. Too much heat denatures (damages) them.'
  },
  steps:[
    {k:'p', cap:'On the way to school, Zara stops under a huge oak tree.', vis:{t:'emoji',v:'🌳🤔'}, lines:[
      {w:'z',t:'This tree weighs tonnes. Where did all that stuff come from? The soil?'},
      {w:'k',t:'Good guess, but mostly no! Most of a plant’s mass is built from **carbon dioxide** in the air, plus water.', s:'Not the soil! Most of the tree is made from a gas in the air (carbon dioxide) and water.'}]},
    {k:'p', cap:'Plants make their own food.', vis:{t:'cards',items:[['💨','Carbon dioxide','From the air, enters leaves through [[stomata]]'],['💧','Water','Taken up by the roots'],['☀️','Light','Energy from the Sun'],['🍬','Glucose + oxygen','What the plant makes']]}, lines:[
      {w:'k',t:'This is called [[photosynthesis]]. “Photo” means light and “synthesis” means making.'},
      {w:'z',t:'So… making stuff with light. That’s actually a good name.'}]},
    {k:'p', cap:'The equation to learn', vis:{t:'eq',l:['carbon dioxide','water'],r:['glucose','oxygen'],over:'light',sub:'Symbol version: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (check if your exam board needs it)'}, lines:[
      {w:'k',t:'Reactants go on the left, products on the right. Light goes over the arrow because it’s energy, not a substance.', s:'What goes in is on the left. What gets made is on the right. Light is written over the arrow.'},
      {w:'z',t:'So light isn’t a reactant. Got it.'}]},
    {k:'p', cap:'Zooming in…', vis:{t:'cards',items:[['🍃','Leaf','Wide and flat to catch lots of light'],['🟩','Leaf cell','Packed with chloroplasts'],['🟢','Chloroplast','Contains green chlorophyll']]}, lines:[
      {w:'z',t:'So where does it actually happen?'},
      {w:'k',t:'Inside [[chloroplasts]], mostly in leaf cells. The green [[chlorophyll]] in them absorbs the light energy.', s:'In tiny green parts of leaf cells called chloroplasts. The green stuff catches the light.'}]},
    {k:'p', cap:'Energy check', vis:{t:'emoji',v:'☀️➜🔋'}, lines:[
      {w:'k',t:'Photosynthesis is [[endothermic]]: energy is transferred from the environment to the chloroplasts by light.', s:'Photosynthesis takes energy in. The energy comes from light.'},
      {w:'z',t:'Like charging a phone. Energy goes in and gets stored in the glucose.'}]},
    {k:'c', q:'Which gas does a plant take IN for photosynthesis?', o:[
      ['Oxygen',0,'Oxygen is a product, so it’s given out. (Plants do use oxygen in respiration, which is a different process.)'],
      ['Carbon dioxide',1,'Yes! Carbon dioxide diffuses into the leaf through the stomata.'],
      ['Nitrogen',0,'Nitrogen is in the air, but it isn’t a reactant in photosynthesis.']]},
    {k:'p', cap:'What does the plant DO with all that glucose?', vis:{t:'cards',items:[['⚡','Respiration','Releases energy for the plant'],['🥔','Starch','Insoluble, so good for storage'],['🧱','Cellulose','Strengthens cell walls'],['🧬','Amino acids','Combined with nitrate ions to make proteins'],['🫒','Fats and oils','Stored, for example in seeds']]}, lines:[
      {w:'z',t:'So glucose isn’t just “food”. It’s building material too.'},
      {w:'k',t:'Exactly. That’s how carbon from the air ends up as wood.'}]},
    {k:'p', cap:'Can a plant photosynthesise faster?', vis:{t:'svg',v:'light'}, lines:[
      {w:'k',t:'Up to a point. The rate is held back by a [[limiting factor]]: light intensity, carbon dioxide concentration, temperature or the amount of chlorophyll.', s:'Yes, until something runs short. Whatever runs short is called the limiting factor.'},
      {w:'z',t:'So when the line goes flat, more light isn’t helping. Something else is running short.'}]},
    {k:'p', cap:'But careful with temperature…', vis:{t:'emoji',v:'🌡️🔥📉'}, lines:[
      {w:'k',t:'Warmer speeds it up, but too hot and the [[enzymes]] are denatured, so the rate drops quickly.', s:'A bit warmer helps. Too hot damages the enzymes, so it slows right down.'},
      {w:'z',t:'That’s why greenhouse farmers control heat, light and carbon dioxide.'}]},
    {k:'c', q:'On a graph of rate against light intensity, the line goes flat. Why?', o:[
      ['The plant has died',0,'The plant is still photosynthesising. It just isn’t going any faster.'],
      ['Another factor, like CO₂ or temperature, is now limiting',1,'Correct. Light is no longer the limiting factor; something else is in short supply.'],
      ['Light stops working at high intensity',0,'Light still provides energy. Adding more doesn’t help because something else is in short supply.']]},
    {k:'r', points:['carbon dioxide + water → glucose + oxygen, with light over the arrow','It happens in chloroplasts; chlorophyll absorbs the light','It is endothermic: energy is taken in from light','Glucose is used for respiration, starch, cellulose, proteins, and fats and oils','The rate is limited by light, CO₂, temperature or chlorophyll'],
      tip:'Write that carbon dioxide “diffuses into the leaf through the stomata”. Avoid saying plants “breathe in” CO₂.'}
  ],
  design:{
    obj:'Explain photosynthesis as an endothermic reaction, recall the word equation, and explain how limiting factors affect its rate.',
    prior:'Plant cell structure (chloroplasts); the idea of reactants and products.',
    seq:'Opens with a common misconception (mass comes from soil) to spark curiosity → inputs and outputs before the equation → where it happens → energy → uses of glucose → rate and limiting factors last, because they are the hardest idea and need a graph.',
    mis:['Plants get most of their mass from the soil','Light is a reactant','A flat line on a rate graph means photosynthesis has stopped'],
    dec:['One new idea per panel; the equation gets a panel of its own','The graph appears only after the idea of “running short” has been explained in words','Checkpoint wrong answers are real student mistakes, each with its own explanation']
  }
});
