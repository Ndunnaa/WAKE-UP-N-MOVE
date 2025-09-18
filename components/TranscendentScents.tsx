// app/components/TranscendentScents.tsx or similar path

'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

const images = [
  '/img1.jpg', // Replace with real image paths
  '/img2.jpg',
  '/img3.jpg',
];

const TranscendentScents = () => {
  return (
    <div className="w-full h-[100vh] relative overflow-hidden">

      {/* 📱 Mobile: Swiper Slider */}
      <div className="block lg:hidden h-full w-full">
        <Swiper spaceBetween={0} slidesPerView={1} loop autoplay>
          {images.map((src, index) => (
            <SwiperSlide key={index}>
              <div
                className="h-screen w-full bg-cover bg-center"
                style={{ backgroundImage: `url(${src})` }}
              >
                <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-4">
                  <h2 className="text-2xl font-bold text-white tracking-widest mb-4">
                    TRANSCENDENT SCENTS
                  </h2>
                  <p className="text-white max-w-md text-sm">
                    We collaborated with top global fragrance houses Firmenich and Robertet to develop a parfum collection that transcends traditional gender and age barriers...
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* 🖥️ Desktop: 3-Pane Split with Overlay Text */}
      <div className="hidden lg:flex h-full w-full">
        {images.map((src, index) => (
          <div
            key={index}
            className="w-1/3 h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}

        {/* Overlay Text Centered */}
        <div className="absolute inset-0 flex justify-center items-center text-center px-8">
          <div className="max-w-xl text-white">
            <h2 className="text-4xl font-bold tracking-widest mb-6">
              TRANSCENDENT SCENTS
            </h2>
            <p className="text-white text-md leading-relaxed">
              We collaborated with top global fragrance houses Firmenich and Robertet to develop a parfum collection that transcends traditional gender and age barriers, providing everyone the freedom to express each facet of themselves through memory-evoking scents. By banning over 1,300 ingredients, meeting strict third-party standards for safety, and responsibly sourcing all premium ingredients, Arabella reflects Bella’s dedication to making an exceptional product that promotes self-confidence and a healthy daily ritual for all.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TranscendentScents;
