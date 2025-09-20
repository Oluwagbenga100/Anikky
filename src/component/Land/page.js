"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Product from "@/component/Product/page";
import "swiper/css";
import "swiper/css/pagination";

const products = [
  { id: 1, name: "Elegant Hand Chain", img: "/image/ban2.jpg" },
  { id: 3, name: "Gold Anklet", img: "/image/bbb.jpg" },
  { id: 4, name: "Diamond Pendant", img: "/image/ban3.jpg" },
  { id: 5, name: "Premium Gold Wristwatch", img: "/image/chainn.jpg" },
];

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-yellow-50 via-white to-yellow-100 min-h-screen">
      {/* Hero Section with Carousel */}
      <section className="relative w-full">
        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          autoplay={{ delay: 3000 }}
          pagination={{ clickable: true }}
          className="h-[80vh]"
        >
          {products.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="relative h-full w-full">
                <Image
                  src={item.img}
                  alt={item.name}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <h2 className="text-white text-4xl md:text-6xl font-bold drop-shadow-lg">
                    {item.name}
                  </h2>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>





      {/* About Section */}
      <section className="max-w-6xl mx-auto py-16 px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          Timeless Jewelry for Every Occasion
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Discover our carefully crafted collection of hand chains, body chains,
          anklets, pendants, and gold wristwatches — designed to elevate your
          style with a touch of luxury.
        </p>
      </section>
<div>
      <Product />
</div>






     
      {/* Call to Action */}
      <section className="bg-yellow-500 text-white text-center py-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Elevate Your Look Today
        </h2>
        <p className="mb-6">
          Shop our exclusive jewelry pieces and shine wherever you go.
        </p>
        <button className="bg-white text-yellow-600 font-semibold px-6 py-3 rounded-full shadow hover:bg-yellow-100">
          Shop Now
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 text-center py-6">
        <p>© {new Date().getFullYear()} Jeweluxe. All rights reserved.</p>
      </footer>
    </div>
  );
}
