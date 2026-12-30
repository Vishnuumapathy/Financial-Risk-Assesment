// Financial Risk Assessment Dataset for Loan Approvals
// Contains 72 Rows and 6 Core Columns:
// 1. Applicant_ID
// 2. Annual_Income (₹)
// 3. Credit_Score (300-850)
// 4. Loan_Amount (₹)
// 5. Employment_Status (Salaried, Self-Employed, Business, Unemployed)
// 6. Risk_Level (Low Risk, Medium Risk, High Risk)

const rawLoanDataset = [
  { Applicant_ID: "LN-2024-001", Annual_Income: 1200000, Credit_Score: 780, Loan_Amount: 400000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "North", Category: "Personal Loan", Date: "2024-01-15" },
  { Applicant_ID: "LN-2024-002", Annual_Income: 450000, Credit_Score: 590, Loan_Amount: 350000, Employment_Status: "Self-Employed", Risk_Level: "High Risk", Region: "South", Category: "Vehicle Loan", Date: "2024-01-18" },
  { Applicant_ID: "LN-2024-003", Annual_Income: 850000, Credit_Score: 710, Loan_Amount: 500000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "East", Category: "Home Loan", Date: "2024-01-22" },
  { Applicant_ID: "LN-2024-004", Annual_Income: 320000, Credit_Score: 520, Loan_Amount: 250000, Employment_Status: "Unemployed", Risk_Level: "High Risk", Region: "West", Category: "Personal Loan", Date: "2024-01-25" },
  { Applicant_ID: "LN-2024-005", Annual_Income: 1500000, Credit_Score: 820, Loan_Amount: 800000, Employment_Status: "Business", Risk_Level: "Low Risk", Region: "North", Category: "Business Loan", Date: "2024-02-02" },
  { Applicant_ID: "LN-2024-006", Annual_Income: 600000, Credit_Score: 650, Loan_Amount: 300000, Employment_Status: "Self-Employed", Risk_Level: "Medium Risk", Region: "South", Category: "Personal Loan", Date: "2024-02-05" },
  { Applicant_ID: "LN-2024-007", Annual_Income: 950000, Credit_Score: 740, Loan_Amount: 450000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "East", Category: "Vehicle Loan", Date: "2024-02-11" },
  { Applicant_ID: "LN-2024-008", Annual_Income: 280000, Credit_Score: 560, Loan_Amount: 200000, Employment_Status: "Unemployed", Risk_Level: "High Risk", Region: "West", Category: "Education Loan", Date: "2024-02-14" },
  { Applicant_ID: "LN-2024-009", Annual_Income: 1800000, Credit_Score: 790, Loan_Amount: 1200000, Employment_Status: "Business", Risk_Level: "Low Risk", Region: "North", Category: "Home Loan", Date: "2024-02-19" },
  { Applicant_ID: "LN-2024-010", Annual_Income: 520000, Credit_Score: 630, Loan_Amount: 350000, Employment_Status: "Self-Employed", Risk_Level: "Medium Risk", Region: "South", Category: "Personal Loan", Date: "2024-02-23" },

  { Applicant_ID: "LN-2024-011", Annual_Income: 1100000, Credit_Score: 760, Loan_Amount: 500000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "East", Category: "Home Loan", Date: "2024-03-01" },
  { Applicant_ID: "LN-2024-012", Annual_Income: 380000, Credit_Score: 580, Loan_Amount: 300000, Employment_Status: "Self-Employed", Risk_Level: "High Risk", Region: "West", Category: "Vehicle Loan", Date: "2024-03-04" },
  { Applicant_ID: "LN-2024-013", Annual_Income: 750000, Credit_Score: 690, Loan_Amount: 400000, Employment_Status: "Salaried", Risk_Level: "Medium Risk", Region: "North", Category: "Personal Loan", Date: "2024-03-08" },
  { Applicant_ID: "LN-2024-014", Annual_Income: 2100000, Credit_Score: 840, Loan_Amount: 1500000, Employment_Status: "Business", Risk_Level: "Low Risk", Region: "South", Category: "Business Loan", Date: "2024-03-12" },
  { Applicant_ID: "LN-2024-015", Annual_Income: 420000, Credit_Score: 610, Loan_Amount: 250000, Employment_Status: "Salaried", Risk_Level: "Medium Risk", Region: "East", Category: "Education Loan", Date: "2024-03-17" },
  { Applicant_ID: "LN-2024-016", Annual_Income: 300000, Credit_Score: 510, Loan_Amount: 400000, Employment_Status: "Unemployed", Risk_Level: "High Risk", Region: "West", Category: "Personal Loan", Date: "2024-03-21" },
  { Applicant_ID: "LN-2024-017", Annual_Income: 1350000, Credit_Score: 770, Loan_Amount: 600000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "North", Category: "Vehicle Loan", Date: "2024-03-25" },
  { Applicant_ID: "LN-2024-018", Annual_Income: 650000, Credit_Score: 670, Loan_Amount: 350000, Employment_Status: "Self-Employed", Risk_Level: "Medium Risk", Region: "South", Category: "Personal Loan", Date: "2024-03-29" },
  { Applicant_ID: "LN-2024-019", Annual_Income: 1600000, Credit_Score: 800, Loan_Amount: 900000, Employment_Status: "Business", Risk_Level: "Low Risk", Region: "East", Category: "Home Loan", Date: "2024-04-03" },
  { Applicant_ID: "LN-2024-020", Annual_Income: 490000, Credit_Score: 595, Loan_Amount: 320000, Employment_Status: "Self-Employed", Risk_Level: "High Risk", Region: "West", Category: "Personal Loan", Date: "2024-04-07" },

  { Applicant_ID: "LN-2024-021", Annual_Income: 880000, Credit_Score: 725, Loan_Amount: 420000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "North", Category: "Vehicle Loan", Date: "2024-04-10" },
  { Applicant_ID: "LN-2024-022", Annual_Income: 350000, Credit_Score: 540, Loan_Amount: 280000, Employment_Status: "Unemployed", Risk_Level: "High Risk", Region: "South", Category: "Education Loan", Date: "2024-04-14" },
  { Applicant_ID: "LN-2024-023", Annual_Income: 1400000, Credit_Score: 810, Loan_Amount: 700000, Employment_Status: "Business", Risk_Level: "Low Risk", Region: "East", Category: "Business Loan", Date: "2024-04-18" },
  { Applicant_ID: "LN-2024-024", Annual_Income: 580000, Credit_Score: 640, Loan_Amount: 310000, Employment_Status: "Self-Employed", Risk_Level: "Medium Risk", Region: "West", Category: "Personal Loan", Date: "2024-04-22" },
  { Applicant_ID: "LN-2024-025", Annual_Income: 920000, Credit_Score: 735, Loan_Amount: 480000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "North", Category: "Home Loan", Date: "2024-04-26" },
  { Applicant_ID: "LN-2024-026", Annual_Income: 260000, Credit_Score: 490, Loan_Amount: 220000, Employment_Status: "Unemployed", Risk_Level: "High Risk", Region: "South", Category: "Personal Loan", Date: "2024-04-30" },
  { Applicant_ID: "LN-2024-027", Annual_Income: 1750000, Credit_Score: 830, Loan_Amount: 1100000, Employment_Status: "Business", Risk_Level: "Low Risk", Region: "East", Category: "Home Loan", Date: "2024-05-01" },
  { Applicant_ID: "LN-2024-028", Annual_Income: 620000, Credit_Score: 660, Loan_Amount: 360000, Employment_Status: "Self-Employed", Risk_Level: "Medium Risk", Region: "West", Category: "Vehicle Loan", Date: "2024-05-03" },
  { Applicant_ID: "LN-2024-029", Annual_Income: 1050000, Credit_Score: 755, Loan_Amount: 550000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "North", Category: "Personal Loan", Date: "2024-05-07" },
  { Applicant_ID: "LN-2024-030", Annual_Income: 410000, Credit_Score: 570, Loan_Amount: 300000, Employment_Status: "Self-Employed", Risk_Level: "High Risk", Region: "South", Category: "Personal Loan", Date: "2024-05-12" },

  { Applicant_ID: "LN-2024-031", Annual_Income: 780000, Credit_Score: 700, Loan_Amount: 390000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "East", Category: "Education Loan", Date: "2024-05-16" },
  { Applicant_ID: "LN-2024-032", Annual_Income: 310000, Credit_Score: 530, Loan_Amount: 260000, Employment_Status: "Unemployed", Risk_Level: "High Risk", Region: "West", Category: "Personal Loan", Date: "2024-05-21" },
  { Applicant_ID: "LN-2024-033", Annual_Income: 1950000, Credit_Score: 845, Loan_Amount: 1300000, Employment_Status: "Business", Risk_Level: "Low Risk", Region: "North", Category: "Business Loan", Date: "2024-05-24" },
  { Applicant_ID: "LN-2024-034", Annual_Income: 540000, Credit_Score: 625, Loan_Amount: 330000, Employment_Status: "Self-Employed", Risk_Level: "Medium Risk", Region: "South", Category: "Vehicle Loan", Date: "2024-05-28" },
  { Applicant_ID: "LN-2024-035", Annual_Income: 1250000, Credit_Score: 775, Loan_Amount: 620000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "East", Category: "Home Loan", Date: "2024-06-02" },
  { Applicant_ID: "LN-2024-036", Annual_Income: 470000, Credit_Score: 605, Loan_Amount: 290000, Employment_Status: "Salaried", Risk_Level: "Medium Risk", Region: "West", Category: "Personal Loan", Date: "2024-06-05" },
  { Applicant_ID: "LN-2024-037", Annual_Income: 290000, Credit_Score: 500, Loan_Amount: 240000, Employment_Status: "Unemployed", Risk_Level: "High Risk", Region: "North", Category: "Personal Loan", Date: "2024-06-09" },
  { Applicant_ID: "LN-2024-038", Annual_Income: 1650000, Credit_Score: 815, Loan_Amount: 950000, Employment_Status: "Business", Risk_Level: "Low Risk", Region: "South", Category: "Home Loan", Date: "2024-06-13" },
  { Applicant_ID: "LN-2024-039", Annual_Income: 680000, Credit_Score: 680, Loan_Amount: 380000, Employment_Status: "Self-Employed", Risk_Level: "Medium Risk", Region: "East", Category: "Vehicle Loan", Date: "2024-06-18" },
  { Applicant_ID: "LN-2024-040", Annual_Income: 980000, Credit_Score: 745, Loan_Amount: 470000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "West", Category: "Education Loan", Date: "2024-06-22" },

  { Applicant_ID: "LN-2024-041", Annual_Income: 370000, Credit_Score: 575, Loan_Amount: 310000, Employment_Status: "Self-Employed", Risk_Level: "High Risk", Region: "North", Category: "Personal Loan", Date: "2024-06-27" },
  { Applicant_ID: "LN-2024-042", Annual_Income: 1150000, Credit_Score: 765, Loan_Amount: 520000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "South", Category: "Home Loan", Date: "2024-07-01" },
  { Applicant_ID: "LN-2024-043", Annual_Income: 440000, Credit_Score: 615, Loan_Amount: 270000, Employment_Status: "Salaried", Risk_Level: "Medium Risk", Region: "East", Category: "Personal Loan", Date: "2024-07-06" },
  { Applicant_ID: "LN-2024-044", Annual_Income: 2200000, Credit_Score: 850, Loan_Amount: 1400000, Employment_Status: "Business", Risk_Level: "Low Risk", Region: "West", Category: "Business Loan", Date: "2024-07-10" },
  { Applicant_ID: "LN-2024-045", Annual_Income: 330000, Credit_Score: 550, Loan_Amount: 270000, Employment_Status: "Unemployed", Risk_Level: "High Risk", Region: "North", Category: "Personal Loan", Date: "2024-07-15" },
  { Applicant_ID: "LN-2024-046", Annual_Income: 820000, Credit_Score: 705, Loan_Amount: 430000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "South", Category: "Vehicle Loan", Date: "2024-07-19" },
  { Applicant_ID: "LN-2024-047", Annual_Income: 590000, Credit_Score: 645, Loan_Amount: 340000, Employment_Status: "Self-Employed", Risk_Level: "Medium Risk", Region: "East", Category: "Personal Loan", Date: "2024-07-24" },
  { Applicant_ID: "LN-2024-048", Annual_Income: 1450000, Credit_Score: 795, Loan_Amount: 750000, Employment_Status: "Business", Risk_Level: "Low Risk", Region: "West", Category: "Home Loan", Date: "2024-07-28" },
  { Applicant_ID: "LN-2024-049", Annual_Income: 390000, Credit_Score: 565, Loan_Amount: 290000, Employment_Status: "Self-Employed", Risk_Level: "High Risk", Region: "North", Category: "Vehicle Loan", Date: "2024-08-03" },
  { Applicant_ID: "LN-2024-050", Annual_Income: 1020000, Credit_Score: 750, Loan_Amount: 510000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "South", Category: "Personal Loan", Date: "2024-08-08" },

  { Applicant_ID: "LN-2024-051", Annual_Income: 510000, Credit_Score: 620, Loan_Amount: 320000, Employment_Status: "Self-Employed", Risk_Level: "Medium Risk", Region: "East", Category: "Education Loan", Date: "2024-08-12" },
  { Applicant_ID: "LN-2024-052", Annual_Income: 270000, Credit_Score: 480, Loan_Amount: 230000, Employment_Status: "Unemployed", Risk_Level: "High Risk", Region: "West", Category: "Personal Loan", Date: "2024-08-17" },
  { Applicant_ID: "LN-2024-053", Annual_Income: 1700000, Credit_Score: 825, Loan_Amount: 1000000, Employment_Status: "Business", Risk_Level: "Low Risk", Region: "North", Category: "Business Loan", Date: "2024-08-22" },
  { Applicant_ID: "LN-2024-054", Annual_Income: 720000, Credit_Score: 685, Loan_Amount: 370000, Employment_Status: "Salaried", Risk_Level: "Medium Risk", Region: "South", Category: "Vehicle Loan", Date: "2024-08-26" },
  { Applicant_ID: "LN-2024-055", Annual_Income: 1180000, Credit_Score: 770, Loan_Amount: 560000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "East", Category: "Home Loan", Date: "2024-08-30" },
  { Applicant_ID: "LN-2024-056", Annual_Income: 430000, Credit_Score: 590, Loan_Amount: 310000, Employment_Status: "Self-Employed", Risk_Level: "High Risk", Region: "West", Category: "Personal Loan", Date: "2024-09-04" },
  { Applicant_ID: "LN-2024-057", Annual_Income: 900000, Credit_Score: 730, Loan_Amount: 460000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "North", Category: "Education Loan", Date: "2024-09-09" },
  { Applicant_ID: "LN-2024-058", Annual_Income: 340000, Credit_Score: 525, Loan_Amount: 260000, Employment_Status: "Unemployed", Risk_Level: "High Risk", Region: "South", Category: "Personal Loan", Date: "2024-09-13" },
  { Applicant_ID: "LN-2024-059", Annual_Income: 1850000, Credit_Score: 835, Loan_Amount: 1150000, Employment_Status: "Business", Risk_Level: "Low Risk", Region: "East", Category: "Home Loan", Date: "2024-09-18" },
  { Applicant_ID: "LN-2024-060", Annual_Income: 560000, Credit_Score: 635, Loan_Amount: 330000, Employment_Status: "Self-Employed", Risk_Level: "Medium Risk", Region: "West", Category: "Vehicle Loan", Date: "2024-09-23" },

  { Applicant_ID: "LN-2024-061", Annual_Income: 1300000, Credit_Score: 785, Loan_Amount: 640000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "North", Category: "Personal Loan", Date: "2024-09-28" },
  { Applicant_ID: "LN-2024-062", Annual_Income: 460000, Credit_Score: 600, Loan_Amount: 280000, Employment_Status: "Salaried", Risk_Level: "Medium Risk", Region: "South", Category: "Education Loan", Date: "2024-10-02" },
  { Applicant_ID: "LN-2024-063", Annual_Income: 250000, Credit_Score: 470, Loan_Amount: 210000, Employment_Status: "Unemployed", Risk_Level: "High Risk", Region: "East", Category: "Personal Loan", Date: "2024-10-07" },
  { Applicant_ID: "LN-2024-064", Annual_Income: 2000000, Credit_Score: 840, Loan_Amount: 1250000, Employment_Status: "Business", Risk_Level: "Low Risk", Region: "West", Category: "Business Loan", Date: "2024-10-12" },
  { Applicant_ID: "LN-2024-065", Annual_Income: 640000, Credit_Score: 665, Loan_Amount: 360000, Employment_Status: "Self-Employed", Risk_Level: "Medium Risk", Region: "North", Category: "Personal Loan", Date: "2024-10-16" },
  { Applicant_ID: "LN-2024-066", Annual_Income: 960000, Credit_Score: 740, Loan_Amount: 490000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "South", Category: "Vehicle Loan", Date: "2024-10-21" },
  { Applicant_ID: "LN-2024-067", Annual_Income: 380000, Credit_Score: 555, Loan_Amount: 290000, Employment_Status: "Self-Employed", Risk_Level: "High Risk", Region: "East", Category: "Personal Loan", Date: "2024-10-25" },
  { Applicant_ID: "LN-2024-068", Annual_Income: 1400000, Credit_Score: 790, Loan_Amount: 720000, Employment_Status: "Business", Risk_Level: "Low Risk", Region: "West", Category: "Home Loan", Date: "2024-11-01" },
  { Applicant_ID: "LN-2024-069", Annual_Income: 480000, Credit_Score: 610, Loan_Amount: 300000, Employment_Status: "Salaried", Risk_Level: "Medium Risk", Region: "North", Category: "Education Loan", Date: "2024-11-05" },
  { Applicant_ID: "LN-2024-070", Annual_Income: 300000, Credit_Score: 515, Loan_Amount: 250000, Employment_Status: "Unemployed", Risk_Level: "High Risk", Region: "South", Category: "Personal Loan", Date: "2024-11-09" },
  { Applicant_ID: "LN-2024-071", Annual_Income: 1120000, Credit_Score: 760, Loan_Amount: 530000, Employment_Status: "Salaried", Risk_Level: "Low Risk", Region: "East", Category: "Vehicle Loan", Date: "2024-11-14" },
  { Applicant_ID: "LN-2024-072", Annual_Income: 670000, Credit_Score: 675, Loan_Amount: 370000, Employment_Status: "Self-Employed", Risk_Level: "Medium Risk", Region: "West", Category: "Home Loan", Date: "2024-11-18" }
];
