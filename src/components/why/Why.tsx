import { Swiper, SwiperSlide } from "swiper/react"
import chooseData from "../../data/chooseData"
import styles from "./why.module.css"
import { Autoplay } from "swiper/modules";



const swiperConfig = {
  modules: [Autoplay],
  slidesPerView: 4,
  spaceBetween: 20,
  autoplay: {
    delay: 3000, // 3 seconds
    disableOnInteraction: false,
  },
  loop: true,
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    640: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 3,
    },
    1024: {
      slidesPerView: 4,
    },
  },
};

function Why() {
  return (
    <section className="py-5">
      <div className="container">
        <h2 className="sec-title text-center">Why Whistle?</h2>

        <Swiper {...swiperConfig}>
          {
            chooseData.map(item => (

              <SwiperSlide key={item.id} className={styles.whyCard}>
                <img src={item.img} alt="" className="w-full" />
                <div>
                  <strong>{item.title}</strong>
                  <p className="mt-2 mb-0">{item.description}</p>
                </div>
              </SwiperSlide>
            ))
          }
        </Swiper>
      </div>
    </section>
  )
}
export default Why