// Network Packet Sniffer - Main JavaScript
// Simulates packet capture and anomaly detection

// Configuration
const CONFIG = {
    SCAN_THRESHOLD: 10,
    FLOOD_THRESHOLD: 100,
    TIME_WINDOW: 10000, // 10 seconds in milliseconds
    BASE_PACKET_RATE: 200, // Base delay in ms
};

// Global State
const state = {
    isCapturing: false,
    totalPackets: 0,
    protocolCounts: { TCP: 0, UDP: 0, ICMP: 0 },
    anomalies: [],
    packets: [],
    portTracker: new Map(),
    packetTracker: new Map(),
    packetRateHistory: [],
    sourceIPTracker: new Map(),
    destPortTracker: new Map(),
    captureInterval: null,
    speed: 5,
};

// Sample data
const SAMPLE_IPS = {
    internal: Array.from({ length: 20 }, (_, i) => `192.168.1.${100 + i}`),
    external: [
        '142.250.185.78', // Google
        '172.217.164.142', // Google
        '13.107.42.14', // Microsoft
        '151.101.1.140', // Reddit
        '52.85.151.34', // Amazon
        '104.244.42.1', // Twitter
        '31.13.71.36', // Facebook
        '8.8.8.8', // DNS
        '1.1.1.1', // Cloudflare DNS
    ],
};

const COMMON_PORTS = [80, 443, 22, 21, 25, 53, 3389, 3306, 5432, 8080, 8443, 5000];
const PROTOCOLS = ['TCP', 'UDP', 'ICMP'];

// Charts
let trafficChart, protocolChart, sourceChart, portChart, timelineChart;

// Utility Functions
function formatTime(date) {
    return date.toLocaleTimeString('en-US', { hour12: false });
}

function randomChoice(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Packet Generation
function generatePacket() {
    const srcIP = randomChoice(SAMPLE_IPS.internal);
    const dstIP = Math.random() > 0.3 ? randomChoice(SAMPLE_IPS.external) : randomChoice(SAMPLE_IPS.internal);
    const protocol = randomChoice(PROTOCOLS);
    
    let srcPort = null;
    let dstPort = null;
    
    if (protocol === 'TCP' || protocol === 'UDP') {
        srcPort = randomInt(49152, 65535);
        dstPort = Math.random() > 0.2 ? randomChoice(COMMON_PORTS) : randomInt(1, 65535);
    }
    
    const length = protocol === 'ICMP' ? randomInt(60, 100) : randomInt(60, 1500);
    
    return {
        timestamp: new Date(),
        srcIP,
        dstIP,
        srcPort,
        dstPort,
        protocol,
        length,
    };
}

// Anomaly Detection
function detectPortScan(srcIP, dstPort) {
    if (!dstPort) return;
    
    if (!state.portTracker.has(srcIP)) {
        state.portTracker.set(srcIP, new Set());
    }
    
    state.portTracker.get(srcIP).add(dstPort);
    
    if (state.portTracker.get(srcIP).size >= CONFIG.SCAN_THRESHOLD) {
        const description = `Possible port scan detected: ${state.portTracker.get(srcIP).size} unique ports accessed`;
        logAnomaly('PORT_SCAN', srcIP, description, 'HIGH');
        state.portTracker.delete(srcIP); // Reset after detection
    }
}

function detectFlooding(srcIP) {
    const now = Date.now();
    
    if (!state.packetTracker.has(srcIP)) {
        state.packetTracker.set(srcIP, []);
    }
    
    const timestamps = state.packetTracker.get(srcIP);
    timestamps.push(now);
    
    // Remove old timestamps outside the time window
    const filtered = timestamps.filter(t => now - t <= CONFIG.TIME_WINDOW);
    state.packetTracker.set(srcIP, filtered);
    
    if (filtered.length >= CONFIG.FLOOD_THRESHOLD) {
        const timeDiff = (now - filtered[0]) / 1000; // Convert to seconds
        const packetsPerSec = (filtered.length / timeDiff).toFixed(1);
        const description = `Flooding detected: ${packetsPerSec} packets/sec`;
        logAnomaly('FLOODING', srcIP, description, 'CRITICAL');
        state.packetTracker.delete(srcIP); // Reset after detection
    }
}

function logAnomaly(type, sourceIP, description, severity) {
    const anomaly = {
        timestamp: new Date(),
        type,
        sourceIP,
        description,
        severity,
    };
    
    state.anomalies.unshift(anomaly);
    displayAlert(anomaly);
    updateStats();
}

// Packet Processing
function processPacket(packet) {
    state.totalPackets++;
    state.protocolCounts[packet.protocol]++;
    state.packets.unshift(packet);
    
    // Keep only last 1000 packets
    if (state.packets.length > 1000) {
        state.packets.pop();
    }
    
    // Track source IPs
    const srcCount = state.sourceIPTracker.get(packet.srcIP) || 0;
    state.sourceIPTracker.set(packet.srcIP, srcCount + 1);
    
    // Track destination ports
    if (packet.dstPort) {
        const portCount = state.destPortTracker.get(packet.dstPort) || 0;
        state.destPortTracker.set(packet.dstPort, portCount + 1);
    }
    
    // Anomaly detection
    detectPortScan(packet.srcIP, packet.dstPort);
    detectFlooding(packet.srcIP);
    
    // Display packet
    displayPacket(packet);
    updateStats();
}

// Simulate Attack Scenarios
function simulatePortScan() {
    const attackerIP = '10.0.0.50';
    for (let port = 20; port < 35; port++) {
        setTimeout(() => {
            const packet = {
                timestamp: new Date(),
                srcIP: attackerIP,
                dstIP: SAMPLE_IPS.internal[0],
                srcPort: randomInt(49152, 65535),
                dstPort: port,
                protocol: 'TCP',
                length: 60,
            };
            processPacket(packet);
        }, port * 100);
    }
}

function simulateFlooding() {
    const attackerIP = '203.0.113.45';
    for (let i = 0; i < 120; i++) {
        setTimeout(() => {
            const packet = {
                timestamp: new Date(),
                srcIP: attackerIP,
                dstIP: SAMPLE_IPS.internal[5],
                srcPort: randomInt(49152, 65535),
                dstPort: 80,
                protocol: 'TCP',
                length: randomInt(60, 1500),
            };
            processPacket(packet);
        }, i * 50);
    }
}

// Display Functions
function displayPacket(packet) {
    const packetList = document.getElementById('packetList');
    const entry = document.createElement('div');
    entry.className = `log-entry ${packet.protocol.toLowerCase()}`;
    
    const srcDisplay = packet.srcPort ? `${packet.srcIP}:${packet.srcPort}` : packet.srcIP;
    const dstDisplay = packet.dstPort ? `${packet.dstIP}:${packet.dstPort}` : packet.dstIP;
    
    entry.innerHTML = `
        <span>${formatTime(packet.timestamp)}</span>
        <span>${srcDisplay}</span>
        <span>${dstDisplay}</span>
        <span><span class="protocol-badge ${packet.protocol.toLowerCase()}">${packet.protocol}</span></span>
        <span>${packet.length}B</span>
    `;
    
    packetList.insertBefore(entry, packetList.firstChild);
    
    // Keep only last 100 entries in DOM
    while (packetList.children.length > 100) {
        packetList.removeChild(packetList.lastChild);
    }
    
    // Auto-scroll
    if (document.getElementById('autoScroll').checked) {
        entry.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

function displayAlert(anomaly) {
    const alertsList = document.getElementById('alertsList');
    
    // Remove placeholder if exists
    const placeholder = alertsList.querySelector('.alert-placeholder');
    if (placeholder) {
        placeholder.remove();
    }
    
    const alert = document.createElement('div');
    alert.className = `alert-item ${anomaly.severity.toLowerCase()}`;
    alert.innerHTML = `
        <div class="alert-header">
            <div class="alert-type">
                <i class="fas fa-exclamation-triangle"></i>
                ${anomaly.type.replace('_', ' ')}
            </div>
            <span class="alert-severity ${anomaly.severity.toLowerCase()}">${anomaly.severity}</span>
        </div>
        <div class="alert-details">
            <strong>Source IP:</strong> ${anomaly.sourceIP}<br>
            <strong>Description:</strong> ${anomaly.description}
        </div>
        <div class="alert-time">${anomaly.timestamp.toLocaleString()}</div>
    `;
    
    alertsList.insertBefore(alert, alertsList.firstChild);
}

function updateStats() {
    document.getElementById('totalPackets').textContent = state.totalPackets;
    document.getElementById('tcpCount').textContent = state.protocolCounts.TCP;
    document.getElementById('udpCount').textContent = state.protocolCounts.UDP;
    document.getElementById('icmpCount').textContent = state.protocolCounts.ICMP;
    document.getElementById('anomalyCount').textContent = state.anomalies.length;
    
    // Calculate packet rate (packets in last second)
    const now = Date.now();
    state.packetRateHistory.push({ time: now, count: 1 });
    state.packetRateHistory = state.packetRateHistory.filter(p => now - p.time <= 1000);
    document.getElementById('packetRate').textContent = state.packetRateHistory.length;
}

// Chart Initialization
function initCharts() {
    // Traffic Chart
    const trafficCtx = document.getElementById('trafficChart').getContext('2d');
    trafficChart = new Chart(trafficCtx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Packets/sec',
                data: [],
                borderColor: '#3498db',
                backgroundColor: 'rgba(52, 152, 219, 0.2)',
                tension: 0.4,
                fill: true,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                title: { display: true, text: 'Real-time Packet Rate', color: '#ecf0f1' }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { color: '#95a5a6' },
                    grid: { color: 'rgba(52, 73, 94, 0.3)' }
                },
                x: {
                    ticks: { color: '#95a5a6' },
                    grid: { color: 'rgba(52, 73, 94, 0.3)' }
                }
            }
        }
    });
    
    // Protocol Chart
    const protocolCtx = document.getElementById('protocolChart').getContext('2d');
    protocolChart = new Chart(protocolCtx, {
        type: 'doughnut',
        data: {
            labels: ['TCP', 'UDP', 'ICMP'],
            datasets: [{
                data: [0, 0, 0],
                backgroundColor: ['#3498db', '#9b59b6', '#1abc9c'],
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { labels: { color: '#ecf0f1' } }
            }
        }
    });
    
    // Source Chart
    const sourceCtx = document.getElementById('sourceChart').getContext('2d');
    sourceChart = new Chart(sourceCtx, {
        type: 'bar',
        data: {
            labels: [],
            datasets: [{
                label: 'Packets',
                data: [],
                backgroundColor: '#3498db',
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    ticks: { color: '#95a5a6' },
                    grid: { color: 'rgba(52, 73, 94, 0.3)' }
                },
                y: {
                    ticks: { color: '#95a5a6' },
                    grid: { display: false }
                }
            }
        }
    });
    
    // Port Chart
    const portCtx = document.getElementById('portChart').getContext('2d');
    portChart = new Chart(portCtx, {
        type: 'bar',
        data: {
            labels: [],
            datasets: [{
                label: 'Packets',
                data: [],
                backgroundColor: '#e74c3c',
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    ticks: { color: '#95a5a6' },
                    grid: { color: 'rgba(52, 73, 94, 0.3)' }
                },
                x: {
                    ticks: { color: '#95a5a6' },
                    grid: { display: false }
                }
            }
        }
    });
    
    // Timeline Chart
    const timelineCtx = document.getElementById('timelineChart').getContext('2d');
    timelineChart = new Chart(timelineCtx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [
                {
                    label: 'TCP',
                    data: [],
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.2)',
                },
                {
                    label: 'UDP',
                    data: [],
                    borderColor: '#9b59b6',
                    backgroundColor: 'rgba(155, 89, 182, 0.2)',
                },
                {
                    label: 'ICMP',
                    data: [],
                    borderColor: '#1abc9c',
                    backgroundColor: 'rgba(26, 188, 156, 0.2)',
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { labels: { color: '#ecf0f1' } }
            },
            scales: {
                y: {
                    stacked: true,
                    ticks: { color: '#95a5a6' },
                    grid: { color: 'rgba(52, 73, 94, 0.3)' }
                },
                x: {
                    ticks: { color: '#95a5a6' },
                    grid: { color: 'rgba(52, 73, 94, 0.3)' }
                }
            }
        }
    });
}

// Update Charts
function updateCharts() {
    // Traffic Chart
    const now = formatTime(new Date());
    trafficChart.data.labels.push(now);
    trafficChart.data.datasets[0].data.push(state.packetRateHistory.length);
    
    if (trafficChart.data.labels.length > 30) {
        trafficChart.data.labels.shift();
        trafficChart.data.datasets[0].data.shift();
    }
    trafficChart.update('none');
    
    // Protocol Chart
    protocolChart.data.datasets[0].data = [
        state.protocolCounts.TCP,
        state.protocolCounts.UDP,
        state.protocolCounts.ICMP
    ];
    protocolChart.update('none');
    
    // Source Chart - Top 10
    const topSources = Array.from(state.sourceIPTracker.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);
    
    sourceChart.data.labels = topSources.map(s => s[0]);
    sourceChart.data.datasets[0].data = topSources.map(s => s[1]);
    sourceChart.update('none');
    
    // Port Chart - Top 10
    const topPorts = Array.from(state.destPortTracker.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);
    
    portChart.data.labels = topPorts.map(p => `Port ${p[0]}`);
    portChart.data.datasets[0].data = topPorts.map(p => p[1]);
    portChart.update('none');
}

// Capture Control
function startCapture() {
    if (state.isCapturing) return;
    
    state.isCapturing = true;
    document.getElementById('startBtn').disabled = true;
    document.getElementById('stopBtn').disabled = false;
    
    const delay = CONFIG.BASE_PACKET_RATE / state.speed;
    
    state.captureInterval = setInterval(() => {
        const packet = generatePacket();
        processPacket(packet);
        
        // Randomly trigger attacks
        if (Math.random() > 0.995 && state.totalPackets > 50) {
            setTimeout(simulatePortScan, 1000);
        }
        if (Math.random() > 0.998 && state.totalPackets > 100) {
            setTimeout(simulateFlooding, 2000);
        }
    }, delay);
    
    // Update charts every second
    setInterval(updateCharts, 1000);
}

function stopCapture() {
    state.isCapturing = false;
    document.getElementById('startBtn').disabled = false;
    document.getElementById('stopBtn').disabled = true;
    
    if (state.captureInterval) {
        clearInterval(state.captureInterval);
        state.captureInterval = null;
    }
}

function clearLogs() {
    document.getElementById('packetList').innerHTML = '';
    document.getElementById('alertsList').innerHTML = '<div class="alert-placeholder"><i class="fas fa-shield-alt"></i><p>No anomalies detected yet</p></div>';
    
    state.totalPackets = 0;
    state.protocolCounts = { TCP: 0, UDP: 0, ICMP: 0 };
    state.anomalies = [];
    state.packets = [];
    state.sourceIPTracker.clear();
    state.destPortTracker.clear();
    
    updateStats();
    
    // Reset charts
    trafficChart.data.labels = [];
    trafficChart.data.datasets[0].data = [];
    trafficChart.update();
    
    protocolChart.data.datasets[0].data = [0, 0, 0];
    protocolChart.update();
    
    sourceChart.data.labels = [];
    sourceChart.data.datasets[0].data = [];
    sourceChart.update();
    
    portChart.data.labels = [];
    portChart.data.datasets[0].data = [];
    portChart.update();
}

function exportData() {
    const data = {
        summary: {
            totalPackets: state.totalPackets,
            protocolCounts: state.protocolCounts,
            anomalies: state.anomalies.length,
            captureTime: new Date().toISOString()
        },
        packets: state.packets,
        anomalies: state.anomalies
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `packet_capture_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

// Tab Switching
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.dataset.tab;
            
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Speed Control
function initSpeedControl() {
    const speedControl = document.getElementById('speedControl');
    const speedValue = document.getElementById('speedValue');
    
    speedControl.addEventListener('input', (e) => {
        state.speed = parseInt(e.target.value);
        speedValue.textContent = `${state.speed}x`;
        
        // Restart capture with new speed if already running
        if (state.isCapturing) {
            stopCapture();
            startCapture();
        }
    });
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initCharts();
    initTabs();
    initSpeedControl();
    
    document.getElementById('startBtn').addEventListener('click', startCapture);
    document.getElementById('stopBtn').addEventListener('click', stopCapture);
    document.getElementById('clearBtn').addEventListener('click', clearLogs);
    document.getElementById('exportBtn').addEventListener('click', exportData);
    
    // Start with some demo data
    setTimeout(() => {
        document.getElementById('startBtn').click();
    }, 500);
});
