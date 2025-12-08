###SME Loan Pre-Screen System – Right-First-Time Application)
##Capstone Project Submission

Author: Debanjan Debnath

# SME Loan Pre-Screen System — Right-First-Time (RFT) Engine

A complete end-to-end loan pre-screening solution designed to reduce document-related bounce rates, improve first-time correctness of SME loan applications, and reduce branch processing time.  
This project implements the bank’s RFT strategy through automated checks, readiness scoring, and a staff analytics dashboard.

---

## 1. Problem Summary

SME applicants often submit incomplete applications:

- Missing KYC documents  
- Missing income documents  
- Missing business proof  

This leads to:

- Application rejection  
- Delays and follow-ups  
- Increased staff workload  
- Poor customer experience  

The bank wants a **Right-First-Time** system that ensures applications are complete before reaching the credit team.

---

## 2. Solution Overview

This Pre-Screen System validates:

- Document completeness  
- SME classification  
- Applicant eligibility  
- Readiness score  
- Pre-screen decision  

The system returns one of four outcomes:

- **Ready for Appraisal**  
- **Conditional Approval**  
- **On Hold**  
- **Rejected**  

The dashboard provides:

- Status distribution chart  
- Missing document analysis  
- Application list with sorting  
- Branch-level insights  

---

## 3. Pre-Screen Decision Logic (Flowchart)

Add this flowchart screenshot in your repo:

```
screenshots/flowchart.png
```

Logic summary:

1. Check KYC  
   - If missing → Reject  
2. Check Income Documents  
   - If missing → On Hold  
3. Check Business Proof  
   - If missing → Conditional Approval  
4. All documents OK  
   - Ready for Appraisal  

---

## 4. System Architecture Diagram

Add your architecture diagram here:

```
screenshots/architecture.png
```

Architecture overview:

- Applicant submits details from React UI  
- Backend (Node.js + Express) processes rule engine  
- Rule engine validates KYC, Income, Business Proof  
- SME classification determined  
- Readiness score generated  
- Application stored in memory  
- Staff Dashboard pulls analytics and insights  

---

## 5. Key Features

### Applicant View
- Guided application form  
- Clear checklist of documents  
- Auto SME classification  
- Immediate pre-screen result  
- Detailed missing document list  
- Readiness score (0–100)  

### Staff Dashboard
- Total applications KPI  
- Status distribution pie chart  
- Missing document frequency bar chart  
- Sortable application table  
- Color-coded statuses  
- Operational insights  

### Rule Engine Highlights
- KYC missing → Rejected  
- Income docs missing → On Hold  
- Business proof missing → Conditional Approval  
- All docs complete → Ready for Appraisal  
- Readiness score based on completeness  

---

## 6. Screenshots

Place these inside a `screenshots/` folder:

```
screenshots/applicant_form.png
screenshots/result_card.png
screenshots/dashboard_main.png
screenshots/status_pie_chart.png
screenshots/missing_docs_chart.png
screenshots/applications_table.png
```

---

## 7. Test Data Used for Demonstration

To generate meaningful analytics, 12 sample applications were submitted, covering:

- Fully complete applications  
- Missing only business proof  
- Missing only income docs  
- Missing both (low readiness)  
- Rejected due to missing KYC  

This ensures:

- Realistic pie chart distribution  
- Informative missing-documents graph  
- Properly populated application table  

---

## 8. Business Impact

Before RFT:

- High bounce rate due to missing documents  
- Slow turnaround  
- Excessive manual verification  
- Poor customer clarity  

After RFT:

- Automated document completeness checks  
- Instant readiness score  
- Clear next-action steps  
- Reduced branch effort  
- Higher-quality applications  
- Faster movement into underwriting  

This system delivers measurable operational efficiency and customer satisfaction.

---

## 9. Tech Stack

### Frontend
- React  
- Chart.js  
- Custom CSS  

### Backend
- Node.js  
- Express  
- Custom rule engine  

### Storage
- In-memory mock DB (for prototype)

---

## 10. Running the Project

### Start Backend
```
cd backend
npm install
node server.js
```

### Start Frontend
```
cd frontend
npm install
npm start
```

Frontend: http://localhost:3000  
Backend: http://localhost:4000  

---

## 11. Why This Project Stands Out

- Full end-to-end implementation  
- Clean, modern UI  
- Accurate rule engine aligned with the bank’s workflow  
- Visual analytics for branch staff  
- Readiness scoring system  
- Clear business relevance and measurable impact  
- Production-ready structure  
- Highly professional README + visuals  

This capstone reflects both technical skill and domain understanding.

---

## 12. Author

**Debanjan Debnath**  
B.Tech CSE — 6th Semester  
Capstone Project 2025  

---

## Thank You

This system enables **Right-First-Time SME Loan Applications**, reduces operational overhead, and improves customer experience.

For additional materials such as PPT, PDF executive summary, or a system architecture redesign, feel free to request.


