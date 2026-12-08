// Topic 1: Computational thinking (1CP2). Teaching notes and assessment items per specification statement.
// Item kinds: mcq, ans (short exact answer), write (self-marked against mark points), predict (Python output),
// bug (find the faulty line), code (write Python, auto-tested), gen (generated).
// lvl: 1 Beginner, 2 Basic application, 3 Intermediate, 4 Exam standard, 5 Grade 8-9 challenge.
window.C = window.C || {};
Object.assign(window.C, {
"1.1.1": { t: "Decomposition and abstraction",
learn: `## Decomposition

**Decomposition** means breaking a problem into smaller sub-problems that are each easier to understand, solve and test.

Benefits:
- Each part can be written and **tested separately** (modular testing).
- Parts can be shared between **a team** working at the same time.
- Sub-problems often become **subprograms** that can be **reused**.
- Errors are easier to locate.

Example: a quiz game decomposes into: load questions from a file; ask a question; check the answer; update score; show results. Each becomes a function.

In Paper 2 the 20-mark final task rewards decomposition: plan the parts (read data, process, output) before coding.

## Abstraction

**Abstraction** means removing or hiding unnecessary detail so you can focus on what matters for the problem.

Examples:
- A **map** of a train network shows stations and connections but not exact distances or buildings.
- A **game** of dice only needs a random number 1-6, not the dice's size, colour or the physics of rolling.
- A **simulation** of traffic models cars as moving objects with speed and position, ignoring their colour or make.

Abstraction in programming:
- A **subprogram** or **library** hides how something works: you call \`random.randint(1, 6)\` without knowing the algorithm inside. This lets you use it without understanding it, and reuse tested code.
- Variables represent real-world quantities.

Good models keep the **relevant** details: a model with missing or inaccurate data gives unreliable results.

## Analysing problems: inputs, outputs, processing, initialisation

Before designing a solution, identify:
- **Inputs**: data that comes into the system (typed, read from a file, from a sensor).
- **Outputs**: results produced (displayed, printed, written to a file, sent to an actuator).
- **Processing**: the calculations and decisions that turn inputs into outputs.
- **Initialisation**: the starting values variables need (e.g. total = 0, highest = first item, count = 0).

Then list the **requirements** precisely, e.g. "Must reject heights outside 1-100", "Must display the area to 2 decimal places".

Be specific. "Getting tax" is too vague for a process. Say "net = gross - gross × TAX_RATE".`,
tip: `Decomposition = breaking a problem into smaller sub-problems; abstraction = removing unnecessary detail. In the  6-mark question, answers that only defined the terms stayed in Level 1: give the benefits, and an example from the scenario or code for the top level.`,
items: [
 {"k":"mcq","lvl":1,"q":"What is decomposition?","o":["Removing unnecessary detail","Breaking a problem into smaller sub-problems","Converting code to machine code","Testing with boundary data"],"a":1,"mis":{"0":"That is abstraction."}},
 {"k":"write","lvl":3,"marks":2,"q":"Give two benefits of decomposing a large programming problem.","pts":["Sub-problems are easier to solve / test / debug individually","Different programmers can work on different parts at the same time / parts can be reused as subprograms"],"model":"Each part is simpler to test; a team can share the work."},
 {"k":"write","lvl":4,"marks":3,"q":"Decompose a program that reads exam marks from a file and prints each student's grade and the class average into at least three sub-problems.","pts":["Read the marks from the file (into a list/2D array)","Calculate a grade for each mark (using boundaries)","Calculate the average / output grades and average"],"model":"1 read file into array; 2 grade each mark; 3 calculate average; 4 display results."},
 {"k":"mcq","lvl":1,"q":"What is abstraction?","o":["Breaking a problem down","Removing unnecessary detail to focus on what is important","Writing code in a library","Testing with extreme data"],"a":1},
 {"k":"write","lvl":4,"marks":2,"q":"Explain how the use of a subprogram library is an example of abstraction.","pts":["The details of how the library subprogram works are hidden","so the programmer only needs to know what it does / its parameters and return value to use it"],"model":"The library hides its implementation; the programmer just calls it with the right parameters."},
 {"k":"write","lvl":3,"marks":2,"q":"A city's train map shows stations as dots and lines as straight coloured lines. Explain why this is an abstraction.","pts":["It removes unnecessary detail (true distances, curves, streets, buildings)","keeping only what travellers need: stations and connections"],"model":"It hides real geography and keeps only stations and the connections between them."},
 {"k":"write","lvl":2,"marks":3,"q":"A bank statement program shows Date, Description, Debit, Credit and Balance columns. Identify one input, one process and one output used to produce the Balance column.","pts":["Input: the debit or credit amount (or description)","Process: balance + credit or balance - debit","Output: the new balance"],"model":"Input: credit amount. Process: balance = balance + credit − debit. Output: balance."},
 {"k":"mcq","lvl":2,"q":"A program finds the highest temperature in a list. What is a sensible initialisation?","o":["highest = 0 always","highest = the first temperature in the list","highest = 100","No initialisation is needed"],"a":1,"why":"Starting with the first item works even if all temperatures are negative; 0 would fail then."},
 {"k":"write","lvl":3,"marks":2,"q":"A robot bee moves on a grid. The user enters a direction and a number of steps. Give two requirements with an example of each.","pts":["Enter the direction the bee will face (e.g. North)","Enter how many steps the bee moves (e.g. 3) / output: the bee's new position"],"model":"Input direction e.g. 'East'; input steps e.g. 4."}
]},
"1.1.2": { t: "Why use subprograms?",
learn: `A **subprogram** is a named block of code that performs a specific task and can be called from elsewhere.

Benefits:
- **Reuse**: write once, call many times; less duplicated code.
- **Decomposition**: break a big problem into manageable parts.
- **Testing/debugging**: each subprogram can be tested on its own.
- **Team work**: different people write different subprograms.
- **Readability**: a good name explains what the code does.

**Pre-existing subprograms**: built-in (\`print\`, \`len\`, \`int\`, \`input\`, \`round\`, \`max\`) and library (\`import random\` then \`random.randint(1, 6)\`; \`import math\` then \`math.sqrt(16)\`).

Benefits of **subprogram libraries**: already written and **tested**, so they save development time and are less likely to contain errors; the programmer only needs to know how to call them (abstraction).
\`\`\`python
import random
roll = random.randint(1, 6)     # 1 to 6 inclusive
\`\`\``,
tip: `Qualify the benefit: 'easier to test and debug, because each subprogram can be tested on its own'. An unqualified 'easier' or 'quicker' did not score.`,
items: [
 {"k":"write","lvl":2,"marks":2,"q":"Give two reasons to use subprogram libraries when developing code.","pts":["Code is already written so saves development time","Code is already tested so less likely to contain errors / reliable"],"model":"They save time and have already been tested."},
 {"k":"mcq","lvl":2,"q":"Which call gives a random whole number from 1 to 6 inclusive?","o":["random.randint(0, 6)","random.randint(1, 6)","random.random(6)","random.randint(1, 7)"],"a":1},
 {"k":"ans","lvl":2,"q":"Name a built-in Python subprogram that returns the number of items in a list.","a":["len","len()"]},
 {"k":"write","lvl":3,"marks":2,"q":"Give two benefits of using subprograms when writing a large program.","pts":["Code can be reused / called many times without rewriting it","Easier to test/debug: each subprogram can be tested on its own","Different programmers can work on different subprograms at the same time","The main program is shorter and easier to read/maintain"],"model":"The same subprogram can be called many times instead of repeating code, and each subprogram can be tested separately, making errors easier to find."},
 {"k":"mcq","lvl":2,"q":"Which is a benefit of using a library subprogram such as random.randint()?","o":["It runs without being imported","The programmer does not need to know how it works inside, only what it needs and returns","It always runs faster than any other code","It stops all runtime errors"],"a":1,"why":"Library subprograms are already written and tested; you only need the interface (name, parameters, return value). This is abstraction."}
]},
"1.2.1": { t: "Following and writing algorithms",
learn: `An **algorithm** is a precise sequence of steps that solves a problem. It must be unambiguous and must finish.

### The three ways 1CP2 shows algorithms
- **Flowcharts** using the symbols in Appendix 2 of the specification (below).
- **Pseudocode**. In this GCSE it is **informal English**: there is no fixed Pearson command set and no strict syntax. Write it clearly and keep the logic exact.
- **Program code** in Python, as described in the Programming Language Subset (PLS).

Paper 1 can show you any of these and ask what the algorithm does, what it outputs, or what is wrong with it. You may also have to write an algorithm in any of the three forms. In Paper 2 you turn flowcharts and pseudocode into working Python.

### The building blocks
- **Sequence**: steps run one after another.
- **Selection**: a decision picks which steps run (\`if\`, \`elif\`, \`else\`).
- **Repetition, count-controlled**: repeat a set number of times (\`for i in range(5):\`).
- **Repetition, condition-controlled**: repeat while a condition is true (\`while total < 100:\`).
- **Iteration over every item in a data structure**: \`for name in names:\`.
- **Input, processing, output**: get data in, work on it, show the result.

### Flowchart symbols (Appendix 2)
- **Terminator** (rounded rectangle): Start / Stop.
- **Process** (rectangle): e.g. total = total + mark.
- **Decision** (diamond): a yes/no question with **two labelled exits**.
- **Input/output** (parallelogram): e.g. Input mark, Output total.
- **Pre-defined subprogram** (rectangle with double lines at each side): a subprogram defined somewhere else.
- **Flow line** (arrow): shows the order of the steps.

### One algorithm, three ways
Pseudocode (informal):
\`\`\`
set total to 0
repeat 5 times
    input a mark
    add the mark to total
if total is at least 250 output "Pass" otherwise output "Fail"
\`\`\`
Python:
\`\`\`
total = 0
for count in range(5):
    mark = int(input("Mark: "))
    total = total + mark
if total >= 250:
    print("Pass")
else:
    print("Fail")
\`\`\`

### Patterns you will see again and again
- **Running total**: \`total = total + x\` inside a loop.
- **Counting**: \`count = count + 1\` inside an \`if\`.
- **Finding the largest**: \`if x > highest: highest = x\`.
- **Repeat until valid**: ask once, then \`while\` the answer is wrong, ask again.

Python has no REPEAT ... UNTIL loop, and the PLS lists only \`while\` and \`for\`. Code "repeat until X" as \`while not X:\`.`,
tip: `If a question asks for a flowchart, draw one: every decision needs exactly two labelled exits (Yes/No) and every path must reach Stop. When choosing how to present an algorithm, tie the reason to the reader: 'a flowchart is visual, so someone who cannot program can follow the logic'.`,
items: [
 {"k":"mcq","lvl":1,"q":"Which flowchart symbol is used for a decision?","o":["Rectangle","Diamond","Parallelogram","Rounded rectangle"],"a":1,"why":"Decisions are diamonds with two labelled exits (Yes/No)."},
 {"k":"mcq","lvl":1,"q":"Which flowchart symbol represents input or output?","o":["Parallelogram","Diamond","Rectangle","Double-sided rectangle"],"a":0,"why":"Input/output uses a parallelogram. A double-sided rectangle is a subprocess."},
 {"k":"write","lvl":2,"marks":1,"q":"State what is meant by the term 'algorithm'.","pts":["A precise sequence of steps / set of instructions to solve a problem or complete a task"],"model":"A sequence of precise steps that solves a problem."},
 {"k":"write","lvl":4,"marks":2,"q":"A manager with no programming knowledge must check the logic of an algorithm. Identify the most suitable way to express the algorithm and justify your choice.","pts":["Flowchart (method)","It is visual / shows the flow of control graphically, so a non-programmer can follow it without knowing code syntax (justification)"],"model":"Flowchart, because it is a visual representation that someone without programming knowledge can follow."},
 {"k":"mcq","lvl":1,"q":"Which construct repeats a set of instructions?","o":["Sequence","Selection","Iteration","Abstraction"],"a":2,"why":"Iteration means repetition (loops)."},
 {"k":"mcq","lvl":2,"q":"Which loop might run its body zero times?","o":["A while loop whose condition is False at the start","for i in range(3):","for letter in 'cat':","None: every loop runs at least once"],"a":0,"why":"A while loop checks its condition before each pass. If it is False the first time, the body never runs."},
 {"k":"predict","lvl":2,"q":"What does this program display?","code":"n = 0\nfor i in range(1, 5):\n    n = n + i\nprint(n)","a":"10","why":"range(1, 5) gives 1, 2, 3, 4. 1 + 2 + 3 + 4 = 10."},
 {"k":"code","lvl":3,"q":"Write a program that asks for 5 marks (integers) one at a time, then prints the total and then 'Pass' if the total is at least 250, otherwise 'Fail'.","start":"# Total of five marks\n","tests":[{"in":["50","50","50","50","50"],"out":["250","Pass"]},{"in":["10","20","30","40","49"],"out":["149","Fail"]}],"sol":"total = 0\nfor i in range(5):\n    mark = int(input('Mark: '))\n    total = total + mark\nprint(total)\nif total >= 250:\n    print('Pass')\nelse:\n    print('Fail')"},
 {"k":"write","lvl":4,"marks":6,"q":"Draw a flowchart (describe it in words if you are on your phone) for an algorithm that: takes a number as input; repeats until the number entered is 0; outputs 'even' or 'odd' for each non-zero number; outputs the count of numbers entered when 0 is entered.","pts":["Start and an input of a number","Decision testing number = 0 (or ≠ 0) with labelled Yes/No exits","Decision using % 2 (remainder after dividing by 2) to test even/odd with labelled exits","Outputs 'even' and 'odd' on the correct branches","A count initialised to 0 and incremented for each non-zero number, output at the end","Loop back to input; every path reaches Stop and all symbols are correctly connected with arrows"],"model":"START → count = 0 → INPUT n → n = 0? Yes → OUTPUT count → STOP. No → n MOD 2 = 0? Yes → OUTPUT 'even'; No → OUTPUT 'odd' → count = count + 1 → back to INPUT n."},
 {"k":"code","lvl":4,"q":"Keep asking for a PIN (as a string) until the user enters '4321', then print 'Unlocked'. Ask at least once.","start":"","tests":[{"in":["1111","4321"],"out":["Unlocked"]},{"in":["4321"],"out":["Unlocked"]}],"sol":"pin = input('PIN: ')\nwhile pin != '4321':\n    pin = input('PIN: ')\nprint('Unlocked')"},
 {"k":"predict","lvl":2,"q":"What does this program display?","code":"values = [4, 9, 2, 7]\nbest = values[0]\nfor v in values:\n    if v > best:\n        best = v\nprint(best)","a":"9","why":"It keeps the largest value seen so far, so it finds the maximum."},
 {"k":"mcq","lvl":2,"q":"A program contains `count = count + 1` inside `if mark >= 50:` in a loop over all the marks. What is its purpose?","o":["Find the highest mark","Count how many marks are 50 or more","Add up all the marks","Sort the marks"],"a":1,"why":"Adding 1 to a counter inside a condition counts the items that meet it."},
 {"k":"write","lvl":4,"marks":2,"q":"Describe what this code does:\n```\nfor i in range(len(a) - 1, -1, -1):\n    b.append(a[i])\n```","pts":["The index goes from the last position down to 0 / the step is -1","It copies the items of a into b in reverse order"],"model":"The loop counts down from the last index to 0 and adds each item of a to b, so b holds a in reverse order."},
 {"k":"predict","lvl":3,"q":"What does this program print?","code":"word = 'level'\nok = True\nfor i in range(len(word) // 2):\n    if word[i] != word[len(word) - 1 - i]:\n        ok = False\nprint(ok)","a":"True","why":"It checks whether the word is a palindrome."},
 {"k":"write","lvl":3,"marks":1,"q":"State the purpose of an algorithm that divides n by every number from 2 to n - 1 and sets a flag to TRUE if any division leaves remainder 0.","pts":["It determines whether n is a prime number (flag TRUE means not prime)"],"model":"It checks whether n is prime."},
 {"k":"predict","lvl":1,"q":"What does this print?","code":"for i in range(3):\n    print(i)","a":"0\n1\n2"},
 {"k":"predict","lvl":2,"q":"What does this print?","code":"n = 75\nif n > 50:\n    print('A')\nif n > 70:\n    print('B')\nelse:\n    print('C')","a":"A\nB","why":"Two separate ifs: both are tested."}
]},
"1.2.2": { t: "Variables, constants and data structures in algorithms",
learn: `### Variables
A **variable** is a named location in memory that holds a value which **can change** while the program runs: \`score = 0\`, then later \`score = score + 10\`.
- **Initialisation**: giving a variable its first value, e.g. \`total = 0\` before a loop.
- **Assignment**: storing a value, e.g. \`total = total + mark\`.

### Constants
A **constant** is a named value that **does not change** while the program runs. In Python (and the PLS) constants are written in **UPPER CASE** by convention: \`VAT_RATE = 0.2\`, \`MAX_TRIES = 3\`.
Why use one: the value only needs changing in **one place**; the name explains what the number means; it cannot be changed by mistake elsewhere in the logic.

### Data structures
A **data structure** stores **many values under one name**.
- **String**: a sequence of characters, e.g. \`"Hello"\`. Each character has an index starting at 0.
- **Array** (a Python list in the PLS): many items of the **same data type**, e.g. \`scores = [12, 7, 19]\`. \`scores[0]\` is 12. Loops can process every item, and it works for any number of items.
- **Record**: related items of **different data types** about one thing, e.g. \`pupil = ["Ana", 15, True]\` (name, age, member).

### One and two dimensions
- **1D**: one row of items. \`names[2]\` is the third name.
- **2D**: a table, a list of rows. \`table[row][column]\`:
\`\`\`
marks = [["Ana", 56, 71],
         ["Raj", 64, 49]]
print(marks[1][2])   # row 1, column 2: 49
\`\`\`
An array of records (each record the same length) is how a table of data is usually stored, e.g. a list of [username, password] records.

### Why use a data structure instead of separate variables
One name for all the data; a loop can process every item; the program still works when the number of items changes; it is easy to search and sort.`,
tip: `A constant's benefit is that the value only needs changing in one place. An array holds items of one data type; a record holds related items of different types. Index from 0.`,
items: [
 {"k":"predict","lvl":1,"q":"What does this print?","code":"colours = ['red', 'green', 'blue']\nprint(colours[1])","a":"green"},
 {"k":"predict","lvl":2,"q":"What does this print?","code":"t = [[1, 2, 3], [4, 5, 6]]\nprint(t[1][0] + t[0][2])","a":"7"},
 {"k":"write","lvl":2,"marks":2,"q":"Explain the difference between a variable and an array.","pts":["A variable holds a single value","An array holds multiple values (of the same data type) under one identifier, accessed by index"],"model":"A variable stores one value; an array stores many values of the same type under one name, each accessed by an index."},
 {"k":"write","lvl":3,"marks":2,"q":"Explain one benefit of replacing ten separate score variables with an array.","pts":["A single name / one identifier holds all scores","so a loop can be used to process (e.g. compare/total) every score / code works for any number of scores"],"model":"All scores share one name, so a loop can process them instead of ten separate statements."},
 {"k":"mcq","lvl":3,"q":"Which data structure best stores a pupil's name, age and whether they are a library member?","o":["A one-dimensional array of integers","A record","A Boolean","A constant"],"a":1},
 {"k":"mcq","lvl":1,"q":"What is a variable?","o":["A value that never changes","A named memory location whose value can change","A type of loop","A built-in function"],"a":1},
 {"k":"write","lvl":2,"marks":1,"q":"State the purpose of a constant.","pts":["To store a value that does not change while the program is running"],"model":"To hold a value that will not change during execution."},
 {"k":"write","lvl":3,"marks":1,"q":"Give one benefit of using a constant rather than typing the value each time.","pts":["Only needs changing in one place / cannot be changed accidentally during execution / name makes code more readable"],"model":"If the value changes, it only needs updating in one place."}
]},
"1.2.3": { t: "Arithmetic, relational and logical operators",
learn: `### Arithmetic operators (Python, as in the PLS)
| Operation | Python | Example |
|---|---|---|
| Addition | + | 7 + 2 = 9 |
| Subtraction | - | 7 - 2 = 5 |
| Multiplication | * | 7 * 2 = 14 |
| Division | / | 7 / 2 = 3.5 (always a real number) |
| Integer division | // | 7 // 2 = 3 |
| Modulus (remainder) | % | 7 % 2 = 1 |
| Exponentiation | ** | 2 ** 3 = 8 |

Uses of modulus: odd/even test (\`n % 2 == 0\`), "is it divisible by" checks, wrapping round (\`(pos + shift) % 26\`), the last digit (\`n % 10\`).
Uses of integer division: number of full groups (\`items // 6\` boxes), minutes to hours (\`m // 60\`).

**Order**: brackets, then \`**\`, then \`* / // %\`, then \`+ -\`. \`(a + b) / 2\` is the mean; \`a + b / 2\` divides only b.

### Relational operators (compare, giving True or False)
| Meaning | Python |
|---|---|
| equal to | == |
| not equal to | != |
| less than / greater than | < / > |
| less than or equal to / greater than or equal to | <= / >= |

\`=\` assigns a value and \`==\` compares two values. Mixing them up is a syntax error in Python and a logic error in your head.

### Logical operators
- **AND** (\`and\`): true only if both sides are true.
- **OR** (\`or\`): true if at least one side is true.
- **NOT** (\`not\`): flips true and false.

Precedence: \`not\` first, then \`and\`, then \`or\`. Use brackets so the meaning is obvious: \`(age >= 13) and (age <= 19)\`.
Each side must be a full comparison: \`age > 12 and < 20\` is wrong; write \`age > 12 and age < 20\`.`,
tip: `Each side of an and/or must be a complete comparison. Read < and > carefully in loop conditions: 'while count < 10' stops when count reaches 10.`,
items: [
 {"k":"predict","lvl":1,"q":"What does this print?","code":"print(17 // 5, 17 % 5)","a":"3 2"},
 {"k":"predict","lvl":2,"q":"What does this print?","code":"print(2 + 3 * 4 ** 2)","a":"50"},
 {"k":"mcq","lvl":2,"q":"Why are brackets needed in distance = (newSpeed + initialSpeed) / 2 * time?","o":["For readability only","So the addition is done before the division","Python requires brackets around variables","To make it an integer"],"a":1},
 {"k":"mcq","lvl":1,"q":"Which Python operator means 'not equal to'?","o":["<>","!=","=/=","=="],"a":1},
 {"k":"mcq","lvl":2,"q":"A discount applies to orders of at least £100. Which condition?","o":["order > 100","order >= 100","order == 100","order <= 100"],"a":1},
 {"k":"mcq","lvl":2,"q":"Which is a logical operator?","o":["<=","and","%","=="],"a":1}
]},
"1.2.4": { t: "Output and trace tables",
learn: `To find the output of an algorithm, **dry-run** it: follow it line by line with the data given, writing down every change.

### Trace tables
A trace table has:
- a **column for each variable** (and often one for the condition and one for output);
- a **row each time a value changes** (or each pass of the loop);
- values written **in the order they happen**.

Example:
\`\`\`
total = 0
for n in range(1, 4):
    total = total + n * 2
print(total)
\`\`\`
| n | total | output |
|---|---|---|
| | 0 | |
| 1 | 2 | |
| 2 | 6 | |
| 3 | 12 | |
| | | 12 |

### Traps
- \`range(1, 4)\` gives 1, 2, 3, **not** 4. \`range(5)\` gives 0 to 4.
- A \`while\` loop checks its condition **before** each pass; it may run zero times.
- Only write a new row when something changes, unless the question gives you a set layout. If it does, use its layout.
- Start values matter: a variable set before the loop is in the first row.
- A trace table records variables; a **truth table** records logic inputs and outputs. Don't mix them up.`,
tip: `Fill in trace tables exactly as the question lays them out. Check your first row: start values set before the loop belong in it.`,
items: [
 {"k":"predict","lvl":2,"q":"What is displayed?","code":"x = 17\ny = 5\nprint(x // y)\nprint(x % y)","a":"3\n2","why":"17 // 5 = 3 (the whole part); 17 % 5 = 2 (the remainder)."},
 {"k":"predict","lvl":3,"q":"What is displayed?","code":"count = 0\nn = 20\nwhile n > 1:\n    n = n // 2\n    count = count + 1\nprint(count)","a":"4","why":"n goes 20 → 10 → 5 → 2 → 1: four halvings."},
 {"k":"predict","lvl":3,"q":"What does this print?","code":"nums = [3, 8, 1, 6]\ntotal = 0\nfor i in range(len(nums)):\n    if nums[i] % 2 == 0:\n        total = total + nums[i] * i\nprint(total)","a":"26","why":"Even values: 8 at index 1 → 8, 6 at index 3 → 18. 8 + 18 = 26."},
 {"k":"gen","lvl":3,"g":"traceLoop"},
 {"k":"gen","lvl":4,"g":"traceWhile"},
 {"k":"predict","lvl":2,"q":"What does this print?","code":"x = 1\ny = 10\nwhile x < y:\n    x = x * 2\n    y = y - 1\nprint(x, y)","a":"8 7"},
 {"k":"predict","lvl":3,"q":"What is the value of total printed?","code":"total = 0\nfor i in range(2, 9, 3):\n    total = total + i\nprint(total)","a":"15","why":"i = 2, 5, 8 → 15."},
 {"k":"gen","lvl":3,"g":"traceLoop"},
 {"k":"write","lvl":2,"marks":1,"q":"Give one benefit of using a trace table to test an algorithm.","pts":["Helps to find/locate logic errors / shows how values change at each step / can test without a computer (dry run)"],"model":"It shows the value of each variable at each step so logic errors can be located."}
]},
"1.2.5": { t: "Errors: syntax, logic, runtime",
learn: `## Types of error: syntax, logic, runtime

- **Syntax error**: the code breaks the rules of the language, so it **cannot be translated/run**. Examples: missing colon, unmatched bracket, misspelt keyword (\`whlie\`), \`=+=\`.
- **Logic error**: the program runs but gives the **wrong result**. Examples: \`<\` instead of \`<=\`, wrong formula, \`%\` instead of \`*\`, counter in the wrong place.
- **Runtime error**: the program starts but **crashes while running** because an instruction is impossible to execute. Examples: division by zero, index out of range, converting 'abc' with int(), opening a file that does not exist.

Python's messages: \`SyntaxError\` (syntax), \`ZeroDivisionError\`, \`IndexError\`, \`ValueError\`, \`NameError\`, \`TypeError\`, \`FileNotFoundError\` (runtime). Logic errors give **no message**, which is why testing matters.

## Finding and correcting errors in algorithms

Errors in algorithms are usually **logic errors**: the algorithm runs but gives the wrong result. Typical ones:
- Wrong relational operator (\`<\` instead of \`<=\`), so a boundary value is handled wrongly.
- Loop that never ends because the counter is never changed (**infinite loop**).
- Index going one past the end of an array (index = len(array) is out of range).
- Variable not initialised, or reset inside the loop instead of before it.
- Steps in the wrong order (output before the calculation).

### Using a trace table to find errors
Trace with test data whose correct answer you already know. The first row where the table disagrees with what should happen locates the error.

### Fixing for any size of data
If an algorithm says \`while i < 8:\` for an 8-item array, it only works for 8 items. Replace the constant with \`len(array)\` so it works for any number of items.`,
tip: `Define, don't just give an example. Syntax error: the rules of the programming language are broken. Runtime error: an instruction cannot be carried out while the program runs (e.g. dividing by zero), so it crashes. 'It takes too long to run' is wrong.`,
items: [
 {"k":"mcq","lvl":1,"q":"A program runs but calculates the average wrongly. What type of error is this?","o":["Syntax","Logic","Runtime","Compilation"],"a":1},
 {"k":"mcq","lvl":1,"q":"`print(10 / 0)` causes which type of error?","o":["Syntax","Logic","Runtime"],"a":2},
 {"k":"mcq","lvl":2,"q":"`if score > 50` (missing colon) is an example of which error?","o":["Syntax","Logic","Runtime"],"a":0},
 {"k":"write","lvl":3,"marks":2,"q":"Describe what is meant by a runtime error and give an example.","pts":["An error that occurs during execution when an instruction is impossible to carry out, causing the program to crash/stop","Example: division by zero / accessing an index outside an array / converting non-numeric text to an integer / file not found"],"model":"The program crashes while running because an instruction can't be executed, e.g. dividing by zero."},
 {"k":"mcq","lvl":3,"q":"Which is a runtime error?","o":["Using + instead of - in a formula","int('twelve')","Writing pritn('hi')","A loop that adds 1 too few times"],"a":1,"why":"int('twelve') raises ValueError while running. pritn is a NameError at runtime in Python too, but in exam terms a misspelt keyword/identifier is classed as syntax."},
 {"k":"mcq","lvl":2,"q":"A loop is meant to process every item of a 10-item array using indexes. Which condition is correct?","o":["while i <= 10:","while i < 10:","while i < 9:","while i > 10:"],"a":1,"why":"Indexes run 0-9, so i must stay below 10. i <= 10 reads index 10, which does not exist."},
 {"k":"bug","lvl":3,"q":"This should add up the numbers 1 to 10 and print 55. Which line contains the error?","code":"total = 0\ni = 1\nwhile i < 10:\n    total = total + i\n    i = i + 1\nprint(total)","line":3,"fix":"while i <= 10:","why":"With < the value 10 is never added, so it prints 45."},
 {"k":"bug","lvl":3,"q":"This should count the marks of 50 or more. Which line has the error?","code":"marks = [45, 50, 72, 38, 90]\nfor m in marks:\n    count = 0\n    if m >= 50:\n        count = count + 1\nprint(count)","line":3,"fix":"Move count = 0 above the for loop","why":"The counter is reset to 0 on every iteration, so it ends as 1 instead of 3."},
 {"k":"write","lvl":4,"marks":2,"q":"A program uses `while i < 8:` to process a list called flavours. State the change needed so that it works for any number of flavours, and explain why.","pts":["Replace 8 with len(flavours)","The limit is then worked out from the list itself, so it still works when items are added or removed"],"model":"Use while i < len(flavours): so the loop limit always equals the number of items."},
 {"k":"bug","lvl":4,"q":"This should print the index of 'cat' or -1 if absent. Which line will cause an infinite loop when 'cat' is not in the list?","code":"animals = ['dog', 'cow', 'hen']\ni = 0\nfound = -1\nwhile found == -1:\n    if animals[i] == 'cat':\n        found = i\n    i = i + 1\nprint(found)","line":4,"fix":"while found == -1 and i < len(animals):","why":"Without a length check the loop keeps going past the end (an IndexError here; in pseudocode, an out-of-bounds/infinite loop)."}
]},
"1.2.6": { t: "Standard algorithms: sorts and searches",
learn: `### Linear search
Check each item in turn from the start until the item is found or the end is reached. Works on unsorted data. Simple, but slow for large lists.

### Binary search (sorted data only)
1. Set low = 0, high = last index.
2. mid = (low + high) // 2.
3. If item = list[mid], found. If item < list[mid], high = mid - 1. Otherwise low = mid + 1.
4. Repeat while low <= high.

### Bubble sort
Compare each adjacent pair from left to right; swap if in the wrong order. After pass 1 the largest value has "bubbled" to the end. Repeat passes until **a whole pass makes no swaps**. Note that **more than one value can move in one pass**, and the algorithm only knows it has finished after a pass with no swaps.

Example pass on 5 3 8 1:
- 5,3 swap → 3 5 8 1
- 5,8 no swap
- 8,1 swap → 3 5 1 8 (end of pass 1)

### Merge sort
1. **Split** the list in half repeatedly until every sublist has one item.
2. **Merge** pairs of sublists, putting items in order, until one list remains.

Merge sort is much faster than bubble sort on large lists but uses extra memory for the sublists. Bubble sort is simple and uses no extra memory, but is slow for large lists.`,
tip: `Binary search discards the midpoint too: the new bounds are mid + 1 or mid - 1. Keeping the midpoint in the next sublist was a common error. Binary search and merge sort are both 'divide and conquer'.`,
items: [
 {"k":"mcq","lvl":1,"q":"Which algorithm requires the data to be sorted first?","o":["Linear search","Binary search","Bubble sort","Merge sort"],"a":1},
 {"k":"ans","lvl":3,"q":"Bubble sort (ascending) the list 5 3 8 1. Give the list after the FIRST pass, as numbers separated by spaces.","a":["3 5 1 8"],"why":"5↔3 swap, 5/8 stay, 8↔1 swap: 3 5 1 8."},
 {"k":"gen","lvl":3,"g":"bubblePass"},
 {"k":"mcq","lvl":3,"q":"A bubble sort makes a pass with no swaps. What does this tell you?","o":["The list is sorted and the algorithm can stop","One more pass is needed","The list was empty","An error occurred"],"a":0},
 {"k":"ans","lvl":3,"q":"Binary search for 23 in [2, 5, 8, 12, 16, 23, 38, 56, 72, 91] using mid = (low + high) // 2. Which index is checked FIRST?","a":["4"],"why":"low 0, high 9: mid = 9 DIV 2 = 4 (value 16)."},
 {"k":"gen","lvl":4,"g":"binarySteps"},
 {"k":"write","lvl":4,"marks":2,"q":"Explain one drawback of using merge sort to sort a very large data set.","pts":["It needs extra memory / storage","because it creates many sublists (copies of the data) while splitting and merging"],"model":"It uses more memory because the data is copied into many sublists during splitting and merging."},
 {"k":"write","lvl":3,"marks":4,"q":"State two advantages and two disadvantages of a linear search compared with a binary search.","pts":["Advantage: works on unsorted data","Advantage: simpler to code / faster for very small lists / no need to sort first","Disadvantage: slower for large lists / more comparisons on average","Disadvantage: worst case checks every item"],"model":"+ works on unsorted data, + simple. − slow on large lists, − may check every item."},
 {"k":"code","lvl":4,"q":"Write a function linear_search(items, target) that returns the index of target in the list, or -1 if it is not there. Do not use .index() or 'in'.","start":"def linear_search(items, target):\n    pass\n","tests":[],"check":"assert linear_search([4,7,1], 7) == 1\nassert linear_search([4,7,1], 9) == -1\nassert linear_search([], 3) == -1\nassert linear_search([5,5], 5) == 0","sol":"def linear_search(items, target):\n    for i in range(len(items)):\n        if items[i] == target:\n            return i\n    return -1"},
 {"k":"code","lvl":5,"q":"Write binary_search(items, target) for a sorted list, returning the index or -1. Use low/high/mid with integer division.","start":"def binary_search(items, target):\n    pass\n","tests":[],"check":"d=[2,5,8,12,16,23,38,56,72,91]\nassert binary_search(d, 23) == 5\nassert binary_search(d, 2) == 0\nassert binary_search(d, 91) == 9\nassert binary_search(d, 3) == -1\nassert binary_search([], 1) == -1","sol":"def binary_search(items, target):\n    low = 0\n    high = len(items) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if items[mid] == target:\n            return mid\n        elif target < items[mid]:\n            high = mid - 1\n        else:\n            low = mid + 1\n    return -1"},
 {"k":"code","lvl":5,"q":"Write bubble_sort(items) that sorts the list in place into ascending order and returns the NUMBER OF PASSES made, stopping after the first pass with no swaps. Do not use sort().","start":"def bubble_sort(items):\n    pass\n","tests":[],"check":"a=[5,3,8,1]\nn=bubble_sort(a)\nassert a==[1,3,5,8], a\nassert n==4, n\nb=[1,2,3]\nassert bubble_sort(b)==1 and b==[1,2,3]","sol":"def bubble_sort(items):\n    passes = 0\n    swapped = True\n    while swapped:\n        swapped = False\n        passes = passes + 1\n        for i in range(len(items) - 1):\n            if items[i] > items[i + 1]:\n                items[i], items[i + 1] = items[i + 1], items[i]\n                swapped = True\n    return passes"}
]},
"1.2.7": { t: "Fitness for purpose and efficiency",
learn: `## Evaluating fitness for purpose and efficiency

To evaluate an algorithm ask two questions:
1. **Does it meet the requirements?** Test it with normal, boundary and erroneous data. Check every requirement in the question is handled.
2. **Is it efficient?** Does it do unnecessary work?

### Efficiency improvements examiners reward
- **Stop early**: end a search loop as soon as the item is found (use a flag or condition), rather than always checking every item.
- **Fewer comparisons**: \`IF ... ELSE IF ...\` stops at the first true condition; separate IFs test every condition.
- **Avoid repeated calculation**: calculate a value once before the loop, not inside it.
- **Bubble sort**: stop when a pass makes no swaps; each pass can ignore the last item already in place.

Always link the improvement to its effect: "the loop terminates as soon as a divisor is found, **so fewer iterations are needed**".

## How data affects the choice of algorithm

The best algorithm depends on the **data structure** and the **data values**.

- **Sorted or unsorted?** Binary search only works on **sorted** data. Unsorted data needs a linear search (or sorting first).
- **How much data?** For a short list a linear search is fine. For a large sorted list binary search is far faster: each comparison halves the items left (divide and conquer). For 1,000,000 items binary search needs about 20 comparisons; linear search may need 1,000,000.
- **Data structure**: a linked list or a file read line by line cannot be jumped into the middle, so binary search is impractical; an array allows direct access by index.
- **Nearly sorted data**: bubble sort with an early-exit flag finishes quickly. Merge sort takes the same time whatever the order but needs extra memory for the sublists.
- **Data types and values**: numbers stored as text sort as text ('10' comes before '9'), so convert first.`,
tip: `Best and worst case answers need the reason. Linear search worst case: the item is last or not there, because every item is compared. Bubble sort best case: already in order, because one pass with no swaps ends it. Restating 'fewest comparisons' scored 0.`,
items: [
 {"k":"write","lvl":4,"marks":2,"q":"A prime-checking algorithm stops its loop as soon as it finds a number that divides exactly. Explain why this is an improvement.","pts":["It is more efficient / faster","because the loop terminates early so fewer divisions/iterations are carried out"],"model":"It is more efficient because it stops as soon as a divisor is found, so it does fewer iterations."},
 {"k":"mcq","lvl":3,"q":"Why is `if...elif...elif` more efficient than three separate `if` statements for mutually exclusive grade boundaries?","o":["It uses less memory","It stops checking once a condition is true","It runs on more computers","It avoids syntax errors"],"a":1},
 {"k":"write","lvl":5,"marks":3,"q":"An algorithm checks whether a username is in a list of 10,000 names by comparing against every name and setting found = TRUE when it matches. Evaluate its efficiency and suggest two improvements.","pts":["It always compares all 10,000 names even after a match (inefficient)","Stop the loop as soon as the name is found (e.g. while not found and i < len(names))","Keep the list sorted and use a binary search, needing around 14 comparisons"],"model":"It wastes comparisons after a match. Stop when found, and/or sort the names and use binary search."},
 {"k":"mcq","lvl":2,"q":"Which search must be used on an unsorted list (without sorting it first)?","o":["Binary search","Linear search","Merge search","Either"],"a":1,"why":"Binary search relies on order to discard half the list."},
 {"k":"write","lvl":4,"marks":2,"q":"A list of 50,000 product codes is stored in ascending order. Explain why a binary search is more suitable than a linear search.","pts":["Binary search halves the number of items to check with each comparison / divide and conquer","so far fewer comparisons are needed for a large list (about 16 rather than up to 50,000), which is possible because the list is sorted"],"model":"Because the list is sorted, binary search can discard half the remaining codes after every comparison, so it needs about 16 comparisons instead of up to 50,000."},
 {"k":"mcq","lvl":3,"q":"Python sorts ['9', '10', '2'] into ['10', '2', '9']. Why?","o":["sort() is broken","They are strings, compared character by character","Python sorts in descending order","Lists cannot hold numbers"],"a":1,"why":"String comparison looks at the first character: '1' < '2' < '9'. Convert with int() to sort numerically."},
 {"k":"mcq","lvl":1,"q":"Valid ages are 11-18 inclusive. Which is boundary test data?","o":["15","18","25","'ten'"],"a":1},
 {"k":"mcq","lvl":2,"q":"Valid ages are 11-18 inclusive. Which is erroneous test data?","o":["11","14","19","18"],"a":2}
]},
"1.3.1": { t: "Truth tables",
learn: `## Truth tables

| A | B | A AND B | A OR B | NOT A |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 |

- AND: 1 only when **both** inputs are 1.
- OR: 1 when **at least one** input is 1.
- NOT: inverts.

### Building a truth table for an expression
1. List all input combinations: n inputs → **2ⁿ rows**, counting up in binary (000, 001, 010 ... 111).
2. Add a column for each **sub-expression**, working from the inside (brackets) outwards.
3. Order of precedence: **NOT, then AND, then OR**.

Example P AND (Q OR R): first column Q OR R, then AND it with P. Rows where the result is 1: P=1 and (Q or R)=1 → 101, 110, 111.

## Writing logic statements for problems

Turn a written rule into a Boolean expression using the letters given.

**Method**
1. Identify each condition and its letter.
2. "and", "both", "as well as" → AND. "or", "either", "at least one" → OR. "not", "unless", "must not be" → NOT.
3. Use **brackets** to group, remembering NOT > AND > OR precedence.

Example: "The lawn mower starts only if the brake (B) is engaged and the seat sensor (S) detects the driver." → **B AND S**.
Example: "An alarm (Q) sounds if a door (D) or window (W) is opened while the system is armed (A)." → **Q = (D OR W) AND A**.
Example: "The alarm sounds if the motion sensor (M) or the pressure pad (P) is triggered and the cancel button (C) is not pressed." → **(M OR P) AND NOT C**.

Write the **logic statement**, not a circuit diagram.`,
tip: `Use 0 and 1, not ticks and crosses. Work out bracketed parts first, then NOT, then AND, then OR, filling any middle columns.`,
items: [
 {"k":"gen","lvl":2,"g":"truthRow"},
 {"k":"gen","lvl":3,"g":"truthTable"},
 {"k":"mcq","lvl":1,"q":"How many rows (excluding the header) does a truth table with 3 inputs have?","o":["3","6","8","9"],"a":2},
 {"k":"code","lvl":4,"q":"Print the truth table for (A OR B) AND NOT C. Print each row as four values separated by spaces, e.g. '0 1 0 1', for A, B, C from 000 to 111.","start":"","tests":[{"in":[],"out":["0 0 0 0","0 1 0 1","0 1 1 0","1 0 0 1","1 1 1 0"]}],"sol":"for a in range(2):\n    for b in range(2):\n        for c in range(2):\n            q = int((a or b) and not c)\n            print(a, b, c, q)"},
 {"k":"gen","lvl":3,"g":"logicStatement"},
 {"k":"mcq","lvl":2,"q":"A light (L) turns on if it is dark (D) and motion (M) is detected. Which statement?","o":["L = D OR M","L = D AND M","L = NOT D AND M","L = D AND NOT M"],"a":1},
 {"k":"write","lvl":4,"marks":3,"q":"A burglar alarm (A) is triggered only if the system is set (S) AND either the door sensor (D) or the window sensor (W) is triggered, AND the owner's key fob (K) is NOT present. Write the logic statement.","pts":["S AND (correct combination with the rest)","(D OR W) in brackets","AND NOT K"],"model":"A = S AND (D OR W) AND NOT K"}
]}
});
