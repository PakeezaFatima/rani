// src/app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-100 to-white text-center px-6">
      
      {/* Gym Banner Image */}
      <div className="relative w-full max-w-3xl h-64 mb-8">
        <Image
          src="/gym-banner.jpg" // apni image ko public/gym-banner.jpg me daalna
          alt="Gym Banner"
          fill
          className="object-cover rounded-2xl shadow-lg"
        />
      </div>

      {/* Title */}
      <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
        Welcome to Power Gym
      </h1>

      {/* Subtitle */}
      <p className="text-lg text-gray-600 max-w-2xl mb-8">
        Achieve your fitness goals with our modern equipment, expert trainers, 
        and motivating environment. Your journey to strength and health starts here!
      </p>

      {/* CTA Button */}
      <a
        href="#join"
        className="px-6 py-3 bg-blue-600 text-white rounded-full shadow-md hover:bg-blue-700 transition"
      >
        Join Now
      </a>
    </main>
  );
}
