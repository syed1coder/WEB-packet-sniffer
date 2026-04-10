# 🔍 Network Packet Sniffer with Anomaly Detection

![Network Security](https://img.shields.io/badge/Security-Network%20Monitoring-blue)
![Python](https://img.shields.io/badge/Python-3.8%2B-green)
![License](https://img.shields.io/badge/License-MIT-yellow)
![Status](https://img.shields.io/badge/Status-Active-success)

A comprehensive **real-time network traffic analysis tool** with intelligent anomaly detection, featuring both web-based and Python CLI/GUI implementations. Detects malicious activities like port scanning and packet flooding with live visualization and alerting.

## 🌐 **Live Demo**

**Try it online:** [https://yourusername.github.io/network-packet-sniffer](https://yourusername.github.io/network-packet-sniffer)

> The web version is a simulation for demonstration and educational purposes. For real packet capture, use the Python version below.

---

## ✨ **Features**

### 🎯 **Core Capabilities**
- ✅ **Real-time Packet Capture** - TCP, UDP, ICMP protocols with detailed header analysis
- ✅ **Anomaly Detection** - Intelligent detection of port scanning and packet flooding attacks
- ✅ **Database Logging** - Persistent SQLite storage for packets and anomalies
- ✅ **Email Alerts** - Configurable SMTP-based alerting on threshold breaches
- ✅ **Live Visualization** - Interactive charts and real-time traffic graphs
- ✅ **Dual Interface** - CLI for servers, GUI for desktop monitoring
- ✅ **Web Dashboard** - Browser-based monitoring (simulation mode)

### 🛡️ **Anomaly Detection**

| Type | Trigger | Severity | Description |
|------|---------|----------|-------------|
| **Port Scan** | 10+ unique ports from same IP | HIGH | Reconnaissance activity detection |
| **Packet Flooding** | 100+ packets in 10 seconds | CRITICAL | DDoS/flooding attack detection |

---

## 🚀 **Quick Start**

### **Option 1: Web Version (GitHub Pages)**

1. **Fork this repository**
2. **Enable GitHub Pages:**
   - Go to repository Settings → Pages
   - Source: Deploy from branch `main`
   - Folder: `/` (root)
   - Save
3. **Access your deployment:**
   - `https://yourusername.github.io/network-packet-sniffer`

### **Option 2: Python Version (Real Packet Capture)**

```bash
# Clone repository
git clone https://github.com/yourusername/network-packet-sniffer.git
cd network-packet-sniffer

# Install dependencies
pip install -r requirements.txt

# Try the demo (no root needed)
python3 generate_demo_data.py
python3 analyze_traffic.py

# Live capture (requires sudo/admin)
sudo python3 packet_sniffer.py -c 100
```

---

## 📂 **Project Structure**

```
network-packet-sniffer/
├── index.html                          # Web application
├── styles.css                          # Web styling
├── script.js                           # Web logic & simulation
├── packet_sniffer.py                   # CLI packet sniffer
├── packet_sniffer_gui.py               # GUI with live graphs
├── analyze_traffic.py                  # Analysis & visualization
├── email_alerter.py                    # Email alert system
├── generate_demo_data.py               # Demo data generator
├── generate_report.py                  # PDF report generator
├── requirements.txt                    # Python dependencies
├── README.md                           # This file
├── QUICKSTART.txt                      # Quick reference guide
└── Network_Packet_Sniffer_Report.pdf  # Project documentation
```

---

## 💻 **Installation & Usage**

### **Prerequisites**

- **Web Version:** Modern web browser (Chrome, Firefox, Safari, Edge)
- **Python Version:** Python 3.8+, Root/Administrator privileges for packet capture

### **Python Installation**

```bash
# Install required packages
pip install scapy matplotlib reportlab

# Or use requirements file
pip install -r requirements.txt
```

### **Usage Examples**

#### **1. CLI Packet Sniffer**

```bash
# Capture 100 packets
sudo python3 packet_sniffer.py -c 100

# Capture on specific interface
sudo python3 packet_sniffer.py -i eth0

# Unlimited capture (Ctrl+C to stop)
sudo python3 packet_sniffer.py

# Help
python3 packet_sniffer.py -h
```

#### **2. GUI Monitoring**

```bash
# Launch GUI (requires display)
sudo python3 packet_sniffer_gui.py
```

Features:
- Live traffic rate graph
- Real-time packet log
- Anomaly alerts panel
- Protocol statistics
- Export functionality

#### **3. Traffic Analysis**

```bash
# Generate analysis report and charts
python3 analyze_traffic.py
```

Outputs:
- Detailed text report
- `traffic_analysis.png` with charts
- Protocol distribution
- Top source IPs
- Top destination ports

#### **4. Email Alerts**

```bash
# Configure email settings
nano alert_config.json

# Start alert monitoring
python3 email_alerter.py
```

**Configuration (`alert_config.json`):**
```json
{
    "smtp_server": "smtp.gmail.com",
    "smtp_port": 587,
    "sender_email": "your_email@gmail.com",
    "sender_password": "your_app_password",
    "recipient_emails": ["admin@example.com"],
    "alert_on": {
        "PORT_SCAN": true,
        "FLOODING": true
    },
    "min_severity": "MEDIUM"
}
```

---

## 🎨 **Screenshots**

### Web Dashboard
![Web Dashboard](https://via.placeholder.com/800x400/0f2027/ecf0f1?text=Live+Traffic+Dashboard)

### Python GUI
![GUI Screenshot](https://via.placeholder.com/800x400/16213e/ecf0f1?text=Python+GUI+Monitor)

### Analytics
![Analytics](https://via.placeholder.com/800x400/1a1a2e/ecf0f1?text=Traffic+Analytics)

---

## 🔧 **Configuration**

### **Detection Thresholds**

Edit in `packet_sniffer.py`:

```python
SCAN_THRESHOLD = 10      # Ports for scan detection
FLOOD_THRESHOLD = 100    # Packets for flood detection
TIME_WINDOW = 10         # Seconds for rate limiting
```

### **Email Alerts**

Create `alert_config.json`:

```json
{
    "smtp_server": "smtp.gmail.com",
    "smtp_port": 587,
    "sender_email": "your_email@gmail.com",
    "sender_password": "your_app_specific_password",
    "recipient_emails": ["admin@example.com"],
    "alert_on": {
        "PORT_SCAN": true,
        "FLOODING": true
    },
    "min_severity": "MEDIUM"
}
```

**For Gmail:**
1. Enable 2-Factor Authentication
2. Generate App-Specific Password
3. Use app password in config

---

## 📊 **Database Schema**

### **Packets Table**
```sql
CREATE TABLE packets (
    id INTEGER PRIMARY KEY,
    timestamp TEXT,
    src_ip TEXT,
    dst_ip TEXT,
    src_port INTEGER,
    dst_port INTEGER,
    protocol TEXT,
    length INTEGER,
    flags TEXT
);
```

### **Anomalies Table**
```sql
CREATE TABLE anomalies (
    id INTEGER PRIMARY KEY,
    timestamp TEXT,
    anomaly_type TEXT,
    source_ip TEXT,
    description TEXT,
    severity TEXT
);
```

### **Query Examples**

```bash
# Open database
sqlite3 packet_logs.db

# View packets
SELECT * FROM packets LIMIT 10;

# View anomalies
SELECT * FROM anomalies ORDER BY timestamp DESC;

# Protocol statistics
SELECT protocol, COUNT(*) as count 
FROM packets 
GROUP BY protocol;

# Top talkers
SELECT src_ip, COUNT(*) as packet_count 
FROM packets 
GROUP BY src_ip 
ORDER BY packet_count DESC 
LIMIT 10;
```

---

## 🚨 **Troubleshooting**

### Common Issues

**"Permission denied"**
```bash
# Run with sudo
sudo python3 packet_sniffer.py
```

**"No packets captured"**
```bash
# Check available interfaces
ip addr  # Linux
ifconfig  # macOS/BSD

# Specify interface
sudo python3 packet_sniffer.py -i eth0
```

**"Module not found"**
```bash
# Install missing packages
pip install scapy matplotlib --break-system-packages
```

**GUI doesn't display**
- Use CLI version for headless servers
- Enable X11 forwarding for remote systems
- Check display environment variable

**Email alerts not working**
- Verify SMTP credentials in `alert_config.json`
- For Gmail: Use app-specific password
- Check firewall allows SMTP (port 587)

---

## 🎓 **Educational Value**

This project teaches:

- ✅ Network protocol fundamentals (TCP/UDP/ICMP)
- ✅ Packet structure and header analysis
- ✅ Intrusion detection concepts
- ✅ Real-time data processing
- ✅ Anomaly detection algorithms
- ✅ Database design for logging
- ✅ Web-based visualization
- ✅ Network security best practices

---

## 🛠️ **Technologies Used**

### **Web Version**
- HTML5 / CSS3
- JavaScript (ES6+)
- Chart.js for visualization
- Font Awesome icons

### **Python Version**
- **Scapy** - Packet capture and manipulation
- **SQLite** - Database storage
- **Matplotlib** - Data visualization
- **Tkinter** - GUI framework
- **ReportLab** - PDF generation
- **SMTP** - Email alerting

---

## 📈 **Performance Tips**

- For long captures, use CLI version (lower overhead)
- Limit packet count with `-c` flag for testing
- Run analysis separately to avoid impacting capture
- Database grows with traffic - periodic cleanup recommended
- GUI updates every second - adjust for slower systems

---

## 🔐 **Security & Legal**

### **⚠️ Important Warnings**

- ✅ Only monitor networks you own or have permission to monitor
- ✅ Ensure compliance with local laws and regulations
- ✅ Protect database files from unauthorized access
- ✅ Use app-specific passwords for email alerts
- ✅ This is an educational tool - use responsibly

### **Best Practices**

- Run with least privileges necessary
- Secure the SQLite database file
- Rotate and encrypt logs
- Monitor alert thresholds to avoid false positives
- Regularly review captured data retention policies

---

## 📝 **Example Output**

```
[+] Starting packet sniffer...
[+] Interface: All
[+] Port scan threshold: 10 unique ports
[+] Flood threshold: 100 packets in 10s
[+] Press Ctrl+C to stop

[10] 192.168.1.100:52341 -> 142.250.185.78:443 | TCP | 66 bytes
[20] 192.168.1.100:52342 -> 142.250.185.78:443 | TCP | 1514 bytes

======================================================================
[!] ALERT: PORT_SCAN
[!] Time: 2026-04-09 14:32:15
[!] Source IP: 192.168.1.200
[!] Details: Possible port scan detected: 12 unique ports accessed
[!] Severity: HIGH
======================================================================
```

---

## 🤝 **Contributing**

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 🗺️ **Roadmap**

- [ ] Machine learning-based anomaly detection
- [ ] GeoIP location tracking and mapping
- [ ] Protocol-specific deep packet inspection
- [ ] Integration with SIEM systems
- [ ] Custom alert rules engine
- [ ] Real-time threat intelligence feeds
- [ ] Multi-node distributed monitoring
- [ ] Advanced filtering and search capabilities

---

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 **Author**

**Network Security Research Project**

- GitHub: [@yourusername](https://github.com/yourusername)
- Project Link: [https://github.com/yourusername/network-packet-sniffer](https://github.com/yourusername/network-packet-sniffer)

---

## 🙏 **Acknowledgments**

- Scapy development team for the packet manipulation library
- Chart.js for excellent visualization capabilities
- Network security community for best practices and inspiration
- Educational institutions promoting cybersecurity awareness

---

## 📚 **References**

- [Scapy Documentation](https://scapy.readthedocs.io/)
- [Network Security Fundamentals](https://www.cisco.com/c/en/us/products/security/)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
- [OWASP Security Guide](https://owasp.org/)

---

## 📞 **Support**

If you encounter issues or have questions:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Search [existing issues](https://github.com/yourusername/network-packet-sniffer/issues)
3. Open a [new issue](https://github.com/yourusername/network-packet-sniffer/issues/new) with details

---

<div align="center">

### ⭐ **Star this repository if you find it helpful!** ⭐

Made with ❤️ for Network Security Education

</div>
