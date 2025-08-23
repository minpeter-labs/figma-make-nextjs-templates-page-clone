import { TemplateCard } from './TemplateCard';

export function TemplateGrid() {
  const templates = [
    {
      title: 'Next.js Boilerplate',
      description: 'Get started with Next.js and React in seconds.',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&h=100&fit=crop'
    },
    {
      title: 'Image Gallery Starter',
      description: 'An image gallery built with Next.js and Cloudinary.',
      image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=300&h=100&fit=crop'
    },
    {
      title: 'Next.js AI Chatbot',
      description: 'A full-featured, hackable NextJS AI chatbot built for Vercel.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=300&h=100&fit=crop'
    },
    {
      title: 'Nextra: Docs Starter Kit',
      description: 'Simple, powerful and flexible docs site built with Nextra.',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=100&fit=crop'
    },
    {
      title: 'Hume AI - Empathic Voice Interface',
      description: 'This template creates a voice chat using Hume AI\'s Empathic Voice Interface.',
      image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?w=300&h=100&fit=crop'
    },
    {
      title: 'Next.js Commerce',
      description: 'Starter kit for high-performance ecommerce with Shopify.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=100&fit=crop'
    }
  ];

  return (
    <div className="flex-1 p-6 bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template, index) => (
          <TemplateCard
            key={index}
            title={template.title}
            description={template.description}
            image={template.image}
          />
        ))}
      </div>
    </div>
  );
}