import styles from "./difference.module.css"
import diffBanner from "../../assets/diff-banner.png"

function Difference() {
  return (
    <section className={styles.diffSec + " py-5"}>
      <div className="sub-container">
        <div>
          <h2 className="sec-title">The Whistle Difference</h2>
          <ul className="list-unstyled">
            <li>
              <img src="diff-icon-1.svg" alt="" width={40} />
              <div>
                <strong>Next-Gen</strong>
                <p>Crafted with top-notch 3D printing, laser tech, and Zendura FLX material.</p>
              </div>
            </li>
            <li>
              <img src="diff-icon-2.svg" alt="" width={40} />
              <div>
                <strong>Hassle-Free</strong>
                <p>Predictable, comfortable & lifestyle-friendly for an easy smile transformation.</p>
              </div>
            </li>
            <li>
              <img src="diff-icon-3.svg" alt="" width={40} />
              <div>
                <strong>Transparent Pricing</strong>
                <p>Everything's included – from scans to aligners, doctor consults, and retainers – no hidden costs.</p>
              </div>
            </li>
          </ul>
        </div>
        <div>
          <img src={diffBanner} alt="" className="w-full" />
        </div>
      </div>
    </section>
  )
}
export default Difference