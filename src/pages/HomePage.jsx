import React from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-indigo-600 text-white py-20">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Discover the world with curated day tours
            </h1>
            <p className="mb-6 text-lg">
              Hand-picked experiences — city tours, skip-the-line access, cruises, and more.
            </p>
            <div className="space-x-4">
              <Link
                to="/tours"
                className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold"
              >
                Browse Tours
              </Link>
              <Link
                to="/destinations"
                className="border border-white px-6 py-3 rounded-lg font-semibold"
              >
                Explore Destinations
              </Link>
            </div>
          </div>
          <div className="flex-1 mt-10 md:mt-0">
            <img
              src="https://images.pexels.com/photos/46148/aircraft-jet-landing-cloud-46148.jpeg"
              alt="Travel"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8">Popular Destinations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white shadow-md rounded-lg overflow-hidden">
              <img
                src="https://res.cloudinary.com/dtljonz0f/image/upload/c_auto,ar_4:3,w_3840,g_auto/f_auto/q_auto/v1/shutterstock_329662223_ss_non-editorial_3_csm8lw?_a=BAVAZGE70"
                alt="New York"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg">New York</h3>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-lg overflow-hidden">
              <img
                src="https://media.istockphoto.com/id/1195743934/vector/cute-panda-character-vector-design.jpg?s=1024x1024&w=is&k=20&c=LcrwcA-leFBr3XwDgyf0DT2KpPHa1ahvi558dZfhbg8="
                alt="London"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg">London</h3>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1533929736458-ca588d08c8be?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Paris"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg">Paris</h3>
              </div>
            </div>

            <div className="bg-white shadow-md rounded-lg overflow-hidden">
              <img
                src="https://plus.unsplash.com/premium_photo-1661963265512-73e8d1053b9a?q=80&w=2055&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Rome"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg">Rome</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
