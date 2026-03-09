import { useState } from 'react';
import { Search, X } from 'lucide-react';

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleClear = () => {
    setSearchTerm('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Search is already handled by the parent component
  };

  return (
    <div className="relative w-full max-w-2xl">
      <form onSubmit={handleSubmit} className="relative">
        <div className={`
          relative flex items-center transition-all duration-200
          ${isFocused ? 'ring-2 ring-blue-500 ring-opacity-50' : ''}
        `}>
          {/* Search Icon */}
          <div className="absolute left-3 z-10">
            <Search 
              size={20} 
              className={`
                transition-colors
                ${isFocused ? 'text-blue-600' : 'text-gray-400'}
              `} 
            />
          </div>

          {/* Input Field */}
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Search products..."
            className="
              w-full pl-10 pr-10 py-3 
              border border-gray-300 rounded-lg
              focus:outline-none focus:border-blue-500
              transition-all duration-200
              text-gray-700 placeholder-gray-400
            "
          />

          {/* Clear Button */}
          {searchTerm && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 z-10 p-1 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X size={16} className="text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>
      </form>

      {/* Search Suggestions (Optional - can be extended) */}
      {isFocused && searchTerm && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          <div className="p-4">
            <p className="text-sm text-gray-500 mb-2">Quick suggestions:</p>
            <div className="space-y-2">
              <button
                onClick={() => setSearchTerm('sunglasses')}
                className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded"
              >
                👓 Sunglasses
              </button>
              <button
                onClick={() => setSearchTerm('eyeglasses')}
                className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded"
              >
                🤓 Eyeglasses
              </button>
              <button
                onClick={() => setSearchTerm('contact lenses')}
                className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded"
              >
                👁️ Contact Lenses
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
