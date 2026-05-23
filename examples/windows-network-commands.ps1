# Windows Network Commands for Cybersecurity Students
# Read-only command collection for learning and investigation.

Write-Host "=== Windows Network Quick Checks ===" -ForegroundColor Cyan

Write-Host "`n[1] IP configuration" -ForegroundColor Yellow
ipconfig /all

Write-Host "`n[2] IP addresses using PowerShell" -ForegroundColor Yellow
Get-NetIPAddress |
    Select-Object InterfaceAlias, AddressFamily, IPAddress, PrefixLength

Write-Host "`n[3] Default routes" -ForegroundColor Yellow
Get-NetRoute -DestinationPrefix "0.0.0.0/0" -ErrorAction SilentlyContinue |
    Select-Object InterfaceAlias, NextHop, RouteMetric

Write-Host "`n[4] ARP cache" -ForegroundColor Yellow
arp -a

Write-Host "`n[5] TCP connections" -ForegroundColor Yellow
Get-NetTCPConnection |
    Select-Object -First 30 LocalAddress, LocalPort, RemoteAddress, RemotePort, State, OwningProcess

Write-Host "`n[6] UDP endpoints" -ForegroundColor Yellow
Get-NetUDPEndpoint |
    Select-Object -First 30 LocalAddress, LocalPort, OwningProcess

Write-Host "`n[7] DNS cache sample" -ForegroundColor Yellow
Get-DnsClientCache |
    Select-Object -First 20 Entry, RecordType, Data

Write-Host "`n[8] Test HTTPS connectivity" -ForegroundColor Yellow
Test-NetConnection example.com -Port 443

Write-Host "`nDone." -ForegroundColor Green

