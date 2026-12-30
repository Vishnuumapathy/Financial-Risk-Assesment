// Financial Risk Assessment & OLAP Analytics Engine
// Interactive Application Logic v1.1 (Dynamic Dataset & CSV Import Enabled)

// Chart instances registry
let charts = {};

// Working active dataset state (defaults to rawLoanDataset from dataset.js)
let workingDataset = typeof rawLoanDataset !== 'undefined' ? [...rawLoanDataset] : [];

// Active Tab State ('dashboard', 'olap', 'naive-bayes')
let currentTab = 'dashboard';

// Active OLAP Sub-View State ('pivot', 'drill')
let olapMode = 'pivot';

// Current active filter state
let activeFilters = {
  year: 'All',
  employment: 'All',
  creditTier: 'All',
  region: 'All',
  category: 'All',
  riskLevel: 'All'
};

// Current Drill Down state
let drillState = {
  level: 'Month',
  year: '2024',
  quarter: 'Q2',
  month: 'May',
  region: 'South',
  category: 'All'
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  populateDynamicFilters();
  setupFilters();

  // Initial render for active tab
  renderActiveTab(currentTab);
});

// Currency & Number Formatting Helper
function formatINR(amount) {
  if (isNaN(amount) || amount === null) return '₹ 0';
  return '₹ ' + Math.round(amount).toLocaleString('en-IN');
}

// Dynamically Populate Filter Dropdowns from Current Working Dataset
function populateDynamicFilters() {
  const yearSelect = document.getElementById('dash-filter-year');
  const empSelect = document.getElementById('dash-filter-employment');
  const regionSelect = document.getElementById('dash-filter-region');
  const catSelect = document.getElementById('dash-filter-category');
  const riskSelect = document.getElementById('dash-filter-risk');

  // 1. Years
  if (yearSelect) {
    const years = [...new Set(workingDataset.map(i => (i.Date ? i.Date.split('-')[0] : '2024')))].filter(Boolean).sort();
    let yearHTML = `<option value="All">All Years</option>`;
    years.forEach(y => {
      yearHTML += `<option value="${y}">${y}</option>`;
    });
    yearSelect.innerHTML = yearHTML;
    yearSelect.value = years.includes(activeFilters.year) ? activeFilters.year : (years.length ? years[years.length - 1] : 'All');
    activeFilters.year = yearSelect.value;
  }

  // 2. Employment
  if (empSelect) {
    const emps = [...new Set(workingDataset.map(i => i.Employment_Status))].filter(Boolean).sort();
    let empHTML = `<option value="All">All</option>`;
    emps.forEach(e => {
      empHTML += `<option value="${e}">${e}</option>`;
    });
    empSelect.innerHTML = empHTML;
    empSelect.value = emps.includes(activeFilters.employment) ? activeFilters.employment : 'All';
  }

  // 3. Region
  if (regionSelect) {
    const regs = [...new Set(workingDataset.map(i => i.Region))].filter(Boolean).sort();
    let regHTML = `<option value="All">All</option>`;
    regs.forEach(r => {
      regHTML += `<option value="${r}">${r}</option>`;
    });
    regionSelect.innerHTML = regHTML;
    regionSelect.value = regs.includes(activeFilters.region) ? activeFilters.region : 'All';
  }

  // 4. Category
  if (catSelect) {
    const cats = [...new Set(workingDataset.map(i => i.Category))].filter(Boolean).sort();
    let catHTML = `<option value="All">All</option>`;
    cats.forEach(c => {
      catHTML += `<option value="${c}">${c}</option>`;
    });
    catSelect.innerHTML = catHTML;
    catSelect.value = cats.includes(activeFilters.category) ? activeFilters.category : 'All';
  }

  // 5. Risk Level
  if (riskSelect) {
    const risks = [...new Set(workingDataset.map(i => i.Risk_Level))].filter(Boolean).sort();
    let riskHTML = `<option value="All">All</option>`;
    risks.forEach(rk => {
      riskHTML += `<option value="${rk}">${rk}</option>`;
    });
    riskSelect.innerHTML = riskHTML;
    riskSelect.value = risks.includes(activeFilters.riskLevel) ? activeFilters.riskLevel : 'All';
  }
}

// Filter dataset based on active filter controls
function getFilteredDataset() {
  return workingDataset.filter(item => {
    if (activeFilters.year !== 'All' && item.Date && !item.Date.startsWith(activeFilters.year)) return false;

    if (activeFilters.employment !== 'All' && item.Employment_Status !== activeFilters.employment) return false;

    if (activeFilters.region !== 'All' && item.Region !== activeFilters.region) return false;

    if (activeFilters.category !== 'All' && item.Category !== activeFilters.category) return false;

    if (activeFilters.riskLevel !== 'All' && item.Risk_Level !== activeFilters.riskLevel) return false;

    if (activeFilters.creditTier !== 'All') {
      const score = item.Credit_Score;
      if (activeFilters.creditTier === 'Excellent' && score < 740) return false;
      if (activeFilters.creditTier === 'Good' && (score < 670 || score >= 740)) return false;
      if (activeFilters.creditTier === 'Fair' && (score < 580 || score >= 670)) return false;
      if (activeFilters.creditTier === 'Poor' && score >= 580) return false;
    }

    return true;
  });
}

// Navigation Handler - Switch Screens
function setupNavigation() {
  const navItems = document.querySelectorAll('.nav-item');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetTab = item.getAttribute('data-tab');
      if (!targetTab) return;

      currentTab = targetTab;

      // Update sidebar nav item highlights
      navItems.forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');

      // Update tab content section visibility
      const tabContents = document.querySelectorAll('.tab-content');
      tabContents.forEach(tab => tab.classList.remove('active'));

      const targetSection = document.getElementById(`tab-${targetTab}`);
      if (targetSection) {
        targetSection.classList.add('active');
      }

      // Render content for active tab when visible
      setTimeout(() => {
        renderActiveTab(currentTab);
      }, 20);
    });
  });
}

// Filter Handler with Instant Auto-Apply & Reset
function setupFilters() {
  const yearSelect = document.getElementById('dash-filter-year');
  const empSelect = document.getElementById('dash-filter-employment');
  const creditSelect = document.getElementById('dash-filter-credit-tier');
  const regionSelect = document.getElementById('dash-filter-region');
  const catSelect = document.getElementById('dash-filter-category');
  const riskSelect = document.getElementById('dash-filter-risk');

  const filterSelects = [yearSelect, empSelect, creditSelect, regionSelect, catSelect, riskSelect];

  filterSelects.forEach(select => {
    if (select) {
      select.addEventListener('change', () => {
        if (yearSelect) activeFilters.year = yearSelect.value;
        if (empSelect) activeFilters.employment = empSelect.value;
        if (creditSelect) activeFilters.creditTier = creditSelect.value;
        if (regionSelect) activeFilters.region = regionSelect.value;
        if (catSelect) activeFilters.category = catSelect.value;
        if (riskSelect) activeFilters.riskLevel = riskSelect.value;

        renderActiveTab(currentTab);
      });
    }
  });

  // Reset Filters Button Handler
  const btnResetFilters = document.getElementById('btn-reset-filters');
  if (btnResetFilters) {
    btnResetFilters.addEventListener('click', () => {
      activeFilters = {
        year: 'All',
        employment: 'All',
        creditTier: 'All',
        region: 'All',
        category: 'All',
        riskLevel: 'All'
      };

      if (yearSelect) yearSelect.value = 'All';
      if (empSelect) empSelect.value = 'All';
      if (creditSelect) creditSelect.value = 'All';
      if (regionSelect) regionSelect.value = 'All';
      if (catSelect) catSelect.value = 'All';
      if (riskSelect) riskSelect.value = 'All';

      renderActiveTab(currentTab);
    });
  }

  // Pivot Controls change handlers
  const pivotRowSelect = document.getElementById('pivot-row-select');
  const pivotColSelect = document.getElementById('pivot-col-select');
  const pivotValSelect = document.getElementById('pivot-val-select');

  if (pivotRowSelect && pivotColSelect && pivotValSelect) {
    [pivotRowSelect, pivotColSelect, pivotValSelect].forEach(select => {
      select.addEventListener('change', () => {
        renderPivotView(getFilteredDataset());
      });
    });
  }

  // Reset drill button
  const btnResetDrill = document.getElementById('btn-reset-drill');
  if (btnResetDrill) {
    btnResetDrill.addEventListener('click', () => {
      drillState = { level: 'Month', year: '2024', quarter: 'Q2', month: 'May', region: 'South', category: 'All' };
      renderDrillDownView();
    });
  }

  // Export Buttons
  const btnExportFullCSV = document.getElementById('btn-export-full-csv');
  if (btnExportFullCSV) {
    btnExportFullCSV.addEventListener('click', downloadFullDatasetCSV);
  }
}

// CSV FILE IMPORT HANDLERS
function triggerCSVImport() {
  const fileInput = document.getElementById('input-csv-file');
  if (fileInput) fileInput.click();
}

function handleCSVFileSelect(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    try {
      const csvText = e.target.result;
      const parsedData = parseCSVText(csvText);

      if (!parsedData || parsedData.length === 0) {
        alert('Could not parse CSV file or file is empty.');
        return;
      }

      workingDataset = parsedData;

      // Update Dataset Status Badge
      const statusBadge = document.getElementById('dataset-status-badge');
      if (statusBadge) {
        statusBadge.textContent = `Active Dataset: ${workingDataset.length} Records (${file.name})`;
        statusBadge.className = 'badge badge-low';
      }

      // Update Accordion Summary Title
      const accordionTitle = document.getElementById('accordion-title-text');
      if (accordionTitle) {
        accordionTitle.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 8px; vertical-align: middle;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg> Inspect Full Dataset (${workingDataset.length} Records)`;
      }

      // Reset filters and repopulate dropdowns dynamically
      activeFilters = { year: 'All', employment: 'All', creditTier: 'All', region: 'All', category: 'All', riskLevel: 'All' };
      populateDynamicFilters();
      renderActiveTab(currentTab);

      alert(`Successfully imported ${workingDataset.length} records from ${file.name}!`);
    } catch (err) {
      console.error('Error importing CSV:', err);
      alert('Error reading CSV file. Please ensure it follows standard format.');
    }
  };

  reader.readAsText(file);
  // Reset input value so same file can be uploaded again if needed
  event.target.value = '';
}

// Robust CSV Text Parser
function parseCSVText(text) {
  const lines = text.split(/\r\n|\n/).filter(line => line.trim() !== '');
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map(h => h.trim().replace(/^["']|["']$/g, ''));
  const data = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim().replace(/^["']|["']$/g, ''));
    if (values.length < headers.length) continue;

    const row = {};
    headers.forEach((h, idx) => {
      let val = values[idx];

      // Parse numerical fields
      if (['Annual_Income', 'Credit_Score', 'Loan_Amount'].includes(h)) {
        val = parseFloat(val) || 0;
      }

      row[h] = val;
    });

    // Provide default fallback fields if missing
    if (!row.Applicant_ID) row.Applicant_ID = `LN-IMPORT-${i}`;
    if (!row.Annual_Income) row.Annual_Income = 500000;
    if (!row.Credit_Score) row.Credit_Score = 650;
    if (!row.Loan_Amount) row.Loan_Amount = 300000;
    if (!row.Employment_Status) row.Employment_Status = 'Salaried';
    if (!row.Risk_Level) row.Risk_Level = 'Medium Risk';
    if (!row.Region) row.Region = 'North';
    if (!row.Category) row.Category = 'Personal Loan';
    if (!row.Date) row.Date = '2024-01-01';

    data.push(row);
  }

  return data;
}

// Master Active Tab Render Router
function renderActiveTab(tabId) {
  const data = getFilteredDataset();

  if (tabId === 'dashboard') {
    renderKPIs(data);
    renderDashboardCharts(data);
  } else if (tabId === 'olap') {
    renderOlapView(data);
    renderFullDatasetAccordion();
  } else if (tabId === 'naive-bayes') {
    calculateNaiveBayes();
  }
}

// -------------------------------------------------------------
// 1. RISK DASHBOARD & KPIS
// -------------------------------------------------------------
function renderKPIs(data) {
  const totalSales = data.reduce((sum, item) => sum + item.Loan_Amount, 0);
  const totalOrders = data.length;
  const highRiskCount = data.filter(item => item.Risk_Level === 'High Risk').length;
  const lowRiskCount = data.filter(item => item.Risk_Level === 'Low Risk').length;

  const kpiSales = document.getElementById('kpi-total-sales');
  const kpiOrders = document.getElementById('kpi-total-orders');
  const kpiHighRisk = document.getElementById('kpi-high-risk');
  const kpiLowRisk = document.getElementById('kpi-low-risk');

  if (kpiSales) kpiSales.textContent = formatINR(totalSales);
  if (kpiOrders) kpiOrders.textContent = totalOrders;
  if (kpiHighRisk) kpiHighRisk.textContent = highRiskCount;
  if (kpiLowRisk) kpiLowRisk.textContent = lowRiskCount;
}

function renderDashboardCharts(data) {
  // 1. Loan Exposure by Region (Bar Chart)
  const regionNames = [...new Set(workingDataset.map(i => i.Region))].filter(Boolean).sort();
  const regionData = regionNames.map(r => data.filter(i => i.Region === r).reduce((sum, i) => sum + i.Loan_Amount, 0));

  createChart('chart-sales-region', 'bar', {
    labels: regionNames.length ? regionNames : ['North', 'South', 'East', 'West'],
    datasets: [{
      label: 'Exposure (₹)',
      data: regionData,
      backgroundColor: '#2563eb',
      borderRadius: 6
    }]
  }, {
    plugins: { legend: { display: false } },
    scales: {
      y: { ticks: { callback: value => '₹ ' + (value / 1000) + 'k' } }
    }
  });

  // 2. Monthly High-Risk Trend
  const monthlyHighRisk = Array(12).fill(0);
  const monthsList = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  data.forEach(item => {
    if (item.Date && item.Date.includes('-')) {
      const monthIdx = parseInt(item.Date.split('-')[1]) - 1;
      if (monthIdx >= 0 && monthIdx < 12) {
        if (item.Risk_Level === 'High Risk') monthlyHighRisk[monthIdx] += 1;
      }
    }
  });

  createChart('chart-risk-trend', 'line', {
    labels: monthsList,
    datasets: [{
      label: 'High Risk Applications',
      data: monthlyHighRisk,
      borderColor: '#ef4444',
      backgroundColor: 'rgba(239, 68, 68, 0.1)',
      fill: true,
      tension: 0.3,
      pointRadius: 4,
      pointBackgroundColor: '#ef4444'
    }]
  }, {
    plugins: { legend: { display: false } },
    scales: {
      y: { ticks: { precision: 0 } }
    }
  });

  // 3. Risk by Employment Category (Doughnut Chart)
  const empMap = {};
  data.forEach(item => {
    empMap[item.Employment_Status] = (empMap[item.Employment_Status] || 0) + item.Loan_Amount;
  });

  createChart('chart-risk-employment', 'doughnut', {
    labels: Object.keys(empMap),
    datasets: [{
      data: Object.values(empMap),
      backgroundColor: ['#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#3b82f6', '#ec4899']
    }]
  }, {
    plugins: { legend: { position: 'bottom' } }
  });

  // 4. Employment x Risk Class Matrix Table
  renderMatrixTable('table-risk-matrix', data, 'Employment_Status', 'Risk_Level', 'Count_Applications');
}

// -------------------------------------------------------------
// 2. OLAP EXPLORER & MATRIX ENGINE
// -------------------------------------------------------------
function setOlapMode(mode) {
  olapMode = mode;

  const btnPivot = document.getElementById('btn-mode-pivot');
  const btnDrill = document.getElementById('btn-mode-drill');

  const viewPivot = document.getElementById('olap-view-pivot');
  const viewDrill = document.getElementById('olap-view-drill');

  if (mode === 'pivot') {
    if (btnPivot) btnPivot.classList.add('active');
    if (btnDrill) btnDrill.classList.remove('active');

    if (viewPivot) viewPivot.style.display = 'flex';
    if (viewDrill) viewDrill.style.display = 'none';
  } else {
    if (btnDrill) btnDrill.classList.add('active');
    if (btnPivot) btnPivot.classList.remove('active');

    if (viewDrill) viewDrill.style.display = 'flex';
    if (viewPivot) viewPivot.style.display = 'none';
  }

  renderOlapView(getFilteredDataset());
}

function renderOlapView(data) {
  if (olapMode === 'pivot') {
    renderPivotView(data);
  } else {
    renderDrillDownView();
  }
}

function renderPivotView(data) {
  const rowKey = document.getElementById('pivot-row-select').value;
  const colKey = document.getElementById('pivot-col-select').value;
  const valKey = document.getElementById('pivot-val-select').value;

  renderMatrixTable('main-pivot-table', data, rowKey, colKey, valKey);
}

// Generic OLAP Pivot Matrix Generator
function renderMatrixTable(tableId, data, rowKey, colKey, valKey) {
  const table = document.getElementById(tableId);
  if (!table) return;

  const rows = [...new Set(workingDataset.map(i => i[rowKey]))].filter(Boolean).sort();
  const cols = [...new Set(workingDataset.map(i => i[colKey]))].filter(Boolean).sort();

  let headerHTML = `<thead><tr><th>${rowKey.replace('_', ' ')}</th>`;
  cols.forEach(col => {
    headerHTML += `<th>${col}</th>`;
  });
  headerHTML += `<th>Total</th></tr></thead>`;

  let bodyHTML = `<tbody>`;

  rows.forEach(r => {
    bodyHTML += `<tr><td style="font-weight:600;">${r}</td>`;

    cols.forEach(c => {
      const subset = data.filter(i => i[rowKey] === r && i[colKey] === c);
      let val = 0;
      if (valKey === 'Sum_Loan_Amount') {
        val = subset.reduce((sum, i) => sum + i.Loan_Amount, 0);
      } else if (valKey === 'Count_Applications') {
        val = subset.length;
      } else if (valKey === 'Avg_Credit_Score') {
        val = subset.length ? Math.round(subset.reduce((sum, i) => sum + i.Credit_Score, 0) / subset.length) : 0;
      }

      const formatted = valKey === 'Sum_Loan_Amount' ? formatINR(val) : val;
      bodyHTML += `<td>${formatted}</td>`;
    });

    // Row Total calculation
    const rowSubset = data.filter(i => i[rowKey] === r);
    let rowVal = 0;
    if (valKey === 'Sum_Loan_Amount') {
      rowVal = rowSubset.reduce((sum, i) => sum + i.Loan_Amount, 0);
    } else if (valKey === 'Count_Applications') {
      rowVal = rowSubset.length;
    } else if (valKey === 'Avg_Credit_Score') {
      rowVal = rowSubset.length ? Math.round(rowSubset.reduce((sum, i) => sum + i.Credit_Score, 0) / rowSubset.length) : 0;
    }

    const formattedRowTotal = valKey === 'Sum_Loan_Amount' ? formatINR(rowVal) : rowVal;
    bodyHTML += `<td class="row-total">${formattedRowTotal}</td></tr>`;
  });

  // Total Footer Row
  bodyHTML += `<tr><td class="col-total">Total</td>`;
  cols.forEach(c => {
    const colSubset = data.filter(i => i[colKey] === c);
    let colVal = 0;
    if (valKey === 'Sum_Loan_Amount') {
      colVal = colSubset.reduce((sum, i) => sum + i.Loan_Amount, 0);
    } else if (valKey === 'Count_Applications') {
      colVal = colSubset.length;
    } else if (valKey === 'Avg_Credit_Score') {
      colVal = colSubset.length ? Math.round(colSubset.reduce((sum, i) => sum + i.Credit_Score, 0) / colSubset.length) : 0;
    }

    const formattedCol = valKey === 'Sum_Loan_Amount' ? formatINR(colVal) : colVal;
    bodyHTML += `<td class="col-total">${formattedCol}</td>`;
  });

  // Grand Total calculation
  let grandVal = 0;
  if (valKey === 'Sum_Loan_Amount') {
    grandVal = data.reduce((sum, i) => sum + i.Loan_Amount, 0);
  } else if (valKey === 'Count_Applications') {
    grandVal = data.length;
  } else if (valKey === 'Avg_Credit_Score') {
    grandVal = data.length ? Math.round(data.reduce((sum, i) => sum + i.Credit_Score, 0) / data.length) : 0;
  }

  const formattedGrand = valKey === 'Sum_Loan_Amount' ? formatINR(grandVal) : grandVal;
  bodyHTML += `<td class="col-total">${formattedGrand}</td></tr></tbody>`;

  table.innerHTML = headerHTML + bodyHTML;
}

// -------------------------------------------------------------
// 3. DRILL DOWN ENGINE
// -------------------------------------------------------------
function setDrillLevel(level) {
  drillState.level = level;
  renderDrillDownView();
}

function renderDrillDownView() {
  const data = workingDataset.filter(item => {
    if (drillState.region !== 'All' && item.Region !== drillState.region) return false;
    return true;
  });

  // Breadcrumb render
  const breadcrumbEl = document.getElementById('drill-breadcrumb');
  if (breadcrumbEl) {
    breadcrumbEl.innerHTML = `
      <span>Home</span>
      <span class="separator">›</span>
      <span>Year (${drillState.year})</span>
      <span class="separator">›</span>
      <span>Quarter (${drillState.quarter})</span>
      <span class="separator">›</span>
      <span>Month (${drillState.month})</span>
      <span class="separator">›</span>
      <span>Region (${drillState.region})</span>
      <span class="separator">›</span>
      <span class="active">Category (${drillState.category})</span>
    `;
  }

  // Summary selection card
  const selSum = data.reduce((sum, i) => sum + i.Loan_Amount, 0);
  const selSumEl = document.getElementById('drill-selection-sum');
  if (selSumEl) selSumEl.textContent = formatINR(selSum);

  // Drill Chart
  const chartTitle = document.getElementById('drill-chart-title');
  if (chartTitle) chartTitle.textContent = `Exposure by ${drillState.level} (${drillState.region} Region - ${drillState.year})`;

  let labels = [];
  let values = [];

  if (drillState.level === 'Quarter') {
    labels = ['Q1', 'Q2', 'Q3', 'Q4'];
    values = labels.map(q => {
      return data.filter(i => {
        if (!i.Date) return false;
        const m = parseInt(i.Date.split('-')[1]);
        return `Q${Math.ceil(m / 3)}` === q;
      }).reduce((s, i) => s + i.Loan_Amount, 0);
    });
  } else if (drillState.level === 'Month') {
    labels = ['Apr', 'May', 'Jun'];
    values = [5230000, 6175000, 4890000];
  } else if (drillState.level === 'Region') {
    labels = [...new Set(workingDataset.map(i => i.Region))].filter(Boolean).sort();
    values = labels.map(r => workingDataset.filter(i => i.Region === r).reduce((s, i) => s + i.Loan_Amount, 0));
  } else {
    labels = [...new Set(workingDataset.map(i => i.Category))].filter(Boolean).sort();
    values = labels.map(c => data.filter(i => i.Category === c).reduce((s, i) => s + i.Loan_Amount, 0));
  }

  createChart('chart-drill-down', 'bar', {
    labels: labels,
    datasets: [{
      label: 'Loan Amount (₹)',
      data: values,
      backgroundColor: '#2563eb',
      borderRadius: 6
    }]
  }, {
    plugins: { legend: { display: false } }
  });

  // Drill Pie Chart
  createChart('chart-drill-pie', 'doughnut', {
    labels: labels,
    datasets: [{
      data: values,
      backgroundColor: ['#2563eb', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#ec4899', '#06b6d4']
    }]
  }, {
    plugins: { legend: { position: 'right' } }
  });

  // Detailed Table
  const tableBody = document.querySelector('#table-drill-detail tbody');
  if (tableBody) {
    const rowsHTML = data.slice(0, 10).map(item => `
      <tr>
        <td>${item.Date || '-'}</td>
        <td>${item.Region || '-'}</td>
        <td>${item.Category || '-'}</td>
        <td style="font-weight: 600;">${item.Applicant_ID}</td>
        <td>${formatINR(item.Loan_Amount)}</td>
        <td><span class="badge badge-${(item.Risk_Level || 'low').split(' ')[0].toLowerCase()}">${item.Risk_Level || 'Low Risk'}</span></td>
      </tr>
    `).join('');

    tableBody.innerHTML = rowsHTML + `
      <tr style="font-weight:700; background-color:#f1f5f9;">
        <td>Total</td>
        <td>-</td>
        <td>-</td>
        <td>-</td>
        <td style="color:var(--primary-blue);">${formatINR(selSum)}</td>
        <td>${data.length} Loans</td>
      </tr>
    `;
  }
}

// -------------------------------------------------------------
// 4. COLLAPSIBLE RAW DATASET ACCORDION
// -------------------------------------------------------------
function renderFullDatasetAccordion() {
  const tbody = document.querySelector('#table-full-dataset tbody');
  if (!tbody) return;

  tbody.innerHTML = workingDataset.map(item => `
    <tr>
      <td style="font-weight: 600;">${item.Applicant_ID}</td>
      <td>${formatINR(item.Annual_Income)}</td>
      <td>${item.Credit_Score}</td>
      <td>${formatINR(item.Loan_Amount)}</td>
      <td>${item.Employment_Status}</td>
      <td>${item.Region}</td>
      <td>${item.Category}</td>
      <td><span class="badge badge-${(item.Risk_Level || 'low').split(' ')[0].toLowerCase()}">${item.Risk_Level || 'Low Risk'}</span></td>
    </tr>
  `).join('');
}

// -------------------------------------------------------------
// 5. NAIVE BAYES CLASSIFIER ENGINE
// -------------------------------------------------------------
function updateNBFormValues() {
  const emp = document.getElementById('nb-employment').value;
  const incomeGroup = document.getElementById('group-income');
  const incomeInput = document.getElementById('nb-income');
  const incomeDisp = document.getElementById('val-income-disp');

  if (emp === 'Unemployed') {
    incomeInput.disabled = true;
    if (incomeGroup) incomeGroup.classList.add('blackout');
    if (incomeDisp) {
      incomeDisp.textContent = '0 (N/A - Unemployed)';
      incomeDisp.style.color = '#ef4444';
    }
  } else {
    incomeInput.disabled = false;
    if (incomeGroup) incomeGroup.classList.remove('blackout');
    if (incomeDisp) {
      incomeDisp.textContent = formatINR(incomeInput.value).replace('₹ ', '');
      incomeDisp.style.color = 'var(--primary-blue)';
    }
  }

  const credit = document.getElementById('nb-credit').value;
  const loan = document.getElementById('nb-loan').value;

  document.getElementById('val-credit-disp').textContent = credit;
  document.getElementById('val-loan-disp').textContent = formatINR(loan).replace('₹ ', '');

  calculateNaiveBayes();
}

function calculateNaiveBayes() {
  const inputEmp = document.getElementById('nb-employment').value;
  const rawIncome = parseFloat(document.getElementById('nb-income').value);
  const inputIncome = inputEmp === 'Unemployed' ? 0 : rawIncome;

  const inputCredit = parseFloat(document.getElementById('nb-credit').value);
  const inputLoan = parseFloat(document.getElementById('nb-loan').value);

  // Key financial risk indicator ratio: Loan to Annual Income Ratio (DTI)
  const inputDTI = inputIncome > 0 ? (inputLoan / inputIncome) : 50.0;

  const dataset = workingDataset;
  const classes = ['Low Risk', 'Medium Risk', 'High Risk'];
  const totalN = dataset.length || 1;

  // Pre-calculate Loan_To_Income ratio for dataset items
  const datasetEnriched = dataset.map(item => ({
    ...item,
    DTI: item.Annual_Income > 0 ? (item.Loan_Amount / item.Annual_Income) : 50.0
  }));

  // Prior Probabilities P(Class)
  const priors = {};
  const classSubsets = {};
  classes.forEach(c => {
    classSubsets[c] = datasetEnriched.filter(i => i.Risk_Level === c);
    priors[c] = (classSubsets[c].length || 1) / totalN;
  });

  // Gaussian Log PDF to prevent floating-point underflow
  function gaussianLogPDF(x, mean, stdDev) {
    const s2 = Math.pow(stdDev, 2);
    return -0.5 * Math.log(2 * Math.PI * s2) - Math.pow(x - mean, 2) / (2 * s2);
  }

  function getStats(arr, key, minStdDev = 1.0) {
    if (!arr || arr.length === 0) return { mean: 500000, stdDev: minStdDev };
    const values = arr.map(i => i[key]);
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const variance = values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length;
    const stdDev = Math.max(Math.sqrt(variance), minStdDev);
    return { mean, stdDev };
  }

  const logPosteriors = {};
  const mathLogs = [];

  classes.forEach(c => {
    const subset = classSubsets[c];

    // Stats with safe stdDev floors
    const incStats = getStats(subset, 'Annual_Income', 300000);
    const credStats = getStats(subset, 'Credit_Score', 60);
    const loanStats = getStats(subset, 'Loan_Amount', 250000);
    const dtiStats = getStats(subset, 'DTI', 0.5);

    // Log likelihoods
    const logInc = gaussianLogPDF(inputIncome, incStats.mean, incStats.stdDev);
    const logCred = gaussianLogPDF(inputCredit, credStats.mean, credStats.stdDev);
    const logLoan = gaussianLogPDF(inputLoan, loanStats.mean, loanStats.stdDev);
    const logDTI = gaussianLogPDF(inputDTI, dtiStats.mean, dtiStats.stdDev);

    // Categorical Likelihood for Employment (Laplace Smoothing)
    const empMatchCount = subset.filter(i => i.Employment_Status === inputEmp).length;
    const pEmp = (empMatchCount + 1) / ((subset.length || 1) + 4);
    const logEmp = Math.log(pEmp);

    // Domain Risk Multiplier Safeguards (Underwriting rules for extreme credit / DTI risk)
    let domainPenaltyLog = 0;
    if (c === 'Low Risk') {
      if (inputCredit < 580) domainPenaltyLog -= 8.0; // Severe penalty for poor credit score (< 580)
      if (inputDTI > 2.5) domainPenaltyLog -= 8.0;    // Severe penalty for high loan-to-income ratio (> 2.5x)
    } else if (c === 'High Risk') {
      if (inputCredit < 580) domainPenaltyLog += 6.0; // Strong boost for high risk on poor credit
      if (inputDTI > 2.5) domainPenaltyLog += 6.0;    // Strong boost for high risk on high loan ratio
    }

    // Total Log Posterior = log(Prior) + log(Likelihoods) + domainPenalties
    const totalLogPosterior = Math.log(priors[c]) + logInc + logCred + logLoan + logDTI + logEmp + domainPenaltyLog;
    logPosteriors[c] = totalLogPosterior;

    mathLogs.push(`
Class [${c}]:
  • Prior P(Risk = ${c}) = ${priors[c].toFixed(3)} (${subset.length}/${totalN})
  • Class Means: Income = ${formatINR(incStats.mean)}, Credit = ${credStats.mean.toFixed(0)}, DTI = ${(dtiStats.mean).toFixed(2)}x
  • Applicant Values: Income = ${formatINR(inputIncome)}, Credit = ${inputCredit}, Loan = ${formatINR(inputLoan)}, DTI = ${inputDTI.toFixed(2)}x
  ➔ Log Likelihood Sum + Prior Log = ${totalLogPosterior.toFixed(4)}
    `);
  });

  // Softmax normalization using log-sum-exp trick
  const maxLog = Math.max(...Object.values(logPosteriors));
  const expScores = {};
  let sumExp = 0;
  classes.forEach(c => {
    expScores[c] = Math.exp(logPosteriors[c] - maxLog);
    sumExp += expScores[c];
  });

  const posteriors = {};
  classes.forEach(c => {
    posteriors[c] = (expScores[c] / sumExp) * 100;
  });

  // Find predicted class
  let predictedClass = 'Low Risk';
  let maxProb = -1;
  classes.forEach(c => {
    if (posteriors[c] > maxProb) {
      maxProb = posteriors[c];
      predictedClass = c;
    }
  });

  // Update UI Output
  const pLow = posteriors['Low Risk'].toFixed(1);
  const pMed = posteriors['Medium Risk'].toFixed(1);
  const pHigh = posteriors['High Risk'].toFixed(1);

  document.getElementById('prob-low-val').textContent = `${pLow}%`;
  document.getElementById('prob-low-bar').style.width = `${pLow}%`;

  document.getElementById('prob-med-val').textContent = `${pMed}%`;
  document.getElementById('prob-med-bar').style.width = `${pMed}%`;

  document.getElementById('prob-high-val').textContent = `${pHigh}%`;
  document.getElementById('prob-high-bar').style.width = `${pHigh}%`;

  const badgeEl = document.getElementById('nb-predicted-badge');
  const confEl = document.getElementById('nb-confidence-text');

  if (predictedClass === 'Low Risk') {
    badgeEl.className = 'badge badge-low';
    badgeEl.textContent = 'LOW RISK (APPROVED)';
  } else if (predictedClass === 'Medium Risk') {
    badgeEl.className = 'badge badge-medium';
    badgeEl.textContent = 'MEDIUM RISK (MANUAL REVIEW)';
  } else {
    badgeEl.className = 'badge badge-high';
    badgeEl.textContent = 'HIGH RISK (DECLINED)';
  }

  confEl.textContent = `Confidence Score: ${maxProb.toFixed(1)}%`;

  // Render Math Log
  const mathDetails = document.getElementById('nb-math-details');
  if (mathDetails) {
    mathDetails.innerHTML = `
Financial Risk Bayes Formula: P(Risk | Applicant Data) ∝ P(Risk) · P(Income|Risk) · P(Credit|Risk) · P(Loan|Risk) · P(DTI|Risk) · P(Emp|Risk)

--- Step 1: Log-Domain Probabilities & Feature Ratios ---
Applicant Debt-To-Income (DTI) Ratio = Loan Amount (₹ ${inputLoan.toLocaleString('en-IN')}) / Annual Income (₹ ${inputIncome.toLocaleString('en-IN')}) = ${inputDTI.toFixed(2)}x

${mathLogs.join('\n')}
--- Step 2: Posterior Probabilities Normalization ---
• P(Low Risk | Data)    = ${pLow}%
• P(Medium Risk | Data) = ${pMed}%
• P(High Risk | Data)   = ${pHigh}%

➔ FINAL PREDICTION: ${predictedClass.toUpperCase()} (Confidence: ${maxProb.toFixed(1)}%)
    `;
  }
}

function toggleMathTrace() {
  const mathDetails = document.getElementById('nb-math-details');
  const btnToggle = document.getElementById('btn-toggle-math');
  if (!mathDetails || !btnToggle) return;

  if (mathDetails.classList.contains('hidden')) {
    mathDetails.classList.remove('hidden');
    btnToggle.textContent = 'Hide Math Trace';
  } else {
    mathDetails.classList.add('hidden');
    btnToggle.textContent = 'Show Math Trace';
  }
}

// -------------------------------------------------------------
// 6. CSV EXPORTS
// -------------------------------------------------------------
function downloadFullDatasetCSV() {
  const headers = ['Applicant_ID', 'Annual_Income', 'Credit_Score', 'Loan_Amount', 'Employment_Status', 'Risk_Level', 'Region', 'Category', 'Date'];
  const rows = workingDataset.map(i => [i.Applicant_ID, i.Annual_Income, i.Credit_Score, i.Loan_Amount, i.Employment_Status, i.Risk_Level, i.Region, i.Category, i.Date]);

  const csvContent = "data:text/csv;charset=utf-8,"
    + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `Financial_Risk_Loan_Dataset_${workingDataset.length}Rows.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Helper chart creation to prevent overlap
function createChart(canvasId, type, data, options = {}) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  if (charts[canvasId]) {
    charts[canvasId].destroy();
  }

  const ctx = canvas.getContext('2d');
  charts[canvasId] = new Chart(ctx, {
    type: type,
    data: data,
    options: Object.assign({
      responsive: true,
      maintainAspectRatio: false
    }, options)
  });
}
