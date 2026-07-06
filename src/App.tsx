import Comparison from "./components/comparison/Comparison"
import Difference from "./components/difference/Difference"
import Faqs from "./components/faqs/Faqs"
import Footer from "./components/footer/Footer"
import Header from "./components/header/Header"
import Hero from "./components/hero/Hero"
import Product from "./components/product/Product"
import Results from "./components/results/Results"
import Smilers from "./components/smilers/Smilers"
import Stetps from "./components/steps/Stetps"
import Why from "./components/why/Why"


function App() {

  return (
    <div>
      {/* header section  */}
      <Header />
      {/* main content section  */}
      <main>
        {/* notification section  */}
        <section className="gr-bg noti-bar">
          <p className="text-center">Starting at Rs <del className="text-muted">69,999</del> Rs 47,999. Hurry! Offer ends soon.</p>
        </section>
        {/* hero section  */}
        <Hero />
        {/* product section  */}
        <Product />
        {/* Result section  */}
        <Results />
        {/* why choose section  */}
        <Why />
        {/* difference section  */}
        <Difference />
        {/* comparison section  */}
        <Comparison />
        {/* steps section  */}
        <Stetps />
        {/* smilers section  */}
        <Smilers />
        {/* Faqs section  */}
        <Faqs />
      </main>
      {/* footer section  */}
      <Footer />
    </div>
  )
}

export default App
