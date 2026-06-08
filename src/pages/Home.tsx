import React, { useState } from 'react';

// Inline mock data reflecting typical computer store listings
const CATEGORIES = [
  'Laptops & Notebooks', 'Custom PC / DIY', 'Graphic Cards (VGA)', 
  'CPUs / Processors', 'Motherboards', 'RAM (Memory)', 
  'Storage (SSD/HDD)', 'Power Supply (PSU)', 'PC Cases', 
  'Gaming Monitors', 'Keyboards & Mice', 'Audio & Headset'
];

const BRANDS = ['ASUS', 'ROG', 'MSI', 'Razer', 'Logitech', 'Corsair', 'Gigabyte', 'Intel', 'AMD'];

const PRODUCTS = [
  {
    id: 1,
    name: 'Razer Blade 14 OLED Gaming Laptop',
    tag: 'New Arrival',
    price: 2399,
    originalPrice: 2499,
    specs: [
      'AMD Ryzen™ AI 9 365 (10C/20T)',
      '32GB LPDDR5X | 1TB PCIe 4.0 NVMe',
      '14-Inch WQXGA+ OLED 120Hz',
      'NVIDIA® GeForce RTX™ 5070 8GB GDDR7'
    ],
    freebies: ['Gaming Backpack', 'Razer Gaming Mouse', 'Mouse Pad', 'Cleaning Kit'],
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 2,
    name: 'ASUS ROG Strix G16 Gaming Laptop',
    tag: 'Special Discount',
    price: 1799,
    originalPrice: 1899,
    specs: [
      'Intel® Core™ Ultra 9 285H 5.4GHz',
      '16GB DDR5 5600MHz | 1TB M.2 NVMe',
      '16-Inch 2.5K ROG Nebula 240Hz',
      'NVIDIA® GeForce RTX™ 5060 8GB'
    ],
    freebies: ['ROG Backpack', 'ROG Impact Mouse', 'Mouse Pad'],
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 3,
    name: 'ASUS Vivobook Go 15 OLED',
    tag: 'Featured',
    price: 699,
    originalPrice: 749,
    specs: [
      'AMD Ryzen™ 5 7520U Processor',
      '16GB LPDDR5 on board',
      '512GB M.2 NVMe™ PCIe® 3.0 SSD',
      '15.6-inch FHD OLED Display'
    ],
    freebies: ['Asus Backpack', 'Wireless Mouse', 'Mouse Pad'],
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 4,
    name: 'Custom PC Build - Core i5 Elite',
    tag: 'Featured',
    price: 725,
    originalPrice: 799,
    specs: [
      'Intel Core i5-12400F Max 4.4GHz',
      'Gigabyte H610M Motherboard',
      '16GB DDR4 3200MHz Gaming RAM',
      '512GB NVMe SSD | 550W AZZA PSU'
    ],
    freebies: ['RGB Mouse Pad', 'Gaming Headset'],
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=500&q=80'
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroBanners = [
    {
      title: "PEAK GAMING PERFORMANCE",
      subtitle: "Discover Latest Generation RTX 50-Series Laptops",
      badge: "In Stock Now",
      bg: "bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900"
    },
    {
      title: "CUSTOM PC BUILDER SOLUTIONS",
      subtitle: "Tailor-made rigs for creators, streamers, and hardcore gamers",
      badge: "Special Promotion",
      bg: "bg-gradient-to-r from-gray-900 via-indigo-950 to-gray-900"
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen text-gray-800 antialiased pb-12">
      
      {/* 1. Category Panel & Hero Area Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Left: Sidebar Navigation */}
          <div className="hidden lg:block bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden h-fit">
            <div className="bg-indigo-600 text-white px-4 py-3 font-semibold flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              Product Categories
            </div>
            <ul className="divide-y divide-gray-50">
              {CATEGORIES.map((cat, idx) => (
                <li key={idx}>
                  <button className="w-full text-left px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors flex items-center justify-between group">
                    <span>{cat}</span>
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-indigo-600 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Interactive Carousel Banner */}
          <div className="lg:col-span-3 relative rounded-xl overflow-hidden shadow-sm min-h-[340px] lg:min-h-full flex flex-col justify-between">
            <div className={`${heroBanners[currentSlide].bg} absolute inset-0 transition-all duration-700 ease-in-out z-0`} />
            
            {/* Slide Content */}
            <div className="relative z-10 p-8 sm:p-12 flex flex-col justify-center h-full text-white max-w-xl">
              <span className="bg-indigo-500 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full w-fit mb-4">
                {heroBanners[currentSlide].badge}
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
                {heroBanners[currentSlide].title}
              </h1>
              <p className="text-gray-300 text-sm sm:text-base mb-6">
                {heroBanners[currentSlide].subtitle}
              </p>
              <button className="bg-white text-gray-900 font-semibold text-sm px-6 py-2.5 rounded-md hover:bg-gray-100 transition shadow-md w-fit">
                Explore Deals
              </button>
            </div>

            {/* Slider Controls */}
            <div className="relative z-10 p-4 flex justify-end gap-2">
              {heroBanners.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${currentSlide === idx ? 'w-8 bg-white' : 'w-2.5 bg-white/40'}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* 2. Top Brands Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 flex flex-wrap items-center justify-center gap-6 md:gap-12">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400 w-full text-center lg:w-auto lg:text-left">
            Authorized Dealer
          </span>
          {BRANDS.map((brand, idx) => (
            <span key={idx} className="text-gray-400 font-black text-lg tracking-wider hover:text-indigo-600 cursor-pointer transition">
              {brand}
            </span>
          ))}
        </div>
      </div>

      {/* 3. Products Showcase Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        
        {/* Section Heading with Grid Category Filter Toggles */}
        <div className="border-b border-gray-200 pb-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="h-6 w-1.5 bg-indigo-600 rounded-full block"></span>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Our Recommendations</h2>
          </div>
          <div className="flex gap-2 text-xs font-bold tracking-wide uppercase">
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-md shadow-sm">All Items</button>
            <button className="bg-white text-gray-600 border border-gray-200 px-4 py-2 rounded-md hover:bg-gray-50">Featured Products</button>
            <button className="bg-white text-gray-600 border border-gray-200 px-4 py-2 rounded-md hover:bg-gray-50">New Arrivals</button>
          </div>
        </div>

        {/* Modular Grid Layout for Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => (
            <div 
              key={product.id} 
              className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col justify-between group hover:shadow-md transition-shadow duration-300 relative"
            >
              {/* Floating Badge Tag */}
              <span className={`absolute top-3 left-3 z-10 text-[10px] font-bold text-white uppercase tracking-wider px-2 py-0.5 rounded ${
                product.tag === 'New Arrival' ? 'bg-emerald-500' : product.tag === 'Special Discount' ? 'bg-amber-500' : 'bg-indigo-600'
              }`}>
                {product.tag}
              </span>

              {/* Product Visual Container */}
              <div className="bg-gray-100 h-48 w-full overflow-hidden relative flex items-center justify-center">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Product Specifications & Details Content */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-gray-900 text-sm tracking-tight line-clamp-2 min-h-[40px] hover:text-indigo-600 transition">
                    {product.name}
                  </h3>
                  
                  {/* Detailed Specs Block */}
                  <div className="mt-3 space-y-1 bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                    {product.specs.map((spec, index) => (
                      <div key={index} className="text-[11px] text-gray-500 flex items-start gap-1 line-clamp-1">
                        <span className="text-gray-400 select-none">•</span>
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>

                  {/* Bundled Free Accessories / Incentives section */}
                  {product.freebies.length > 0 && (
                    <div className="mt-3">
                      <span className="text-[10px] font-extrabold text-red-500 tracking-wider uppercase block mb-1">
                        🎁 Free Gift Bundle:
                      </span>
                      <p className="text-[11px] text-gray-600 font-medium bg-red-50/60 text-red-700 px-2 py-1 rounded border border-red-100/50 line-clamp-1">
                        {product.freebies.join(', ')}
                      </p>
                    </div>
                  )}
                </div>

                {/* Pricing, Action Buttons Footer Area */}
                <div className="mt-4 pt-3 border-t border-gray-100">
                  <div className="flex items-baseline justify-between mb-3">
                    <div className="flex flex-col">
                      <span className="text-xl font-black text-indigo-600">
                        ${product.price.toLocaleString()}.00
                      </span>
                      <span className="text-xs text-gray-400 line-through">
                        ${product.originalPrice.toLocaleString()}.00
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                      Save ${(product.originalPrice - product.price)}
                    </span>
                  </div>

                  <button className="w-full bg-indigo-600 text-white font-semibold text-xs py-2.5 px-4 rounded-md shadow-sm hover:bg-indigo-700 transition flex items-center justify-center gap-2 group/btn">
                    <span>View Specifications</span>
                    <svg className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

    </div>
  );
}