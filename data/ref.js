// Reference material for 1CP2.
// commandWords: Appendix 1 of the specification (Issue 1, January 2020), definitions quoted or lightly shortened.
// flowchart: Appendix 2. pls: condensed from the Programming Language Subset, version 6 (summer 2026).
window.REF = {
  commandWords: [
    ["Amend (P1: 1-6 marks, P2: 5-15)", "Requires changes or additions to code, or deletions or rearrangement of code."],
    ["Calculate (2-4 marks)", "Obtain a numerical answer, showing relevant working. If the answer has a unit, this must be included."],
    ["Complete (2-6 marks)", "Requires the completion of a table/diagram/algorithm (in any notation)."],
    ["Construct (2-4 marks)", "Usually requires creation of an artefact using subject-specific symbolic representation, rules and syntax (e.g. an expression for a file size)."],
    ["Convert (2-6 marks)", "Requires changing information from one symbolic representation to another. May require amending to provide new functionality."],
    ["Define (1-2 marks)", "The meaning of a term is expected, where there are different ways it can be described."],
    ["Describe (2-4 marks)", "Give an account of something. Statements need to be developed, as they are often linked, but do not need a justification or reason."],
    ["Discuss (6 marks)", "Identify the issue being assessed, explore all aspects of it, and investigate it by reasoning or argument."],
    ["Draw (2-6 marks)", "Produce a diagram, by ruler or freehand. May need labels or annotation."],
    ["Explain (2-4 marks)", "Justify or exemplify a point. The answer must contain reasoning; the mark points are linked (point + because/so)."],
    ["Give / State / Name (1 mark each)", "Synonyms: recall one or more pieces of information."],
    ["Identify (1 mark each)", "Select key information from a given stimulus, resource or set of options."],
    ["Write (P1: 1-6 marks, P2: 5-15)", "Create or manipulate an artefact using subject-specific notation (in Paper 2: a program in Python)."]
  ],
  flowchart: [
    ["Terminator (rounded rectangle)", "Denotes the start and end of an algorithm."],
    ["Process (rectangle)", "Denotes a process to be carried out."],
    ["Input/output (parallelogram)", "Denotes an input or output."],
    ["Decision (diamond)", "Denotes a decision to be made. Give it exactly two labelled exits (Yes/No)."],
    ["Flow line (arrow)", "Shows the logical flow of the program."],
    ["Pre-defined subprogram (rectangle with a double line at each side)", "Denotes a pre-defined subprogram."]
  ],
  pls: {
    source: "Pearson's 1CP2 Programming Language Subset, version 6 (summer 2026)",
    sections: [
      ["Data types and conversion", [["int, float, bool, str", "integer, real, Boolean, character/string"], ["int(x) str(x) float(x) bool(x) list(x)", "convert between types"], ["MAX_SIZE = 10", "constants are written in UPPER CASE by convention"], ["list", "used for arrays (same type) and records (mixed types); indexes start at 0; up to two dimensions: table[row][col]; no ragged lists"]]],
      ["Operators", [["+ - * /", "add, subtract, multiply, divide (always gives a real)"], ["//  %  **", "integer division, modulus, exponentiation"], ["== != > >= < <=", "relational"], ["and or not", "logical"]]],
      ["Constructs", [["if / elif / else", "selection; any number of elif; else optional"], ["while condition:", "pre-conditioned (condition-controlled) loop"], ["for i in range(start, stop, step):", "count-controlled; stop is not included; start defaults to 0, step to 1; negative step counts down"], ["for item in structure:", "iterate over every item (one dimension)"], ["# comment", "anything after # is a comment"]]],
      ["Subprograms", [["def name(a, b):", "procedure (no return value)"], ["def name(a, b): ... return (value)", "function: returns a value"]]],
      ["Screen and keyboard", [["print(item)", "display"], ["input(prompt)", "display the prompt and return the line typed, as a string"]]],
      ["Files (CSV text files)", [["f = open(name, \"r\")", "open for reading ('w' write, 'a' append)"], ["for line in f:", "read every line"], ["f.readlines() / f.readline()", "all lines as a list / one line ('' at the end of the file)"], ["f.write(aString) / f.writelines(list)", "write a string / a list of strings (add \"\\n\" yourself)"], ["f.close()", "close the file"]]],
      ["Built-in subprograms", [["len(x)", "length of a string or structure"], ["ord(char) / chr(int)", "character → code / code → character (first 128 match ASCII)"], ["range(start, stop, step)", "a sequence of numbers up to but not including stop"], ["round(x, n)", "round to n decimal places; nearest integer if n is left out"]]],
      ["List subprograms", [["lst.append(item)", "add to the end"], ["del lst[i]", "remove the item at index i"], ["lst.insert(i, item)", "insert before index i"], ["lst = [] / lst = list()", "an empty list"]]],
      ["String subprograms", [["s.find(sub, start, end)", "index of first match, or -1"], ["s.index(sub)", "index of first match; error if not found"], ["s.isalpha() s.isalnum() s.isdigit()", "all letters / letters or digits / all digits"], ["s.isupper() s.islower()", "all upper case / all lower case"], ["s.upper() s.lower()", "convert case"], ["s.replace(a, b)", "replace every a with b"], ["s.split(\",\")", "split into a list at each comma"], ["s.strip(char)", "remove char from both ends (no argument: whitespace, e.g. \"\\n\")"], ["\"{:>6.2f}\".format(x)", "format: < left, > right, width, .precision, type (e.g. f, d)"]]],
      ["Libraries", [["import random", "random.randint(a, b) (a to b inclusive), random.random() (0.0 to 1.0)"], ["import math", "math.ceil(x), math.floor(x), math.sqrt(x), math.pi"], ["import time", "time.sleep(seconds)"]]],
      ["Turtle graphics", [["screen = turtle.Screen()", "the window; screen.setup(width, height)"], ["turtle.mode(\"standard\") / (\"logo\")", "standard: starts facing east, angles anticlockwise. logo: starts facing north, angles clockwise"], ["turtle.screensize(w, h)", "size of the drawing canvas"], ["t = turtle.Turtle()", "make a turtle"], ["t.forward(n) t.back(n) t.left(deg) t.right(deg)", "move and turn"], ["t.setposition(x, y) t.setheading(deg) t.home() t.reset()", "position and direction"], ["t.penup() t.pendown() t.pencolor(\"red\") t.pensize(w)", "control the pen"], ["t.begin_fill() t.fillcolor(\"blue\") t.end_fill()", "filled shapes"], ["t.circle(radius, extent)", "circle (centre is radius units to the turtle's left); extent 180 = half circle"], ["t.speed(\"fastest\") t.hideturtle() t.showturtle()", "speed and visibility"], ["turtle.done()", "last line: keeps the window open"]]]
    ]
  }
};
