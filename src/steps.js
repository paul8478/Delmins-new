/* How to make it: heading (two lines), short name for the bar, text and picture of each step.
   To use a photo instead of a drawing, put a square one in ./assets and import it here. */
import s1 from "./assets/step1.webp";
import s2 from "./assets/step2.webp";
import s3 from "./assets/step3.webp";
import s4 from "./assets/step4.webp";

export const steps = [
  { img: s1, alt: "Bowl of soft white peas", title: ["1. Prepare the", "White Peas"], label: ["Prepare the", "White Peas"],
    text: "Add boiling water to the white peas, mix well, cover for 10 minutes, and let them cool." },
  { img: s2, alt: "Bowl of green flavoured pani with mint", title: ["2. Prepare the", "Flavoured Pani"], label: ["Prepare the", "Flavoured Pani"],
    text: "Mix the Pani Masala and Mint Masala with cold water, stir well, and leave covered for 10 minutes." },
  { img: s3, alt: "Plate of crisp puris with a small opening on top", title: ["3. Get the", "Puris Ready"], label: ["Get the", "Puris Ready"],
    text: "Microwave the puris for extra crispiness and gently make a small opening on top." },
  { img: s4, alt: "Puris filled with white peas and pani", title: ["4. Fill &", "Enjoy"], label: ["Fill &", "Enjoy"],
    text: "Fill each puri with prepared white peas and flavoured pani. Enjoy the authentic street-style taste!" },
];
