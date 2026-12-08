// Topic 6: Problem solving with programming (1CP2). Teaching notes and assessment items per specification statement.
// Item kinds: mcq, ans (short exact answer), write (self-marked against mark points), predict (Python output),
// bug (find the faulty line), code (write Python, auto-tested), gen (generated).
// lvl: 1 Beginner, 2 Basic application, 3 Intermediate, 4 Exam standard, 5 Grade 8-9 challenge.
window.C = window.C || {};
Object.assign(window.C, {
"6.1.1": { t: "Decomposition and abstraction in code",
learn: `To program an abstraction, choose **variables and data structures** that represent only the relevant features of the real thing, and **subprograms** that represent its actions.

Example: a vending machine.
\`\`\`python
PRICES = {'A1': 120, 'A2': 95}   # only what matters: code and price in pence
stock = {'A1': 4, 'A2': 0}

def buy(code, paid):
    if stock[code] == 0:
        return 'Sold out'
    if paid < PRICES[code]:
        return 'Not enough money'
    stock[code] = stock[code] - 1
    return 'Change: ' + str(paid - PRICES[code])
\`\`\`
We ignore the machine's colour, size and mechanics. The model only stores codes, prices and stock.

A **record** (in Python, often a list or dictionary per item) groups the fields of one real-world thing, e.g. \`cow = ['Daisy', 'Jersey', 18.5]\`.`,
tip: `Paper 2 Q6 (15 marks) asks for a whole program from scratch for a real problem: a word search, a user log-in, validating 2D-array records. Plan input, processing and output before you type.`,
items: [
 {"k":"code","lvl":3,"q":"Model a thermostat. Write a function heating(current, target) that returns 'ON' if current is more than 1 degree below target, 'OFF' if it is more than 1 degree above, otherwise 'HOLD'.","start":"def heating(current, target):\n    pass\n","tests":[],"check":"assert heating(18, 21) == 'ON'\nassert heating(23, 21) == 'OFF'\nassert heating(21, 21) == 'HOLD'\nassert heating(20, 21) == 'HOLD'\nassert heating(22, 21) == 'HOLD'","sol":"def heating(current, target):\n    if current < target - 1:\n        return 'ON'\n    elif current > target + 1:\n        return 'OFF'\n    return 'HOLD'"},
 {"k":"code","lvl":4,"q":"A car park has 3 floors with capacities [40, 35, 50] and current counts [40, 12, 50]. Write a program that prints the number of the first floor (1, 2 or 3) with a free space, or 'Full' if none. Use the two lists given.","start":"capacity = [40, 35, 50]\ncount = [40, 12, 50]\n","tests":[{"in":[],"out":["2"]}],"sol":"capacity = [40, 35, 50]\ncount = [40, 12, 50]\nfree = 'Full'\nfor i in range(len(capacity)):\n    if count[i] < capacity[i]:\n        free = i + 1\n        break\nprint(free)"}
]},
"6.1.2": { t: "Reading, writing and refining programs",
learn: `Paper 2 is a 3-hour practical: you write, run and save code on a computer with no internet. Code files (Q01c, Q02a ...) are provided and you edit them.

Python basics you must be fluent in:
\`\`\`python
name = input('Name: ')          # input is always a string
age = int(input('Age: '))      # convert to an integer
height = float(input('Height: '))
print('Hello', name)           # comma adds a space
print('Age next year: ' + str(age + 1))   # + needs strings
print(f'{name} is {age}')      # f-string
\`\`\`
- Indentation (4 spaces) defines blocks. A colon \`:\` starts a block after \`if\`, \`elif\`, \`else\`, \`while\`, \`for\`, \`def\`.
- Python is case-sensitive: \`Total\` and \`total\` are different variables.
- Save often; the exam marks the code files you submit.

### Refining programs
"Refine" means improve a working program: make it shorter or clearer (a loop instead of repeated lines), more efficient (stop a search once the item is found), more robust (validate input), or easier to maintain (constants, subprograms, meaningful names, comments).

### Turtle programs
Some Paper 2 questions use the **turtle** library from the PLS to draw shapes. The turtle starts at (0, 0) facing east (standard mode); \`forward(100)\` draws a 100-unit line, \`left(90)\` turns it 90° anticlockwise. In this app the Run button draws turtle programs as a picture.`,
tip: `Use the constants given in the starting code, not literal values, and print exactly the messages asked for. Run your code with the test data in the question.`,
items: [
 {"k":"predict","lvl":1,"q":"What does this print?","code":"a = '5'\nb = 3\nprint(a * b)","a":"555","why":"A string times an integer repeats the string."},
 {"k":"predict","lvl":1,"q":"What does this print?","code":"x = 7\nprint('x is', x + 1)","a":"x is 8"},
 {"k":"code","lvl":1,"q":"Ask for the user's name and print 'Hello, <name>!' (for example Hello, Sam!).","start":"","tests":[{"in":["Sam"],"out":["Hello, Sam!"]}],"sol":"name = input('Name: ')\nprint('Hello, ' + name + '!')"},
 {"k":"code","lvl":2,"q":"Ask for a length and a width (whole numbers) and print the area and the perimeter on separate lines.","start":"","tests":[{"in":["4","3"],"out":["12","14"]}],"sol":"l = int(input())\nw = int(input())\nprint(l * w)\nprint(2 * (l + w))"},
 {"k":"mcq","lvl":1,"q":"Pseudocode says 'repeat for i from 1 to 5'. Which Python does this?","o":["for i in range(1, 5):","for i in range(5):","for i in range(1, 6):","for i in range(0, 6):"],"a":2,"why":"range stops before its end value, so 1 to 5 needs range(1, 6)."},
 {"k":"mcq","lvl":2,"q":"Pseudocode `IF x <> 0 THEN` in Python is:","o":["if x <> 0:","if x != 0:","if not x = 0:","if x =! 0:"],"a":1,"why":"<> means not equal, written != in Python."},
 {"k":"code","lvl":3,"q":"Write this algorithm in Python:\n```\nset total to 0\ninput a whole number n\nwhile n is not -1\n    add n to total\n    input the next number n\noutput \"Total: \" followed by total\n```","start":"","tests":[{"in":["4","6","-1"],"out":["Total: 10"]},{"in":["-1"],"out":["Total: 0"]}],"sol":"total = 0\nn = int(input())\nwhile n != -1:\n    total = total + n\n    n = int(input())\nprint('Total: ' + str(total))"}
]},
"6.1.3": { t: "Flowcharts and pseudocode → Python",
learn: `Paper 2 gives you algorithms as **flowcharts** or **pseudocode** and asks you to write them in Python. Pseudocode in this GCSE is informal English, so read it for its **meaning**, then use the PLS Python that does the same thing.

### Flowchart → Python
| Flowchart | Python |
|---|---|
| Terminator: Start / Stop | start and end of the program (or of a subprogram) |
| Parallelogram: Input X | \`x = input("...")\` (convert with \`int()\` or \`float()\` if it is a number) |
| Parallelogram: Output X | \`print(x)\` |
| Rectangle: process | assignment, e.g. \`total = total + price\` |
| Diamond with no arrow going back up | \`if\` / \`elif\` / \`else\` |
| Diamond whose arrow **goes back up** to an earlier step | a loop: \`while condition:\` |
| Pre-defined subprogram | call a function or procedure, e.g. \`show_menu()\` |

### Pseudocode phrases → Python
| Pseudocode says | Python |
|---|---|
| set count to 0 | \`count = 0\` |
| ask the user for their age | \`age = int(input("Age: "))\` |
| repeat 10 times | \`for i in range(10):\` |
| for each name in the list | \`for name in names:\` |
| repeat until the guess is correct | \`while guess != answer:\` |
| if ... otherwise ... | \`if ...:\` / \`else:\` |
| display / output / show | \`print(...)\` |
| add 1 to count | \`count = count + 1\` |
| the length of the list | \`len(names)\` |
| a random number from 1 to 6 | \`random.randint(1, 6)\` (with \`import random\` at the top) |

### Method
1. Read the whole algorithm first. Work out what it is for.
2. List the variables and give them **meaningful names**; set starting values before any loop.
3. Translate one box or line at a time, keeping the same order.
4. Get the **indentation** right: everything inside a loop or \`if\` is indented.
5. Test it with the data in the question, and check the output messages match the wording asked for.

Watch the loop boundaries: "repeat 10 times" is \`range(10)\`; "for counts 1 to 10" is \`range(1, 11)\`.`,
tip: `Keep the algorithm's order and wording: if it says output 'Too high', print exactly that message.`,
items: [
 {"k":"mcq","lvl":1,"q":"In a flowchart, a diamond whose 'No' arrow goes back up to an earlier step should be coded as:","o":["An if statement","A while loop","A print statement","A function call"],"a":1,"why":"An arrow going back to an earlier step means the steps repeat: a loop."},
 {"k":"mcq","lvl":1,"q":"Which flowchart symbol becomes `x = int(input(\"Number: \"))`?","o":["Diamond","Rectangle","Parallelogram","Rounded rectangle"],"a":2,"why":"Inputs and outputs are parallelograms."},
 {"k":"code","lvl":2,"q":"Write this algorithm in Python:\n```\ninput the price as a real number\nif the price is more than 50\n    take 10% off the price\noutput the price\n```","start":"","tests":[{"in":["80"],"out":["72.0"]},{"in":["40"],"out":["40.0"]}],"sol":"price = float(input('Price: '))\nif price > 50:\n    price = price * 0.9\nprint(price)"},
 {"k":"code","lvl":3,"q":"Write this algorithm in Python:\n```\nset count to 0\nrepeat 5 times\n    input a whole number\n    if the number is even, add 1 to count\noutput \"Even numbers: \" followed by count\n```","start":"","tests":[{"in":["1","2","3","4","6"],"out":["Even numbers: 3"]},{"in":["1","3","5","7","9"],"out":["Even numbers: 0"]}],"sol":"count = 0\nfor i in range(5):\n    n = int(input())\n    if n % 2 == 0:\n        count = count + 1\nprint('Even numbers: ' + str(count))"},
 {"k":"code","lvl":4,"q":"A flowchart does this: Start → set guesses to 0 → input guess → add 1 to guesses → decision 'guess = 7?' → No: output 'Try again' and go back to 'input guess' → Yes: output 'Correct in ' and guesses → Stop. Write it in Python.","start":"","tests":[{"in":["3","9","7"],"out":["Try again","Try again","Correct in 3"]},{"in":["7"],"out":["Correct in 1"]}],"sol":"guesses = 0\nguess = int(input())\nguesses = guesses + 1\nwhile guess != 7:\n    print('Try again')\n    guess = int(input())\n    guesses = guesses + 1\nprint('Correct in ' + str(guesses))"}
]},
"6.1.4": { t: "Readable code",
learn: `Code is read far more often than it is written. Readable code is easier to **debug**, **maintain** and for **others to understand** (team work, later changes).

Techniques named in the specification:
- **Comments**: explain *why* or *what a section does*. \`# Calculate the discount for members\`
- **Descriptive names** for variables, constants and subprograms: \`total_price\`, \`VAT_RATE\`, \`calculate_average()\` rather than \`x\`, \`t\`, \`f()\`.
- **Indentation**: shows which statements belong to which block. In Python it is compulsory, but in pseudocode it is still expected for readability.

Other good practice: white space between sections, constants in UPPER_CASE, one task per subprogram.`,
tip: `Put comments at the start of blocks to explain the logic; don't comment every line. Use white space between blocks, but don't double-space code. White space can be a mark point, so read the question paper.`,
items: [
 {"k":"mcq","lvl":1,"q":"Which is the best variable name for the number of students in a class?","o":["n","x1","studentCount","thing"],"a":2},
 {"k":"write","lvl":2,"marks":1,"q":"Give one reason why programmers should use comments in their programs.","pts":["To explain what the code does / make it easier for others (or themselves later) to understand and maintain"],"model":"So other programmers can understand what each part of the code does."},
 {"k":"write","lvl":2,"marks":2,"q":"Give two techniques, other than comments, that make code easier to read.","pts":["Descriptive/meaningful identifiers (variables, constants, subprograms)","Indentation / white space"],"model":"Descriptive names; indentation."}
]},
"6.1.5": { t: "Finding and fixing errors",
learn: `Read a Python error message from the **bottom up**:
\`\`\`
Traceback (most recent call last):
  File "main.py", line 4, in <module>
    total = total + int(value)
ValueError: invalid literal for int() with base 10: 'ten'
\`\`\`
- Last line: the **type** of error and a description.
- "line 4": where it happened (a syntax error may actually be on the line *before*, e.g. a missing bracket).

Common fixes:
| Message | Usual cause |
|---|---|
| SyntaxError: expected ':' | missing colon after if/for/while/def |
| IndentationError | block not indented, or mixed indentation |
| NameError: name 'totl' is not defined | misspelt variable, or used before assignment |
| TypeError: can only concatenate str (not "int") to str | use str() or a comma |
| IndexError: list index out of range | loop goes past the last index |
| ZeroDivisionError | dividing by a variable that is 0 |

Paper 2 asks you to fix code with a stated number of errors (often 3). Expect a mix: usually syntax errors **plus one logic error**. Students find the syntax ones and miss the logic one.`,
tip: `In 'fix the errors' questions the logic errors are the most often missed marks. Run the code: a wrongly indented print that shows the total even for invalid input is easy to spot that way.`,
items: [
 {"k":"bug","lvl":2,"q":"Which line causes `TypeError: can only concatenate str (not \"int\") to str`?","code":"age = 15\nname = 'Ali'\nmessage = name + ' is ' + age\nprint(message)","line":3,"fix":"message = name + ' is ' + str(age)","why":"age is an int; convert it with str() before joining."},
 {"k":"code","lvl":3,"q":"This program should multiply two integers entered by the user. It has three errors. Fix it.","start":"num1 = input('First: ')\nnum2 = int(input('Second: ')\nanswer = num1 % num2\nprint('Answer:', answer)\n","tests":[{"in":["6","7"],"out":["Answer: 42"]},{"in":["0","9"],"out":["Answer: 0"]}],"sol":"num1 = int(input('First: '))\nnum2 = int(input('Second: '))\nanswer = num1 * num2\nprint('Answer:', answer)"},
 {"k":"code","lvl":3,"q":"Fix the three errors. The program should count how many of the colours are 'red' and print the count (3).","start":"colours = ['red', 'blue', 'red', 'green', 'red']\nredCount = 0\nfor c in colours\n    if c = 'red':\n        redCount = redCount\nprint(redCount)\n","tests":[{"in":[],"out":["3"]}],"sol":"colours = ['red', 'blue', 'red', 'green', 'red']\nredCount = 0\nfor c in colours:\n    if c == 'red':\n        redCount = redCount + 1\nprint(redCount)"},
 {"k":"mcq","lvl":2,"q":"`IndexError: list index out of range` most likely means:","o":["A variable name is misspelt","A loop or index goes past the end of the list","A colon is missing","The list is sorted"],"a":1}
]},
"6.1.6": { t: "Testing and evaluating programs",
learn: `## Test plans and test data

A **test plan** lists each test: the purpose, the test data, the **expected result**, and later the actual result.

Types of test data (for a value that must be between 1 and 100 inclusive):
- **Normal**: typical valid data that should be accepted, e.g. 50.
- **Boundary**: values at the edges of the valid range, e.g. **1 and 100** (some schemes also test 0 and 101 just outside).
- **Erroneous**: data that should be rejected: out of range (e.g. 150, -5) or the wrong type (e.g. 'abc').

Each test needs a different value. Use the **same data type** as asked: if the question says "integer test data", the erroneous example must still be an integer such as 101.

## Strengths, weaknesses and improvements

When asked to evaluate a program, look at:
- **Correctness**: does it handle every requirement and edge case (empty list, boundary values, invalid input)?
- **Robustness**: does it validate input so it does not crash?
- **Efficiency**: unnecessary repeated work, loops that don't stop early, \`if\` chains that test every condition.
- **Maintainability**: hard-coded values that should be constants or \`len()\`, poor names, no comments, duplicated code that should be a subprogram.

**Nested selection / elif** stops checking once a condition is true, so it performs **fewer comparisons** than a series of separate \`if\` statements, which are **all** evaluated.`,
tip: `Test data: normal, boundary and erroneous. Give different examples of each kind, of the data type the question asks for. elif stops at the first true condition; separate ifs are all checked.`,
items: [
 {"k":"write","lvl":3,"marks":3,"q":"A family ticket is valid for 1 to 4 adults. Give one item of normal, one of boundary and one of erroneous test data (all integers) for the number of adults.","pts":["Normal: 2 or 3","Boundary: 1 or 4","Erroneous (integer): 0 or 5 (or any integer outside 1-4)"],"model":"Normal 2, boundary 4, erroneous 5."},
 {"k":"write","lvl":4,"marks":4,"q":"Write a test plan with two rows for a program that accepts a percentage (0-100) and outputs 'Valid' or 'Invalid'. Each row: test data, type of test, expected result.","pts":["Row 1 test data and its type are consistent (e.g. 0 boundary)","Row 1 expected result correct (Valid)","Row 2 test data and type consistent (e.g. 101 erroneous)","Row 2 expected result correct (Invalid)"],"model":"0 | boundary | Valid. 101 | erroneous | Invalid."},
 {"k":"write","lvl":4,"marks":2,"q":"Program A uses if/elif/elif for grade boundaries; Program B uses three separate if statements. Explain why A is more efficient.","pts":["A executes fewer comparisons/tests","because once a condition is true the rest of the elif chain is skipped, whereas in B every if is tested"],"model":"A stops at the first true condition; B always evaluates all three conditions, so A does fewer comparisons."},
 {"k":"write","lvl":3,"marks":2,"q":"A program uses the number 20 in several places for the VAT rate. Suggest an improvement and explain its benefit.","pts":["Use a constant (e.g. VAT_RATE = 20)","so the value only needs changing in one place / reduces errors / more readable"],"model":"Declare VAT_RATE once and use it everywhere, so a change is made in one place."},
 {"k":"mcq","lvl":3,"q":"A program reads `for i in range(10):` to process a list of scores. What is the main weakness?","o":["It is too fast","It only works if there are exactly 10 scores","range cannot be used with lists","It needs a while loop"],"a":1}
]},
"6.2.1": { t: "Structural components of a program",
learn: `The specification lists the parts every program is built from:
- **Variable and type declarations**: \`count = 0\`, \`price = 0.0\`, \`name = ''\`. (Python infers types, but initialising with the right type shows intent.)
- **Command sequences**: statements executed in order.
- **Selection**: \`if\`, \`elif\`, \`else\`.
- **Iteration**: \`for\` (count-controlled), \`while\` (condition-controlled).
- **Data structures**: lists (arrays), 2D lists, records.
- **Subprograms**: functions and procedures defined with \`def\`.

You must be able to **identify** each in given code: "Identify the line number where a subprogram definition starts", "Identify the keyword used for selection" (it is \`if\`, not \`while\`).`,
tip: `Give the full line range for a selection (every line of the if/elif/else), not just the if line. Repetition is while or for i in range; iteration is for item in a structure. You can look up terms in the PLS during the exam.`,
items: [
 {"k":"mcq","lvl":1,"q":"Which Python keyword is used for selection?","o":["while","for","if","def"],"a":2},
 {"k":"mcq","lvl":1,"q":"Which construct is a count-controlled loop?","o":["while","for","if","elif"],"a":1},
 {"k":"mcq","lvl":2,"q":"A flowchart has a decision box with an arrow leading back to an earlier step. Which construct is it showing?","o":["Sequence","Selection","Iteration","Subprogram"],"a":2},
 {"k":"ans","lvl":2,"q":"In this code, on which line does a subprogram definition start?\n```\n1 total = 0\n2 def add(a, b):\n3     return a + b\n4 total = add(3, 4)\n```","a":["2"]}
]},
"6.2.2": { t: "Sequence, selection, repetition, iteration",
learn: `### Selection
\`\`\`python
if mark >= 70:
    grade = 'A'
elif mark >= 50:
    grade = 'B'
else:
    grade = 'C'
\`\`\`
Order matters: test the highest boundary first.

### Count-controlled iteration
\`\`\`python
for i in range(1, 13):           # 1 to 12
    print(i, 'x', n, 'is', i * n)
\`\`\`
### Condition-controlled iteration
\`\`\`python
guess = int(input())
while guess != secret:
    guess = int(input())
\`\`\`
### Nesting
Loops and ifs can be nested inside each other. Indentation shows nesting.

### Repeat until valid
\`\`\`python
age = int(input('Age: '))
while age < 0:
    age = int(input('Age: '))
\`\`\`
The PLS has no REPEAT ... UNTIL loop and no break statement. Ask once before the loop and again inside it, so the loop has a single exit.`,
tip: `Follow the indentation shown in the comments. Many printed 'Ignition' even for an invalid countdown because the print was at the wrong level. Test with invalid data.`,
items: [
 {"k":"code","lvl":2,"q":"Ask for a number n and print the multiplication table in the format '1 x n is n' for 1 to 12.","start":"","tests":[{"in":["2"],"out":["1 x 2 is 2","5 x 2 is 10","12 x 2 is 24"]}],"sol":"n = int(input('Number: '))\nfor i in range(1, 13):\n    print(i, 'x', n, 'is', i * n)"},
 {"k":"code","lvl":3,"q":"Shop bonus: ask for shop income and pairs of shoes sold. If income >= 3000 AND pairs >= 10 print 'Bonus is 10% of salary'. Else if income >= 2000 AND pairs >= 5 print 'Bonus is 5% of salary'. Otherwise print 'No bonus'.","start":"","tests":[{"in":["3500","12"],"out":["Bonus is 10% of salary"]},{"in":["3500","7"],"out":["Bonus is 5% of salary"]},{"in":["2000","5"],"out":["Bonus is 5% of salary"]},{"in":["1999","20"],"out":["No bonus"]}],"sol":"income = int(input())\npairs = int(input())\nif income >= 3000 and pairs >= 10:\n    print('Bonus is 10% of salary')\nelif income >= 2000 and pairs >= 5:\n    print('Bonus is 5% of salary')\nelse:\n    print('No bonus')"},
 {"k":"code","lvl":4,"q":"Keep asking for ages until -1 is entered. Then print the number of ages entered and their average as a whole number (use int()). If no ages were entered, print 0 and 0.","start":"","tests":[{"in":["10","20","31","-1"],"out":["3","20"]},{"in":["-1"],"out":["0","0"]}],"sol":"count = 0\ntotal = 0\nage = int(input())\nwhile age != -1:\n    count = count + 1\n    total = total + age\n    age = int(input())\nif count > 0:\n    print(count)\n    print(int(total / count))\nelse:\n    print(0)\n    print(0)"},
 {"k":"predict","lvl":2,"q":"What does this print?","code":"for i in range(2, 11, 3):\n    print(i)","a":"2\n5\n8","why":"range(2, 11, 3) starts at 2 and adds 3 while below 11: 2, 5, 8."}
]},
"6.3.1": { t: "Data types, arrays and records",
learn: `## Data structures: arrays and records

A **data structure** stores several values under one name, so you can process them with a loop instead of separate variables.

### One-dimensional array (Python list)
\`\`\`python
scores = [56, 72, 81]
scores[0]           # 56 (indexes start at 0)
len(scores)          # 3
scores.append(90)
for s in scores: print(s)
\`\`\`
Arrays in the exam hold values of the **same data type**.

### Two-dimensional array
A table of rows and columns: \`grid[row][col]\`.
\`\`\`python
results = [[12, 15, 9], [8, 20, 11]]   # 2 rows, 3 columns
results[1][2]        # 11
for row in results:
    print(sum(row))
\`\`\`
### Records
A **record** groups related fields of **different types** about one thing, e.g. a pupil: name (string), age (integer), member (Boolean). In Python use a list \`['Ana', 15, True]\` or a dictionary \`{'name': 'Ana', 'age': 15}\`. A table of records is a list of records.

Why use arrays instead of many variables: one name, loops can process every item, works for any number of items, easier comparisons.

## Data types

| Type | Python | Example | Use |
|---|---|---|---|
| Integer | int | 42, -7 | whole numbers, counts |
| Real | float | 4.5, -0.25 | measurements, money with decimals |
| Boolean | bool | True, False | flags, conditions |
| Char | str of length 1 | 'A' | single characters |
| String | str | 'Hello' | text, also phone numbers and codes |

Why types matter: they decide **which operations are allowed** (you can't divide text), **how much memory** is used, and make validation possible.

Conversion (casting): \`int('12')\`, \`float('4.5')\`, \`str(99)\`, \`bool(0)\` is False.

Watch out: **telephone numbers and IDs are strings** (leading zeros, no arithmetic). **Age is an integer**, not real.`,
tip: `An array holds many items of the same data type; a record holds related items of different types. Start a real variable with a decimal (area = 0.0), not 0: this was the most frequent error.`,
items: [
 {"k":"code","lvl":3,"q":"Given the 2D list `sales` (each row is a salesperson's 4 quarterly sales), print each row total on its own line, then print the overall highest row total.","start":"sales = [[120, 80, 95, 110], [60, 70, 65, 90], [150, 140, 100, 130]]\n","tests":[{"in":[],"out":["405","285","520","520"]}],"sol":"sales = [[120, 80, 95, 110], [60, 70, 65, 90], [150, 140, 100, 130]]\nbest = 0\nfor row in sales:\n    total = 0\n    for v in row:\n        total = total + v\n    print(total)\n    if total > best:\n        best = total\nprint(best)"},
 {"k":"mcq","lvl":1,"q":"Most appropriate data type for the value 4.5?","o":["Boolean","Character","Integer","Real"],"a":3},
 {"k":"mcq","lvl":1,"q":"What values can a Boolean hold?","o":["0 to 9","True or False","Any text","One character"],"a":1},
 {"k":"mcq","lvl":2,"q":"Best data type for a mobile phone number such as 07700900123?","o":["Integer","Real","String","Boolean"],"a":2,"why":"It has a leading zero and you never do arithmetic on it."},
 {"k":"predict","lvl":2,"q":"What does this print?","code":"print(type(7 / 2).__name__, 7 // 2)","a":"float 3"},
 {"k":"write","lvl":3,"marks":2,"q":"distance = (newSpeed + initialSpeed) / 2 * time. State the data type of distance and justify your answer.","pts":["Real / float","because it is the result of a division / can have a fractional (decimal) part"],"model":"Real, because the formula divides, so the result can contain decimals."}
]},
"6.3.2": { t: "Variables and constants",
learn: `A **variable** is a named memory location whose value **can change** while the program runs.

A **constant** is a named value that is **set once and does not change** during execution. Python has no enforced constants, so by convention they are written in UPPER_CASE at the top: \`VAT_RATE = 0.2\`, \`MAX_TRIES = 3\`. Pearson pseudocode: \`CONST REAL PI\` then \`SET PI TO 3.14159\`.

Purpose of a constant: store a value that will not change while the program runs.
Benefits of a constant:
- It cannot be changed by accident in the program.
- If the value needs updating (e.g. tax rate changes), it is changed **in one place**.
- The name makes the code easier to read than a "magic number".

**Initialise** variables before use: \`total = 0\` before a loop. Forgetting to initialise costs marks.`,
tip: `A reason for using a constant is NOT its definition or an example like PI. Say: 'the value only needs to be changed in one place'.`,
items: [
 {"k":"mcq","lvl":1,"q":"What is a variable?","o":["A value that never changes","A named memory location whose value can change","A type of loop","A built-in function"],"a":1},
 {"k":"write","lvl":2,"marks":1,"q":"State the purpose of a constant.","pts":["To store a value that does not change while the program is running"],"model":"To hold a value that will not change during execution."},
 {"k":"write","lvl":3,"marks":1,"q":"Give one benefit of using a constant rather than typing the value each time.","pts":["Only needs changing in one place / cannot be changed accidentally during execution / name makes code more readable"],"model":"If the value changes, it only needs updating in one place."},
 {"k":"code","lvl":2,"q":"Use a constant VAT_RATE = 0.2. Ask for a price (decimal) and print the price including VAT rounded to 2 decimal places using round().","start":"","tests":[{"in":["10"],"out":["12.0"]},{"in":["9.99"],"out":["11.99"]}],"sol":"VAT_RATE = 0.2\nprice = float(input())\nprint(round(price * (1 + VAT_RATE), 2))"}
]},
"6.3.3": { t: "String manipulation",
learn: `\`\`\`python
s = 'Computer'
len(s)          # 8
s[0]            # 'C'
s[-1]           # 'r'
s[0:3]          # 'Com'   (start included, end excluded)
s[3:]           # 'puter'
s[::-1]         # 'retupmoC' (reversed)
s.upper()       # 'COMPUTER'
s.lower()       # 'computer'
'put' in s      # True
s.find('put')   # 3   (-1 if not found)
s.count('o')    # 1
'a,b,c'.split(',')   # ['a', 'b', 'c']
'  hi  '.strip()     # 'hi'
'-'.join(['a', 'b']) # 'a-b'
ord('A')        # 65
chr(66)         # 'B'
\`\`\`
Strings are **immutable**: \`s[0] = 'X'\` causes an error. Build a new string instead.

Looping through characters:
\`\`\`python
vowels = 0
for ch in word.lower():
    if ch in 'aeiou':
        vowels = vowels + 1
\`\`\``,
tip: `Practise len(), slicing, upper(), lower(), find(), ord() and chr(). Check alphabet boundaries: 'A' to 'Z' includes both ends. Boundary mistakes were the most missed marks in the  cipher question.`,
items: [
 {"k":"predict","lvl":1,"q":"What does this print?","code":"s = 'Edexcel'\nprint(s[0:3], len(s))","a":"Ede 7"},
 {"k":"predict","lvl":2,"q":"What does this print?","code":"word = 'binary'\nprint(word[::-1].upper())","a":"YRANIB"},
 {"k":"predict","lvl":3,"q":"What does this print?","code":"data = 'Ali,15,Yes'\nparts = data.split(',')\nprint(parts[1] + parts[1])","a":"1515","why":"split gives strings; + joins them."},
 {"k":"code","lvl":2,"q":"Ask for a word and print the number of vowels (a, e, i, o, u) in it, upper or lower case.","start":"","tests":[{"in":["Education"],"out":["5"]},{"in":["rhythm"],"out":["0"]}],"sol":"word = input()\ncount = 0\nfor ch in word.lower():\n    if ch in 'aeiou':\n        count = count + 1\nprint(count)"},
 {"k":"code","lvl":3,"q":"A car registration code has 7 characters: 2 upper-case letters, 2 digits, 3 upper-case letters (e.g. AB12CDE). Ask for a code and print 'Valid' or 'Invalid'.","start":"","tests":[{"in":["AB12CDE"],"out":["Valid"]},{"in":["Ab12CDE"],"out":["Invalid"]},{"in":["AB1CDEF"],"out":["Invalid"]},{"in":["AB12CD"],"out":["Invalid"]}],"sol":"code = input()\nvalid = len(code) == 7\nif valid:\n    for i in range(7):\n        ch = code[i]\n        if i in (2, 3):\n            if not ch.isdigit():\n                valid = False\n        else:\n            if not (ch.isalpha() and ch.isupper()):\n                valid = False\nif valid:\n    print('Valid')\nelse:\n    print('Invalid')"},
 {"k":"code","lvl":4,"q":"Ask for a word and a decimal number. Print the word reversed, then the whole-number part of the number (e.g. 12.7 → 12), then the word repeated that many times... but only if the whole number is between 1 and 3; otherwise print 'Too many'.","start":"","tests":[{"in":["cat","2.9"],"out":["tac","2","catcat"]},{"in":["dog","7.1"],"out":["god","7","Too many"]}],"sol":"word = input()\nnum = float(input())\nprint(word[::-1])\nwhole = int(num)\nprint(whole)\nif 1 <= whole <= 3:\n    print(word * whole)\nelse:\n    print('Too many')"}
]},
"6.4.1": { t: "User input",
learn: `\`input()\` always returns a **string**. Convert it before doing arithmetic.
\`\`\`python
name = input('Enter your name: ')
age = int(input('Enter your age: '))
if age >= 18:
    print('Welcome,', name)
else:
    print('Sorry', name + ', you must be 18 or over')
\`\`\`
"Respond appropriately" means: clear prompts, a message for every possible input (including invalid input), and output that matches the wording asked for.

Menus:
\`\`\`python
choice = ''
while choice != '3':
    print('1 Add  2 Show  3 Quit')
    choice = input('Choice: ')
    if choice == '1': ...
    elif choice == '2': ...
\`\`\``,
tip: `Use the exact prompts and output messages given in the question, and convert input with int() or float() before doing arithmetic.`,
items: [
 {"k":"mcq","lvl":1,"q":"What data type does input() return?","o":["Integer","Whatever was typed","String","Real"],"a":2},
 {"k":"code","lvl":2,"q":"Ask for a temperature in Celsius (decimal). Print 'Freezing' if below 0, 'Hot' if above 30, otherwise 'Mild'.","start":"","tests":[{"in":["-2.5"],"out":["Freezing"]},{"in":["31"],"out":["Hot"]},{"in":["0"],"out":["Mild"]},{"in":["30"],"out":["Mild"]}],"sol":"t = float(input())\nif t < 0:\n    print('Freezing')\nelif t > 30:\n    print('Hot')\nelse:\n    print('Mild')"},
 {"k":"code","lvl":3,"q":"Write a menu loop. Repeatedly ask for a choice: 'A' adds 10 to a score (starting at 0), 'S' prints the score, 'Q' prints 'Bye' and ends. Any other input prints 'Invalid'.","start":"","tests":[{"in":["A","A","S","X","Q"],"out":["20","Invalid","Bye"]}],"sol":"score = 0\nchoice = ''\nwhile choice != 'Q':\n    choice = input('Choice: ')\n    if choice == 'A':\n        score = score + 10\n    elif choice == 'S':\n        print(score)\n    elif choice == 'Q':\n        print('Bye')\n    else:\n        print('Invalid')"}
]},
"6.4.2": { t: "CSV files",
learn: `### Reading
\`\`\`python
file = open('scores.txt', 'r')
for line in file:
    line = line.strip()              # remove the newline
    parts = line.split(',')          # e.g. 'Ali,56' -> ['Ali', '56']
    name = parts[0]
    score = int(parts[1])
file.close()
\`\`\`
### Writing
\`\`\`python
file = open('results.txt', 'w')     # 'w' creates/overwrites
file.write('Ali,56\\n')               # write needs a string; add \\n yourself
file.close()
\`\`\`
- \`'r'\` read, \`'w'\` write (overwrites), \`'a'\` append (adds to the end).
- Always **close** the file (or use \`with open(...) as file:\` which closes automatically).
- Numbers read from a file are strings: convert with int()/float().
- Writing a list row: \`file.write(','.join(map(str, row)) + '\\n')\` or build the string yourself.

Order of steps for a processing task: open file → loop over lines → strip and split → convert → process → (write output) → close.`,
tip: `The most missed marks were naming the input and output files and using the given constants to open and close them. Use the right mode ('r', 'w', 'a'), strip and split each line, and close() every file.`,
items: [
 {"k":"mcq","lvl":1,"q":"Which mode opens a file to replace its contents?","o":["'r'","'w'","'a'","'x+'"],"a":1},
 {"k":"mcq","lvl":2,"q":"A line read from a file is '42\\n'. Which gives the integer 42?","o":["int(line)","line[0:1]","int(line.strip())","str(line)"],"a":2,"why":"int() can cope with surrounding whitespace in Python, but strip() is the reliable habit, and is needed before split or comparisons."},
 {"k":"code","lvl":3,"q":"The file emails.txt has one email address per line. Print each address that does NOT contain '@', then print how many were invalid.","start":"","files":{"emails.txt":"ana@school.org\nbadaddress.com\nli@mail.net\nno-at-sign\n"},"tests":[{"in":[],"out":["badaddress.com","no-at-sign","2"]}],"sol":"count = 0\nfile = open('emails.txt', 'r')\nfor line in file:\n    address = line.strip()\n    if '@' not in address:\n        print(address)\n        count = count + 1\nfile.close()\nprint(count)"},
 {"k":"code","lvl":4,"q":"scores.txt has lines like 'Ali,56'. Write each name with 'Pass' (>= 50) or 'Fail' to results.txt in the form 'Ali,Pass', one per line. Then print the number of passes.","start":"","files":{"scores.txt":"Ali,56\nBea,49\nCal,50\nDan,12\n"},"tests":[{"in":[],"out":["2"]}],"check":"r=open('results.txt').read().split()\nassert r==['Ali,Pass','Bea,Fail','Cal,Pass','Dan,Fail'], r","sol":"passes = 0\nout = open('results.txt', 'w')\nfile = open('scores.txt', 'r')\nfor line in file:\n    parts = line.strip().split(',')\n    if int(parts[1]) >= 50:\n        out.write(parts[0] + ',Pass\\n')\n        passes = passes + 1\n    else:\n        out.write(parts[0] + ',Fail\\n')\nfile.close()\nout.close()\nprint(passes)"},
 {"k":"code","lvl":5,"q":"Write the 2D list `tuna` to tuna.txt, one row per line with values separated by commas. Then read the file back and print the sum of the second column.","start":"tuna = [['T1', 45, 'A'], ['T2', 52, 'B'], ['T3', 38, 'A']]\n","tests":[{"in":[],"out":["135"]}],"check":"assert open('tuna.txt').read().strip().split('\\n')[0].replace(' ','')=='T1,45,A'","sol":"tuna = [['T1', 45, 'A'], ['T2', 52, 'B'], ['T3', 38, 'A']]\nf = open('tuna.txt', 'w')\nfor row in tuna:\n    f.write(row[0] + ',' + str(row[1]) + ',' + row[2] + '\\n')\nf.close()\ntotal = 0\nf = open('tuna.txt', 'r')\nfor line in f:\n    total = total + int(line.strip().split(',')[1])\nf.close()\nprint(total)"}
]},
"6.4.3": { t: "Validation",
learn: `**Validation** is an automatic check that input data is **reasonable / sensible / meets the rules** before it is processed. It cannot check that data is *correct* (a valid but wrong date still passes).

Types of validation check:
- **Range check**: between limits, e.g. 1-100.
- **Length check**: e.g. password at least 8 characters, code exactly 7.
- **Presence check**: something was entered.
- **Type check**: e.g. digits only (\`s.isdigit()\`).
- **Format check**: a pattern, e.g. two letters then two digits.
- **Lookup check**: value is in a list of allowed values.

Validation loop pattern (re-prompt until valid):
\`\`\`python
height = int(input('Height (1-100): '))
while height < 1 or height > 100:
    print('Out of range')
    height = int(input('Height (1-100): '))
\`\`\`
**Validation vs authentication** (Paper 1): validation checks data meets rules; authentication checks a user is who they claim to be (password, biometrics, 2FA).`,
tip: `Range checks: 'outside' needs or (x < 1 or x > 100); 'inside' needs and (x >= 1 and x <= 100).`,
items: [
 {"k":"mcq","lvl":1,"q":"Which validation check ensures a password is at least 8 characters?","o":["Range","Length","Presence","Lookup"],"a":1},
 {"k":"mcq","lvl":2,"q":"Which condition is TRUE when n is OUTSIDE the range 1 to 100?","o":["n >= 1 and n <= 100","n < 1 or n > 100","n < 1 and n > 100","n > 1 or n < 100"],"a":1,"mis":{"2":"No number can be both below 1 and above 100: that condition is never true."}},
 {"k":"write","lvl":3,"marks":2,"q":"Describe the difference between validation and authentication.","pts":["Validation checks that data entered is sensible / meets set rules (e.g. range, length, format)","Authentication checks the identity of a user (e.g. password/biometrics) before giving access"],"model":"Validation checks that input meets rules; authentication confirms who the user is."},
 {"k":"code","lvl":3,"q":"Ask for a height between 1 and 100 inclusive. Keep asking (printing 'Invalid') until a valid height is entered. Then print the area of a triangle with base 50: 0.5 × 50 × height.","start":"BASE = 50\n","tests":[{"in":["0","150","10"],"out":["Invalid","Invalid","250.0"]},{"in":["100"],"out":["2500.0"]}],"sol":"BASE = 50\nheight = int(input('Height: '))\nwhile height < 1 or height > 100:\n    print('Invalid')\n    height = int(input('Height: '))\nprint(0.5 * BASE * height)"},
 {"k":"code","lvl":4,"q":"Ask for a stock code of exactly 10 characters: 3 letters, then 4 digits, then 3 letters. Print 'Accepted' or 'Rejected'. Use slicing and isalpha()/isdigit().","start":"","tests":[{"in":["ABC1234XYZ"],"out":["Accepted"]},{"in":["AB12345XYZ"],"out":["Rejected"]},{"in":["ABC1234XY"],"out":["Rejected"]}],"sol":"code = input()\nif len(code) == 10 and code[0:3].isalpha() and code[3:7].isdigit() and code[7:10].isalpha():\n    print('Accepted')\nelse:\n    print('Rejected')"}
]},
"6.4.4": { t: "Authentication",
learn: `**Authentication** checks that users are **who they say they are**, before letting them in. Validation checks data is sensible; authentication checks identity. They are different things.

### ID and password
The user enters an ID (username) and a password. The program **looks up** the ID in its stored records and checks that the password stored with it matches.

### Lookup in a 2D list
\`\`\`
users = [["amy01", "Bl8ck!"],
         ["raj22", "t1ger#"],
         ["sam99", "pa55w0rd"]]

user_id = input("User ID: ")
password = input("Password: ")
found = False
for record in users:
    if record[0] == user_id and record[1] == password:
        found = True
if found:
    print("Access granted")
else:
    print("Access denied")
\`\`\`
Notes:
- Check the ID **and** the password from the **same record**. Checking "the ID is in the list" and "the password is in the list" separately would let amy01 log in with sam99's password.
- Give the **same message** whether the ID or the password was wrong, so an attacker cannot learn which IDs exist.

### Limiting attempts
\`\`\`
attempts = 0
granted = False
while attempts < 3 and not granted:
    ...ask and look up...
    attempts = attempts + 1
\`\`\`
Locking out after a few failed attempts slows down attackers who try thousands of passwords (a brute-force attack).

### Why authentication is needed
It stops unauthorised people accessing data or systems, protects personal data (a legal duty), and means actions can be traced to a user (accountability). Real systems store passwords **encrypted or hashed**, never as plain text.`,
tip: `Check the ID and password belong to the same record. A flag variable (found = False) set inside the loop and tested after it is the usual pattern.`,
items: [
 {"k":"mcq","lvl":1,"q":"What does authentication check?","o":["That data is sensible","That a user is who they claim to be","That a file is not corrupt","That a number is in range"],"a":1,"why":"Validation checks data; authentication checks identity."},
 {"k":"mcq","lvl":3,"q":"A program checks `user_id in ids and password in passwords` using two separate lists. What is wrong?","o":["Nothing","A user could log in with someone else's password, because the ID and password are not checked as a pair","It will always deny access","Lists cannot be searched"],"a":1},
 {"k":"code","lvl":3,"q":"The 2D list `users` holds [ID, password] records. Ask for an ID and a password (in that order). Print 'Access granted' if they match the same record, otherwise 'Access denied'.","start":"users = [['amy01', 'Bl8ck!'], ['raj22', 't1ger#'], ['sam99', 'pa55w0rd']]\n","tests":[{"in":["raj22","t1ger#"],"out":["Access granted"]},{"in":["raj22","pa55w0rd"],"out":["Access denied"]},{"in":["bob","x"],"out":["Access denied"]}],"sol":"users = [['amy01', 'Bl8ck!'], ['raj22', 't1ger#'], ['sam99', 'pa55w0rd']]\nuser_id = input('ID: ')\npassword = input('Password: ')\nfound = False\nfor record in users:\n    if record[0] == user_id and record[1] == password:\n        found = True\nif found:\n    print('Access granted')\nelse:\n    print('Access denied')"},
 {"k":"code","lvl":4,"q":"Same users list. Allow at most 3 attempts. Each attempt asks for an ID then a password. On a match print 'Welcome' and stop asking. After 3 wrong attempts print 'Locked'.","start":"users = [['amy01', 'Bl8ck!'], ['raj22', 't1ger#']]\n","tests":[{"in":["amy01","no","amy01","Bl8ck!"],"out":["Welcome"]},{"in":["a","b","c","d","e","f"],"out":["Locked"]}],"sol":"users = [['amy01', 'Bl8ck!'], ['raj22', 't1ger#']]\nattempts = 0\ngranted = False\nwhile attempts < 3 and not granted:\n    uid = input('ID: ')\n    pw = input('Password: ')\n    for record in users:\n        if record[0] == uid and record[1] == pw:\n            granted = True\n    attempts = attempts + 1\nif granted:\n    print('Welcome')\nelse:\n    print('Locked')"}
]},
"6.5.1": { t: "Arithmetic operators in code",
learn: `| Operation | Python | Example |
|---|---|---|
| Addition | + | 7 + 2 = 9 |
| Subtraction | - | 7 - 2 = 5 |
| Multiplication | * | 7 * 2 = 14 |
| Division | / | 7 / 2 = 3.5 |
| Integer division | // | 7 // 2 = 3 |
| Modulus (remainder) | % | 7 % 2 = 1 |
| Exponentiation | ** | 2 ** 3 = 8 |

Uses of %: odd/even test (\`n % 2 == 0\`), divisibility (leap years), wrapping round (\`(pos + shift) % 26\`), the last digit (\`n % 10\`).
Uses of //: number of full groups (\`people // 4\` cars), minutes to hours (\`m // 60\`).

**Order**: brackets, then \`**\`, then \`* / // %\`, then \`+ -\`. \`(a + b) / 2\` needs brackets; \`a + b / 2\` divides only b.

Results: \`/\` always gives a real (float). \`//\` and \`%\` on integers give integers. \`round(x, 2)\` rounds to 2 decimal places; \`int(x)\` cuts off the decimal part.`,
tip: `/ always gives a real number in Python 3 (7 / 7 = 1.0). Use // when you need a whole number.`,
items: [
 {"k":"code","lvl":3,"q":"Ask for a number of minutes and print it as hours and minutes, e.g. 135 → '2 hours 15 minutes'.","start":"","tests":[{"in":["135"],"out":["2 hours 15 minutes"]},{"in":["60"],"out":["1 hours 0 minutes"]}],"sol":"m = int(input())\nprint(m // 60, 'hours', m % 60, 'minutes')"},
 {"k":"code","lvl":4,"q":"Ask for a year and print 'Leap year' or 'Not a leap year'. A year is a leap year if divisible by 4 but not by 100, unless also divisible by 400.","start":"","tests":[{"in":["2024"],"out":["Leap year"]},{"in":["1900"],"out":["Not a leap year"]},{"in":["2000"],"out":["Leap year"]},{"in":["2027"],"out":["Not a leap year"]}],"sol":"y = int(input())\nif (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:\n    print('Leap year')\nelse:\n    print('Not a leap year')"},
 {"k":"code","lvl":4,"q":"Fence panels are 2 m long. Ask for the length and width of a rectangular site in metres (integers) and print the number of panels needed to go all the way round. Part panels must be rounded UP to a whole panel.","start":"PANEL = 2\n","tests":[{"in":["10","6"],"out":["16"]},{"in":["5","4"],"out":["9"]}],"sol":"PANEL = 2\nlength = int(input())\nwidth = int(input())\nperimeter = 2 * (length + width)\npanels = perimeter // PANEL\nif perimeter % PANEL != 0:\n    panels = panels + 1\nprint(panels)"}
]},
"6.5.2": { t: "Relational operators in code",
learn: `| Meaning | Python | Pseudocode |
|---|---|---|
| equal to | == | = |
| not equal to | != | <> |
| less than | < | < |
| greater than | > | > |
| less than or equal to | <= | <= |
| greater than or equal to | >= | >= |

A relational operator compares two values and gives a **Boolean** (True/False).
- \`=\` in Python **assigns**; \`==\` **compares**.
- "At least 50" is \`>= 50\`; "more than 50" is \`> 50\`; "up to 50" is \`<= 50\`.
- Strings compare alphabetically by character code: \`'apple' < 'banana'\` is True, but \`'Zebra' < 'apple'\` is also True (upper case codes are smaller).`,
tip: `Relational operators were among the most common errors in Paper 2. Check the boundary: does 'over 18' include 18?`,
items: [
 {"k":"predict","lvl":2,"q":"What does this print?","code":"a = 5\nb = 5\nprint(a >= b, a > b, a != b)","a":"True False False"},
 {"k":"predict","lvl":3,"q":"What does this print?","code":"print('Zebra' < 'apple', 'cat' < 'cot')","a":"True True"},
 {"k":"mcq","lvl":1,"q":"Which Python operator means 'not equal to'?","o":["<>","!=","=!","=/="],"a":1},
 {"k":"code","lvl":2,"q":"Ask for a whole-number score. Print 'Pass' if it is 40 or more, otherwise 'Fail'.","start":"","tests":[{"in":["40"],"out":["Pass"]},{"in":["39"],"out":["Fail"]}],"sol":"score = int(input('Score: '))\nif score >= 40:\n    print('Pass')\nelse:\n    print('Fail')"}
]},
"6.5.3": { t: "Logical operators in code",
learn: `- **AND**: True only if **both** conditions are True.
- **OR**: True if **at least one** condition is True.
- **NOT**: reverses True/False.

Python uses lower case: \`and\`, \`or\`, \`not\`.

\`\`\`python
if age >= 13 and age <= 19:          # inside a range
if mark < 0 or mark > 100:           # outside a range
if not found:                        # while not found
if 1 <= adults <= 4 and 1 <= children <= 6:
\`\`\`
Precedence: **NOT, then AND, then OR**. Use brackets to make meaning clear: \`(a or b) and c\`.

Logical operators combine **conditions**; relational operators **compare values**.`,
tip: `Each side of AND/OR must be a complete comparison: \`x > 5 and x < 10\`, never \`x > 5 and < 10\`.`,
items: [
 {"k":"predict","lvl":1,"q":"What does this print?","code":"print(True and False, True or False, not True)","a":"False True False"},
 {"k":"predict","lvl":3,"q":"What does this print?","code":"x = 7\nprint(x > 5 or x < 2 and x == 0)","a":"True","why":"AND binds first: (x < 2 and x == 0) is False; x > 5 is True; True or False = True."},
 {"k":"code","lvl":3,"q":"A family ticket needs 1-4 adults AND 1-6 children. Ask for adults then children and print 'Family ticket' or 'Not eligible'.","start":"","tests":[{"in":["2","3"],"out":["Family ticket"]},{"in":["0","3"],"out":["Not eligible"]},{"in":["4","7"],"out":["Not eligible"]},{"in":["1","6"],"out":["Family ticket"]}],"sol":"adults = int(input())\nchildren = int(input())\nif adults >= 1 and adults <= 4 and children >= 1 and children <= 6:\n    print('Family ticket')\nelse:\n    print('Not eligible')"}
]},
"6.6.1": { t: "Built-in, library and your own subprograms",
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
\`\`\`

### Library subprograms in the PLS
Import a library at the **top** of the program, then call its subprograms with the library name and a dot.
| Library | Subprograms in the PLS |
|---|---|
| random | \`random.randint(a, b)\` (whole number from a to b, **both included**), \`random.random()\` (real number from 0.0 to 1.0) |
| math | \`math.ceil(x)\`, \`math.floor(x)\`, \`math.sqrt(x)\`, \`math.pi\` |
| time | \`time.sleep(seconds)\` |
| turtle | drawing: \`turtle.Turtle()\`, \`forward\`, \`back\`, \`left\`, \`right\`, \`penup\`, \`pendown\`, \`pencolor\`, \`pensize\`, \`setheading\`, \`setposition\`, \`circle\`, \`begin_fill\`, \`end_fill\`, \`fillcolor\`, \`hideturtle\`, \`speed\`, \`turtle.done()\` |

\`\`\`
import random
dice = random.randint(1, 6)
print("You rolled", dice)
\`\`\`
Common errors: forgetting \`import random\` (NameError), or writing \`random.randint(6)\` with one argument (TypeError).`,
tip: `random.randint(1, 6) includes both 1 and 6. Import the library at the top of the program.`,
items: [
 {"k":"code","lvl":3,"q":"Using the constants given, roll a dice (random.randint) ROLLS times, print each roll, and print the total at the end. (The tests check that 3 rolls are printed and the total is consistent.)","start":"import random\nROLLS = 3\nSIDES = 6\n","tests":[],"check":"import re\nnums=[int(x) for x in re.findall(r'-?\\d+', __out__)]\nassert len(nums)>=4, 'Print three rolls then the total'\nr=nums[-4:-1]\nassert all(1<=v<=6 for v in r), 'Rolls must be 1-6'\nassert nums[-1]==sum(r), 'Total must equal the sum of the rolls'","sol":"import random\nROLLS = 3\nSIDES = 6\ntotal = 0\nfor i in range(ROLLS):\n    roll = random.randint(1, SIDES)\n    print(roll)\n    total = total + roll\nprint(total)"},
 {"k":"mcq","lvl":1,"q":"Which line is needed before using random.randint()?","o":["include random","import random","use random","random()"],"a":1},
 {"k":"mcq","lvl":2,"q":"Which values can random.randint(1, 6) return?","o":["1 to 5","0 to 6","1 to 6 inclusive","0 to 5"],"a":2,"why":"randint includes both ends."},
 {"k":"code","lvl":2,"q":"Import math. Ask for a real number r (the radius). Print the area of a circle (math.pi × r × r) rounded to 2 decimal places.","start":"","tests":[{"in":["1"],"out":["3.14"]},{"in":["2.5"],"out":["19.63"]}],"sol":"import math\nr = float(input('Radius: '))\nprint(round(math.pi * r * r, 2))"}
]},
"6.6.2": { t: "Functions and procedures",
learn: `## Passing data into and out of subprograms

- **Parameters** are the variables named in the subprogram definition that **receive** data.
- **Arguments** are the actual values passed when it is called.
- A **function** **returns** a value to where it was called. A **procedure** carries out a task but does **not return** a value.

\`\`\`python
def area(width, height):        # width, height are parameters
    return width * height       # function: returns a value

def show_banner(text):          # procedure: no return value
    print('*' * len(text))
    print(text)

a = area(4, 5)                  # 4 and 5 are arguments; a receives 20
show_banner('Hello')
\`\`\`
Similarities of functions and procedures: both are subprograms, both can take parameters, both are called by name, both can be reused.
Difference: a function returns a value; a procedure does not.

Why use parameters: the subprogram can work on **different data each time** it is called, without relying on global variables.

## Creating subprograms with parameters

\`\`\`python
def grade(mark):
    if mark >= 70:
        return 'A'
    elif mark >= 50:
        return 'B'
    return 'C'

def make_key(text, num):
    key = text[0:3].upper() + str(num * 2)
    return key

print(grade(64))              # B
print(make_key('pear', 21))   # PEA42
\`\`\`
Rules:
- Define with \`def name(parameters):\` **before** it is called.
- Use the parameters inside: don't ignore them and use input() instead.
- \`return\` sends a value back and ends the function immediately.
- Call the function and **use the returned value** (print it or store it).

Paper 2 often gives a function header and comments, then asks you to complete the body and call it ("comment-first coding"). Don't rewrite the logic in the main program instead.`,
tip: `'Identify the variable that receives the value calculated by the subprogram' means the variable on the left of the call, e.g. a in a = area(4, 5). Use the subprograms you are given.`,
items: [
 {"k":"mcq","lvl":1,"q":"Which type of subprogram must return a value?","o":["Procedure","Function","Iteration","Library"],"a":1},
 {"k":"write","lvl":2,"marks":2,"q":"Explain one difference between a function and a procedure.","pts":["A function returns a value (to the calling code)","whereas a procedure does not return a value / just performs a task"],"model":"A function returns a value to where it was called; a procedure does not."},
 {"k":"predict","lvl":2,"q":"What does this print?","code":"def double(n):\n    return n * 2\nx = double(3) + double(4)\nprint(x)","a":"14"},
 {"k":"write","lvl":3,"marks":2,"q":"Explain one reason why parameters are used to pass data into subprograms.","pts":["So the subprogram can be used with different values each time it is called / reused","without needing global variables, so it is self-contained / less risk of unintended changes"],"model":"Parameters let the same subprogram process different data on each call without using globals."},
 {"k":"predict","lvl":4,"q":"What does this print?","code":"def mystery(word, a, b):\n    count = 0\n    for i in range(a, b + 1):\n        if word[i] in 'aeiou':\n            count = count + 1\n    return count\nprint(mystery('educational', 3, 6))","a":"2","why":"Indexes 3-6 are 'c','a','t','i' → 'a' and 'i'."},
 {"k":"code","lvl":2,"q":"Write a function cube(n) that returns n cubed. Then print cube(3).","start":"","tests":[{"in":[],"out":["27"]}],"check":"assert cube(2)==8 and cube(-1)==-1","sol":"def cube(n):\n    return n ** 3\nprint(cube(3))"},
 {"k":"code","lvl":3,"q":"Complete the function get_hex(n) that returns the hexadecimal digit (as a string) for n from 0 to 15, e.g. 11 → 'B'. Then ask the user for a number; if it is between 0 and 15 print get_hex(number), otherwise print 'Out of range'.","start":"def get_hex(n):\n    # return one hex digit\n    pass\n","tests":[{"in":["11"],"out":["B"]},{"in":["7"],"out":["7"]},{"in":["16"],"out":["Out of range"]}],"check":"assert get_hex(15)=='F' and get_hex(0)=='0' and get_hex(10)=='A'","sol":"def get_hex(n):\n    digits = '0123456789ABCDEF'\n    return digits[n]\nnumber = int(input())\nif number >= 0 and number <= 15:\n    print(get_hex(number))\nelse:\n    print('Out of range')"},
 {"k":"code","lvl":4,"q":"Write make_key(pString, pNum) that returns the first 3 letters of pString in upper case followed by pNum doubled, then the last letter of pString. Ask for a word and a number, call the function, print the key.","start":"def make_key(pString, pNum):\n    pass\n","tests":[{"in":["pear","21"],"out":["PEA42r"]}],"check":"assert make_key('banana', 5)=='BAN10a'","sol":"def make_key(pString, pNum):\n    return pString[0:3].upper() + str(pNum * 2) + pString[-1]\nword = input()\nnum = int(input())\nprint(make_key(word, num))"},
 {"k":"code","lvl":5,"q":"Write is_valid_binary(s) that returns True only if s is exactly 8 characters and every character is '0' or '1'. Write to_denary(s) that converts a valid 8-bit string to denary WITHOUT using int(s, 2). Ask for a pattern; print the denary value or 'Invalid'.","start":"","tests":[{"in":["10110011"],"out":["179"]},{"in":["1011"],"out":["Invalid"]},{"in":["10120011"],"out":["Invalid"]}],"check":"assert to_denary('11111111')==255 and to_denary('00000000')==0\nassert is_valid_binary('0000000a') is False","sol":"def is_valid_binary(s):\n    if len(s) != 8:\n        return False\n    for ch in s:\n        if ch != '0' and ch != '1':\n            return False\n    return True\n\ndef to_denary(s):\n    value = 0\n    for ch in s:\n        value = value * 2 + int(ch)\n    return value\n\npattern = input()\nif is_valid_binary(pattern):\n    print(to_denary(pattern))\nelse:\n    print('Invalid')"}
]},
"6.6.3": { t: "Global and local variables",
learn: `- A **local variable** is created inside a subprogram and can only be accessed **within that subprogram** (its scope). It exists only while the subprogram runs.
- A **global variable** is created in the main program (top level) and can be accessed **anywhere** in the program.

\`\`\`python
RATE = 0.1          # global (constant)
count = 0           # global variable

def interest(amount):
    extra = amount * RATE   # extra is local
    return extra

def increase():
    global count            # needed to CHANGE a global inside a function
    count = count + 1
\`\`\`
Why prefer local variables:
- Avoids accidental changes by other parts of the program.
- The same name can be reused in different subprograms without clashing.
- Memory is freed when the subprogram ends.
- Subprograms are self-contained, so easier to test and reuse.

Use globals sparingly, e.g. for values shared by the whole program.`,
tip: `Typical 1-mark questions: 'Where is a global variable declared?' → in the main program, outside any subprogram. 'Where can a local variable be accessed?' → only within the subprogram where it is declared.`,
items: [
 {"k":"mcq","lvl":1,"q":"Where can a local variable be accessed?","o":["Anywhere in the program","Only inside the subprogram where it is declared","Only in the main program","Only in loops"],"a":1},
 {"k":"write","lvl":2,"marks":2,"q":"Describe the difference between a local variable and a global variable.","pts":["A local variable is declared inside a subprogram and is only accessible within it","A global variable is declared in the main program and is accessible throughout the whole program"],"model":"Local: inside a subprogram, only usable there. Global: in the main program, usable everywhere."},
 {"k":"predict","lvl":3,"q":"What does this print?","code":"x = 5\ndef change():\n    x = 10\n    return x\nprint(change(), x)","a":"10 5","why":"x inside change() is a new local variable; the global x is untouched."},
 {"k":"write","lvl":4,"marks":2,"q":"Explain one reason why programmers prefer local variables in subprograms.","pts":["The variable cannot be accidentally changed by other parts of the program / names can be reused without clashes","so the subprogram is self-contained / easier to test, debug and reuse"],"model":"A local variable can't be changed by code elsewhere, so the subprogram is self-contained and easier to test and reuse."}
]}
});
