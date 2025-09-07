import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "../Style/Hero.css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "../Style/SwiperFeature.css";
import "swiper/css";
import { Autoplay } from "swiper/modules";

const SwiperFeature = () => {
  const slidesData = [
    {
      img: "./assets/hand-icon.svg",
      title: "Access to",
      tagline: " 700M+ Contacts",
    },
    {
      img: "./assets/waterfall-icon.svg",
      title: "One click push ",
      tagline: "to CRM",
    },
    {
      img: "./assets/share-icon.svg",
      title: "Custom Field ",
      tagline: "Mapping",
    },
    {
      img: "./assets/hand-icon.svg",
      title: "Advanced",
      tagline: "Waterfall Enrichment",
    },
    {
      img: "./assets/share-icon.svg",
      title: "Custom Field ",
      tagline: "Mapping",
    },
    {
      img: "./assets/waterfall-icon.svg",
      title: "One click push ",
      tagline: "to CRM",
    },
    {
      img: "./assets/share-icon.svg",
      title: "Custom Field ",
      tagline: "Mapping",
    },
    {
      img: "./assets/waterfall-icon.svg",
      title: "One click push ",
      tagline: "to CRM",
    },
  ];

  const chunkedSlides = [];
  for (let i = 0; i < slidesData.length; i += 4) {
    chunkedSlides.push(slidesData.slice(i, i + 4));
  }

  return (
    <section className="feature-wrapper-top">
      <div className="feature-wrapper container">
        <Swiper
          spaceBetween={10}
          centeredSlides={true}
          slidesPerView={1}
          loop={true}
          speed={8000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          allowTouchMove={false}
          modules={[Autoplay]}
          className="mySwiper"
        >
          {chunkedSlides.map((group, index) => (
            <SwiperSlide key={index}>
              <div className="slide-grid">
                {group.map((app, idx) => (
                  <div key={idx} className="slide-item">
                    <img src={app.img} alt={app.title} className="slide-img" />
                    <p className="slide-name">
                      {app.title} <span className="tagline">{app.tagline}</span>
                    </p>{" "}
                  </div>
                ))}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default SwiperFeature;
