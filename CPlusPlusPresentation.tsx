"use client";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, GraduationCap, MessageCircle } from "lucide-react";

export default function CPlusPlusPresentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const slides = [
    {
      title: "Introduction to C++ Programming",
      subtitle: "Presented by Mohamed Fares - 3rd Year CS Student - Cybersecurity Specialist",
      icon: <GraduationCap className="w-16 h-16 text-primary mx-auto mb-4" />
    },
    {
      title: "Communication",
      content: "Let's connect and share knowledge throughout this course",
      icon: <MessageCircle className="w-16 h-16 text-primary mx-auto mb-4" />
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentSlide(currentSlide + 1);
        setIsTransitioning(false);
      }, 300);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentSlide(currentSlide - 1);
        setIsTransitioning(false);
      }, 300);
    }
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [currentSlide]);

  const slide = slides[currentSlide];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <main className="flex-1 flex items-center justify-center p-8 text-center">
        {slide.icon}
        <h1 className="text-4xl font-bold mb-4">{slide.title}</h1>
        <p className="text-lg">{slide.subtitle || slide.content}</p>
      </main>
      <div className="fixed bottom-0 left-0 right-0 h-2 bg-border">
        <div 
          className="h-full bg-primary transition-all duration-500"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        ></div>
      </div>
    </div>
  );
}
