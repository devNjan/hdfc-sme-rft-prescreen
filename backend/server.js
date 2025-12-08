const express = require("express");
const cors = require("cors");
const { evaluateApplication } = require("./rules/classifier");

const app = express();
app.use(cors());
app.use(express.json());

let applications = [];

function normalizeDocs(appData) {
  if (
    appData.docs &&
    typeof appData.docs === "object" &&
    Object.keys(appData.docs).length > 0
  ) {
    return { ...appData.docs, isPvt: !!appData.isPvt || !!appData.docs.isPvt };
  }

  const hasKyc = !!appData.hasKyc;
  const hasIncomeDocs = !!appData.hasIncomeDocs;
  const hasBusinessProof = !!appData.hasBusinessProof;
  const isPvt = !!appData.isPvt;

  const docs = {
    panBusiness: hasKyc,
    panOwner: hasKyc,
    aadhaarOwner: hasKyc,
    addressProof: hasKyc,

    pnl1: hasIncomeDocs,
    pnl2: hasIncomeDocs,
    pnl3: hasIncomeDocs,
    bs1: hasIncomeDocs,
    bs2: hasIncomeDocs,
    bs3: hasIncomeDocs,
    itr1: hasIncomeDocs,
    itr2: hasIncomeDocs,
    itr3: hasIncomeDocs,
    bankStmt: hasIncomeDocs,

    registrationDoc: hasBusinessProof,
    cin: isPvt ? hasBusinessProof : false,
    boardList: isPvt ? hasBusinessProof : false,

    isPvt,
  };

  return docs;
}

app.post("/api/submit", (req, res) => {
  try {
    const appData = req.body || {};

    const docs = normalizeDocs(appData);

    const payload = {
      ...appData,
      investment: Number(appData.investment) || 0,
      turnover: Number(appData.turnover) || 0,
      loanAmount: Number(appData.loanAmount) || 0,
      docs,
    };

    const result = evaluateApplication(payload);

    const saved = {
      applicantId: payload.applicantId || `app_${applications.length + 1}`,
      industry: payload.industry || "Unknown",
      loanAmount: payload.loanAmount,
      investment: payload.investment,
      turnover: payload.turnover,
      isPvt: !!payload.isPvt,
      docs: payload.docs,
      result,
      timestamp: Date.now(),
    };

    applications.push(saved);

    return res.json(result);
  } catch (err) {
    console.error("Error in /api/submit:", err);
    return res
      .status(500)
      .json({ error: "Server error submitting application" });
  }
});

app.get("/api/applications", (req, res) => {
  res.json(applications);
});

app.get("/api/analytics", (req, res) => {
  try {
    const total = applications.length;

    const statusCounts = {
      Rejected: 0,
      "On Hold": 0,
      "Conditional Approval": 0,
      "Ready for Appraisal": 0,
    };

    const missingDocFrequency = {};

    applications.forEach((a) => {
      const st = a.result && a.result.status;
      if (st && statusCounts[st] !== undefined) {
        statusCounts[st]++;
      }

      const missing = (a.result && a.result.missingDocuments) || [];
      missing.forEach((doc) => {
        missingDocFrequency[doc] = (missingDocFrequency[doc] || 0) + 1;
      });
    });

    const ready = statusCounts["Ready for Appraisal"] || 0;
    const rejected = statusCounts["Rejected"] || 0;

    const readinessRate = total
      ? Number(((ready / total) * 100).toFixed(1))
      : 0;
    const rejectionRate = total
      ? Number(((rejected / total) * 100).toFixed(1))
      : 0;

    const totalMissingCount = Object.values(missingDocFrequency).reduce(
      (a, b) => a + b,
      0
    );
    const avgMissingDocs = total
      ? Number((totalMissingCount / total).toFixed(1))
      : 0;

    res.json({
      totalApplications: total,
      statusCounts,
      missingDocFrequency,
      kpis: {
        readinessRate,
        rejectionRate,
        avgMissingDocs,
      },
      applications,
    });
  } catch (err) {
    console.error("Error in /api/analytics:", err);
    return res.status(500).json({ error: "Server error fetching analytics" });
  }
});

app.get("/", (req, res) => {
  res.send("SME Pre-Screen Backend Running ✔");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
