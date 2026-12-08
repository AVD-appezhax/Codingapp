// Topic 5: Issues and impact (1CP2). Teaching notes and assessment items per specification statement.
// Item kinds: mcq, ans (short exact answer), write (self-marked against mark points), predict (Python output),
// bug (find the faulty line), code (write Python, auto-tested), gen (generated).
// lvl: 1 Beginner, 2 Basic application, 3 Intermediate, 4 Exam standard, 5 Grade 8-9 challenge.
window.C = window.C || {};
Object.assign(window.C, {
"5.1.1": { t: "Environmental issues",
learn: `### Health
- Negative: eye strain, repetitive strain injury (RSI), back/neck problems from poor posture, sedentary lifestyle, sleep disruption from screens, stress/addiction.
- Positive: fitness trackers and wearables monitor heart rate, steps and sleep; health apps, telemedicine, remote monitoring of patients; medical imaging and AI diagnosis.

### Energy use
- Data centres, networks and billions of devices use large amounts of electricity (often from fossil fuels) → carbon emissions. Cooling data centres also uses energy and water.
- Technology can also **reduce** energy use: smart thermostats, efficient devices, video calls replacing travel.
- Users can reduce consumption: lower brightness, power-saving modes, switch off devices, keep devices longer.

### Resources
- Devices need **finite resources**: rare earth metals, gold, cobalt, lithium. Mining damages the environment and communities.
- **E-waste**: discarded devices contain toxic materials (lead, mercury); often shipped abroad and dumped.
- Reduce impact: repair, reuse, refurbish, buy second-hand, recycle responsibly, keep devices longer, choose manufacturers with take-back schemes.`,
tip: `For 'explain one way to reduce environmental impact': action + effect, e.g. 'keep the phone for longer instead of upgrading (1), so fewer raw materials are mined and less e-waste is produced (1)'.`,
items: [
 {"k":"write","lvl":1,"marks":1,"q":"Give one way a smartphone user could reduce energy consumption.","pts":["Lower screen brightness / power-saving mode / turn off when not in use / disable unused features (Wi-Fi, GPS)"],"model":"Use low-power mode."},
 {"k":"write","lvl":2,"marks":2,"q":"Explain one way, other than reducing energy consumption, that a person could reduce the environmental impact of their smartphone.","pts":["Keep it longer / repair it / buy refurbished / recycle it properly","so fewer resources (rare metals) are extracted / less e-waste goes to landfill"],"model":"Recycle it properly so materials are recovered and toxic waste isn't dumped."},
 {"k":"write","lvl":4,"marks":6,"q":"Discuss the impact of wearable technology (e.g. fitness trackers) on people's health and the environment. (6 marks)","pts":["Positive health: sensors track heart rate/steps/sleep/location, encourage activity","Health monitoring can alert to problems early / share data with doctors","Negative health: anxiety/obsession over data, inaccurate readings","Privacy of sensitive health data (link to ethics)","Environmental: energy to charge devices and run data centres; rare materials and short lifespan create e-waste","Balanced conclusion weighing benefits against impacts"],"model":"Balanced discussion of health benefits and risks plus environmental costs, with a conclusion."}
]},
"5.2.1": { t: "Personal data: ethics and law",
learn: `### Privacy
- Organisations collect large amounts of **personal data** (location, browsing, purchases, health). Risks: misuse, selling to third parties, **surveillance** (CCTV, facial recognition, tracking), data breaches.
- Issues to weigh: **consent** (did people agree?), purpose, security of stored data, how long it is kept, people's right to see their data.

### Inclusion
- **Digital divide**: not everyone can afford devices/internet or has the skills (older people, poorer communities, rural areas, developing countries).
- **Accessibility**: technology must work for people with disabilities: screen readers, captions, adjustable text size, voice control, colour-blind-friendly design.
- Technology can increase inclusion (remote work/learning, assistive tech) or exclude.

### Professionalism
Computer scientists should:
- **Follow the law** (data protection, copyright, computer misuse).
- **Follow a professional code of conduct** (e.g. belong to a professional body such as the BCS).
- Act with **integrity and honesty**, only work within their competence, and **keep skills up to date** (CPD).
- Respect **confidentiality**, consider the **public interest** and the impact on society.`,
tip: `Cover both sides of data protection: the rights of the person (consent, seeing and correcting their data) and the duties of the organisation (keep it secure and accurate, collect only what is needed, keep it no longer than needed).`,
items: [
 {"k":"write","lvl":2,"marks":2,"q":"Describe two ways a computer scientist can demonstrate professionalism.","pts":["Follow a professional code of conduct / belong to a professional body","Abide by the law (e.g. data protection, copyright) / keep skills up to date / work within competence / keep data confidential"],"model":"Follow a professional code of conduct; keep their skills up to date."},
 {"k":"write","lvl":3,"marks":2,"q":"Explain one way technology can reduce inclusion.","pts":["Some people cannot afford devices/internet or lack skills (digital divide) / some designs are inaccessible to disabled users","so they cannot access services (e.g. online banking, education, jobs) that others can"],"model":"People without devices or skills are excluded from services that are increasingly online-only."},
 {"k":"write","lvl":5,"marks":6,"q":"A research facility wants to install CCTV with facial recognition around its site. Discuss the ethical and legal issues. (6 marks)","pts":["Privacy of employees and passers-by being filmed","Consent: are people informed / can they opt out","Data protection: personal data must be stored securely, kept only as long as needed, used only for stated purpose","Surveillance/trust: monitoring may affect morale; risk of misuse or function creep","Security of the footage: breaches, who has access","Benefits (security, safety) weighed against issues with a conclusion"],"model":"Balanced discussion: privacy, consent, data protection, security of footage vs safety benefits, conclusion."}
]},
"5.2.2": { t: "AI, machine learning and robotics",
learn: `### The terms
- **Artificial intelligence (AI)**: computer systems that do tasks that normally need human intelligence, such as recognising speech, making decisions or translating languages.
- **Machine learning (ML)**: a type of AI where the system **learns patterns from large amounts of training data** instead of being given every rule by a programmer. Its decisions depend on the data it was trained on.
- **Robotics**: machines that sense their surroundings and carry out physical actions, often controlled by AI (factory robots, delivery robots, self-driving cars).

### The four issues named in the spec
- **Accountability**: who is responsible when an AI makes a decision, such as refusing a loan or a job application? The decisions can be hard to explain, even for the developers, so people may not be able to challenge them.
- **Safety**: robots and self-driving vehicles act in the real world. A software error or an unexpected situation could injure people. Systems need thorough testing and ways for humans to stop them.
- **Algorithmic bias**: if the training data is biased or unrepresentative, the system's decisions will be too, e.g. face recognition that works worse for some ethnic groups, or a CV filter that favours one gender because past hiring did. The algorithm can make unfair decisions at a huge scale.
- **Legal liability**: when something goes wrong, the law has to decide who pays or is punished: the manufacturer, the programmer, the owner or the user? For example, a crash involving a self-driving car. Laws are still catching up with the technology.

### Also worth mentioning
- **Jobs**: automation can replace some jobs (and create others).
- **Privacy**: AI systems often need large amounts of personal data.
- **Benefits**: faster medical diagnosis, robots doing dangerous jobs, 24-hour services.

In a "discuss" question, give **both sides** and apply them to the scenario in the question.`,
tip: `Use the four words from the spec (accountability, safety, algorithmic bias, legal liability) and link each one to the scenario in the question.`,
items: [
 {"k":"write","lvl":4,"marks":6,"q":"Discuss the characteristics and impact of artificial intelligence. (6 marks)","pts":["Characteristics: performs tasks needing human intelligence; machine learning; trained on large data sets; neural networks","Recognises patterns, improves with more data, makes predictions/decisions","Benefits: medical diagnosis, efficiency/automation, personal assistants, safety (self-driving)","Drawbacks: bias from training data, job losses, accountability for errors","Privacy issues from data collection; misuse (deepfakes)","Balanced conclusion"],"model":"Explains how AI works (training on data) and weighs benefits against bias, jobs and privacy."},
 {"k":"mcq","lvl":2,"q":"A recruitment AI was trained on past hiring decisions that favoured one group. It now rejects applicants from other groups. This is an example of:","o":["Overflow","Algorithmic bias","Phishing","Lossy compression"],"a":1},
 {"k":"write","lvl":3,"marks":2,"q":"A self-driving car is involved in a crash. Explain one legal issue this raises.","pts":["Legal liability: it is unclear who is responsible / who pays","e.g. the manufacturer, the software developer or the owner, because no human was driving"],"model":"Legal liability: it is not clear whether the manufacturer, the programmer or the owner is responsible, because the car made the decision itself."},
 {"k":"write","lvl":4,"marks":6,"q":"A hospital plans to use an AI system to decide which patients are seen first. Discuss the ethical and legal issues. (6 marks)","pts":["Benefit: faster, consistent decisions; frees staff time","Algorithmic bias: training data may under-represent some groups, so they are wrongly ranked lower","Accountability: hard to explain why the AI ranked a patient; who answers to the patient/family?","Safety: a wrong decision could delay urgent treatment and harm patients; needs testing and a human able to override","Legal liability: if a patient is harmed, is the hospital, developer or doctor responsible?","Personal data: needs large amounts of sensitive medical data; must be kept secure and used lawfully"],"model":"It could speed up triage, but bias in the training data could rank some groups unfairly; decisions may be hard to explain, so accountability is unclear; errors could harm patients, so a doctor should be able to override it; liability for harm is uncertain; and sensitive medical data must be protected."}
]},
"5.2.3": { t: "Intellectual property",
learn: `### Intellectual property (IP)
Creations of the mind (software, music, designs, inventions) belong to their creator. Legal protection:
- **Copyright**: automatically protects original work such as **source code**, software, text, images, music from being **copied or distributed** without permission.
- **Patents**: protect **inventions** (a new process or device, e.g. a new hardware design or technical method) for a set period; others cannot make/sell it without a licence. Must be applied for.
- **Trademarks**: protect names and logos.
- **Licensing**: the owner grants others permission to use the software under conditions.

### Software licences
- **Proprietary / commercial**: pay to use; source code is **closed**; restrictions on copying, number of users/devices.
- **Open source**: source code is **available** to view, modify and share (under the licence terms); often free.
- **Freeware / shareware**: free to use (shareware often a trial).

### Protecting software from illegal copying/distribution
Licence keys/product activation, online account checks, encryption of code, **compiling** (not distributing source code), copyright notices, digital rights management, legal action/enforcement.

### Cyber-security law
Laws make it illegal to gain **unauthorised access** to computers, to modify data or spread malware, and require organisations to **protect personal data** (data protection laws). Breaches can lead to fines and prosecution.`,
tip: `Match the protection to the thing: invention or hardware → patent; logo or slogan → trademark; code, text and music → copyright (automatic); licence = permission to use. Open source means the source code can be viewed and edited, not just 'anyone can use it'.`,
items: [
 {"k":"write","lvl":2,"marks":3,"q":"Give three types of legal protection a software team could use for its intellectual property.","pts":["Copyright","Patent","Trademark / licence agreement"],"model":"Copyright, patents, trademarks."},
 {"k":"mcq","lvl":2,"q":"Which licence lets users view and modify the source code?","o":["Proprietary","Open source","Shareware","Commercial"],"a":1},
 {"k":"write","lvl":5,"marks":6,"q":"Discuss how software can be protected from illegal copying and/or illegal distribution. (6 marks)","pts":["Copyright law protects source code automatically; legal action can be taken","Licence agreements set terms of use (number of users/devices)","Licence/product keys and online activation prevent installs without a valid key","Distribute compiled executables only so source code can't easily be copied/modified; obfuscation/encryption","Patents for novel processes; trademarks for brand","Evaluation: technical measures can be cracked, legal routes are costly/slow internationally; best to combine"],"model":"Legal and technical measures discussed, with their limitations and a conclusion."}
]},
"5.3.1": { t: "Malware and cyberattacks",
learn: `### Social engineering (exploiting **human behaviour**: tricking people)
- **Phishing**: fake emails/messages pretending to be from a trusted organisation, to trick people into revealing details or clicking a malicious link. Clues: generic greeting ("Dear Customer"), urgency/threats, spelling mistakes, mismatched or look-alike sender address/links (5afepayment.com).
- **Pharming**: malicious code or a compromised DNS **redirects** a user from a genuine website to a **fake** one that harvests their details, even if they typed the correct address.
- **Shoulder surfing**: watching someone enter a PIN/password (directly or via camera). Prevent with privacy screens, covering the keypad, being aware of surroundings, using biometrics.

### Technical weaknesses
- **Unpatched software**: known vulnerabilities that have been fixed by an update can be exploited until the patch is installed. Delaying patches leaves systems open.
- **USB devices**: can carry malware that runs when plugged in; can be used to steal data.
- **Digital devices**: phones, IoT devices with weak default passwords or no updates give a way in.
- **Eavesdropping**: intercepting data as it travels (e.g. on unencrypted Wi-Fi).

Other attacks: malware (viruses, worms, trojans, ransomware, spyware), brute-force password attacks, denial of service.`,
tip: `Describe the attack AND what it achieves: 'shoulder surfing is observing someone (1) to obtain their password or PIN (1)'.`,
items: [
 {"k":"mcq","lvl":1,"q":"An email pretending to be from a bank asks you to confirm your password. This is:","o":["Pharming","Phishing","Shoulder surfing","Eavesdropping"],"a":1},
 {"k":"mcq","lvl":2,"q":"Malicious code redirects you from a genuine website to a fake one. This is:","o":["Phishing","Pharming","Brute force","Unpatched software"],"a":1},
 {"k":"write","lvl":2,"marks":2,"q":"Describe what is meant by shoulder surfing.","pts":["Observing/watching someone (directly or with a camera)","as they enter sensitive information such as a PIN/password"],"model":"Watching someone type their PIN or password to steal it."},
 {"k":"write","lvl":3,"marks":2,"q":"Explain why delaying a software patch could pose a threat to network security.","pts":["Patches fix known vulnerabilities/security weaknesses","until it is installed attackers can exploit the known weakness to gain access"],"model":"The patch fixes a known flaw; until it is applied attackers can use that flaw."},
 {"k":"write","lvl":3,"marks":1,"q":"Explain what social engineering is.","pts":["Manipulating/tricking people (exploiting human behaviour) into revealing confidential information or giving access"],"model":"Tricking people into giving away information or access."}
]},
"5.3.2": { t: "Protecting systems and data",
learn: `**Encryption** converts readable **plaintext** into unreadable **ciphertext** using an algorithm and a **key**. Only someone with the right key can **decrypt** it back.

**Why**: if data is intercepted or stolen (e.g. over Wi-Fi, from a lost laptop, from a hacked server), it **cannot be understood**, so it stays confidential. Encryption does **not** stop data being intercepted or deleted; it makes intercepted data useless.

Uses: online banking/payments (HTTPS), stored passwords, bank card data in a ticket machine, messages, cloud storage, backups.

In context answers, say **what** data and **who** it is protected from: "so that if a hacker intercepts the customer's card number while it is transmitted, they cannot read it".

### Other ways to protect systems and data
- **Anti-malware software**: scans files and memory, compares them against known malware **signatures** and suspicious behaviour, and **quarantines or deletes** threats. It must be **kept up to date**, because new malware appears every day.
- **Encryption**: scrambles data with a key so that it is **unreadable without the key**. Stolen data is useless to the thief. It does not stop the theft itself.
- **Acceptable use policy (AUP)**: rules that users must agree to before using an organisation's systems, e.g. no installing software, no sharing passwords, no USB sticks. It reduces risky behaviour and makes clear what happens if the rules are broken.
- **Backup and recovery procedures**: regular copies of data kept **somewhere else** (off-site or in another location), with a tested plan to **restore** them. If ransomware encrypts files, or hardware fails, the data can be recovered without paying. A full backup copies everything; an incremental backup copies only what changed since the last backup.`,
tip: `'To stop hackers' is too vague: encryption makes intercepted data unreadable without the key. An acceptable use policy is a set of rules to change people's behaviour, not a technical control like a firewall.`,
items: [
 {"k":"write","lvl":1,"marks":1,"q":"State what is meant by the term 'encryption'.","pts":["Converting plaintext into ciphertext (unreadable form) using an algorithm/key so only authorised people can read it"],"model":"Scrambling data using a key so it cannot be understood without decrypting."},
 {"k":"mcq","lvl":2,"q":"What does encrypting data sent over a network achieve?","o":["It stops data being intercepted","It makes intercepted data unreadable without the key","It compresses the data","It ensures both sides use the same key"],"a":1},
 {"k":"write","lvl":3,"marks":1,"q":"A ticket machine reads bank cards. Give one reason why the card data is encrypted.","pts":["So that if the data is intercepted/stolen it cannot be read/understood by unauthorised people"],"model":"So anyone intercepting the card details cannot read them."},
 {"k":"gen","lvl":2,"g":"caesarEnc"},
 {"k":"gen","lvl":3,"g":"caesarDec"},
 {"k":"code","lvl":4,"q":"Write caesar(text, shift) that encrypts upper-case letters by the shift (which may be negative), wrapping around, and leaves other characters unchanged. Print caesar(input(), int(input())).","start":"def caesar(text, shift):\n    pass\n","tests":[{"in":["PIXEL","-4"],"out":["LETAH"]},{"in":["CLOUD","3"],"out":["FORXG"]},{"in":["XYZ ABC","3"],"out":["ABC DEF"]}],"sol":"def caesar(text, shift):\n    result = ''\n    for ch in text:\n        if 'A' <= ch <= 'Z':\n            pos = (ord(ch) - ord('A') + shift) % 26\n            result = result + chr(pos + ord('A'))\n        else:\n            result = result + ch\n    return result\n\nprint(caesar(input(), int(input())))"}
]}
});
