import styles from "./comparison.module.css";

const rows = [
  {
    feature: "Easy to complex cases",
    whistle: "Yes, mild to complex",
    other: "No, only mild to moderate",
    type: "text",
  },
  {
    feature: "Clear-cut Pricing",
    whistle: true,
    other: false,
  },
  {
    feature: "Aligner Change",
    whistle: "Every 10 days",
    other: "Every 2 weeks",
    type: "text",
  },
  {
    feature: "Clinical Partnership",
    whistle: true,
    other: false,
  },
  {
    feature: "Movement Between Cities",
    whistle: true,
    other: false,
  },
  {
    feature: "Complimentary Teeth Scaling",
    whistle: true,
    other: false,
  },
];

function Comparison() {
  return (
    <section className={styles.compareSec + " py-5"}>
      <div className="sub-container">
        <h2 className="sec-title">What sets Whistle apart?</h2>
        <div className={styles.compareCard}>
          <table className={styles.compareTable}>
            <thead>
              <tr>
                <th className={styles.featureHeader}>Features</th>
                <th className={styles.whistleHeader}>
                  <div className={styles.columnHeader}>
                    <img src="logo.png" alt="" />
                  </div>
                </th>
                <th className={styles.otherHeader}>
                  <div className={styles.columnHeader}>
                    <span className={styles.columnLabel}>Other Brands</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.feature}>
                  <td className={styles.featureCell}>{row.feature}</td>
                  <td className={styles.valueCell}>
                    {typeof row.whistle === "string" ? (
                      <span>{row.whistle}</span>
                    ) : row.whistle ? (
                      <span className={styles.checkMark}>✔</span>
                    ) : (
                      <span className={styles.crossMark}>✕</span>
                    )}
                  </td>
                  <td className={styles.valueCell}>
                    {typeof row.other === "string" ? (
                      <span>{row.other}</span>
                    ) : row.other ? (
                      <span className={styles.checkMark}>✔</span>
                    ) : (
                      <span className={styles.crossMark}>✕</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default Comparison;
