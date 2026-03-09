import { useState } from 'react';
import { X, ChevronDown, ChevronUp } from 'lucide-react';
import CategoryFilter from './CategoryFilter';
import PriceFilter from './PriceFilter';
import RatingFilter from './RatingFilter';
import { useDarkMode } from '../../context/DarkModeContext';

const FiltersSidebar = ({ filters, setFilters, categories = [] }) => {
  const [expandedSections, setExpandedSections] = useState({
    categories: true,
    price: true,
    frameType: true,
    gender: true,
    color: true,
    rating: true
  });
  const { isDarkMode } = useDarkMode();

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleFrameTypeToggle = (type) => {
    setFilters(prev => ({
      ...prev,
      frameTypes: prev.frameTypes.includes(type)
        ? prev.frameTypes.filter(t => t !== type)
        : [...prev.frameTypes, type]
    }));
  };

  const handleGenderToggle = (gender) => {
    setFilters(prev => ({
      ...prev,
      gender: prev.gender.includes(gender)
        ? prev.gender.filter(g => g !== gender)
        : [...prev.gender, gender]
    }));
  };

  const handleColorToggle = (color) => {
    setFilters(prev => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter(c => c !== color)
        : [...prev.colors, color]
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      categories: [],
      priceRange: [0, 1000],
      frameTypes: [],
      gender: [],
      colors: [],
      rating: 0
    });
  };

  const hasActiveFilters = 
    filters.categories.length > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < 1000 ||
    filters.frameTypes.length > 0 ||
    filters.gender.length > 0 ||
    filters.colors.length > 0 ||
    filters.rating > 0;

  const frameTypes = ['Metal', 'Plastic', 'Rimless', 'Titanium'];
  const genderOptions = ['Men', 'Women', 'Unisex'];
  const colors = ['Black', 'Brown', 'Gold', 'Silver', 'Blue', 'Red', 'Pink', 'Clear'];

  return (
    <div className={`bg-white ${isDarkMode ? 'dark:bg-gray-800' : ''} rounded-lg shadow-md p-6 sticky top-4`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Categories Section */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('categories')}
          className={`flex items-center justify-between w-full py-2 text-left font-medium ${isDarkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} transition-colors`}
        >
          <span>Categories</span>
          {expandedSections.categories ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {expandedSections.categories && (
          <div className="mt-3">
            <CategoryFilter
              categories={filters.categories}
              setCategories={(categories) => setFilters(prev => ({ ...prev, categories }))}
              availableCategories={categories}
            />
          </div>
        )}
      </div>

      {/* Price Range Section */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('price')}
          className={`flex items-center justify-between w-full py-2 text-left font-medium ${isDarkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} transition-colors`}
        >
          <span>Price Range</span>
          {expandedSections.price ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {expandedSections.price && (
          <div className="mt-3">
            <PriceFilter
              priceRange={filters.priceRange}
              setPriceRange={(priceRange) => setFilters(prev => ({ ...prev, priceRange }))}
            />
          </div>
        )}
      </div>

      {/* Frame Type Section */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('frameType')}
          className={`flex items-center justify-between w-full py-2 text-left font-medium ${isDarkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} transition-colors`}
        >
          <span>Frame Type</span>
          {expandedSections.frameType ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {expandedSections.frameType && (
          <div className="mt-3 space-y-2">
            {frameTypes.map((type) => (
              <label
                key={type}
                className={`
                  flex items-center p-3 rounded-lg cursor-pointer transition-all
                  ${filters.frameTypes.includes(type)
                    ? 'bg-blue-50 dark:bg-blue-900 border-2 border-blue-200 dark:border-blue-700' 
                    : 'bg-gray-50 dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600'
                  }
                `}
              >
                <input
                  type="checkbox"
                  checked={filters.frameTypes.includes(type)}
                  onChange={() => handleFrameTypeToggle(type)}
                  className="sr-only"
                />
                <div className={`
                  w-4 h-4 rounded border-2 mr-3
                  ${filters.frameTypes.includes(type)
                    ? 'bg-blue-600 dark:bg-blue-500 border-blue-600 dark:border-blue-500' 
                    : 'border-gray-300 dark:border-gray-600'
                  }
                `}>
                  {filters.frameTypes.includes(type) && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{type}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Gender Section */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('gender')}
          className={`flex items-center justify-between w-full py-2 text-left font-medium ${isDarkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} transition-colors`}
        >
          <span>Gender</span>
          {expandedSections.gender ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {expandedSections.gender && (
          <div className="mt-3 space-y-2">
            {genderOptions.map((gender) => (
              <label
                key={gender}
                className={`
                  flex items-center p-3 rounded-lg cursor-pointer transition-all
                  ${filters.gender.includes(gender)
                    ? 'bg-blue-50 dark:bg-blue-900 border-2 border-blue-200 dark:border-blue-700' 
                    : 'bg-gray-50 dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600'
                  }
                `}
              >
                <input
                  type="checkbox"
                  checked={filters.gender.includes(gender)}
                  onChange={() => handleGenderToggle(gender)}
                  className="sr-only"
                />
                <div className={`
                  w-4 h-4 rounded border-2 mr-3
                  ${filters.gender.includes(gender)
                    ? 'bg-blue-600 dark:bg-blue-500 border-blue-600 dark:border-blue-500' 
                    : 'border-gray-300 dark:border-gray-600'
                  }
                `}>
                  {filters.gender.includes(gender) && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{gender}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Color Section */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('color')}
          className={`flex items-center justify-between w-full py-2 text-left font-medium ${isDarkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} transition-colors`}
        >
          <span>Color</span>
          {expandedSections.color ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {expandedSections.color && (
          <div className="mt-3 space-y-2">
            {colors.map((color) => (
              <label
                key={color}
                className={`
                  flex items-center p-3 rounded-lg cursor-pointer transition-all
                  ${filters.colors.includes(color)
                    ? 'bg-blue-50 dark:bg-blue-900 border-2 border-blue-200 dark:border-blue-700' 
                    : 'bg-gray-50 dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600'
                  }
                `}
              >
                <input
                  type="checkbox"
                  checked={filters.colors.includes(color)}
                  onChange={() => handleColorToggle(color)}
                  className="sr-only"
                />
                <div className={`
                  w-4 h-4 rounded border-2 mr-3
                  ${filters.colors.includes(color)
                    ? 'bg-blue-600 dark:bg-blue-500 border-blue-600 dark:border-blue-500' 
                    : 'border-gray-300 dark:border-gray-600'
                  }
                `}>
                  {filters.colors.includes(color) && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-2 h-2 bg-white dark:bg-gray-200 rounded-full"></div>
                    </div>
                  )}
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{color}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Rating Section */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('rating')}
          className={`flex items-center justify-between w-full py-2 text-left font-medium ${isDarkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} transition-colors`}
        >
          <span>Rating</span>
          {expandedSections.rating ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {expandedSections.rating && (
          <div className="mt-3">
            <RatingFilter
              rating={filters.rating}
              setRating={(rating) => setFilters(prev => ({ ...prev, rating }))}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default FiltersSidebar;
