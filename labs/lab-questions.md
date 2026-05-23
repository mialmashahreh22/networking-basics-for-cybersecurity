# Networking Basics Labs

This folder now includes two lab styles:

- `network-quest/` - a simple interactive browser game for learning networking through missions.
- This question sheet - a written companion for students who want to document what they learned.

## Play Network Quest

Open this file in a browser:

```text
network-quest/index.html
```

The game teaches:

- DNS basics
- TCP vs UDP
- Common ports
- Private IP ranges
- ARP
- HTTP status codes
- Subnetting
- Firewall thinking
- Wireshark filters
- Basic threat hunting decisions

Use these questions after running the examples or practicing in a safe lab network.

## Lab 1 - Local Network Settings

1. What is your device IP address?
2. What is your subnet mask or prefix length?
3. What is your default gateway?
4. What DNS servers are configured?
5. Is your IP private or public?

## Lab 2 - DNS

1. Which IP addresses does `example.com` resolve to?
2. Which DNS server answered your query?
3. Did the domain return IPv4, IPv6, or both?
4. Why is DNS important in phishing investigations?

## Lab 3 - Connections

1. Which local ports are listening?
2. Which remote IP addresses are connected?
3. Are any processes using unexpected ports?
4. How would you identify the process behind a connection?

## Lab 4 - Wireshark

1. Which DNS queries can you see?
2. Which traffic is encrypted?
3. Can you identify the TCP three-way handshake?
4. What filter shows only HTTPS traffic?

## Lab 5 - Firewall Thinking

1. Which services should be reachable from the internet?
2. Which services should be internal only?
3. Which admin ports should be restricted?
4. How can segmentation reduce attack impact?
