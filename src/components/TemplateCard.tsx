import { ArrowUpRight } from 'lucide-react';

interface TemplateCardProps {
  title: string;
  description: string;
  image: string;
  category?: string;
}

export function TemplateCard({ title, description, image, category }: TemplateCardProps) {
  return (
    <a 
      href="#"
      className="group relative min-w-[240px] w-full h-[200px] border border-solid border-gray-300 bg-white rounded-md overflow-hidden transition-all duration-100 ease-out justify-self-start focus-visible:outline-none focus-visible:shadow-focus-ring block"
    >
      <div className="flex flex-col gap-1 px-6 py-5">
        <div className="flex items-center max-w-max pr-2.5">
          <h3 className="text-base font-medium m-0 w-max whitespace-nowrap overflow-hidden text-ellipsis flex-1 mr-0 text-gray-900">
            {title}
          </h3>
          <ArrowUpRight className="rotate-[-45deg] translate-x-[-2px] opacity-0 transition-all duration-100 ease-out origin-center group-hover:opacity-100 group-hover:rotate-[-45deg] group-hover:translate-x-[4px] w-3 h-3 text-gray-600" />
        </div>
        <div className="text-sm text-gray-600 m-0 line-clamp-2">
          {description}
        </div>
      </div>
      
      <img 
        alt={title}
        loading="lazy" 
        width="300" 
        height="100" 
        decoding="async"
        className="absolute top-[110px] -right-10 rotate-[-5deg] border border-solid border-gray-300 rounded-md transition-transform duration-100 ease-out group-hover:-rotate-3 group-hover:-translate-y-1 group-hover:-translate-x-0.5 shadow-sm" 
        src={image}
      />
    </a>
  );
}