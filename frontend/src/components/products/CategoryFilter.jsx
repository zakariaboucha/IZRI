import { Glasses, Sun, Eye, Package } from 'lucide-react';

const CategoryFilter = ({ categories, setCategories, availableCategories = [] }) => {
  // If availableCategories is provided, use it; otherwise use default options
  const categoryOptions = availableCategories.length > 0 
    ? availableCategories.map(cat => ({
        id: cat.name, // Use category name as ID for filtering
        name: cat.name,
        icon: cat.name.toLowerCase().includes('glass') ? Glasses : 
              cat.name.toLowerCase().includes('sun') ? Sun : 
              cat.name.toLowerCase().includes('lens') ? Eye : Package
      }))
    : [
        { id: 'Eyeglasses', name: 'Eyeglasses', icon: Glasses },
        { id: 'Sunglasses', name: 'Sunglasses', icon: Sun },
        { id: 'Contact Lenses', name: 'Contact Lenses', icon: Eye },
        { id: 'Accessories', name: 'Accessories', icon: Package }
      ];

  const handleCategoryToggle = (categoryId) => {
    if (categories.includes(categoryId)) {
      setCategories(categories.filter(id => id !== categoryId));
    } else {
      setCategories([...categories, categoryId]);
    }
  };

  return (
    <div className="space-y-2">
      {categoryOptions.map((category) => {
        const Icon = category.icon;
        const isSelected = categories.includes(category.id);
        
        return (
          <label
            key={category.id}
            className={`
              flex items-center p-3 rounded-lg cursor-pointer transition-all
              ${isSelected 
                ? 'bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-700' 
                : 'bg-gray-50 dark:bg-gray-700 border-2 border-transparent hover:bg-gray-100 dark:hover:bg-gray-600'
              }
            `}
          >
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => handleCategoryToggle(category.id)}
              className="sr-only"
            />
            <div className={`
              flex items-center justify-center w-5 h-5 rounded border-2 mr-3
              ${isSelected 
                ? 'bg-blue-600 border-blue-600' 
                : 'border-gray-300 dark:border-gray-600'
              }
            `}>
              {isSelected && (
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </div>
            <Icon size={18} className="mr-2 text-gray-600 dark:text-gray-400" />
            <span className={`text-sm font-medium ${isSelected ? 'text-blue-700 dark:text-blue-400' : 'text-gray-700 dark:text-gray-200'}`}>
              {category.name}
            </span>
          </label>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
