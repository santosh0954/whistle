import { Link } from "react-router-dom"
import style from "./footer.module.css"

function Footer() {
  return (
    <footer className={style.footer}>
      <div className="container">
        <div className={style.row}>
          <div className={style.col}>
            <h3>Quick Links</h3>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/book-scan">Book a Free Scan</Link>
              </li>
              <li>
                <Link to="/how-it-works">How it Works</Link>
              </li>
              <li>
                <Link to="/range-of-aligners">Range of Aligners</Link>
              </li>
              <li>
                <Link to="/aligners-vs-braces">Aligners vs Braces</Link>
              </li>
              <li>
                <Link to="/faqs">FAQs</Link>
              </li>
            </ul>
          </div>
          <div className={style.col}>
            <h3>Get in Touch Now!</h3>
            <ul className="list-unstyled">
              <li><img className={style.fIcon} src="f-phone-icon.svg" alt="" style={{ width: "1rem" }} /> <a href="tel:+">+91 1234567890</a></li>
              <li><img className={style.fIcon} src="f-mail-icon.svg" alt="" style={{ width: "1rem" }} /> <a href="mailto:info@yourcompany.com">info@yourcompany.com</a></li>
            </ul>
          </div>
          <div className={style.col}>
            <h3>Follow us on</h3>
            <div className={style.socialLinks}>
              <a href="#" className={style.socialLink}>
                <img src="insta.svg" alt="" />
              </a>
              <a href="#" className={style.socialLink}>
                <img src="facebook.svg" alt="" />
              </a>
              <a href="#" className={style.socialLink}>
                <img src="twitter-x.svg" alt="" />
              </a>

            </div>
          </div>
          <div className={style.col}>
            <ul>
              <li><Link to="privacy-policy" >Privacy Policy</Link></li>
              <li>
                <Link to="terms-condition" >Terms & Condtions</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer >
  )
}
export default Footer