"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutPage() {
  // 🎥 Timeline data
  const timeline = [
    { year: "2016", text: "Launched Training Programs with the vision to transform fitness." },
    { year: "2019", text: "Expanded to online coaching, Fitness & Fashion modeling." },
    { year: "2020", text: "Partnered with major brands like Snipes and Nikes." },
    { year: "2021", text: "Introduced Brand WUNM." },
    { year: "2022", text: "Introduced holistic programs: fitness, nutrition, wellness." },
    { year: "2024", text: "Launched the WUNMOVEment for personalized coaching, major growth% in client success and brand outreach ." },
    { year: "2025", text: "Building a global community of transformative 'MOVERS',Brand partnerships and Collaborations." },
  ]

  // 📊 Dynamic counters
  const counters = [
    { label: "Clients Trained", value: "+500" },
    { label: "Programs Designed", value: 5 },
    { label: "Years Experience", value: 10},
    { label: "Success Stories", value: ~200 },
  ];

  const [counts, setCounts] = useState(counters.map(() => 0));

  useEffect(() => {
    counters.forEach((counter, i) => {
      let start = 0;
      const step = Math.ceil(Number(counter.value) / 100);
      const interval = setInterval(() => {
        start += step;
        if (start >= Number(counter.value)) {
          start = Number(counter.value);
          clearInterval(interval);
        }
        setCounts((prev) => {
          const newCounts = [...prev];
          newCounts[i] = start;
          return newCounts;
        });
      }, 20);
    });
  }, []);

  // 💬 Testimonials carousel
  const testimonials = [
    {
      quote:
        "Kwesi’s program completely transformed my lifestyle and mindset. Improved my endurance and strength,I feel stronger, healthier, and more confident.",
      name: "Michael Johnson",
      role: "Athlete",
      image: "/placeholder.svg?height=60&width=60",
    },
    {
      quote:
        "The personalized training and nutrition guidance made all the difference. WUNM is life-changing!",
      name: "Mercy ng'uni",
      role: "Student",
    
    },
    {
      quote:
        "I never believed I could reach this level of fitness and strength. Kwesi really pushes you to your best version.",
      name: "James Lee",
      role: "Entrepreneur",
      image: "/placeholder.svg?height=60&width=60",
    },
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const nextTestimonial = () =>
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () =>
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );

  return (
    <div className="bg-black text-white">
      {/* 🎥 Video Intro */}
      <section className="relative w-full h-[70vh]">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/videos/fitness-intro.mp4" // replace with your video file
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-5xl font-bold">Welcome to WUNM</h1>
        </div>
      </section>

      {/* 📜 Timeline of Growth */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Journey of Growth
        </h2>
        <div className="space-y-8 border-l border-white ,pl-6">
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              className="relative"
            >
              <div className="absolute -left-3 top-1 w-6 h-6 rounded-full bg-white border-4 border-black"></div>
              <h3 className="text-xl font-semibold">{item.year}</h3>
              <p className="text-white">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 📊 Dynamic Counters */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {counters.map((counter, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <h3 className="text-4xl font-bold text-red-600">
                {counts[i]}
              </h3>
              <p className="text-black">{counter.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

     {/* 👤 Founder Section */}
      <section className="py-16 px-6 max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div className="relative w-full h-80">
          <Image
            src="/images/kwesi-blay.jpg" // replace with real image
            alt="Kwesi Blay"
            fill
            className="object-cover rounded-2xl"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-4">Meet Our Founder</h2>
          <p className="text-white leading-relaxed">
            Kwesi Blay, the visionary behind <span className="text-red-600">WUNM</span>,
            built his brand with a mission to empower people worldwide through
            fitness, discipline, and holistic well-being. His relentless passion
            drives our programs and partnerships today, inspiring people to MOVE more. To be part of this movement: WAKE UP AND MOVE? GO BIG OR GO HOME!
          </p>
        </div>
      </section>

      {/* 🌍 Brands Worked With */}
      <section className="py-16 bg-gray-900 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Brands We’ve Worked With</h2>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
          {/* International */}
          <Image src="/logos/nike.png" alt="Nike" width={150} height={80} className="mx-auto" />
          <Image src="/logos/snipes.png" alt="Snipes" width={150} height={80} className="mx-auto" />
          {/* Local */}
          <Image src="/logos/urbodygoal.png" alt="Urbodygoal" width={150} height={80} className="mx-auto" />
          <Image src="/logos/marsha.png" alt="Marsha" width={150} height={80} className="mx-auto" />
          <Image src="/logos/retro.png" alt="Retro Health & Fitness" width={150} height={80} className="mx-auto" />
        </div>
      </section>

      {/* 🏋🏾 Official Gym Partnership */}
      <section className="py-16 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Our Official Gym Partnership</h2>
        <div className="relative w-full h-64 mb-6">
          <Image
            src="/images/retro-gym.jpg" // replace with real gym image
            alt="Retro Health & Fitness"
            fill
            className="object-cover rounded-2xl"
          />
        </div>
        <p className="text-gray-400 max-w-3xl mx-auto">
          WUNM is proud to be in partnership with{" "}
          <span className="text-red-600">Retro Health & Fitness</span>. Together,
          we’re creating a premier space where fitness meets community, offering
          members premium-level training and transformative experiences.
        </p>
      </section>

       {/* 💬 Testimonial Carousel */}
      <section className="py-16 px-6 max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10">What Our Clients Say</h2>
        <div className="relative">
          <motion.div
            key={currentTestimonial}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.5 }}
            className="p-6 bg-black rounded-2xl shadow-lg"
          >
            <div className="flex justify-center mb-4">
              <Image
                src={testimonials[currentTestimonial].image ?? "/placeholder.svg?height=60&width=60"}
                alt={testimonials[currentTestimonial].name}
                width={60}
                height={60}
                className="rounded-full"
              />
            </div>
            <p className="italic mb-4">“{testimonials[currentTestimonial].quote}”</p>
            <div className="font-semibold">{testimonials[currentTestimonial].name}</div>
            <div className="text-sm text-white">{testimonials[currentTestimonial].role}</div>
          </motion.div>

          {/* Controls */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </section>
    </div>
  );
}