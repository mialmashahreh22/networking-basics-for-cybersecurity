# Wireshark Filters for Cybersecurity Beginners

## Host and IP Filters

| Filter | Purpose |
|---|---|
| `ip.addr == 192.168.1.10` | Traffic to or from one IP |
| `ip.src == 192.168.1.10` | Traffic from one IP |
| `ip.dst == 192.168.1.10` | Traffic to one IP |
| `ipv6` | IPv6 traffic |

## Protocol Filters

| Filter | Purpose |
|---|---|
| `dns` | DNS traffic |
| `http` | HTTP traffic |
| `tls` | TLS traffic |
| `tcp` | TCP traffic |
| `udp` | UDP traffic |
| `icmp` | Ping and ICMP traffic |
| `arp` | ARP traffic |

## Port Filters

| Filter | Purpose |
|---|---|
| `tcp.port == 80` | HTTP over TCP |
| `tcp.port == 443` | HTTPS over TCP |
| `udp.port == 53` | DNS over UDP |
| `tcp.port == 22` | SSH |
| `tcp.port == 3389` | RDP |
| `tcp.port == 445` | SMB |

## Investigation Filters

| Filter | Purpose |
|---|---|
| `tcp.flags.syn == 1 and tcp.flags.ack == 0` | TCP connection attempts |
| `dns.qry.name contains "example"` | DNS queries containing text |
| `http.request.method == "POST"` | HTTP POST requests |
| `http.response.code >= 400` | HTTP errors |
| `tcp.analysis.retransmission` | TCP retransmissions |

