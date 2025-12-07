import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

const slides = [
  {
    title: "Secure Signup/Login",
    description: "Protect your account with secure authentication and JWT.",
    icon: "🔐"
  },
  {
    title: "CRUD Expenses",
    description: "Add, edit, delete, and track all your expenses easily.",
    icon: "💰"
  },
  {
    title: "Filter & Search",
    description: "Filter transactions by category/date and search by name or description.",
    icon: "🔍"
  },
  {
    title: "Visual Analytics",
    description: "See your spending patterns with charts and trends.",
    icon: "📊"
  },
  {
    title: "Onboarding Carousel",
    description: "Swipe through to learn about app features.",
    icon: "🎠"
  },
];

export default function OnboardingCarousel() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: true,
  };

  return (
    <div className="mt-6 bg-white/10 p-4 rounded-xl">
      <Slider {...settings}>
        {slides.map((slide, idx) => (
          <div key={idx} className="flex flex-col items-center text-center p-6">
            <div className="text-5xl mb-4">{slide.icon}</div>
            <h3 className="text-xl font-bold mb-2">{slide.title}</h3>
            <p className="text-gray-300">{slide.description}</p>
          </div>
        ))}
      </Slider>
    </div>
  );
}
