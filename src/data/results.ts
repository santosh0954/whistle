import before2 from "../assets/result-before-2.png"
import after2 from "../assets/result-after-2.png"
import gapBefore from "../assets/gap-before.png"
import gapAfter from "../assets/gap-after.png"
import res3a from "../assets/overbite-after.png"
import res3b from "../assets/overbite-before.png"
import res4a from "../assets/protruding-teeth-after.png"
import res4b from "../assets/protruding-teeth-before.png"


const  resultData = [
  {
    id: 1,
    images: [
      {label: "Before", src: gapBefore},
      {label: "After", src: gapAfter}
    ],
    concern: "Gaps",
    duration: "8 Month"
  },
  {
    id: 2,
    images: [
      {label: "Before", src: before2},
      {label: "After", src: after2}
    ],
    concern: "Crooked Teeth",
    duration: "8 Month"
  },
  {
    id: 3,
    images: [
      {label: "Before", src: res3b},
      {label: "After", src: res3a}
    ],
    concern: "Open Bite",
    duration: "8 Month"
  },
  {
    id: 4,
    images: [
      {label: "Before", src: res4b},
      {label: "After", src: res4a}
    ],
    concern: "Protruding Teeth",
    duration: "8 Month"
  },
  {
    id: 5,
    images: [
      {label: "Before", src: before2},
      {label: "After", src: after2}
    ],
    concern: "Gaps",
    duration: "8 Month"
  },
]
export default resultData;