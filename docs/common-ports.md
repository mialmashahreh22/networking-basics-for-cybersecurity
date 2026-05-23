# Common Ports for Cybersecurity Students

| Port | Protocol | Service | Notes |
|---:|---|---|---|
| 20/21 | TCP | FTP | File transfer, often insecure if not protected |
| 22 | TCP | SSH | Secure remote administration |
| 23 | TCP | Telnet | Insecure plaintext remote access |
| 25 | TCP | SMTP | Email sending |
| 53 | TCP/UDP | DNS | Domain resolution |
| 67/68 | UDP | DHCP | IP address assignment |
| 80 | TCP | HTTP | Unencrypted web traffic |
| 110 | TCP | POP3 | Email retrieval |
| 123 | UDP | NTP | Time synchronization |
| 135 | TCP | RPC | Windows RPC endpoint mapper |
| 139 | TCP | NetBIOS | Legacy Windows file sharing |
| 143 | TCP | IMAP | Email mailbox access |
| 161 | UDP | SNMP | Network monitoring |
| 389 | TCP/UDP | LDAP | Directory services |
| 443 | TCP | HTTPS | Encrypted web traffic |
| 445 | TCP | SMB | Windows file sharing |
| 465 | TCP | SMTPS | Secure SMTP |
| 587 | TCP | SMTP Submission | Authenticated email submission |
| 993 | TCP | IMAPS | Secure IMAP |
| 995 | TCP | POP3S | Secure POP3 |
| 1433 | TCP | MSSQL | Microsoft SQL Server |
| 1521 | TCP | Oracle DB | Oracle database listener |
| 3306 | TCP | MySQL | MySQL database |
| 3389 | TCP | RDP | Windows Remote Desktop |
| 5432 | TCP | PostgreSQL | PostgreSQL database |
| 5900 | TCP | VNC | Remote desktop |
| 6379 | TCP | Redis | In-memory data store |
| 8080 | TCP | HTTP alternate | Web proxy or app server |
| 8443 | TCP | HTTPS alternate | Web admin or app server |

## Defensive Review Questions

- Is this port expected to be open?
- Is it exposed to the internet?
- Does it require authentication?
- Is encryption enabled?
- Is the service patched?
- Is access restricted by firewall rules?

