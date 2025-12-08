function ResultCard({ result }) {
  if (!result) return null;

  return (
    <div className="card result-card">
      <h2>Pre-Screen Result</h2>

      <p>
        <strong>Status:</strong>{" "}
        <span
          style={{
            color:
              result.status === "Ready for Appraisal"
                ? "green"
                : result.status === "Conditional Approval"
                ? "#ca8a04"
                : result.status === "On Hold"
                ? "#eab308"
                : "red",
            fontWeight: "bold",
          }}
        >
          {result.status}
        </span>
      </p>

      <p>
        <strong>SME Category:</strong> {result.smeCategory}
      </p>

      <p>
        <strong>Readiness Score:</strong> {result.readinessScore}/100
      </p>

      <h3>Missing Documents</h3>
      {result.missingDocuments.length === 0 ? (
        <p>All documents submitted ✔</p>
      ) : (
        <ul>
          {result.missingDocuments.map((doc, idx) => (
            <li key={idx}>{doc}</li>
          ))}
        </ul>
      )}

      <p>
        <strong>Recommendation:</strong> {result.recommendation}
      </p>
    </div>
  );
}

export default ResultCard;
