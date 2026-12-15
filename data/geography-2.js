/* Geography B 1GB0: Topic 4 (UK physical landscape), Topic 5 (UK human landscape), Topic 6 (Geographical investigations) */

/* ===================== TOPIC 4 ===================== */

addLesson({
  id:'geo-uk-landscapes', subject:'geography', topic:4, title:'The UK’s physical landscapes', emoji:'⛰️', mins:7,
  spec:'Topic 4: The UK’s evolving physical landscape',
  terms:{'upland':'High, often rugged land, e.g. the Scottish Highlands and Lake District.','lowland':'Flat or gently rolling land, often in the south and east of the UK.','tees–exe line':'An imaginary line from the River Tees to the River Exe, roughly dividing upland (north-west) from lowland (south-east) Britain.','glaciation':'Shaping of the land by ice during ice ages.'},
  steps:[
    {k:'p', cap:'Mountains in the north-west, gentle hills in the south-east', vis:{t:'table',head:['','Upland (north and west)','Lowland (south and east)'],rows:[['Rocks','hard igneous and metamorphic, e.g. granite, slate','softer sedimentary, e.g. chalk, clay'],['Landscape','mountains, steep valleys','rolling hills, wide valleys'],['Examples','Snowdonia, Lake District, Highlands','South Downs, East Anglia']]}, lines:[
      {w:'k',t:'The [[Tees–Exe line]] roughly divides [[upland]] from [[lowland]] Britain.'}]},
    {k:'p', cap:'What shaped the UK?', vis:{t:'cards',items:[['🌋','Tectonics','ancient volcanoes and plate collisions formed hard rocks'],['🧊','[[Glaciation]]','ice carved valleys in the north'],['🌧️','Weathering and rivers','wear down the land today'],['👷','People','farming, forestry, settlements, quarrying']]}, lines:[
      {w:'z',t:'So the land is the result of millions of years of processes.'}]},
    {k:'c', q:'What type of rock is mostly found in UK upland areas?', o:[
      ['Hard igneous and metamorphic rock',1,'Correct.'],
      ['Soft clay',0,'Clay is found in lowland areas.'],
      ['Sand',0,'Sand isn’t the main upland rock.']]},
    {k:'p', cap:'Human activity', vis:{t:'cards',items:[['🐑','Uplands','sheep farming, forestry, tourism, reservoirs'],['🌾','Lowlands','arable farming, large towns and cities']]}, lines:[
      {w:'k',t:'Relief and rock type influence how people use the land.'}]},
    {k:'c', q:'Which area is a lowland landscape?', o:[
      ['East Anglia',1,'Correct.'],
      ['The Lake District',0,'That’s an upland area.'],
      ['The Scottish Highlands',0,'That’s an upland area.']]},
    {k:'r', points:['Upland (NW): hard igneous/metamorphic rock, mountains','Lowland (SE): softer sedimentary rock, gentle relief','Tees–Exe line divides them roughly','Shaped by tectonics, glaciation, weathering, rivers and people'],
      tip:'Name specific UK places as examples in landscape answers.'}
  ],
  design:{obj:'Describe the distribution of upland and lowland UK landscapes and the processes that shaped them.', mis:['All of the UK has the same rocks','Landscapes don’t change today'], dec:['A two-column comparison of upland and lowland']}
});

addLesson({
  id:'geo-coasts', subject:'geography', topic:4, title:'Coastal processes and landforms', emoji:'🏖️', mins:10,
  spec:'Topic 4: The UK’s evolving physical landscape (coasts)',
  terms:{'hydraulic action':'Waves forcing air and water into cracks in rock, breaking it apart.','abrasion':'Waves throwing rocks and sand against the cliff, wearing it away.','attrition':'Rocks carried by waves knock into each other, becoming smaller and rounder.','longshore drift':'The movement of sediment along a coast by waves approaching at an angle.','destructive wave':'A tall, frequent wave with a strong backwash that erodes the beach.','constructive wave':'A low, gentle wave with a strong swash that builds up the beach.'},
  steps:[
    {k:'p', cap:'Waves shape the coast', vis:{t:'table',head:['','Destructive waves','Constructive waves'],rows:[['Height','tall','low'],['Frequency','10–14 per minute','6–8 per minute'],['Strongest part','backwash','swash'],['Effect','erode the beach','build up the beach']]}, lines:[
      {w:'k',t:'[[Destructive wave|Destructive waves]] take material away; [[constructive wave|constructive waves]] deposit it.'}]},
    {k:'p', cap:'Erosion processes', vis:{t:'cards',items:[['💥','[[Hydraulic action]]','air and water forced into cracks'],['🪨','[[Abrasion]]','rocks thrown at the cliff'],['⚪','[[Attrition]]','rocks bump and wear each other down'],['🧪','Solution','some rocks, like chalk, dissolve']]}, lines:[
      {w:'z',t:'Attrition is the one where the rocks erode each other, not the cliff.'}]},
    {k:'c', q:'Which erosion process makes pebbles smaller and rounder?', o:[
      ['Attrition',1,'Correct.'],
      ['Hydraulic action',0,'Hydraulic action breaks up the cliff using water pressure.'],
      ['Abrasion',0,'Abrasion wears away the cliff.']]},
    {k:'p', cap:'Headland to stump', vis:{t:'tl',items:[['Crack','waves erode a weakness in a headland'],['Cave','the crack grows into a cave'],['Arch','the cave breaks through the headland'],['Stack','the arch roof collapses, leaving a pillar'],['Stump','the stack is eroded down']]}, lines:[
      {w:'k',t:'Example: Old Harry Rocks on the Dorset coast.'}]},
    {k:'p', cap:'Longshore drift', vis:{t:'tl',items:[['1','Waves approach the beach at an angle (with the prevailing wind).'],['2','Swash carries sediment up the beach at that angle.'],['3','Backwash pulls it straight back down, under gravity.'],['4','Sediment zigzags along the coast.']]}, lines:[
      {w:'k',t:'[[Longshore drift]] builds spits where the coastline changes direction, e.g. Spurn Head.'}]},
    {k:'c', q:'What forms when a cave breaks right through a headland?', o:[
      ['An arch',1,'Correct.'],
      ['A stack',0,'A stack forms after the arch collapses.'],
      ['A spit',0,'A spit is a depositional landform.']]},
    {k:'r', points:['Destructive waves erode; constructive waves deposit','Erosion: hydraulic action, abrasion, attrition, solution','Crack → cave → arch → stack → stump','Longshore drift moves sediment along the coast; forms spits'],
      tip:'Use the sequence words in order and name a real example.'}
  ],
  design:{obj:'Explain coastal erosion processes, landforms and longshore drift.', mis:['Attrition erodes cliffs','Backwash follows the angle of the waves'], dec:['Landform sequences shown as timelines']}
});

addLesson({
  id:'geo-coast-management', subject:'geography', topic:4, title:'Managing coastal change', emoji:'🧱', mins:8,
  spec:'Topic 4: The UK’s evolving physical landscape (coasts)',
  terms:{'hard engineering':'Building artificial structures to control nature, e.g. sea walls, groynes.','soft engineering':'Working with natural processes to manage the coast, e.g. beach nourishment.','managed retreat':'Allowing an area to flood or erode in a controlled way.','shoreline management plan':'A plan that decides how each stretch of coast will be managed.'},
  steps:[
    {k:'p', cap:'Some UK coasts lose metres of land each year.', vis:{t:'emoji',v:'🏠🏖️📉'}, lines:[
      {w:'k',t:'The Holderness coast is one of Europe’s fastest-eroding coastlines. Should we defend it?'}]},
    {k:'p', cap:'Hard engineering', vis:{t:'table',head:['Method','How it works','Drawback'],rows:[['Sea wall','reflects waves','very expensive; can increase erosion at its base'],['Groynes','trap sediment from longshore drift','starve beaches further along'],['Rock armour','large boulders absorb wave energy','can look unnatural']]}, lines:[
      {w:'k',t:'[[Hard engineering]] is effective but costly and can move problems elsewhere.'}]},
    {k:'p', cap:'Soft engineering', vis:{t:'table',head:['Method','How it works','Drawback'],rows:[['Beach nourishment','adding sand to make the beach wider','must be repeated'],['Dune regeneration','planting marram grass','fragile; needs protection'],['[[Managed retreat]]','letting land flood, creating salt marsh','land and homes are lost']]}, lines:[
      {w:'k',t:'[[Soft engineering]] works with natural processes and is usually cheaper.'}]},
    {k:'c', q:'What is a disadvantage of groynes?', o:[
      ['They can starve beaches further down the coast of sediment',1,'Correct.'],
      ['They make beaches wider where they are built',0,'That’s their purpose, not a drawback.'],
      ['They are made of sand',0,'Groynes are wood or rock.']]},
    {k:'p', cap:'Who decides?', vis:{t:'cards',items:[['📋','Shoreline management plans','hold the line, advance the line, managed retreat, or no intervention'],['⚖️','Cost–benefit','is the land worth more than the defence costs?']]}, lines:[
      {w:'z',t:'So some places get protected and others don’t. That must feel unfair if it’s your home.'}]},
    {k:'c', q:'Which is a soft engineering method?', o:[
      ['Beach nourishment',1,'Correct.'],
      ['A sea wall',0,'That’s hard engineering.'],
      ['Rock armour',0,'That’s hard engineering.']]},
    {k:'r', points:['Hard: sea walls, groynes, rock armour; effective but expensive','Soft: beach nourishment, dunes, managed retreat; more natural','Shoreline management plans decide the approach for each stretch','Decisions involve cost–benefit and conflicts of interest'],
      tip:'Evaluate methods for different stakeholders: residents, councils, tourists, wildlife.'}
  ],
  design:{obj:'Evaluate hard and soft engineering approaches to coastal management.', mis:['Hard engineering has no downsides','Every stretch of coast is protected'], dec:['Methods in matching tables: how it works and drawback']}
});

addLesson({
  id:'geo-rivers', subject:'geography', topic:4, title:'River processes and landforms', emoji:'🏞️', mins:10,
  spec:'Topic 4: The UK’s evolving physical landscape (rivers)',
  terms:{'long profile':'The gradient of a river from its source to its mouth.','meander':'A bend in a river.','ox-bow lake':'A horseshoe-shaped lake formed when a meander is cut off.','levee':'A raised bank along a river, built up by deposition during floods.','floodplain':'The flat land beside a river that floods.'},
  steps:[
    {k:'p', cap:'From source to mouth', vis:{t:'table',head:['Course','Valley','Main process'],rows:[['Upper','steep, V-shaped','vertical erosion'],['Middle','wider, gentler','lateral (sideways) erosion'],['Lower','wide, flat floodplain','deposition']]}, lines:[
      {w:'k',t:'The [[long profile]] gets gentler downstream.'}]},
    {k:'p', cap:'How rivers move sediment', vis:{t:'cards',items:[['🪨','Traction','large boulders rolled along the bed'],['🦘','Saltation','pebbles bounce along'],['🌫️','Suspension','fine material carried in the water'],['🧪','Solution','dissolved minerals']]}, lines:[
      {w:'z',t:'The river’s erosion processes are the same as the coast’s: hydraulic action, abrasion, attrition, solution.'}]},
    {k:'p', cap:'Waterfalls', vis:{t:'tl',items:[['1','Hard rock lies on top of softer rock.'],['2','The soft rock erodes faster, undercutting the hard rock.'],['3','A plunge pool forms below.'],['4','The overhang collapses; the waterfall retreats, leaving a gorge.']]}, lines:[
      {w:'k',t:'Example: High Force on the River Tees.'}]},
    {k:'c', q:'How is sand carried in a river?', o:[
      ['Saltation or suspension',1,'Correct: small particles bounce or are carried.'],
      ['Traction only',0,'Traction is for large boulders.'],
      ['Solution',0,'Solution is for dissolved minerals.']]},
    {k:'p', cap:'Meanders and ox-bow lakes', vis:{t:'tl',items:[['1','Water flows fastest on the outside of a bend: erosion, forming a river cliff.'],['2','Slower on the inside: deposition, forming a slip-off slope.'],['3','The neck of the [[meander]] narrows.'],['4','In a flood, the river cuts through. The old bend becomes an [[ox-bow lake]].']]}, lines:[
      {w:'z',t:'Erode outside, deposit inside.'}]},
    {k:'p', cap:'Lower course landforms', vis:{t:'cards',items:[['🌾','[[Floodplain]]','flat land built up by deposition'],['⛰️','[[Levee|Levees]]','coarse sediment dropped first at the river’s edge in floods'],['🔺','Estuary','where the river meets the sea; mudflats']]}, lines:[
      {w:'k',t:'When the river floods, it slows and drops its heaviest sediment first, right beside the channel.'}]},
    {k:'c', q:'Where is erosion greatest on a meander?', o:[
      ['On the outside of the bend',1,'Correct. The water flows fastest there.'],
      ['On the inside of the bend',0,'Deposition happens on the inside.'],
      ['In the middle of the river',0,'Erosion is greatest on the outer bank.']]},
    {k:'r', points:['Upper: V-shaped valleys, waterfalls; lower: floodplains, levees','Transport: traction, saltation, suspension, solution','Waterfall: hard over soft rock, undercutting, collapse, gorge','Meander: erosion outside, deposition inside → ox-bow lake'],
      tip:'Draw labelled diagrams for landform questions.'}
  ],
  design:{obj:'Explain river processes and how river landforms form.', mis:['Erosion is greatest on the inside of a bend','Rivers only erode'], dec:['Landforms ordered from upper to lower course']}
});

addLesson({
  id:'geo-floods', subject:'geography', topic:4, title:'River flooding and management', emoji:'🌧️', mins:8,
  spec:'Topic 4: The UK’s evolving physical landscape (rivers)',
  terms:{'hydrograph':'A graph showing rainfall and river discharge over time.','discharge':'The volume of water flowing in a river per second (cumecs).','lag time':'The time between peak rainfall and peak discharge.','flood risk':'The chance of flooding happening and the damage it would cause.'},
  steps:[
    {k:'p', cap:'Why do rivers flood?', vis:{t:'cards',items:[['🌧️','Heavy or long rainfall','ground becomes saturated'],['🧱','Impermeable rock or urban areas','water runs off quickly'],['🪓','Deforestation','fewer trees to intercept rain'],['⛰️','Steep slopes','water reaches the river fast']]}, lines:[
      {w:'k',t:'Both physical and human factors increase [[flood risk]].'}]},
    {k:'p', cap:'Reading a hydrograph', vis:{t:'table',head:['Feature','Meaning'],rows:[['Peak rainfall','highest rainfall'],['Peak [[discharge]]','highest river flow'],['[[Lag time]]','gap between the two peaks'],['Rising and falling limbs','discharge going up, then down']]}, lines:[
      {w:'k',t:'A short lag time and a high peak mean a greater flood risk.'}]},
    {k:'c', q:'What would make the lag time on a [[hydrograph]] shorter?', o:[
      ['More concrete and tarmac in the river basin',1,'Correct: water runs off faster.'],
      ['Planting more trees',0,'Trees slow the water down, so lag time increases.'],
      ['Gentler slopes',0,'Gentle slopes slow water down.']]},
    {k:'p', cap:'Managing floods', vis:{t:'table',head:['Hard engineering','Soft engineering'],rows:[['dams and reservoirs','planting trees (afforestation)'],['raising banks (embankments)','floodplain zoning: no building on high-risk land'],['flood relief channels','restoring the river’s natural course'],['','flood warnings and preparation']]}, lines:[
      {w:'z',t:'Again, hard is expensive and soft works with nature.'}]},
    {k:'c', q:'Which is a soft engineering flood strategy?', o:[
      ['Not allowing building on the floodplain',1,'Correct: floodplain zoning.'],
      ['Building a dam',0,'That’s hard engineering.'],
      ['Raising the river banks',0,'That’s hard engineering.']]},
    {k:'r', points:['Flood causes: heavy rain, saturated or impermeable ground, urbanisation, deforestation, steep slopes','Hydrograph: short lag time + high peak = high flood risk','Hard: dams, embankments, relief channels','Soft: afforestation, zoning, river restoration, warnings'],
      tip:'Explain how each factor changes the hydrograph shape.'}
  ],
  design:{obj:'Explain the causes of flooding, interpret hydrographs and evaluate flood management.', mis:['Lag time is the length of the storm','Flooding only has physical causes'], dec:['Hydrograph terms taught as a reference table before application']}
});

/* ===================== TOPIC 5 ===================== */

addLesson({
  id:'geo-uk-human', subject:'geography', topic:5, title:'The UK’s changing population and economy', emoji:'🇬🇧', mins:8,
  spec:'Topic 5: The UK’s evolving human landscape',
  terms:{'deindustrialisation':'The decline of manufacturing industry.','tertiary sector':'Jobs providing services, e.g. retail, health, education.','quaternary sector':'Jobs in research, IT and knowledge-based industries.','ageing population':'When the proportion of older people in a population increases.'},
  steps:[
    {k:'p', cap:'A changing UK', vis:{t:'cards',items:[['👥','Population','about 68 million and growing'],['👴','Ageing','more people over 65'],['🌍','Migration','international migration adds to growth']]}, lines:[
      {w:'k',t:'The UK has an [[ageing population]], which increases demand for healthcare and pensions.'}]},
    {k:'p', cap:'Where people live', vis:{t:'cards',items:[['🏙️','Dense','south-east England, big cities'],['🏔️','Sparse','Scottish Highlands, mid-Wales, uplands']]}, lines:[
      {w:'z',t:'People cluster where there are jobs and good transport.'}]},
    {k:'p', cap:'From factories to services', vis:{t:'tl',items:[['1800s','primary (coal, farming) and secondary (manufacturing) jobs dominate'],['Late 1900s','[[deindustrialisation]]: mines and factories close'],['Today','most people work in the [[tertiary sector]]; the [[quaternary sector]] is growing']]}, lines:[
      {w:'k',t:'Global competition and automation moved manufacturing jobs abroad or replaced them.'}]},
    {k:'c', q:'Which job is in the quaternary sector?', o:[
      ['A software researcher',1,'Correct.'],
      ['A coal miner',0,'That’s primary.'],
      ['A factory worker',0,'That’s secondary.']]},
    {k:'p', cap:'Regional differences', vis:{t:'table',head:['Region','Economy'],rows:[['London and south-east','finance, tech, high wages, high house prices'],['Former industrial areas (e.g. parts of the north)','job losses after deindustrialisation; regeneration projects']]}, lines:[
      {w:'k',t:'This creates a north–south divide in wealth and opportunity.'}]},
    {k:'c', q:'What is deindustrialisation?', o:[
      ['The decline of manufacturing industry',1,'Correct.'],
      ['Building new factories',0,'That’s industrialisation.'],
      ['Moving to the countryside',0,'That’s counter-urbanisation.']]},
    {k:'r', points:['UK population about 68 million, ageing, growing through migration','Density highest in the south-east and cities','Deindustrialisation: shift from manufacturing to services','Tertiary jobs dominate; quaternary growing','Regional inequality between areas'],
      tip:'Use the four economic sectors correctly: primary, secondary, tertiary, quaternary.'}
  ],
  design:{obj:'Describe population and economic change in the UK and regional differences.', mis:['The UK’s population is shrinking','Most UK jobs are in manufacturing'], dec:['A timeline shows economic change over two centuries']}
});

addLesson({
  id:'geo-uk-city', subject:'geography', topic:5, title:'A dynamic UK city', emoji:'🌆', mins:8,
  spec:'Topic 5: The UK’s evolving human landscape (case study, e.g. London)',
  terms:{'regeneration':'Improving a run-down area through investment in housing, jobs and services.','gentrification':'When wealthier people move into a poorer area, improving it but raising costs for existing residents.','brownfield site':'Land that has been built on before, often old industrial sites.','greenfield site':'Land that has not been built on, often in the countryside.'},
  steps:[
    {k:'p', cap:'Example: London', vis:{t:'cards',items:[['👥','About 9 million people','the UK’s largest city'],['🌍','Very diverse','international migration'],['💼','Global city','finance, tech, tourism']]}, lines:[
      {w:'k',t:'London is a common case study; your school may use a different UK city.'}]},
    {k:'p', cap:'Inequality in the city', vis:{t:'table',head:['','Wealthier areas','More deprived areas'],rows:[['Income','high','lower'],['Housing','expensive','overcrowded'],['Health','longer life expectancy','shorter life expectancy']]}, lines:[
      {w:'z',t:'Life expectancy can differ by years within one city.'}]},
    {k:'p', cap:'Regenerating places', vis:{t:'cards',items:[['🏟️','Example: Stratford','regenerated for the 2012 Olympics'],['🏗️','[[Brownfield site|Brownfield]]','reusing old industrial land'],['🏘️','[[Gentrification]]','improves areas but can push out residents']]}, lines:[
      {w:'k',t:'[[Regeneration]] brings investment, but who benefits is a key question.'}]},
    {k:'c', q:'Why might building on brownfield sites be preferred?', o:[
      ['It reuses land and protects the countryside',1,'Correct.'],
      ['It is always cheaper',0,'Brownfield land can need expensive clean-up.'],
      ['It has never been built on',0,'That describes greenfield.']]},
    {k:'p', cap:'Connections with the countryside', vis:{t:'cards',items:[['🚆','Commuters','live in villages, work in the city'],['🏡','Rural pressure','house prices rise; local services may close']]}, lines:[
      {w:'k',t:'Cities affect the rural areas around them too.'}]},
    {k:'c', q:'What is a downside of gentrification?', o:[
      ['Rising costs can push existing residents out',1,'Correct.'],
      ['Areas become run-down',0,'Gentrification improves areas physically.'],
      ['Fewer shops open',0,'Usually more new businesses open.']]},
    {k:'r', points:['Case study city: population, diversity, economy','Inequality within the city: income, housing, health','Regeneration (e.g. Stratford); brownfield vs greenfield','Gentrification: benefits and problems','Links between city and countryside'],
      tip:'Learn specific places and numbers from your own city case study.'}
  ],
  design:{obj:'Describe the characteristics of a major UK city, its inequalities and regeneration.', mis:['Regeneration benefits everyone equally','Brownfield is untouched land'], dec:['Stratford used as a concrete regeneration example']}
});

/* ===================== TOPIC 6 ===================== */

addLesson({
  id:'geo-fieldwork', subject:'geography', topic:6, title:'Planning a fieldwork enquiry', emoji:'📋', mins:7,
  spec:'Topic 6: Geographical investigations',
  terms:{'enquiry question':'The question a fieldwork investigation sets out to answer.','primary data':'Data you collect yourself, e.g. measurements, questionnaires.','secondary data':'Data collected by someone else, e.g. census data, maps.','sampling':'Choosing which places or people to collect data from: random, systematic or stratified.','risk assessment':'Identifying hazards and how to reduce them before fieldwork.'},
  steps:[
    {k:'p', cap:'Fieldwork is geography outside the classroom.', vis:{t:'emoji',v:'🧭📏🏞️'}, lines:[
      {w:'k',t:'You’ll answer questions on your own fieldwork and on fieldwork you’ve never seen.'}]},
    {k:'p', cap:'The enquiry process', vis:{t:'tl',items:[['1','Set an [[enquiry question]] and hypothesis'],['2','Plan: data, methods, [[sampling]], [[risk assessment]]'],['3','Collect data'],['4','Present data'],['5','Analyse and conclude'],['6','Evaluate: what went wrong, how reliable?']]}, lines:[
      {w:'z',t:'Like a science experiment, but outdoors.'}]},
    {k:'p', cap:'Types of data', vis:{t:'table',head:['Primary','Secondary'],rows:[['river width and depth','census statistics'],['pedestrian counts','maps and photos'],['questionnaires','Environment Agency flood data']]}, lines:[
      {w:'k',t:'[[Primary data]] is collected yourself; [[secondary data]] by others.'}]},
    {k:'c', q:'Which is secondary data?', o:[
      ['Census data',1,'Correct.'],
      ['Your own river depth measurements',0,'That’s primary data.'],
      ['A questionnaire you wrote and gave out',0,'That’s primary data.']]},
    {k:'p', cap:'Sampling', vis:{t:'table',head:['Type','How'],rows:[['Random','every point has an equal chance; e.g. random number tables'],['Systematic','at regular intervals, e.g. every 50 m'],['Stratified','in proportion to groups, e.g. by age or land use']]}, lines:[
      {w:'k',t:'Good sampling reduces bias.'}]},
    {k:'c', q:'Measuring a river every 100 m along its course is…', o:[
      ['Systematic sampling',1,'Correct.'],
      ['Random sampling',0,'Random sampling doesn’t use regular intervals.'],
      ['Stratified sampling',0,'Stratified sampling divides into groups.']]},
    {k:'r', points:['Enquiry: question → plan → collect → present → analyse → evaluate','Primary vs secondary data','Sampling: random, systematic, stratified','Risk assessment before going out'],
      tip:'In evaluation questions, suggest specific improvements: more sites, repeat readings, better timing.'}
  ],
  design:{obj:'Plan a fieldwork enquiry, choosing data sources and sampling methods.', mis:['Secondary data means data from a second visit','Sampling means collecting everything'], dec:['Enquiry steps laid out as a timeline students can follow']}
});

addLesson({
  id:'geo-data', subject:'geography', topic:6, title:'Presenting and analysing data', emoji:'📈', mins:7,
  spec:'Topic 6: Geographical investigations (skills)',
  terms:{'mean':'The average: total ÷ number of values.','median':'The middle value when data is in order.','range':'The difference between the highest and lowest values.','anomaly':'A result that doesn’t fit the pattern.','correlation':'A relationship between two variables, positive or negative.'},
  steps:[
    {k:'p', cap:'Choosing a graph', vis:{t:'table',head:['Data','Good graph'],rows:[['categories, e.g. land use','bar chart or pie chart'],['change over time','line graph'],['two variables, e.g. distance and speed','scatter graph'],['data on a map','choropleth or proportional symbols']]}, lines:[
      {w:'k',t:'Pick the graph that shows the pattern most clearly.'}]},
    {k:'p', cap:'Averages and spread', vis:{t:'code',v:'River depths (cm): 12, 15, 15, 20, 38\n\nmean   = (12+15+15+20+38) ÷ 5 = 20\nmedian = 15   (middle value)\nmode   = 15   (most common)\nrange  = 38 − 12 = 26'}, lines:[
      {w:'k',t:'The [[mean]] can be pulled up by an [[anomaly]] like 38. The [[median]] isn’t affected as much.'}]},
    {k:'c', q:'What is the range of 4, 9, 2, 11, 7?', o:[
      ['9',1,'Correct: 11 − 2.'],
      ['33',0,'That’s the total.'],
      ['7',0,'That’s the median.']]},
    {k:'p', cap:'Scatter graphs', vis:{t:'cards',items:[['↗️','Positive correlation','both increase together'],['↘️','Negative correlation','one increases as the other decreases'],['⚪','No correlation','no clear pattern']]}, lines:[
      {w:'z',t:'Correlation doesn’t prove that one thing causes the other.'}]},
    {k:'c', q:'As distance from the town centre increases, pedestrian numbers fall. This is…', o:[
      ['A negative correlation',1,'Correct.'],
      ['A positive correlation',0,'Positive means both increase together.'],
      ['No correlation',0,'There is a clear pattern.']]},
    {k:'r', points:['Choose the right graph for the data','Mean, median, mode and range','Anomalies affect the mean','Correlation: positive, negative or none; not proof of cause'],
      tip:'When describing a graph, give the trend, use figures, and mention anomalies.'}
  ],
  design:{obj:'Present fieldwork data and analyse it using averages, range and correlation.', mis:['Correlation proves causation','The mean is always the best average'], dec:['One dataset calculates all four statistics']}
});
