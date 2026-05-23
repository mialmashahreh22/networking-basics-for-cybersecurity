# Network Quest

Network Quest is a simple interactive browser game for learning networking basics for cybersecurity.

![Network Quest preview](network-quest-preview.png)

## Play Without Installing

Open this file in your browser:

```text
index.html
```

## Run as an Installable Web App

Installable browser apps need `localhost` or HTTPS. From the repository root, run one of these commands.

### Python

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/labs/network-quest/
```

### Node.js

```bash
npx http-server . -p 8000
```

Then open:

```text
http://localhost:8000/labs/network-quest/
```

In Chrome or Edge, use the browser menu and choose the install option when available.

## What It Teaches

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
