/* Computer Science 1CP2: Topic 3 (Computers), Topic 4 (Networks), Topic 5 (Issues and impact) */

SVG.bus = '<svg viewBox="0 0 320 150" role="img" aria-label="Bus topology: computers connected to one shared backbone cable with terminators at each end">'+
  '<line x1="25" y1="85" x2="295" y2="85" stroke="#1d1b2f" stroke-width="5"/><rect x="14" y="75" width="12" height="20" fill="#ff5d8f" stroke="#1d1b2f" stroke-width="2"/><rect x="294" y="75" width="12" height="20" fill="#ff5d8f" stroke="#1d1b2f" stroke-width="2"/>'+
  '<g stroke="#1d1b2f" stroke-width="2.5"><line x1="70" y1="85" x2="70" y2="45"/><line x1="160" y1="85" x2="160" y2="45"/><line x1="250" y1="85" x2="250" y2="45"/><line x1="115" y1="85" x2="115" y2="120"/><line x1="205" y1="85" x2="205" y2="120"/></g>'+
  '<g fill="#eaf2ff" stroke="#1d1b2f" stroke-width="2.5"><rect x="52" y="20" width="36" height="26" rx="4"/><rect x="142" y="20" width="36" height="26" rx="4"/><rect x="232" y="20" width="36" height="26" rx="4"/><rect x="97" y="118" width="36" height="26" rx="4"/><rect x="187" y="118" width="36" height="26" rx="4"/></g>'+
  '<text x="160" y="104" font-size="12" text-anchor="middle">backbone cable</text><text x="20" y="112" font-size="11">terminator</text></svg>';
SVG.star = '<svg viewBox="0 0 320 170" role="img" aria-label="Star topology: every computer connects by its own cable to a central switch">'+
  '<g stroke="#1d1b2f" stroke-width="2.5"><line x1="160" y1="85" x2="60" y2="30"/><line x1="160" y1="85" x2="260" y2="30"/><line x1="160" y1="85" x2="60" y2="140"/><line x1="160" y1="85" x2="260" y2="140"/><line x1="160" y1="85" x2="160" y2="20"/></g>'+
  '<rect x="128" y="70" width="64" height="30" rx="6" fill="#ffd23f" stroke="#1d1b2f" stroke-width="2.5"/><text x="160" y="90" font-size="13" text-anchor="middle">switch</text>'+
  '<g fill="#eaf2ff" stroke="#1d1b2f" stroke-width="2.5"><rect x="40" y="16" width="40" height="28" rx="4"/><rect x="240" y="16" width="40" height="28" rx="4"/><rect x="40" y="126" width="40" height="28" rx="4"/><rect x="240" y="126" width="40" height="28" rx="4"/><rect x="140" y="6" width="40" height="26" rx="4"/></g></svg>';
SVG.mesh = '<svg viewBox="0 0 320 170" role="img" aria-label="Mesh topology: devices connected to many other devices, giving several possible routes">'+
  '<g stroke="#1d1b2f" stroke-width="2.5"><line x1="70" y1="40" x2="250" y2="40"/><line x1="70" y1="40" x2="70" y2="130"/><line x1="70" y1="40" x2="250" y2="130"/><line x1="250" y1="40" x2="250" y2="130"/><line x1="250" y1="40" x2="70" y2="130"/><line x1="70" y1="130" x2="250" y2="130"/><line x1="160" y1="85" x2="70" y2="40"/><line x1="160" y1="85" x2="250" y2="40"/><line x1="160" y1="85" x2="70" y2="130"/><line x1="160" y1="85" x2="250" y2="130"/></g>'+
  '<g fill="#eaf2ff" stroke="#1d1b2f" stroke-width="2.5"><rect x="50" y="26" width="40" height="28" rx="4"/><rect x="230" y="26" width="40" height="28" rx="4"/><rect x="50" y="116" width="40" height="28" rx="4"/><rect x="230" y="116" width="40" height="28" rx="4"/><rect x="140" y="71" width="40" height="28" rx="4"/></g></svg>';

/* ===================== TOPIC 3 ===================== */

addLesson({
  id:'cs-cpu', subject:'cs', topic:3, title:'Inside the CPU: fetch–decode–execute', emoji:'🧠', mins:9,
  spec:'Topic 3: Computers (hardware)',
  terms:{
    'cpu':'Central processing unit: the hardware that fetches, decodes and executes program instructions.',
    'von neumann architecture':'A computer design where program instructions and data are stored together in the same main memory.',
    'alu':'Arithmetic logic unit: the part of the CPU that does calculations and logical comparisons.',
    'control unit':'The part of the CPU that decodes instructions and sends signals to control the other components.',
    'registers':'Very small, very fast storage locations inside the CPU.',
    'clock':'Sends regular electrical pulses that keep the CPU’s operations in step. Speed is measured in hertz (e.g. GHz).',
    'fetch–decode–execute cycle':'The repeated process the CPU uses to run instructions: fetch from memory, decode, then carry out.',
    'embedded system':'A computer system built into a larger device to perform one dedicated task.'
  },
  steps:[
    {k:'p', cap:'Zara wonders what the “brain” of her laptop actually does.', vis:{t:'emoji',v:'🧠⚡'}, lines:[
      {w:'k',t:'The [[CPU]] processes instructions and data. It runs the [[fetch–decode–execute cycle]] billions of times every second.', s:'The CPU follows program instructions, one after another, really fast.'}]},
    {k:'p', cap:'The stored program idea', vis:{t:'cards',items:[['💾','Main memory (RAM)','holds program instructions AND data'],['🧠','CPU','fetches them, one instruction at a time']]}, lines:[
      {w:'k',t:'In the [[von Neumann architecture]], program instructions and data are stored together in the same main memory.'},
      {w:'z',t:'So to run a different program, you just load different instructions into memory.'}]},
    {k:'p', cap:'Parts of the CPU', vis:{t:'cards',items:[['➗','ALU','does calculations and comparisons'],['🎛️','Control unit','decodes instructions and controls the other parts'],['🗄️','Registers','tiny, super-fast storage inside the CPU'],['⏱️','Clock','pulses that keep everything in step']]}, lines:[
      {w:'k',t:'The [[ALU]] does the maths, the [[control unit]] is in charge, [[registers]] hold values being worked on, and the [[clock]] sets the pace.'}]},
    {k:'p', cap:'The buses: roads between the CPU and memory', vis:{t:'table',head:['Bus','Carries','Direction'],rows:[['Address bus','memory addresses','CPU → memory'],['Data bus','data and instructions','both ways'],['Control bus','control signals, e.g. read or write','both ways']]}, lines:[
      {w:'z',t:'So the CPU sends an address one way and gets data back the other way.'},
      {w:'k',t:'Exactly. Three sets of wires, three jobs.'}]},
    {k:'c', q:'Which part of the CPU carries out calculations and comparisons?', o:[
      ['The control unit',0,'The control unit decodes instructions and directs the other parts.'],
      ['The ALU',1,'Correct. ALU stands for arithmetic logic unit.'],
      ['The clock',0,'The clock keeps operations in step; it doesn’t calculate.']]},
    {k:'p', cap:'Fetch → decode → execute', vis:{t:'tl',items:[['Fetch','The address of the next instruction is sent along the address bus. The instruction comes back along the data bus into the CPU.'],['Decode','The control unit works out what the instruction means.'],['Execute','The instruction is carried out, e.g. the ALU adds two numbers.'],['Repeat','The cycle starts again with the next instruction.']]}, lines:[
      {w:'k',t:'Every program you run is just this cycle, repeated over and over.'}]},
    {k:'p', cap:'Clock speed', vis:{t:'cards',items:[['⏱️','3 GHz','3 billion clock pulses per second'],['🚀','Faster clock','more instructions per second']]}, lines:[
      {w:'z',t:'So a higher clock speed makes the computer faster?'},
      {w:'k',t:'Generally, yes: more cycles per second means more instructions can be processed.'}]},
    {k:'p', cap:'Computers you don’t notice', vis:{t:'cards',items:[['🧺','Washing machine','controls water, heat and spin'],['🚗','Car','engine management, airbags'],['⌚','Fitness tracker','counts steps, reads heart rate']]}, lines:[
      {w:'k',t:'An [[embedded system]] is a computer built into a bigger device to do one dedicated job.', s:'A small computer inside a machine, doing one job.'},
      {w:'z',t:'There are probably more of these in my house than laptops!'}]},
    {k:'c', q:'In which stage does the control unit work out what an instruction means?', o:[
      ['Fetch',0,'Fetch brings the instruction from memory into the CPU.'],
      ['Decode',1,'Correct. Decoding works out what the instruction is asking for.'],
      ['Execute',0,'Execute carries the instruction out, after it has been decoded.']]},
    {k:'r', points:['Von Neumann: instructions and data stored together in main memory','CPU parts: ALU, control unit, registers, clock','Buses: address (one way), data and control (both ways)','Fetch → decode → execute, repeated','Embedded systems are computers inside other devices with one job'],
      tip:'Describe the fetch stage in detail: address on the address bus, instruction back on the data bus.'}
  ],
  design:{obj:'Describe the components of the CPU and how they work together in the fetch–decode–execute cycle.', mis:['The CPU stores files','All buses carry data both ways'], dec:['Parts are introduced before the cycle so the cycle can refer to them']}
});

addLesson({
  id:'cs-memory', subject:'cs', topic:3, title:'Memory and storage', emoji:'💾', mins:8,
  spec:'Topic 3: Computers (memory and secondary storage)',
  terms:{
    'ram':'Random access memory: main memory that holds programs and data currently in use. It is volatile.',
    'rom':'Read-only memory: non-volatile memory that stores the start-up instructions.',
    'volatile':'Loses its contents when the power is turned off.',
    'non-volatile':'Keeps its contents when the power is turned off.',
    'secondary storage':'Non-volatile storage that keeps programs and files long-term, e.g. hard disk or SSD.'
  },
  steps:[
    {k:'p', cap:'Zara’s laptop: 16 GiB RAM and a 512 GiB SSD.', vis:{t:'emoji',v:'💻🤔'}, lines:[
      {w:'z',t:'Aren’t those both just “memory”?'},
      {w:'k',t:'No! [[RAM]] holds what’s in use right now. [[Secondary storage]] keeps your files when the power is off.'}]},
    {k:'p', cap:'RAM vs ROM', vis:{t:'table',head:['','RAM','ROM'],rows:[['Can it be changed?','Read and write','Read only'],['Power off?','[[Volatile]]: contents lost','[[Non-volatile]]: contents kept'],['Holds','programs and data in use now','start-up (boot) instructions']]}, lines:[
      {w:'k',t:'When you switch on, the CPU runs start-up instructions from [[ROM]], which then load the operating system into RAM.'}]},
    {k:'c', q:'Why does a computer need ROM?', o:[
      ['To hold the programs you are using right now',0,'That is RAM’s job.'],
      ['To store the start-up instructions, which must not be lost when the power is off',1,'Correct. ROM is non-volatile.'],
      ['To store your photos and documents',0,'That is secondary storage.']]},
    {k:'p', cap:'Three types of secondary storage', vis:{t:'table',head:['Type','How it works','Examples'],rows:[['Magnetic','a read/write head magnetises spinning platters','hard disk drive (HDD)'],['Optical','a laser reads pits and lands on a disc','CD, DVD, Blu-ray'],['Solid state','flash memory, no moving parts','SSD, USB stick, SD card']]}, lines:[
      {w:'k',t:'All three are non-volatile, but they store data in very different ways.'}]},
    {k:'p', cap:'Choosing storage', vis:{t:'table',head:['','Magnetic','Optical','Solid state'],rows:[['Cost per GiB','low','low','higher'],['Speed','medium','slow','fast'],['Durability','moving parts can break','scratches','robust, no moving parts'],['Portability','bulky','discs are light','small and light']]}, lines:[
      {w:'z',t:'So for a laptop that I carry everywhere, solid state makes most sense.'},
      {w:'k',t:'Yes, and for storing huge amounts of data cheaply, magnetic still wins.'}]},
    {k:'c', q:'Why is an SSD a good choice for a laptop?', o:[
      ['It is the cheapest per GiB',0,'Magnetic hard disks are usually cheaper per GiB.'],
      ['It has no moving parts, so it is fast and robust',1,'Correct. That matters for a device that gets moved and knocked.'],
      ['It reads data with a laser',0,'Lasers are used in optical storage.']]},
    {k:'r', points:['RAM: read/write, volatile, holds programs and data in use','ROM: read-only, non-volatile, holds start-up instructions','Secondary storage is non-volatile: magnetic, optical, solid state','Choose storage by capacity, speed, cost, durability and portability'],
      tip:'In “choose a storage device” questions, link each reason to the scenario, e.g. “no moving parts, so it won’t break if the laptop is dropped”.'}
  ],
  design:{obj:'Compare RAM, ROM and the three types of secondary storage.', mis:['RAM is where files are saved','ROM can be written to by the user'], dec:['Starts from the specs on a real laptop, which students often misread']}
});

addLesson({
  id:'cs-os', subject:'cs', topic:3, title:'Operating systems and utility software', emoji:'⚙️', mins:8,
  spec:'Topic 3: Computers (software)',
  terms:{
    'operating system':'Software that manages the computer’s hardware and resources and provides a platform for running programs.',
    'utility software':'Programs that help maintain, optimise and protect a computer.',
    'defragmentation':'Rearranging the pieces of files on a magnetic disk so each file is stored together, making it faster to read.',
    'robust':'Software that keeps working correctly even with unexpected input and that resists attack.'
  },
  steps:[
    {k:'p', cap:'Zara switches on her laptop.', vis:{t:'emoji',v:'💻⚙️'}, lines:[
      {w:'k',t:'The [[operating system]], such as Windows, macOS or Android, manages the hardware and runs your programs.', s:'The operating system is the boss software. It runs everything else.'}]},
    {k:'p', cap:'What the operating system does', vis:{t:'cards',items:[['📁','File management','organises files and folders; controls who can open them'],['🔄','Process management','shares processor time between running programs'],['🖨️','Peripheral management','uses drivers to talk to printers, keyboards and screens'],['👤','User management','user accounts, passwords and access rights']]}, lines:[
      {w:'z',t:'So when I have music and a game open, the OS decides who gets the CPU?'},
      {w:'k',t:'Exactly. It switches between them so fast it feels like they run at the same time.'}]},
    {k:'c', q:'Which operating system function shares processor time between programs?', o:[
      ['File management',0,'File management organises files and folders.'],
      ['Process management',1,'Correct.'],
      ['User management',0,'User management handles accounts and access rights.']]},
    {k:'p', cap:'Utility software', vis:{t:'cards',items:[['🩹','File repair','fixes damaged files'],['💾','Backup','copies data so it can be restored'],['🗜️','Data compression','makes files smaller'],['🧩','Disk defragmentation','puts file pieces back together'],['🦠','Anti-malware','finds and removes malicious software']]}, lines:[
      {w:'k',t:'[[Utility software]] helps maintain and protect the computer.'}]},
    {k:'p', cap:'Defragmentation', vis:{t:'arr',rows:[{c:['A','B','A','C','B','A'],n:'Before: file A is in 3 pieces'},{c:['A','A','A','B','B','C'],o:[0,1,2],n:'After: each file is in one place'}]}, lines:[
      {w:'k',t:'On a magnetic hard disk, files get split into pieces over time. [[Defragmentation]] moves the pieces together, so the read head moves less and files load faster.'},
      {w:'z',t:'Does my SSD need it?'},
      {w:'k',t:'No. An SSD has no moving read head, so it doesn’t help, and the extra writing wears it out.'}]},
    {k:'p', cap:'Making software robust', vis:{t:'cards',items:[['👀','Code reviews','other programmers check the code for errors and weaknesses'],['🧾','Audit trails','records of who did what, and when']]}, lines:[
      {w:'k',t:'[[Robust]] software keeps working with unexpected input and resists attack. Reviews and audit trails help find problems.'}]},
    {k:'c', q:'Which utility would make a fragmented hard disk drive faster?', o:[
      ['Backup',0,'Backup copies data for safety; it doesn’t change how files are arranged.'],
      ['Disk defragmentation',1,'Correct. It puts the pieces of each file back together.'],
      ['Data compression',0,'Compression makes files smaller, but doesn’t fix fragmentation.']]},
    {k:'r', points:['The OS manages files, processes, peripherals and users','Utilities: file repair, backup, compression, defragmentation, anti-malware','Defragmentation helps magnetic disks, not SSDs','Code reviews and audit trails help make software robust'],
      tip:'Name the OS function AND describe what it does in the scenario given.'}
  ],
  design:{obj:'Describe the functions of an operating system and the purpose of utility software.', mis:['Defragmenting an SSD makes it faster','The OS and applications are the same thing'], dec:['The defragmentation diagram uses the same box layout as sorting, which students already know']}
});

addLesson({
  id:'cs-languages', subject:'cs', topic:3, title:'Programming languages and translators', emoji:'🗣️', mins:8,
  spec:'Topic 3: Computers (programming languages)',
  terms:{
    'high-level language':'A programming language that is close to English and easy for humans to read, e.g. Python.',
    'low-level language':'A language close to the hardware: machine code or assembly language.',
    'machine code':'Binary instructions that the CPU can execute directly.',
    'assembly language':'A low-level language that uses short mnemonics (like ADD) that match machine code instructions.',
    'assembler':'Translates assembly language into machine code.',
    'compiler':'Translates a whole high-level program into machine code before it runs, creating an executable file.',
    'interpreter':'Translates and runs a high-level program one line at a time.'
  },
  steps:[
    {k:'p', cap:'Zara writes print("Hi"). But the CPU only understands binary…', vis:{t:'emoji',v:'🐍➡️0️⃣1️⃣'}, lines:[
      {w:'k',t:'Python is a [[high-level language]]: easy for humans to read. The CPU can only run [[machine code]]: binary instructions.', s:'People write Python. Computers only understand binary. Something has to translate.'}]},
    {k:'p', cap:'Low-level languages', vis:{t:'cards',items:[['0️⃣1️⃣','Machine code','binary; runs directly on the CPU'],['🔤','Assembly language','short mnemonics, e.g. LDA, ADD, STA']]}, lines:[
      {w:'k',t:'[[Assembly language]] is a [[low-level language]]: each instruction matches one machine code instruction.'},
      {w:'z',t:'Way harder to read than Python!'}]},
    {k:'p', cap:'High vs low level', vis:{t:'table',head:['','High-level','Low-level'],rows:[['Easy to read and write?','Yes','No'],['Works on different CPUs?','Yes (portable)','No: written for one CPU type'],['Control of hardware','Little','Direct and precise'],['Typical use','most apps and games','device drivers, embedded systems']]}, lines:[
      {w:'k',t:'Low-level code can be very fast and efficient, but it takes much longer to write.'}]},
    {k:'c', q:'Which is an advantage of a high-level language?', o:[
      ['Direct control of the hardware',0,'That is an advantage of low-level languages.'],
      ['Easier for programmers to read, write and debug',1,'Correct.'],
      ['It runs without being translated',0,'High-level code must always be translated into machine code.']]},
    {k:'p', cap:'Translators', vis:{t:'cards',items:[['🔧','Assembler','assembly → machine code'],['📦','Compiler','translates the whole program in one go'],['🗣️','Interpreter','translates and runs one line at a time']]}, lines:[
      {w:'k',t:'An [[assembler]] translates assembly language. A [[compiler]] and an [[interpreter]] translate high-level languages.'}]},
    {k:'p', cap:'Compiler vs interpreter', vis:{t:'table',head:['','Compiler','Interpreter'],rows:[['Translates','whole program before running','one line at a time, as it runs'],['Output','an executable file','no executable file'],['Errors','reported after translating','stops at the first error'],['Running speed','fast (already translated)','slower (translates every time)']]}, lines:[
      {w:'z',t:'So an interpreter is handy while I’m writing and testing code…'},
      {w:'k',t:'…and a compiler is good for giving people a finished program that runs fast and hides the source code.'}]},
    {k:'c', q:'Which translator stops at the first error, which helps when debugging?', o:[
      ['Interpreter',1,'Correct. You see exactly which line caused the problem.'],
      ['Compiler',0,'A compiler translates the whole program and then reports errors.'],
      ['Assembler',0,'An assembler is for assembly language, not high-level code.']]},
    {k:'r', points:['High-level: readable, portable; must be translated','Low-level: machine code and assembly; direct hardware control','Assembler: assembly → machine code','Compiler: whole program → executable; fast to run','Interpreter: line by line; stops at first error; good for debugging'],
      tip:'For compiler vs interpreter questions, give a matched pair: say what each one does for the same point.'}
  ],
  design:{obj:'Compare high- and low-level languages and the three types of translator.', mis:['Python runs directly on the CPU','An interpreter creates an executable file'], dec:['Comparison tables keep the same rows for both columns so differences line up']}
});

/* ===================== TOPIC 4 ===================== */

addLesson({
  id:'cs-networks', subject:'cs', topic:4, title:'Networks, the internet and IP addresses', emoji:'🌐', mins:8,
  spec:'Topic 4: Networks',
  terms:{
    'network':'Two or more computers connected so they can share resources and communicate.',
    'lan':'Local area network: covers a small area, such as a home, school or office.',
    'wan':'Wide area network: covers a large geographical area and connects LANs together.',
    'internet':'A worldwide network of networks.',
    'router':'A device that forwards data packets between networks towards their destination.',
    'ip address':'A unique address given to each device on a network so data can be sent to it.',
    'packet':'A small piece of data sent across a network, with addressing information attached.'
  },
  steps:[
    {k:'p', cap:'Zara’s school has 300 computers and only 10 printers.', vis:{t:'emoji',v:'🏫🖥️🖨️'}, lines:[
      {w:'k',t:'Computers are connected in a [[network]] to share files, printers and internet access, and so people can communicate.'},
      {w:'z',t:'And my work is saved centrally, so I can log in from any room.'}]},
    {k:'p', cap:'LAN and WAN', vis:{t:'table',head:['','LAN','WAN'],rows:[['Area','small: one site','large: cities, countries'],['Example','school network','the internet'],['Hardware owned by','usually the organisation','often other companies, e.g. telecoms firms']]}, lines:[
      {w:'k',t:'A [[LAN]] covers one site. A [[WAN]] connects networks over a large area. The internet is the biggest WAN of all.'}]},
    {k:'c', q:'A network that covers one school building is a…', o:[
      ['LAN',1,'Correct. A local area network covers a small area.'],
      ['WAN',0,'A WAN covers a large geographical area.'],
      ['Router',0,'A router is a device, not a type of network.']]},
    {k:'p', cap:'How the internet is structured', vis:{t:'tl',items:[['1','Your data is split into [[packet|packets]].'],['2','Each packet carries the destination IP address.'],['3','[[Router|Routers]] pass packets from network to network, choosing a route.'],['4','Packets may take different routes, then are put back in order at the end.']]}, lines:[
      {w:'k',t:'The [[internet]] is a network of networks, joined by routers.'},
      {w:'z',t:'Like posting a book one page at a time, each page in its own envelope.'}]},
    {k:'p', cap:'IP addresses', vis:{t:'cards',items:[['🏠','Like a postal address','tells routers where to deliver data'],['🔢','IPv4 example','192.168.0.12: four numbers from 0 to 255']]}, lines:[
      {w:'k',t:'Every device on the internet needs an [[IP address]] so packets can reach it.'},
      {w:'z',t:'Each number goes up to 255… so each one is a byte!'}]},
    {k:'c', q:'What does a router do?', o:[
      ['Stores web pages',0,'Web pages are stored on servers.'],
      ['Forwards packets between networks towards their destination',1,'Correct.'],
      ['Gives each computer a keyboard',0,'Routers move data between networks.']]},
    {k:'r', points:['Networks let devices share resources and communicate','LAN: small area; WAN: large area; internet: network of networks','Data travels in packets, each with the destination IP address','Routers forward packets between networks'],
      tip:'Give real reasons for networking in the context of the question: sharing printers, central storage, communication.'}
  ],
  design:{obj:'Describe types of network and how the internet is structured using IP addresses and routers.', mis:['The internet and the World Wide Web are the same thing','All packets follow the same route'], dec:['The posted-book analogy makes packet switching concrete']}
});

addLesson({
  id:'cs-wired', subject:'cs', topic:4, title:'Wired, wireless and network speed', emoji:'📶', mins:7,
  spec:'Topic 4: Networks (connectivity and speed)',
  terms:{
    'bandwidth':'The maximum amount of data that can be transferred in a given time.',
    'latency':'The delay between data being sent and it arriving.',
    'bits per second':'The unit for network speed (bps), e.g. megabits per second (Mbps).'
  },
  steps:[
    {k:'p', cap:'Zara’s online game lags upstairs, but not next to the router.', vis:{t:'emoji',v:'🎮📶😤'}, lines:[
      {w:'z',t:'Why does my connection get worse the further away I go?'},
      {w:'k',t:'Wi-Fi uses radio waves, which get weaker over distance and through walls.'}]},
    {k:'p', cap:'Wired vs wireless', vis:{t:'table',head:['','Wired (cables)','Wireless (Wi-Fi)'],rows:[['Speed','usually faster','usually slower'],['Reliability','little interference','walls, distance and other devices interfere'],['Security','need physical access to a cable','signals can be intercepted, so encryption is needed'],['Mobility','fixed in place','move around freely']]}, lines:[
      {w:'k',t:'Neither is always better. It depends on what the network is for.'}]},
    {k:'p', cap:'What affects performance?', vis:{t:'cards',items:[['🛣️','Bandwidth','maximum data per second'],['⏳','Latency','delay before data arrives'],['📡','Range','how far the signal reaches'],['👥','Number of users','sharing the same connection']]}, lines:[
      {w:'k',t:'[[Bandwidth]] is like the number of lanes on a road; [[latency]] is how long the journey takes.'}]},
    {k:'c', q:'Which is a disadvantage of a wireless network?', o:[
      ['Devices can be moved around easily',0,'That’s an advantage of wireless.'],
      ['Signals weaken through walls and over distance',1,'Correct.'],
      ['Cables have to be installed',0,'That’s a disadvantage of wired networks.']]},
    {k:'p', cap:'Network speed and time', vis:{t:'code',v:'time (s) = file size (bits) ÷ speed (bits per second)\n\nExample: 8 000 000 bits at 2 000 000 bps\n= 8 000 000 ÷ 2 000 000\n= 4 seconds'}, lines:[
      {w:'k',t:'Network speed is measured in [[bits per second]].'},
      {w:'z',t:'File sizes are often in bytes, so I must multiply by 8 first.'}],
      tip:'Check the units on both values before dividing: bytes or bits?'},
    {k:'c', q:'A 1 000-byte file is sent at 800 bits per second. How long does it take?', o:[
      ['1.25 seconds',0,'Convert bytes to bits first: 1 000 × 8 = 8 000 bits.'],
      ['10 seconds',1,'Correct: 8 000 bits ÷ 800 bps = 10 seconds.'],
      ['800 seconds',0,'Divide the size in bits by the speed.']]},
    {k:'r', points:['Wired: faster, more reliable, more secure; fixed','Wireless: mobile and easy to set up; interference and security risks','Performance depends on bandwidth, latency, range and number of users','time = size in bits ÷ bits per second'],
      tip:'Construct the expression clearly, e.g. (1 000 × 8) ÷ 800.'}
  ],
  design:{obj:'Compare wired and wireless connections and calculate transmission time.', mis:['Bandwidth and latency are the same','Forgetting to convert bytes to bits'], dec:['Starts with a lag problem every gamer recognises']}
});

addLesson({
  id:'cs-protocols', subject:'cs', topic:4, title:'Protocols and the TCP/IP model', emoji:'📮', mins:9,
  spec:'Topic 4: Networks (protocols and layers)',
  terms:{
    'protocol':'A set of rules that govern how data is transmitted and received.',
    'tcp/ip':'The suite of protocols used on the internet: TCP splits and checks packets; IP addresses and routes them.',
    'http':'HyperText Transfer Protocol: used to request and send web pages.',
    'https':'The secure, encrypted version of HTTP.',
    'imap':'An email protocol that leaves messages on the server, so they stay in sync across devices.',
    'pop3':'An email protocol that downloads messages from the server, usually removing them from it.',
    'smtp':'The protocol used to send email.'
  },
  steps:[
    {k:'p', cap:'Zara’s Android phone messages her friend’s iPhone.', vis:{t:'emoji',v:'📱↔️📱'}, lines:[
      {w:'z',t:'Different companies, different systems. How do they understand each other?'},
      {w:'k',t:'They follow the same [[protocol|protocols]]: agreed rules for how data is sent and received.'}]},
    {k:'p', cap:'Protocols to know', vis:{t:'table',head:['Protocol','Used for'],rows:[['Ethernet','wired network connections'],['Wi-Fi','wireless network connections'],['TCP/IP','splitting data into packets, addressing and routing them'],['HTTP / HTTPS','web pages (HTTPS is encrypted)'],['FTP','transferring files'],['SMTP','sending email'],['POP3','downloading email from the server'],['IMAP','reading email that stays on the server']]}, lines:[
      {w:'k',t:'You’ll see the padlock in your browser when a page uses [[HTTPS]].'}]},
    {k:'c', q:'Which protocol keeps email on the server, so it syncs across all your devices?', o:[
      ['POP3',0,'POP3 usually downloads messages and removes them from the server.'],
      ['IMAP',1,'Correct.'],
      ['SMTP',0,'SMTP is used to send email, not to read it.']]},
    {k:'p', cap:'The 4-layer TCP/IP model', vis:{t:'table',head:['Layer','Job','Protocols'],rows:[['Application','provides network services to apps','HTTP, HTTPS, FTP, SMTP, POP3, IMAP'],['Transport','splits data into numbered packets; checks they all arrive','TCP'],['Internet','adds IP addresses; routes packets between networks','IP'],['Link','sends data across the physical connection','Ethernet, Wi-Fi']]}, lines:[
      {w:'k',t:'When you send data it passes **down** the layers. When it arrives it passes back **up**.', s:'Sending: top layer to bottom. Receiving: bottom layer to top.'}]},
    {k:'p', cap:'Why use layers?', vis:{t:'cards',items:[['🎯','One job each','each layer can focus on its own task'],['🔁','Swap parts','change Wi-Fi for Ethernet without changing the others'],['🤝','Work together','different makers’ products can connect']]}, lines:[
      {w:'z',t:'So my browser doesn’t care whether I’m on Wi-Fi or a cable.'},
      {w:'k',t:'Exactly. That’s the power of layers.'}]},
    {k:'c', q:'Which TCP/IP layer routes packets between networks?', o:[
      ['Transport',0,'Transport splits data into packets and checks they arrive.'],
      ['Internet',1,'Correct. The internet layer adds IP addresses and routes packets.'],
      ['Application',0,'The application layer provides services like web and email.']]},
    {k:'r', points:['A protocol is a set of rules for sending and receiving data','Ethernet, Wi-Fi, TCP/IP, HTTP, HTTPS, FTP, SMTP, POP3, IMAP','TCP/IP layers: application, transport, internet, link','Layers each do one job and can be changed independently'],
      tip:'Learn the layer order from the top: Application, Transport, Internet, Link. Try “All Tigers Invade Lagos”.'}
  ],
  design:{obj:'Explain the purpose of common protocols and the role of each layer of the TCP/IP model.', mis:['POP3 and IMAP do the same thing','TCP and IP are one single protocol with one job'], dec:['All protocols are in one table first, then mapped to layers']}
});

addLesson({
  id:'cs-topologies', subject:'cs', topic:4, title:'Network topologies', emoji:'🕸️', mins:7,
  spec:'Topic 4: Networks (topologies)',
  terms:{
    'topology':'The arrangement of how devices in a network are connected.',
    'bus topology':'All devices are connected to one shared main cable (the backbone).',
    'star topology':'Each device is connected by its own cable to a central switch.',
    'mesh topology':'Devices are connected to many other devices, so data can take several routes.'
  },
  steps:[
    {k:'p', cap:'Zara sketches how the computers in her school are linked.', vis:{t:'emoji',v:'🖥️🕸️🖥️'}, lines:[
      {w:'k',t:'The layout of a network is called its [[topology]]. You need to know three: bus, star and mesh.'}]},
    {k:'p', cap:'Bus', vis:{t:'svg',v:'bus'}, lines:[
      {w:'k',t:'In a [[bus topology]], every device shares one main cable. It’s cheap, and needs little cable.', s:'Everything plugs into one long cable.'},
      {w:'z',t:'But if the main cable breaks, the whole network stops. And with lots of traffic, data collides and slows down.'}]},
    {k:'p', cap:'Star', vis:{t:'svg',v:'star'}, lines:[
      {w:'k',t:'In a [[star topology]], each device has its own cable to a central switch. If one cable fails, only that device is affected.'},
      {w:'z',t:'But if the switch fails, everything stops. And it needs more cable.'}]},
    {k:'c', q:'In a star topology, what happens if the central switch fails?', o:[
      ['Only one computer stops working',0,'That happens when a single device’s cable fails.'],
      ['The whole network stops working',1,'Correct. Every device relies on the switch.'],
      ['Nothing: data finds another route',0,'Star networks have only one route, through the switch.']]},
    {k:'p', cap:'Mesh', vis:{t:'svg',v:'mesh'}, lines:[
      {w:'k',t:'In a [[mesh topology]], devices connect to many others, so data can take another route if a link fails.'},
      {w:'z',t:'Super reliable, but all those connections cost a lot.'}]},
    {k:'c', q:'Which topology is most reliable because data can take many routes?', o:[
      ['Bus',0,'A bus has one shared cable; if it breaks, the network fails.'],
      ['Star',0,'A star depends on the central switch.'],
      ['Mesh',1,'Correct.']]},
    {k:'r', points:['Bus: one shared backbone; cheap; backbone failure stops everything; collisions','Star: central switch; one cable failing affects one device; switch failure stops everything','Mesh: many connections; very reliable; expensive'],
      tip:'For each topology, be ready to give one advantage and one disadvantage linked to the scenario.'}
  ],
  design:{obj:'Describe bus, star and mesh topologies and evaluate them.', mis:['A star network keeps working if the switch fails','Mesh is cheap because cables are short'], dec:['Each topology gets its own diagram in the same style']}
});

addLesson({
  id:'cs-netsec', subject:'cs', topic:4, title:'Network security', emoji:'🛡️', mins:6,
  spec:'Topic 4: Networks (network security)',
  terms:{
    'penetration testing':'Authorised, simulated attacks on a system to find weaknesses before criminals do.',
    'ethical hacking':'Hacking carried out with permission, to find and fix security weaknesses.',
    'access control':'Limiting who can use a system and what they can see or change, e.g. with accounts and permissions.',
    'physical security':'Protecting hardware from physical access, e.g. locks, ID cards and CCTV.',
    'firewall':'Hardware or software that checks data entering and leaving a network and blocks anything that breaks its rules.'
  },
  steps:[
    {k:'p', cap:'Zara’s school wants to keep hackers out of its network.', vis:{t:'emoji',v:'🏫🔐👾'}, lines:[
      {w:'k',t:'Networks hold valuable personal data, so they must be protected from unauthorised access, theft and damage.'}]},
    {k:'p', cap:'Finding the weak spots first', vis:{t:'cards',items:[['🕵️','Penetration testing','experts are paid to attack the system, with permission'],['🎩','Ethical hacking','hacking to improve security, not to cause harm']]}, lines:[
      {w:'k',t:'[[Penetration testing]] and [[ethical hacking]] find vulnerabilities so they can be fixed before criminals find them.'}]},
    {k:'c', q:'A company pays experts to try to break into its own network. This is…', o:[
      ['Penetration testing',1,'Correct. It’s an authorised, simulated attack.'],
      ['A firewall',0,'A firewall filters network traffic; it doesn’t test the system.'],
      ['Physical security',0,'Physical security is about locks and access to hardware.']]},
    {k:'p', cap:'Protecting the network', vis:{t:'cards',items:[['🔑','Access control','accounts, passwords and permissions'],['🚪','Physical security','locks, ID cards, CCTV'],['🧱','Firewall','blocks traffic that breaks the rules']]}, lines:[
      {w:'k',t:'[[Access control]] limits who can do what. [[Physical security]] keeps people away from the hardware. A [[firewall]] checks traffic coming in and going out.'},
      {w:'z',t:'Like a castle: walls, guards and locked doors, all at once.'}]},
    {k:'c', q:'Which method stops a stranger walking in and taking a server?', o:[
      ['Firewall',0,'A firewall filters network traffic, not people.'],
      ['Physical security',1,'Correct: locked rooms, ID badges, CCTV.'],
      ['Access control',0,'Access control is about user accounts and permissions.']]},
    {k:'r', points:['Find vulnerabilities: penetration testing and ethical hacking','Protect: access control, physical security, firewalls','Use several methods together'],
      tip:'Match each protection method to the specific threat in the question.'}
  ],
  design:{obj:'Describe ways of identifying network vulnerabilities and methods of protecting networks.', mis:['Ethical hacking is illegal','A firewall protects against all threats'], dec:['Methods are grouped as “find” and “protect”']}
});

/* ===================== TOPIC 5 ===================== */

addLesson({
  id:'cs-environment', subject:'cs', topic:5, title:'Environmental impact of technology', emoji:'🌱', mins:6,
  spec:'Topic 5: Issues and impact (environmental)',
  terms:{'e-waste':'Discarded electronic devices such as phones, computers and TVs.','data centre':'A building full of servers that store and process data for online services.'},
  steps:[
    {k:'p', cap:'Zara gets a new phone every year. Where do the old ones go?', vis:{t:'emoji',v:'📱🗑️🌍'}, lines:[
      {w:'k',t:'Technology affects the environment at every stage: making it, using it and throwing it away.'}]},
    {k:'p', cap:'Making it', vis:{t:'cards',items:[['⛏️','Mining','rare metals are dug up, damaging land and habitats'],['🏭','Factories','use lots of energy and water'],['🚢','Transport','devices are shipped around the world']]}, lines:[
      {w:'z',t:'So a phone has an environmental cost before I even switch it on.'}]},
    {k:'p', cap:'Using it', vis:{t:'cards',items:[['🔌','Electricity','devices and chargers use energy'],['🏢','Data centres','servers run 24/7 and need cooling']]}, lines:[
      {w:'k',t:'Every stream and cloud upload uses energy in a [[data centre]] somewhere.'}]},
    {k:'p', cap:'Throwing it away', vis:{t:'cards',items:[['☠️','Toxic chemicals','e.g. lead and mercury leak into soil and water'],['🌍','Shipped abroad','often dumped in poorer countries'],['♻️','Better options','repair, reuse, donate, recycle']]}, lines:[
      {w:'k',t:'[[E-waste]] in landfill can leak toxic chemicals, and valuable materials are wasted.'}]},
    {k:'c', q:'Why is e-waste in landfill harmful?', o:[
      ['It takes up space in shops',0,'The problem is what happens to the land and water.'],
      ['Toxic chemicals can leak into soil and water',1,'Correct.'],
      ['It makes devices more expensive',0,'Cost isn’t the environmental problem here.']]},
    {k:'p', cap:'Technology can help too', vis:{t:'cards',items:[['🌡️','Smart meters','help people use less energy'],['🛰️','Monitoring','tracks climate, pollution and wildlife'],['💻','Video calls','reduce travel']]}, lines:[
      {w:'z',t:'So it’s a balance: costs and benefits.'}]},
    {k:'c', q:'Which action most directly reduces the environmental impact of phones?', o:[
      ['Buying a new phone every year',0,'That increases mining, manufacturing and e-waste.'],
      ['Repairing and keeping a phone for longer',1,'Correct. Fewer new devices need to be made.'],
      ['Keeping old phones in a drawer forever',0,'Their materials are never reused or recycled.']]},
    {k:'r', points:['Manufacture: mining, energy, water, transport','Use: electricity, data centres','Disposal: e-waste, toxic chemicals','Reduce impact: repair, reuse, recycle, keep devices longer','Technology can also help the environment'],
      tip:'In “discuss” questions, give both positive and negative impacts, then a conclusion.'}
  ],
  design:{obj:'Discuss the environmental impact of manufacturing, using and disposing of technology.', mis:['Digital things have no environmental cost','Recycling solves every problem'], dec:['Follows a device’s life cycle in order']}
});

addLesson({
  id:'cs-ethics', subject:'cs', topic:5, title:'Personal data, AI and the law', emoji:'⚖️', mins:8,
  spec:'Topic 5: Issues and impact (ethical and legal)',
  terms:{
    'personal data':'Information that relates to an identifiable living person, e.g. name, address, photos, location.',
    'data protection act 2018':'The UK law (with the UK GDPR) that controls how organisations collect, store and use personal data.',
    'algorithmic bias':'When an algorithm or AI produces unfair results for some groups, often because it was trained on biased data.',
    'machine learning':'A type of AI where a computer learns patterns from data instead of following only fixed rules.'
  },
  steps:[
    {k:'p', cap:'Zara’s new free app asks for her contacts, location and photos.', vis:{t:'emoji',v:'📱📍👀'}, lines:[
      {w:'z',t:'Why does a torch app need my contacts?'},
      {w:'k',t:'Good question. That’s all [[personal data]]. Collecting it raises ethical and legal issues.'}]},
    {k:'p', cap:'Ethical questions', vis:{t:'cards',items:[['✍️','Consent','did people really agree?'],['🔒','Privacy','who can see it?'],['💰','Selling data','is it passed to advertisers?'],['🛡️','Security','could it be stolen?']]}, lines:[
      {w:'k',t:'Just because a company can collect data doesn’t mean it should.'}]},
    {k:'p', cap:'What the law says', vis:{t:'cards',items:[['⚖️','Use it fairly','lawfully and openly'],['✂️','Only what’s needed','for a stated purpose'],['🔐','Keep it safe','accurate, secure, not kept too long'],['🙋','Your rights','you can ask to see data held about you']]}, lines:[
      {w:'k',t:'In the UK, the [[Data Protection Act 2018]] and the UK GDPR control how organisations handle personal data.'}]},
    {k:'c', q:'Under UK data protection law, which of these must organisations do?', o:[
      ['Keep personal data for ever, just in case',0,'Data must not be kept longer than needed.'],
      ['Keep personal data secure and only for as long as it is needed',1,'Correct.'],
      ['Share data with anyone who asks',0,'They must protect it, not share it freely.']]},
    {k:'p', cap:'AI and machine learning', vis:{t:'cards',items:[['⚠️','Algorithmic bias','unfair results for some groups'],['🙋','Accountability','who is responsible for a decision?'],['🦺','Safety','can it cause harm?'],['📜','Legal liability','who is to blame in law?']]}, lines:[
      {w:'k',t:'[[Machine learning]] systems learn from data. If the data is biased, the decisions can be too. That’s [[algorithmic bias]].'},
      {w:'z',t:'And if a self-driving car crashes, is it the owner, the maker or the programmer who’s responsible?'},
      {w:'k',t:'That’s exactly the question of accountability and legal liability.'}]},
    {k:'c', q:'An AI trained mostly on data about one group makes unfair decisions about others. This is…', o:[
      ['Algorithmic bias',1,'Correct.'],
      ['Overflow',0,'Overflow is a binary arithmetic error.'],
      ['Encryption',0,'Encryption scrambles data to keep it secure.']]},
    {k:'r', points:['Personal data raises issues of consent, privacy, security and selling data','UK law: Data Protection Act 2018 and UK GDPR','AI issues: algorithmic bias, accountability, safety, legal liability'],
      tip:'For ethics questions, consider different stakeholders: users, companies and society.'}
  ],
  design:{obj:'Discuss ethical and legal issues of personal data and artificial intelligence.', mis:['Free apps cost nothing','AI decisions are always objective'], dec:['Starts from an app permission request students have seen themselves']}
});

addLesson({
  id:'cs-ip', subject:'cs', topic:5, title:'Protecting intellectual property', emoji:'©️', mins:6,
  spec:'Topic 5: Issues and impact (intellectual property)',
  terms:{
    'intellectual property':'Something created using the mind, such as music, code, inventions or brand names.',
    'copyright':'Automatic legal protection for creative works such as code, music, images and writing.',
    'patent':'Legal protection, applied for, that stops others copying an invention.',
    'trademark':'A registered sign, such as a brand name or logo, that identifies a company’s products.',
    'open source':'Software whose source code is available for anyone to view, modify and share, under its licence.',
    'proprietary':'Software whose source code is kept secret; users buy a licence to use it but cannot modify it.'
  },
  steps:[
    {k:'p', cap:'Zara wants to use a famous song and a sports logo in her game.', vis:{t:'emoji',v:'🎵©️🎮'}, lines:[
      {w:'k',t:'Both are [[intellectual property]]: things created with the mind. The law protects them.'}]},
    {k:'p', cap:'Three kinds of protection', vis:{t:'table',head:['Protection','Protects','How you get it'],rows:[['[[Copyright]]','code, music, images, writing','automatic when created'],['[[Patent]]','inventions: how something works','apply and register'],['[[Trademark]]','brand names, logos, slogans','apply and register']]}, lines:[
      {w:'z',t:'So my own code is protected by copyright the moment I write it?'},
      {w:'k',t:'Yes, automatically.'}]},
    {k:'c', q:'Which protects a company’s logo?', o:[
      ['A patent',0,'Patents protect inventions.'],
      ['A trademark',1,'Correct.'],
      ['Nothing: logos can’t be protected',0,'Logos can be registered as trademarks.']]},
    {k:'p', cap:'Software licences', vis:{t:'table',head:['','Open source','Proprietary'],rows:[['Source code','visible; can be changed and shared','hidden; cannot be changed'],['Cost','often free','usually paid'],['Support','community','official support and updates']]}, lines:[
      {w:'k',t:'A licence says what you’re allowed to do with software. [[Open source]] and [[proprietary]] are the two main types.'}]},
    {k:'c', q:'Which is a feature of open-source software?', o:[
      ['Users can view and modify the source code',1,'Correct.'],
      ['It always comes with paid official support',0,'That is typical of proprietary software.'],
      ['The source code is kept secret',0,'That describes proprietary software.']]},
    {k:'r', points:['Intellectual property: creations of the mind, protected by law','Copyright (automatic), patents (inventions), trademarks (brands)','Open source: code visible and modifiable','Proprietary: code hidden; licensed for use'],
      tip:'Say which type of protection applies AND why it fits the item in the question.'}
  ],
  design:{obj:'Describe methods of protecting intellectual property and compare software licences.', mis:['Copyright has to be applied for','Open source means anyone can do anything'], dec:['Uses Zara’s game project again to keep a familiar context']}
});

addLesson({
  id:'cs-cyber', subject:'cs', topic:5, title:'Cybersecurity: threats and protection', emoji:'🦠', mins:9,
  spec:'Topic 5: Issues and impact (cybersecurity)',
  terms:{
    'malware':'Malicious software designed to damage, disrupt or gain unauthorised access to a system.',
    'social engineering':'Tricking people into giving away information or access.',
    'phishing':'Fake messages or websites that try to trick people into revealing information such as passwords.',
    'ransomware':'Malware that encrypts files and demands payment to unlock them.',
    'encryption':'Scrambling data so it can only be read with the correct key.',
    'acceptable use policy':'Rules that users of a system must agree to follow.'
  },
  steps:[
    {k:'p', cap:'An email: “Your account is locked! Click here to fix it.”', vis:{t:'emoji',v:'📧🎣'}, lines:[
      {w:'z',t:'It looks real… but the address is weird.'},
      {w:'k',t:'That’s [[phishing]], a type of [[social engineering]]: tricking people into giving away information or access.'}]},
    {k:'p', cap:'Types of malware', vis:{t:'table',head:['Type','What it does'],rows:[['Virus','attaches to files; spreads when they are run or shared'],['Worm','spreads by itself across networks'],['Trojan','pretends to be useful software'],['[[Ransomware]]','encrypts your files and demands payment'],['Key logger','records key presses to steal passwords']]}, lines:[
      {w:'k',t:'[[Malware]] is any malicious software.'}]},
    {k:'c', q:'Which type of malware spreads across a network without a user running a file?', o:[
      ['Virus',0,'A virus needs an infected file to be run or shared.'],
      ['Worm',1,'Correct. Worms copy themselves across networks.'],
      ['Trojan',0,'A Trojan relies on the user installing it.']]},
    {k:'p', cap:'Tricking people', vis:{t:'cards',items:[['🎣','Phishing','fake emails and websites'],['🎭','Pretexting (blagging)','a made-up story, e.g. pretending to be IT support'],['👀','Shoulder surfing','watching someone type a PIN or password']]}, lines:[
      {w:'k',t:'Hackers often target people, not machines, because people are easier to fool.'}]},
    {k:'p', cap:'Technical weaknesses', vis:{t:'cards',items:[['🩹','Unpatched software','bugs that updates would fix'],['📅','Out-of-date anti-malware','can’t recognise new threats'],['🔓','Weak or default passwords','easy to guess']]}, lines:[
      {w:'z',t:'So ignoring “update now” is actually risky.'}]},
    {k:'p', cap:'Protection', vis:{t:'cards',items:[['🦠','Anti-malware','detects and removes malware'],['🔐','Encryption','stolen data can’t be read without the key'],['📜','Acceptable use policy','rules users agree to follow'],['💾','Backup and recovery','restore data after an attack']]}, lines:[
      {w:'k',t:'[[Encryption]] protects data, and an [[acceptable use policy]] protects against careless users. Backups let you recover if all else fails.'}]},
    {k:'c', q:'A school is hit by ransomware. What lets it get its files back without paying?', o:[
      ['Encryption',0,'Encryption protects data from being read, but the ransomware has already encrypted the files.'],
      ['Recent backups',1,'Correct. The school can restore clean copies of its files.'],
      ['A faster internet connection',0,'Speed doesn’t undo the attack.']]},
    {k:'r', points:['Malware: virus, worm, Trojan, ransomware, key logger','Social engineering: phishing, pretexting, shoulder surfing','Technical weaknesses: unpatched software, old anti-malware, weak passwords','Protection: anti-malware, encryption, acceptable use policy, backups','Unauthorised access is a crime under the Computer Misuse Act 1990'],
      tip:'Explain how each protection method stops the specific threat in the question.'}
  ],
  design:{obj:'Describe cyber threats (malware, social engineering, technical weaknesses) and methods of protection.', mis:['Viruses and worms are the same','Encryption stops ransomware'], dec:['Opens with a realistic phishing message']}
});
