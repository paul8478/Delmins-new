import FoodBanner from "./FoodBanner.jsx";
import bowl from "./assets/pani-bowl.webp";
import peas from "./assets/ing-peas-base.webp";
import peasFront from "./assets/ing-peas-front.webp";
import p1 from "./assets/puri-cut1.webp";
import p2 from "./assets/puri-cut2.webp";
import p3 from "./assets/puri-cut3.webp";
import p4 from "./assets/puri-cut4.webp";
import p5 from "./assets/puri-cut5.webp";

/* see FoodBanner.jsx for what the numbers mean */
const FOOD = [
  [peas, 59, 9, 39, 26, 0], [peasFront, 59, 9, 39, 34, 0], [bowl, 28, -3, 29, 44, 0],
  [p1, 11, 50, 12.5, 80, -8], [p3, 17.5, 6, 9.5, 58, 14], [p4, 5, 14, 7.5, 38, 0], [p2, 52, 60, 13, 104, 10], [p5, 91, 2, 9, 70, -12],
];

export default function BlogBanner() {
  return <FoodBanner label="THE DELMINS BLOG" title="Snack stories" food={FOOD} />;
}
