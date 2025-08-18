'use client'
import React, { useEffect, useState } from 'react';

const ThankYouCard: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!window) return;
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  if (!window) return <p>Loading...</p>;


  const calculateParallax = (intensity: number) => {
    const centerX = window?.innerWidth / 2;
    const centerY = window?.innerHeight / 2;
    const offsetX = (mousePosition.x - centerX) * intensity;
    const offsetY = (mousePosition.y - centerY) * intensity;
    return { x: offsetX, y: offsetY };
  };

  const cardParallax = calculateParallax(0.02);
  const logoParallax = calculateParallax(0.05);
  const bgParallax = calculateParallax(0.01);

  return (
    <div className="min-h-screen bg-white relative overflow-hidden flex items-center justify-center">
      {/* Animated background elements */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          transform: `translate(${bgParallax.x}px, ${bgParallax.y}px)`,
          transition: 'transform 0.1s ease-out'
        }}
      >
        <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-green-400 to-blue-500 rounded-full blur-3xl"></div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full opacity-20 animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Main card */}
      <div
        className={`relative z-10 transition-all duration-300 ease-out ${
          isHovered ? 'scale-105' : 'scale-100'
        }`}
        style={{
          transform: `translate(${cardParallax.x}px, ${cardParallax.y}px) ${
            isHovered ? 'scale(1.05)' : 'scale(1)'
          }`,
          transition: 'all 0.3s ease-out'
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-3xl shadow-2xl p-12 max-w-md mx-auto relative overflow-hidden">
          {/* Card glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl"></div>
          
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-200%] animate-pulse"></div>

          {/* Company logo with parallax */}
          <div
            className="relative z-10 flex justify-center mb-8"
            style={{
              transform: `translate(${logoParallax.x}px, ${logoParallax.y}px)`,
              transition: 'transform 0.1s ease-out'
            }}
          >
           
                  <img
                    src="https://www.skytrekballoon.ng/assets/images/logo.png"
                    alt="Company Logo"
                    className="w-28 object-contain"
                  />

          </div>

          {/* Content */}
          <div className="relative z-10 text-center space-y-6">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-clip-text text-transparent">
                Thank You!
              </h1>
              <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto"></div>
            </div>
            
            <p className="text-gray-600 text-lg leading-relaxed">
              Thank you for confirming your interest. We will contact you soon.
            </p>

            {/* Decorative checkmark */}
            <div className="flex justify-center">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
            </div>
          </div>

          {/* Corner decorations */}
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-blue-500/30 rounded-tr-lg"></div>
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-purple-500/30 rounded-bl-lg"></div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-blue-500/20 rounded-full animate-ping"></div>
      <div className="absolute top-3/4 right-1/4 w-6 h-6 bg-purple-500/20 rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-pink-500/20 rounded-full animate-bounce"></div>
    </div>
  );
};

export default ThankYouCard;