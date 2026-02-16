"use client";

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import { Category } from '@/types/product.type';
import Image from "next/image";


export default function CategoriesSwipper({ categories } : {categories : Category[]}) {
  return <>
    <div className="container w-[80%] mx-auto">
      <p className='bg-amber-100  font-semibold text-xl'>Shop Popular Categories</p>
         <Swiper
      spaceBetween={0}
      slidesPerView={7}
      modules={[Autoplay]}
      autoplay ={{
        delay :600
      }}
      
    >
        {categories.map((categ : Category)=>{
            return  <SwiperSlide key={categ._id}> 
            
                <Image width={600} height={600} src={categ.image} className='w-full h-[150px] object-cover' alt=''/>
                <p className='bg-amber-100 line-clamp-1'>{categ.name}</p>


            </SwiperSlide>


        })}
      
    </Swiper>
    </div>
  
  
  </>
}
