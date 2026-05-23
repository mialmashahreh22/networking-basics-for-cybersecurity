const missions = [
  {
    type: "Protocol",
    difficulty: "Beginner",
    title: "DNS Lookup",
    brief: "A user types example.com into a browser. Which service helps convert that name into an IP address?",
    clues: ["Domain names are easier for humans.", "The answer often uses UDP port 53."],
    choices: ["DNS", "RDP", "FTP", "NTP"],
    answer: "DNS",
    hint: "Look for the service that resolves names to addresses.",
    skill: "DNS Resolver"
  },
  {
    type: "Port",
    difficulty: "Beginner",
    title: "Secure Web Traffic",
    brief: "The security team sees outbound TCP traffic to port 443. What is the most common service?",
    clues: ["Browsers use this constantly.", "The traffic is usually encrypted with TLS."],
    choices: ["HTTPS", "Telnet", "SMB", "DHCP"],
    answer: "HTTPS",
    hint: "HTTP plus TLS normally uses TCP 443.",
    skill: "Port Scout"
  },
  {
    type: "Transport",
    difficulty: "Beginner",
    title: "Reliable Delivery",
    brief: "A file transfer needs ordered, reliable delivery with connection tracking. Which transport protocol fits best?",
    clues: ["It uses a three-way handshake.", "It can retransmit lost segments."],
    choices: ["TCP", "UDP", "ICMP", "ARP"],
    answer: "TCP",
    hint: "Reliable and connection-based usually means TCP.",
    skill: "Transport Analyst"
  },
  {
    type: "Addressing",
    difficulty: "Beginner",
    title: "Private IP Range",
    brief: "Which address is part of a private IPv4 range commonly used in home networks?",
    clues: ["Private addresses are not directly routable on the internet.", "Home routers often use this range."],
    choices: ["192.168.1.25", "8.8.8.8", "1.1.1.1", "93.184.216.34"],
    answer: "192.168.1.25",
    hint: "Look for 10.x.x.x, 172.16-31.x.x, or 192.168.x.x.",
    skill: "IP Mapper"
  },
  {
    type: "Layer 2",
    difficulty: "Intermediate",
    title: "Local Network Mapping",
    brief: "A host needs to learn the MAC address for 192.168.1.1 on the same LAN. Which protocol is used?",
    clues: ["This happens before local Ethernet delivery.", "Attackers may abuse spoofed replies."],
    choices: ["ARP", "DNS", "SMTP", "TLS"],
    answer: "ARP",
    hint: "IP-to-MAC mapping on a LAN is ARP.",
    skill: "Layer 2 Watcher"
  },
  {
    type: "Firewall",
    difficulty: "Intermediate",
    title: "Block Insecure Admin Access",
    brief: "A firewall review finds Telnet exposed to the internet. Which port should be blocked unless there is a very specific business need?",
    clues: ["Telnet sends data in plaintext.", "SSH is the safer replacement."],
    choices: ["23", "53", "443", "123"],
    answer: "23",
    hint: "Telnet commonly uses TCP port 23.",
    skill: "Firewall Rookie"
  },
  {
    type: "Web",
    difficulty: "Intermediate",
    title: "HTTP Status Code",
    brief: "A web server returns 403 to a request. What does that usually mean?",
    clues: ["The server understood the request.", "The client is not allowed to access the resource."],
    choices: ["Forbidden", "OK", "Not Found", "Server Error"],
    answer: "Forbidden",
    hint: "401 means unauthorized, while 403 means forbidden.",
    skill: "Web Log Reader"
  },
  {
    type: "Subnetting",
    difficulty: "Intermediate",
    title: "CIDR Basics",
    brief: "A network is written as 192.168.10.0/24. What subnet mask is commonly associated with /24?",
    clues: ["This block contains 256 total addresses.", "It is very common in small LANs."],
    choices: ["255.255.255.0", "255.255.0.0", "255.0.0.0", "255.255.255.252"],
    answer: "255.255.255.0",
    hint: "/24 means the first 24 bits are network bits.",
    skill: "Subnet Starter"
  },
  {
    type: "Investigation",
    difficulty: "Intermediate",
    title: "Suspicious Listening Service",
    brief: "You need to see listening TCP connections and process IDs on Windows. Which command is a good starting point?",
    clues: ["The output includes local ports and PID values.", "It works from Command Prompt."],
    choices: ["netstat -ano", "ipconfig /release", "nslookup -type=mx", "tracert -d"],
    answer: "netstat -ano",
    hint: "The -a shows connections, -n keeps numbers, and -o shows owning process IDs.",
    skill: "Connection Hunter"
  },
  {
    type: "Packet Analysis",
    difficulty: "Intermediate",
    title: "Wireshark DNS Filter",
    brief: "Which Wireshark display filter shows DNS traffic?",
    clues: ["Simple protocol filters are often just the protocol name.", "This traffic often uses port 53."],
    choices: ["dns", "tcp.flags.syn", "http.request", "ip.addr"],
    answer: "dns",
    hint: "Use the protocol name directly.",
    skill: "Packet Viewer"
  },
  {
    type: "Defense",
    difficulty: "Advanced",
    title: "Network Segmentation",
    brief: "Why do defenders place guest Wi-Fi on a separate network from internal servers?",
    clues: ["Compromise should not spread easily.", "The goal is to limit access between trust zones."],
    choices: ["To reduce lateral movement", "To make DNS slower", "To disable encryption", "To remove logging"],
    answer: "To reduce lateral movement",
    hint: "Segmentation limits where an attacker can go after one system is compromised.",
    skill: "Segmentation Defender"
  },
  {
    type: "Threat Hunting",
    difficulty: "Advanced",
    title: "Strange Outbound Traffic",
    brief: "A workstation repeatedly queries a random-looking domain and then connects to an unknown IP. What should you investigate first?",
    clues: ["Malware often uses DNS before command-and-control traffic.", "Correlation matters: process, domain, IP, timestamp."],
    choices: ["DNS and process activity", "Monitor brightness", "Keyboard layout", "Printer queue"],
    answer: "DNS and process activity",
    hint: "Start with the network indicator and the process that generated it.",
    skill: "Threat Hunter"
  }
];

const badges = [
  "DNS Resolver",
  "Port Scout",
  "Transport Analyst",
  "IP Mapper",
  "Layer 2 Watcher",
  "Firewall Rookie",
  "Web Log Reader",
  "Subnet Starter",
  "Connection Hunter",
  "Packet Viewer",
  "Segmentation Defender",
  "Threat Hunter"
];

let currentMission = 0;
let score = 0;
let lives = 3;
let answered = false;
const unlocked = new Set();

const elements = {
  score: document.querySelector("#score"),
  lives: document.querySelector("#lives"),
  rank: document.querySelector("#rank"),
  missionNumber: document.querySelector("#mission-number"),
  missionTotal: document.querySelector("#mission-total"),
  type: document.querySelector("#mission-type"),
  difficulty: document.querySelector("#mission-difficulty"),
  title: document.querySelector("#mission-title"),
  brief: document.querySelector("#mission-brief"),
  clueBox: document.querySelector("#clue-box"),
  choices: document.querySelector("#choices"),
  hintButton: document.querySelector("#hint-button"),
  nextButton: document.querySelector("#next-button"),
  feedback: document.querySelector("#feedback"),
  badges: document.querySelector("#badges")
};

elements.missionTotal.textContent = missions.length;

function getRank() {
  if (score >= 110) return "Network Defender";
  if (score >= 80) return "Packet Analyst";
  if (score >= 45) return "Junior Analyst";
  return "Trainee";
}

function updateHud() {
  elements.score.textContent = score;
  elements.lives.textContent = lives;
  elements.rank.textContent = getRank();
  elements.missionNumber.textContent = Math.min(currentMission + 1, missions.length);
}

function renderBadges() {
  elements.badges.innerHTML = "";
  badges.forEach((badge) => {
    const badgeElement = document.createElement("span");
    badgeElement.className = `badge ${unlocked.has(badge) ? "unlocked" : "locked"}`;
    badgeElement.textContent = badge;
    elements.badges.appendChild(badgeElement);
  });
}

function renderMission() {
  const mission = missions[currentMission];
  answered = false;

  elements.type.textContent = mission.type;
  elements.difficulty.textContent = mission.difficulty;
  elements.title.textContent = mission.title;
  elements.brief.textContent = mission.brief;
  elements.feedback.textContent = "";
  elements.nextButton.disabled = true;

  elements.clueBox.innerHTML = "";
  mission.clues.forEach((clue) => {
    const clueElement = document.createElement("div");
    clueElement.className = "clue";
    clueElement.textContent = clue;
    elements.clueBox.appendChild(clueElement);
  });

  elements.choices.innerHTML = "";
  mission.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.className = "choice";
    button.type = "button";
    button.textContent = choice;
    button.addEventListener("click", () => answerMission(choice, button));
    elements.choices.appendChild(button);
  });

  updateHud();
  renderBadges();
}

function answerMission(choice, selectedButton) {
  if (answered) return;

  answered = true;
  const mission = missions[currentMission];
  const buttons = [...document.querySelectorAll(".choice")];

  buttons.forEach((button) => {
    button.disabled = true;
    if (button.textContent === mission.answer) {
      button.classList.add("correct");
    }
  });

  if (choice === mission.answer) {
    selectedButton.classList.add("correct");
    score += mission.difficulty === "Advanced" ? 15 : 10;
    unlocked.add(mission.skill);
    elements.feedback.textContent = `Correct. Skill unlocked: ${mission.skill}.`;
  } else {
    selectedButton.classList.add("wrong");
    lives = Math.max(0, lives - 1);
    elements.feedback.textContent = `Not quite. Correct answer: ${mission.answer}. ${mission.hint}`;
  }

  elements.nextButton.disabled = false;
  updateHud();
  renderBadges();

  if (lives === 0) {
    elements.feedback.textContent = "Game over. Review the intel panel and restart the mission path.";
    elements.nextButton.textContent = "Restart";
  }
}

function nextMission() {
  if (lives === 0 || currentMission === missions.length - 1) {
    currentMission = 0;
    score = 0;
    lives = 3;
    unlocked.clear();
    elements.nextButton.textContent = "Next Mission";
    renderMission();
    return;
  }

  currentMission += 1;
  if (currentMission === missions.length - 1) {
    elements.nextButton.textContent = "Finish";
  } else {
    elements.nextButton.textContent = "Next Mission";
  }
  renderMission();
}

function showHint() {
  const mission = missions[currentMission];
  elements.feedback.textContent = `Hint: ${mission.hint}`;
}

elements.nextButton.addEventListener("click", nextMission);
elements.hintButton.addEventListener("click", showHint);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}

renderMission();
