// frontend/src/components/ApplicantForm.jsx
import { useState } from "react";
import { submitApplication } from "../api";

function ApplicantForm({ onResult }) {
  const [form, setForm] = useState({
    applicantId: "",
    industry: "Services",
    loanAmount: "",
    investment: "",
    turnover: "",
    isPvt: false,

    // KYC
    panBusiness: false,
    panOwner: false,
    aadhaarOwner: false,
    addressProof: false,

    // Income Docs
    pnl1: false,
    pnl2: false,
    pnl3: false,
    bs1: false,
    bs2: false,
    bs3: false,
    itr1: false,
    itr2: false,
    itr3: false,
    bankStmt: false,

    // Business Proof
    registrationDoc: false,
    cin: false,
    boardList: false,
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const docs = { ...form };
    delete docs.applicantId;
    delete docs.industry;
    delete docs.loanAmount;
    delete docs.investment;
    delete docs.turnover;

    const payload = {
      applicantId: form.applicantId,
      industry: form.industry,
      loanAmount: Number(form.loanAmount),
      investment: Number(form.investment),
      turnover: Number(form.turnover),
      isPvt: form.isPvt,
      docs,
    };

    const result = await submitApplication(payload);
    onResult(result);
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Applicant Details</h2>

      <label>
        Applicant ID
        <input
          type="text"
          name="applicantId"
          required
          value={form.applicantId}
          onChange={handleChange}
        />
      </label>

      <label>
        Industry
        <select name="industry" value={form.industry} onChange={handleChange}>
          <option>Services</option>
          <option>Trading</option>
          <option>Manufacturing</option>
        </select>
      </label>

      <label>
        Loan Amount (₹)
        <input
          type="number"
          name="loanAmount"
          required
          value={form.loanAmount}
          onChange={handleChange}
        />
      </label>

      <label>
        Investment (₹)
        <input
          type="number"
          name="investment"
          required
          value={form.investment}
          onChange={handleChange}
        />
      </label>

      <label>
        Turnover (₹)
        <input
          type="number"
          name="turnover"
          required
          value={form.turnover}
          onChange={handleChange}
        />
      </label>

      <label>
        <input
          type="checkbox"
          name="isPvt"
          checked={form.isPvt}
          onChange={handleChange}
        />
        Is Private Limited Company?
      </label>

      <h3>KYC Documents</h3>
      <label>
        <input
          type="checkbox"
          name="panBusiness"
          checked={form.panBusiness}
          onChange={handleChange}
        />{" "}
        PAN Card (Business)
      </label>
      <label>
        <input
          type="checkbox"
          name="panOwner"
          checked={form.panOwner}
          onChange={handleChange}
        />{" "}
        PAN Card (Owner)
      </label>
      <label>
        <input
          type="checkbox"
          name="aadhaarOwner"
          checked={form.aadhaarOwner}
          onChange={handleChange}
        />{" "}
        Aadhaar Card
      </label>
      <label>
        <input
          type="checkbox"
          name="addressProof"
          checked={form.addressProof}
          onChange={handleChange}
        />{" "}
        Business Address Proof
      </label>

      <h3>Income Documents (3 Years)</h3>
      <label>
        <input
          type="checkbox"
          name="pnl1"
          checked={form.pnl1}
          onChange={handleChange}
        />{" "}
        P&L Year 1
      </label>
      <label>
        <input
          type="checkbox"
          name="pnl2"
          checked={form.pnl2}
          onChange={handleChange}
        />{" "}
        P&L Year 2
      </label>
      <label>
        <input
          type="checkbox"
          name="pnl3"
          checked={form.pnl3}
          onChange={handleChange}
        />{" "}
        P&L Year 3
      </label>

      <label>
        <input
          type="checkbox"
          name="bs1"
          checked={form.bs1}
          onChange={handleChange}
        />{" "}
        Balance Sheet Year 1
      </label>
      <label>
        <input
          type="checkbox"
          name="bs2"
          checked={form.bs2}
          onChange={handleChange}
        />{" "}
        Balance Sheet Year 2
      </label>
      <label>
        <input
          type="checkbox"
          name="bs3"
          checked={form.bs3}
          onChange={handleChange}
        />{" "}
        Balance Sheet Year 3
      </label>

      <label>
        <input
          type="checkbox"
          name="itr1"
          checked={form.itr1}
          onChange={handleChange}
        />{" "}
        ITR Year 1
      </label>
      <label>
        <input
          type="checkbox"
          name="itr2"
          checked={form.itr2}
          onChange={handleChange}
        />{" "}
        ITR Year 2
      </label>
      <label>
        <input
          type="checkbox"
          name="itr3"
          checked={form.itr3}
          onChange={handleChange}
        />{" "}
        ITR Year 3
      </label>

      <label>
        <input
          type="checkbox"
          name="bankStmt"
          checked={form.bankStmt}
          onChange={handleChange}
        />{" "}
        Bank Statement (6–12 months)
      </label>

      <h3>Business Proof</h3>
      <label>
        <input
          type="checkbox"
          name="registrationDoc"
          checked={form.registrationDoc}
          onChange={handleChange}
        />{" "}
        Registration Proof
      </label>

      {form.isPvt && (
        <>
          <label>
            <input
              type="checkbox"
              name="cin"
              checked={form.cin}
              onChange={handleChange}
            />{" "}
            CIN (Corporate Identification Number)
          </label>
          <label>
            <input
              type="checkbox"
              name="boardList"
              checked={form.boardList}
              onChange={handleChange}
            />{" "}
            Board of Directors List
          </label>
        </>
      )}

      <button type="submit" className="submit-btn">
        Check Pre-Screen Status
      </button>
    </form>
  );
}

export default ApplicantForm;
