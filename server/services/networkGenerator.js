import { v4 as uuidv4 } from 'uuid';

const anomalyScenarios = [
  // EASY - 15 obvious anomalies and normal traffic
  { difficulty: 'easy', sourceIP: '192.168.1.105', destinationIP: '185.220.101.45', protocol: 'TCP', port: 9050, isAnomaly: true, severity: 'high', description: 'Multiple connections to known Tor exit node at 3 AM. Port scanning detected. 500+ connection attempts in 5 minutes.' },
  { difficulty: 'easy', sourceIP: '10.0.0.50', destinationIP: '10.0.0.1', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'Standard HTTPS to internal gateway during business hours. Normal application traffic. Expected behavior.' },
  { difficulty: 'easy', sourceIP: '172.16.0.88', destinationIP: '8.8.8.8', protocol: 'DNS', port: 53, isAnomaly: false, severity: 'low', description: 'DNS query to Google public DNS. Standard name resolution. Normal frequency.' },
  { difficulty: 'easy', sourceIP: '192.168.1.200', destinationIP: '203.0.113.42', protocol: 'FTP', port: 21, isAnomaly: true, severity: 'high', description: 'Unencrypted FTP to external server. 2.5 GB data transfer at 2 AM. Credentials sent in plaintext.' },
  { difficulty: 'easy', sourceIP: '10.10.10.15', destinationIP: '10.10.10.20', protocol: 'SMB', port: 445, isAnomaly: true, severity: 'high', description: 'Lateral movement detected. 50 failed auth attempts then success. Accessing admin shares.' },
  { difficulty: 'easy', sourceIP: '192.168.1.50', destinationIP: '1.1.1.1', protocol: 'DNS', port: 53, isAnomaly: false, severity: 'low', description: 'DNS query to Cloudflare DNS. Normal resolution request. Standard pattern.' },
  { difficulty: 'easy', sourceIP: '10.0.0.100', destinationIP: '104.16.0.0', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to Cloudflare CDN. Normal web browsing. Business hours activity.' },
  { difficulty: 'easy', sourceIP: '192.168.1.150', destinationIP: '192.168.1.1-254', protocol: 'ICMP', port: 0, isAnomaly: true, severity: 'medium', description: 'Network scanning detected. Ping sweep of entire subnet. Reconnaissance activity.' },
  { difficulty: 'easy', sourceIP: '172.16.0.50', destinationIP: '172.16.0.10', protocol: 'RDP', port: 3389, isAnomaly: false, severity: 'low', description: 'Remote desktop to internal server. IT admin activity. Normal working hours.' },
  { difficulty: 'easy', sourceIP: '10.0.0.75', destinationIP: '142.250.185.46', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to Google services. Normal Gmail/Drive access. Expected traffic.' },
  { difficulty: 'easy', sourceIP: '192.168.1.99', destinationIP: '0.0.0.0', protocol: 'UDP', port: 0, isAnomaly: true, severity: 'high', description: 'Broadcast storm detected. 10,000+ packets per second. Potential DDoS or malware.' },
  { difficulty: 'easy', sourceIP: '10.0.0.25', destinationIP: '13.107.42.14', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to Microsoft 365. Normal Office usage. Business hours.' },
  { difficulty: 'easy', sourceIP: '192.168.1.180', destinationIP: '192.168.1.1', protocol: 'Telnet', port: 23, isAnomaly: true, severity: 'high', description: 'Unencrypted Telnet connection. Credentials in plaintext. Deprecated protocol usage.' },
  { difficulty: 'easy', sourceIP: '172.16.0.100', destinationIP: '172.16.0.5', protocol: 'SSH', port: 22, isAnomaly: false, severity: 'low', description: 'SSH to internal server. Encrypted admin access. Normal IT operations.' },
  { difficulty: 'easy', sourceIP: '10.0.0.200', destinationIP: '157.240.22.35', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to Facebook. Normal social media access. Business hours.' },

  // MEDIUM - 20 moderately suspicious traffic patterns
  { difficulty: 'medium', sourceIP: '192.168.1.120', destinationIP: '45.142.212.61', protocol: 'HTTPS', port: 8443, isAnomaly: true, severity: 'medium', description: 'HTTPS to suspicious IP. Non-standard port 8443. IP has poor reputation score. Possible C2 communication.' },
  { difficulty: 'medium', sourceIP: '10.0.0.85', destinationIP: '10.0.0.90', protocol: 'SMB', port: 445, isAnomaly: false, severity: 'low', description: 'SMB file sharing between workstations. Normal file transfer. Business hours activity.' },
  { difficulty: 'medium', sourceIP: '172.16.0.75', destinationIP: '91.198.174.192', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to Wikipedia. Normal research activity. Standard web browsing.' },
  { difficulty: 'medium', sourceIP: '192.168.1.135', destinationIP: '192.168.1.100', protocol: 'TCP', port: 4444, isAnomaly: true, severity: 'high', description: 'Connection to port 4444 (common Metasploit port). Reverse shell suspected. Investigate immediately.' },
  { difficulty: 'medium', sourceIP: '10.0.0.110', destinationIP: '151.101.1.140', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to Reddit. Normal browsing. Standard traffic pattern.' },
  { difficulty: 'medium', sourceIP: '192.168.1.145', destinationIP: '192.168.1.0/24', protocol: 'TCP', port: 22, isAnomaly: true, severity: 'medium', description: 'SSH brute force attempt. Trying port 22 on all IPs. 1000+ failed attempts.' },
  { difficulty: 'medium', sourceIP: '172.16.0.120', destinationIP: '172.16.0.5', protocol: 'MySQL', port: 3306, isAnomaly: false, severity: 'low', description: 'Database connection to internal MySQL server. Application traffic. Normal queries.' },
  { difficulty: 'medium', sourceIP: '10.0.0.95', destinationIP: '52.84.0.0', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to AWS CloudFront. Normal CDN access. Expected behavior.' },
  { difficulty: 'medium', sourceIP: '192.168.1.160', destinationIP: '198.51.100.42', protocol: 'DNS', port: 53, isAnomaly: true, severity: 'medium', description: 'DNS tunneling suspected. Unusually large DNS queries. 500+ bytes per query. Data exfiltration possible.' },
  { difficulty: 'medium', sourceIP: '10.0.0.130', destinationIP: '10.0.0.10', protocol: 'LDAP', port: 389, isAnomaly: false, severity: 'low', description: 'LDAP query to domain controller. Normal authentication. Active Directory lookup.' },
  { difficulty: 'medium', sourceIP: '172.16.0.140', destinationIP: '23.20.0.0', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to AWS EC2. Normal cloud service access. Business application.' },
  { difficulty: 'medium', sourceIP: '192.168.1.175', destinationIP: '192.168.1.50', protocol: 'WinRM', port: 5985, isAnomaly: true, severity: 'medium', description: 'Windows Remote Management from unusual source. Not typical admin workstation. Verify legitimacy.' },
  { difficulty: 'medium', sourceIP: '10.0.0.140', destinationIP: '172.217.0.0', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to Google Workspace. Normal productivity apps. Expected traffic.' },
  { difficulty: 'medium', sourceIP: '192.168.1.190', destinationIP: '185.220.0.0/16', protocol: 'TCP', port: 9001, isAnomaly: true, severity: 'high', description: 'Multiple connections to Tor network. Anonymization attempt. Policy violation.' },
  { difficulty: 'medium', sourceIP: '172.16.0.155', destinationIP: '172.16.0.200', protocol: 'PostgreSQL', port: 5432, isAnomaly: false, severity: 'low', description: 'Database connection to PostgreSQL server. Application queries. Normal pattern.' },
  { difficulty: 'medium', sourceIP: '10.0.0.160', destinationIP: '140.82.121.4', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to GitHub. Normal code repository access. Developer activity.' },
  { difficulty: 'medium', sourceIP: '192.168.1.205', destinationIP: '192.168.1.1', protocol: 'SNMP', port: 161, isAnomaly: true, severity: 'medium', description: 'SNMP queries with default community string "public". Security misconfiguration. Potential reconnaissance.' },
  { difficulty: 'medium', sourceIP: '172.16.0.170', destinationIP: '13.107.42.14', protocol: 'SMTP', port: 587, isAnomaly: false, severity: 'low', description: 'SMTP to Microsoft 365. Normal email sending. Authenticated connection.' },
  { difficulty: 'medium', sourceIP: '10.0.0.175', destinationIP: '104.244.42.0', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to Twitter. Normal social media. Business hours.' },
  { difficulty: 'medium', sourceIP: '192.168.1.220', destinationIP: '192.168.1.0/24', protocol: 'ARP', port: 0, isAnomaly: true, severity: 'medium', description: 'ARP spoofing detected. Gratuitous ARP replies. Man-in-the-middle attack suspected.' },

  // HARD - 15 sophisticated, subtle anomalies
  { difficulty: 'hard', sourceIP: '10.0.0.185', destinationIP: '52.216.0.0', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to AWS S3. Normal cloud storage access. Legitimate business use.' },
  { difficulty: 'hard', sourceIP: '192.168.1.230', destinationIP: '8.8.8.8', protocol: 'DNS', port: 53, isAnomaly: true, severity: 'medium', description: 'DNS queries at regular 10-second intervals. Beaconing behavior. Possible C2 check-in. Investigate process.' },
  { difficulty: 'hard', sourceIP: '172.16.0.185', destinationIP: '172.16.0.50', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to internal web server. Normal intranet access. Business application.' },
  { difficulty: 'hard', sourceIP: '10.0.0.195', destinationIP: '151.101.129.69', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to Stack Overflow. Normal developer research. Expected traffic.' },
  { difficulty: 'hard', sourceIP: '192.168.1.240', destinationIP: '192.168.1.100', protocol: 'HTTPS', port: 443, isAnomaly: true, severity: 'high', description: 'HTTPS with invalid certificate. Self-signed cert from internal IP. Possible rogue server or MITM attack.' },
  { difficulty: 'hard', sourceIP: '172.16.0.200', destinationIP: '34.117.0.0', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to Google Cloud Platform. Normal cloud service. Business application.' },
  { difficulty: 'hard', sourceIP: '10.0.0.210', destinationIP: '10.0.0.220', protocol: 'SMB', port: 445, isAnomaly: true, severity: 'medium', description: 'SMB traffic with unusual file access pattern. Reading many small files rapidly. Possible ransomware encryption.' },
  { difficulty: 'hard', sourceIP: '192.168.1.250', destinationIP: '185.199.108.153', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to GitHub Pages. Normal static site access. Expected behavior.' },
  { difficulty: 'hard', sourceIP: '172.16.0.215', destinationIP: '172.16.0.100', protocol: 'RDP', port: 3389, isAnomaly: true, severity: 'high', description: 'RDP connection at 3:47 AM from unusual workstation. User typically works 9-5. Compromised credentials suspected.' },
  { difficulty: 'hard', sourceIP: '10.0.0.225', destinationIP: '13.107.246.0', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to Microsoft Teams. Normal collaboration tool. Video call traffic.' },
  { difficulty: 'hard', sourceIP: '192.168.1.5', destinationIP: '192.168.1.10', protocol: 'TCP', port: 1433, isAnomaly: true, severity: 'high', description: 'SQL Server connection from web server. Unusual direct database access. Application should use API. Possible SQL injection.' },
  { difficulty: 'hard', sourceIP: '172.16.0.230', destinationIP: '20.190.0.0', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to Azure services. Normal cloud access. Business application.' },
  { difficulty: 'hard', sourceIP: '10.0.0.240', destinationIP: '10.0.0.5', protocol: 'LDAP', port: 389, isAnomaly: true, severity: 'medium', description: 'LDAP queries enumerating all users. Unusual query pattern. Possible reconnaissance for targeted attack.' },
  { difficulty: 'hard', sourceIP: '192.168.1.15', destinationIP: '151.101.65.69', protocol: 'HTTPS', port: 443, isAnomaly: false, severity: 'low', description: 'HTTPS to npm registry. Normal package download. Developer activity.' },
  { difficulty: 'hard', sourceIP: '172.16.0.245', destinationIP: '172.16.0.150', protocol: 'WMI', port: 135, isAnomaly: true, severity: 'high', description: 'WMI remote execution from non-admin workstation. Lateral movement technique. Investigate immediately.' },
];

export async function generateNetworkAnomaly(difficulty = 'medium') {
  const filtered = difficulty === 'all' 
    ? anomalyScenarios 
    : anomalyScenarios.filter(s => s.difficulty === difficulty);
  
  const scenario = filtered[Math.floor(Math.random() * filtered.length)];
  
  return {
    id: uuidv4(),
    timestamp: new Date(Date.now() - Math.random() * 86400000),
    ...scenario,
  };
}

export function getNetworkStats() {
  return {
    total: anomalyScenarios.length,
    byDifficulty: {
      easy: anomalyScenarios.filter(s => s.difficulty === 'easy').length,
      medium: anomalyScenarios.filter(s => s.difficulty === 'medium').length,
      hard: anomalyScenarios.filter(s => s.difficulty === 'hard').length
    },
    anomalies: anomalyScenarios.filter(s => s.isAnomaly).length,
    normal: anomalyScenarios.filter(s => !s.isAnomaly).length
  };
}
