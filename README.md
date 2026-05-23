# Networking Basics for Cybersecurity

<p align="center">
  <img src="https://img.shields.io/badge/Networking-Basics-0078D4?style=for-the-badge&logo=cisco&logoColor=white" alt="Networking Basics">
  <img src="https://img.shields.io/badge/Cybersecurity-Foundations-2EA44F?style=for-the-badge&logo=securityscorecard&logoColor=white" alt="Cybersecurity Foundations">
  <img src="https://img.shields.io/badge/Wireshark-Packet_Analysis-1679A7?style=for-the-badge&logo=wireshark&logoColor=white" alt="Wireshark">
  <img src="https://img.shields.io/badge/Level-Beginner_to_Intermediate-FFB000?style=for-the-badge" alt="Beginner to Intermediate">
</p>

<p align="center">
  A colorful, practical guide to networking concepts every cybersecurity student should understand: IP addresses, ports, protocols, subnetting, DNS, HTTP, routing, firewalls, packet analysis, and defensive investigation commands.
</p>

---

## Quick View

| Area | What You Learn | Cybersecurity Value |
|---|---|---|
| Network basics | Hosts, clients, servers, LAN, WAN, internet | Understand how systems communicate |
| IP addressing | IPv4, IPv6, private/public IPs | Identify network locations and scope |
| Ports and protocols | TCP, UDP, common ports | Recognize normal and suspicious services |
| OSI and TCP/IP models | Network layers and responsibilities | Troubleshoot and analyze attacks clearly |
| DNS | Domain to IP resolution | Investigate phishing, malware, and C2 traffic |
| HTTP/HTTPS | Web communication basics | Understand web attacks and logs |
| Subnetting | CIDR, masks, network ranges | Map networks and segment assets |
| Routing and NAT | Gateways, routers, address translation | Understand traffic flow |
| Firewalls | Filtering rules and network control | Design and review security boundaries |
| Packet analysis | Wireshark, tcpdump, netstat, ss | Investigate traffic and incidents |
| Interactive lab | Network Quest browser game | Practice networking concepts through missions |

---

## Table of Contents

- [1. What Is a Network?](#1-what-is-a-network)
- [2. Why Networking Matters in Cybersecurity](#2-why-networking-matters-in-cybersecurity)
- [3. Core Networking Terms](#3-core-networking-terms)
- [4. OSI Model](#4-osi-model)
- [5. TCP/IP Model](#5-tcpip-model)
- [6. IP Addresses](#6-ip-addresses)
- [7. Subnetting and CIDR](#7-subnetting-and-cidr)
- [8. MAC Addresses and ARP](#8-mac-addresses-and-arp)
- [9. TCP vs UDP](#9-tcp-vs-udp)
- [10. Ports and Common Services](#10-ports-and-common-services)
- [11. DNS Basics](#11-dns-basics)
- [12. HTTP and HTTPS Basics](#12-http-and-https-basics)
- [13. Routing, Gateways, and NAT](#13-routing-gateways-and-nat)
- [14. Firewalls and Network Segmentation](#14-firewalls-and-network-segmentation)
- [15. Wireless Networking Basics](#15-wireless-networking-basics)
- [16. Packet Analysis](#16-packet-analysis)
- [17. Cybersecurity Investigation Commands](#17-cybersecurity-investigation-commands)
- [18. Safe Practice Labs](#18-safe-practice-labs)
- [19. Network Security Checklist](#19-network-security-checklist)
- [20. Repository Structure](#20-repository-structure)
- [21. Conclusion](#21-conclusion)
- [22. References](#22-references)

---

## 1. What Is a Network?

A network is a group of devices connected together so they can share data and resources.

Examples of networked devices:

- Laptops
- Phones
- Servers
- Routers
- Switches
- Firewalls
- Printers
- Cameras
- Cloud systems

### Basic Network Example

```text
[Laptop] ----\
[Phone] ------ [Wi-Fi Router] ---- [Internet] ---- [Web Server]
[Printer] ---/
```

### Common Network Types

| Type | Meaning | Example |
|---|---|---|
| LAN | Local Area Network | Home, school, office network |
| WAN | Wide Area Network | Internet or company branch network |
| WLAN | Wireless LAN | Wi-Fi network |
| VPN | Virtual Private Network | Encrypted tunnel to another network |
| VLAN | Virtual LAN | Logical network segmentation |
| DMZ | Demilitarized Zone | Public-facing server network |

---

## 2. Why Networking Matters in Cybersecurity

Cybersecurity is not only about tools. It is about understanding how data moves.

Networking helps cybersecurity students:

- Understand scans and attacks
- Analyze suspicious traffic
- Read firewall logs
- Investigate malware communication
- Understand phishing infrastructure
- Find exposed services
- Troubleshoot connection problems
- Design safer network segmentation
- Understand cloud and web security

If you understand networking, tools like Wireshark, Nmap, Burp Suite, Splunk, Zeek, Suricata, and firewalls become much easier to use.

---

## 3. Core Networking Terms

| Term | Meaning |
|---|---|
| Host | Any device connected to a network |
| Client | Device that requests a service |
| Server | Device that provides a service |
| Packet | Small unit of network data |
| Frame | Data unit at the data-link layer |
| IP Address | Logical network address |
| MAC Address | Hardware network address |
| Port | Number identifying a network service |
| Protocol | Rules for communication |
| Gateway | Device that sends traffic to other networks |
| Router | Device that routes traffic between networks |
| Switch | Device that connects devices inside a LAN |
| Firewall | Device or software that filters traffic |
| DNS | System that converts domains to IP addresses |
| NAT | Translates private IPs to public IPs |

---

## 4. OSI Model

<img src="https://img.shields.io/badge/Model-OSI_7_Layers-6F42C1?style=flat-square" alt="OSI Model">

The OSI model explains networking using seven layers.

| Layer | Name | Simple Meaning | Example |
|---:|---|---|---|
| 7 | Application | User-facing network services | HTTP, DNS, SMTP |
| 6 | Presentation | Data format and encryption | TLS, encoding |
| 5 | Session | Manages sessions | Login/session handling |
| 4 | Transport | End-to-end delivery | TCP, UDP |
| 3 | Network | IP addressing and routing | IP, ICMP |
| 2 | Data Link | Local network delivery | Ethernet, MAC, ARP |
| 1 | Physical | Signals and cables | Fiber, copper, radio |

### Cybersecurity Use

| Attack or Issue | Related Layer |
|---|---|
| Broken cable or weak Wi-Fi signal | Layer 1 |
| ARP spoofing | Layer 2 |
| IP spoofing or routing issue | Layer 3 |
| Port scan or SYN flood | Layer 4 |
| TLS/certificate issue | Layer 6 |
| SQL injection, XSS, phishing | Layer 7 |

---

## 5. TCP/IP Model

The TCP/IP model is commonly used in real networking.

| TCP/IP Layer | OSI Match | Examples |
|---|---|---|
| Application | OSI 5-7 | HTTP, DNS, SSH, SMTP |
| Transport | OSI 4 | TCP, UDP |
| Internet | OSI 3 | IP, ICMP |
| Network Access | OSI 1-2 | Ethernet, Wi-Fi, ARP |

### Simple Packet Flow

```text
Application Data
  -> TCP/UDP Segment
    -> IP Packet
      -> Ethernet Frame
        -> Bits on the wire or Wi-Fi signal
```

---

## 6. IP Addresses

<img src="https://img.shields.io/badge/IP_Addressing-IPv4_and_IPv6-0078D4?style=flat-square" alt="IP Addressing">

An IP address identifies a device on a network.

### IPv4 Example

```text
192.168.1.10
```

IPv4 uses 32 bits and is commonly written as four decimal numbers.

### IPv6 Example

```text
2001:db8:85a3::8a2e:370:7334
```

IPv6 uses 128 bits and supports a much larger address space.

### Private IPv4 Ranges

Private IP addresses are used inside local networks.

| Range | CIDR | Common Use |
|---|---|---|
| `10.0.0.0 - 10.255.255.255` | `10.0.0.0/8` | Large private networks |
| `172.16.0.0 - 172.31.255.255` | `172.16.0.0/12` | Medium private networks |
| `192.168.0.0 - 192.168.255.255` | `192.168.0.0/16` | Home and small office networks |

### Public vs Private IP

| Type | Meaning |
|---|---|
| Private IP | Used inside local networks |
| Public IP | Routable on the internet |

### Check Your IP Address

Windows:

```powershell
ipconfig
Get-NetIPAddress
```

Linux:

```bash
ip addr
hostname -I
```

---

## 7. Subnetting and CIDR

<img src="https://img.shields.io/badge/Subnetting-CIDR-FFB000?style=flat-square" alt="Subnetting">

Subnetting divides a network into smaller network ranges.

### CIDR Example

```text
192.168.1.0/24
```

This usually means:

| Item | Value |
|---|---|
| Network address | `192.168.1.0` |
| Usable host range | `192.168.1.1 - 192.168.1.254` |
| Broadcast address | `192.168.1.255` |
| Subnet mask | `255.255.255.0` |
| Number of addresses | 256 |

### Common CIDR Blocks

| CIDR | Subnet Mask | Total Addresses | Common Use |
|---|---|---:|---|
| `/24` | `255.255.255.0` | 256 | Small LAN |
| `/25` | `255.255.255.128` | 128 | Split `/24` in half |
| `/26` | `255.255.255.192` | 64 | Smaller segment |
| `/27` | `255.255.255.224` | 32 | Small server group |
| `/28` | `255.255.255.240` | 16 | Tiny segment |
| `/30` | `255.255.255.252` | 4 | Point-to-point links |

### Cybersecurity Use

Subnetting helps with:

- Asset inventory
- Network scanning scope
- Firewall rule design
- VLAN planning
- Incident containment
- Cloud security groups

---

## 8. MAC Addresses and ARP

<img src="https://img.shields.io/badge/Layer_2-MAC_and_ARP-2EA44F?style=flat-square" alt="MAC and ARP">

A MAC address is a hardware address used inside a local network.

Example:

```text
00-1A-2B-3C-4D-5E
```

ARP maps IP addresses to MAC addresses on local networks.

### ARP Example

```text
Who has 192.168.1.1?
192.168.1.1 is at aa:bb:cc:dd:ee:ff
```

### View ARP Cache

Windows:

```cmd
arp -a
```

Linux:

```bash
ip neigh
```

### Cybersecurity Note

ARP does not have strong authentication. Attackers can abuse ARP spoofing to intercept or redirect traffic on a LAN.

---

## 9. TCP vs UDP

TCP and UDP are transport-layer protocols.

### TCP

TCP is connection-oriented and reliable.

Common TCP services:

- HTTP
- HTTPS
- SSH
- FTP
- SMTP
- RDP

### UDP

UDP is connectionless and faster, but it does not guarantee delivery.

Common UDP services:

- DNS
- DHCP
- NTP
- VoIP
- Streaming

### Comparison

| Feature | TCP | UDP |
|---|---|---|
| Connection | Yes | No |
| Reliability | High | Lower |
| Speed | Slower | Faster |
| Ordering | Yes | No guarantee |
| Examples | HTTPS, SSH, RDP | DNS, DHCP, NTP |

### TCP Three-Way Handshake

```text
Client -> SYN -> Server
Client <- SYN/ACK <- Server
Client -> ACK -> Server
```

### Cybersecurity Use

| Observation | Possible Meaning |
|---|---|
| Many SYN packets | Port scan or SYN flood |
| UDP traffic to unusual ports | Tunneling or malware traffic |
| Failed TCP connections | Firewall block or closed port |
| Connections to unknown IPs | Suspicious outbound communication |

---

## 10. Ports and Common Services

<img src="https://img.shields.io/badge/Ports-Services-red?style=flat-square" alt="Ports and Services">

A port identifies a service running on a host.

### Common Ports

| Port | Protocol | Service | Security Note |
|---:|---|---|---|
| 20/21 | TCP | FTP | Often insecure without encryption |
| 22 | TCP | SSH | Secure remote administration |
| 23 | TCP | Telnet | Insecure, plaintext |
| 25 | TCP | SMTP | Email sending |
| 53 | TCP/UDP | DNS | Domain resolution |
| 67/68 | UDP | DHCP | IP address assignment |
| 80 | TCP | HTTP | Unencrypted web |
| 110 | TCP | POP3 | Email retrieval |
| 123 | UDP | NTP | Time synchronization |
| 135 | TCP | RPC | Windows service communication |
| 139 | TCP | NetBIOS | Windows file sharing legacy |
| 143 | TCP | IMAP | Email access |
| 389 | TCP/UDP | LDAP | Directory services |
| 443 | TCP | HTTPS | Encrypted web |
| 445 | TCP | SMB | Windows file sharing |
| 3389 | TCP | RDP | Remote desktop |

### Security Note

Open ports increase attack surface. Every open service should have a business purpose, secure configuration, patching, and monitoring.

---

## 11. DNS Basics

<img src="https://img.shields.io/badge/DNS-Domain_Resolution-00A4EF?style=flat-square" alt="DNS">

DNS converts domain names into IP addresses.

Example:

```text
example.com -> 93.184.216.34
```

### Common DNS Record Types

| Record | Purpose |
|---|---|
| A | Domain to IPv4 address |
| AAAA | Domain to IPv6 address |
| CNAME | Alias to another name |
| MX | Mail server |
| TXT | Text records, SPF, verification |
| NS | Name server |
| PTR | Reverse DNS |

### DNS Commands

Windows:

```powershell
Resolve-DnsName example.com
nslookup example.com
```

Linux:

```bash
dig example.com
nslookup example.com
```

### Cybersecurity Use

DNS is useful for investigating:

- Phishing domains
- Malware command-and-control domains
- Suspicious lookalike domains
- DNS tunneling
- Newly registered domains
- Fast-flux infrastructure

---

## 12. HTTP and HTTPS Basics

HTTP is the protocol used by websites and APIs. HTTPS is HTTP protected with TLS encryption.

### HTTP Request Example

```text
GET /login HTTP/1.1
Host: example.com
User-Agent: Browser
```

### Common HTTP Methods

| Method | Purpose |
|---|---|
| GET | Request data |
| POST | Submit data |
| PUT | Replace data |
| PATCH | Modify data |
| DELETE | Delete data |
| HEAD | Request headers only |
| OPTIONS | Show allowed methods |

### Common HTTP Status Codes

| Code | Meaning |
|---:|---|
| 200 | OK |
| 301/302 | Redirect |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Server Error |

### Cybersecurity Use

Understanding HTTP helps with:

- Web application testing
- API security
- Log analysis
- Burp Suite usage
- Authentication analysis
- Phishing investigation
- Web shell detection

---

## 13. Routing, Gateways, and NAT

Routing decides where traffic goes next.

### Gateway

A default gateway sends traffic from your local network to other networks.

Windows:

```powershell
ipconfig
route print
```

Linux:

```bash
ip route
```

### NAT

NAT translates private IP addresses to public IP addresses.

Example:

```text
Laptop 192.168.1.10 -> Router public IP -> Internet
```

### Cybersecurity Use

Routing and NAT knowledge helps analysts understand:

- Source IP confusion
- Firewall logs
- Cloud networking
- VPN traffic
- Lateral movement paths
- Exfiltration routes

---

## 14. Firewalls and Network Segmentation

<img src="https://img.shields.io/badge/Defense-Firewalls_and_Segmentation-2EA44F?style=flat-square" alt="Firewalls">

A firewall filters traffic based on rules.

### Firewall Rule Example

| Action | Source | Destination | Port | Protocol |
|---|---|---|---:|---|
| Allow | Admin PC | Server | 22 | TCP |
| Allow | Users | Web Server | 443 | TCP |
| Deny | Internet | Internal DB | 3306 | TCP |

### Segmentation Example

```text
[User VLAN] ----\
[Server VLAN] --- [Firewall] --- [Internet]
[Guest VLAN] ----/
```

### Cybersecurity Value

Network segmentation reduces risk by limiting where attackers can move after compromising one device.

---

## 15. Wireless Networking Basics

Wi-Fi networks use radio signals instead of cables.

### Common Wi-Fi Security Terms

| Term | Meaning |
|---|---|
| SSID | Wi-Fi network name |
| WPA2/WPA3 | Common Wi-Fi security standards |
| PSK | Pre-shared password |
| BSSID | MAC address of access point |
| Channel | Radio frequency range |
| Guest Network | Isolated network for visitors |

### Security Tips

- Use WPA2 or WPA3
- Use strong passwords
- Disable WPS when possible
- Separate guest devices
- Keep router firmware updated
- Monitor unknown connected devices

---

## 16. Packet Analysis

<img src="https://img.shields.io/badge/Packet_Analysis-Wireshark-1679A7?style=flat-square" alt="Packet Analysis">

Packet analysis means inspecting network traffic to understand what is happening.

### Tools

| Tool | Use |
|---|---|
| Wireshark | GUI packet analysis |
| tcpdump | Command-line packet capture |
| tshark | Command-line Wireshark |
| netstat | Network connections |
| ss | Linux socket statistics |
| Zeek | Network security monitoring |
| Suricata | IDS/IPS and network detection |

### Useful Wireshark Filters

| Filter | Purpose |
|---|---|
| `ip.addr == 192.168.1.10` | Traffic to or from an IP |
| `tcp.port == 443` | HTTPS traffic |
| `udp.port == 53` | DNS traffic |
| `http` | HTTP traffic |
| `dns` | DNS traffic |
| `tcp.flags.syn == 1` | TCP SYN packets |
| `icmp` | Ping/ICMP traffic |

### Safe tcpdump Examples

```bash
tcpdump -i any
tcpdump -i any host 192.168.1.10
tcpdump -i any port 53
tcpdump -i any -w capture.pcap
```

---

## 17. Cybersecurity Investigation Commands

### Windows Commands

```powershell
ipconfig /all
arp -a
route print
netstat -ano
Get-NetTCPConnection
Get-NetUDPEndpoint
Resolve-DnsName example.com
Test-NetConnection example.com -Port 443
Get-DnsClientCache
```

### Linux Commands

```bash
ip addr
ip route
ip neigh
ss -tulpn
netstat -tulpn
dig example.com
traceroute example.com
ping example.com
curl -I https://example.com
```

### What to Look For

| Finding | Why It Matters |
|---|---|
| Unknown listening port | Possible unauthorized service |
| Suspicious outbound IP | Possible malware callback |
| Strange DNS lookup | Possible phishing or C2 |
| Many failed connections | Scan, block, or broken service |
| Traffic to rare countries | Possible exfiltration or proxy |
| Public exposure of admin ports | High-risk attack surface |

---

## 18. Safe Practice Labs

These labs use defensive and educational commands only.

### Playable Lab - Network Quest

`Network Quest` is a simple browser game included in this repository. Players answer networking and cybersecurity missions, unlock skill badges, and learn ports, protocols, DNS, subnetting, firewalls, and packet-analysis basics.

![Network Quest preview](labs/network-quest/network-quest-preview.png)

#### Run Locally

```bash
git clone https://github.com/mialmashahreh22/networking-basics-for-cybersecurity.git
cd networking-basics-for-cybersecurity
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/labs/network-quest/
```

#### Install Like an App

In Chrome, Edge, or another modern browser:

1. Open `http://localhost:8000/labs/network-quest/` or the GitHub Pages link if enabled.
2. Use the browser menu.
3. Choose install app or add to desktop when available.

The game also includes a web app manifest and service worker for a simple installable/offline-friendly experience.

### Lab 1 - Identify Your Network Settings

Windows:

```powershell
ipconfig /all
Get-NetIPAddress
```

Linux:

```bash
ip addr
ip route
```

Questions:

- What is your IP address?
- What is your subnet mask?
- What is your default gateway?
- What DNS servers are configured?

### Lab 2 - Test DNS Resolution

Windows:

```powershell
Resolve-DnsName example.com
nslookup example.com
```

Linux:

```bash
dig example.com
nslookup example.com
```

Questions:

- Which IP address did the domain resolve to?
- Which DNS server answered?
- Did you get an A record, AAAA record, or both?

### Lab 3 - Check Local Connections

Windows:

```powershell
netstat -ano
Get-NetTCPConnection
```

Linux:

```bash
ss -tunap
```

Questions:

- Which local ports are listening?
- Which remote IPs are connected?
- Do any connections look unusual?

### Lab 4 - Analyze a Website Request

Windows or Linux:

```bash
curl -I https://example.com
```

Questions:

- What status code appears?
- Which server headers are returned?
- Is HTTPS being used?

### Lab 5 - Use Wireshark Display Filters

Capture traffic while visiting a safe website, then test filters:

```text
dns
tcp.port == 443
ip.addr == YOUR_IP_ADDRESS
```

Questions:

- What DNS queries appear?
- Which IPs are contacted?
- What traffic is encrypted?

---

## 19. Network Security Checklist

Use this checklist when reviewing a small network.

| Check | Status |
|---|---|
| Identify all devices on the network | Not started |
| Document IP ranges and subnets | Not started |
| List exposed services and ports | Not started |
| Disable unused services | Not started |
| Use strong Wi-Fi security | Not started |
| Separate guest and trusted networks | Not started |
| Restrict admin access to trusted devices | Not started |
| Monitor DNS traffic | Not started |
| Review firewall rules | Not started |
| Patch routers, servers, and endpoints | Not started |
| Monitor logs for unusual traffic | Not started |
| Back up network device configurations | Not started |

---

## 20. Repository Structure

```text
networking-basics-for-cybersecurity/
|-- README.md
|-- docs/
|   |-- common-ports.md
|   `-- wireshark-filters.md
|-- examples/
|   |-- windows-network-commands.ps1
|   `-- linux-network-commands.sh
`-- labs/
    |-- lab-questions.md
    `-- network-quest/
        |-- README.md
        |-- index.html
        |-- styles.css
        |-- app.js
        |-- manifest.webmanifest
        |-- service-worker.js
        `-- assets/
            `-- network-quest-icon.svg
```

---

## 21. Conclusion

Networking is one of the most important foundations in cybersecurity.

To defend systems, investigate incidents, or test applications safely, you must understand how devices communicate, how packets move, how ports expose services, how DNS supports the internet, and how firewalls control access.

This guide gives cybersecurity students a practical starting point for network analysis, troubleshooting, and defensive investigation.

---

## 22. References

| Source | Use |
|---|---|
| Microsoft Learn | Windows networking commands and PowerShell |
| Linux manual pages | Linux networking command behavior |
| Wireshark documentation | Packet analysis and display filters |
| IANA service name registry | Common ports and protocol assignments |
| Cloudflare Learning Center | DNS and internet fundamentals |
| Cisco networking documentation | Core networking concepts |
| MITRE ATT&CK | Network-based attack behavior concepts |
