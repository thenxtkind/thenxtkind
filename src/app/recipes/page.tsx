import React from "react";
import Link from "next/link";
import Image from "next/image";
import { recipes, categories } from "@/data/recipes";

export default function RecipesPage() {
  return (
    <div className="scroll-smooth text-gray-800 font-sans pt-14 sm:pt-16">
      {/* Hero Section */}
      <section className="min-h-[50vh] sm:min-h-[40vh] flex flex-col md:flex-row items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-24 bg-gradient-to-r from-green-50 to-blue-50 py-8 sm:py-12 lg:py-16">
        <div className="w-full md:w-2/3 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6">
            Delicious <span className="text-[#7ED957]">Recipes</span><br />
            with NXTKIND
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto md:mx-0 mb-6 sm:mb-8">
            Transform your NXTKIND into culinary masterpieces. From smoothie bowls to protein pancakes, 
            discover creative ways to fuel your day with flavor.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg">
              <div className="text-2xl font-bold text-[#7ED957]">{recipes.length}+</div>
              <div className="text-sm text-gray-600">Recipes</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg">
              <div className="text-2xl font-bold text-[#7ED957]">5 min</div>
              <div className="text-sm text-gray-600">Avg Prep Time</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg">
              <div className="text-2xl font-bold text-[#7ED957]">Easy</div>
              <div className="text-sm text-gray-600">Difficulty</div>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/3 mt-6 sm:mt-8 md:mt-0 flex justify-center">
          <div className="relative">
            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <div className="text-6xl mb-4">🍽️</div>
              <p className="text-sm text-gray-600 text-center">Creative Nutrition</p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-white py-8 px-4 sm:px-6 lg:px-8 xl:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-300 ${
                  category === "All"
                    ? "bg-[#7ED957] text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-[#7ED957] hover:text-white hover:shadow-lg"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Recipe Grid */}
      <section className="bg-gray-50 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 xl:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              Featured Recipes
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Discover creative ways to incorporate NXTKIND into your daily meals and snacks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {recipes.map((recipe) => (
              <Link
                href={`/recipes/${recipe.slug}`}
                key={recipe.id}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2 border border-gray-100"
              >
                {/* Recipe Image */}
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <Image
                    src={recipe.image}
                    alt={recipe.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#7ED957] text-white px-3 py-1 rounded-full text-xs font-medium">
                      {recipe.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                      {recipe.difficulty}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Recipe Content */}
                <div className="p-6">
                  {/* Meta Information */}
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {recipe.prepTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        {recipe.servings}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#7ED957] transition-colors duration-300 line-clamp-2">
                    {recipe.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 line-clamp-2 mb-4 leading-relaxed">
                    {recipe.description}
                  </p>

                  {/* Nutrition Info */}
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>{recipe.nutrition.calories} cal</span>
                    <span>{recipe.nutrition.protein}g protein</span>
                    <span>{recipe.nutrition.carbs}g carbs</span>
                    <span>{recipe.nutrition.fat}g fat</span>
                  </div>

                  {/* Read More */}
                  <div className="flex items-center text-[#7ED957] font-semibold group-hover:text-green-700 transition-colors duration-300">
                    View Recipe
                    <svg 
                      className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 xl:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              Pro Tips
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Get the most out of your NXTKIND recipes with these expert tips.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-green-50 p-6 sm:p-8 rounded-xl sm:rounded-2xl border border-green-200">
              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🥤</div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Perfect Consistency</h3>
              <p className="text-sm sm:text-base text-gray-700">
                For smoothies, start with less liquid and add gradually. For baking, sift NXTKIND with dry ingredients for even distribution.
              </p>
            </div>

            <div className="bg-blue-50 p-6 sm:p-8 rounded-xl sm:rounded-2xl border border-blue-200">
              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🌡️</div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Temperature Matters</h3>
              <p className="text-sm sm:text-base text-gray-700">
                Avoid adding NXTKIND to very hot liquids to preserve the probiotics. Let it cool slightly before mixing.
              </p>
            </div>

            <div className="bg-purple-50 p-6 sm:p-8 rounded-xl sm:rounded-2xl border border-purple-200 sm:col-span-2 lg:col-span-1">
              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">💡</div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Creative Substitutions</h3>
              <p className="text-sm sm:text-base text-gray-700">
                Use NXTKIND as a flour substitute in pancakes, or add to yogurt for extra protein and nutrients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-[#7ED957] to-green-600 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 xl:px-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            Ready to Get Creative?
          </h2>
          <p className="text-lg sm:text-xl text-green-100 mb-8 max-w-2xl mx-auto px-4">
            Start experimenting with these recipes and discover your new favorite way to enjoy NXTKIND.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/list"
              className="inline-block bg-white text-[#7ED957] font-bold px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:bg-gray-100 transition-colors duration-300 text-base sm:text-lg"
            >
              Shop NXTKIND
            </Link>
            <Link
              href="/blogs"
              className="inline-block bg-transparent border-2 border-white text-white font-bold px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:bg-white hover:text-[#7ED957] transition-colors duration-300 text-base sm:text-lg"
            >
              Read Our Blog
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
