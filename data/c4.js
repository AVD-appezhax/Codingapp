// Topic 4: Networks (1CP2). Teaching notes and assessment items per specification statement.
// Item kinds: mcq, ans (short exact answer), write (self-marked against mark points), predict (Python output),
// bug (find the faulty line), code (write Python, auto-tested), gen (generated).
// lvl: 1 Beginner, 2 Basic application, 3 Intermediate, 4 Exam standard, 5 Grade 8-9 challenge.
window.C = window.C || {};
Object.assign(window.C, {
"4.1.1": { t: "Why computers are networked",
learn: `Connecting computers in a network allows:
- **Sharing resources/peripherals**: printers, scanners, storage.
- **Sharing files and data**: centralised file storage on a server.
- **Sharing an internet connection**.
- **Communication**: email, messaging, video calls.
- **Collaboration**: working on the same documents, online games.
- **Central management**: install software updates and run backups for all computers from one place; manage user accounts and security centrally; hot-desking (log on anywhere and get your files).

Drawbacks: cost of equipment and management, security risks (malware spreads, hacking), dependence on the server/network.`,
tip: `Each reason must be distinct: 'share files' and 'share data' count as one point.`,
items: [
 {"k":"write","lvl":1,"marks":2,"q":"Give two reasons why computers in an office are connected in a network.","pts":["Share peripherals (e.g. printers) / internet connection","Share files/data / communicate (email) / collaborate / central backups and updates"],"model":"To share a printer; to share files on a server."},
 {"k":"write","lvl":2,"marks":1,"q":"Give one security risk of connecting computers to a network.","pts":["Malware can spread between computers / hacking / unauthorised access / data interception"],"model":"Viruses can spread from one computer to others."},
 {"k":"mcq","lvl":1,"q":"Which is a reason for connecting computers in a network?","o":["To make each computer faster","To share resources such as printers, files and an internet connection","To stop viruses","To use less electricity"],"a":1}
]},
"4.1.2": { t: "LAN and WAN",
learn: `### LAN (local area network)
- Covers a **small geographical area**, e.g. one building or one site (a school, office or home).
- The **infrastructure** (cables, switches, wireless access points) is **owned and managed by the organisation** that uses it.
- Usually fast and reliable.

### WAN (wide area network)
- Covers a **large geographical area**: across cities or countries. It connects LANs together.
- Uses **infrastructure owned by other organisations** (telecoms companies) such as phone lines, fibre-optic cables and satellites, often **leased**.
- The **internet** is the largest WAN.

When you compare them, give a point for **both**: e.g. "A LAN covers a single site whereas a WAN covers a large geographical area" and "A LAN's hardware is owned by the organisation whereas a WAN uses leased infrastructure owned by telecoms companies".`,
tip: `Compare both networks in every point: size of area AND who owns the infrastructure.`,
items: [
 {"k":"write","lvl":2,"marks":2,"q":"Explain two differences between a LAN and a WAN.","pts":["A LAN covers a small geographic area (single site); a WAN covers a large area","A LAN's infrastructure is usually owned by the organisation; a WAN uses third-party/leased links"],"model":"LAN is a single site and owned by the organisation; WAN covers wide areas using links from telecom companies."},
 {"k":"mcq","lvl":1,"q":"Which describes a WAN?","o":["A network in a single building","A network covering a large geographical area, using infrastructure owned by telecoms companies","A network with no cables","A network of two computers"],"a":1},
 {"k":"mcq","lvl":2,"q":"The largest WAN in the world is:","o":["Wi-Fi","The internet","Ethernet","The world wide web"],"a":1,"why":"The internet is a network of networks. The world wide web is a service that runs on it."}
]},
"4.1.3": { t: "How the internet is structured",
learn: `## The internet, IP addressing and DNS

The **internet** is a **global network of networks**: a huge WAN of interconnected computers and networks using the TCP/IP protocols. The internet is the **infrastructure** (hardware and connections); the World Wide Web is one **service** that runs on it (others: email, file transfer, streaming, online games).

**Structure**: devices connect via an **ISP** (internet service provider); ISPs connect to each other through high-speed backbones; **routers** forward packets between networks towards their destination.

**IP addresses**: every device on the internet has a unique **IP address** used to identify it and route packets to it.

**DNS (domain name service/system)**: maps human-friendly **domain names** (www.example.com) to **IP addresses**.
1. You type a URL; the browser asks a **DNS server** for the IP address of the domain.
2. If that server doesn't know, it asks other DNS servers up the hierarchy.
3. The IP address is returned; the browser connects to the web server at that address.
Without DNS, people would need to remember numeric IP addresses.

## IPv4 and IPv6

**IP addressing standards** are needed so every device gets a **unique** address in an agreed format that all routers understand.

### IPv4
- **32 bits**, written as **4 denary numbers 0-255** separated by dots: \`192.168.0.3\`.
- About 4.3 billion (2³²) addresses: **not enough** for all the devices now online.

### IPv6
- **128 bits**, written as **8 groups of 4 hexadecimal digits** (each group 16 bits) separated by **colons**: \`2001:0db8:85a3:0000:0000:8a2e:0370:7334\`. That is **32 hex characters** in total.
- Leading zeros can be omitted and one run of zero groups can be replaced by \`::\`.
- 2¹²⁸ addresses: effectively unlimited.

**Why IPv6 was introduced**: the number of internet-connected devices grew so large that **IPv4 addresses ran out**; IPv6 provides vastly more unique addresses.

## Modem, router, switch, wireless access point

- **Modem**: converts **digital** signals from the network into **analogue** signals for transmission over telephone/cable lines, and back again (modulator-demodulator). Connects the home/office network to the ISP.
- **Router**: connects **different networks** together (e.g. the LAN to the internet) and **forwards packets** towards their destination using **IP addresses**; assigns local IP addresses.
- **Switch**: connects devices **within a LAN**; receives frames and sends them **only to the intended device** using **MAC addresses** (more efficient than a hub, which sends to all).
- **Wireless access point (WAP)**: lets **wireless devices** connect to a **wired** network; it is connected to the switch (or router) by a **cable**.

How they combine (typical): devices → **switch** (wired) / **WAP** (wireless, with the WAP wired to the switch) → **router** → **modem** → ISP → internet. A home "router" box usually combines all four.`,
tip: `Internet = the network of networks (the hardware); the WWW = web pages reached over it. To explain how data travels, describe packets passed from router to router, each using the destination IP address to choose the next hop.`,
items: [
 {"k":"mcq","lvl":1,"q":"What does DNS do?","o":["Encrypts web pages","Maps domain names to IP addresses","Sends email","Assigns MAC addresses"],"a":1},
 {"k":"write","lvl":2,"marks":2,"q":"Describe the difference between the internet and the world wide web.","pts":["The internet is a global network of interconnected networks (the infrastructure)","The WWW is a collection of web pages/resources accessed over the internet using HTTP (one service on the internet)"],"model":"The internet is the global network; the web is the pages accessed over it."},
 {"k":"write","lvl":3,"marks":3,"q":"Describe how DNS is used when a user types a web address into a browser.","pts":["The browser sends the domain name to a DNS server","The DNS server looks up the matching IP address (asking other DNS servers if needed)","The IP address is returned and the browser uses it to contact the web server"],"model":"The browser asks a DNS server for the domain's IP address; it is looked up (possibly via other servers) and returned so the browser can connect."},
 {"k":"mcq","lvl":1,"q":"How many bits are in an IPv4 address?","o":["8","32","64","128"],"a":1},
 {"k":"mcq","lvl":1,"q":"How many bits are in an IPv6 address?","o":["32","64","128","256"],"a":2},
 {"k":"write","lvl":2,"marks":2,"q":"Explain why IPv6 addressing was introduced.","pts":["IPv4 addresses (32-bit) were running out because of the growth in connected devices","IPv6 (128-bit) provides far more unique addresses"],"model":"IPv4's 32 bits couldn't give enough unique addresses for all devices; IPv6's 128 bits can."},
 {"k":"write","lvl":3,"marks":3,"q":"Describe the format of an IPv6 address.","pts":["128 bits in total","written as 8 groups/blocks of 16 bits","each group as 4 hexadecimal digits separated by colons (32 hex characters)"],"model":"128 bits shown as eight groups of four hex digits separated by colons."},
 {"k":"mcq","lvl":1,"q":"Which device converts between digital and analogue signals for a telephone line?","o":["Switch","Router","Modem","WAP"],"a":2},
 {"k":"mcq","lvl":2,"q":"Which device sends data only to the intended device on a LAN using MAC addresses?","o":["Modem","Switch","Router","Hub"],"a":1},
 {"k":"ans","lvl":3,"q":"A school network connects computers to the internet. Put these in order from the computers to the internet: router, switch, modem. (separate with spaces)","a":["switch router modem"]},
 {"k":"write","lvl":2,"marks":2,"q":"Describe the role of a router.","pts":["Connects different networks (e.g. LAN to the internet/WAN)","forwards/routes packets to their destination using IP addresses"],"model":"It joins networks and forwards packets toward their destination using IP addresses."},
 {"k":"write","lvl":3,"marks":3,"q":"A library has two wired desktops, a laptop with a wireless card, a switch and a WAP in a star topology. Describe the connections.","pts":["Each desktop connected to the switch by a wired link","The WAP connected to the switch by a wired link","The laptop connected wirelessly to the WAP"],"model":"Desktops wired to the switch; WAP wired to the switch; laptop wireless to the WAP."}
]},
"4.1.4": { t: "Wired vs wireless performance",
learn: `### Wired (Ethernet over copper twisted-pair or fibre-optic cable)
Data travels as **electrical signals in copper cables** or **light pulses in fibre-optic cables**.
- Advantages: **faster, more reliable** and stable connection; less **interference**; harder to intercept (more **secure**); lower latency.
- Disadvantages: **cables restrict movement**; installation costs and effort; trip hazards; extra devices need extra cables/ports.

### Wireless (Wi-Fi, Bluetooth, mobile data)
Data travels as **radio waves** through the air.
- Advantages: **mobility**, easy to add devices, no cables, cheaper to install.
- Disadvantages: **interference** from walls/other devices; signal weakens with distance; generally **slower**; signals can be **intercepted** (must be encrypted, e.g. WPA2/WPA3).

Wi-Fi typically uses the **2.4 GHz** and **5 GHz** frequency bands. Higher frequency = higher data rates but shorter range / poorer penetration of walls.`,
tip: `Bandwidth is the maximum amount of data that can be sent per second, not a distance. Latency is the delay between sending and receiving. Both were confused.`,
items: [
 {"k":"write","lvl":2,"marks":2,"q":"State two advantages of using wired rather than wireless connectivity.","pts":["Faster / higher bandwidth / lower latency","More reliable/stable / less interference / more secure (harder to intercept)"],"model":"Faster and more secure."},
 {"k":"write","lvl":2,"marks":2,"q":"State two disadvantages of wired rather than wireless connectivity.","pts":["Cables restrict movement / devices fixed in place","Cost and effort of installing cables / trip hazard / less flexible to add devices"],"model":"Users can't move around; cabling is expensive to install."},
 {"k":"write","lvl":3,"marks":2,"q":"Describe how data is transmitted in a wired network and in a wireless network.","pts":["Wired: as electrical signals through copper cables (or light through fibre-optic cables)","Wireless: as radio waves through the air"],"model":"Wired: electrical/light signals along cables. Wireless: radio waves."},
 {"k":"mcq","lvl":2,"q":"Which is a radio frequency used by Wi-Fi?","o":["5 MHz","2.4 GHz","100 THz","50 Hz"],"a":1}
]},
"4.1.5": { t: "Network speeds and transfer time",
learn: `Network data transfer speed (**bandwidth**) is measured in **bits per second**:
- **Mbps** = megabits per second = 1,000,000 bits per second.
- **Gbps** = gigabits per second = 1,000,000,000 bits per second.

Note the **b**: bits, not bytes. File sizes are in bytes (B), so to estimate a transfer time:
**time (s) = file size in bits ÷ speed in bits per second**.
A 100 MB file over 50 Mbps: 100 × 10⁶ × 8 bits ÷ (50 × 10⁶) = **16 seconds**.`,
tip: `File sizes are in bytes and speeds in bits, so multiply by 8. Speeds use decimal prefixes (1 megabit = 1000² bits) while file sizes use binary ones (1 MiB = 1024² bytes). Mixing them up cost marks.`,
items: [
 {"k":"mcq","lvl":1,"q":"Network data speeds are measured in:","o":["Megabytes","Mebibytes","Megabits per second","Megapixels"],"a":2},
 {"k":"gen","lvl":3,"g":"transferTime"},
 {"k":"ans","lvl":3,"q":"How many bits per second is 5 Mbps? (Network speeds use decimal prefixes: 1 megabit = 1 000 000 bits.)","a":["5000000","5 000 000","5,000,000"],"num":5000000,"why":"Mega = 1 000 000, so 5 × 1 000 000 = 5 000 000 bits per second."}
]},
"4.1.6": { t: "Network and email protocols",
learn: `A **protocol** is a **set of rules** that devices follow so they can communicate: formats, addressing, error checking, order of messages. Without agreed protocols, devices from different manufacturers could not exchange data.

- **Ethernet**: protocols/standards for **wired** LAN communication (cables, frames, MAC addresses).
- **Wi-Fi**: protocols for **wireless** LAN communication.
- **TCP/IP**: the suite used on the internet. **TCP** splits data into packets, numbers them, checks they arrive and reassembles them; **IP** addresses and routes packets.
- **HTTP**: transfers web pages (hypertext) between web server and browser.
- **HTTPS**: HTTP made **secure**: data is **encrypted** (TLS), so it can't be read if intercepted. Used for logins and payments.
- **FTP**: transfers **files** between computers (upload/download).
- **SMTP**: **sends** email (from client to server and between mail servers).
- **POP3**: **downloads** email from the server to one device, usually **deleting it from the server**.
- **IMAP**: email **stays on the server** and is **synchronised** across devices; good when you check mail on several devices or have limited device storage.`,
tip: `IMAP keeps emails on the server so they can be read on several devices; POP3 downloads and usually deletes them. Downloading a file uses FTP. Use TCP/IP, not just IP, for the end-to-end connection.`,
items: [
 {"k":"mcq","lvl":1,"q":"Which protocol is used to send email?","o":["POP3","IMAP","SMTP","FTP"],"a":2},
 {"k":"write","lvl":2,"marks":1,"q":"State what is meant by a network protocol.","pts":["A set of rules for communication between devices"],"model":"A set of rules governing how devices communicate."},
 {"k":"write","lvl":3,"marks":3,"q":"Isra reads her email on her phone, tablet and laptop. Her phone has little storage. Identify the most suitable email protocol and justify your choice.","pts":["IMAP","Messages remain on the email server so the limited phone storage isn't used up","Changes/read status are synchronised across all her devices"],"model":"IMAP: emails stay on the server (saving phone storage) and stay in sync across devices."},
 {"k":"write","lvl":3,"marks":2,"q":"State what Ethernet is.","pts":["A protocol/standard (family) for wired networks","defining cables/frames/how data is transmitted on a wired LAN"],"model":"A set of protocols for wired LAN communication."},
 {"k":"mcq","lvl":2,"q":"Why should a shop's checkout page use HTTPS rather than HTTP?","o":["It loads faster","Data is encrypted so card details can't be read if intercepted","It uses less bandwidth","It sends email receipts"],"a":1}
]},
"4.1.7": { t: "The 4-layer TCP/IP model",
learn: `Data sent over a network is split into **packets**. Each packet has a **header** (source and destination IP addresses, sequence number, protocol information), a **payload** (the data), and often error-checking data. Packets may take **different routes** and arrive out of order; they are **reassembled** using the sequence numbers.

### The 4-layer TCP/IP model (the 1CP2 names)
1. **Application layer**: the protocols that programs use to send and receive data: HTTP, HTTPS, FTP, SMTP, POP3, IMAP. It turns the program's data into a form that can be sent.
2. **Transport layer** (TCP): **splits the data into packets** and numbers them. At the receiving end it **checks every packet has arrived**, asks for missing or damaged ones to be **re-sent**, and **puts them back in order**.
3. **Internet layer** (IP): adds the **source and destination IP addresses** and **routes** each packet across the networks to its destination.
4. **Link layer**: moves the data across the **physical network hardware** (Ethernet cable, Wi-Fi), using **MAC addresses** to reach the next device.

Sending goes down the layers (application → link); receiving goes up (link → application). Each layer only deals with its own job and passes the data on.

**Why use layers?** Each layer can be developed or changed without affecting the others, and hardware and software from different makers can work together because they follow the same standards.`,
tip: `Use the 1CP2 layer names exactly: application, transport, internet, link. Say what each layer does to the data, not just its name.`,
items: [
 {"k":"mcq","lvl":1,"q":"Which TCP/IP layer splits data into packets and reassembles them?","o":["Application","Transport","Network","Data link"],"a":1},
 {"k":"mcq","lvl":2,"q":"Which layer adds source and destination IP addresses and routes packets?","o":["Application","Transport","Network","Data link"],"a":2},
 {"k":"write","lvl":2,"marks":2,"q":"The application and network layers are two layers of TCP/IP. Name the other two.","pts":["Transport","Data link"],"model":"Transport; data link."},
 {"k":"write","lvl":3,"marks":2,"q":"An email is split into packets by the transport layer of the sender's computer. State two tasks performed by the transport layer of the receiver's computer.","pts":["Checks all packets have arrived / requests retransmission of missing or corrupt packets","Reassembles the packets in the correct order (using sequence numbers)"],"model":"Checks all packets arrived (asking for any missing to be resent) and reassembles them in order."},
 {"k":"write","lvl":3,"marks":2,"q":"Give two items of information stored in a packet header.","pts":["Source/destination IP address","Packet/sequence number / protocol / size / port"],"model":"Destination IP address; sequence number."}
]},
"4.1.8": { t: "Topologies: bus, star, mesh",
learn: `A **topology** is the layout of how devices are connected.

### Bus
All devices connect to **one main cable** (the backbone), with a **terminator** at each end.
- Cheap and easy to set up; little cable.
- If the main cable fails, the **whole network** fails.
- Only one device can send at a time; with many devices there are lots of **data collisions**, so performance drops.

### Star
Every device connects to a **central switch** (or hub) with its own cable.
- If one cable or device fails, **only that device** is affected.
- Easy to add devices; few collisions because the switch sends data only to the device it is for, so performance is good.
- If the **central switch fails**, the whole network fails. Uses more cable than bus.

### Mesh
Devices connect to **many or all other devices**.
- **Full mesh**: every device is connected to every other device.
- There are **many routes** between devices, so if one link fails, data is **rerouted**. Very reliable, and data can be sent along several routes at once.
- **Expensive**: lots of cables/connections and hard to set up and manage. Wireless mesh networks avoid the cabling cost.

When asked why mesh is reliable, say **why**: there are multiple routes, so packets can be sent another way around a failed link.`,
tip: `For a reliability question, say WHY: in a mesh there are multiple routes, so data can be rerouted around a failed link; in a star only the failed device's link is affected.`,
items: [
 {"k":"write","lvl":3,"marks":2,"q":"Explain why a mesh network is more reliable than a bus network.","pts":["In a mesh, each device has multiple connections/routes to others","so if one link fails, data/packets can be rerouted along another path (in a bus, a backbone failure stops the whole network)"],"model":"Mesh has multiple routes, so data is rerouted around a broken link; a bus fails if its backbone breaks."},
 {"k":"write","lvl":2,"marks":1,"q":"State one drawback of a mesh topology.","pts":["Expensive / lots of cabling / complex to install and maintain"],"model":"Needs a lot of cabling, so it is expensive."},
 {"k":"mcq","lvl":1,"q":"In which topology does every device connect to a central switch?","o":["Bus","Star","Mesh","None"],"a":1},
 {"k":"mcq","lvl":2,"q":"What happens in a bus network if the main cable is cut?","o":["Only one device stops","The whole network fails","Data is rerouted","Nothing"],"a":1}
]},
"4.2.1": { t: "Network security",
learn: `## Network security: access control, physical security, firewalls, authentication

**Why network security matters**: to protect data's **confidentiality** (only authorised people see it), **integrity** (not altered) and **availability**; to comply with law (data protection); to protect reputation and money.

### Authentication (proving identity)
- **Passwords/PINs**: strong (long, mixed characters), changed if compromised, not shared.
- **Biometrics**: fingerprint, face, iris, voice, matched against stored templates.
- **Two-factor / multi-factor authentication (2FA/MFA)**: two different types of evidence: something you **know** (password), **have** (phone code, key card), **are** (fingerprint). Stolen passwords alone are not enough.

### Access control
- **User accounts** and **access rights/permissions** (read, write, execute, none): users only access what their role needs.

### Physical security
- Locked doors/server rooms, swipe cards, biometric locks, **CCTV**, security guards, asset tagging.

### Firewall
Hardware or software that **monitors incoming and outgoing traffic** and **blocks** traffic that does not meet set **rules** (e.g. unauthorised ports, IP addresses), protecting the network from unauthorised access.

### Validation in a security context
Validation checks input meets rules (e.g. a password meets complexity requirements, input length limited to prevent attacks).

## Identifying vulnerabilities

- **Penetration testing**: an **authorised, simulated attack** on a system to **find vulnerabilities** and test how effective the security measures are, so weaknesses can be **fixed** before real attackers find them. Can include testing whether users can be tricked (social engineering).
- **Ethical hacking**: hacking carried out **with the owner's permission** to find and report weaknesses (white-hat). Penetration testers are ethical hackers.
- **Commercial analysis tools**: software that **automatically scans** systems/networks/code for known vulnerabilities (e.g. open ports, missing patches, weak configurations) and produces reports.
- **Review of network and user policies**: checking that the rules (password policy, access rights, acceptable use, backup and update procedures) are appropriate, up to date and actually followed.`,
tip: `Penetration testing = an authorised, simulated attack to find vulnerabilities so they can be fixed. 'Hacking' alone is too vague. Physical security must physically keep unauthorised people out (locked doors, keycards), not firewalls. A firewall checks traffic against rules to decide what may pass.`,
items: [
 {"k":"mcq","lvl":1,"q":"What does a firewall do?","o":["Encrypts files","Monitors network traffic and blocks traffic that breaks set rules","Removes viruses from files","Backs up data"],"a":1},
 {"k":"write","lvl":2,"marks":2,"q":"Give two physical security measures to protect a server room.","pts":["Locks on doors / swipe card / biometric entry","CCTV / security guards / asset tagging"],"model":"Swipe-card door locks; CCTV."},
 {"k":"write","lvl":3,"marks":2,"q":"Explain how two-factor authentication improves security.","pts":["User must provide two different types of evidence (e.g. password and a code sent to their phone)","so a stolen/guessed password alone is not enough to gain access"],"model":"A second factor such as a phone code is needed, so a stolen password alone won't get an attacker in."},
 {"k":"write","lvl":2,"marks":2,"q":"A user can read design drawings but not change them. Explain how access rights achieve this.","pts":["Each user/group is given permissions (read/write/none) to files/folders","this user is given read-only permission so cannot edit/delete"],"model":"Permissions are set per user; this user has read access only."},
 {"k":"mcq","lvl":1,"q":"What is the purpose of penetration testing?","o":["To decompile executable code","To identify security vulnerabilities","To speed up the network","To compress data"],"a":1},
 {"k":"write","lvl":2,"marks":2,"q":"Describe the purpose of penetration testing.","pts":["To find weaknesses/vulnerabilities in a system by simulating an (authorised) attack","so they can be fixed / to test the effectiveness of security measures"],"model":"An authorised simulated attack to find weaknesses so they can be fixed."},
 {"k":"write","lvl":3,"marks":2,"q":"Describe how reviewing network and user policies helps identify vulnerabilities.","pts":["Checks rules such as password policy/access rights/update procedures are suitable and up to date","and are being followed, revealing weak practices (e.g. weak passwords, excessive permissions)"],"model":"It checks rules like password strength and access rights are adequate and actually followed."}
]}
});
