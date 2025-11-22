import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, DollarSign, Utensils } from 'lucide-react';
import { getMealSuggestions, mealSuggestions } from '../data/meals';

export default function Meals() {
  const [meals, setMeals] = useState(mealSuggestions);
  const [filters, setFilters] = useState({
    cookingMethod: '',
    maxCost: '',
    nutrients: [] as string[]
  });

  useEffect(() => {
    const saved = localStorage.getItem('userData');
    if (saved) {
      const userData = JSON.parse(saved);
      if (userData.cookingAccess) {
        setFilters(prev => ({ ...prev, cookingMethod: userData.cookingAccess }));
      }
    }
  }, []);

  useEffect(() => {
    const filtered = getMealSuggestions({
      cookingMethod: filters.cookingMethod || undefined,
      nutrients: filters.nutrients.length > 0 ? filters.nutrients : undefined
    });
    setMeals(filtered);
  }, [filters]);

  const allNutrients = ['Iron', 'Protein', 'Calcium', 'Folate', 'DHA', 'Vitamin C', 'Fiber'];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Daily Meal Suggestions</h1>
          <p className="text-gray-600">
            Customized meal ideas based on your budget, cooking access, and nutritional needs
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">Filter Meals</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Cooking Method</label>
              <select
                value={filters.cookingMethod}
                onChange={(e) => setFilters({ ...filters, cookingMethod: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg"
              >
                <option value="">All Methods</option>
                <option value="microwave">Microwave Only</option>
                <option value="stovetop">Stovetop</option>
                <option value="no-cook">No Cooking</option>
                <option value="any">Any Method</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Nutrients</label>
              <select
                value={filters.nutrients[0] || ''}
                onChange={(e) => setFilters({
                  ...filters,
                  nutrients: e.target.value ? [e.target.value] : []
                })}
                className="w-full px-4 py-2 border rounded-lg"
              >
                <option value="">All Nutrients</option>
                {allNutrients.map(nutrient => (
                  <option key={nutrient} value={nutrient}>{nutrient}</option>
                ))}
              </select>
            </div>
            <div>
              <button
                onClick={() => setFilters({ cookingMethod: '', maxCost: '', nutrients: [] })}
                className="w-full px-4 py-2 border rounded-lg hover:bg-gray-50 mt-6"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Meal Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {meals.map((meal, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-2">{meal.name}</h3>
              <p className="text-gray-600 mb-4">{meal.description}</p>
              
              <div className="mb-4">
                <p className="text-sm font-semibold mb-2">Ingredients:</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  {meal.ingredients.map((ingredient, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-green-500">•</span>
                      <span>{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{meal.timeMinutes} min</span>
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  <span>{meal.cost}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Utensils className="w-4 h-4" />
                  <span className="capitalize">{meal.cookingMethod}</span>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm font-semibold mb-1">Why it's good:</p>
                <p className="text-sm text-gray-700">{meal.whyGood}</p>
              </div>

              <div>
                <p className="text-sm font-semibold mb-1">Nutrients:</p>
                <div className="flex flex-wrap gap-1">
                  {meal.nutrients.map((nutrient, i) => (
                    <span
                      key={i}
                      className="bg-pink-100 text-pink-700 px-2 py-1 rounded text-xs"
                    >
                      {nutrient}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/dashboard"
            className="text-pink-600 hover:text-pink-700 font-medium"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

