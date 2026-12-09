"use client";

import { Button } from "@/components/ui/button";
import {
  Play,
  Users,
  Trophy,
  Sparkles,
  Video,
  Bell,
  ChevronRight,
  Crown,
} from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // 6 Meeting Links - All with different color gradients
  const meetingLinks = [
    {
      href: "https://meet.google.com/isn-hyzm-bdk",
      icon: Video,
      label: "TCA MEETING",
      bg: "from-blue-600 to-indigo-700",
    },
    {
      href: "https://meet.jit.si/TelanganaChessAcademy",
      icon: Play,
      label: "START CALL",
      bg: "from-cyan-500 to-teal-600",
    },
    {
      href: "https://meet.google.com/nhx-mfzc-fsi",
      icon: Play,
      label: "GOOGLE MEET",
      bg: "from-orange-500 to-amber-600",
    },
    {
      href: "https://meet.google.com/azx-brjh-ccv",
      icon: Sparkles,
      label: "HCI MEETING",
      bg: "from-emerald-600 to-green-700",
    },
    {
      href: "https://meet.google.com/mwk-zhcq-fts",
      icon: Bell,
      label: "BCA MEETING",
      bg: "from-rose-500 to-pink-600",
    },
    {
      href: "https://meet.google.com/aoq-xcnz-mwx",
      icon: Bell,
      label: "COACH NARESH",
      bg: "from-indigo-600 to-purple-700",
    },
  ];

  const carouselImages = [
    "/slider1.jpg",
    "/slider3.jpg",
    "/hero-5.jpg",
    "/hero.jpeg",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [carouselImages.length]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-slate-50 md:pt-20 pt-30"
    >
      {/* Background mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(99, 102, 241, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(236, 72, 153, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.05) 0%, transparent 50%)`,
          }}
        />
      </div>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 bg-white px-3 py-2 rounded-full shadow-lg border-2 border-purple-100 animate-bounce-slow">
              <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center">
                <Crown className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-emerald-600"> +91 98 64 64 64 81</span>
              <Sparkles className="w-5 h-5 text-yellow-500" />
            </div>

            {/* Title - Telangana Chess School */}
            <h1 className="text-xl sm:text4xl lg:text-4xl font-black leading-tight tracking-tight">
              TELANGANA CHESS {" "}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
                SCHOOL
              </span>
            </h1>

            {/* Primary CTA Buttons - Different Colors */}
            <div className="flex flex-col sm:flex-row gap-4 relative z-20">
              {/* Button 1: Deep Red */}
              <Link href="https://www.telanganachessacademy.com/events" target="_blank">
                <Button
                  size="lg"
                  className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-7 rounded-2xl shadow-xl transition-all duration-300 text-lg group w-full sm:w-auto"
                >
                  <Trophy className="w-5 h-5 mr-2" />
                  EVENTS & TOURNAMENTS
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>

              {/* Button 2: Deep Violet/Indigo Gradient */}
              <Link href="https://tcsonline.telanganachessschool.com" target="_blank">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-violet-700 to-fuchsia-700 hover:opacity-90 text-white font-bold px-8 py-7 rounded-2xl shadow-2xl transition-all duration-300 text-lg group animate-pulse-glow w-full sm:w-auto"
                >
                  <Users className="w-5 h-5 mr-2" />
                  ONLINE COACHING
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>
            </div>

            {/* 6 Meeting Links Grid */}
            <div className="space-y-3 relative z-30">
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest ml-1">Quick Connect</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {meetingLinks.map((link, idx) => (
                  <Link key={idx} href={link.href} target="_blank">
                    <div
                      className={`relative overflow-hidden bg-gradient-to-br ${link.bg} p-4 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 active:scale-95 cursor-pointer group`}
                    >
                      <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-colors" />
                      <div className="relative flex items-center gap-2 text-white">
                        <link.icon className="w-5 h-5" />
                        <span className="font-bold text-xs uppercase tracking-wider">
                          {link.label}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Carousel */}
          <div className="relative h-80 sm:h-[450px] lg:h-[550px] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
            <div className="relative w-full h-full">
              {carouselImages.map((src, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    currentSlide === idx ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={src}
                    alt="Academy Highlight"
                    fill
                    className="object-cover"
                    priority={idx === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
              ))}
            </div>
            
            {/* Indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {carouselImages.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-1.5 rounded-full transition-all duration-300 ${currentSlide === idx ? "w-8 bg-white" : "w-2 bg-white/50"}`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        @keyframes bounce-s22 {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-s22 3s ease-in-out infinite;
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 10px 30px -5px rgba(139, 92, 246, 0.4); }
          50% { box-shadow: 0 15px 45px -5px rgba(139, 92, 246, 0.6); }
        }
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
