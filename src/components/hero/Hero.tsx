import heroChar from "../../assets/hero-char.png"
import styles from "./hero.module.css"
import cloveIcon from "../../assets/clove-icon.png"
import { useState, type ChangeEvent } from "react"

function Hero() {
  const [formData, setFormData] = useState({
    name: "",
    mobno: "",
    teethConcern: "yes",
  });
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev, [name]: value
    }))
  }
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
                <input onChange={handleChange} type="radio" name="teethConcern" value="yes" checked={formData.teethConcern == "yes"} /> Yes
              </label>
              <label>
                <input onChange={handleChange} type="radio" name="teethConcern" value="no" checked={formData.teethConcern == "no"} /> NO
              </label>
            </div>
            <div className={styles.inputForm + " mb-5 " + (formData.teethConcern == "yes" ? "" : styles.disabled)} >
              <div className={styles.formGroup}>
                <input type="text" placeholder=" " id="name" name="name" value={formData.name} onChange={handleChange} />
                <label htmlFor="name">Full Name</label>
              </div>
              <div className={styles.formGroup}>
                <input type="number" inputMode="numeric" placeholder=" " id="mobno" name="mobno" value={formData.mobno} onChange={handleChange} />
                <label htmlFor="mobno">Mob No</label>
              </div>
              <button className="btn-theme">Book a Free Scan</button>
              <label>
                <input type="checkbox" name="consent" />
                <span className="text-muted">I hereby consent to receive calls / messages from Whistle and its partners and override DND settings.</span>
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