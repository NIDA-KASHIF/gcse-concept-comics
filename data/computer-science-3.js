/* Computer Science 1CP2: Topic 6 (Problem solving with programming, Python 3) */

addLesson({
  id:'cs-py-vars', subject:'cs', topic:6, title:'Variables, data types and operators', emoji:'🐍', mins:9,
  spec:'Topic 6: Problem solving with programming',
  terms:{
    'variable':'A named location in memory that stores a value which can change while the program runs.',
    'constant':'A named value that does not change while the program runs. In Python, written in CAPITALS by convention.',
    'data type':'The kind of value stored, e.g. integer, real, string or Boolean.',
    'casting':'Converting a value from one data type to another, e.g. int("5").',
    'modulus':'The remainder after division. In Python: %.'
  },
  steps:[
    {k:'p', cap:'Zara starts coding her game.', vis:{t:'code',v:'player = "Zara"\nscore = 0\nprint(player, score)',out:'Zara 0'}, lines:[
      {w:'k',t:'A [[variable]] is a named place in memory that holds a value. The value can change as the program runs.', s:'A variable is a labelled box that holds a value.'}]},
    {k:'p', cap:'Data types', vis:{t:'table',head:['Type','Python','Example'],rows:[['Integer','int','42'],['Real','float','3.75'],['String','str','"hello"'],['Boolean','bool','True or False']]}, lines:[
      {w:'k',t:'Every value has a [[data type]]. The type decides what you can do with it.'},
      {w:'z',t:'So "42" in quotes is a string, but 42 is an integer.'}]},
    {k:'c', q:'What is the data type of `3.75`?', o:[
      ['Integer',0,'Integers are whole numbers. 3.75 has a decimal part.'],
      ['Real (float)',1,'Correct.'],
      ['String',0,'It would only be a string if it were in quotes: "3.75".']]},
    {k:'p', cap:'input() always gives a string', vis:{t:'code',v:'age = int(input("Age? "))\nprint(age + 1)',out:'Age? 14\n15',hl:[1]}, lines:[
      {w:'k',t:'Without `int()`, Python would try to add 1 to the text "14" and crash. Converting a type is called [[casting]]: `int()`, `float()`, `str()`.'}],
      tip:'In Paper 2, a missing int() around input() is one of the most common mistakes.'},
    {k:'p', cap:'Arithmetic operators (using 7 and 2)', vis:{t:'table',head:['Operator','Meaning','7 ? 2'],rows:[['+','add','9'],['-','subtract','5'],['*','multiply','14'],['/','divide','3.5'],['//','integer division','3'],['%','[[modulus]] (remainder)','1'],['**','to the power of','49']]}, lines:[
      {w:'z',t:'`//` keeps the whole number and `%` gives the remainder. 7 ÷ 2 = 3 remainder 1.'},
      {w:'k',t:'And `%` is handy for checking if a number is even: `n % 2 == 0`.'}]},
    {k:'p', cap:'Comparison and logical operators', vis:{t:'table',head:['Operator','Meaning'],rows:[['==','equal to'],['!=','not equal to'],['< >','less than, greater than'],['<= >=','less/greater than or equal to'],['and, or, not','combine conditions']]}, lines:[
      {w:'k',t:'Careful: `=` stores a value, but `==` compares two values.'}]},
    {k:'c', q:'What does `17 % 5` give?', o:[
      ['3',0,'That’s 17 // 5, the whole-number part.'],
      ['2',1,'Correct: 17 ÷ 5 = 3 remainder 2.'],
      ['3.4',0,'That’s 17 / 5.']]},
    {k:'p', cap:'Constants', vis:{t:'code',v:'VAT_RATE = 0.2   # a constant: never changed\nprice = 50\nprint(price * VAT_RATE)',out:'10.0'}, lines:[
      {w:'k',t:'A [[constant]] is a value that never changes while the program runs. Python programmers show this by writing the name in CAPITALS.'}]},
    {k:'r', points:['Variables store values that can change; constants don’t change','Data types: integer, real (float), string, Boolean','input() returns a string; cast with int(), float(), str()','Operators: + - * / // % **; comparisons == != < > <= >=','= assigns; == compares'],
      tip:'Use meaningful variable names, e.g. total_score, not x.'}
  ],
  design:{obj:'Use variables, constants, data types, casting and operators in Python.', mis:['= and == mean the same','input() returns a number'], dec:['Every rule is shown with code and its real output']}
});

addLesson({
  id:'cs-py-selection', subject:'cs', topic:6, title:'Selection: if, elif, else', emoji:'🔀', mins:8,
  spec:'Topic 6: Problem solving with programming',
  terms:{'selection':'Choosing which code to run depending on a condition.','condition':'An expression that is either True or False.','nested':'One structure placed inside another, e.g. an if inside an if.'},
  steps:[
    {k:'p', cap:'Zara’s game gives a grade at the end.', vis:{t:'code',v:'score = int(input("Score: "))\nif score >= 70:\n    print("Distinction")\nelif score >= 50:\n    print("Pass")\nelse:\n    print("Try again")',out:'Score: 55\nPass'}, lines:[
      {w:'k',t:'[[Selection]] lets a program choose. Python checks each [[condition]] from the top and runs the **first** block that is True.'}]},
    {k:'p', cap:'Colons and indentation matter', vis:{t:'code',v:'if score >= 70:      # colon at the end\n    print("Yes")     # indented 4 spaces\nprint("Always runs") # not indented',hl:[1,2]}, lines:[
      {w:'k',t:'The indented lines belong to the if. Forget the colon or the indent and Python gives an error.'},
      {w:'z',t:'So the indentation isn’t just neatness, it changes what the code does.'}]},
    {k:'c', q:'In the grade program, `score` is 85. What is printed?', o:[
      ['Distinction',1,'Correct. 85 >= 70 is True, so that branch runs and the rest are skipped.'],
      ['Distinction and Pass',0,'Only the first True branch runs, even though 85 >= 50 is also True.'],
      ['Pass',0,'Python checks 85 >= 70 first, which is True.']]},
    {k:'p', cap:'Combining conditions', vis:{t:'code',v:'age = 15\nhas_ticket = True\nif age >= 12 and has_ticket:\n    print("Enjoy the film")\nelse:\n    print("Sorry")',out:'Enjoy the film'}, lines:[
      {w:'k',t:'Use `and`, `or` and `not` to combine conditions, exactly like the truth tables from Topic 1.'}]},
    {k:'p', cap:'Nested if', vis:{t:'code',v:'member = True\nage = 16\nif member:\n    if age < 18:\n        print("Junior member")\n    else:\n        print("Adult member")\nelse:\n    print("Not a member")',out:'Junior member'}, lines:[
      {w:'k',t:'A [[nested]] if is an if inside another if. The inner one is only checked if the outer one is True.'}]},
    {k:'c', q:'Zara wrote this. What is printed when score is 90?\n`if score >= 50: print("Pass")` then `elif score >= 70: print("Distinction")`', o:[
      ['Distinction',0,'Python never reaches the elif: 90 >= 50 is already True.'],
      ['Pass',1,'Correct, and that’s a logic error! Put the highest grade first.'],
      ['Nothing',0,'The first condition is True, so “Pass” is printed.']]},
    {k:'r', points:['if / elif / else: the first True branch runs, the rest are skipped','Every if, elif and else line ends with a colon','Indented code belongs to the branch','Combine conditions with and, or, not','Order matters: check the most specific condition first'],
      tip:'Test every branch of your selection with at least one input.'}
  ],
  design:{obj:'Write and trace selection statements in Python, including nested and combined conditions.', mis:['All True branches run','Indentation is only for appearance'], dec:['The final checkpoint is a real bug students make with elif order']}
});

addLesson({
  id:'cs-py-loops', subject:'cs', topic:6, title:'Iteration: for and while loops', emoji:'🔁', mins:9,
  spec:'Topic 6: Problem solving with programming',
  terms:{'count-controlled loop':'A loop that repeats a set number of times (a for loop).','condition-controlled loop':'A loop that repeats while a condition is True (a while loop).','running total':'A variable that is added to each time round a loop.'},
  steps:[
    {k:'p', cap:'Zara wants to print 1 to 5.', vis:{t:'code',v:'for i in range(1, 6):\n    print(i)',out:'1\n2\n3\n4\n5'}, lines:[
      {w:'k',t:'A for loop is a [[count-controlled loop]]: it repeats a set number of times. `range(1, 6)` counts from 1 up to, **but not including**, 6.'}]},
    {k:'p', cap:'range() in action', vis:{t:'table',head:['Code','Gives'],rows:[['range(5)','0 1 2 3 4'],['range(2, 6)','2 3 4 5'],['range(0, 10, 2)','0 2 4 6 8'],['range(5, 0, -1)','5 4 3 2 1']]}, lines:[
      {w:'z',t:'Start, stop, step. And the stop number is never included.'}]},
    {k:'c', q:'How many times does `for i in range(3, 8):` run?', o:[
      ['8',0,'range doesn’t start at 0 here, and the stop value isn’t included.'],
      ['5',1,'Correct: 3, 4, 5, 6, 7.'],
      ['6',0,'The stop value 8 isn’t included, so it’s 3 to 7.']]},
    {k:'p', cap:'A while loop', vis:{t:'code',v:'password = ""\nwhile password != "open":\n    password = input("Password: ")\nprint("Welcome!")',out:'Password: hello\nPassword: open\nWelcome!'}, lines:[
      {w:'k',t:'A while loop is a [[condition-controlled loop]]: it keeps going while its condition is True. Use it when you don’t know how many repeats you’ll need.'}]},
    {k:'p', cap:'A running total', vis:{t:'code',v:'total = 0\nfor n in [4, 7, 2]:\n    total = total + n\nprint(total)',out:'13'}, lines:[
      {w:'k',t:'Start a [[running total]] at 0 before the loop, then add to it each time round.'},
      {w:'z',t:'And a for loop can go straight through a list. No range needed.'}]},
    {k:'p', cap:'The loop that never ends', vis:{t:'code',v:'count = 1\nwhile count <= 3:\n    print(count)\n    # forgot: count = count + 1',hl:[4]}, lines:[
      {w:'k',t:'If the condition never becomes False, the loop runs for ever. Always change the loop variable inside a while loop.'}]},
    {k:'c', q:'A user keeps guessing a number until they get it right. Which loop fits best?', o:[
      ['A for loop',0,'A for loop needs to know how many times to repeat.'],
      ['A while loop',1,'Correct. You don’t know how many guesses it will take.'],
      ['No loop',0,'The guessing must repeat, so a loop is needed.']]},
    {k:'r', points:['for: count-controlled; repeats a set number of times','range(start, stop, step): stop is not included','while: condition-controlled; repeats while True','Running totals start at 0 before the loop','Change the condition inside a while loop or it never ends'],
      tip:'Trace loops with a trace table to check how many times they run.'}
  ],
  design:{obj:'Use count- and condition-controlled loops in Python, including running totals.', mis:['range(1, 5) includes 5','while loops always stop by themselves'], dec:['The range table lets students predict before they run code']}
});

addLesson({
  id:'cs-py-lists', subject:'cs', topic:6, title:'Lists and 2D lists', emoji:'📋', mins:8,
  spec:'Topic 6: Problem solving with programming (data structures)',
  terms:{'list':'A data structure that stores many values under one name, in order.','index':'The position of an item in a list or string. Python starts counting at 0.','2d list':'A list of lists, used like a table with rows and columns.'},
  steps:[
    {k:'p', cap:'Zara needs to store lots of scores.', vis:{t:'code',v:'scores = [12, 45, 33]\nprint(scores[0])\nprint(scores[2])\nprint(len(scores))',out:'12\n33\n3'}, lines:[
      {w:'k',t:'A [[list]] stores many values under one name. Each item has an [[index]], and indexes start at **0**.', s:'A list keeps many values together. The first one is number 0, not 1.'}]},
    {k:'p', cap:'Changing a list', vis:{t:'code',v:'scores = [12, 45, 33]\nscores[1] = 50\nscores.append(27)\nprint(scores)',out:'[12, 50, 33, 27]'}, lines:[
      {w:'k',t:'Change an item using its index. `append()` adds an item to the end.'}]},
    {k:'c', q:'`names = ["Ali", "Bea", "Cy"]`. What is `names[1]`?', o:[
      ['"Ali"',0,'"Ali" is at index 0.'],
      ['"Bea"',1,'Correct. Indexes start at 0, so index 1 is the second item.'],
      ['An error',0,'Index 1 exists; the indexes here are 0, 1 and 2.']]},
    {k:'p', cap:'Looping through a list', vis:{t:'code',v:'names = ["Ali", "Bea", "Cy"]\nfor i in range(len(names)):\n    print(i, names[i])',out:'0 Ali\n1 Bea\n2 Cy'}, lines:[
      {w:'z',t:'`range(len(names))` gives 0, 1, 2. Exactly the indexes I need!'}]},
    {k:'p', cap:'2D lists: a table in code', vis:{t:'code',v:'grid = [[1, 2, 3],\n        [4, 5, 6]]\nprint(grid[1][0])',out:'4'}, lines:[
      {w:'k',t:'A [[2D list]] is a list of lists, like rows in a table. Use `grid[row][column]`.'},
      {w:'z',t:'Row 1 is [4, 5, 6], and column 0 of that is 4.'}]},
    {k:'c', q:'Using the same grid, what is `grid[0][2]`?', o:[
      ['3',1,'Correct: row 0 is [1, 2, 3], and index 2 is 3.'],
      ['4',0,'It’s grid[row][column], so row 0 comes first.'],
      ['6',0,'6 is grid[1][2].']]},
    {k:'p', cap:'Index out of range', vis:{t:'code',v:'scores = [12, 45, 33]\nprint(scores[3])',out:'IndexError: list index out of range'}, lines:[
      {w:'k',t:'With 3 items, the last index is 2. Asking for index 3 crashes the program.'}]},
    {k:'r', points:['Lists store many values under one name','Indexes start at 0; the last index is len(list) − 1','append() adds to the end','Loop with for item in list, or for i in range(len(list))','2D lists: grid[row][column]'],
      tip:'Off-by-one errors are common. Check the first and last index of every loop.'}
  ],
  design:{obj:'Create, access, change and loop through 1D and 2D lists.', mis:['Indexes start at 1','grid[column][row] order'], dec:['The error panel shows exactly what Python prints, so students recognise it']}
});

addLesson({
  id:'cs-py-strings', subject:'cs', topic:6, title:'Working with strings', emoji:'🧵', mins:8,
  spec:'Topic 6: Problem solving with programming (string handling)',
  terms:{'string':'A sequence of characters, written in quotes.','slicing':'Taking part of a string or list using [start:end].','concatenation':'Joining strings together with +.'},
  steps:[
    {k:'p', cap:'Strings are like lists of characters', vis:{t:'code',v:'word = "Python"\nprint(len(word))\nprint(word[0])\nprint(word[-1])',out:'6\nP\nn'}, lines:[
      {w:'k',t:'A [[string]] is a sequence of characters. Indexes start at 0, and -1 means the last character.'}]},
    {k:'p', cap:'Slicing', vis:{t:'code',v:'word = "Python"\nprint(word[0:3])\nprint(word[2:])',out:'Pyt\nthon'}, lines:[
      {w:'k',t:'[[Slicing]] takes part of a string: `[start:end]`. The end index is **not** included. Leave it out to go to the end.'}]},
    {k:'c', q:'What is `"Computer"[1:4]`?', o:[
      ['"Comp"',0,'Index 0 is C. The slice starts at index 1.'],
      ['"omp"',1,'Correct: indexes 1, 2 and 3.'],
      ['"ompu"',0,'The end index 4 isn’t included.']]},
    {k:'p', cap:'Useful string tools', vis:{t:'table',head:['Code','Result'],rows:[['"hi".upper()','"HI"'],['"Hi".lower()','"hi"'],['"2024".isdigit()','True'],['"7a".isdigit()','False'],['"a" in "cat"','True']]}, lines:[
      {w:'z',t:'`isdigit()` would be great for checking someone typed only numbers.'}]},
    {k:'p', cap:'Joining strings', vis:{t:'code',v:'name = "Zara"\nage = 15\nprint("Hi " + name + ", you are " + str(age))',out:'Hi Zara, you are 15'}, lines:[
      {w:'k',t:'Joining strings with + is [[concatenation]]. Numbers must be cast with `str()` first.'}]},
    {k:'p', cap:'Looping over characters', vis:{t:'code',v:'vowels = 0\nfor ch in "banana":\n    if ch in "aeiou":\n        vowels = vowels + 1\nprint(vowels)',out:'3'}, lines:[
      {w:'k',t:'A for loop can go through a string one character at a time.'}]},
    {k:'c', q:'What does `"Hi" + str(5)` give?', o:[
      ['"Hi5"',1,'Correct. str(5) is "5", and + joins the strings.'],
      ['An error',0,'str() converts 5 to "5" first, so there is no error.'],
      ['"Hi 5"',0,'Concatenation doesn’t add spaces.']]},
    {k:'r', points:['Strings are indexed from 0; -1 is the last character','Slicing [start:end] excludes the end index','upper(), lower(), isdigit(), in','Concatenate with +; cast numbers with str()','Loop through characters with for'],
      tip:'Check your slices on paper by numbering every character from 0.'}
  ],
  design:{obj:'Manipulate strings in Python using indexing, slicing, methods and concatenation.', mis:['Slices include the end index','You can + a string and a number'], dec:['Strings are introduced as lists of characters to reuse prior learning']}
});

addLesson({
  id:'cs-py-subs', subject:'cs', topic:6, title:'Subprograms: functions and procedures', emoji:'🧰', mins:9,
  spec:'Topic 6: Problem solving with programming (subprograms)',
  terms:{
    'subprogram':'A named block of code that does one task and can be called many times.',
    'procedure':'A subprogram that carries out a task but does not return a value.',
    'function':'A subprogram that returns a value.',
    'parameter':'A variable in a subprogram’s definition that receives a value when it is called.',
    'local variable':'A variable created inside a subprogram; it only exists while that subprogram runs.',
    'global variable':'A variable created outside all subprograms, which can be used anywhere in the program.'
  },
  steps:[
    {k:'p', cap:'Zara keeps copying the same lines of code.', vis:{t:'emoji',v:'📋📋📋😩'}, lines:[
      {w:'k',t:'Put them in a [[subprogram]]: write the code once, then call it whenever you need it.'}]},
    {k:'p', cap:'A procedure', vis:{t:'code',v:'def greet(name):\n    print("Hello, " + name + "!")\n\ngreet("Zara")\ngreet("Kip")',out:'Hello, Zara!\nHello, Kip!'}, lines:[
      {w:'k',t:'A [[procedure]] does a job but doesn’t send a value back. `name` is a [[parameter]]: it receives the value passed in.'}]},
    {k:'p', cap:'A function returns a value', vis:{t:'code',v:'def area(width, height):\n    return width * height\n\na = area(4, 5)\nprint(a)',out:'20',hl:[2]}, lines:[
      {w:'k',t:'A [[function]] sends a value back with `return`, so you can store it or use it.'}]},
    {k:'c', q:'What is the difference between a function and a procedure?', o:[
      ['A function returns a value; a procedure does not',1,'Correct.'],
      ['A procedure has parameters; a function does not',0,'Both can have parameters.'],
      ['There is no difference',0,'The key difference is whether a value is returned.']]},
    {k:'p', cap:'Local and global variables', vis:{t:'code',v:'def add_bonus(score):\n    bonus = 10\n    return score + bonus\n\nprint(add_bonus(5))\nprint(bonus)',out:'15\nNameError: name \'bonus\' is not defined',hl:[6]}, lines:[
      {w:'k',t:'`bonus` is a [[local variable]]: it only exists inside the function. A [[global variable]] is created outside all subprograms.', s:'Variables made inside a function stay inside it.'},
      {w:'z',t:'So local variables can’t clash with names in the rest of my program. Handy.'}]},
    {k:'p', cap:'Built-in subprograms', vis:{t:'code',v:'import random\ndice = random.randint(1, 6)\nprint(dice)',out:'4   (any whole number from 1 to 6)'}, lines:[
      {w:'k',t:'Python has ready-made subprograms too, like `len()`, `print()` and `random.randint()`.'}]},
    {k:'p', cap:'Why use subprograms?', vis:{t:'cards',items:[['♻️','Reuse','write once, call many times'],['🧪','Testing','test each part on its own'],['📖','Readability','a good name explains the code'],['👥','Teamwork','share the work out']]}, lines:[
      {w:'z',t:'It’s decomposition again, but in code!'}]},
    {k:'c', q:'Why does `print(bonus)` cause an error in the example?', o:[
      ['bonus is a local variable that only exists inside the function',1,'Correct.'],
      ['bonus is a string',0,'It is an integer, and printing integers is fine.'],
      ['print() cannot be used after a function',0,'print() can be used anywhere.']]},
    {k:'r', points:['Subprograms: named blocks of reusable code','Procedure: no return value; function: returns a value','Parameters receive values when the subprogram is called','Local variables exist only inside their subprogram; global variables exist everywhere','Benefits: reuse, testing, readability, teamwork'],
      tip:'Prefer local variables and parameters over global variables: they make code easier to test and debug.'}
  ],
  design:{obj:'Write procedures and functions with parameters and explain local and global scope.', mis:['A procedure and a function are the same','Variables in a function can be used anywhere'], dec:['Scope is shown through a real error message']}
});

addLesson({
  id:'cs-py-files', subject:'cs', topic:6, title:'Files and validation', emoji:'📁', mins:9,
  spec:'Topic 6: Problem solving with programming (files and validation)',
  terms:{'validation':'Checking that input data is sensible and follows rules before it is used.','range check':'Validation that checks a value is between set limits.','length check':'Validation that checks the number of characters.','presence check':'Validation that checks something has been entered.'},
  steps:[
    {k:'p', cap:'Zara wants high scores saved after the game closes.', vis:{t:'emoji',v:'🏆💾'}, lines:[
      {w:'k',t:'Variables disappear when a program ends. To keep data, write it to a file.'}]},
    {k:'p', cap:'Writing to a file', vis:{t:'code',v:'file = open("scores.txt", "w")\nfile.write("Zara,120\\n")\nfile.write("Kip,95\\n")\nfile.close()'}, lines:[
      {w:'k',t:'`"w"` writes a new file (replacing any old one), `"a"` appends to the end, and `"r"` reads. `\\n` starts a new line.'}]},
    {k:'p', cap:'Reading a comma-separated file', vis:{t:'code',v:'file = open("scores.txt", "r")\nfor line in file:\n    parts = line.strip().split(",")\n    print(parts[0], "scored", parts[1])\nfile.close()',out:'Zara scored 120\nKip scored 95'}, lines:[
      {w:'k',t:'Each line arrives as a string. `strip()` removes the newline, and `split(",")` turns "Zara,120" into the list ["Zara", "120"].'}]},
    {k:'c', q:'Which mode adds new lines to the end of an existing file?', o:[
      ['"w"',0,'"w" replaces the whole file.'],
      ['"a"',1,'Correct: a for append.'],
      ['"r"',0,'"r" only reads the file.']]},
    {k:'p', cap:'Validation checks', vis:{t:'table',head:['Check','Makes sure that…'],rows:[['[[Presence check]]','something has been entered'],['[[Length check]]','e.g. a password has at least 8 characters'],['[[Range check]]','a number is between limits, e.g. 1–10'],['Type check','data is the right type, e.g. digits only']]}, lines:[
      {w:'k',t:'[[Validation]] checks input is sensible before the program uses it.'}]},
    {k:'p', cap:'A range check in Python', vis:{t:'code',v:'rating = int(input("Rate 1-10: "))\nwhile rating < 1 or rating > 10:\n    print("Must be between 1 and 10")\n    rating = int(input("Rate 1-10: "))\nprint("Thanks!")',out:'Rate 1-10: 15\nMust be between 1 and 10\nRate 1-10: 8\nThanks!'}, lines:[
      {w:'z',t:'The while loop keeps asking until the input is valid.'},
      {w:'k',t:'But validation can only check data is **reasonable**, not that it is **true**. 8 might still not be the user’s real opinion!'}]},
    {k:'c', q:'A password must be at least 8 characters long. Which check is this?', o:[
      ['Range check',0,'A range check compares a number against limits.'],
      ['Length check',1,'Correct. It counts the characters.'],
      ['Presence check',0,'A presence check only makes sure something was entered.']]},
    {k:'r', points:['open() with "r", "w" or "a"; always close() the file','"w" overwrites; "a" appends','strip() and split(",") help read comma-separated lines','Validation: presence, length, range and type checks','A while loop can repeat input until it is valid'],
      tip:'Validation can’t prove data is correct, only that it is sensible. Say this in “limitations” questions.'}
  ],
  design:{obj:'Read and write text files and validate user input in Python.', mis:['"w" adds to the end of a file','Validation proves data is correct'], dec:['Uses one scores file for both writing and reading']}
});

addLesson({
  id:'cs-py-testing', subject:'cs', topic:6, title:'Errors and testing', emoji:'🐞', mins:8,
  spec:'Topic 6: Problem solving with programming (testing)',
  terms:{
    'syntax error':'An error that breaks the rules of the language, so the program cannot run.',
    'logic error':'An error where the program runs but gives the wrong result.',
    'runtime error':'An error that happens while the program is running and makes it crash.',
    'normal data':'Typical, valid data the program should accept.',
    'boundary data':'Valid data at the very edge of the allowed range.',
    'erroneous data':'Invalid data the program should reject.'
  },
  steps:[
    {k:'p', cap:'Zara’s program won’t even start.', vis:{t:'code',v:'print("Hello"',out:'SyntaxError: \'(\' was never closed'}, lines:[
      {w:'k',t:'A [[syntax error]] breaks the rules of the language, like a missing bracket or colon. The program can’t run at all.'}]},
    {k:'p', cap:'It runs… but the answer is wrong', vis:{t:'code',v:'average = 10 + 20 / 2\nprint(average)',out:'20.0'}, lines:[
      {w:'k',t:'A [[logic error]]: the program runs but gives the wrong result. Division happens first. It should be `(10 + 20) / 2`, which is 15.'},
      {w:'z',t:'These are sneaky. Python doesn’t warn you!'}]},
    {k:'p', cap:'It crashes halfway', vis:{t:'code',v:'nums = [3, 6]\nprint(nums[2])',out:'IndexError: list index out of range'}, lines:[
      {w:'k',t:'A [[runtime error]] happens while the program runs, like an index that doesn’t exist or dividing by zero.'}]},
    {k:'c', q:'A program calculates a rectangle’s area as `width + height`. It runs, but the answer is wrong. What type of error is this?', o:[
      ['Syntax error',0,'The program runs, so there is no syntax error.'],
      ['Logic error',1,'Correct. It should be width * height.'],
      ['Runtime error',0,'Nothing crashes; it just gives the wrong answer.']]},
    {k:'p', cap:'Choosing test data (input must be 1–10)', vis:{t:'table',head:['Type','Example','Should be…'],rows:[['[[Normal data]]','5','accepted'],['[[Boundary data]]','1 and 10','accepted'],['[[Erroneous data]]','15, -3, "ten"','rejected']]}, lines:[
      {w:'k',t:'Test with typical values, the edges of the range, and invalid values.'},
      {w:'z',t:'The edges are where mistakes like `<` instead of `<=` show up.'}],
      tip:'Also test values just outside the range, like 0 and 11. They should be rejected.'},
    {k:'c', q:'Valid input is 1 to 100. Which value is boundary data?', o:[
      ['50',0,'50 is normal data: a typical valid value.'],
      ['100',1,'Correct. It is valid and at the very edge of the range.'],
      ['"abc"',0,'"abc" is erroneous data.']]},
    {k:'p', cap:'A test plan', vis:{t:'table',head:['Test','Data','Expected result'],rows:[['valid rating','5','accepted'],['top boundary','10','accepted'],['too high','15','error message, asks again'],['wrong type','"ten"','error message, asks again']]}, lines:[
      {w:'k',t:'A test plan lists what you will test, the data and the expected result, before you run anything.'}]},
    {k:'r', points:['Syntax errors stop the program running','Logic errors give wrong results without crashing','Runtime errors crash the program while it runs','Test data: normal, boundary, erroneous','Plan tests with data and expected results'],
      tip:'In Paper 2, read Python’s error message: it tells you the type of error and the line number.'}
  ],
  design:{obj:'Identify syntax, logic and runtime errors and choose suitable test data.', mis:['If code runs, it is correct','Boundary data is invalid data'], dec:['Each error type is shown with the real message Python prints']}
});
