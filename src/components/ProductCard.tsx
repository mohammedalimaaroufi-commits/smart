import Link from 'next/link';

export default function ProductCard({ title, category, description, slug }: { title: string, category: string, description: string, slug: string }) {
  return (
    <div className="border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition">
      <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{category}</span>
      <h3 className="text-xl font-semibold mt-2">{title}</h3>
      <p className="mt-2 text-gray-500 text-sm">{description}</p>
      
      {/* Bouton qui fonctionne via Link */}
      <Link href={`/products/${slug}`}>
        <button className="mt-4 w-full py-2 border border-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition">
          View Details
        </button>
      </Link>
    </div>
  );
}