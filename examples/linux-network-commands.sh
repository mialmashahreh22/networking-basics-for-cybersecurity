#!/usr/bin/env bash
# Linux Network Commands for Cybersecurity Students
# Read-only command collection for learning and investigation.

set -u

echo "=== Linux Network Quick Checks ==="

echo
echo "[1] IP addresses"
ip addr

echo
echo "[2] Routes"
ip route

echo
echo "[3] ARP/neighbor table"
ip neigh

echo
echo "[4] Listening TCP/UDP sockets"
ss -tulpn

echo
echo "[5] DNS test"
if command -v dig >/dev/null 2>&1; then
  dig example.com
else
  nslookup example.com
fi

echo
echo "[6] HTTPS header test"
if command -v curl >/dev/null 2>&1; then
  curl -I https://example.com
else
  echo "curl is not installed."
fi

echo
echo "Done."

