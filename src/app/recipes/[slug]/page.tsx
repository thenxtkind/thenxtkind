import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { recipes, getRecipeBySlug } from "@/data/recipes";

interface RecipePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function RecipePage({ params }: RecipePageProps) {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);

  if (!recipe) {
    notFound();
  }

  return (
    <div className="scroll-smooth text-gray-800 font-sans pt-14 sm:pt-16">
      {/* Breadcrumb */}
      <section className="bg-gray-50 py-4 px-4 sm:px-6 lg:px-8 xl:px-24">
        <div className="max-w-6xl mx-auto">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-[#7ED957] transition-colors">
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <Link href="/recipes" className="text-gray-500 hover:text-[#7ED957] transition-colors">
              Recipes
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">{recipe.title}</span>
          </nav>
        </div>
      </section>

      {/* Recipe Hero */}
      <section className="bg-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8 xl:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start">
            {/* Recipe Image */}
            <div className="order-2 lg:order-1">
              <div className="relative h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={recipe.image}
                  alt={recipe.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#7ED957] text-white px-3 py-1 rounded-full text-sm font-medium">
                    {recipe.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                    {recipe.difficulty}
                  </span>
                </div>
              </div>
            </div>

            {/* Recipe Info */}
            <div className="order-1 lg:order-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
                {recipe.title}
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                {recipe.description}
              </p>

              {/* Recipe Meta */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mb-8">
                <div className="bg-green-50 p-4 rounded-xl text-center">
                  <div className="text-2xl mb-2">⏱️</div>
                  <div className="text-sm text-gray-600">Prep Time</div>
                  <div className="font-bold text-gray-900">{recipe.prepTime}</div>
                </div>
                <div className="bg-blue-50 p-4 rounded-xl text-center">
                  <div className="text-2xl mb-2">👥</div>
                  <div className="text-sm text-gray-600">Servings</div>
                  <div className="font-bold text-gray-900">{recipe.servings}</div>
                </div>
                <div className="bg-purple-50 p-4 rounded-xl text-center">
                  <div className="text-2xl mb-2">📊</div>
                  <div className="text-sm text-gray-600">Difficulty</div>
                  <div className="font-bold text-gray-900">{recipe.difficulty}</div>
                </div>
                <div className="bg-orange-50 p-4 rounded-xl text-center">
                  <div className="text-2xl mb-2">🔥</div>
                  <div className="text-sm text-gray-600">Calories</div>
                  <div className="font-bold text-gray-900">{recipe.nutrition.calories}</div>
                </div>
              </div>

              {/* Nutrition Facts */}
              <div className="bg-gray-50 p-6 rounded-2xl mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Nutrition Facts</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#7ED957]">{recipe.nutrition.calories}</div>
                    <div className="text-sm text-gray-600">Calories</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#7ED957]">{recipe.nutrition.protein}g</div>
                    <div className="text-sm text-gray-600">Protein</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#7ED957]">{recipe.nutrition.carbs}g</div>
                    <div className="text-sm text-gray-600">Carbs</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#7ED957]">{recipe.nutrition.fat}g</div>
                    <div className="text-sm text-gray-600">Fat</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recipe Content */}
      <section className="bg-gray-50 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 xl:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
            {/* Ingredients */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Ingredients</h2>
              <ul className="space-y-3">
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-[#7ED957] rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-gray-700 leading-relaxed">{ingredient}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Instructions */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Instructions</h2>
              <ol className="space-y-4">
                {recipe.instructions.map((instruction, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-8 h-8 bg-[#7ED957] text-white rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0 font-bold text-sm">
                      {index + 1}
                    </div>
                    <span className="text-gray-700 leading-relaxed">{instruction}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Related Recipes */}
      <section className="bg-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 xl:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              More Recipes
            </h2>
            <p className="text-lg text-gray-600">
              Discover more delicious ways to enjoy NXTKIND
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {recipes
              .filter((r) => r.id !== recipe.id)
              .slice(0, 3)
              .map((relatedRecipe) => (
                <Link
                  href={`/recipes/${relatedRecipe.slug}`}
                  key={relatedRecipe.id}
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2 border border-gray-100"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={relatedRecipe.image}
                      alt={relatedRecipe.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#7ED957] text-white px-3 py-1 rounded-full text-xs font-medium">
                        {relatedRecipe.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#7ED957] transition-colors duration-300">
                      {relatedRecipe.title}
                    </h3>
                    <p className="text-gray-600 line-clamp-2 mb-4">
                      {relatedRecipe.description}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{relatedRecipe.prepTime}</span>
                      <span>{relatedRecipe.nutrition.calories} cal</span>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-[#7ED957] to-green-600 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 xl:px-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 sm:mb-6">
            Try This Recipe Today
          </h2>
          <p className="text-lg sm:text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Get the NXTKIND products you need to make this delicious recipe.
          </p>
          <Link
            href="/list"
            className="inline-block bg-white text-[#7ED957] font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-colors duration-300 text-lg"
          >
            Shop NXTKIND Products
          </Link>
        </div>
      </section>
    </div>
  );
}

// Generate static params for all recipes
export async function generateStaticParams() {
  return recipes.map((recipe) => ({
    slug: recipe.slug,
  }));
}
