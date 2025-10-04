'use client';

import Image from 'next/image';
import { useState } from 'react';
import { FaChevronRight, FaChevronLeft } from 'react-icons/fa';

const ingredients = [
  {
    name: 'Pea protein',
    image: '/pea-protein.jpg',
    description: 'A clean, complete source of plant protein rich in BCAAs. Supports muscle recovery, satiety, and metabolic health without the heaviness of dairy. Easy to digest, light on the gut, big on performance.',
    color: 'green'
  },
  {
    name: 'Brown rice protein',
    image: '/brown-rice.jpg',
    description: 'Naturally hypoallergenic and rich in essential amino acids like cysteine and methionine. Complements pea protein to create a complete amino acid profile fueling strength, endurance, and lean muscle maintenance.',
    color: 'brown'
  },
  {
    name: 'Stevia',
    image: '/stevia.jpg',
    description: 'A plant-derived sweetener with zero calories and zero blood sugar impact. Adds natural sweetness without added sugar, artificial aftertaste, or energy crashes. Ideal for daily, clean-eating routines.',
    color: 'green'
  },
  {
    name: 'Green tea',
    image: '/green-tea.jpg',
    description: 'Naturally rich in antioxidants like EGCG, which support fat metabolism, cellular health, and focus. A clean, plant-powered pick-me-up for sharper mornings and sustained clarity.',
    color: 'green'
  },
  {
    name: 'Coconut',
    image: '/coconut.jpg',
    description: 'Medium-chain triglycerides (MCTs) from coconuts provide fast, clean-burning fuel for your brain and body. Known to support energy, focus, and satiety without spiking insulin or storing as fat.',
    color: 'brown'
  },
];


export default function IngredientsSection() {
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 xl:px-24">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center sm:text-left mb-8 sm:mb-12 lg:mb-16">
          <h1 className="text-12xl sm:text-8xl md:text-10xl lg:text-12xl xl:text-12xl font-black text-gray-900 mb-3 sm:mb-4 lg:mb-6 tracking-tight leading-[12vh] md:leading-[8vh] lg:leading-[10vh]">
            Formulated <br/> With <span className="text-[#7ED957]">Super <br/> Ingredients</span>
          </h1>
          {/* <p className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-600 max-w-3xl mx-auto sm:mx-0 px-4">
            Every ingredient is carefully selected for its proven benefits, <br className="hidden sm:block"/> backed by science and chosen for strength.
          </p> */}
        </div>

        {/* Ingredients Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12 lg:mb-16">
          {ingredients.map((item, index) => (
            <div
              key={item.name}
              className="bg-white rounded-lg sm:rounded-xl lg:rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 ease-in-out border border-gray-200 h-fit"
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full flex items-center justify-between p-3 sm:p-4 lg:p-6 hover:bg-opacity-50 transition-colors duration-200"
              >
                {openAccordion === index ? (
                  // Expanded state: text on left, image on right
                  <>
                    <div className="flex items-center space-x-2.5 sm:space-x-3 lg:space-x-4 transition-all duration-500 ease-out">
                      <div className="text-left">
                        <span className="text-gray-900 font-bold text-sm sm:text-base lg:text-lg xl:text-xl transition-all duration-500 ease-out block leading-tight">
                          {item.name}
                        </span>
                        <span className="text-[#7ED957] text-xs sm:text-sm font-medium">Click to collapse</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1.5 sm:space-x-2 lg:space-x-3">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={50}
                        height={50}
                        className="rounded-lg sm:rounded-xl object-cover transition-all duration-500 ease-out shadow-md w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14"
                      />
                      <FaChevronLeft className="text-gray-500 text-sm sm:text-base lg:text-lg transition-transform duration-300 ease-out" />
                    </div>
                  </>
                ) : (
                  // Collapsed state: image on left, text on right
                  <>
                    <div className="flex items-center space-x-2.5 sm:space-x-3 lg:space-x-4 transition-all duration-500 ease-out">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={50}
                        height={50}
                        className="rounded-lg sm:rounded-xl object-cover transition-all duration-500 ease-out shadow-md w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14"
                      />
                      <div className="text-left">
                        <span className="text-gray-900 font-bold text-sm sm:text-base lg:text-lg xl:text-xl transition-all duration-500 ease-out block leading-tight">
                          {item.name}
                        </span>
                        <span className="text-gray-500 text-xs sm:text-sm">Click to learn more</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1.5 sm:space-x-2 lg:space-x-3">
                      <FaChevronRight className="text-gray-500 text-sm sm:text-base lg:text-lg transition-transform duration-300 ease-out" />
                    </div>
                  </>
                )}
              </button>
              
              <div className={`overflow-hidden transition-all duration-700 ease-in-out ${
                openAccordion === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}>
                <div className={`p-3 sm:p-4 lg:p-6 pt-0 transition-all duration-500 ease-out ${
                  openAccordion === index ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                }`}>
                  <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-6 shadow-sm border border-gray-100">
                    <p className="text-xs sm:text-sm lg:text-base xl:text-lg text-gray-700 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}