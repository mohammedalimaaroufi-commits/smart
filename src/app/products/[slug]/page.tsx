// Ajoutez "async" ici
export default async function ProductDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  
  // Attendez la résolution des paramètres
  const { slug } = await params;
  
  // Maintenant, le remplacement fonctionnera
  const productName = slug.replace('-', ' ').toUpperCase();

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-2xl shadow-sm border">
        <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">Product Details</span>
        <h1 className="text-4xl font-extrabold mt-2 mb-6">{productName}</h1>
        
        <div className="prose text-gray-600">
          <h3 className="text-xl font-bold text-gray-900">Description</h3>
          <p className="mt-2">
            This advanced smart dimmer switch allows you to control your lighting intensity 
            with precision. Compatible with all major smart home hubs, it enables you to 
            create custom scenes and automate your lighting schedules effortlessly.
          </p>
        </div>

        <div className="mt-10">
          <a href="/contact" className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
            Request Installation
          </a>
        </div>
      </div>
    </div>
  );
}