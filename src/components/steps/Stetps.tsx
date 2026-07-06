import stepsBanner from "../../assets/steps-banner.png"
import callbackBanner from "../../assets/callback-bg.png"
import styles from "./steps.module.css"

function Stetps() {
  return (
    <section className={styles.stepSec + " py-5"}>
      <div className="container">
        <div>
          <h2 className="sec-title">
            Get your perfect smile in four simple steps
          </h2>
          <ul className="list-unstyled">
            <li>
              <span>1</span>
              <div>
                <strong>Scan</strong>
                <p>We use an AI-powered scanner to take a detailed 3D image of your teeth.</p>
              </div>
            </li>
            <li>
              <span>2</span>
              <div>
                <strong>Plan</strong>
                <p>Our Orthodontists design your customized smile enhancement plan using highly advanced software</p>
              </div>
            </li>
            <li>
              <span>3</span>
              <div>
                <strong>Fabricate</strong>
                <p>We manufacture your custom aligners leveraging 3D printing & laser technology</p>
              </div>
            </li>
            <li>
              <span>4</span>
              <div>
                <strong>Wear</strong>
                <p>Your Whistle Aligners and expert Clove Dental Orthodontists monitor your progress across the journey</p>
              </div>
            </li>
          </ul>
        </div>
        <div>
          <img src={stepsBanner} alt="" className="w-full" />
        </div>
      </div>
      {/* callback section  */}
      <div className={styles.callbackSec + " pt-5"}>
        <div>
          <div>
            <h2 className="sec-title">We are Doctor-led, not direct-to-customers</h2>
            <p className="mb-4">We don't offer direct-to-customer invisible aligners. We treat you in a Dental clinic with an Orthodontist. Aligners are just the beginning;  we ensure comprehensive treatment in over 450+ clinics nationwide.</p>
            <button className="btn-theme px-5">Get a Callback</button>
          </div>
          <div>
            <img src={callbackBanner} alt="" className="w-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
export default Stetps