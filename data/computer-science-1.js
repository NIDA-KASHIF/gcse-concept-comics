/* Computer Science 1CP2: Topic 1 (Computational thinking) and Topic 2 (Data) */

SVG.sampling = '<svg viewBox="0 0 320 170" role="img" aria-label="A sound wave with regular sample measurements taken along it">'+
  '<line x1="20" y1="85" x2="305" y2="85" stroke="#1d1b2f" stroke-width="1.5" stroke-dasharray="4 4"/>'+
  '<path d="M20 85 C45 20 70 20 95 85 S145 150 170 85 S220 20 245 85 S295 150 305 110" fill="none" stroke="#3a86ff" stroke-width="4"/>'+
  '<g stroke="#ff5d8f" stroke-width="3"><line x1="40" y1="85" x2="40" y2="46"/><line x1="65" y1="85" x2="65" y2="37"/><line x1="90" y1="85" x2="90" y2="72"/><line x1="115" y1="85" x2="115" y2="124"/><line x1="140" y1="85" x2="140" y2="133"/><line x1="165" y1="85" x2="165" y2="98"/><line x1="190" y1="85" x2="190" y2="46"/><line x1="215" y1="85" x2="215" y2="37"/><line x1="240" y1="85" x2="240" y2="72"/><line x1="265" y1="85" x2="265" y2="124"/><line x1="290" y1="85" x2="290" y2="128"/></g>'+
  '<g fill="#ff5d8f"><circle cx="40" cy="46" r="4"/><circle cx="65" cy="37" r="4"/><circle cx="90" cy="72" r="4"/><circle cx="115" cy="124" r="4"/><circle cx="140" cy="133" r="4"/><circle cx="165" cy="98" r="4"/><circle cx="190" cy="46" r="4"/><circle cx="215" cy="37" r="4"/><circle cx="240" cy="72" r="4"/><circle cx="265" cy="124" r="4"/><circle cx="290" cy="128" r="4"/></g>'+
  '<text x="22" y="18" font-size="12" fill="#3a86ff">analogue sound wave</text><text x="300" y="162" font-size="12" text-anchor="end" fill="#c2255c">samples (measurements)</text></svg>';

/* ===================== TOPIC 1 ===================== */

addLesson({
  id:'cs-decomp', subject:'cs', topic:1, title:'Decomposition and abstraction', emoji:'🧩', mins:7,
  spec:'Topic 1: Computational thinking',
  terms:{
    'decomposition':'Breaking a problem down into smaller, more manageable parts.',
    'abstraction':'Removing unnecessary detail so you can focus on what is important for solving the problem.',
    'subprogram':'A named, self-contained block of code that does one task and can be reused.'
  },
  steps:[
    {k:'p', cap:'Zara has to make a quiz game for the school open day.', vis:{t:'emoji',v:'🎮😰'}, lines:[
      {w:'z',t:'Where do I even start? It’s way too big!'},
      {w:'k',t:'Break it into smaller problems you can solve one at a time. That’s called [[decomposition]].', s:'Split the big job into small jobs.'}]},
    {k:'p', cap:'Decomposing the quiz game', vis:{t:'cards',items:[['❓','Show questions','Load and display each question'],['✅','Check answers','Compare the answer with the correct one'],['🔢','Keep score','Add a point for each correct answer'],['🏁','Show result','Display the final score']]}, lines:[
      {w:'k',t:'Each small part is easier to understand, write and test. Different people can even work on different parts at the same time.'},
      {w:'z',t:'And I can write “keep score” without worrying about the rest yet.'}]},
    {k:'c', q:'Which of these is an example of decomposition?', o:[
      ['Splitting “make a game” into menu, gameplay and scoring',1,'Yes. One big problem has been broken into smaller ones.'],
      ['Leaving the streets off a train map',0,'That is abstraction: removing detail that isn’t needed.'],
      ['Repeating a question until the user types “quit”',0,'That is iteration (a loop), not decomposition.']]},
    {k:'p', cap:'Abstraction: hide the detail', vis:{t:'cards',items:[['🚇','A tube map shows…','stations, lines and where to change'],['🙈','…and leaves out','real distances, streets and bends']]}, lines:[
      {w:'k',t:'[[Abstraction]] means removing unnecessary detail so you can focus on what matters for the problem.', s:'Abstraction means leaving out details you don’t need.'},
      {w:'z',t:'The tube map is wrong about distances, but it’s perfect for working out which train to take!'}]},
    {k:'p', cap:'Abstraction in Zara’s game', vis:{t:'table',head:['Keep (needed)','Remove (not needed)'],rows:[['the question text','the player’s eye colour'],['the correct answer','the room they’re sitting in'],['the player’s score','what they had for lunch']]}, lines:[
      {w:'z',t:'So the program only stores what it actually needs to run the quiz.'},
      {w:'k',t:'Exactly. Less detail means a simpler program with fewer mistakes.'}]},
    {k:'p', cap:'Why bother?', vis:{t:'cards',items:[['🧠','Easier to understand','Small parts make sense on their own'],['🧪','Easier to test','Check each part separately'],['♻️','Reusable','Parts can become [[subprogram|subprograms]]'],['👥','Teamwork','People can share the work']]}, lines:[
      {w:'k',t:'Programmers use decomposition and abstraction together on every big project.'},
      {w:'z',t:'Decompose to split it up; abstract to keep only what matters.'}]},
    {k:'c', q:'A sat-nav shows roads but not individual houses or trees. This is an example of…', o:[
      ['Decomposition',0,'Decomposition is splitting a problem into parts. Here, detail is being removed.'],
      ['Abstraction',1,'Correct. Unnecessary detail is removed so the driver can focus on the route.'],
      ['Iteration',0,'Iteration means repeating steps. Nothing is being repeated here.']]},
    {k:'r', points:['Decomposition: breaking a problem into smaller parts','Abstraction: removing unnecessary detail to focus on what matters','Small parts are easier to understand, test, reuse and share'],
      tip:'When asked to “describe abstraction” in a context, say what detail is removed AND why it isn’t needed.'}
  ],
  design:{obj:'Define decomposition and abstraction and apply both to a real problem.', mis:['Abstraction means making something vague','Decomposition and abstraction are the same thing'], dec:['Uses one running example (the quiz game) for both ideas','The tube map is a familiar example of abstraction for UK students']}
});

addLesson({
  id:'cs-algorithms', subject:'cs', topic:1, title:'Algorithms: flowcharts and pseudocode', emoji:'🗺️', mins:9,
  spec:'Topic 1: Computational thinking',
  terms:{
    'algorithm':'A precise sequence of steps that solves a problem.',
    'sequence':'Steps carried out one after another, in order.',
    'selection':'A decision that chooses which steps to carry out next (e.g. if… else).',
    'iteration':'Repeating a set of steps (a loop).',
    'flowchart':'A diagram that shows an algorithm using standard symbols joined by arrows.',
    'pseudocode':'Structured English used to plan an algorithm without strict programming rules.',
    'trace table':'A table that records the value of each variable as an algorithm runs, step by step.'
  },
  steps:[
    {k:'p', cap:'Zara writes instructions for her little cousin to make toast.', vis:{t:'emoji',v:'🍞📝'}, lines:[
      {w:'z',t:'Step 1: make toast. Done!'},
      {w:'k',t:'Too vague! An [[algorithm]] is a precise sequence of steps that solves a problem. A computer can’t guess what you mean.', s:'An algorithm is a list of exact steps. Computers can’t guess.'}]},
    {k:'p', cap:'Three building blocks', vis:{t:'cards',items:[['➡️','Sequence','Steps in order'],['🔀','Selection','A decision: if… else'],['🔁','Iteration','Repeat steps (a loop)']]}, lines:[
      {w:'k',t:'Every algorithm is built from [[sequence]], [[selection]] and [[iteration]].'},
      {w:'z',t:'Only three? That’s less scary.'}]},
    {k:'p', cap:'Flowchart symbols', vis:{t:'cards',items:[['⬭','Terminal','Start or stop'],['▱','Input / output','Data in or out'],['▭','Process','A calculation or action'],['◇','Decision','A Yes/No question']]}, lines:[
      {w:'k',t:'A [[flowchart]] shows an algorithm as a diagram. Each shape has its own job, and arrows show the order.'}]},
    {k:'p', cap:'A flowchart for a cinema ticket', vis:{t:'flow',items:[['start','Start'],['io','Input age'],['dec','Is age ≥ 12?'],['proc','Yes → output “Ticket OK” · No → output “Too young”','Yes / No'],['end','Stop']]}, lines:[
      {w:'z',t:'The diamond is a question with two ways out: Yes and No.'},
      {w:'k',t:'Exactly. A decision is how selection appears in a flowchart.'}]},
    {k:'c', q:'Which flowchart symbol is used for a decision?', o:[
      ['A parallelogram',0,'A parallelogram is for input or output.'],
      ['A diamond',1,'Yes. A diamond asks a question with a Yes and a No exit.'],
      ['A rounded rectangle',0,'Rounded shapes are terminals: start and stop.']]},
    {k:'p', cap:'The same algorithm in pseudocode', vis:{t:'code',v:'INPUT age\nIF age >= 12 THEN\n    OUTPUT "Ticket OK"\nELSE\n    OUTPUT "Too young"\nENDIF'}, lines:[
      {w:'k',t:'[[Pseudocode]] is structured English that looks like code but doesn’t follow strict rules. It lets you plan without worrying about syntax.'}]},
    {k:'p', cap:'…and in Python', vis:{t:'code',v:'age = int(input("Enter your age: "))\nif age >= 12:\n    print("Ticket OK")\nelse:\n    print("Too young")',out:'Enter your age: 14\nTicket OK'}, lines:[
      {w:'k',t:'Same logic, real language. In Paper 2 you write Python like this on screen.'},
      {w:'z',t:'Pseudocode to plan, Python to run.'}]},
    {k:'p', cap:'Tracing an algorithm', vis:{t:'table',head:['Step','n','total'],rows:[['start','–','0'],['1st loop','1','1'],['2nd loop','2','3'],['3rd loop','3','6']],center:1}, lines:[
      {w:'k',t:'This algorithm adds 1, 2 and 3 to `total`. A [[trace table]] records each variable’s value at every step, so you can check what the algorithm really does.', s:'A trace table writes down every variable after each step, so you can see what happens.'},
      {w:'z',t:'Like doing the computer’s job by hand. Good for finding mistakes.'}]},
    {k:'c', q:'What is the main purpose of pseudocode?', o:[
      ['To make programs run faster',0,'Pseudocode never runs. It is for planning.'],
      ['To translate Python into machine code',0,'That is the job of a translator, like a compiler or interpreter.'],
      ['To plan an algorithm without strict syntax rules',1,'Correct. It lets you focus on the logic.']]},
    {k:'r', points:['An algorithm is a precise sequence of steps that solves a problem','Algorithms are built from sequence, selection and iteration','Flowcharts: terminal, input/output, process, decision','Pseudocode plans logic without strict syntax','Trace tables follow variable values step by step'],
      tip:'In a flowchart, label both exits of every decision with Yes and No.'}
  ],
  design:{obj:'Describe algorithms and represent them as flowcharts, pseudocode and Python; use a trace table.', mis:['An algorithm is the same as a program','Pseudocode has fixed rules that must be followed exactly'], dec:['The same cinema-ticket algorithm appears as a flowchart, pseudocode and Python so only the notation changes']}
});

addLesson({
  id:'cs-search', subject:'cs', topic:1, title:'Linear search and binary search', emoji:'🔎', mins:8,
  spec:'Topic 1: Computational thinking (standard algorithms)',
  terms:{
    'linear search':'Checks each item in a list in turn, from the start, until the target is found or the list ends.',
    'binary search':'Repeatedly checks the middle item of a sorted list and discards the half that cannot contain the target.'
  },
  steps:[
    {k:'p', cap:'Zara looks for one number in a jumbled list.', vis:{t:'arr',rows:[{c:['7','3','9','1','5'],h:[0],n:'Is it 9? No.'},{c:['7','3','9','1','5'],h:[1],x:[0],n:'Is it 9? No.'},{c:['7','3','9','1','5'],o:[2],x:[0,1],n:'Found 9!'}]}, lines:[
      {w:'k',t:'Start at the first item and check each one in turn. That’s a [[linear search]].'},
      {w:'z',t:'Easy. But if the list had a million items, it could take a million checks!'}]},
    {k:'p', cap:'Binary search: a smarter way', vis:{t:'cards',items:[['1️⃣','Pick the middle','Is it the target? Stop.'],['2️⃣','Target smaller?','Discard the right half'],['3️⃣','Target bigger?','Discard the left half'],['🔁','Repeat','Until found or nothing is left']]}, lines:[
      {w:'k',t:'[[Binary search]] checks the middle item and throws away half the list each time. But the list **must be sorted** first.', s:'Look at the middle. Throw away the half that can’t have the answer. Repeat. The list must be in order.'}]},
    {k:'p', cap:'Binary search: find 23', vis:{t:'arr',rows:[
      {c:['2','5','8','12','16','23','38','56','72','91'],h:[4],n:'Middle is 16. 23 is bigger, so discard the left half.'},
      {c:['2','5','8','12','16','23','38','56','72','91'],h:[7],x:[0,1,2,3,4],n:'Middle is 56. 23 is smaller, so discard the right half.'},
      {c:['2','5','8','12','16','23','38','56','72','91'],o:[5],x:[0,1,2,3,4,6,7,8,9],n:'Middle is 23. Found in 3 checks!'}]}, lines:[
      {w:'z',t:'Linear search would have needed 6 checks. Binary search took 3.'},
      {w:'k',t:'And the bigger the list, the bigger the difference.'}],
      tip:'With an even number of items there are two middles. Pick one rule (here: round down) and use it every time.'},
    {k:'c', q:'Which list can binary search be used on?', o:[
      ['9, 2, 14, 7, 1',0,'This list isn’t sorted, so binary search could throw away the half containing the target.'],
      ['3, 8, 11, 20, 25',1,'Yes. Binary search only works on a sorted list.'],
      ['Any list at all',0,'Binary search needs the list to be sorted first.']]},
    {k:'p', cap:'Which search is better?', vis:{t:'table',head:['','Linear','Binary'],rows:[['Needs a sorted list?','No','Yes'],['Worst case for 1,000 items','1,000 checks','10 checks'],['Best for','Short or unsorted lists','Long sorted lists']]}, lines:[
      {w:'k',t:'Binary search is far more efficient on big lists. Linear search is simpler and works on any list.'},
      {w:'z',t:'So it depends on whether the list is sorted and how long it is.'}]},
    {k:'c', q:'What does binary search do after comparing the target with the middle item?', o:[
      ['Moves on to the next item',0,'That is what linear search does.'],
      ['Discards the half of the list that cannot contain the target',1,'Correct. That’s why it is so fast.'],
      ['Sorts the list',0,'The list must already be sorted before binary search starts.']]},
    {k:'r', points:['Linear search checks every item in turn; works on unsorted lists','Binary search checks the middle and discards half each time','Binary search only works on sorted lists','Binary search is much more efficient on large lists'],
      tip:'When describing binary search, mention the middle item, the comparison, discarding half, and repeating.'}
  ],
  design:{obj:'Describe and compare linear and binary search, and carry out a binary search by hand.', mis:['Binary search works on any list','Binary search is always faster, even on tiny lists'], dec:['The same row of boxes is reused so students watch the list shrink']}
});

addLesson({
  id:'cs-sort', subject:'cs', topic:1, title:'Bubble sort and merge sort', emoji:'📊', mins:9,
  spec:'Topic 1: Computational thinking (standard algorithms)',
  terms:{
    'bubble sort':'A sort that compares neighbouring items and swaps them if they are in the wrong order, repeating passes until no swaps are made.',
    'pass':'One trip through the whole list in bubble sort.',
    'merge sort':'A sort that splits a list into single items, then merges them back together in order.'
  },
  steps:[
    {k:'p', cap:'Zara wants her playlist sorted by song length.', vis:{t:'emoji',v:'🎵🔀'}, lines:[
      {w:'z',t:'How does a computer actually put things in order?'},
      {w:'k',t:'You need to know two methods for your exam: bubble sort and merge sort.'}]},
    {k:'p', cap:'Bubble sort: pass 1', vis:{t:'arr',rows:[
      {c:['5','1','4','2','8'],h:[0,1],n:'5 > 1, swap'},{c:['1','5','4','2','8'],h:[1,2],n:'5 > 4, swap'},
      {c:['1','4','5','2','8'],h:[2,3],n:'5 > 2, swap'},{c:['1','4','2','5','8'],h:[3,4],n:'5 < 8, no swap'}]}, lines:[
      {w:'k',t:'[[Bubble sort]] compares each pair of neighbours and swaps them if they’re in the wrong order. One trip through the list is called a [[pass]].', s:'Look at two numbers side by side. Swap them if they’re the wrong way round. Move along one.'},
      {w:'z',t:'The biggest number “bubbles” up to the end!'}]},
    {k:'p', cap:'Keep doing passes', vis:{t:'arr',rows:[{c:['1','4','2','5','8'],n:'After pass 1'},{c:['1','2','4','5','8'],h:[1,2],n:'Pass 2: one swap (4 and 2)'},{c:['1','2','4','5','8'],o:[0,1,2,3,4],n:'Pass 3: no swaps, so it’s sorted'}]}, lines:[
      {w:'k',t:'Repeat passes until a whole pass makes no swaps. Then the list is definitely sorted.'}]},
    {k:'c', q:'How does bubble sort know the list is sorted?', o:[
      ['After one pass',0,'One pass only guarantees the biggest item is at the end.'],
      ['When a whole pass makes no swaps',1,'Correct. No swaps means every pair is in order.'],
      ['When the first item is the smallest',0,'Other items could still be out of order.']]},
    {k:'p', cap:'Merge sort: divide…', vis:{t:'arr',rows:[{c:['6','3','8','1'],n:'Start'},{c:['6','3','|','8','1'],n:'Split in half'},{c:['6','|','3','|','8','|','1'],n:'Split until each list has 1 item'}]}, lines:[
      {w:'k',t:'[[Merge sort]] splits the list in half again and again until every list has just one item.'},
      {w:'z',t:'A list with one item is already sorted. Clever.'}]},
    {k:'p', cap:'…and merge', vis:{t:'arr',rows:[{c:['3','6','|','1','8'],n:'Merge pairs in order'},{c:['1','3','6','8'],o:[0,1,2,3],n:'Merge again: sorted!'}]}, lines:[
      {w:'k',t:'To merge two sorted lists, compare their front items and take the smaller one each time. 3 vs 1: take 1. 3 vs 8: take 3. 6 vs 8: take 6. Then 8.', s:'Look at the first number in each list. Take the smaller one. Repeat.'}]},
    {k:'p', cap:'Which sort should you use?', vis:{t:'table',head:['','Bubble sort','Merge sort'],rows:[['Easy to code?','Yes','Harder'],['Speed on big lists','Slow','Much faster'],['Extra memory','Very little','Needs extra space for the split lists']]}, lines:[
      {w:'z',t:'Bubble for small lists, merge for big ones?'},
      {w:'k',t:'That’s a good rule of thumb.'}]},
    {k:'c', q:'Why is merge sort usually chosen for a very large list?', o:[
      ['It uses less memory',0,'Merge sort actually needs extra memory for the split lists.'],
      ['It is much faster on large lists',1,'Correct. It needs far fewer comparisons than bubble sort on big lists.'],
      ['It doesn’t compare any items',0,'It compares items when merging.']]},
    {k:'r', points:['Bubble sort compares neighbours and swaps; repeat passes until no swaps','Merge sort splits into single items, then merges in order','Bubble sort: simple but slow on big lists','Merge sort: faster on big lists but uses more memory'],
      tip:'If asked to show a bubble sort, write out the list after every pass, not just the final answer.'}
  ],
  design:{obj:'Carry out bubble sort and merge sort by hand and compare their efficiency.', mis:['One pass of bubble sort sorts the list','Merge sort uses less memory than bubble sort'], dec:['Each comparison gets its own row so the swaps are visible']}
});

addLesson({
  id:'cs-logic', subject:'cs', topic:1, title:'Logic: AND, OR, NOT and truth tables', emoji:'🔌', mins:8,
  spec:'Topic 1: Computational thinking (logic)',
  terms:{
    'boolean':'A value that can only be True or False (1 or 0).',
    'and':'A logical operator that is True only when both inputs are True.',
    'or':'A logical operator that is True when at least one input is True.',
    'not':'A logical operator that reverses its input.',
    'truth table':'A table showing the output for every possible combination of inputs.'
  },
  steps:[
    {k:'p', cap:'Rule for a theme-park ride: tall enough AND has a ticket.', vis:{t:'emoji',v:'🎢🎟️'}, lines:[
      {w:'k',t:'Computers make decisions with logic. Each condition is either True (1) or False (0). That’s a [[Boolean]] value.'},
      {w:'z',t:'Tall enough: True or False. Has a ticket: True or False.'}]},
    {k:'p', cap:'AND', vis:{t:'table',head:['A','B','A AND B'],rows:[['0','0','0'],['0','1','0'],['1','0','0'],['1','1','1']],center:1}, lines:[
      {w:'k',t:'[[AND]] is only True when **both** inputs are True.'},
      {w:'z',t:'No ticket, no ride, however tall you are.'}]},
    {k:'p', cap:'OR', vis:{t:'table',head:['A','B','A OR B'],rows:[['0','0','0'],['0','1','1'],['1','0','1'],['1','1','1']],center:1}, lines:[
      {w:'k',t:'[[OR]] is True when **at least one** input is True.'},
      {w:'z',t:'Free entry if you’re under 5 OR over 65. Either one works.'}]},
    {k:'p', cap:'NOT', vis:{t:'table',head:['A','NOT A'],rows:[['0','1'],['1','0']],center:1}, lines:[
      {w:'k',t:'[[NOT]] flips its input: True becomes False, and False becomes True.'}]},
    {k:'c', q:'A = 1 and B = 0. What is A AND B?', o:[
      ['1 (True)',0,'AND needs both inputs to be 1, and B is 0.'],
      ['0 (False)',1,'Correct. One input is False, so AND gives False.'],
      ['It depends on the order',0,'Order doesn’t matter for AND: 1 AND 0 = 0 AND 1 = 0.']]},
    {k:'p', cap:'Combining operators: P = A AND NOT B', vis:{t:'table',head:['A','B','NOT B','P'],rows:[['0','0','1','0'],['0','1','0','0'],['1','0','1','1'],['1','1','0','0']],center:1}, lines:[
      {w:'k',t:'Work it out in stages: add a column for each part, then combine the columns.', s:'Do one small step per column. Then use those columns to get the answer.'},
      {w:'z',t:'Python uses the same words: `and`, `or`, `not`.'}],
      tip:'2 inputs give 4 rows; 3 inputs give 8 rows. Count up in binary (000, 001, 010…) so you never miss a row.'},
    {k:'c', q:'When is A OR B False?', o:[
      ['When either input is False',0,'If the other input is True, OR is still True.'],
      ['Only when both inputs are False',1,'Correct. That is the only False row of the OR table.'],
      ['When both inputs are True',0,'1 OR 1 = 1, which is True.']]},
    {k:'r', points:['Boolean values are True (1) or False (0)','AND: True only if both inputs are True','OR: True if at least one input is True','NOT: reverses the input','Truth tables list the output for every input combination'],
      tip:'Build complex truth tables one column at a time and show the working columns.'}
  ],
  design:{obj:'Complete truth tables for AND, OR, NOT and simple combinations.', mis:['OR means “one or the other but not both”','Order of inputs changes the result of AND'], dec:['Everyday rules (rides, ticket prices) come before the tables']}
});

/* ===================== TOPIC 2 ===================== */

addLesson({
  id:'cs-binary', subject:'cs', topic:2, title:'Binary and denary', emoji:'🔢', mins:8,
  spec:'Topic 2: Data (binary)',
  terms:{
    'binary':'A number system with only two digits, 0 and 1 (base 2).',
    'transistors':'Tiny electronic switches inside a processor. Each one is either off or on.',
    'denary':'Our everyday number system, with ten digits 0–9 (base 10).',
    'unsigned integer':'A whole number stored in binary with no negative values. 8 bits can hold 0 to 255.'
  },
  steps:[
    {k:'p', cap:'Zara is gaming when her laptop freezes.', vis:{t:'emoji',v:'💻❄️'}, lines:[
      {w:'z',t:'How can a computer do all this with just 1s and 0s?'},
      {w:'k',t:'Inside are billions of tiny switches called [[transistors]]. Each one is either off (0) or on (1). A number system with just two digits is called [[binary]].', s:'A computer has billions of tiny switches. Off is 0 and on is 1. That’s binary.'}]},
    {k:'p', cap:'Columns that double', vis:{t:'bin',bits:'00000000'}, lines:[
      {w:'k',t:'In [[denary]], our normal numbers, each column is 10 times bigger: 1, 10, 100. In binary, each column is 2 times bigger.', s:'Normal numbers have columns of 1, 10, 100. Binary columns double each time.'},
      {w:'z',t:'128, 64, 32, 16, 8, 4, 2, 1. Each one is double the one on its right.'}]},
    {k:'p', cap:'Binary → denary', vis:{t:'bin',bits:'00001101',sum:1}, lines:[
      {w:'k',t:'Add up the column values that have a 1 under them.'},
      {w:'z',t:'8 + 4 + 1… so 00001101 is 13!'}]},
    {k:'p', cap:'Denary → binary', vis:{t:'bin',bits:'00101101',sum:1}, lines:[
      {w:'z',t:'Now backwards. How do I write 45?'},
      {w:'k',t:'Use the biggest column that fits: 32. 45 − 32 = 13. Then 8 fits: 13 − 8 = 5. Then 4: 5 − 4 = 1. Then 1. Put a 1 in every column you used.', s:'Start with the biggest column that fits. Take it away. Keep going with the next column that fits until you reach 0.'}]},
    {k:'c', q:'What is 00010110 in denary?', o:[
      ['110',0,'That reads the digits as a denary number. Binary columns are 128, 64, 32, 16, 8, 4, 2, 1.'],
      ['22',1,'Yes! 16 + 4 + 2 = 22.'],
      ['26',0,'Close! 16 + 8 + 2 is 26, but the 1s are under 16, 4 and 2.']]},
    {k:'p', cap:'How many values?', vis:{t:'cards',items:[['🔢','8 bits','256 values: 0 to 255'],['🧮','The rule','n bits give 2ⁿ values'],['➕','One more bit','Doubles the number of values']]}, lines:[
      {w:'z',t:'So 11111111 is the biggest [[unsigned integer]] a byte can hold?'},
      {w:'k',t:'Yes: 255. That’s 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1.'}]},
    {k:'c', q:'What is the largest unsigned number that can be stored in 8 bits?', o:[
      ['256',0,'8 bits give 256 values, but they start at 0, so the largest is 255.'],
      ['255',1,'Correct: 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255.'],
      ['128',0,'128 is the biggest column, but you can add all the other columns too.']]},
    {k:'r', points:['Computers use binary because transistors are off (0) or on (1)','8-bit columns: 128, 64, 32, 16, 8, 4, 2, 1','Binary → denary: add the columns that hold a 1','Denary → binary: subtract the biggest column that fits, again and again','n bits give 2ⁿ values; 8 bits hold 0 to 255'],
      tip:'If a question says “8-bit”, write all 8 digits, including leading zeros.'}
  ],
  design:{obj:'Convert between 8-bit binary and denary and work out how many values n bits can represent.', prior:'Place value in denary.', mis:['Reading a binary number as a denary number','Thinking 8 bits can store the number 256'], dec:['The place-value table appears empty first, so students learn the columns before any number']}
});

addLesson({
  id:'cs-binadd', subject:'cs', topic:2, title:'Binary addition and overflow', emoji:'➕', mins:6,
  spec:'Topic 2: Data (binary)',
  terms:{'overflow':'An error that happens when a result is too large to fit in the number of bits available.','carry':'A 1 that moves into the next column when a column adds up to 2 or more.'},
  steps:[
    {k:'p', cap:'Four rules to learn', vis:{t:'table',head:['Sum','Write','Carry'],rows:[['0 + 0','0','0'],['0 + 1','1','0'],['1 + 1','0','1'],['1 + 1 + 1','1','1']],center:1}, lines:[
      {w:'k',t:'Binary addition works like denary addition, but you [[carry]] when a column reaches 2, not 10.', s:'If a column adds up to 2, write 0 and carry 1. If it adds up to 3, write 1 and carry 1.'}]},
    {k:'p', cap:'5 + 3 in binary', vis:{t:'add',carry:'00001110',a:'00000101',b:'00000011',c:'00001000'}, lines:[
      {w:'z',t:'Start on the right: 1 + 1 = 0 carry 1. Then 0 + 1 + 1 = 0 carry 1. Then 1 + 0 + 1 = 0 carry 1. Then 0 + 0 + 1 = 1.'},
      {w:'k',t:'Answer 00001000, which is 8. It checks out!'}],
      tip:'Check your answer by converting all three numbers to denary.'},
    {k:'c', q:'What is 00000110 + 00000011?', o:[
      ['00001001',1,'Yes: 6 + 3 = 9, and 00001001 is 9.'],
      ['00000111',0,'That’s 7. Check the middle column: 1 + 1 gives 0 carry 1.'],
      ['00001010',0,'That’s 10. Check the right-hand column: 0 + 1 = 1.']]},
    {k:'p', cap:'Uh oh…', vis:{t:'add',carry:'11111110',a:'11111111',b:'00000001',c:'00000000',ovf:1}, lines:[
      {w:'k',t:'If the answer needs a 9th bit, it won’t fit in 8 bits. That’s an [[overflow]] error.', s:'If the answer is too big for 8 bits, the extra bit is lost. That’s called overflow.'},
      {w:'z',t:'So 255 + 1 in 8 bits gives 00000000. The carried 1 has nowhere to go.'}]},
    {k:'c', q:'When does overflow happen in 8-bit addition?', o:[
      ['When the result is bigger than 255',1,'Correct. 255 is the largest unsigned 8-bit number.'],
      ['Whenever there is a carry',0,'Carries are normal. Overflow is only a carry out of the leftmost column.'],
      ['When adding two odd numbers',0,'Odd or even doesn’t matter; only the size of the result does.']]},
    {k:'r', points:['1 + 1 = 0 carry 1; 1 + 1 + 1 = 1 carry 1','Work from right to left, writing carries above','Overflow: the result needs more bits than are available'],
      tip:'Show your carries. They can earn marks even if the final answer is wrong.'}
  ],
  design:{obj:'Add two 8-bit binary numbers and identify overflow.', mis:['Every carry is an overflow','Forgetting the carry when three 1s are added'], dec:['The overflow panel reuses the addition layout so only one thing is new']}
});

addLesson({
  id:'cs-twos', subject:'cs', topic:2, title:'Negative numbers: two’s complement', emoji:'➖', mins:9,
  spec:'Topic 2: Data (two’s complement)',
  terms:{
    'two’s complement':'A way of storing negative whole numbers in binary, where the leftmost bit has a negative value.',
    'most significant bit':'The leftmost bit, which has the biggest value. In two’s complement it is −128 for 8 bits.',
    'signed integer':'A whole number stored in a way that allows both positive and negative values.'
  },
  steps:[
    {k:'p', cap:'Zara’s game needs negative scores.', vis:{t:'emoji',v:'🎮➖'}, lines:[
      {w:'z',t:'Binary only has 0s and 1s. Where does the minus sign go?'},
      {w:'k',t:'There’s no minus sign. In [[two’s complement]], the leftmost column is worth **−128** instead of 128.', s:'The first column becomes −128. That’s how binary shows negative numbers.'}]},
    {k:'p', cap:'Two’s complement columns', vis:{t:'bin',cols:[-128,64,32,16,8,4,2,1],bits:'00000000'}, lines:[
      {w:'k',t:'All the other columns stay the same. If the [[most significant bit]] is 1, the number is negative.'},
      {w:'z',t:'So I can tell the sign just by looking at the first bit.'}]},
    {k:'p', cap:'Reading a negative number', vis:{t:'bin',cols:[-128,64,32,16,8,4,2,1],bits:'11111011',sum:1}, lines:[
      {w:'k',t:'Add the column values as usual, remembering that −128 is negative.'},
      {w:'z',t:'−128 + 123 = −5. So 11111011 is −5.'}]},
    {k:'c', q:'In 8-bit two’s complement, what is 10000001?', o:[
      ['129',0,'That’s the unsigned value. In two’s complement the first column is −128.'],
      ['−1',0,'−1 is 11111111. Here only the −128 and 1 columns are used.'],
      ['−127',1,'Correct: −128 + 1 = −127.']]},
    {k:'p', cap:'Making −20 in three steps', vis:{t:'table',head:['Step','Bits'],rows:[['1. Write +20','00010100'],['2. Flip every bit','11101011'],['3. Add 1','11101100']]}, lines:[
      {w:'k',t:'Write the positive number in binary, flip every bit, then add 1.'},
      {w:'z',t:'Check: −128 + 64 + 32 + 8 + 4 = −20. It works!'}],
      tip:'Always check your answer by converting it back using the −128 column.'},
    {k:'p', cap:'The range', vis:{t:'cards',items:[['➕','8-bit unsigned','0 to 255'],['➖','8-bit two’s complement','−128 to +127']]}, lines:[
      {w:'k',t:'Both use the same 256 bit patterns, but a [[signed integer]] spends half of them on negative numbers.'}]},
    {k:'c', q:'What is the largest positive number in 8-bit two’s complement?', o:[
      ['255',0,'255 is the unsigned maximum. In two’s complement the leftmost bit is negative.'],
      ['128',0,'To make +128 you would need the leftmost bit, but that column is −128.'],
      ['127',1,'Correct: 01111111 = 64 + 32 + 16 + 8 + 4 + 2 + 1 = 127.']]},
    {k:'r', points:['In 8-bit two’s complement the leftmost column is −128','Leftmost bit 1 means negative','To make a negative: write the positive, flip the bits, add 1','Range: −128 to +127'],
      tip:'Questions often ask for the answer in 8 bits. Keep all 8 digits.'}
  ],
  design:{obj:'Convert between denary and 8-bit two’s complement, and state its range.', mis:['The first bit is just a minus sign (sign and magnitude)','The range is −127 to +127'], dec:['The −128 column is introduced in the same table as unsigned binary, so only one column changes']}
});

addLesson({
  id:'cs-shifts', subject:'cs', topic:2, title:'Binary shifts', emoji:'↔️', mins:7,
  spec:'Topic 2: Data (logical and arithmetic shifts)',
  terms:{
    'logical shift':'Moving every bit left or right, filling the empty places with 0s.',
    'arithmetic shift':'A right shift that copies the leftmost (sign) bit into the gap, so two’s complement numbers keep their sign.'
  },
  steps:[
    {k:'p', cap:'Kip’s magic trick: shift left 1 place', vis:{t:'bin',bits:'00001100',sum:1,note:'Before: 00000110 (6)'}, lines:[
      {w:'k',t:'A [[logical shift]] left moves every bit one place left and puts a 0 in the empty space on the right.'},
      {w:'z',t:'6 became 12. It doubled!'}]},
    {k:'p', cap:'Shift right 2 places', vis:{t:'bin',bits:'00000011',sum:1,note:'Before: 00001100 (12)'}, lines:[
      {w:'k',t:'Each place shifted right halves the number. Two places divides by 4.'},
      {w:'z',t:'Left n places: multiply by 2ⁿ. Right n places: divide by 2ⁿ.'}]},
    {k:'c', q:'00011000 (24) is shifted left by 2. What is the result?', o:[
      ['00000110',0,'That is a shift right by 2.'],
      ['01100000',1,'Correct: 24 × 4 = 96, and 01100000 is 96.'],
      ['11000000',0,'That is a shift left by 3.']]},
    {k:'p', cap:'Bits fall off the end', vis:{t:'bin',bits:'00000010',sum:1,note:'Before: 00000101 (5), shifted right 1'}, lines:[
      {w:'k',t:'Bits pushed past the end are lost. 5 ÷ 2 should be 2.5, but we get 2.', s:'The bit that falls off is gone. So the answer can be slightly wrong.'},
      {w:'z',t:'So shifting can lose precision, and shifting left too far can cause overflow.'}]},
    {k:'p', cap:'Arithmetic shift right keeps the sign', vis:{t:'table',head:['','Bits','Value'],rows:[['Start','11110000','−16'],['Logical shift right 1','01111000','120 ✗'],['Arithmetic shift right 1','11111000','−8 ✓']]}, lines:[
      {w:'k',t:'For two’s complement numbers, an [[arithmetic shift]] right copies the leftmost bit into the gap, so a negative number stays negative.'},
      {w:'z',t:'−16 ÷ 2 = −8. The arithmetic shift gets it right.'}]},
    {k:'c', q:'Why use an arithmetic shift right on 11110000?', o:[
      ['So the result stays negative',1,'Correct. Copying the sign bit keeps the two’s complement number negative.'],
      ['So the number doubles',0,'Shifting right halves a number; it doesn’t double it.'],
      ['Because logical shifts only work on even numbers',0,'Logical shifts work on any bits, but they put a 0 in the sign bit.']]},
    {k:'r', points:['Logical shift: move bits, fill gaps with 0','Left n places ×2ⁿ; right n places ÷2ⁿ','Bits shifted off the end are lost','Arithmetic shift right copies the sign bit, for two’s complement numbers'],
      tip:'Write out the full 8 bits before and after the shift so the examiner can follow your working.'}
  ],
  design:{obj:'Perform logical and arithmetic shifts and describe their effect.', mis:['Shifts never lose information','A logical shift right works for negative numbers'], dec:['Every example shows before and after values in denary as well as binary']}
});

addLesson({
  id:'cs-hex', subject:'cs', topic:2, title:'Hexadecimal', emoji:'🔠', mins:7,
  spec:'Topic 2: Data (hexadecimal)',
  terms:{'hexadecimal':'A base-16 number system using 0–9 and A–F (A = 10 … F = 15).','nibble':'A group of 4 bits. One nibble matches exactly one hex digit.'},
  steps:[
    {k:'p', cap:'Zara spots #FF5D8F in a web page’s code.', vis:{t:'emoji',v:'🎨❓'}, lines:[
      {w:'z',t:'What kind of number has letters in it?'},
      {w:'k',t:'That’s [[hexadecimal]], or hex. It’s base 16: digits 0–9, then A–F for 10 to 15.'}]},
    {k:'p', cap:'Counting past 9', vis:{t:'table',head:['Denary','Binary','Hex'],rows:[['9','1001','9'],['10','1010','A'],['11','1011','B'],['12','1100','C'],['13','1101','D'],['14','1110','E'],['15','1111','F']],center:1}, lines:[
      {w:'k',t:'One hex digit can show 16 values, exactly the same as 4 bits.'},
      {w:'z',t:'So one hex digit = one [[nibble]]. Neat.'}]},
    {k:'p', cap:'Binary → hex', vis:{t:'table',head:['Binary','1101','0110'],rows:[['Denary','13','6'],['Hex','D','6']],center:1}, lines:[
      {w:'k',t:'Split the byte into two nibbles. Convert each nibble to one hex digit. 11010110 becomes D6.', s:'Cut the 8 bits into two groups of 4. Change each group into one hex digit.'}]},
    {k:'p', cap:'Hex → binary', vis:{t:'table',head:['Hex','3','F'],rows:[['Binary','0011','1111']],center:1}, lines:[
      {w:'k',t:'Turn each hex digit into 4 bits. 3F becomes 0011 1111.'},
      {w:'z',t:'And I must keep the leading zeros: 3 is 0011, not 11.'}]},
    {k:'c', q:'What is 1010 0011 in hex?', o:[
      ['3A',0,'The order stays the same: the left nibble gives the first hex digit.'],
      ['A3',1,'Yes: 1010 = 10 = A and 0011 = 3.'],
      ['103',0,'Each nibble becomes one hex digit, and 1010 is 10, which is written A.']]},
    {k:'p', cap:'Why use hex?', vis:{t:'cards',items:[['✂️','Shorter','2 hex digits instead of 8 bits'],['👀','Easier to read','Fewer mistakes when copying'],['🔄','Easy to convert','Each digit is exactly 4 bits'],['🎨','Used for…','colour codes, MAC addresses, memory addresses']]}, lines:[
      {w:'k',t:'Computers still store everything in binary. Hex is just a friendlier way for humans to write it.'}]},
    {k:'c', q:'Why do programmers use hex instead of binary?', o:[
      ['Computers process hex faster',0,'Computers always store and process binary. Hex is for people.'],
      ['It is shorter and easier for humans to read and write',1,'Correct.'],
      ['It uses less storage space',0,'The data is stored in binary either way, so the size is the same.']]},
    {k:'r', points:['Hex is base 16: 0–9 then A–F','One hex digit = 4 bits (a nibble)','Binary → hex: split into nibbles, convert each','Hex → binary: each digit becomes 4 bits','Hex is easier for humans; computers still use binary'],
      tip:'When explaining why hex is used, say it is easier for humans, not that computers use it.'}
  ],
  design:{obj:'Convert between binary and hexadecimal and explain why hexadecimal is used.', mis:['Computers store data in hex','Dropping leading zeros when converting hex to binary'], dec:['The nibble link is shown with a conversion table before any method']}
});

addLesson({
  id:'cs-chars', subject:'cs', topic:2, title:'Characters and ASCII', emoji:'🔤', mins:6,
  spec:'Topic 2: Data (representing characters)',
  terms:{'character set':'A list of characters a computer can use, each matched to a unique binary code.','ascii':'A 7-bit character set that can represent 128 characters, including English letters, digits and symbols.'},
  steps:[
    {k:'p', cap:'Zara texts “Hi!”', vis:{t:'emoji',v:'📱💬'}, lines:[
      {w:'z',t:'How does a computer store letters if it only has binary?'},
      {w:'k',t:'Every character is given a number, stored in binary. The full list of codes is a [[character set]].'}]},
    {k:'p', cap:'Some ASCII codes', vis:{t:'table',head:['Character','Denary','Binary (7-bit)'],rows:[['space','32','0100000'],['0','48','0110000'],['A','65','1000001'],['B','66','1000010'],['a','97','1100001']],center:1}, lines:[
      {w:'k',t:'[[ASCII]] uses 7 bits per character, so it has 2⁷ = 128 different characters.'}]},
    {k:'p', cap:'Codes are in order', vis:{t:'emoji',v:'A=65 → G=71'}, lines:[
      {w:'k',t:'Letters are in alphabetical order. If A is 65, count on: G is 71.'},
      {w:'z',t:'And lowercase letters are exactly 32 more than uppercase: A is 65, a is 97.'}]},
    {k:'c', q:'If “A” is 65, what is the ASCII code for “E”?', o:[
      ['69',1,'Yes: B 66, C 67, D 68, E 69.'],
      ['70',0,'Count carefully: A is 65, so E (four letters later) is 69.'],
      ['5',0,'E is the 5th letter, but ASCII codes for capitals start at 65.']]},
    {k:'p', cap:'Digits are characters too', vis:{t:'code',v:'print(7 + 7)\nprint("7" + "7")',out:'14\n77'}, lines:[
      {w:'k',t:'The character "7" (code 55) is not the same as the number 7. Adding two strings joins them instead of adding.'},
      {w:'z',t:'That’s why we use `int()` to turn input into a number.'}]},
    {k:'c', q:'How many different characters can 7-bit ASCII represent?', o:[
      ['7',0,'7 is the number of bits, not the number of characters.'],
      ['128',1,'Correct: 2⁷ = 128.'],
      ['256',0,'256 would need 8 bits (2⁸).']]},
    {k:'r', points:['Each character has a unique binary code from a character set','ASCII uses 7 bits: 128 characters','Codes follow alphabetical order, so you can count on','The character "7" is different from the number 7'],
      tip:'You don’t need to memorise ASCII codes; the exam gives a starting code. Count on from it.'}
  ],
  design:{obj:'Explain how characters are represented using a character set and work with ASCII codes.', mis:['The character "5" is stored as the number 5','ASCII uses 8 bits'], dec:['A Python example links character codes to a mistake students actually make in Paper 2']}
});

addLesson({
  id:'cs-images', subject:'cs', topic:2, title:'Images: pixels and colour depth', emoji:'🖼️', mins:8,
  spec:'Topic 2: Data (representing images)',
  terms:{
    'bitmap':'An image stored as a grid of pixels.',
    'pixel':'The smallest single dot of colour in an image.',
    'colour depth':'The number of bits used to store the colour of each pixel.',
    'resolution':'The number of pixels in an image, given as width × height.'
  },
  steps:[
    {k:'p', cap:'Zara zooms right into a photo.', vis:{t:'emoji',v:'🖼️🔍'}, lines:[
      {w:'z',t:'Up close it’s just little squares!'},
      {w:'k',t:'A [[bitmap]] image is a grid of tiny dots called [[pixel|pixels]]. Each pixel’s colour is stored as a binary number.'}]},
    {k:'p', cap:'A 1-bit smiley (1 = black, 0 = white)', vis:{t:'arr',rows:[{c:['0','1','0','0','1','0'],h:[1,4]},{c:['0','0','0','0','0','0']},{c:['1','0','0','0','0','1'],h:[0,5]},{c:['0','1','1','1','1','0'],h:[1,2,3,4]}]}, lines:[
      {w:'k',t:'With 1 bit per pixel there are only 2 colours: 0 and 1.'},
      {w:'z',t:'I can see the face in the yellow squares!'}]},
    {k:'p', cap:'More bits, more colours', vis:{t:'table',head:['Bits per pixel','Colours'],rows:[['1','2'],['2','4'],['8','256'],['24','16,777,216']],center:1}, lines:[
      {w:'k',t:'[[Colour depth]] is the number of bits per pixel. Each extra bit doubles the number of colours: n bits give 2ⁿ colours.', s:'More bits for each dot means more colours you can choose from.'}]},
    {k:'c', q:'How many colours can an image with a 3-bit colour depth show?', o:[
      ['3',0,'3 is the number of bits. The number of colours is 2³.'],
      ['6',0,'It isn’t 3 × 2. Each extra bit doubles: 2 × 2 × 2 = 8.'],
      ['8',1,'Correct: 2³ = 8.']]},
    {k:'p', cap:'Resolution', vis:{t:'cards',items:[['📏','Resolution','width × height in pixels'],['📺','Example','1920 × 1080 = 2,073,600 pixels']]}, lines:[
      {w:'k',t:'[[Resolution]] is the number of pixels in the image.'},
      {w:'z',t:'More pixels and more bits per pixel: a better image… and a bigger file.'}]},
    {k:'p', cap:'Working out file size', vis:{t:'code',v:'size in bits = width × height × colour depth\n\nExample: 100 × 50 pixels, 8-bit colour\n= 100 × 50 × 8 = 40 000 bits\n= 40 000 ÷ 8 = 5 000 bytes'}, lines:[
      {w:'k',t:'Multiply the number of pixels by the bits per pixel. Divide by 8 for bytes.'}],
      tip:'Edexcel questions often ask you to construct the expression. Write it out fully, with units.'},
    {k:'c', q:'An image is 10 × 10 pixels with a 2-bit colour depth. What is its size in bits?', o:[
      ['100',0,'That’s the number of pixels. Multiply by the colour depth too.'],
      ['200',1,'Correct: 10 × 10 × 2 = 200 bits.'],
      ['400',0,'A 2-bit colour depth means × 2, not × 4.']]},
    {k:'r', points:['Bitmaps are grids of pixels, each stored in binary','Colour depth = bits per pixel; n bits give 2ⁿ colours','Resolution = width × height','File size (bits) = width × height × colour depth'],
      tip:'Watch the units: divide bits by 8 for bytes, then by 1024 for KiB.'}
  ],
  design:{obj:'Explain how bitmap images are stored and calculate image file sizes.', mis:['n bits give 2n colours','Resolution means the size of the screen'], dec:['The 1-bit smiley makes pixels and bits visible before any formula']}
});

addLesson({
  id:'cs-sound', subject:'cs', topic:2, title:'Sound: sampling', emoji:'🎵', mins:7,
  spec:'Topic 2: Data (representing sound)',
  terms:{
    'analogue':'Continuously changing, like a real sound wave.',
    'sample':'A single measurement of the amplitude (height) of a sound wave.',
    'sample rate':'The number of samples taken per second, measured in hertz (Hz).',
    'bit depth':'The number of bits used to store each sample.'
  },
  steps:[
    {k:'p', cap:'Zara records a voice note.', vis:{t:'emoji',v:'🎙️〰️'}, lines:[
      {w:'z',t:'Sound is a wave. How does that become 1s and 0s?'},
      {w:'k',t:'Sound is [[analogue]]: it changes smoothly. The computer measures the wave many times a second. Each measurement is a [[sample]].'}]},
    {k:'p', cap:'Sampling a wave', vis:{t:'svg',v:'sampling'}, lines:[
      {w:'k',t:'The [[sample rate]] is how many samples are taken per second, in hertz (Hz). CD audio uses 44,100 Hz.'},
      {w:'z',t:'More samples per second means the dots follow the wave more closely.'}]},
    {k:'p', cap:'Bit depth', vis:{t:'cards',items:[['⬇️','Low rate and bit depth','smaller file, worse quality'],['⬆️','High rate and bit depth','bigger file, better quality']]}, lines:[
      {w:'k',t:'[[Bit depth]] is the number of bits used to store each sample. More bits give more possible values, so each sample is more accurate.', s:'More bits for each measurement means it can be more exact.'}]},
    {k:'c', q:'What happens if you increase the sample rate?', o:[
      ['Quality gets better and the file gets bigger',1,'Correct. More samples are stored each second.'],
      ['Quality gets better and the file gets smaller',0,'More samples always means more data to store.'],
      ['The sound gets louder',0,'Sample rate affects accuracy, not volume.']]},
    {k:'p', cap:'Working out file size', vis:{t:'code',v:'size in bits = sample rate × bit depth × seconds\n\nExample: 10 s, 1 000 Hz, 8-bit\n= 1 000 × 8 × 10 = 80 000 bits\n\n(For stereo, multiply by 2 channels.)'}, lines:[
      {w:'k',t:'Samples per second × bits per sample × number of seconds.'}]},
    {k:'c', q:'A 2-second mono clip uses 4 000 Hz and 16-bit samples. What is its size in bits?', o:[
      ['64 000',0,'That is just one second. Multiply by 2 seconds as well.'],
      ['128 000',1,'Correct: 4 000 × 16 × 2 = 128 000 bits.'],
      ['8 000',0,'Multiply all three values: rate × bit depth × seconds.']]},
    {k:'r', points:['Sound is analogue; computers store samples of the wave','Sample rate = samples per second (Hz)','Bit depth = bits per sample','Higher rate or bit depth: better quality, bigger file','Size (bits) = sample rate × bit depth × seconds'],
      tip:'Read the question for the channels: stereo doubles the size.'}
  ],
  design:{obj:'Explain how sound is sampled and calculate sound file sizes.', mis:['Sample rate controls volume','Digital sound is a perfect copy of the original'], dec:['A diagram shows samples as dots on a wave before any numbers']}
});

addLesson({
  id:'cs-units', subject:'cs', topic:2, title:'Data units and file sizes', emoji:'📦', mins:6,
  spec:'Topic 2: Data (data storage)',
  terms:{
    'bit':'A single binary digit: 0 or 1.',
    'nibble':'4 bits.',
    'byte':'8 bits.',
    'kibibyte':'1024 bytes (2¹⁰). Symbol KiB.'
  },
  steps:[
    {k:'p', cap:'Zara’s phone: “Storage almost full”.', vis:{t:'emoji',v:'📱📦'}, lines:[
      {w:'z',t:'What do MiB and GiB actually mean?'},
      {w:'k',t:'They’re units of data, and each one is built from the one below it.'}]},
    {k:'p', cap:'The units', vis:{t:'table',head:['Unit','Size'],rows:[['[[Bit]] (b)','0 or 1'],['[[Nibble]]','4 bits'],['[[Byte]] (B)','8 bits'],['[[Kibibyte]] (KiB)','1024 bytes'],['Mebibyte (MiB)','1024 KiB'],['Gibibyte (GiB)','1024 MiB'],['Tebibyte (TiB)','1024 GiB']]}, lines:[
      {w:'k',t:'Edexcel uses binary prefixes: from bytes upwards, each step is × 1024, which is 2¹⁰.', s:'Each bigger unit is 1024 of the one before.'}]},
    {k:'p', cap:'Kibi or kilo?', vis:{t:'cards',items:[['2️⃣','kibibyte (KiB)','1024 bytes: powers of 2, used in your exam'],['🔟','kilobyte (kB)','1000 bytes: powers of 10, used on shop labels']]}, lines:[
      {w:'z',t:'So that’s why a “1 TB” drive shows less space on my laptop!'},
      {w:'k',t:'Partly, yes. 1 TB is 10¹² bytes, which is only about 0.91 TiB.'}]},
    {k:'c', q:'How many bits are in 2 bytes?', o:[
      ['4',0,'A nibble is 4 bits; a byte is 8 bits.'],
      ['16',1,'Correct: 2 × 8 = 16.'],
      ['2048',0,'That would be 2 KiB in bytes.']]},
    {k:'p', cap:'Converting', vis:{t:'table',head:['To go…','Do this'],rows:[['bits → bytes','÷ 8'],['bytes → KiB','÷ 1024'],['KiB → MiB','÷ 1024'],['bigger → smaller','multiply instead']]}, lines:[
      {w:'k',t:'Example: 3 MiB in bytes = 3 × 1024 × 1024 = 3,145,728 bytes.'}]},
    {k:'c', q:'Which is the largest unit?', o:[
      ['Mebibyte',0,'A gibibyte is 1024 mebibytes.'],
      ['Gibibyte',1,'Correct. Of these, gibibyte is the largest.'],
      ['Kibibyte',0,'A kibibyte is the smallest of these three.']]},
    {k:'r', points:['bit → nibble (4 bits) → byte (8 bits)','KiB, MiB, GiB, TiB: each × 1024','bits ÷ 8 = bytes; bytes ÷ 1024 = KiB','1 kB = 1000 bytes, but 1 KiB = 1024 bytes'],
      tip:'Some questions say “you do not need to do the calculation”. Then a correct expression, like 800 × 600 × 24 ÷ 8 ÷ 1024, gets the marks.'}
  ],
  design:{obj:'Use binary units of data and construct expressions to convert between them.', mis:['1 KiB = 1000 bytes','Dividing by 1024 to go from bits to bytes'], dec:['The kibi/kilo difference is linked to something students notice on their own devices']}
});

addLesson({
  id:'cs-compress', subject:'cs', topic:2, title:'Compression: lossless and lossy', emoji:'🗜️', mins:7,
  spec:'Topic 2: Data (compression)',
  terms:{
    'compression':'Reducing the size of a file so it takes less storage and transfers faster.',
    'lossless':'Compression that makes a file smaller without losing any data; the original can be rebuilt exactly.',
    'lossy':'Compression that permanently removes some data, usually details people won’t notice.',
    'run-length encoding':'A lossless method that replaces repeated values with a count and the value.'
  },
  steps:[
    {k:'p', cap:'Zara wants to email 50 holiday photos, but they’re too big.', vis:{t:'emoji',v:'📸📧🚫'}, lines:[
      {w:'k',t:'[[Compression]] makes files smaller, so they use less storage and transfer faster.'},
      {w:'z',t:'Faster uploads, less waiting. Yes please.'}]},
    {k:'p', cap:'Lossless compression', vis:{t:'cards',items:[['🔁','Rebuilt exactly','No data is lost'],['📄','Use it for','text, program files, spreadsheets']]}, lines:[
      {w:'k',t:'[[Lossless]] compression makes a file smaller without losing any data. The original can be rebuilt perfectly.'}]},
    {k:'p', cap:'Run-length encoding', vis:{t:'arr',rows:[{c:['W','W','W','W','B','B','B','W','W'],n:'9 values'},{c:['4','W','3','B','2','W'],o:[0,2,4],n:'6 values'}]}, lines:[
      {w:'k',t:'[[Run-length encoding]] replaces repeats with a count and the value. Long runs of the same value shrink a lot.', s:'Instead of writing W four times, write 4W.'},
      {w:'z',t:'But if nothing repeats, it doesn’t help at all.'}]},
    {k:'c', q:'What is AAAAABB using run-length encoding?', o:[
      ['5A 2B',1,'Correct: five As, then two Bs.'],
      ['A5 B2',0,'Close, but the count comes first in this method.'],
      ['7AB',0,'Each run needs its own count and value.']]},
    {k:'p', cap:'Lossy compression', vis:{t:'cards',items:[['✂️','Much smaller','Some data is removed for good'],['🎵','Use it for','photos, music, streaming video']]}, lines:[
      {w:'k',t:'[[Lossy]] compression permanently removes data people are unlikely to notice, like tiny colour differences or sounds we can’t hear.'},
      {w:'z',t:'So my streamed films are lossy. That’s why they load quickly.'}]},
    {k:'c', q:'Which file should be compressed with lossless compression?', o:[
      ['A film for streaming',0,'Lossy is fine for films: small losses aren’t noticed.'],
      ['A program file',1,'Correct. Losing even one bit could stop the program working.'],
      ['A song for a phone',0,'Lossy is usually fine for music.']]},
    {k:'r', points:['Compression reduces file size: less storage, faster transfer','Lossless: no data lost; original rebuilt exactly (text, programs)','Run-length encoding is a lossless method for repeated values','Lossy: data removed permanently; much smaller files (photos, music, video)'],
      tip:'When choosing, explain the consequence: “lossy would remove data, so the program would no longer run.”'}
  ],
  design:{obj:'Explain the need for compression and compare lossless and lossy methods.', mis:['Lossy compressed files can be restored to the original','Compression always makes files smaller'], dec:['Each type is linked to files students use every day']}
});
