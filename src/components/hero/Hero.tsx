import heroChar from "../../assets/hero-char.png"
import styles from "./hero.module.css"
import cloveIcon from "../../assets/clove-icon.png"

function Hero() {
  return (
    <>
      {/* banner section  */}
      <section className={styles.hero}>
        <div className="sub-container clearfix">
          <div>
            <h1 className="sec-title">Invisible Aligners for a dream smile</h1>
            <p className={styles.subtitle}>Book a Scan and avail a free Orthodontist Consult <span className="text-theme">worth ₹1500</span></p>
          </div>

          <img src={heroChar} alt="Hero" className={styles.heroBanner} />
        </div>
      </section>
      {/* form section  */}
      <section className="pt-5">
        <div className="sub-container">
          <h2 className="text-center mt-0">Do you have Teeth Gaps or Crooked Teeth?</h2>
          <form>

            <div className={"text-center " + styles.radioGroup}>
              <label>
                <input type="radio" name="teeth-concern" /> Yes
              </label>
              <label>
                <input type="radio" name="teeth-concern" /> NO
              </label>
            </div>
          </form>
        </div>
        {/* book card  */}
        <div className="container mb-5">
          <div className={styles.bookCard}>
            <div className={styles.content}>
              <p>Book a Free 3D Teeth Scan and Orthodontist Consult in a Clove Dental Clinic near you. </p>
              <img src={cloveIcon} alt="Clove Icon" width="100%" />
            </div>
            <div className="text-right">
              <button>Find Clinic <img src="arrow-down.svg" alt="" style={{ "width": ".9em" }} /> </button>
            </div>
          </div>
        </div>
        {/* benefit strip  */}
        <section className={styles.benifitStrip + " py-2 gr-bg"}>
          <ul>
            <li>Our inaugural launch benefit </li>
            <li><strong>Free teeth scan </strong>worth ₹500</li>
            <li><strong>Free orthodontic consultation </strong>worth ₹1500</li>
            <li><strong></strong>Our inaugural launch benefit </li>
            <li><strong>Free teeth scan </strong>worth ₹500</li>
            <li>Our inaugural launch benefit </li>
            <li><strong>Free teeth scan </strong>worth ₹500</li>
            <li><strong>Free orthodontic consultation </strong>worth ₹1500</li>
            <li><strong></strong>Our inaugural launch benefit </li>
            <li><strong>Free teeth scan </strong>worth ₹500</li>
          </ul>
        </section>
      </section>
    </>
  )
}
export default Hero