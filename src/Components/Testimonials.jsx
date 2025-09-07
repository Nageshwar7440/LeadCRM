import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "../Style/Testimonials.css";
import { icon } from "@fortawesome/fontawesome-svg-core";

const testimonials = [
  {
    id: 1,
    text: "Reliable Data Sync! I’ve only had to refresh the extension a couple of times. The multi-contact enrichment is still a huge plus, and support is very responsive.",
    name: "David Fincher",
    role: "On Capterra",
    avatar: "./assets/David.svg",
    icons:"./assets/playstore1.svg ",
    rating: 5,
  },
  {
    id: 2,
    text: "My experience with LeadCRM has been excellent. It has streamlined my workflow, improved lead tracking, and made follow-ups more efficient. Highly recommend it for reliable lead management!",
    name: "Lillian Williams",
    role: "On Capterra",
    avatar: "./assets/Lilliyan.svg",
    icons:"./assets/playstore1.svg",
    rating: 5,
  },
  {
    id: 3,
    text: "Reliable Data Sync! I’ve only had to refresh the extension a couple of times. The multi-contact enrichment is still a huge plus, and support is very responsive.",
    name: "Michael",
    role: "On Capterra",
    avatar: "./assets/Micheal.svg",
    icons:"./assets/playstore1.svg",
    rating: 4,
  },
   {
    id: 4,
    text: "Reliable Data Sync! I’ve only had to refresh the extension a couple of times. The multi-contact enrichment is still a huge plus, and support is very responsive.",
    name: "Michael",
    role: "On Capterra",
    avatar: "./assets/Micheal.svg",
    icons:"./assets/playstore1.svg",
    rating: 4,
  },
];

const Testimonials = () => {
  return (
    <section className=" testimonials container">
         
       <div className="testimonials-header">
          <h2>
            What people are saying about <span>LeadCRM</span>
          </h2>
          <div className="nav-buttons">
            <div className="swiper-button-prev"></div>
            <div className="swiper-button-next"></div>
          </div>
        </div>

      <Swiper
        modules={[Navigation]}
     navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {testimonials.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="testimonial-card">
              <p className="testimonial-text">“{item.text}”</p>

              <div className="testimonial-rating">
                  <img src={item.icons} alt={item.name} />
                {"★".repeat(item.rating)}{"☆".repeat(5 - item.rating)}
              </div>
                   
              <div className="testimonial-user">
                <img src={item.avatar} alt={item.name} />
                <div>
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
   
    </section>
  );
};

export default Testimonials;
