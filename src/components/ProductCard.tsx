import Image from 'next/image';

interface ProductCardProps {
  title: string;
  category: string;
  description: string;
  slug: string;
  img: string;
}

export default function ProductCard({ title, category, description, slug, img }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col h-full">
      
      {/* CORRECTION ICI : Ajout de classes pour forcer la hauteur et le positionnement */}
      <div className="relative h-56 w-full overflow-hidden bg-gray-100">
        <Image 
          src={img} 
          alt={title}
          fill
          // Cette classe est cruciale pour que l'image ne soit pas déformée
          className="object-cover transition-transform duration-700 group-hover:scale-110" 
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Badge catégorie */}
        <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-900 uppercase tracking-wider shadow-sm">
          {category}
        </div>
      </div>
      
      {/* Zone Texte */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
          {title}
        </h3>
        <p className="mt-2 text-gray-500 leading-relaxed text-sm flex-grow">
          {description}
        </p>
        <div className="mt-6">
          <a href={`/products/${slug}`} className="text-blue-600 font-semibold text-sm flex items-center gap-2 hover:gap-3 transition-all">
            View Details →
          </a>
        </div>
      </div>
    </div>
  );
}