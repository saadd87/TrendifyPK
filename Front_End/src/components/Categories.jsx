import React from 'react';

import Electronics from "../assets/electronics.jpg";
import HomeandLiving from "../assets/home and living.jpg";
import BeautyHealth from "../assets/beauty and health.jpg";
import SportsandOutdoors from "../assets/sports and outdoors.jpg";
import Gaming from "../assets/gaming.jpg";
import Other from "../assets/others.jpg";
const categories = [
  {
    name: "Women's Fashion",
    image: "https://images.unsplash.com/photo-1589465885857-44edb59bbff2?auto=format&fit=crop&q=80"
  },
  {
    name: "Men's Collection",
    image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&q=80"
  },
  {
    name: "Wedding Collection",
    image: "https://images.unsplash.com/photo-1620503374956-c942862f0372?auto=format&fit=crop&q=80"
  },
  {
    name: "Electronics",
    image: Electronics,
  },
  {
    name: "Home & Living",
    image: HomeandLiving,
  },
  {
    name: "Beauty & Health",
    image: BeautyHealth,
  },
  {
    name: "Sports & Outdoors",
    image: SportsandOutdoors,
  },
  {
    name: "Gaming",
    image: Gaming,
  },
  {
    name: "Other",
    image: Other,
  }
];

export default function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Shop by Category</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div key={category.name} className="relative group cursor-pointer overflow-hidden rounded-lg">
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
              <h3 className="text-white text-2xl font-bold p-6">{category.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}