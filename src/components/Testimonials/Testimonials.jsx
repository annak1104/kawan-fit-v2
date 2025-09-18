import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { useRef, useState } from "react";
import rainbowL from "../../assets/r1.webp";
import rainbowR from "../../assets/r2.webp";

import arrowLeft from "../../assets/arrow-left.png";
import arrowRight from "../../assets/arrow-right.png";
import money from "../../assets/rewards-img.webp";
import "../CommentsSection/big-slider.css";

const testimonials = [
  {
    name: "Rina, 27",
    text: "Dulu saya pikir nggak punya waktu atau uang buat masak makanan sehat. Dengan Fitcoach, saya bisa masak menu bergizi hanya dalam 10 menit. Badan terasa lebih bugar, dan biaya kursus saya bahkan tertutup hanya dengan berbagi ke teman-teman. Benar-benar worth it!",
  },
  {
    name: "Andi, 32",
    text: "Kursus di Telegram ini ternyata super praktis. Tipsnya gampang diikuti, porsinya pas, dan energi saya meningkat. Sekarang saya lebih semangat setiap hari, baik di kantor maupun saat olahraga.",
  },
  {
    name: "Sari, 24",
    text: "Dulu saya selalu ngemil tiap kali bosan dan berat badan terus naik. Setelah ikut Fitcoach, saya belajar mengendalikan craving dan menyiapkan makanan sehat sendiri. Sekarang nafsu makan lebih terkontrol, badan terasa lebih ringan, dan yang paling seru, teman-teman saya juga ikutan, jadi kita bareng-bareng menjalani ini!",
  },
  {
    name: "Dimas, 30",
    text: "Yang paling saya suka dari Fitcoach adalah kesederhanaannya. Nggak perlu pusing hitung kalori, cukup ikuti panduan. Saya jadi lebih percaya diri, dan keluarga saya juga ikut merasakan manfaatnya karena saya masak lebih sehat di rumah.",
  },
  {
    name: "Ayu, 34",
    text: "Saya nggak pernah nyangka bisa belajar banyak tentang cara kerja tubuh saya lewat Telegram. Materinya mudah diikuti, bahkan ketika lagi sibuk. Plus, ada bonus ekstra setiap kali teman ikutan juga!",
  },
];

export default function CommentsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);

  return (
    <section
      className="w-full mx-auto rounded-3xl px-6 py-12 relative overflow-hidden"
      style={{
        backgroundImage: `url(${rainbowL}), url(${rainbowR})`,
        backgroundRepeat: "no-repeat, no-repeat",
        backgroundPosition: "14% 48%, 95% 86%",
        backgroundSize: "67% auto, 27% auto",
      }}
    >
      <section className="px-6 pb-12 flex flex-col items-center">
        <img src={money} alt="App screenshots" className="w-[198px]" />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-[65%_35%] lg:gap-16 gap-8 items-center relative z-10">
        {/* Права колонка (desktop кнопки) */}
        <div className="flex flex-col justify-between h-auto lg:w-[374px] w-[300px] lg:h-[288px] order-1 lg:order-2">
          <h3 className="text-[32px] font-bold m-auto text-center text-[#454545]">
            Kata mereka yang sudah coba
          </h3>
          <div className="hidden lg:flex gap-14 mt-6 lg:mt-0 self-end">
            <button
              className="custom-swiper-button-prev lg:w-14 w-11 lg:h-14 h-11 cursor-pointer rounded-full flex justify-center items-center"
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <img src={arrowLeft} alt="Prev" className="w-5 h-8" />
            </button>
            <button
              className="custom-swiper-button-next lg:w-14 w-11 lg:h-14 h-11 cursor-pointer rounded-full flex justify-center items-center"
              onClick={() => swiperRef.current?.slideNext()}
            >
              <img src={arrowRight} alt="Next" className="w-5 h-8" />
            </button>
          </div>
        </div>

        {/* Ліва колонка (слайдер з мобільними кнопками) */}
        <div className="order-2 lg:order-1 relative z-10">
          <div className="relative w-full">
            <Swiper
              spaceBetween={10}
              slidesPerView={3}
              loop={true}
              pagination={{ clickable: true }}
              navigation={{
                prevEl: ".custom-swiper-button-prev",
                nextEl: ".custom-swiper-button-next",
              }}
              modules={[Navigation, Pagination]}
              centeredSlides={false}
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
              breakpoints={{
                0: { slidesPerView: 1, centeredSlides: true },
                1024: { slidesPerView: 3, centeredSlides: false },
              }}
              className="w-full"
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
                setActiveIndex(swiper.realIndex);
              }}
            >
              {testimonials.map((testimonial, index) => (
                <SwiperSlide key={index} className="flex justify-center">
                  <div className="flex flex-col justify-center p-6 rounded-2xl w-[288px] sm:w-[328px] h-[380px] relative bg-white text-[#404040] shadow-lg">
                    <h4 className="font-bold text-left text-[#FF7E05] text-2xl">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-left mt-3">“{testimonial.text}”</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Мобільні кнопки */}
            <button
              className="custom-swiper-button-prev absolute top-1/2 -translate-y-1/2 -left-2 lg:hidden z-20"
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <img src={arrowLeft} alt="Prev" className="w-5 h-8" />
            </button>
            <button
              className="custom-swiper-button-next absolute top-1/2 -translate-y-1/2 -right-2 lg:hidden z-20"
              onClick={() => swiperRef.current?.slideNext()}
            >
              <img src={arrowRight} alt="Next" className="w-5 h-8" />
            </button>
          </div>
        </div>
      </div>

      <p className="text-black text-xs text-center mt-8 m-auto w-46">
        Pernyataan hukum: Hasil dapat bervariasi tergantung pada usaha masing-masing dan faktor lainnya.
      </p>
      <p className="text-[#FF7E05] text-center m-auto text-xl w-72 mt-7">
        Dari pemula jadi jago masak sehat yang cocok dengan gayamu, cukup dalam satu sore!
      </p>
    </section>
  );
}
