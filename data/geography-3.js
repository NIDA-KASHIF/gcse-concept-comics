/* Geography B 1GB0: Topic 7 (People and the biosphere), Topic 8 (Forests under threat), Topic 9 (Consuming energy resources) */

/* ===================== TOPIC 7 ===================== */

addLesson({
  id:'geo-biomes', subject:'geography', topic:7, title:'Global biomes', emoji:'🌳', mins:8,
  spec:'Topic 7: People and the biosphere',
  terms:{'biome':'A large-scale ecosystem, such as tropical rainforest or desert, defined mainly by its climate and vegetation.','biosphere':'The part of the Earth where life exists: land, water and air.','local factors':'Things that change a biome locally, e.g. altitude, rock type, soil and drainage.'},
  steps:[
    {k:'p', cap:'The world’s big ecosystems', vis:{t:'table',head:['Biome','Climate','Where'],rows:[['Tropical rainforest','hot and wet all year','near the equator'],['Desert','very dry','around 30° N and S'],['Temperate forest','mild, rain all year','e.g. western Europe'],['Taiga (boreal forest)','long, cold winters','about 50–70° N'],['Tundra','very cold, short summer','near the Arctic']]}, lines:[
      {w:'k',t:'A [[biome]] is a huge ecosystem. Climate is the main control.'}]},
    {k:'p', cap:'Why biomes are where they are', vis:{t:'cards',items:[['🌡️','Temperature','decreases away from the equator'],['🌧️','Rainfall','linked to atmospheric circulation'],['⛰️','[[Local factors]]','altitude, rock, soil, drainage']]}, lines:[
      {w:'z',t:'Rainforests at the equator, deserts at 30°… that’s atmospheric circulation from Topic 1!'}]},
    {k:'c', q:'Which biome is found at around 30° north and south of the equator?', o:[
      ['Desert',1,'Correct: sinking air gives dry, high-pressure conditions.'],
      ['Tropical rainforest',0,'Rainforests are near the equator.'],
      ['Tundra',0,'Tundra is near the poles.']]},
    {k:'p', cap:'Local factors', vis:{t:'cards',items:[['🏔️','Altitude','higher means colder: vegetation changes up a mountain'],['🪨','Rock and soil','affect nutrients and drainage'],['💧','Drainage','waterlogged areas form wetlands']]}, lines:[
      {w:'k',t:'Even within one biome, the vegetation can vary.'}]},
    {k:'c', q:'Why does vegetation change as you climb a mountain?', o:[
      ['Temperature falls with altitude',1,'Correct.'],
      ['There is more oxygen higher up',0,'There is less oxygen higher up.'],
      ['The rock is always the same',0,'Rock type doesn’t explain the pattern with height.']]},
    {k:'r', points:['Biomes: rainforest, desert, temperate forest, taiga, tundra and more','Climate (temperature and rainfall) is the main control','Local factors: altitude, rock, soil, drainage','Links to global atmospheric circulation'],
      tip:'Use a world map to describe distribution: name latitudes and continents.'}
  ],
  design:{obj:'Describe the distribution of biomes and explain the factors that control it.', mis:['Biomes are decided by countries','Only latitude matters'], dec:['Explicit link back to atmospheric circulation']}
});

addLesson({
  id:'geo-biosphere-resources', subject:'geography', topic:7, title:'The biosphere as a resource', emoji:'🪵', mins:7,
  spec:'Topic 7: People and the biosphere',
  terms:{'goods':'Things people take from the biosphere, e.g. food, timber, medicines.','services':'Benefits the biosphere provides, e.g. regulating climate, cleaning water.','malthus':'Thomas Malthus (1798): population would outgrow food supply, leading to catastrophe.','boserup':'Ester Boserup (1965): population growth drives people to invent ways to produce more food.'},
  steps:[
    {k:'p', cap:'What does nature give us?', vis:{t:'table',head:['Goods','Services'],rows:[['food, fish, fruit','regulating the climate (storing carbon)'],['timber and fuel','cleaning water and air'],['medicines from plants','protecting soil from erosion']]}, lines:[
      {w:'k',t:'The biosphere provides [[goods]] and [[services]] to people.'}]},
    {k:'p', cap:'Growing demand', vis:{t:'cards',items:[['👥','More people','more demand for food, water, energy'],['💰','Rising wealth','more meat, more consumer goods']]}, lines:[
      {w:'z',t:'So pressure on the biosphere keeps increasing.'}]},
    {k:'c', q:'Which is a SERVICE provided by forests?', o:[
      ['Storing carbon and regulating the climate',1,'Correct.'],
      ['Timber',0,'Timber is a good.'],
      ['Fruit',0,'Fruit is a good.']]},
    {k:'p', cap:'Two famous views', vis:{t:'table',head:['','Malthus (1798)','Boserup (1965)'],rows:[['Idea','population grows faster than food supply','population growth drives new farming ideas'],['Outcome','famine, disease, war','food supply keeps up'],['Outlook','pessimistic','optimistic']]}, lines:[
      {w:'k',t:'[[Malthus]] worried about running out; [[Boserup]] believed “necessity is the mother of invention”.'}]},
    {k:'c', q:'Which statement matches Boserup’s view?', o:[
      ['People will invent new ways to grow more food',1,'Correct.'],
      ['Population will outgrow food, causing famine',0,'That’s Malthus.'],
      ['Population will stay the same',0,'Neither theory says that.']]},
    {k:'r', points:['Goods: food, timber, medicine; services: climate, water, soil','Demand grows with population and wealth','Malthus: pessimistic; Boserup: optimistic'],
      tip:'Use examples like the Green Revolution to support Boserup.'}
  ],
  design:{obj:'Describe how the biosphere provides resources and compare Malthus and Boserup.', mis:['The biosphere only provides goods','Malthus and Boserup agreed'], dec:['Goods and services in one table']}
});

/* ===================== TOPIC 8 ===================== */

addLesson({
  id:'geo-rainforest', subject:'geography', topic:8, title:'Tropical rainforests', emoji:'🦜', mins:9,
  spec:'Topic 8: Forests under threat',
  terms:{'canopy':'The dense upper layer of the rainforest, where most life is found.','emergent':'The tallest trees, which stick out above the canopy.','nutrient cycle':'The movement of nutrients between soil, plants (biomass) and leaf litter.','biodiversity':'The variety of life in an area.'},
  steps:[
    {k:'p', cap:'Home to around half of all land species', vis:{t:'cards',items:[['🌡️','Climate','about 27 °C all year'],['🌧️','Rainfall','over 2000 mm a year'],['🦋','[[Biodiversity]]','the highest of any land biome']]}, lines:[
      {w:'k',t:'Warmth and rain all year let plants grow non-stop.'}]},
    {k:'p', cap:'Layers', vis:{t:'table',head:['Layer','Features'],rows:[['[[Emergent]]','tallest trees, up to about 50 m'],['[[Canopy]]','dense roof of leaves; most animals'],['Understorey','darker; young trees'],['Shrub layer and forest floor','very little light; decomposing leaves']]}, lines:[
      {w:'z',t:'So it gets darker the lower you go.'}]},
    {k:'p', cap:'Plant and animal adaptations', vis:{t:'cards',items:[['🌳','Buttress roots','support tall trees in shallow soil'],['💧','Drip tips','let heavy rain run off leaves'],['🌿','Lianas','climb to reach the light'],['🐒','Animals','camouflage, climbing, flight']]}, lines:[
      {w:'k',t:'Every adaptation helps survive the competition for light or the heavy rain.'}]},
    {k:'c', q:'Why do many rainforest leaves have drip tips?', o:[
      ['To let heavy rain run off quickly',1,'Correct.'],
      ['To store water',0,'They shed water rather than store it.'],
      ['To catch insects',0,'That isn’t their purpose.']]},
    {k:'p', cap:'The nutrient cycle', vis:{t:'cards',items:[['🌳','Biomass','stores most nutrients'],['🍂','Leaf litter','decomposes very quickly in the heat'],['🟫','Soil','thin and infertile: nutrients are taken up fast']]}, lines:[
      {w:'k',t:'In the [[nutrient cycle]], nutrients move quickly back into plants. Cut the trees down, and the nutrients are lost.'}]},
    {k:'c', q:'Why is rainforest soil infertile?', o:[
      ['Nutrients are quickly taken up by plants and washed away by rain',1,'Correct.'],
      ['There are no dead leaves',0,'Leaves fall constantly, but decompose fast.'],
      ['It is too cold',0,'The rainforest is hot.']]},
    {k:'r', points:['Hot (~27 °C), wet (2000 mm+), very high biodiversity','Layers: emergent, canopy, understorey, shrub, floor','Adaptations: buttress roots, drip tips, lianas','Most nutrients in biomass; soil is thin and infertile'],
      tip:'Link each adaptation to a specific feature of the climate.'}
  ],
  design:{obj:'Describe the climate, structure, adaptations and nutrient cycle of tropical rainforests.', mis:['Rainforest soil is very fertile','All layers get plenty of light'], dec:['Nutrient cycle placed last to set up the threats lesson']}
});

addLesson({
  id:'geo-taiga', subject:'geography', topic:8, title:'The taiga', emoji:'🌲', mins:7,
  spec:'Topic 8: Forests under threat',
  terms:{'taiga':'A biome of coniferous forest across northern Canada, Scandinavia and Russia, also called boreal forest.','coniferous':'Trees with needles and cones, usually evergreen.','permafrost':'Ground that stays frozen all year.'},
  steps:[
    {k:'p', cap:'The largest land biome', vis:{t:'cards',items:[['🌍','Where','northern Canada, Scandinavia, Russia'],['❄️','Winters','long and very cold'],['☀️','Summers','short and mild'],['🌧️','Precipitation','low, often as snow']]}, lines:[
      {w:'k',t:'The [[taiga]] is a band of [[coniferous]] forest around the far north.'}]},
    {k:'p', cap:'Adaptations', vis:{t:'cards',items:[['🔺','Cone shape','snow slides off'],['🌲','Needles','small, waxy: less water loss'],['🟢','Evergreen','photosynthesise as soon as it’s warm enough'],['🐻','Animals','hibernation, thick fur, migration']]}, lines:[
      {w:'z',t:'Everything is designed for the cold.'}]},
    {k:'c', q:'Why are taiga trees cone-shaped?', o:[
      ['So heavy snow slides off without breaking branches',1,'Correct.'],
      ['To catch more rain',0,'Rainfall is low.'],
      ['To reach above the canopy',0,'That describes rainforest emergents.']]},
    {k:'p', cap:'Rainforest vs taiga', vis:{t:'table',head:['','Rainforest','Taiga'],rows:[['Biodiversity','very high','low'],['Nutrient cycle','fast','slow: cold slows decomposition'],['Soil','thin, infertile','acidic, infertile (podzol); some [[permafrost]]']]}, lines:[
      {w:'k',t:'Both forests have poor soils, but for different reasons.'}]},
    {k:'c', q:'Why is the nutrient cycle slow in the taiga?', o:[
      ['Cold temperatures slow decomposition',1,'Correct.'],
      ['There are too many animals',0,'Animals aren’t the reason.'],
      ['It rains too much',0,'Precipitation is low.']]},
    {k:'r', points:['Taiga: coniferous forest in high northern latitudes','Long cold winters, short summers, low precipitation','Adaptations: cone shape, needles, evergreen','Low biodiversity; slow nutrient cycle; poor soils'],
      tip:'Compare the two forest biomes feature by feature.'}
  ],
  design:{obj:'Describe the taiga and compare it with tropical rainforests.', mis:['Taiga has high biodiversity','Taiga soils are rich'], dec:['A comparison table links back to the rainforest lesson']}
});

addLesson({
  id:'geo-forest-threats', subject:'geography', topic:8, title:'Threats and protection', emoji:'🪓', mins:8,
  spec:'Topic 8: Forests under threat',
  terms:{'deforestation':'Cutting down forests and not replacing them.','sustainable forestry':'Managing forests so they can meet today’s needs without harming future generations.','cites':'An international agreement controlling trade in endangered species and products.','redd+':'A UN scheme that pays countries to reduce deforestation and keep forests standing.'},
  steps:[
    {k:'p', cap:'Why are rainforests cut down?', vis:{t:'cards',items:[['🐄','Cattle ranching','the biggest cause in the Amazon'],['🌴','Palm oil and soya','large plantations'],['🪵','Logging','valuable hardwoods'],['⛏️','Mining and roads','open up the forest to more clearing']]}, lines:[
      {w:'k',t:'[[Deforestation]] is driven mostly by demand for land and products.'}]},
    {k:'p', cap:'Threats to the taiga', vis:{t:'cards',items:[['🪵','Logging','for timber and paper'],['🛢️','Oil and gas','e.g. tar sands in Canada'],['🔥','Climate change','more fires and pests']]}, lines:[
      {w:'z',t:'Different forest, same problem: people want its resources.'}]},
    {k:'p', cap:'Impacts', vis:{t:'table',head:['Local','Global'],rows:[['soil erosion and flooding','more CO₂ → climate change'],['loss of biodiversity','loss of potential medicines'],['indigenous people lose their land','reduced rainfall elsewhere']]}, lines:[
      {w:'k',t:'Forests store huge amounts of carbon, so clearing them speeds up climate change.'}]},
    {k:'c', q:'What is the biggest cause of deforestation in the Amazon?', o:[
      ['Cattle ranching',1,'Correct.'],
      ['Tourism',0,'Tourism is a small factor.'],
      ['Fishing',0,'Fishing doesn’t cause deforestation.']]},
    {k:'p', cap:'Protecting forests', vis:{t:'table',head:['Method','How'],rows:[['[[CITES]]','controls trade in endangered species'],['[[REDD+]]','pays countries to keep forests standing'],['National parks','protect areas by law'],['[[Sustainable forestry]]','selective logging and replanting (e.g. FSC-certified wood)'],['Ecotourism','earns money from forests left standing']]}, lines:[
      {w:'k',t:'Protection works best when local people benefit too.'}]},
    {k:'c', q:'How does REDD+ try to protect forests?', o:[
      ['It pays countries to reduce deforestation',1,'Correct.'],
      ['It bans all tourism',0,'That isn’t how it works.'],
      ['It plants palm oil',0,'Palm oil plantations often cause deforestation.']]},
    {k:'r', points:['Rainforest threats: cattle, palm oil, soya, logging, mining','Taiga threats: logging, oil and gas, climate change','Impacts: biodiversity loss, erosion, climate change, indigenous people','Protection: CITES, REDD+, national parks, sustainable forestry, ecotourism'],
      tip:'Evaluate protection: does it help local people as well as the forest?'}
  ],
  design:{obj:'Explain threats to forests and evaluate ways of protecting them.', mis:['Logging is the only cause of deforestation','Protection always succeeds'], dec:['Threats to both biomes, then shared protection methods']}
});

/* ===================== TOPIC 9 ===================== */

addLesson({
  id:'geo-energy', subject:'geography', topic:9, title:'Energy resources and their impacts', emoji:'⚡', mins:8,
  spec:'Topic 9: Consuming energy resources',
  terms:{'energy security':'Having reliable access to enough affordable energy.','energy mix':'The combination of energy sources a country uses.','non-renewable':'An energy source that will run out, e.g. fossil fuels.','fracking':'Extracting shale gas by pumping water and chemicals into rock at high pressure.'},
  steps:[
    {k:'p', cap:'Where our energy comes from', vis:{t:'table',head:['Non-renewable','Renewable'],rows:[['oil, coal, natural gas','solar, wind'],['nuclear (uranium)','hydroelectric, tidal, geothermal'],['','biofuels, wood']]}, lines:[
      {w:'k',t:'Each country has its own [[energy mix]].'}]},
    {k:'p', cap:'Unequal use', vis:{t:'cards',items:[['🏭','Richer countries','use far more energy per person'],['🔦','Hundreds of millions','still lack electricity'],['📈','Growing demand','especially in emerging countries']]}, lines:[
      {w:'k',t:'[[Energy security]] means having reliable, affordable energy.'}]},
    {k:'c', q:'Which energy source is non-renewable?', o:[
      ['Natural gas',1,'Correct.'],
      ['Wind',0,'Wind is renewable.'],
      ['Geothermal',0,'Geothermal is renewable.']]},
    {k:'p', cap:'Impacts of extraction', vis:{t:'table',head:['Example','Impacts'],rows:[['Oil in fragile places (e.g. the Arctic)','spills damage ecosystems'],['Tar sands (Canada)','taiga cleared; lots of water and energy used'],['[[Fracking]]','possible water pollution and small earthquakes'],['Coal mining','landscape damage, air pollution']]}, lines:[
      {w:'z',t:'Getting energy out of the ground has costs before we even burn it.'}]},
    {k:'c', q:'What is energy security?', o:[
      ['Having reliable access to enough affordable energy',1,'Correct.'],
      ['Guarding power stations',0,'It means reliable supply, not physical guards.'],
      ['Using only renewable energy',0,'A country can be secure with a mix of sources.']]},
    {k:'r', points:['Non-renewable: fossil fuels, nuclear; renewable: solar, wind, hydro, tidal, geothermal, biofuels','Energy use is unequal; demand is growing','Energy security: reliable, affordable access','Extraction impacts: spills, deforestation, pollution, fracking concerns'],
      tip:'Use a specific example of energy extraction and its impacts.'}
  ],
  design:{obj:'Describe energy resources, global patterns of use and the impacts of extraction.', mis:['Everyone has access to electricity','Renewables have no impacts at all'], dec:['Links to the taiga lesson through tar sands']}
});

addLesson({
  id:'geo-energy-future', subject:'geography', topic:9, title:'Securing future energy', emoji:'🔋', mins:7,
  spec:'Topic 9: Consuming energy resources',
  terms:{'energy efficiency':'Using less energy to do the same job.','alternative energy':'Energy sources other than fossil fuels, e.g. renewables and nuclear.','carbon footprint':'The amount of greenhouse gases released by an activity, person or country.'},
  steps:[
    {k:'p', cap:'Two big challenges', vis:{t:'cards',items:[['📈','Demand is rising','more people, more wealth'],['🌡️','Climate change','we must cut carbon emissions']]}, lines:[
      {w:'k',t:'Future energy must be secure AND low-carbon.'}]},
    {k:'p', cap:'Using less', vis:{t:'cards',items:[['💡','[[Energy efficiency]]','LED bulbs, insulation, efficient cars'],['🚲','Changing behaviour','public transport, cycling, turning things off'],['🏠','Better buildings','insulation, smart meters']]}, lines:[
      {w:'z',t:'The cleanest energy is the energy we don’t use.'}]},
    {k:'p', cap:'Switching sources', vis:{t:'table',head:['Option','For','Against'],rows:[['Wind and solar','low carbon, cheap to run','weather-dependent; need storage'],['Nuclear','low carbon, reliable','waste, high cost, safety concerns'],['Hydroelectric','reliable, low carbon','floods valleys; displaces people']]}, lines:[
      {w:'k',t:'[[Alternative energy|Alternative energy]] sources each have trade-offs.'}]},
    {k:'c', q:'What is a disadvantage of wind and solar power?', o:[
      ['They depend on the weather',1,'Correct.'],
      ['They produce lots of CO₂ when running',0,'They produce almost no CO₂ while running.'],
      ['They will run out',0,'They are renewable.']]},
    {k:'p', cap:'Different views', vis:{t:'cards',items:[['🏭','Businesses','want cheap, reliable energy'],['🌿','Environmental groups','want rapid cuts in emissions'],['🏛️','Governments','balance cost, security and climate targets'],['🏘️','Local people','may oppose wind farms or fracking nearby']]}, lines:[
      {w:'k',t:'Energy decisions involve many stakeholders with different priorities.'}]},
    {k:'c', q:'Which is an example of improving energy efficiency?', o:[
      ['Insulating homes',1,'Correct.'],
      ['Opening a new coal mine',0,'That increases supply, not efficiency.'],
      ['Leaving lights on',0,'That wastes energy.']]},
    {k:'r', points:['Future energy must be secure and low-carbon','Reduce demand: efficiency and behaviour change','Alternatives: renewables, nuclear; each has trade-offs','Stakeholders have different views'],
      tip:'Reach a judgement: which approach is best for a named place, and why?'}
  ],
  design:{obj:'Evaluate strategies for securing future energy, including reducing demand and alternatives.', mis:['One energy source can solve everything','Reducing demand doesn’t matter'], dec:['Stakeholder views prepare students for 8-mark evaluations']}
});
