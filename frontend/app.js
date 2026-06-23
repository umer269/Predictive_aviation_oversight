// app.js - Predictive Aviation Oversight Dashboard Logic

// State management
let operatorsData = [];
let selectedOperator = null;
let simulatedOperatorState = null;

// Charts instances
let typeChartInstance = null;
let driversChartInstance = null;

// DOM Elements
const searchInput = document.getElementById('search-input');
const filterType = document.getElementById('filter-type');
const filterRisk = document.getElementById('filter-risk');
const operatorListContainer = document.getElementById('operator-list-container');
const emptyDetailsPanel = document.getElementById('empty-details');
const detailsContentPanel = document.getElementById('operator-details-content');

// Simulator DOM Elements
const simRecencySlider = document.getElementById('sim-input-recency');
const simValRecency = document.getElementById('sim-val-recency');
const simCriticalInput = document.getElementById('sim-input-critical');
const simMajorInput = document.getElementById('sim-input-major');
const simDelaySlider = document.getElementById('sim-input-delay');
const simValDelay = document.getElementById('sim-val-delay');
const simCurrentVal = document.getElementById('sim-current-val');
const simPredictedVal = document.getElementById('sim-predicted-val');
const btnResetSim = document.getElementById('btn-reset-sim');

// Model Weight constants (matching PowerShell ETL)
const SEVERITY_WEIGHTS = { "Critical": 10, "Major": 5, "Minor": 1 };
const TYPE_BASELINE_BIAS = {
    "Drone Operator": 5,
    "Flight School": 4,
    "Cargo Operator": 3,
    "Maintenance (MRO)": 2,
    "Commercial Airline": 0
};

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', () => {
    fetchData();
    setupEventListeners();
    setupImporter();
});

// Fetch processed JS data
async function fetchData() {
    try {
        if (typeof OPERATORS_DATA === 'undefined') {
            throw new Error("Aviation data database (OPERATORS_DATA) is not loaded. Please run the ETL pipeline first.");
        }
        operatorsData = OPERATORS_DATA;
        
        // Sort operators by risk score descending (highest risk first)
        operatorsData.sort((a, b) => b.risk_score - a.risk_score);
        
        // Render statistics
        renderStats();
        
        // Initialize charts
        initCharts();
        
        // Render list
        renderOperatorList(operatorsData);

        // Render Dashboard Alerts Table
        renderDashboardAlerts();

        // Initialize Standalone Simulator
        initStandaloneSimulator();
        
    } catch (error) {
        console.error("Error loading aviation data:", error);
        operatorListContainer.innerHTML = `
            <div class="empty-detail-state" style="color: #ef4444; height: auto; padding: 20px;">
                <i class="fa-solid fa-triangle-exclamation"></i>
                <h4>Data Loading Error</h4>
                <p>${error.message}</p>
                <p style="font-size: 11px; margin-top: 10px; color: var(--text-muted);">Please make sure you have run the ETL pipeline and are serving the frontend using a local web server.</p>
            </div>
        `;
    }
}

// Set up UI Event Listeners
function setupEventListeners() {
    searchInput.addEventListener('input', applyFilters);
    filterType.addEventListener('change', applyFilters);
    filterRisk.addEventListener('change', applyFilters);
    
    // Simulator input event listeners
    simRecencySlider.addEventListener('input', (e) => {
        simValRecency.textContent = `${e.target.value}m`;
        runSimulation();
    });
    
    simCriticalInput.addEventListener('input', runSimulation);
    simMajorInput.addEventListener('input', runSimulation);
    
    simDelaySlider.addEventListener('input', (e) => {
        simValDelay.textContent = `${e.target.value}d`;
        runSimulation();
    });
    
    btnResetSim.addEventListener('click', resetSimulation);
    
    // Tab switching event listeners
    const btnDashboard = document.getElementById('btn-dashboard');
    const btnOperators = document.getElementById('btn-operators');
    const btnSimulator = document.getElementById('btn-simulator');
    
    const viewDashboard = document.getElementById('view-dashboard');
    const viewOperators = document.getElementById('view-operators');
    const viewSimulator = document.getElementById('view-simulator');
    
    const navItems = [btnDashboard, btnOperators, btnSimulator];
    const views = [viewDashboard, viewOperators, viewSimulator];
    
    navItems.forEach((btn, idx) => {
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                navItems.forEach(item => item.classList.remove('active'));
                btn.classList.add('active');
                
                views.forEach(v => {
                    if (v) v.classList.remove('active');
                });
                if (views[idx]) {
                    views[idx].classList.add('active');
                }
                
                // Update header title depending on view
                const headerTitle = document.querySelector('.top-header h2');
                const headerSubtitle = document.querySelector('.top-header .subtitle');
                if (idx === 0) {
                    headerTitle.textContent = "Risk-Based Surveillance Dashboard";
                    headerSubtitle.textContent = "Predicting high-risk operators and targeting inspection resources";
                } else if (idx === 1) {
                    headerTitle.textContent = "Fleet Directory & Audit Queue";
                    headerSubtitle.textContent = "Browse operator profiles, compliance history, and open safety findings";
                } else if (idx === 2) {
                    headerTitle.textContent = "Standalone Risk & Mitigation Simulator";
                    headerSubtitle.textContent = "Run what-if scenarios on operator variables to predict compliance risk levels";
                    runStandaloneSimulation();
                }
            });
        }
    });
}

// Render overall stats panels
function renderStats() {
    const total = operatorsData.length;
    if (total === 0) return;
    
    const countRed = operatorsData.filter(o => o.risk_level === 'Red').length;
    const countYellow = operatorsData.filter(o => o.risk_level === 'Yellow').length;
    const countGreen = operatorsData.filter(o => o.risk_level === 'Green').length;
    
    const sumRisk = operatorsData.reduce((acc, curr) => acc + curr.risk_score, 0);
    const avgRisk = Math.round(sumRisk / total);
    
    document.getElementById('count-red').textContent = countRed;
    document.getElementById('count-yellow').textContent = countYellow;
    document.getElementById('count-green').textContent = countGreen;
    document.getElementById('avg-risk-score').textContent = `${avgRisk}/100`;
}

// Render Operator List with search and filtering
function renderOperatorList(data) {
    operatorListContainer.innerHTML = '';
    
    if (data.length === 0) {
        operatorListContainer.innerHTML = `
            <div class="empty-detail-state" style="padding: 20px;">
                <i class="fa-solid fa-plane-slash" style="font-size: 24px; margin-bottom: 8px;"></i>
                <h4>No Matches Found</h4>
                <p>Try refining your search terms or filters.</p>
            </div>
        `;
        return;
    }
    
    data.forEach(op => {
        const card = document.createElement('div');
        card.className = 'operator-card';
        if (selectedOperator && selectedOperator.operator_id === op.operator_id) {
            card.classList.add('selected');
        }
        
        const riskClass = op.risk_level.toLowerCase();
        
        card.innerHTML = `
            <div class="op-info-primary">
                <div class="op-name">${op.operator_name}</div>
                <div class="op-meta-sub">
                    <span class="badge-pill">${op.organization_type}</span>
                    <span><i class="fa-solid fa-plane" style="margin-right: 4px; font-size: 10px;"></i> Fleet: ${op.fleet_size || 'N/A'}</span>
                    <span><i class="fa-regular fa-clock" style="margin-right: 4px; font-size: 10px;"></i> Last audit: ${op.months_since_last_inspection}m ago</span>
                </div>
            </div>
            <div class="score-badge ${riskClass}">
                ${op.risk_score}
            </div>
        `;
        
        card.addEventListener('click', () => selectOperator(op, card));
        operatorListContainer.appendChild(card);
    });
}

// Apply Search & Filters
function applyFilters() {
    const query = searchInput.value.toLowerCase().trim();
    const typeValue = filterType.value;
    const riskValue = filterRisk.value;
    
    const filtered = operatorsData.filter(op => {
        const matchesSearch = op.operator_name.toLowerCase().includes(query) || 
                              op.operator_id.toLowerCase().includes(query) ||
                              op.city.toLowerCase().includes(query) ||
                              op.state.toLowerCase().includes(query);
                              
        const matchesType = typeValue === '' || op.organization_type === typeValue;
        const matchesRisk = riskValue === '' || op.risk_level === riskValue;
        
        return matchesSearch && matchesType && matchesRisk;
    });
    
    renderOperatorList(filtered);
}

// Select an Operator to display detail info
function selectOperator(op, cardElement) {
    selectedOperator = op;
    
    // Highlight active card
    document.querySelectorAll('.operator-card').forEach(c => c.classList.remove('selected'));
    if (cardElement) {
        cardElement.classList.add('selected');
    }
    
    // Show details panels
    emptyDetailsPanel.classList.add('hidden');
    detailsContentPanel.classList.remove('hidden');
    
    // Fill basic details
    document.getElementById('detail-op-name').textContent = op.operator_name;
    document.getElementById('detail-org-type').textContent = op.organization_type;
    document.getElementById('detail-location').textContent = `${op.city}, ${op.state} (${op.region})`;
    document.getElementById('detail-fleet-size').textContent = op.fleet_size || 'N/A';
    document.getElementById('detail-last-audit').textContent = `${op.months_since_last_inspection}m ago`;
    document.getElementById('detail-open-findings').textContent = op.active_findings_count;
    
    // Risk badge
    const riskBadge = document.getElementById('detail-risk-badge');
    riskBadge.className = `risk-badge-large ${op.risk_level.toLowerCase()}`;
    document.getElementById('detail-risk-score').textContent = op.risk_score;
    document.getElementById('detail-risk-level').textContent = `${op.risk_level.toUpperCase()} RISK`;
    
    // XAI reasons list
    const xaiList = document.getElementById('detail-xai-list');
    xaiList.innerHTML = '';
    op.xai_reasons.forEach(reason => {
        const card = document.createElement('div');
        card.className = `xai-card ${reason.impact.toLowerCase()}`;
        card.innerHTML = `
            <span class="xai-impact-badge">${reason.impact} Impact</span>
            <div class="xai-text"><strong>${reason.factor}:</strong> ${reason.text}</div>
        `;
        xaiList.appendChild(card);
    });
    
    // Audit timeline
    const timeline = document.getElementById('detail-timeline');
    timeline.innerHTML = '';
    op.inspections.forEach(insp => {
        const item = document.createElement('div');
        const resClass = insp.result.toLowerCase();
        item.className = `timeline-item ${resClass}`;
        
        let findingsDetailHtml = '';
        if (insp.findings && insp.findings.length > 0) {
            findingsDetailHtml = `<div class="timeline-findings-detail">`;
            insp.findings.forEach(f => {
                const statClass = f.status.toLowerCase();
                findingsDetailHtml += `
                    <div class="finding-detail-item">
                        <span class="finding-sev ${f.severity.toLowerCase()}">${f.severity}</span>
                        <span class="finding-desc">${f.description}</span>
                        <span class="finding-stat-badge ${statClass}">${f.status}</span>
                    </div>
                `;
            });
            findingsDetailHtml += `</div>`;
        }
        
        item.innerHTML = `
            <div class="timeline-marker"></div>
            <div class="timeline-content">
                <div class="timeline-header">
                    <span class="timeline-type">${insp.type} Audit</span>
                    <span class="timeline-result">${insp.result}</span>
                </div>
                <div class="timeline-date">${formatDate(insp.date)}</div>
                <div class="timeline-findings-summary">
                    ${insp.findings ? insp.findings.length : 0} findings recorded
                </div>
                ${findingsDetailHtml}
            </div>
        `;
        timeline.appendChild(item);
    });
    
    // Init/Reset simulator for this operator
    resetSimulation();
}

// Reset Simulator to active operator values
function resetSimulation() {
    if (!selectedOperator) return;
    
    simulatedOperatorState = {
        months_since_last_inspection: selectedOperator.months_since_last_inspection,
        critical_active_count: selectedOperator.critical_active_count,
        major_active_count: selectedOperator.major_active_count,
        max_delay_days: selectedOperator.max_delay_days,
        organization_type: selectedOperator.organization_type
    };
    
    // Set slider values
    simRecencySlider.value = simulatedOperatorState.months_since_last_inspection;
    simValRecency.textContent = `${simRecencySlider.value}m`;
    
    simCriticalInput.value = simulatedOperatorState.critical_active_count;
    simMajorInput.value = simulatedOperatorState.major_active_count;
    
    simDelaySlider.value = simulatedOperatorState.max_delay_days;
    simValDelay.textContent = `${simDelaySlider.value}d`;
    
    // Current Risk value label
    simCurrentVal.textContent = `${selectedOperator.risk_score} (${selectedOperator.risk_level})`;
    simCurrentVal.className = `sim-compare-val ${selectedOperator.risk_level.toLowerCase()}`;
    
    runSimulation();
}

// Run the predictive risk score simulator in real-time
function runSimulation() {
    if (!selectedOperator || !simulatedOperatorState) return;
    
    // Extract current simulator inputs
    const recency = parseInt(simRecencySlider.value);
    const critical = parseInt(simCriticalInput.value) || 0;
    const major = parseInt(simMajorInput.value) || 0;
    const delay = parseInt(simDelaySlider.value);
    const orgType = selectedOperator.organization_type;
    
    // Model Risk Algorithm (matching Python/PowerShell logic)
    // 1. Finding score (we assume 0 minor findings for simulator simplicity)
    const findingScore = (critical * SEVERITY_WEIGHTS["Critical"]) + (major * SEVERITY_WEIGHTS["Major"]);
    
    // 2. Delay score (sum of delays penalty)
    const delayScore = Math.min(25.0, delay * 0.1);
    
    // 3. Recency penalty (gap since last inspection over 12 months)
    let recencyPenalty = 0.0;
    if (recency > 12) {
        recencyPenalty = (recency - 12) * 1.5;
    }
    recencyPenalty = Math.min(25.0, recencyPenalty);
    
    // 4. Baseline Bias based on org type
    const bias = TYPE_BASELINE_BIAS[orgType] || 0;
    
    // Final score calculation
    const rawScore = findingScore + delayScore + recencyPenalty + bias;
    const predictedScore = Math.min(100, Math.max(0, Math.round(rawScore)));
    
    // Determine simulated risk level
    let riskLevel = "Green";
    if (predictedScore >= 70) {
        riskLevel = "Red";
    } else if (predictedScore >= 35) {
        riskLevel = "Yellow";
    }
    
    // Display results
    simPredictedVal.textContent = `${predictedScore} (${riskLevel})`;
    simPredictedVal.className = `sim-compare-val ${riskLevel.toLowerCase()}`;
}

// Date helper
function formatDate(dateStr) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-US', options);
}

// Initialize Charts
function initCharts() {
    if (operatorsData.length === 0) return;
    
    // Destory existing chart instances if any (allows hot reloading/re-fetching)
    if (typeChartInstance) typeChartInstance.destroy();
    if (driversChartInstance) driversChartInstance.destroy();
    
    // Chart 1: Average risk score by Organization Type
    const typeGroups = {};
    TYPE_BASELINE_BIAS; // keys
    
    Object.keys(TYPE_BASELINE_BIAS).forEach(t => {
        typeGroups[t] = { sum: 0, count: 0 };
    });
    
    operatorsData.forEach(op => {
        if (typeGroups[op.organization_type]) {
            typeGroups[op.organization_type].sum += op.risk_score;
            typeGroups[op.organization_type].count += 1;
        }
    });
    
    const labels = Object.keys(typeGroups);
    const dataAvg = labels.map(l => {
        const group = typeGroups[l];
        return group.count > 0 ? Math.round(group.sum / group.count) : 0;
    });
    
    const ctx1 = document.getElementById('typeChart').getContext('2d');
    typeChartInstance = new Chart(ctx1, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Avg Risk Score',
                data: dataAvg,
                backgroundColor: [
                    'rgba(59, 130, 246, 0.45)', // Blue
                    'rgba(99, 102, 241, 0.45)', // Indigo
                    'rgba(168, 85, 247, 0.45)', // Purple
                    'rgba(236, 72, 153, 0.45)', // Pink
                    'rgba(244, 63, 94, 0.45)'    // Rose
                ],
                borderColor: [
                    'rgba(59, 130, 246, 0.9)',
                    'rgba(99, 102, 241, 0.9)',
                    'rgba(168, 85, 247, 0.9)',
                    'rgba(236, 72, 153, 0.9)',
                    'rgba(244, 63, 94, 0.9)'
                ],
                borderWidth: 1.5,
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#94a3b8' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#94a3b8', font: { size: 10 } }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
    
    // Chart 2: Key Risk Drivers Across Fleet
    let totalCritical = 0;
    let totalMajor = 0;
    let totalOverdue = 0;
    
    operatorsData.forEach(op => {
        totalCritical += op.critical_active_count;
        totalMajor += op.major_active_count;
        if (op.months_since_last_inspection > 12) {
            totalOverdue += 1;
        }
    });
    
    const ctx2 = document.getElementById('driversChart').getContext('2d');
    driversChartInstance = new Chart(ctx2, {
        type: 'doughnut',
        data: {
            labels: ['Critical Findings', 'Major Findings', 'Overdue Inspections (>12m)'],
            datasets: [{
                data: [totalCritical, totalMajor, totalOverdue],
                backgroundColor: [
                    'rgba(239, 68, 68, 0.5)',   // Red
                    'rgba(245, 158, 11, 0.5)',  // Yellow
                    'rgba(59, 130, 246, 0.5)'   // Blue
                ],
                borderColor: [
                    '#ef4444',
                    '#f59e0b',
                    '#3b82f6'
                ],
                borderWidth: 1.5,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        color: '#94a3b8',
                        font: { size: 11 },
                        padding: 15
                    }
                }
            },
            cutout: '60%'
        }
    });
}

// Render Dashboard Alerts Table
function renderDashboardAlerts() {
    const dashboardAlertsTbody = document.getElementById('dashboard-alerts-tbody');
    if (!dashboardAlertsTbody) return;
    dashboardAlertsTbody.innerHTML = '';
    
    // Filter to red and yellow risk operators, sorted by risk score descending
    const alertOperators = operatorsData.filter(o => o.risk_level === 'Red' || o.risk_level === 'Yellow');
    
    if (alertOperators.length === 0) {
        dashboardAlertsTbody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; color: var(--text-muted); padding: 30px;">
                    <i class="fa-solid fa-circle-check" style="color: hsl(var(--color-green)); font-size: 24px; margin-bottom: 8px;"></i>
                    <p>No high-risk warnings or alerts found. All operators are within acceptable surveillance thresholds.</p>
                </td>
            </tr>
        `;
        return;
    }
    
    alertOperators.forEach(op => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td><strong>${op.operator_id}</strong></td>
            <td>${op.operator_name}</td>
            <td><span class="badge-pill">${op.organization_type}</span></td>
            <td><span class="alert-badge-risk ${op.risk_level.toLowerCase()}">${op.risk_level}</span></td>
            <td><strong>${op.risk_score}</strong>/100</td>
            <td><span style="color: ${op.critical_active_count > 0 ? 'hsl(var(--color-red))' : 'inherit'}">${op.active_findings_count} findings (${op.critical_active_count} Critical)</span></td>
            <td>${op.months_since_last_inspection} mos ago</td>
            <td>
                <button class="btn-view-alert" data-id="${op.operator_id}">View Profile</button>
            </td>
        `;
        
        // Add click listener to the Action button
        const btn = row.querySelector('.btn-view-alert');
        btn.addEventListener('click', () => {
            // Switch view to Fleet Directory
            const btnOperators = document.getElementById('btn-operators');
            if (btnOperators) btnOperators.click();
            
            // Search and select operator
            const searchField = document.getElementById('search-input');
            if (searchField) {
                searchField.value = op.operator_id;
                applyFilters();
            }
            
            // Find card and click it
            setTimeout(() => {
                const card = Array.from(document.querySelectorAll('.operator-card')).find(c => {
                    const nameEl = c.querySelector('.op-name');
                    return (nameEl && nameEl.textContent === op.operator_name) || c.innerHTML.includes(op.operator_id);
                });
                if (card) {
                    card.click();
                }
            }, 150);
        });
        
        dashboardAlertsTbody.appendChild(row);
    });
}

// Standalone Simulator elements declarations & logic
let standSimTemplate, standSimType, standSimFleet, standSimRecency, standSimValRecency;
let standSimCritical, standSimMajor, standSimMinor, standSimDelay, standSimValDelay, standSimReset;
let standSimPredictedVal, standSimPredictedLevel, standSimBadge;
let standSimScoreFindings, standSimScoreDelay, standSimScoreRecency, standSimScoreBias;
let standSimBarFindings, standSimBarDelay, standSimBarRecency, standSimBarBias;
let standSimRecsList;

function initStandaloneSimulator() {
    standSimTemplate = document.getElementById('stand-sim-template');
    standSimType = document.getElementById('stand-sim-type');
    standSimFleet = document.getElementById('stand-sim-fleet');
    standSimRecency = document.getElementById('stand-sim-recency');
    standSimValRecency = document.getElementById('stand-sim-val-recency');
    standSimCritical = document.getElementById('stand-sim-critical');
    standSimMajor = document.getElementById('stand-sim-major');
    standSimMinor = document.getElementById('stand-sim-minor');
    standSimDelay = document.getElementById('stand-sim-delay');
    standSimValDelay = document.getElementById('stand-sim-val-delay');
    standSimReset = document.getElementById('stand-sim-reset');
    
    standSimPredictedVal = document.getElementById('stand-sim-predicted-val');
    standSimPredictedLevel = document.getElementById('stand-sim-predicted-level');
    standSimBadge = document.getElementById('stand-sim-badge');
    
    standSimScoreFindings = document.getElementById('stand-sim-score-findings');
    standSimScoreDelay = document.getElementById('stand-sim-score-delay');
    standSimScoreRecency = document.getElementById('stand-sim-score-recency');
    standSimScoreBias = document.getElementById('stand-sim-score-bias');
    
    standSimBarFindings = document.getElementById('stand-sim-bar-findings');
    standSimBarDelay = document.getElementById('stand-sim-bar-delay');
    standSimBarRecency = document.getElementById('stand-sim-bar-recency');
    standSimBarBias = document.getElementById('stand-sim-bar-bias');
    
    standSimRecsList = document.getElementById('stand-sim-recs-list');

    if (!standSimTemplate) return;
    
    // Populate operator dropdown templates
    standSimTemplate.innerHTML = '<option value="">-- New Sandbox Template --</option>';
    operatorsData.forEach(op => {
        const opt = document.createElement('option');
        opt.value = op.operator_id;
        opt.textContent = `${op.operator_name} (${op.operator_id})`;
        standSimTemplate.appendChild(opt);
    });
    
    // Set up template change listener
    standSimTemplate.addEventListener('change', (e) => {
        const opId = e.target.value;
        if (opId) {
            const op = operatorsData.find(o => o.operator_id === opId);
            if (op) {
                standSimType.value = op.organization_type;
                standSimFleet.value = op.fleet_size;
                standSimRecency.value = op.months_since_last_inspection;
                standSimValRecency.textContent = `${op.months_since_last_inspection}m`;
                standSimCritical.value = op.critical_active_count;
                standSimMajor.value = op.major_active_count;
                standSimMinor.value = op.minor_active_count;
                standSimDelay.value = op.max_delay_days;
                standSimValDelay.textContent = `${op.max_delay_days}d`;
            }
        } else {
            resetStandaloneSimInputs();
        }
        runStandaloneSimulation();
    });
    
    // Add input listeners for all controls
    const standInputs = [standSimType, standSimFleet, standSimCritical, standSimMajor, standSimMinor];
    standInputs.forEach(input => {
        if (input) {
            input.addEventListener('input', runStandaloneSimulation);
            input.addEventListener('change', runStandaloneSimulation);
        }
    });
    
    if (standSimRecency) {
        standSimRecency.addEventListener('input', (e) => {
            standSimValRecency.textContent = `${e.target.value}m`;
            runStandaloneSimulation();
        });
    }
    
    if (standSimDelay) {
        standSimDelay.addEventListener('input', (e) => {
            standSimValDelay.textContent = `${e.target.value}d`;
            runStandaloneSimulation();
        });
    }
    
    if (standSimReset) {
        standSimReset.addEventListener('click', () => {
            standSimTemplate.value = '';
            resetStandaloneSimInputs();
            runStandaloneSimulation();
        });
    }
    
    resetStandaloneSimInputs();
    runStandaloneSimulation();
}

function resetStandaloneSimInputs() {
    if (standSimType) standSimType.value = 'Commercial Airline';
    if (standSimFleet) standSimFleet.value = 50;
    if (standSimRecency) {
        standSimRecency.value = 12;
        standSimValRecency.textContent = '12m';
    }
    if (standSimCritical) standSimCritical.value = 0;
    if (standSimMajor) standSimMajor.value = 0;
    if (standSimMinor) standSimMinor.value = 0;
    if (standSimDelay) {
        standSimDelay.value = 0;
        standSimValDelay.textContent = '0d';
    }
}

function runStandaloneSimulation() {
    if (!standSimPredictedVal) return;
    
    const type = standSimType.value;
    const fleet = parseInt(standSimFleet.value) || 0;
    const recency = parseInt(standSimRecency.value) || 0;
    const critical = parseInt(standSimCritical.value) || 0;
    const major = parseInt(standSimMajor.value) || 0;
    const minor = parseInt(standSimMinor.value) || 0;
    const delay = parseInt(standSimDelay.value) || 0;
    
    // Run the risk metric calculations:
    // 1. Findings Score
    const findingsScore = (critical * SEVERITY_WEIGHTS["Critical"]) + 
                           (major * SEVERITY_WEIGHTS["Major"]) + 
                           (minor * SEVERITY_WEIGHTS["Minor"]);
                           
    // 2. Delay Penalty (max 25)
    const delayPenalty = Math.min(25, delay * 0.1);
    
    // 3. Recency Penalty (max 25)
    let recencyPenalty = 0;
    if (recency > 12) {
        recencyPenalty = (recency - 12) * 1.5;
    }
    recencyPenalty = Math.min(25, recencyPenalty);
    
    // 4. Bias based on Organization Type
    const bias = TYPE_BASELINE_BIAS[type] || 0;
    
    // Raw & Final Risk Score
    const rawScore = findingsScore + delayPenalty + recencyPenalty + bias;
    const riskScore = Math.min(100, Math.max(0, Math.round(rawScore)));
    
    // Categorize risk level
    let riskLevel = 'Green';
    if (riskScore >= 70) {
        riskLevel = 'Red';
    } else if (riskScore >= 35) {
        riskLevel = 'Yellow';
    }
    
    // Render score and risk level
    standSimPredictedVal.textContent = riskScore;
    if (standSimPredictedLevel) {
        standSimPredictedLevel.textContent = `${riskLevel.toUpperCase()} RISK`;
    }
    
    // Apply styling class to badge
    if (standSimBadge) {
        standSimBadge.className = `risk-badge-large ${riskLevel.toLowerCase()}`;
    }
    
    // Render breakdown scores
    if (standSimScoreFindings) standSimScoreFindings.textContent = `${findingsScore} pts`;
    if (standSimScoreDelay) standSimScoreDelay.textContent = `${delayPenalty.toFixed(1)} pts`;
    if (standSimScoreRecency) standSimScoreRecency.textContent = `${recencyPenalty.toFixed(1)} pts`;
    if (standSimScoreBias) standSimScoreBias.textContent = `${bias} pts`;
    
    // Render breakdown progress bars (max of each component is 100 or 25 depending on math)
    // Scale findingsScore out of 50 for visualization
    const findingsPct = Math.min(100, (findingsScore / 50) * 100);
    const delayPct = (delayPenalty / 25) * 100;
    const recencyPct = (recencyPenalty / 25) * 100;
    const biasPct = (bias / 5) * 100;
    
    if (standSimBarFindings) standSimBarFindings.style.width = `${findingsPct}%`;
    if (standSimBarDelay) standSimBarDelay.style.width = `${delayPct}%`;
    if (standSimBarRecency) standSimBarRecency.style.width = `${recencyPct}%`;
    if (standSimBarBias) standSimBarBias.style.width = `${biasPct}%`;
    
    // Render Recommendations
    renderStandaloneRecommendations(riskScore, riskLevel, critical, major, recency, delay);
}

function renderStandaloneRecommendations(score, level, critical, major, recency, delay) {
    if (!standSimRecsList) return;
    standSimRecsList.innerHTML = '';
    
    const recs = [];
    
    if (level === 'Red') {
        recs.push({
            type: 'critical',
            icon: 'fa-solid fa-radiation',
            text: 'CRITICAL ALERT: Immediately suspend operations or trigger a full safety audit of this operator.'
        });
    }
    
    if (critical > 0) {
        recs.push({
            type: 'critical',
            icon: 'fa-solid fa-triangle-exclamation',
            text: `High priority surveillance response: Resolve the ${critical} critical outstanding safety findings immediately.`
        });
    }
    
    if (major > 0) {
        recs.push({
            type: 'warn',
            icon: 'fa-solid fa-circle-exclamation',
            text: `Verify the corrective action plan for the ${major} unresolved major findings within 15 days.`
        });
    }
    
    if (delay > 30) {
        recs.push({
            type: 'warn',
            icon: 'fa-solid fa-hourglass-half',
            text: `Longest corrective action delay is ${delay} days. Request status report on delayed compliance items.`
        });
    }
    
    if (recency > 12) {
        recs.push({
            type: 'warn',
            icon: 'fa-solid fa-calendar-xmark',
            text: `Audit frequency threshold exceeded (${recency} months since last audit). Schedule surveillance audit.`
        });
    }
    
    if (recs.length === 0) {
        recs.push({
            type: 'success',
            icon: 'fa-solid fa-circle-check',
            text: 'Operator compliance is in excellent standing. Maintain normal routine inspection interval.'
        });
    }
    
    recs.forEach(r => {
        const li = document.createElement('li');
        li.className = `rec-item-card ${r.type}`;
        li.innerHTML = `
            <i class="rec-item-icon ${r.icon}"></i>
            <div class="rec-item-text">${r.text}</div>
        `;
        standSimRecsList.appendChild(li);
    });
}

// Dataset Importer Logic
let pendingImportData = null;

function setupImporter() {
    const btnImportData = document.getElementById('btn-import-data');
    const importModal = document.getElementById('import-modal');
    const btnCloseImport = document.getElementById('btn-close-import');
    const btnCancelImport = document.getElementById('btn-cancel-import');
    const btnSubmitImport = document.getElementById('btn-submit-import');
    
    const tabUpload = document.getElementById('tab-upload');
    const tabPaste = document.getElementById('tab-paste');
    const contentUpload = document.getElementById('import-content-upload');
    const contentPaste = document.getElementById('import-content-paste');
    
    const dropzone = document.getElementById('dropzone');
    const browseLink = document.getElementById('browse-link');
    const fileInput = document.getElementById('import-file-input');
    const jsonTextarea = document.getElementById('import-json-text');
    
    const valBox = document.getElementById('import-validation-box');
    const valText = document.getElementById('import-validation-text');
    const valIcon = document.getElementById('val-icon');

    if (!btnImportData) return;

    // Show modal
    btnImportData.addEventListener('click', () => {
        importModal.classList.remove('hidden');
        resetImporterUI();
    });

    // Close modal
    const closeModal = () => {
        importModal.classList.add('hidden');
        resetImporterUI();
    };
    
    btnCloseImport.addEventListener('click', closeModal);
    btnCancelImport.addEventListener('click', closeModal);
    
    // Close modal on outer click
    importModal.addEventListener('click', (e) => {
        if (e.target === importModal) closeModal();
    });

    // Tab switching
    tabUpload.addEventListener('click', () => {
        tabUpload.classList.add('active');
        tabPaste.classList.remove('active');
        contentUpload.classList.add('active');
        contentPaste.classList.remove('active');
        validateInputs();
    });

    tabPaste.addEventListener('click', () => {
        tabPaste.classList.add('active');
        tabUpload.classList.remove('active');
        contentPaste.classList.add('active');
        contentUpload.classList.remove('active');
        validateInputs();
    });

    // Textarea input change
    jsonTextarea.addEventListener('input', validateInputs);

    // Browse files click
    if (browseLink && fileInput) {
        browseLink.addEventListener('click', () => {
            fileInput.click();
        });
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleFile(e.target.files[0]);
            }
        });
    }

    // Drag and drop handlers
    if (dropzone) {
        ['dragenter', 'dragover'].forEach(eventName => {
            dropzone.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
                dropzone.classList.add('dragover');
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropzone.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
                dropzone.classList.remove('dragover');
            }, false);
        });

        dropzone.addEventListener('drop', (e) => {
            const dt = e.dataTransfer;
            const files = dt.files;
            if (files.length > 0) {
                handleFile(files[0]);
            }
        }, false);
    }

    // Process file reading
    function handleFile(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const content = e.target.result;
            validateAndSetImportData(content, file.name);
        };
        reader.readAsText(file);
    }

    // Validate pasted or uploaded content
    function validateAndSetImportData(rawText, sourceName) {
        try {
            if (!rawText.trim()) {
                throw new Error("Input is empty.");
            }
            
            const parsed = JSON.parse(rawText);
            
            // Validate schema
            if (!Array.isArray(parsed)) {
                throw new Error("Dataset must be a JSON array of operators.");
            }
            
            if (parsed.length === 0) {
                throw new Error("Dataset array is empty.");
            }
            
            // Validate the first few elements to check keys
            parsed.forEach((op, index) => {
                if (typeof op !== 'object' || op === null) {
                    throw new Error(`Operator at index ${index} is not an object.`);
                }
                const required = ['operator_id', 'operator_name', 'organization_type', 'inspections'];
                required.forEach(field => {
                    if (!(field in op)) {
                        throw new Error(`Operator at index ${index} (${op.operator_name || 'Unnamed'}) is missing required field: '${field}'.`);
                    }
                });
            });
            
            // Valid JSON & Schema
            pendingImportData = parsed;
            showValidationMsg(true, `Successfully validated "${sourceName || 'Pasted JSON'}" with ${parsed.length} operators.`);
            btnSubmitImport.disabled = false;
        } catch (err) {
            pendingImportData = null;
            showValidationMsg(false, `Validation Error: ${err.message}`);
            btnSubmitImport.disabled = true;
        }
    }

    function validateInputs() {
        if (tabPaste.classList.contains('active')) {
            const text = jsonTextarea.value;
            validateAndSetImportData(text, 'Pasted JSON');
        } else {
            // If they switch to upload and there's no file, clear
            if (!pendingImportData) {
                btnSubmitImport.disabled = true;
                valBox.classList.add('hidden');
            }
        }
    }

    function showValidationMsg(isSuccess, text) {
        valBox.classList.remove('hidden');
        valText.textContent = text;
        if (isSuccess) {
            valBox.className = 'import-validation-msg success';
            valIcon.className = 'fa-solid fa-circle-check';
        } else {
            valBox.className = 'import-validation-msg error';
            valIcon.className = 'fa-solid fa-triangle-exclamation';
        }
    }

    function resetImporterUI() {
        pendingImportData = null;
        if (fileInput) fileInput.value = '';
        if (jsonTextarea) jsonTextarea.value = '';
        if (valBox) valBox.classList.add('hidden');
        if (btnSubmitImport) btnSubmitImport.disabled = true;
        
        // Reset tabs
        tabUpload.classList.add('active');
        tabPaste.classList.remove('active');
        contentUpload.classList.add('active');
        contentPaste.classList.remove('active');
    }

    // Submit import and redraw dashboard
    btnSubmitImport.addEventListener('click', () => {
        if (!pendingImportData) return;
        
        // Update state in memory
        operatorsData = pendingImportData;
        
        // Recalculate if values are raw
        recalculateImportedRiskScores(operatorsData);
        
        operatorsData.sort((a, b) => b.risk_score - a.risk_score);
        
        // Refresh all dashboard metrics & layouts
        renderStats();
        initCharts();
        renderOperatorList(operatorsData);
        renderDashboardAlerts();
        initStandaloneSimulator();
        
        // Reset selected operator in the list
        selectedOperator = null;
        const emptyDetailsPanel = document.getElementById('empty-details');
        const detailsContentPanel = document.getElementById('operator-details-content');
        if (emptyDetailsPanel) emptyDetailsPanel.classList.remove('hidden');
        if (detailsContentPanel) detailsContentPanel.classList.add('hidden');
        
        // Close modal
        closeModal();
    });
}

function recalculateImportedRiskScores(data) {
    data.forEach(op => {
        // Enforce basic calculated fields if missing
        if (op.risk_score === undefined || op.risk_level === undefined || op.active_findings_count === undefined) {
            const inspections = op.inspections || [];
            inspections.sort((a, b) => new Date(b.date) - new Date(a.date));
            
            const last_insp = inspections[0];
            const last_insp_date = last_insp ? last_insp.date : null;
            
            // Recency
            let months = 24;
            if (last_insp_date) {
                const current = new Date('2026-06-23');
                const last = new Date(last_insp_date);
                const diffTime = Math.abs(current - last);
                months = Math.max(0, Math.floor(diffTime / (1000 * 60 * 60 * 24 * 30)));
            }
            op.months_since_last_inspection = months;
            op.last_inspection_date = last_insp_date;
            
            // Findings count
            let critical = 0;
            let major = 0;
            let minor = 0;
            let activeCount = 0;
            let maxDelay = 0;
            let totalDelay = 0;
            
            if (last_insp && last_insp.findings) {
                last_insp.findings.forEach(f => {
                    if (f.status !== 'Resolved') {
                        activeCount++;
                        if (f.severity === 'Critical') critical++;
                        else if (f.severity === 'Major') major++;
                        else if (f.severity === 'Minor') minor++;
                        
                        const delay = f.days_delayed || 0;
                        totalDelay += delay;
                        if (delay > maxDelay) maxDelay = delay;
                    }
                });
            }
            
            op.active_findings_count = activeCount;
            op.critical_active_count = critical;
            op.major_active_count = major;
            op.minor_active_count = minor;
            op.max_delay_days = maxDelay;
            
            // Calculate Score
            const findingsScore = (critical * 10) + (major * 5) + (minor * 1);
            const delayPenalty = Math.min(25, totalDelay * 0.1);
            let recencyPenalty = 0;
            if (months > 12) {
                recencyPenalty = (months - 12) * 1.5;
            }
            recencyPenalty = Math.min(25, recencyPenalty);
            const bias = TYPE_BASELINE_BIAS[op.organization_type] || 0;
            
            const rawScore = findingsScore + delayPenalty + recencyPenalty + bias;
            const score = Math.min(100, Math.max(0, Math.round(rawScore)));
            
            op.risk_score = score;
            
            let level = 'Green';
            if (score >= 70) level = 'Red';
            else if (score >= 35) level = 'Yellow';
            
            op.risk_level = level;
            
            // Explainable AI
            const xai = [];
            if (critical > 0) {
                xai.push({
                    factor: "Critical Findings",
                    impact: "High",
                    text: `Found ${critical} critical safety violations left unresolved.`
                });
            }
            if (major > 0) {
                xai.push({
                    factor: "Major Findings",
                    impact: "Medium",
                    text: `Found ${major} major non-conformances unresolved.`
                });
            }
            if (maxDelay > 30) {
                xai.push({
                    factor: "Corrective Action Delay",
                    impact: maxDelay > 90 ? "High" : "Medium",
                    text: `Corrective action plan is overdue. Longest delay is ${maxDelay} days.`
                });
            }
            if (months > 12) {
                xai.push({
                    factor: "Inspection Recency",
                    impact: "Medium",
                    text: `Last audited ${months} months ago. Surveillance window has expired.`
                });
            }
            if (xai.length === 0) {
                xai.push({
                    factor: "Compliance Record",
                    impact: "Low",
                    text: "Excellent compliance history with no outstanding corrective actions."
                });
            }
            op.xai_reasons = xai;
        }
    });
}
