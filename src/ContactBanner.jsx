import FoodBanner from "./FoodBanner.jsx";
import bowl from "./assets/pani-bowl.webp";
import green from "./assets/bubble-green.svg";
import red from "./assets/bubble-red.svg";
import p1 from "./assets/puri-cut1.webp";
import p2 from "./assets/puri-cut2.webp";
import p3 from "./assets/puri-cut3.webp";
import p5 from "./assets/puri-cut5.webp";

/* see FoodBanner.jsx for what the numbers mean */
const FOOD = [
  [bowl, 36, 27, 34, 26, 0], [green, 8, 4, 33, 70, -6], [red, 66, -4, 31, 90, 7],
  [p1, 14, 68, 15, 60, -8], [p2, 67, 64, 16, 104, 10], [p3, 48, 3, 11.5, 46, 14], [p5, 89, 58, 11, 56, -12],
];

export default function ContactBanner() {
  return <FoodBanner label="CONTACT US" title="Let's talk snacks" text="Questions, feedback or a wholesale enquiry? Write to us." food={FOOD} area={41} shape={1.95} />;
}
