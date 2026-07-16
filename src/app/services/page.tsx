export default function ServicesPage() {
  return (
    <div className="p-10 max-w-5xl mx-auto">
      <h2 className="text-4xl font-bold mb-10 text-center">Our Professional Services</h2>
      
      <div className="grid gap-8">
        {/* Service 1 */}
        <div className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm">
          <h3 className="text-2xl font-bold text-blue-600">Smart Home Automation</h3>
          <p className="mt-4 text-gray-600">
            Installation and configuration of centralized systems to manage your lighting, 
            climate, and home access through a single, intuitive interface.
          </p>
        </div>

        {/* Service 2 */}
        <div className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm">
          <h3 className="text-2xl font-bold text-blue-600">Security & Surveillance</h3>
          <p className="mt-4 text-gray-600">
            Comprehensive security solutions including real-time camera monitoring, 
            motion sensors, and automated alert systems to keep your property safe.
          </p>
        </div>

        {/* Nouveau Service : Consultation */}
        <div className="p-8 bg-blue-50 border-2 border-blue-200 rounded-2xl shadow-sm">
          <h3 className="text-2xl font-bold text-blue-800">Professional Consultation</h3>
          <p className="mt-4 text-blue-900">
            Not sure where to start? We offer personalized technical site assessments to 
            determine the best automation, network, or IoT solutions tailored to your space.
          </p>
        </div>
      </div>

      {/* Bouton d'action */}
      <div className="mt-12 text-center">
        <a href="/contact" className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 transition shadow-lg">
          Book Your Consultation
        </a>
      </div>
    </div>
  );
}