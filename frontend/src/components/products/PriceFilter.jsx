import { useState } from 'react';

const PriceFilter = ({ priceRange, setPriceRange }) => {
  const [minPrice, setMinPrice] = useState(priceRange[0]);
  const [maxPrice, setMaxPrice] = useState(priceRange[1]);
  const [isDragging, setIsDragging] = useState(null);

  const min = 0;
  const max = 1000;
  const step = 10;

  const handleMinChange = (value) => {
    const newMin = Math.min(parseInt(value) || 0, maxPrice - step);
    setMinPrice(newMin);
    setPriceRange([newMin, maxPrice]);
  };

  const handleMaxChange = (value) => {
    const newMax = Math.max(parseInt(value) || max, minPrice + step);
    setMaxPrice(newMax);
    setPriceRange([minPrice, newMax]);
  };

  const handleSliderChange = (value, type) => {
    if (type === 'min') {
      handleMinChange(value);
    } else {
      handleMaxChange(value);
    }
  };

  const getMinPercent = ((minPrice - min) / (max - min)) * 100;
  const getMaxPercent = ((maxPrice - min) / (max - min)) * 100;

  return (
    <div className="space-y-4">
      {/* Price Display */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center">
          <span className="text-gray-600 dark:text-gray-400 mr-2">MAD</span>
          <input
            type="number"
            value={minPrice}
            onChange={(e) => handleMinChange(e.target.value)}
            min={min}
            max={maxPrice - step}
            step={step}
            className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <span className="text-gray-500 dark:text-gray-400">to</span>
        <div className="flex items-center">
          <span className="text-gray-600 dark:text-gray-400 mr-2">MAD</span>
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => handleMaxChange(e.target.value)}
            min={minPrice + step}
            max={max}
            step={step}
            className="w-20 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Slider */}
      <div className="relative pt-6 pb-2">
        <div className="relative">
          {/* Track */}
          <div className="absolute h-2 bg-gray-200 dark:bg-gray-600 rounded-full w-full top-3"></div>
          {/* Active Range */}
          <div 
            className="absolute h-2 bg-blue-600 rounded-full top-3"
            style={{
              left: `${getMinPercent}%`,
              right: `${100 - getMaxPercent}%`
            }}
          ></div>

          {/* Min Slider */}
          <div
            className="absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2"
            style={{ left: `${getMinPercent}%` }}
          >
            <div
              className={`w-5 h-5 bg-white dark:bg-gray-800 border-2 border-blue-600 rounded-full cursor-pointer shadow-md transition-transform hover:scale-110 ${
                isDragging === 'min' ? 'scale-110' : ''
              }`}
              onMouseDown={() => setIsDragging('min')}
              onTouchStart={() => setIsDragging('min')}
            ></div>
          </div>

          {/* Max Slider */}
          <div
            className="absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2"
            style={{ left: `${getMaxPercent}%` }}
          >
            <div
              className={`w-5 h-5 bg-white dark:bg-gray-800 border-2 border-blue-600 rounded-full cursor-pointer shadow-md transition-transform hover:scale-110 ${
                isDragging === 'max' ? 'scale-110' : ''
              }`}
              onMouseDown={() => setIsDragging('max')}
              onTouchStart={() => setIsDragging('max')}
            ></div>
          </div>
        </div>

        {/* Hidden Range Inputs for better accessibility */}
        <div className="sr-only">
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={minPrice}
            onChange={(e) => handleSliderChange(e.target.value, 'min')}
          />
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={maxPrice}
            onChange={(e) => handleSliderChange(e.target.value, 'max')}
          />
        </div>
      </div>

      {/* Quick Select Buttons */}
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => {
            setMinPrice(0);
            setMaxPrice(50);
            setPriceRange([0, 50]);
          }}
          className="px-3 py-2 text-xs border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-200"
        >
          Under 50 MAD
        </button>
        <button
          onClick={() => {
            setMinPrice(50);
            setMaxPrice(200);
            setPriceRange([50, 200]);
          }}
          className="px-3 py-2 text-xs border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-200"
        >
          50 MAD - 200 MAD
        </button>
        <button
          onClick={() => {
            setMinPrice(200);
            setMaxPrice(500);
            setPriceRange([200, 500]);
          }}
          className="px-3 py-2 text-xs border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-200"
        >
          200 MAD - 500 MAD
        </button>
        <button
          onClick={() => {
            setMinPrice(500);
            setMaxPrice(1000);
            setPriceRange([500, 1000]);
          }}
          className="px-3 py-2 text-xs border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-200"
        >
          500 MAD+
        </button>
      </div>
    </div>
  );
};

export default PriceFilter;
