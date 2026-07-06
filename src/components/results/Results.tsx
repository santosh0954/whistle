import { Swiper, SwiperSlide } from "swiper/react";

import styles from "./results.module.css";
import resultData from "../../data/results";
import { Autoplay } from "swiper/modules";

const swiperConfig = {
  modules: [Autoplay],
  spaceBetween: 10,
  slidesPerView: 4,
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
      slidesPerView: 4,
    },
  },
};

function Results() {
  return (
    <section className="py-5">
      <h2 className="sec-title text-center">Results You’ll Love</h2>
      <Swiper {...swiperConfig} className="container">
        {resultData.map((item) => (
          <SwiperSlide key={item.id} className={styles.resultCard}>
            <div className={styles.imgs}>
              <div>
                <img src={item.images[0].src} alt="Before" />
                <p className="my-0">{item.images[0].label}</p>
              </div>
              <div>
                <img src={item.images[1].src} alt="After" />
                <p className="my-0">{item.images[1].label}</p>
              </div>
            </div>
            <table>
              <tbody>
                <tr>
                  <td>Concern</td>
                  <td>{item.concern}</td>
                </tr>
                <tr>
                  <td>Treatment Duration</td>
                  <td>{item.duration}</td>
                </tr>
              </tbody>
            </table>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
export default Results;
