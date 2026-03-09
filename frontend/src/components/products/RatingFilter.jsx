import { Star } from 'lucide-react';

const RatingFilter = ({ rating, setRating }) => {
  const ratings = [
    { value: 4, label: '4+ Stars', description: '4 & up' },
    { value: 3, label: '3+ Stars', description: '3 & up' },
    { value: 2, label: '2+ Stars', description: '2 & up' },
    { value: 1, label: '1+ Stars', description: '1 & up' }
  ];

  return (
    <div className="space-y-2">
      {ratings.map((ratingOption) => {
        const isSelected = rating === ratingOption.value;
        
        return (
          <label
            key={ratingOption.value}
            className={`
              flex items-center p-3 rounded-lg cursor-pointer transition-all
              ${isSelected 
                ? 'bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-700' 
                : 'bg-gray-50 dark:bg-gray-700 border-2 border-transparent hover:bg-gray-100 dark:hover:bg-gray-600'
              }
            `}
          >
            <input
              type="radio"
              name="rating"
              checked={isSelected}
              onChange={() => setRating(ratingOption.value)}
              className="sr-only"
            />
            <div className={`
              flex items-center justify-center w-5 h-5 rounded-full border-2 mr-3
              ${isSelected 
                ? 'bg-blue-600 border-blue-600' 
                : 'border-gray-300 dark:border-gray-600'
              }
            `}>
              {isSelected && (
                <div className="w-2 h-2 bg-white rounded-full"></div>
              )}
            </div>
            
            <div className="flex items-center flex-1">
              <div className="flex items-center mr-2">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    size={16}
                    className={`
                      ${index < ratingOption.value
                        ? 'text-yellow-400 fill-current' 
                        : 'text-gray-300 dark:text-gray-600'
                      }
                    `}
                  />
                ))}
              </div>
              <div className="flex flex-col">
                <span className={`text-sm font-medium ${isSelected ? 'text-blue-700 dark:text-blue-400' : 'text-gray-700 dark:text-gray-200'}`}>
                  {ratingOption.label}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {ratingOption.description}
                </span>
              </div>
            </div>
          </label>
        );
      })}

      {/* Clear Rating Option */}
      <label
        className={`
          flex items-center p-3 rounded-lg cursor-pointer transition-all
          ${rating === 0 
            ? 'bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-700' 
            : 'bg-gray-50 dark:bg-gray-700 border-2 border-transparent hover:bg-gray-100 dark:hover:bg-gray-600'
          }
        `}
      >
        <input
          type="radio"
          name="rating"
          checked={rating === 0}
          onChange={() => setRating(0)}
          className="sr-only"
        />
        <div className={`
          flex items-center justify-center w-5 h-5 rounded-full border-2 mr-3
          ${rating === 0 
            ? 'bg-blue-600 border-blue-600' 
            : 'border-gray-300 dark:border-gray-600'
          }
        `}>
          {rating === 0 && (
            <div className="w-2 h-2 bg-white rounded-full"></div>
          )}
        </div>
        
        <span className={`text-sm font-medium ${rating === 0 ? 'text-blue-700 dark:text-blue-400' : 'text-gray-700 dark:text-gray-200'}`}>
          All Ratings
        </span>
      </label>
    </div>
  );
};

export default RatingFilter;
