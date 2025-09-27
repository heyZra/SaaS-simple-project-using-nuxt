import Aos from "aos";
import "aos/dist/aos.css"; // impor CSS AOS

export default defineNuxtPlugin(() => {
  if (process.client) {
    Aos.init({
      duration: 800,
      easing: "ease",
      once: false,
      offset: 120,
    });
  }
});
