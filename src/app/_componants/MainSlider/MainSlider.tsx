"use client";
// import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import img1 from "../../../../public/images/grocery-banner-2.jpeg"
import img2 from "../../../../public/images/grocery-banner.png"
import img4 from "../../../../public/images/slider-image-2.jpeg"
import img6 from "../../../../public/images/slider-2.jpeg"
import Image from "next/image"
import { Autoplay } from 'swiper/modules';



export default function MainSlider() {
  return (
    <>
    
    <div className="container mx-auto w-[80%] flex my-6">
    <div className="w-3/4">
    {/* <img src={img1} alt=""/> */}
    {/* <Image className="w-full h-[400px] object-center"  src={img1} alt="" /> */}
    <Swiper
      spaceBetween={0}
      slidesPerView={1}
      modules={[Autoplay]}
      autoplay ={{
        delay :600
      }}
    
    >
      <SwiperSlide><Image priority className="w-full h-[400px] object-center"  src={img1} alt="" /></SwiperSlide>
      <SwiperSlide><Image  priority className="w-full h-[400px] object-center"  src={img4} alt="" /></SwiperSlide>
      <SwiperSlide><Image priority className="w-full h-[400px] object-center"  src={img6} alt="" /></SwiperSlide>
    
    </Swiper>
    
    </div>
    <div className="w-1/4">
    <Image priority className="w-full h-[200px] object-center"  src={img2} alt="" />
    <Image priority className="w-full h-[200px] object-center"  src={img4} alt="" />
    
    </div>

    </div>
    
    </>
  )
}
