function classifySME(investment, turnover) {
  investment = Number(investment);
  turnover = Number(turnover);

  if (investment <= 2.5e7 && turnover <= 1e8) return "Micro";
  if (investment <= 2.5e8 && turnover <= 1e9) return "Small";
  if (investment <= 1.25e9 && turnover <= 5e9) return "Medium";
  return "Large";
}

function checkKYC(docs) {
  const missing = [];

  if (!docs.panBusiness) missing.push("PAN Card (Business)");
  if (!docs.panOwner) missing.push("PAN Card (Owner)");
  if (!docs.aadhaarOwner) missing.push("Aadhaar Card (Owner)");
  if (!docs.addressProof) missing.push("Business Address Proof");

  return missing;
}

function checkBusinessProof(docs) {
  const missing = [];

  if (!docs.registrationDoc)
    missing.push("Registration Document (Govt-Issued)");

  if (docs.isPvt && !docs.cin)
    missing.push("Corporate Identification Number (CIN)");

  if (docs.isPvt && !docs.boardList) missing.push("List of Board of Directors");

  return missing;
}

function checkIncome(docs) {
  const missing = [];

  if (!docs.pnl1) missing.push("Profit & Loss Statement - Year 1");
  if (!docs.pnl2) missing.push("Profit & Loss Statement - Year 2");
  if (!docs.pnl3) missing.push("Profit & Loss Statement - Year 3");

  if (!docs.bs1) missing.push("Balance Sheet - Year 1");
  if (!docs.bs2) missing.push("Balance Sheet - Year 2");
  if (!docs.bs3) missing.push("Balance Sheet - Year 3");

  if (!docs.itr1) missing.push("Income Tax Return - Year 1");
  if (!docs.itr2) missing.push("Income Tax Return - Year 2");
  if (!docs.itr3) missing.push("Income Tax Return - Year 3");

  if (!docs.bankStmt) missing.push("Bank Statement (6–12 months)");

  return missing;
}

function evaluateApplication(app) {
  const { investment, turnover } = app;

  const smeCategory = classifySME(investment, turnover);

  const kycMissing = checkKYC(app.docs);
  const incomeMissing = checkIncome(app.docs);
  const businessMissing = checkBusinessProof(app.docs);

  const missingDocuments = [
    ...kycMissing,
    ...incomeMissing,
    ...businessMissing,
  ];

  const REAL_DOC_FIELDS = [
    "panBusiness",
    "panOwner",
    "aadhaarOwner",
    "addressProof",
    "registrationDoc",
    "cin",
    "boardList",
    "pnl1",
    "pnl2",
    "pnl3",
    "bs1",
    "bs2",
    "bs3",
    "itr1",
    "itr2",
    "itr3",
    "bankStmt",
  ];

  const TOTAL_REAL_DOCS = REAL_DOC_FIELDS.length;

  const realDocsMissingCount = REAL_DOC_FIELDS.filter(
    (field) => !app.docs[field]
  ).length;

  const nothingSubmitted = realDocsMissingCount === TOTAL_REAL_DOCS;

  if (kycMissing.length > 0) {
    const score = nothingSubmitted ? 0 : 20;

    return {
      smeCategory,
      status: "Rejected",
      recommendation: "Please submit complete KYC documents.",
      readinessScore: score,
      missingDocuments,
    };
  }

  if (incomeMissing.length > 0 && businessMissing.length > 0) {
    return {
      smeCategory,
      status: "On Hold",
      recommendation: "Submit income documents and business proof to continue.",
      readinessScore: 50,
      missingDocuments,
    };
  }

  if (incomeMissing.length > 0 && businessMissing.length === 0) {
    return {
      smeCategory,
      status: "On Hold",
      recommendation: "Submit missing income documents to proceed.",
      readinessScore: 60,
      missingDocuments,
    };
  }

  if (incomeMissing.length === 0 && businessMissing.length > 0) {
    return {
      smeCategory,
      status: "Conditional Approval",
      recommendation: "Business proof pending. Submit missing documents.",
      readinessScore: 80,
      missingDocuments,
    };
  }

  return {
    smeCategory,
    status: "Ready for Appraisal",
    recommendation: "Your application is complete and ready.",
    readinessScore: 100,
    missingDocuments: [],
  };
}

module.exports = { evaluateApplication };
