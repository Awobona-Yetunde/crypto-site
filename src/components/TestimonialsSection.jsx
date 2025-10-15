
"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css/bundle";

const TestimonialsSection = () => {
  const testimonials = [
    {
      text: "This platform has revolutionized how I manage my finances—secure, intuitive, and incredibly efficient!",
      name: "Sarah Johnson",
    },
    {
      text: "Outstanding support and features that truly deliver. I've seen real growth since switching over.",
      name: "Mike Chen",
    },
    {
      text: "The community aspect is a game-changer. Highly recommend for anyone serious about their goals.",
      name: "Emily Rodriguez",
    },
    {
      text: "Fast, reliable, and packed with tools that make a difference. Five stars all the way!",
      name: "David Patel",
    },
  ];

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-left mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
            What Our Users Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            Hear from real people who've transformed their experience with our
            platform. Join thousands of satisfied users today.
          </p>
        </div>

        {/* Auto-playing Swiper */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          autoplay={{
            delay: 3000, 
            disableOnInteraction: false, 
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
          className="max-w-4xl"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index} className="w-auto">
              <div className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center h-full">
                <blockquote className="text-gray-700 mb-4 italic font-medium">
                  &ldquo;{testimonial.text}&rdquo;
                </blockquote>
                <div className="font-semibold text-gray-900">
                  - {testimonial.name}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialsSection;
