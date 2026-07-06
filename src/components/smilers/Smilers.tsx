import { Swiper, SwiperSlide } from "swiper/react"
import styles from "./smilers.module.css"
import smilersData from "../../data/smilersData";


import { Autoplay } from "swiper/modules";

const swiperConfig = {
  modules: [Autoplay],
  spaceBetween: 10,
  autoplay: {
    delay: 3000, // 3 seconds
    disableOnInteraction: false,
  },
  loop: true,
  breakpoints: {
    // Mobile
    0: {
      slidesPerView: 1,
    },

    // Small tablets
    640: {
      slidesPerView: 2,
    },

    // Tablets
    768: {
      slidesPerView: 3,
    },

    // Laptops
    1024: {
      slidesPerView: 4,
    },

    // Large screens
    1280: {
      slidesPerView: 5,
    },
  }
};

function Smilers() {
  return (
    <section className="container py-5">
      <h2 className="sec-title text-center">Happy Smilers!</h2>

      <Swiper {...swiperConfig} >
        {smilersData.map(item => (
          <SwiperSlide key={item.id} className={styles.sliderCard}>
            <img src="logo.png" alt="" className={styles.logoPic} />
            <img src={item.img} alt="" className={styles.profilePic} />
            <p className="my-0">HAPPY-MONIALS <br /> <small className="text-white-50">by Whistle</small></p>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
export default Smilers