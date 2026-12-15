/* Geography B 1GB0: Topic 1 (Hazardous Earth), Topic 2 (Development dynamics), Topic 3 (Challenges of an urbanising world)
   Case studies are common examples; schools may teach different ones. */

/* ===================== TOPIC 1 ===================== */

addLesson({
  id:'geo-circulation', subject:'geography', topic:1, title:'Global atmospheric circulation', emoji:'🌬️', mins:8,
  spec:'Topic 1: Hazardous Earth (global circulation)',
  terms:{'atmospheric circulation':'The large-scale movement of air around the Earth, which moves heat from the equator towards the poles.','hadley cell':'The circulation cell between the equator and about 30° north and south.','low pressure':'Where air rises; it brings clouds and rain.','high pressure':'Where air sinks; it brings dry, clear weather.'},
  steps:[
    {k:'p', cap:'Why are rainforests at the equator and deserts at 30°?', vis:{t:'emoji',v:'🌴🌧️ · 🏜️☀️'}, lines:[
      {w:'k',t:'Because of [[atmospheric circulation]]: giant loops of air that move heat around the planet.'}]},
    {k:'p', cap:'Rising and sinking air', vis:{t:'table',head:['Air','Pressure','Weather'],rows:[['rises','[[Low pressure]]','clouds and heavy rain'],['sinks','[[High pressure]]','dry and clear']]}, lines:[
      {w:'k',t:'Rising air cools, and its water vapour condenses into clouds. Sinking air warms, so clouds can’t form.'}]},
    {k:'p', cap:'Three cells in each hemisphere', vis:{t:'table',head:['Cell','Latitudes','What happens'],rows:[['[[Hadley cell|Hadley]]','0°–30°','air rises at the equator (rain) and sinks at 30° (deserts)'],['Ferrel','30°–60°','air rises at 60°, bringing rain to places like the UK'],['Polar','60°–90°','cold air sinks at the poles']]}, lines:[
      {w:'z',t:'So the Sahara is at about 30° because the air there is sinking!'}]},
    {k:'c', q:'Why are many deserts found around 30° north and south?', o:[
      ['Air sinks there, creating high pressure and dry conditions',1,'Correct.'],
      ['Air rises there, causing heavy rain',0,'Rising air causes rain; that’s at the equator.'],
      ['They are closest to the Sun',0,'Distance from the Sun isn’t the reason.']]},
    {k:'p', cap:'Moving heat around', vis:{t:'cards',items:[['🌬️','Winds','blow from high to low pressure'],['🌊','Ocean currents','carry warm water towards the poles, e.g. the Gulf Stream warms the UK']]}, lines:[
      {w:'k',t:'Without circulation, the tropics would get hotter and the poles colder.'}]},
    {k:'c', q:'What kind of weather does low pressure bring?', o:[
      ['Clouds and rain',1,'Correct: rising air cools and condenses.'],
      ['Clear skies',0,'Clear skies come with high pressure.'],
      ['No wind at all',0,'Low pressure areas are often windy.']]},
    {k:'r', points:['Rising air → low pressure → rain; sinking air → high pressure → dry','Hadley (0–30°), Ferrel (30–60°), Polar (60–90°) cells','Rain at the equator and 60°; deserts at 30°','Winds and ocean currents redistribute heat'],
      tip:'Explain climate zones by linking them to rising or sinking air.'}
  ],
  design:{obj:'Explain global atmospheric circulation and how it creates climate zones.', mis:['Deserts are hot because they are nearest the Sun','High pressure brings rain'], dec:['A puzzling pattern (rainforest vs desert) opens the lesson']}
});

addLesson({
  id:'geo-climate-change', subject:'geography', topic:1, title:'Climate change: causes and evidence', emoji:'🌡️', mins:9,
  spec:'Topic 1: Hazardous Earth (climate change)',
  terms:{'natural climate change':'Changes in climate caused by natural factors, such as orbital changes, volcanic eruptions and solar output.','enhanced greenhouse effect':'The extra warming caused by humans adding greenhouse gases to the atmosphere.','ice core':'A long cylinder of ice drilled from a glacier; trapped air bubbles show past climates.'},
  steps:[
    {k:'p', cap:'The climate has always changed', vis:{t:'cards',items:[['🧊','Ice ages','glacial periods'],['🌤️','Interglacials','warmer periods, like now']]}, lines:[
      {w:'k',t:'Over the last 2.6 million years, Earth has swung between cold glacials and warmer interglacials.'}]},
    {k:'p', cap:'Natural causes', vis:{t:'table',head:['Cause','Effect'],rows:[['Orbital changes','Earth’s orbit and tilt change slowly, altering sunlight received'],['Volcanic eruptions','ash and gases block sunlight: short-term cooling'],['Solar output','the Sun’s energy output varies slightly (e.g. sunspots)']]}, lines:[
      {w:'k',t:'These cause [[natural climate change]] over different timescales.'}]},
    {k:'p', cap:'How do we know?', vis:{t:'cards',items:[['🧊','[[Ice core|Ice cores]]','air bubbles show past CO₂ and temperatures'],['🌳','Tree rings','wider rings in warmer, wetter years'],['📜','Historical records','diaries, paintings, harvest dates']]}, lines:[
      {w:'z',t:'Ice cores go back hundreds of thousands of years!'}]},
    {k:'c', q:'What can ice cores tell scientists?', o:[
      ['Past temperatures and CO₂ levels',1,'Correct.'],
      ['Future rainfall',0,'They record the past.'],
      ['The age of trees',0,'Tree rings do that.']]},
    {k:'p', cap:'Human causes', vis:{t:'cards',items:[['🏭','Burning fossil fuels','releases CO₂'],['🌳','Deforestation','fewer trees to absorb CO₂'],['🐄','Farming','cattle and rice paddies release methane']]}, lines:[
      {w:'k',t:'This strengthens the greenhouse effect: the [[enhanced greenhouse effect]].'}]},
    {k:'p', cap:'Consequences', vis:{t:'cards',items:[['🌊','Rising sea levels','melting ice and expanding warm water'],['🌪️','Extreme weather','stronger storms, droughts, heatwaves'],['🐻‍❄️','Ecosystems','species lose habitats'],['🌾','Farming','some crops fail; growing seasons change']]}, lines:[
      {w:'z',t:'And poorer countries often suffer most, even though they produced less CO₂.'}]},
    {k:'c', q:'Which is a natural cause of climate change?', o:[
      ['Changes in Earth’s orbit',1,'Correct.'],
      ['Burning coal',0,'That is a human cause.'],
      ['Deforestation',0,'That is a human cause.']]},
    {k:'r', points:['Natural causes: orbital changes, volcanoes, solar output','Evidence: ice cores, tree rings, historical records','Human causes: fossil fuels, deforestation, farming','Consequences: sea-level rise, extreme weather, ecosystems, farming'],
      tip:'Separate natural and human causes clearly in long answers.'}
  ],
  design:{obj:'Describe natural and human causes of climate change, the evidence, and its consequences.', mis:['The climate never changed before humans','Volcanoes always cause warming'], dec:['Evidence comes before human causes, so students see how we know']}
});

addLesson({
  id:'geo-cyclones', subject:'geography', topic:1, title:'Tropical cyclones', emoji:'🌀', mins:9,
  spec:'Topic 1: Hazardous Earth (tropical cyclones)',
  terms:{'tropical cyclone':'A huge, rotating storm with very low pressure and strong winds, forming over warm tropical oceans.','storm surge':'A rise in sea level caused by low pressure and strong winds pushing water onto the coast.','eye':'The calm, clear centre of a tropical cyclone.'},
  steps:[
    {k:'p', cap:'Hurricanes, typhoons and cyclones are all the same thing.', vis:{t:'cards',items:[['🌎','Hurricane','Atlantic'],['🌏','Typhoon','West Pacific'],['🌍','Cyclone','Indian Ocean']]}, lines:[
      {w:'k',t:'A [[tropical cyclone]] is a giant rotating storm that forms over warm oceans.'}]},
    {k:'p', cap:'Conditions to form', vis:{t:'cards',items:[['🌡️','Warm sea','above about 26.5 °C'],['📍','Latitude','between about 5° and 30°'],['🌀','Spin','from the Coriolis effect (not on the equator)'],['🌬️','Low wind shear','winds similar at all heights']]}, lines:[
      {w:'k',t:'Warm water evaporates, rises and condenses, releasing heat that powers the storm.'}]},
    {k:'p', cap:'Structure', vis:{t:'cards',items:[['👁️','Eye','calm, clear, sinking air'],['🌪️','Eye wall','strongest winds and heaviest rain'],['☁️','Rain bands','spiral outwards']]}, lines:[
      {w:'z',t:'So it goes quiet in the [[eye]]… then the storm hits again from the other side.'}]},
    {k:'c', q:'Why don’t tropical cyclones form right on the equator?', o:[
      ['There is no Coriolis effect to make them spin',1,'Correct.'],
      ['The sea is too cold',0,'The sea is warm at the equator.'],
      ['There is no wind',0,'The key missing factor is spin.']]},
    {k:'p', cap:'Hazards', vis:{t:'cards',items:[['💨','Strong winds','destroy buildings and trees'],['🌊','[[Storm surge]]','sea water floods the coast'],['🌧️','Heavy rain','river flooding and landslides']]}, lines:[
      {w:'k',t:'Storm surges are often the deadliest hazard.'}]},
    {k:'p', cap:'Two contrasting examples', vis:{t:'table',head:['','Typhoon Haiyan (2013)','Hurricane Katrina (2005)'],rows:[['Country','Philippines (developing)','USA (developed)'],['Deaths','over 6000','about 1800'],['Main impact','storm surge flattened Tacloban','levees failed; much of New Orleans flooded'],['Response','heavily dependent on international aid','federal response criticised as slow']]}, lines:[
      {w:'k',t:'A country’s wealth affects how well it can prepare, warn and respond.'}],
      tip:'Your school may teach different case studies. Learn specific facts for the two you study.'},
    {k:'c', q:'What is a storm surge?', o:[
      ['A rise in sea level pushed onto the coast by the storm',1,'Correct.'],
      ['A sudden burst of rain',0,'That’s heavy rainfall.'],
      ['The calm centre of the storm',0,'That’s the eye.']]},
    {k:'r', points:['Form over seas above ~26.5 °C, between 5° and 30°, with Coriolis spin','Structure: eye, eye wall, rain bands','Hazards: winds, storm surge, heavy rain, landslides','Impacts and responses depend on development'],
      tip:'Compare case studies using the same headings: causes, impacts, responses.'}
  ],
  design:{obj:'Explain how tropical cyclones form, their hazards, and contrasting impacts in different countries.', mis:['Cyclones form on the equator','The eye is the most dangerous part'], dec:['Two case studies in one comparison table']}
});

addLesson({
  id:'geo-tectonic-hazards', subject:'geography', topic:1, title:'Earthquakes and volcanoes: impacts and responses', emoji:'🏚️', mins:9,
  spec:'Topic 1: Hazardous Earth (tectonic hazards)',
  terms:{'primary impact':'An effect caused directly by the hazard, e.g. buildings collapsing.','secondary impact':'An effect that happens later as a result, e.g. disease or fires.','magnitude':'The size of an earthquake, measured on the moment magnitude scale.','aseismic design':'Buildings designed to withstand earthquakes.'},
  steps:[
    {k:'p', cap:'Same hazard, different outcomes', vis:{t:'emoji',v:'🏚️ vs 🏢'}, lines:[
      {w:'k',t:'Two earthquakes of similar size can have very different death tolls. Why?'}]},
    {k:'p', cap:'Primary and secondary impacts', vis:{t:'table',head:['Primary','Secondary'],rows:[['buildings collapse','fires from broken gas pipes'],['people injured or killed','disease from dirty water'],['roads and bridges destroyed','landslides, tsunamis'],['','homelessness, job losses']]}, lines:[
      {w:'k',t:'[[Primary impact|Primary impacts]] happen straight away; [[secondary impact|secondary impacts]] come later.'}]},
    {k:'c', q:'Which is a secondary impact of an earthquake?', o:[
      ['Disease spreading from contaminated water',1,'Correct.'],
      ['Buildings collapsing',0,'That’s a primary impact.'],
      ['Ground shaking',0,'That’s the hazard itself.']]},
    {k:'p', cap:'Two contrasting earthquakes', vis:{t:'table',head:['','Chile (2010)','Nepal (2015)'],rows:[['Development','richer','poorer'],['Magnitude','8.8','7.8'],['Deaths','about 500','about 9000'],['Why','strict building codes; good emergency services','poorly built homes; remote mountain villages hard to reach']]}, lines:[
      {w:'z',t:'Chile’s quake was bigger, but far fewer people died!'}],
      tip:'Your school may teach different case studies. Learn specific facts for the two you study.'},
    {k:'p', cap:'Reducing the risk', vis:{t:'cards',items:[['📡','Monitoring','seismometers; volcano gas and ground swelling'],['🏗️','[[Aseismic design]]','cross-bracing, deep foundations, shock absorbers'],['📢','Preparation','drills, emergency kits, evacuation plans'],['🗺️','Planning','avoid building in the highest-risk areas']]}, lines:[
      {w:'k',t:'Earthquakes can’t be predicted precisely, but the damage can be reduced.'}]},
    {k:'c', q:'Why did Chile have fewer deaths than Nepal, despite a bigger earthquake?', o:[
      ['Better building codes and emergency services',1,'Correct.'],
      ['Chile’s earthquake was smaller',0,'Chile’s was actually larger (8.8 vs 7.8).'],
      ['Nobody lives in Chile',0,'Chile has millions of people.']]},
    {k:'r', points:['Primary impacts: immediate; secondary: later','Development affects impacts and responses','Reduce risk: monitoring, aseismic buildings, preparation, planning','Learn two contrasting case studies with facts'],
      tip:'Use real numbers from your case studies to support every comparison.'}
  ],
  design:{obj:'Compare the impacts of and responses to tectonic hazards in places at different levels of development.', mis:['Bigger earthquakes always kill more people','Earthquakes can be predicted exactly'], dec:['A surprising comparison (bigger quake, fewer deaths) drives the lesson']}
});

/* ===================== TOPIC 2 ===================== */

addLesson({
  id:'geo-development', subject:'geography', topic:2, title:'Measuring development', emoji:'📊', mins:8,
  spec:'Topic 2: Development dynamics',
  terms:{'development':'Improving people’s quality of life, including wealth, health and education.','gni per capita':'Gross national income divided by population: average income per person.','hdi':'Human Development Index: combines life expectancy, education and income into one score from 0 to 1.','development gap':'The difference in quality of life between the richest and poorest countries.'},
  steps:[
    {k:'p', cap:'What does “developed” mean?', vis:{t:'cards',items:[['💰','Economic','wealth, jobs, income'],['🏥','Social','health, education, housing'],['🗳️','Political','rights, freedom, stable government']]}, lines:[
      {w:'k',t:'[[Development]] is about improving quality of life, not just money.'}]},
    {k:'p', cap:'Measures of development', vis:{t:'table',head:['Measure','What it shows'],rows:[['[[GNI per capita]]','average income per person'],['Life expectancy','average age people live to'],['Literacy rate','% of adults who can read and write'],['Infant mortality','deaths of babies under 1, per 1000 births'],['[[HDI]]','life expectancy + education + income in one score']]}, lines:[
      {w:'z',t:'HDI is better than one number because it combines several.'}]},
    {k:'c', q:'Why is HDI often better than GNI per capita alone?', o:[
      ['It combines health, education and income',1,'Correct.'],
      ['It only measures wealth',0,'That describes GNI per capita.'],
      ['It is easier to calculate',0,'It’s more complex, but gives a fuller picture.']]},
    {k:'p', cap:'Problems with averages', vis:{t:'cards',items:[['📉','Hides inequality','a country can be rich on average but have many poor people'],['📋','Data quality','some countries have poor records'],['🛒','Informal work','unrecorded jobs aren’t counted']]}, lines:[
      {w:'k',t:'Using several measures together gives a fairer picture.'}]},
    {k:'p', cap:'Why are some countries less developed?', vis:{t:'cards',items:[['🏰','Colonialism','resources taken; borders imposed'],['💸','Debt and trade','unfair trade; loans to repay'],['🌋','Physical factors','hazards, disease, landlocked'],['⚔️','Conflict','war damages the economy']]}, lines:[
      {w:'k',t:'These help explain the [[development gap]].'}]},
    {k:'c', q:'Which measure counts babies who die before their first birthday?', o:[
      ['Infant mortality',1,'Correct.'],
      ['Life expectancy',0,'That’s how long people live on average.'],
      ['Literacy rate',0,'That’s about reading and writing.']]},
    {k:'r', points:['Development: economic, social, political','Measures: GNI per capita, life expectancy, literacy, infant mortality, HDI','Single averages can hide inequality','Causes of the development gap: colonialism, trade, debt, physical factors, conflict'],
      tip:'Use more than one measure when describing a country’s development.'}
  ],
  design:{obj:'Describe ways of measuring development and explain the development gap.', mis:['Development only means money','A high GNI means everyone is rich'], dec:['Measures table, then limitations, then causes']}
});

addLesson({
  id:'geo-dev-theories', subject:'geography', topic:2, title:'Theories of development', emoji:'💡', mins:7,
  spec:'Topic 2: Development dynamics',
  terms:{'rostow’s model':'A theory (1960) that countries develop through five stages of economic growth.','dependency theory':'Frank’s theory that rich “core” countries keep poorer “periphery” countries poor.','top-down development':'Large projects planned by governments or big organisations, e.g. dams.','bottom-up development':'Small projects run with local communities, often by NGOs.'},
  steps:[
    {k:'p', cap:'Rostow’s five stages', vis:{t:'tl',items:[['1','Traditional society: farming'],['2','Preconditions for take-off: investment, trade'],['3','Take-off: industry grows quickly'],['4','Drive to maturity: wider industry, rising incomes'],['5','High mass consumption: wealthy, services']]}, lines:[
      {w:'k',t:'[[Rostow’s model]] says every country can climb the same ladder.'},
      {w:'z',t:'But not every country starts from the same place.'}]},
    {k:'p', cap:'Frank’s dependency theory', vis:{t:'cards',items:[['🏙️','Core','rich countries'],['🌾','Periphery','poorer countries supply cheap raw materials'],['🔗','Result','the periphery stays dependent and poor']]}, lines:[
      {w:'k',t:'[[Dependency theory]] argues trade benefits the core at the periphery’s expense.'}]},
    {k:'c', q:'According to Frank, why do periphery countries stay poor?', o:[
      ['Rich core countries benefit from their cheap raw materials',1,'Correct.'],
      ['They haven’t reached stage 3 yet',0,'That idea comes from Rostow.'],
      ['They have too many factories',0,'Frank argued they were kept as raw material suppliers.']]},
    {k:'p', cap:'Two approaches to development', vis:{t:'table',head:['','Top-down','Bottom-up'],rows:[['Example','a huge dam','a village water pump'],['Run by','governments, big organisations','local people, NGOs'],['Pros','large-scale benefits, e.g. electricity','meets local needs; cheap; locals maintain it'],['Cons','expensive; may displace people','benefits only a small area']]}, lines:[
      {w:'k',t:'[[Top-down development|Top-down]] and [[bottom-up development|bottom-up]] projects each have strengths.'}]},
    {k:'c', q:'Which is a bottom-up project?', o:[
      ['A charity helping a village build a well',1,'Correct.'],
      ['A government building a national motorway',0,'That’s top-down.'],
      ['A huge hydroelectric dam',0,'That’s top-down.']]},
    {k:'r', points:['Rostow: five stages of growth','Frank: core keeps periphery dependent','Top-down: large, expensive, wide benefits; may displace people','Bottom-up: small, local, sustainable; limited reach'],
      tip:'Evaluate theories: say what each explains well and what it misses.'}
  ],
  design:{obj:'Compare Rostow and Frank’s theories and evaluate top-down and bottom-up approaches.', mis:['All countries follow the same path','Top-down is always better'], dec:['The two theories are set against each other']}
});

addLesson({
  id:'geo-emerging', subject:'geography', topic:2, title:'Development in an emerging country', emoji:'🏙️', mins:8,
  spec:'Topic 2: Development dynamics (case study, e.g. India)',
  terms:{'emerging country':'A country whose economy is growing rapidly, moving from low to higher income, e.g. India.','globalisation':'The growing links between countries through trade, travel, communication and culture.','tnc':'Transnational corporation: a company operating in more than one country.'},
  steps:[
    {k:'p', cap:'Example: India', vis:{t:'cards',items:[['📈','Fast growth','one of the world’s fastest-growing major economies'],['👥','Huge population','over 1.4 billion people'],['🏙️','Cities','Mumbai, Bengaluru, Delhi growing rapidly']]}, lines:[
      {w:'k',t:'India is an [[emerging country]]. Your school may study a different one.'}]},
    {k:'p', cap:'Globalisation and TNCs', vis:{t:'cards',items:[['💻','IT and call centres','e.g. in Bengaluru'],['🏭','Manufacturing','cars, medicines, clothing'],['🌍','Why TNCs come','large English-speaking workforce, lower wages, big market']]}, lines:[
      {w:'k',t:'[[Globalisation]] has brought investment and jobs from [[TNC|TNCs]].'}]},
    {k:'p', cap:'Winners and losers', vis:{t:'table',head:['Benefits','Problems'],rows:[['new jobs and higher incomes','inequality: many rural people still poor'],['a growing middle class','pollution and traffic in cities'],['better infrastructure','some workers paid low wages, long hours']]}, lines:[
      {w:'z',t:'So growth helps some people much more than others.'}]},
    {k:'c', q:'Why might a TNC open an office in India?', o:[
      ['Large English-speaking workforce and lower costs',1,'Correct.'],
      ['Because India has a very small population',0,'India has a huge population.'],
      ['Because there is no internet',0,'IT services rely on good internet.']]},
    {k:'p', cap:'Development is uneven', vis:{t:'cards',items:[['🏙️','Urban','faster growth, more services'],['🌾','Rural','slower; many depend on farming']]}, lines:[
      {w:'k',t:'Regional and rural–urban differences are a big part of the story.'}]},
    {k:'c', q:'Which is a negative impact of rapid economic growth?', o:[
      ['Increasing air pollution in cities',1,'Correct.'],
      ['More jobs',0,'That’s a benefit.'],
      ['Better roads',0,'That’s a benefit.']]},
    {k:'r', points:['Emerging countries grow quickly (e.g. India)','Globalisation and TNCs bring jobs and investment','Benefits vs problems: inequality, pollution, working conditions','Development is uneven between regions and between urban and rural areas'],
      tip:'Use specific facts and places from your own case study.'}
  ],
  design:{obj:'Describe how an emerging country is developing and evaluate the impacts of globalisation.', mis:['Growth benefits everyone equally','TNCs only bring benefits'], dec:['India used as a widely taught example, with a note that schools may differ']}
});

/* ===================== TOPIC 3 ===================== */

addLesson({
  id:'geo-urban-trends', subject:'geography', topic:3, title:'Urbanisation trends', emoji:'🏢', mins:7,
  spec:'Topic 3: Challenges of an urbanising world',
  terms:{'urbanisation':'An increase in the proportion of people living in towns and cities.','megacity':'A city with more than 10 million people.','rural–urban migration':'People moving from the countryside to cities.','natural increase':'When the birth rate is higher than the death rate.'},
  steps:[
    {k:'p', cap:'Since about 2007, most people live in cities.', vis:{t:'emoji',v:'🌾➡️🏙️'}, lines:[
      {w:'k',t:'[[Urbanisation]] is happening fastest in developing and emerging countries.'}]},
    {k:'p', cap:'Why cities grow', vis:{t:'cards',items:[['🚶','[[Rural–urban migration]]','push: few jobs, drought; pull: jobs, schools, hospitals'],['👶','[[Natural increase]]','young migrants have children in the city']]}, lines:[
      {w:'z',t:'So cities grow from both new arrivals and new babies.'}]},
    {k:'p', cap:'Megacities', vis:{t:'cards',items:[['🏙️','Megacity','over 10 million people'],['🌏','Most are in','Asia, Africa and Latin America'],['📈','Examples','Tokyo, Delhi, Mumbai, Lagos, São Paulo']]}, lines:[
      {w:'k',t:'The number of [[megacity|megacities]] keeps rising.'}]},
    {k:'c', q:'Which is a “pull” factor for migrating to a city?', o:[
      ['Better job opportunities',1,'Correct.'],
      ['Drought in the countryside',0,'That’s a push factor.'],
      ['Lack of schools in villages',0,'That’s a push factor.']]},
    {k:'p', cap:'Different stages', vis:{t:'table',head:['Country type','Urbanisation'],rows:[['Developed (e.g. UK)','already high; some people move out to suburbs and villages'],['Emerging and developing','rapid; many new arrivals live in informal settlements']]}, lines:[
      {w:'k',t:'Cities in different countries face different challenges.'}]},
    {k:'c', q:'What is a megacity?', o:[
      ['A city with over 10 million people',1,'Correct.'],
      ['Any capital city',0,'Many capitals are smaller than 10 million.'],
      ['A city with lots of skyscrapers',0,'It’s defined by population.']]},
    {k:'r', points:['Urbanisation: growing proportion in cities','Causes: rural–urban migration (push and pull) and natural increase','Megacities: 10 million+, mostly in Asia, Africa, Latin America','Developed countries urbanised earlier'],
      tip:'Give push AND pull factors for migration questions.'}
  ],
  design:{obj:'Describe and explain global urbanisation trends and the growth of megacities.', mis:['Urbanisation means cities getting physically bigger only','Migration is the only cause of city growth'], dec:['Push and pull grouped on one card']}
});

addLesson({
  id:'geo-megacity', subject:'geography', topic:3, title:'Life in a megacity', emoji:'🚇', mins:8,
  spec:'Topic 3: Challenges of an urbanising world (case study, e.g. Mumbai)',
  terms:{'informal settlement':'An area of housing built without permission, often lacking services (a slum or squatter settlement).','informal economy':'Work that isn’t officially registered or taxed, e.g. street selling.','site and service scheme':'Giving people land with basic services so they can build their own homes.'},
  steps:[
    {k:'p', cap:'Example: Mumbai, India', vis:{t:'cards',items:[['🏙️','Population','about 20 million in the wider urban area'],['💼','Opportunities','finance, film (Bollywood), port'],['🏚️','Dharavi','one of Asia’s largest informal settlements']]}, lines:[
      {w:'k',t:'Mumbai is a megacity of contrasts. Your school may study a different city.'}]},
    {k:'p', cap:'Challenges', vis:{t:'cards',items:[['🏚️','Housing','many live in [[informal settlement|informal settlements]]'],['🚰','Services','limited clean water and sanitation'],['🚗','Transport','congestion and air pollution'],['💼','Jobs','many work in the [[informal economy]]']]}, lines:[
      {w:'z',t:'But Dharavi also has thousands of small businesses, like recycling and pottery.'}]},
    {k:'c', q:'What is the informal economy?', o:[
      ['Work that isn’t officially registered or taxed',1,'Correct.'],
      ['Jobs in big offices',0,'Those are formal jobs.'],
      ['Government jobs',0,'Those are formal jobs.']]},
    {k:'p', cap:'Improving quality of life', vis:{t:'table',head:['Approach','Example'],rows:[['Top-down','new metro lines and flyovers; redevelopment plans'],['Bottom-up','community toilet blocks; local savings groups'],['[[Site and service scheme|Site and service]]','land with water and electricity for self-built homes']]}, lines:[
      {w:'k',t:'Top-down schemes can be huge but may displace residents. Bottom-up schemes involve communities directly.'}]},
    {k:'c', q:'Which is a bottom-up way to improve an informal settlement?', o:[
      ['Residents building community toilets with an NGO',1,'Correct.'],
      ['A government building a new metro line',0,'That’s top-down.'],
      ['Demolishing the settlement',0,'That isn’t bottom-up, and displaces people.']]},
    {k:'r', points:['Megacities offer opportunities but face challenges','Challenges: housing, services, transport, pollution, informal jobs','Strategies: top-down, bottom-up, site and service','Learn facts from your own case study city'],
      tip:'Evaluate strategies: who benefits, who loses, and is it sustainable?'}
  ],
  design:{obj:'Describe the opportunities and challenges of a megacity and evaluate strategies to improve it.', mis:['Informal settlements have no economy','Top-down schemes always help residents'], dec:['Balances challenges with the opportunities that draw migrants']}
});
