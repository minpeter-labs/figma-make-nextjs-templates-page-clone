import { ChevronDown, X } from 'lucide-react';

export function FilterSidebar() {
  const filters = [
    {
      title: 'Use Case',
      options: ['AI', 'Starter', 'Ecommerce', 'SaaS', 'Blog', 'Portfolio', 'CMS']
    }
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-gray-900">Filter Templates</h3>
        <button className="text-gray-400 hover:text-gray-600">
          <X className="h-4 w-4" />
        </button>
      </div>

      {filters.map((filter, index) => (
        <div key={index} className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-900">{filter.title}</span>
            <ChevronDown className="h-4 w-4 text-gray-400" />
          </div>
          
          <div className="space-y-2">
            {filter.options.map((option, optionIndex) => (
              <label key={optionIndex} className="flex items-center">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 bg-white text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-gray-700 text-sm">{option}</span>
              </label>
            ))}
          </div>
        </div>
      ))}

      <button className="text-blue-600 hover:text-blue-700 text-sm flex items-center">
        <X className="h-3 w-3 mr-1" />
        Clear
      </button>
    </div>
  );
}