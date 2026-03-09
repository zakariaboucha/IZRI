import { useState } from 'react';
import { ChevronDown, ArrowUpDown, Clock, TrendingUp, TrendingDown, Star } from 'lucide-react';

const SortDropdown = ({ sortBy, setSortBy }) => {
  const [isOpen, setIsOpen] = useState(false);

  const sortOptions = [
    { 
      value: 'popular', 
      label: 'Popular', 
      icon: TrendingUp,
      description: 'Most popular products'
    },
    { 
      value: 'newest', 
      label: 'Newest', 
      icon: Clock,
      description: 'Latest arrivals'
    },
    { 
      value: 'price-low', 
      label: 'Price Low → High', 
      icon: TrendingUp,
      description: 'Lowest to highest price'
    },
    { 
      value: 'price-high', 
      label: 'Price High → Low', 
      icon: TrendingDown,
      description: 'Highest to lowest price'
    },
    { 
      value: 'rating', 
      label: 'Best Rating', 
      icon: Star,
      description: 'Highest rated products'
    }
  ];

  const selectedOption = sortOptions.find(option => option.value === sortBy);

  const handleSelect = (value) => {
    setSortBy(value);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {/* Dropdown Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="
          flex items-center justify-between w-full md:w-64
          px-4 py-3 bg-white border border-gray-300 rounded-lg
          hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          transition-all duration-200
        "
      >
        <div className="flex items-center">
          <ArrowUpDown size={18} className="text-gray-500 mr-2" />
          <span className="text-gray-700 font-medium">
            Sort by: {selectedOption?.label || 'Popular'}
          </span>
        </div>
        <ChevronDown 
          size={18} 
          className={`
            text-gray-400 transition-transform duration-200
            ${isOpen ? 'rotate-180' : ''}
          `} 
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          ></div>
          
          {/* Menu */}
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 min-w-full md:w-64">
            <div className="py-2">
              {sortOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = option.value === sortBy;
                
                return (
                  <button
                    key={option.value}
                    onClick={() => handleSelect(option.value)}
                    className={`
                      w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors
                      ${isSelected ? 'bg-blue-50 text-blue-700' : 'text-gray-700'}
                    `}
                  >
                    <div className="flex items-start">
                      <Icon size={18} className={`
                        mr-3 mt-0.5 flex-shrink-0
                        ${isSelected ? 'text-blue-600' : 'text-gray-400'}
                      `} />
                      <div className="flex-1">
                        <div className="font-medium">
                          {option.label}
                        </div>
                        <div className={`
                          text-xs mt-0.5
                          ${isSelected ? 'text-blue-600' : 'text-gray-500'}
                        `}>
                          {option.description}
                        </div>
                      </div>
                      {isSelected && (
                        <div className="ml-2">
                          <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default SortDropdown;
