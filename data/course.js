// Course for 1CP2, in two tracks that share one engine:
//  - track "P2": Python for Paper 2. It follows the 20 "Coding from zero" starters (data/zero.js) and is shown on Learn.
//  - track "P1": Paper 1 theory (topics 1-5), one or two units per topic in specification order. Shown on the Paper 1 tab.
// Lessons marked paper:"both" teach a topic 1 statement through Python, so they live in the P2 track. The P1 track
// also teaches every one of those statements as theory (L46-L51), so the Paper 1 path covers all 45 Paper 1 statements.
// Paper 1 lessons never set code-writing tasks (Paper 1 is a written paper).
// Lesson ids (L01-L51) never change: they are stored in users' event logs and synced between devices.
// Today's sessions alternate between the tracks (ENGINE.nextLesson), following the focus setting.
// Each lesson teaches its statements (learn cards), checks them, and mixes in older statements (interleaving).
// stage: 1 Beginner, 2 Basic application, 3 Intermediate, 4 Exam standard, 5 Grade 8-9 challenge.
window.COURSE = [
 // ---------- Python (Paper 2) ----------
 {unit:"Start here", stage:1, track:"P2", lessons:[
  {id:"L01", title:"Your first real programs", c:["6.1.2","6.4.1"], paper:"P2"},
  {id:"L02", title:"Data types and variables", c:["6.3.1","6.3.2"], paper:"P2"},
  {id:"L03", title:"Arithmetic: //, % and **", c:["6.5.1","1.2.3"], paper:"both"}
 ]},
 {unit:"Making decisions", stage:2, track:"P2", lessons:[
  {id:"L05", title:"Comparisons", c:["6.5.2"], paper:"P2"},
  {id:"L06", title:"and, or, not", c:["6.5.3"], paper:"P2"}
 ]},
 {unit:"Loops and program structure", stage:2, track:"P2", lessons:[
  {id:"L09", title:"Sequence, selection, repetition, iteration", c:["6.2.2","1.2.1"], paper:"both"},
  {id:"L10", title:"Parts of a program", c:["6.2.1"], paper:"P2"},
  {id:"L12", title:"Flowcharts and pseudocode to Python", c:["6.1.3"], paper:"P2"}
 ]},
 {unit:"Errors and testing", stage:3, track:"P2", lessons:[
  {id:"L14", title:"Syntax, logic and runtime errors", c:["1.2.5","6.1.5"], paper:"both"},
  {id:"L15", title:"Test data and evaluating programs", c:["6.1.6","1.2.7"], paper:"both"},
  {id:"L16", title:"Validation", c:["6.4.3"], paper:"P2"},
  {id:"L17", title:"Readable code", c:["6.1.4"], paper:"P2"}
 ]},
 {unit:"Data structures and strings", stage:3, track:"P2", lessons:[
  {id:"L19", title:"Arrays, records and 2D lists", c:["1.2.2"], paper:"both"},
  {id:"L20", title:"String manipulation", c:["6.3.3"], paper:"P2"}
 ]},
 {unit:"Subprograms", stage:3, track:"P2", lessons:[
  {id:"L24", title:"Why subprograms?", c:["1.1.2","6.6.1"], paper:"both"},
  {id:"L25", title:"Functions and procedures", c:["6.6.2"], paper:"P2"},
  {id:"L26", title:"Local vs global", c:["6.6.3"], paper:"P2"},
  {id:"L27", title:"Decomposition and abstraction", c:["1.1.1","6.1.1"], paper:"both"}
 ]},
 {unit:"Files and authentication", stage:4, track:"P2", lessons:[
  {id:"L29", title:"CSV files", c:["6.4.2"], paper:"P2"},
  {id:"L35", title:"Authentication", c:["6.4.4"], paper:"P2"}
 ]},

 // ---------- Paper 1 theory ----------
 {unit:"Topic 1: Thinking and algorithms", stage:2, track:"P1", topic:"1", lessons:[
  {id:"L46", title:"Decomposition, abstraction and subprograms", c:["1.1.1","1.1.2"], paper:"P1"},
  {id:"L47", title:"Sequence, selection and iteration in algorithms", c:["1.2.1"], paper:"P1"},
  {id:"L48", title:"Variables, constants and arrays", c:["1.2.2"], paper:"P1"},
  {id:"L49", title:"Arithmetic, relational and logical operators", c:["1.2.3"], paper:"P1"},
  {id:"L11", title:"Trace tables", c:["1.2.4"], paper:"P1"}
 ]},
 {unit:"Topic 1: Errors, standard algorithms and logic", stage:3, track:"P1", topic:"1", lessons:[
  {id:"L50", title:"Syntax, logic and runtime errors", c:["1.2.5"], paper:"P1"},
  {id:"L34", title:"Searching and sorting", c:["1.2.6"], paper:"P1"},
  {id:"L51", title:"Testing, fitness for purpose and efficiency", c:["1.2.7"], paper:"P1"},
  {id:"L07", title:"Truth tables", c:["1.3.1"], paper:"P1"}
 ]},
 {unit:"Topic 2: Binary and hexadecimal", stage:2, track:"P1", topic:"2", lessons:[
  {id:"L04", title:"Why binary?", c:["2.1.1","2.1.3"], paper:"P1"},
  {id:"L22", title:"Two's complement", c:["2.1.2"], paper:"P1"},
  {id:"L23", title:"Binary addition, shifts and overflow", c:["2.1.4","2.1.5","2.2.4"], paper:"P1"},
  {id:"L08", title:"Hexadecimal", c:["2.1.6"], paper:"P1"}
 ]},
 {unit:"Topic 2: Representing data", stage:3, track:"P1", topic:"2", lessons:[
  {id:"L21", title:"7-bit ASCII", c:["2.2.1"], paper:"P1"},
  {id:"L30", title:"Images and sound", c:["2.2.2","2.2.3"], paper:"P1"},
  {id:"L31", title:"Units and file sizes", c:["2.3.1"], paper:"P1"},
  {id:"L32", title:"Compression", c:["2.3.2"], paper:"P1"}
 ]},
 {unit:"Topic 3: Computers", stage:3, track:"P1", topic:"3", lessons:[
  {id:"L13", title:"Inside the CPU", c:["3.1.1"], paper:"P1"},
  {id:"L33", title:"Storage and embedded systems", c:["3.1.2","3.1.3"], paper:"P1"},
  {id:"L28", title:"Operating systems and utilities", c:["3.2.1","3.2.2"], paper:"P1"},
  {id:"L18", title:"Robust software", c:["3.2.3"], paper:"P1"},
  {id:"L36", title:"Languages and translators", c:["3.3.1","3.3.2"], paper:"P1"}
 ]},
 {unit:"Topic 4: Networks", stage:4, track:"P1", topic:"4", lessons:[
  {id:"L37", title:"Why networks, LAN and WAN", c:["4.1.1","4.1.2"], paper:"P1"},
  {id:"L38", title:"The internet and topologies", c:["4.1.3","4.1.8"], paper:"P1"},
  {id:"L39", title:"Wired, wireless and speeds", c:["4.1.4","4.1.5"], paper:"P1"},
  {id:"L40", title:"Protocols and the TCP/IP model", c:["4.1.6","4.1.7"], paper:"P1"},
  {id:"L41", title:"Network security", c:["4.2.1"], paper:"P1"}
 ]},
 {unit:"Topic 5: Issues and impact", stage:4, track:"P1", topic:"5", lessons:[
  {id:"L42", title:"Environmental issues", c:["5.1.1"], paper:"P1"},
  {id:"L43", title:"Personal data and AI", c:["5.2.1","5.2.2"], paper:"P1"},
  {id:"L44", title:"Intellectual property", c:["5.2.3"], paper:"P1"},
  {id:"L45", title:"Malware and protection", c:["5.3.1","5.3.2"], paper:"P1"}
 ]}
];
