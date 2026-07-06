import prodImg from '../../assets/product.png'
import styles from "./product.module.css"

function Product() {
  return (
    <section className={styles.productSec + " py-5"}>
      <div className="sub-container">
        <div>
          <h2 className='sec-title'>Dream smiles
            achieved secretly</h2>
          <p>Experience the superior quality of our Whistle Aligners crafted with 3-layer PU material. With 450+ clinics nationwide, enjoy comfortable treatment by expert orthodontists at House of Clove</p>
          <p>The pricing is different for every case. Cases with higher complexity requiring more aligners and additional time and effort from our dentists.</p>
        </div>
        <div className={styles.productCard}>

          <div>
            <h3 className='mt-0'>Whistle Aligners</h3>
            <del>Rs 84,000</del>
            <p className='mb-1 mt-2'>Starting at <strong className={styles.price + " text-nowrap"}>Rs 47,999</strong></p>
            <p className="text-muted small mt-0 mb-4">inc. of all taxes</p>
            <p className='small mb-2 '><span className={styles.checkMark}>✔</span> Offer valid for a limited time</p>
            <p className='small mb-0 mt-0'><span className={styles.checkMark}>✔</span> Easy financing options</p>
          </div>
          <div>
            <img src={prodImg} alt="Whistle Aligners" />
            <a href="#">Learn More <img src="arrow-right.svg" alt="" style={{ width: ".9rem" }} /> </a>
          </div>
        </div>
      </div>
    </section>
  )
}
export default Product