// Topic 3: Computers (1CP2). Teaching notes and assessment items per specification statement.
// Item kinds: mcq, ans (short exact answer), write (self-marked against mark points), predict (Python output),
// bug (find the faulty line), code (write Python, auto-tested), gen (generated).
// lvl: 1 Beginner, 2 Basic application, 3 Intermediate, 4 Exam standard, 5 Grade 8-9 challenge.
window.C = window.C || {};
Object.assign(window.C, {
"3.1.1": { t: "Von Neumann and the fetch-decode-execute cycle",
learn: `### The von Neumann stored program concept
**Program instructions and data are both stored in the same main memory (RAM)**, as binary. The CPU fetches instructions from memory one at a time and runs them. To run a different program you just load different instructions: the hardware does not change.

### The parts
- **Main memory (RAM)**: holds the programs and data that are **currently in use**. Every location has an **address**. RAM is volatile: its contents are lost when the power goes off.
- **CPU**: processes the instructions.
  - **Control unit (CU)**: decodes instructions and sends control signals to coordinate the other parts; it controls the fetch-decode-execute cycle.
  - **Arithmetic logic unit (ALU)**: does calculations (add, subtract) and logical comparisons (AND, OR, greater than).
  - **Registers**: tiny, very fast storage locations inside the CPU, holding the instruction, data or address being worked on right now (for example the program counter holds the address of the next instruction).
- **Clock**: sends a regular pulse that keeps every step in time. Clock speed is measured in hertz (e.g. 3 GHz = 3 billion cycles per second).
- **Buses** (sets of parallel wires):
  - **Address bus**: carries the **address** of the memory location to read or write, from the CPU to memory. One direction only.
  - **Data bus**: carries the **data or instruction** between the CPU and memory. Both directions.
  - **Control bus**: carries **control signals** such as memory read, memory write and clock signals. Both directions.

### The fetch-decode-execute cycle
1. **Fetch**: the CPU puts the address of the next instruction on the **address bus**, sends a **memory read** signal on the **control bus**, and the instruction comes back on the **data bus**. The program counter goes up by one.
2. **Decode**: the **control unit** works out what the instruction means.
3. **Execute**: the instruction is carried out, e.g. the **ALU** does a calculation, or data is read from or written to memory.
Then it repeats, once per clock tick (at least), until the program ends.`,
tip: `Name the bus in full: 'address bus', not 'bus'. The clock connects to the control unit, not the buses. Say what each bus carries.`,
items: [
 {"k":"mcq","lvl":1,"q":"Which register holds the address of the next instruction to be fetched?","o":["Accumulator","Program counter","MDR","ALU"],"a":1},
 {"k":"mcq","lvl":2,"q":"Which bus is unidirectional?","o":["Data bus","Control bus","Address bus","All of them"],"a":2},
 {"k":"mcq","lvl":2,"q":"Which signal is sent on the control bus during the fetch stage?","o":["Memory write","Memory read","Memory delete","Interrupt clear"],"a":1},
 {"k":"write","lvl":2,"marks":2,"q":"State the two things stored in main memory according to the stored program concept.","pts":["Data","(Program) instructions"],"model":"Data and instructions."},
 {"k":"write","lvl":3,"marks":2,"q":"Describe the role of the ALU.","pts":["Carries out arithmetic calculations (e.g. addition, subtraction)","and logical operations / comparisons (e.g. AND, greater than)"],"model":"It performs arithmetic and logical operations."},
 {"k":"write","lvl":4,"marks":2,"q":"Describe how the address bus is used during the fetch-decode-execute cycle.","pts":["The CPU places an address (from the PC/MAR) on the address bus","to specify the location in main memory to read from/write to"],"model":"The CPU puts the address of the required memory location onto the address bus, so memory knows which location to read or write."},
 {"k":"write","lvl":4,"marks":4,"q":"Put these in order for one cycle: (A) the ALU performs a calculation; (B) the instruction is placed on the data bus; (C) the address of the next instruction is placed on the address bus; (D) the control unit decodes the instruction. Write the order and justify the first step.","pts":["C first","then B","then D","then A (A is the execute step)"],"model":"C, B, D, A."},
 {"k":"mcq","lvl":1,"q":"Which component controls the fetch-decode-execute cycle?","o":["RAM","Central processing unit","Hard disk","Address bus"],"a":1},
 {"k":"mcq","lvl":1,"q":"Where are programs held while they are running?","o":["Secondary storage","Main memory (RAM)","ROM","The keyboard"],"a":1},
 {"k":"write","lvl":3,"marks":3,"q":"Describe how the CPU, RAM and secondary storage work together when a user opens an app.","pts":["The app's program/data is copied from secondary storage","into RAM / main memory","the CPU fetches instructions from RAM and executes them"],"model":"The app is loaded from secondary storage into RAM, then the CPU fetches and executes its instructions from RAM."}
]},
"3.1.2": { t: "Secondary storage: magnetic, optical, solid state",
learn: `### Magnetic (hard disk drive)
- Spinning **platters** coated in magnetic material; a **read/write head** on an arm moves across them.
- Data is stored by **magnetising** tiny regions in one of two **polarities** (north/south) representing 1 and 0, arranged in **tracks and sectors**.
- Large capacity, low cost per GB, but moving parts make it slower and less robust.

### Optical (CD, DVD, Blu-ray)
- A **laser** reads a spinning **polycarbonate** disc. Data is stored as **pits and lands** along a spiral track.
- Light reflects differently from pits and lands (a change represents 1), detected by a sensor.
- Writable discs use a laser to change a dye layer. Portable and cheap, but small capacity and slow.

### Solid state (SSD, USB flash, SD card)
- **No moving parts**. Uses **flash memory**: transistors that **trap electrons** (in floating gates) to store charge; trapped charge or no charge represents the bits.
- Fast access, robust, silent, low power; more expensive per GB; limited number of write cycles.`,
tip: `Describing lasers/pits and lands for a magnetic question scored 0. Magnetic = platters, read/write head, magnetised polarity.`,
items: [
 {"k":"mcq","lvl":1,"q":"Which type of memory is volatile?","o":["ROM","RAM","Flash","Optical"],"a":1},
 {"k":"write","lvl":4,"marks":2,"q":"Explain the difference between the purposes of RAM and ROM.","pts":["RAM is volatile and holds the programs/data currently in use (can be written to)","ROM is non-volatile and holds the start-up/boot instructions that must not be lost when the power is off"],"model":"RAM: volatile working memory for running programs. ROM: non-volatile, keeps boot instructions with power off."},
 {"k":"mcq","lvl":1,"q":"Which storage type uses pits and lands?","o":["Magnetic","Optical","Solid state","RAM"],"a":1},
 {"k":"write","lvl":3,"marks":3,"q":"Describe how data is stored on a magnetic hard disk drive.","pts":["Data is stored on (spinning) platters with a magnetic coating","a read/write head on a moving arm magnetises areas of the surface","in one of two polarities to represent 1 and 0 (in tracks/sectors)"],"model":"The read/write head magnetises regions of the spinning platters with one of two polarities representing 1 and 0."},
 {"k":"write","lvl":2,"marks":2,"q":"Give two reasons why solid-state storage is used in smartphones.","pts":["No moving parts so robust / not damaged if dropped","Small/lightweight / low power / fast access / silent"],"model":"Robust with no moving parts; uses little power."}
]},
"3.1.3": { t: "Embedded systems",
learn: `An **embedded system** is a computer system with a **dedicated function** built **into a larger device**. Examples: washing machine controller, microwave, car engine management, fitness tracker, smart thermostat, ticket machine, TV remote.

Why they are needed / characteristics:
- Designed for **one specific task**, so hardware can be **optimised**: small size, **low power consumption**, low cost, low processor speed, little memory.
- **Program stored in ROM/flash** (firmware), so it starts instantly and rarely changes.
- Often use **sensors** (inputs) and **actuators** (outputs) and work in **real time**.
- Reliable, because they run one tested program.

Example (washing machine): a **water level sensor** checks the drum is full before the **heater** turns on; a **temperature sensor** controls the heater; a motor turns the drum.`,
tip: `Say what the embedded system controls, e.g. 'monitors the water temperature and turns the heater off when it reaches the set temperature'. Copying a label from the picture did not score.`,
items: [
 {"k":"mcq","lvl":1,"q":"Which is an embedded system?","o":["A desktop PC","A laptop","The controller in a washing machine","A web server"],"a":2},
 {"k":"write","lvl":2,"marks":2,"q":"Give two features of an embedded system.","pts":["Performs one dedicated/specific function / part of a larger device","Low power / small / low cost / program held in ROM/flash / limited memory / real time"],"model":"Dedicated to one task; low power."},
 {"k":"write","lvl":3,"marks":2,"q":"Explain one benefit of using an embedded system in a ticket vending machine.","pts":["Its hardware (processor, memory, power) can be chosen/optimised for just the one task","so it is cheaper / smaller / uses less power / more reliable than a general-purpose computer"],"model":"It is optimised for selling tickets only, so it is cheaper and more reliable than a general-purpose PC."},
 {"k":"write","lvl":3,"marks":2,"q":"A TV remote control contains an embedded system with a low clock speed. Explain why a low clock speed is suitable.","pts":["The tasks are simple (only sends a code when a button is pressed) so high speed is unnecessary","and a low clock speed uses less power, so the batteries last longer (and generates less heat)"],"model":"Its tasks are simple, and a slower CPU uses less power so batteries last longer."}
]},
"3.2.1": { t: "Operating systems",
learn: `An **operating system (OS)** is system software that **manages the computer's hardware and software resources** and provides a platform for applications to run.

Functions:
- **File management**: organises files into folders (hierarchical directories), names, saves, moves, deletes files; keeps track of where each file's blocks are on secondary storage; manages **access rights/permissions**.
- **Process management**: decides which process uses the CPU and for how long (**scheduling**), allowing **multitasking**. On a single CPU it switches between processes very quickly so they appear to run simultaneously. Handles interrupts.
- **Memory management**: allocates RAM to programs, keeps them separate, moves data to/from virtual memory.
- **Hardware / peripheral management**: communicates with devices through **device drivers**.
- **User interface**: GUI or command line so users can interact with the computer.
- **Security**: user accounts, passwords, permissions.

### Virtual memory (part of process management)
When RAM is full, the operating system uses part of **secondary storage** as if it were RAM. Processes (or parts of them) that are **not active right now** are moved out of RAM to this space, freeing RAM for the active ones. When an inactive process is needed again it is moved back into RAM. Secondary storage is much slower than RAM, so heavy use of virtual memory slows the computer down.

### File management
Files are kept in a **hierarchy**: a **root directory** at the top contains folders, which contain subfolders and files. The OS lets users create, name, move, copy and delete files and folders, and controls who can read or write each one.`,
tip: `Link each function to what it does. Process management includes virtual memory: inactive processes are moved out of RAM to secondary storage to free space, then moved back when needed. It is not cloud storage. File management uses a hierarchy of folders starting from a root directory.`,
items: [
 {"k":"mcq","lvl":2,"q":"Which uses storage space on the hard drive as additional memory?","o":["Cache","RAM","ROM","Virtual memory"],"a":3},
 {"k":"mcq","lvl":2,"q":"Which memory holds the BIOS/boot instructions?","o":["RAM","Cache","ROM","Virtual memory"],"a":2},
 {"k":"write","lvl":3,"marks":2,"q":"Describe what virtual memory is and when it is used.","pts":["Part of secondary storage (hard disk/SSD) used as if it were RAM","when RAM is full (to hold data/programs not currently needed)"],"model":"When RAM is full, part of the hard drive is used as an extension of RAM."},
 {"k":"write","lvl":2,"marks":3,"q":"The operating system provides a user interface. Give three other functions of an operating system.","pts":["File management","Process management / scheduling","Memory management / peripheral (hardware) management via drivers / security (user accounts)"],"model":"Manages files, processes and memory."},
 {"k":"write","lvl":3,"marks":2,"q":"Explain how an operating system lets a single CPU run several programs at once.","pts":["The OS scheduler gives each process a short time slice of CPU time in turn","switching between them so quickly they appear to run at the same time"],"model":"The scheduler switches the CPU rapidly between processes, giving each a time slice, so they seem to run simultaneously."},
 {"k":"write","lvl":4,"marks":4,"q":"Describe how an operating system manages the storage of a file on secondary storage.","pts":["Splits the file into blocks/sectors and allocates free space","keeps a record (file table) of where each block is stored","organises files into folders/directories with names and metadata","controls access permissions / retrieves blocks in order when the file is opened"],"model":"It allocates free blocks, records their locations in a file table, places the file in a directory, and controls permissions."}
]},
"3.2.2": { t: "Utility software",
learn: `**Utility software** performs **maintenance tasks** that keep the computer running well and securely.

- **File management/repair/conversion**: copy, move, rename; **repair corrupt files**; **convert** files between formats (e.g. JPEG to PNG, DOCX to PDF).
- **Compression**: reduces file size to save space or speed up transfer.
- **Defragmentation** (for magnetic HDDs): over time a file's blocks become **scattered** across the disk. Defragmenting **moves blocks of each file next to each other (contiguously)** and groups free space, so the read/write head moves less and files open faster. Not needed for SSDs (no moving heads; it also wears them).
- **Backup**: copies files to another location so they can be **restored** after loss, corruption or ransomware. Full vs incremental backups.
- **Anti-malware**: **antivirus** scans files for known virus signatures and suspicious behaviour, **quarantines/removes** infected files, scans in real time, updates its signature database; **anti-spyware** detects and removes software that secretly monitors the user.`,
tip: `Match the utility to the issue: corrupt file → repair; wrong format → conversion; slow HDD → defragmentation; lost files → backup/restore.`,
items: [
 {"k":"mcq","lvl":2,"q":"Which utility rearranges file blocks on a hard disk so each file is stored contiguously?","o":["Backup","Defragmentation","Compression","Antivirus"],"a":1},
 {"k":"write","lvl":2,"marks":2,"q":"An anti-virus program includes a virus removal function. Give two other functions it should include.","pts":["Scan files/memory for viruses (against a signature database) / real-time scanning","Quarantine infected files / update virus definitions / scheduled scans / alert the user"],"model":"Scanning for known signatures; quarantining infected files."},
 {"k":"write","lvl":3,"marks":2,"q":"Explain why defragmenting a magnetic hard disk can make files load faster.","pts":["Fragmented files are stored in blocks scattered across the disk; defragmenting puts each file's blocks next to each other","so the read/write head moves less / fewer seeks are needed to read the file"],"model":"Blocks of each file are placed together, so the head doesn't have to jump around the disk."},
 {"k":"mcq","lvl":2,"q":"Which is NOT an example of anti-malware?","o":["Antivirus","Anti-spyware","Firewall software","Defragmenter"],"a":3}
]},
"3.2.3": { t: "Robust software: audit trails and code reviews",
learn: `**Robust software** keeps working correctly and safely even with unexpected input, heavy use or deliberate attack. Software that is not robust has **vulnerabilities**: weaknesses an attacker can exploit, such as code that accepts any input without checking it.

### Why it matters
- Bugs and vulnerabilities can let attackers steal or change data, or crash systems.
- Fixing a problem after release is far more expensive, and damages users' trust.
- Organisations have legal duties to keep personal data secure.

### Ways to build robust code
- **Validate all input** (range, length, presence and pattern checks) so bad data cannot get in.
- Handle errors properly instead of crashing.
- **Test thoroughly**, with normal, boundary and erroneous data.
- Keep software **patched** and up to date.

### Ways to identify vulnerabilities (named in the spec)
- **Code reviews**: other programmers read through the source code looking for errors, insecure practices and weaknesses, e.g. missing validation or passwords written into the code. A second pair of eyes spots problems the author misses, before the software is released.
- **Audit trails**: a record (log) of **who** did **what** and **when** in a system: logins, file changes, failed password attempts. Reviewing the trail shows suspicious activity, how an attack happened, and which vulnerability was used, so it can be fixed. It also makes users accountable.`,
tip: `Name the method and say what it finds: a code review finds weaknesses in the source code before release; an audit trail shows who did what and when, so suspicious activity can be traced.`,
items: [
 {"k":"write","lvl":2,"marks":1,"q":"Describe what is meant by modular testing.","pts":["Testing each block of code/subprogram/module independently (as it is written)"],"model":"Testing each subprogram on its own as soon as it is written."},
 {"k":"write","lvl":2,"marks":2,"q":"State two ways in which code reviews help protect software from cyber attacks.","pts":["Identify code vulnerabilities / insecure code (e.g. lack of input validation)","Identify bad programming practices/shortcuts/bugs so they can be removed before release"],"model":"They find vulnerabilities such as missing validation, and remove bad practices before release."},
 {"k":"write","lvl":3,"marks":2,"q":"Explain how an audit trail helps protect a system.","pts":["It records who accessed/changed what and when","so suspicious activity can be detected and investigated / users are accountable"],"model":"It logs all actions with user and time, so unusual activity can be spotted and traced."},
 {"k":"mcq","lvl":2,"q":"What is an audit trail?","o":["A backup copy of all files","A record of who did what on a system and when","A list of bugs found in testing","A firewall rule"],"a":1,"why":"Audit trails log actions (logins, changes, failed attempts) with the user and time."},
 {"k":"write","lvl":3,"marks":2,"q":"Explain how a code review helps to make software more robust.","pts":["Other programmers read the source code","to find errors / vulnerabilities / insecure code (e.g. missing validation) so they are fixed before release"],"model":"Another programmer checks the code line by line and spots mistakes or security weaknesses the author missed, so they can be fixed before the software is released."}
]},
"3.3.1": { t: "Low-level and high-level languages",
learn: `### High-level languages (Python, Java, C#: all high-level: all high-level)
- Use English-like keywords and mathematical notation: **easy for humans to read, write and debug**.
- **Portable**: the same code can run on different processors (after translation).
- One statement may become many machine instructions.
- Must be **translated** by a compiler or interpreter.
- Less direct control of hardware; may produce less efficient code.

### Low-level languages
- **Machine code**: binary instructions the CPU executes directly.
- **Assembly language**: mnemonics (e.g. LDA, ADD, STO), one per machine instruction; translated by an **assembler**.
- **Processor-specific** (not portable).
- Benefits: **direct access to hardware** (registers, memory addresses), **fast and memory-efficient** code, small executables. Used for device drivers, embedded systems, parts of operating systems, where speed/size matter.
- Drawbacks: hard to write, read and debug; takes longer to develop; must be rewritten for different CPUs.

### Assemblers
An **assembler** translates assembly language into machine code. Each mnemonic becomes one machine code instruction. Assembly is written for one type of processor, so it is not portable.`,
tip: `Machine code is binary; assembly language uses mnemonics and is specific to one processor architecture. Benefits of low-level languages are direct control of the hardware and efficient code, not 'easier to write'.`,
items: [
 {"k":"write","lvl":2,"marks":1,"q":"Give one benefit of using a low-level programming language.","pts":["Direct control of hardware / faster execution / uses less memory / smaller code"],"model":"It allows direct access to hardware, giving fast, efficient code."},
 {"k":"write","lvl":2,"marks":1,"q":"Give one drawback of using a low-level programming language.","pts":["Harder/slower to write, read and debug / processor-specific so not portable"],"model":"Hard to write and debug."},
 {"k":"write","lvl":4,"marks":4,"q":"Describe two features of high-level languages that make them easier for programmers to use than low-level languages.","pts":["Readability: English-like keywords/syntax","so code is easier to understand and debug","Portability: not tied to one processor","so the same code can run on different computers (after translation)"],"model":"English-like syntax is easier to read and debug; portable code runs on different hardware."},
 {"k":"mcq","lvl":2,"q":"Which would most likely be written in a low-level language?","o":["A school's website","A device driver for a new graphics chip","A spreadsheet macro","A quiz app"],"a":1},
 {"k":"mcq","lvl":1,"q":"Which translator converts assembly language into machine code?","o":["Compiler","Interpreter","Assembler","Linker"],"a":2}
]},
"3.3.2": { t: "Compilers and interpreters",
learn: `Computers only run **machine code**. High-level code has to be **translated** first.

| | Compiler | Interpreter |
|---|---|---|
| How it translates | the **whole program** in one go, before it runs | **one line at a time**, as the program runs |
| Output | a separate **executable** file of machine code | no executable file; it runs the code directly |
| Running speed | runs **fast** once compiled | **slower**: each line is translated every time it runs |
| Errors | lists all errors after compiling; nothing runs until they are fixed | stops at the **first** error it reaches, so earlier lines have already run |
| Sharing | users get the executable, **not the source code**, and do not need the compiler | users need the interpreter and the source code |
| Best for | finished programs that need speed or to protect the source code | development and learning: quick to test and debug |

Python is normally run by an interpreter, which is why your program runs until it hits the line with the error.`,
tip: `A compiler translates but does not run the program; an interpreter translates and runs each line in turn. Say which one you mean in each comparison point.`,
items: [
 {"k":"mcq","lvl":2,"q":"Which translator does NOT need to be present in memory when the translated program runs?","o":["Interpreter","Compiler","Both","Neither"],"a":1},
 {"k":"write","lvl":3,"marks":2,"q":"Give one advantage of using an interpreter while developing a program.","pts":["Errors are reported immediately at the line where they occur / execution stops at the error","so debugging is easier/faster (no need to wait to compile the whole program)"],"model":"It stops at the line with the error, making debugging quicker."},
 {"k":"write","lvl":4,"marks":2,"q":"A game is run through an interpreter rather than compiled. Explain the likely impact on the player.","pts":["Each line is translated as it runs, so fewer instructions are executed per second","so gameplay may lag / be less responsive"],"model":"Translation during execution slows it, so the game may lag."},
 {"k":"write","lvl":5,"marks":6,"q":"Discuss the use of compilers and interpreters to translate programs written in high-level languages. (6 marks)","pts":["Compiler translates the whole program into an executable before it runs","Compiled code runs faster and needs no translator when run / source can be kept private","Compiler errors only reported after the whole program is compiled; recompile after changes","Interpreter translates and executes one line at a time","Interpreter is good for debugging/development: stops at the error; runs immediately","Interpreted code runs slower and the interpreter must be present each time; conclusion linking choice to purpose"],"model":"Balanced comparison of both with a justified conclusion."}
]}
});
