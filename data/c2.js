// Topic 2: Data (1CP2). Teaching notes and assessment items per specification statement.
// Item kinds: mcq, ans (short exact answer), write (self-marked against mark points), predict (Python output),
// bug (find the faulty line), code (write Python, auto-tested), gen (generated).
// lvl: 1 Beginner, 2 Basic application, 3 Intermediate, 4 Exam standard, 5 Grade 8-9 challenge.
window.C = window.C || {};
Object.assign(window.C, {
"2.1.1": { t: "Why computers use binary",
learn: `Computers are built from billions of **transistors**, tiny switches that are either **on or off**. Two states map naturally onto the two binary digits **1 and 0**. Two-state circuits are cheap, reliable and easy to distinguish even with electrical noise.

**Everything** a computer stores or processes is binary:
- **Numbers**: place values 128 64 32 16 8 4 2 1.
- **Text**: each character has a binary code (ASCII).
- **Images**: each pixel's colour is a binary number.
- **Sound**: each sample's amplitude is a binary number.
- **Program instructions**: machine code instructions are binary patterns fetched and executed by the CPU.

The same pattern can mean different things depending on how it is interpreted: 0100 0001 is 65 as a number, 'A' as ASCII.

**Number of patterns**: n bits give **2ⁿ** different patterns. 1 bit: 2, 4 bits: 16, 8 bits: 256, 16 bits: 65,536. To represent 64 different values you need 6 bits (2⁶ = 64).`,
tip: `n bits give 2ⁿ different patterns. 8 bits give 256, not 255 (255 is the largest value). This off-by-one cost marks.`,
items: [
 {"k":"mcq","lvl":1,"q":"Why do computers use binary?","o":["It is easier for humans to read","Their circuits (transistors) have two states, on and off","Binary uses less memory than denary","It was chosen at random"],"a":1},
 {"k":"mcq","lvl":2,"q":"How many different patterns can 6 bits represent?","o":["12","36","64","128"],"a":2,"mis":{"0":"That is 6 × 2, not 2⁶.","1":"That is 6², not 2⁶."}},
 {"k":"ans","lvl":2,"q":"What is the minimum number of bits needed to give every one of 200 students a unique ID number?","a":["8"],"why":"2⁷ = 128 is too few; 2⁸ = 256 is enough."},
 {"k":"write","lvl":2,"marks":2,"q":"Give two types of data, other than numbers, that computers represent in binary.","pts":["Text / characters","Images / sound / program instructions"],"model":"Text and sound."}
]},
"2.1.2": { t: "Unsigned and two's complement integers",
learn: `### Unsigned integers
All 8 bits count towards the value: range **0 to 255**.
Place values: 128 64 32 16 8 4 2 1.

### Two's complement signed integers
The most significant bit (MSB) has a **negative** place value: **-128** 64 32 16 8 4 2 1.
- If the MSB is 0 the number is positive and reads like unsigned.
- 1111 1011 = -128 + 64 + 32 + 16 + 8 + 2 + 1 = **-5**.
- Range in 8 bits: **-128 to +127**. There is only one zero.
- Ordinary binary addition works for positive and negative numbers, which is why computers use it.

**Denary to two's complement (negative number)**: write the positive number in 8-bit binary, **flip every bit**, then **add 1**.
-94: 94 = 0101 1110 → flip 1010 0001 → add 1 = **1010 0010**.
(Shortcut: copy the bits from the right up to and including the first 1, then flip the rest.)

**Two's complement to denary**: if the MSB is 1, use the -128 column: 1000 1001 → -128 + 8 + 1 = **-119**.

### How computers manipulate them
- Adding two numbers uses binary addition (see 2.1.4).
- Shifting left multiplies by 2 for each place; shifting right divides by 2. For a negative two's complement number use an **arithmetic** right shift so the sign bit is kept.`,
tip: `Always give all 8 bits, and don't forget the minus sign when converting a negative two's complement number back to denary.`,
items: [
 {"k":"gen","lvl":3,"g":"twos2den"},
 {"k":"gen","lvl":3,"g":"den2twos"},
 {"k":"mcq","lvl":2,"q":"What is the range of an 8-bit two's complement integer?","o":["0 to 255","-127 to +127","-128 to +127","-255 to +255"],"a":2}
]},
"2.1.3": { t: "Denary ↔ 8-bit binary",
learn: `Place values for 8 bits:
\`\`\`
128  64  32  16   8   4   2   1
\`\`\`
**Binary → denary**: add the place values where there is a 1.
1011 0011 = 128 + 32 + 16 + 2 + 1 = **179**.

**Denary → binary**: work from the left. If the place value fits, write 1 and subtract it; otherwise write 0.
77: 128 no (0), 64 yes (1, 13 left), 32 no, 16 no, 8 yes (5 left), 4 yes (1 left), 2 no, 1 yes → **0100 1101**.

Quick checks:
- Odd numbers end in 1.
- If the MSB is 1 the unsigned value is at least 128.
- 1111 1111 = 255; 1000 0000 = 128.

Always give 8 bits (with leading zeros) when the question says 8-bit.`,
tip: `Always write all 8 bits: 25 is 0001 1001, not 11001. Write the place values above the bits every time.`,
items: [
 {"k":"gen","lvl":1,"g":"bin2den"},
 {"k":"gen","lvl":1,"g":"den2bin"},
 {"k":"gen","lvl":2,"g":"bin2den"},
 {"k":"gen","lvl":2,"g":"den2bin"},
 {"k":"mcq","lvl":3,"q":"Which unsigned binary pattern must represent an even number greater than 128?","o":["0110 1110","1001 1011","1100 1010","0111 1111"],"a":2,"why":"MSB 1 means ≥128; LSB 0 means even."}
]},
"2.1.4": { t: "Binary addition and shifts",
learn: `### Binary addition rules
0+0 = 0, 0+1 = 1, 1+1 = 0 carry 1, 1+1+1 = 1 carry 1.
\`\`\`
  0101 1010   (90)
+ 0011 0111   (55)
  ---------
  1001 0001   (145)
\`\`\`
### Overflow
If the result needs **more bits than are available** (e.g. a 9th bit from adding two 8-bit numbers), the extra carry is lost and the stored result is wrong. This is an **overflow error**: the result is too large to fit in the number of bits available.

### Logical shift
All bits move left or right; **empty positions are filled with 0**; bits shifted out are lost.
- Left by n: multiplies an unsigned number by 2ⁿ (if no 1s fall off).
- Right by n: divides by 2ⁿ (losing any remainder).
0101 1100 logical right 2 → **0001 0111**.

### Arithmetic shift (for signed two's complement numbers)
- **Right**: the **sign bit (MSB) is copied** into the empty positions, keeping the sign. 1100 0101 arithmetic right 3 → **1111 1000**.
- Left: bits move left and 0s fill from the right (as logical left, but overflow happens if the sign bit changes).

Effect: arithmetic right by n divides a signed number by 2ⁿ (rounding down).`,
tip: `On an arithmetic right shift, keep the most significant bit the same and copy it into the gap. Logical shifts were mostly right; arithmetic shifts lost marks.`,
items: [
 {"k":"gen","lvl":2,"g":"binAdd"},
 {"k":"gen","lvl":3,"g":"shiftLogical"},
 {"k":"gen","lvl":4,"g":"shiftArith"},
 {"k":"write","lvl":3,"marks":2,"q":"Describe the binary shift that is equivalent to dividing an unsigned binary number by 4.","pts":["A (logical/arithmetic) right shift","by 2 places"],"model":"Shift right by two places."}
]},
"2.1.5": { t: "Overflow",
learn: `**Overflow** happens when the result of a calculation needs **more bits than are available** to store it.

Example in an 8-bit register (largest unsigned value 255):
\`\`\`
  1010 0000   (160)
+ 0111 0000   (112)
-----------
1 0001 0000   (272 needs 9 bits)
\`\`\`
Only 8 bits can be stored, so the register holds **0001 0000** (16) and the carry out of the leftmost bit is lost. The answer stored is **wrong**.

### Why it matters
- The program carries on with an incorrect value. That can cause a logic error, a crash, or something unsafe.
- In two's complement, adding two large positive numbers can give a result that looks **negative** (e.g. 100 + 50 in 8 bits gives 1001 0110, which reads as -106).
- A **left shift** can also overflow: bits pushed off the left are lost.

### How to spot it
- Unsigned: there is a carry out of the most significant bit.
- Two's complement: two positives give a negative, or two negatives give a positive.

### How to deal with it
Use more bits for the variable, or check the values before the calculation. Many processors set an **overflow flag** so the program can detect it.

When asked to "explain overflow", say it in terms of **the number of bits**: "the result is too large to be represented in the 8 bits available, so the extra bit is lost."`,
tip: `Explain overflow in terms of bits: the result needs more bits than are available, so the most significant bit is lost and the stored value is wrong.`,
items: [
 {"k":"gen","lvl":3,"g":"binAddOverflow"},
 {"k":"write","lvl":3,"marks":2,"q":"Two 8-bit numbers are added and the result is 1 0010 1100. Explain what has happened.","pts":["An overflow (error) has occurred","because the result needs 9 bits but only 8 are available, so the carry bit is lost / result is too large"],"model":"Overflow: the result needs more bits than the 8 available, so the 9th bit is lost and the stored value is wrong."},
 {"k":"mcq","lvl":2,"q":"The largest value an 8-bit unsigned register can hold is:","o":["128","255","256","127"],"a":1,"why":"8 bits give 2⁸ = 256 patterns: 0 to 255."},
 {"k":"write","lvl":3,"marks":2,"q":"Explain what is meant by overflow.","pts":["The result of a calculation is too large to be stored","in the number of bits available (so a bit is lost and the stored value is wrong)"],"model":"Overflow is when a result needs more bits than the register has, so the extra bit is lost and the stored value is incorrect."},
 {"k":"mcq","lvl":3,"q":"Two positive 8-bit two's complement numbers are added and the result has a 1 in the most significant bit. What has happened?","o":["Nothing: the answer is correct","Overflow: the true answer is above +127, so it looks negative","An underflow of the least significant bit","A logical shift"],"a":1,"why":"The largest positive 8-bit two's complement value is +127. A sum above that sets the sign bit, giving a wrong, negative-looking result."},
 {"k":"ans","lvl":3,"q":"How many bits are needed to store the result of 200 + 100 as an unsigned binary number?","a":["9"],"why":"300 is more than 255 (the 8-bit maximum) and at most 511 (the 9-bit maximum), so it needs 9 bits."}
]},
"2.1.6": { t: "Hexadecimal",
learn: `Hexadecimal is **base 16**: digits 0-9 then A=10, B=11, C=12, D=13, E=14, F=15.

**Why hex is used**: it is a **shorter, easier-to-read** way for **humans** to write binary. One hex digit represents exactly **one nibble (4 bits)**, so conversion is quick and errors are less likely (e.g. colour codes #FF8800, MAC addresses, memory addresses, error codes). The computer still stores everything in binary: hex is **not** processed faster and does **not** use less memory.

**Binary → hex**: split into nibbles from the right, convert each.
1011 1001 → 1011 = 11 = B, 1001 = 9 → **B9**.

**Hex → binary**: each digit becomes 4 bits.
3C → 0011 1100.

**Hex → denary**: first digit × 16 + second digit. B9 = 11 × 16 + 9 = 185.`,
tip: `Hex is easier for people to read, write and remember than long binary, and fewer mistakes are made. It does NOT use less storage: the computer still stores binary. Digits are 0 to 9 then A to F.`,
items: [
 {"k":"gen","lvl":1,"g":"bin2hex"},
 {"k":"gen","lvl":2,"g":"hex2bin"},
 {"k":"mcq","lvl":2,"q":"Which statement about hexadecimal is true?","o":["Computers process hex faster than binary","Hex uses less storage in RAM","One hex digit can be represented by one nibble","Hex uses base 6"],"a":2},
 {"k":"write","lvl":2,"marks":2,"q":"Explain why programmers use hexadecimal rather than binary.","pts":["It is shorter / easier for humans to read and remember","so there is less chance of making mistakes when reading/writing values (and it converts easily as one digit = 4 bits)"],"model":"Hex is shorter and easier to read than long binary strings, so errors are less likely; each digit maps to 4 bits."}
]},
"2.2.1": { t: "7-bit ASCII",
learn: `Every character is stored as a binary **code**. The computer and every program that reads the text must agree on the codes: that agreement is a **character set**.

### 7-bit ASCII
- Each character uses **7 bits**, giving 2⁷ = **128** codes (0 to 127).
- It covers upper and lower case English letters, the digits 0 to 9, punctuation, the space, and control characters such as line feed and carriage return.
- Codes are in order: if 'A' is 65, then 'B' is 66 and 'Z' is 90. 'a' is 97. The digit characters '0' to '9' are 48 to 57.
- Upper and lower case letters differ by 32, so 'a' - 'A' = 97 - 65 = 32.
- The character '7' is code 55, **not** the number 7. That is why \`'7' + '1'\` gives \`'71'\` in Python.

The PLS gives you two built-in functions that use these codes:
- \`ord('A')\` returns 65.
- \`chr(66)\` returns 'B'.

### Limits
128 codes is enough for English but not for other alphabets, accents or emoji. Text stored in 7 bits per character takes 7 bits × number of characters (in practice each character is usually stored in a byte).`,
tip: `ASCII in this course is 7-bit: 128 characters. A 6-bit answer cannot hold the full character set.`,
items: [
 {"k":"ans","lvl":1,"q":"How many characters can standard 7-bit ASCII represent?","a":["128"]},
 {"k":"gen","lvl":2,"g":"ascii"},
 {"k":"predict","lvl":2,"q":"What does this print?","code":"print(ord('C') - ord('A'), chr(ord('a') + 3))","a":"2 d"}
]},
"2.2.2": { t: "Bitmap images",
learn: `A bitmap image is a **grid of pixels** (picture elements). Each pixel's colour is stored as a binary number.
- **Colour depth**: the number of bits per pixel. n bits gives 2ⁿ colours. 1 bit: 2 colours (black/white). 8 bits: 256 colours. 24 bits: about 16.7 million colours.
- **Resolution**: the number of pixels, given as width × height (e.g. 1920 × 1080), or as pixel density in **pixels per inch (ppi)** / dots per inch.

Effects:
- Higher resolution → more pixels → more detail, larger file.
- Greater colour depth → more colours, more realistic image, but each pixel needs more bits so the file is larger.

**File size (bits) = width × height × colour depth**. Divide by 8 for bytes.

Metadata (width, height, colour depth) is also stored in the file so the image can be displayed correctly.`,
tip: `Image size (resolution) is width × height in pixels: give the unit. Colour depth is bits per pixel; n bits give 2ⁿ colours, so 1 bit gives only black and white.`,
items: [
 {"k":"mcq","lvl":1,"q":"What is a pixel?","o":["A bit of sound","The smallest element (dot) of a bitmap image","A colour","A type of compression"],"a":1},
 {"k":"ans","lvl":2,"q":"An image uses a colour depth of 8 bits. How many different colours can each pixel be?","a":["256"]},
 {"k":"write","lvl":3,"marks":2,"q":"Describe the effect on file size of increasing colour depth.","pts":["Each pixel requires more bits to store its colour","so the file size increases (for the same resolution)"],"model":"Each pixel needs more bits, so the overall file gets bigger."},
 {"k":"gen","lvl":3,"g":"imageSize"}
]},
"2.2.3": { t: "Representing sound",
learn: `Sound is an **analogue** wave: it varies continuously. To store it, the computer **samples** it:
1. A microphone converts sound into an analogue electrical signal.
2. An **analogue-to-digital converter (ADC)** measures the **amplitude** (height) of the wave at regular intervals. Each measurement is a **sample**.
3. Each sample's amplitude is rounded to the nearest available level and stored as a **binary number** with a fixed number of bits (**bit depth**).
4. The samples are stored in sequence in a file.

Key terms:
- **Sampling frequency (rate)**: number of samples per second, in **hertz (Hz)**. CD audio: 44.1 kHz.
- **Bit depth** (sample resolution): number of bits per sample. With n bits there are 2ⁿ possible amplitude levels.

On a graph: the smooth curve is the analogue sound wave; the stepped line/points are the digital samples.`,
tip: `Sample interval = the time between two samples. Sample rate = samples per second. Many mixed them up.`,
items: [
 {"k":"mcq","lvl":1,"q":"What is the sampling frequency?","o":["The number of bits per sample","The number of samples taken per second","The loudness of the sound","The length of the recording"],"a":1},
 {"k":"write","lvl":3,"marks":3,"q":"Describe the steps taken to convert an analogue sound into a digital sound file.","pts":["The amplitude of the sound wave is measured/sampled","at regular intervals (sampling frequency)","each sample is converted to a binary value (with a set bit depth) and stored in sequence"],"model":"Measure the wave's amplitude at regular intervals, convert each measurement to binary using the bit depth, and store the values in order."},
 {"k":"ans","lvl":3,"q":"Samples have amplitude values from 0 to 6. What is the minimum bit depth needed?","a":["3"],"why":"2 bits give 4 levels (0-3), not enough. 3 bits give 8 levels (0-7)."},
 {"k":"mcq","lvl":2,"q":"Which component converts an analogue signal to digital?","o":["DAC","ADC","CPU","Router"],"a":1}
]},
"2.2.4": { t: "Limits of the bits available",
learn: `A digital representation is only an **approximation** of the real analogue data. The number of bits available limits its quality.

**Sound**
- Higher **sampling frequency** → more samples per second → closer to the original wave, better quality, but larger file.
- Higher **bit depth** → more amplitude levels → each sample is more accurate (less rounding), better quality, but larger file.
- Too low a sampling rate misses changes in the wave between samples.

**Images**
- Higher **resolution** → more pixels → more detail, larger file.
- Higher **colour depth** → more colours, larger file.

**Numbers**
- With n bits, only 2ⁿ values exist: an 8-bit unsigned integer cannot store 256 or more (overflow). Real numbers may be stored only approximately.

The trade-off is always **quality vs file size**.`,
tip: `Answer 'impact of increasing sampling frequency' with both sides: better quality / more accurate, AND larger file size.`,
items: [
 {"k":"write","lvl":2,"marks":2,"q":"Give one impact of increasing the sampling frequency of a sound recording, and one drawback.","pts":["Impact: sound is more accurate / closer to the original / better quality","Drawback: file size is larger"],"model":"Better quality, larger file."},
 {"k":"mcq","lvl":2,"q":"Reducing bit depth from 16 to 8 bits will:","o":["Increase quality","Reduce the number of amplitude levels each sample can have","Increase file size","Change the sampling frequency"],"a":1}
]},
"2.3.1": { t: "Storage units and file sizes",
learn: `## Units: bits, bytes, kibibytes and kilobytes

| Unit | Size |
|---|---|
| bit | a single 0 or 1 |
| nibble | 4 bits |
| byte | 8 bits |
| **kibibyte (KiB)** | 2¹⁰ = **1,024** bytes |
| **mebibyte (MiB)** | 2²⁰ = 1,048,576 bytes |
| **gibibyte (GiB)** | 2³⁰ bytes |
| **tebibyte (TiB)** | 2⁴⁰ bytes |
| **kilobyte (kB)** | 10³ = **1,000** bytes |
| megabyte (MB) | 10⁶ bytes |
| gigabyte (GB) | 10⁹ bytes |
| terabyte (TB) | 10¹² bytes |

The **binary** prefixes (kibi, mebi...) are defined by the **IEC** and use powers of 2. The **decimal** prefixes (kilo, mega...) are SI units and use powers of 10. So 1 KiB > 1 kB.

Converting: bytes → KiB divide by 1024; bytes → MiB divide by 1024²; bytes → MB divide by 1000².

## Calculating file sizes

File storage is measured in **bytes**. Calculate in bits, then convert.

### Image
**size (bits) = width × height × colour depth**
1920 × 1080 pixels, 16-bit colour, in MiB:
\`(1920 × 1080 × 16) / 8 / 1024 / 1024\` = 3.96 MiB.

### Sound
**size (bits) = sampling frequency (Hz) × bit depth × duration (s) × channels**
44,100 Hz, 16-bit, 60 s, mono: 44100 × 16 × 60 = 42,336,000 bits = 5,292,000 bytes.

### Text
**size (bits) = number of characters × bits per character** (8 for extended ASCII).

### Steps
1. Write the expression with all values.
2. Divide by **8** to get bytes.
3. Divide by **1024** for each binary prefix step (KiB, MiB) or **1000** for decimal (kB, MB).
Examiners often accept an **expression** without the final value: "Construct an expression to show how the image size, in bytes, is calculated" → \`400 × 200 × 12 / 8\`.`,
tip: `Storage uses binary prefixes: KiB = 1024 bytes, MiB = 1024², GiB = 1024³, TiB = 1024⁴ bytes. Divide bits by 8 to get bytes, and put brackets round the whole expression before dividing by 1024. There is no calculator, so you may be asked for an expression, not a final number.`,
items: [
 {"k":"mcq","lvl":1,"q":"How many bits are in a nibble?","o":["2","4","8","16"],"a":1},
 {"k":"mcq","lvl":2,"q":"How many bytes are in 1 KiB?","o":["1000","1024","8","1,048,576"],"a":1},
 {"k":"write","lvl":2,"marks":2,"q":"Explain the difference between a kilobyte and a kibibyte.","pts":["A kilobyte is 1000 bytes (10³, SI/decimal)","A kibibyte is 1024 bytes (2¹⁰, IEC/binary)"],"model":"kB = 1000 bytes (powers of 10); KiB = 1024 bytes (powers of 2)."},
 {"k":"gen","lvl":3,"g":"units"},
 {"k":"gen","lvl":2,"g":"imageSize"},
 {"k":"gen","lvl":3,"g":"soundSize"},
 {"k":"gen","lvl":4,"g":"imageSizeMiB"},
 {"k":"write","lvl":3,"marks":2,"q":"Construct an expression to calculate the size in bytes of a 400 × 200 pixel image with a colour depth of 12 bits.","pts":["400 × 200 × 12 (in the numerator)","÷ 8"],"model":"(400 × 200 × 12) / 8"}
]},
"2.3.2": { t: "Compression: lossless and lossy",
learn: `## Compression: lossless and lossy

**Why compress?** Smaller files: **less storage space**, **faster transmission** / less bandwidth, faster downloads/streaming, fit within email attachment limits.

**Lossless compression**: reduces size **without losing any data**; the original can be **perfectly reconstructed**. Used for text, program code, spreadsheets and some images (PNG), where every bit matters. Example algorithm: run-length encoding (RLE).

**Lossy compression**: **permanently removes** data that is less noticeable to humans (e.g. sounds outside hearing range, subtle colour differences). The original **cannot be reconstructed**, but much greater reduction is possible. **JPEG** (images) and **MP3** (audio) are lossy.

Drawbacks of compression: time to compress/decompress; both ends need compatible software. Lossy: quality reduced, data permanently lost.

Choosing: text/code/legal documents → lossless. Photos/music/video for streaming → lossy is usually acceptable.

## Run-length encoding (RLE)

**Run-length encoding** is a **lossless** method that replaces a **run** of identical consecutive values with **one copy of the value and a count**.

Text: AAAABBBCCD → **4A3B2C1D** (or A4B3C2D1, depending on the format the question defines).
Image row: W W W W B B W W W W → 4W 2B 4W.

How it works:
1. Start with the first value, count = 1.
2. While the next value is the same, add 1 to the count.
3. When it changes (or the data ends), output count and value, then start counting the new value.

**When RLE works well**: data with **long runs** of repeated values (simple graphics, icons, large areas of one colour).
**When it fails**: data with **few repeats** (photos, normal text), e.g. ABCD → 1A1B1C1D, which is **larger** than the original. So RLE can increase file size.`,
tip: `Give the context reason: 'lossless, because it is a program file and any lost data would stop it working'. Explain RLE's suitability using the data given: 'the image has long runs of the same colour, so each run is replaced by a count and value, reducing size'.`,
items: [
 {"k":"mcq","lvl":1,"q":"Which is a lossy file format?","o":["PNG","TXT","MP3","ZIP"],"a":2},
 {"k":"write","lvl":2,"marks":2,"q":"Give two reasons for compressing a file before emailing it.","pts":["Reduces storage space required","Reduces transmission/upload time / meets attachment size limits / uses less bandwidth"],"model":"Takes less storage; sends faster and fits attachment limits."},
 {"k":"write","lvl":3,"marks":3,"q":"A student needs to compress the source code of a program. Identify the type of compression and justify it.","pts":["Lossless","because no data must be lost / the original must be perfectly reconstructed","otherwise the code would contain errors / not run"],"model":"Lossless, because the code must be restored exactly; losing any characters would break the program."},
 {"k":"mcq","lvl":2,"q":"Why might a lossy-compressed song sound worse than the original?","o":["It plays faster","Data has been permanently removed","It is stored in hexadecimal","The bit depth increased"],"a":1},
 {"k":"gen","lvl":2,"g":"rleEncode"},
 {"k":"gen","lvl":3,"g":"rleDecode"},
 {"k":"write","lvl":3,"marks":2,"q":"Explain why RLE might increase the size of a photograph file.","pts":["Photographs have few/no runs of identical consecutive pixels","so each pixel is stored with a count of 1 as well as its value, using more space"],"model":"There are very few repeated runs, so most values gain an extra count of 1, making the file bigger."},
 {"k":"code","lvl":4,"q":"Write rle(text) that returns the run-length encoding with the count before the character, e.g. rle('AAABCC') → '3A1B2C'. Print rle(input()).","start":"def rle(text):\n    pass\n","tests":[{"in":["AAABCC"],"out":["3A1B2C"]},{"in":["WWWWWWWWWWWWBWWWWWWWWWWWWBBB"],"out":["12W1B12W3B"]}],"check":"assert rle('')=='' and rle('Z')=='1Z'","sol":"def rle(text):\n    if text == '':\n        return ''\n    result = ''\n    count = 1\n    for i in range(1, len(text)):\n        if text[i] == text[i - 1]:\n            count = count + 1\n        else:\n            result = result + str(count) + text[i - 1]\n            count = 1\n    result = result + str(count) + text[-1]\n    return result\n\nprint(rle(input()))"}
]}
});
