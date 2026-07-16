import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto bg-white rounded-[2rem] shadow-2xl overflow-hidden grid lg:grid-cols-2">
        
        {/* Colonne Gauche : Informations */}
        <div className="bg-blue-950 p-8 sm:p-12 text-white">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Contact Us</h2>
          <p className="mt-4 text-blue-200 leading-relaxed">
            Ready to transform your home? Let's discuss your project and find the perfect IoT solution for you in Oman.
          </p>
          
          <div className="mt-10 space-y-6">
            {[ 
              { icon: Mail, text: "contact@smarthome-oman.com" },
              { icon: Phone, text: "+968 0000 0000" },
              { icon: MapPin, text: "Muscat, Oman" }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 group">
                <div className="p-3 bg-white/10 rounded-xl group-hover:bg-blue-500 transition-colors">
                  <item.icon className="w-5 h-5 text-blue-300 group-hover:text-white" />
                </div>
                <span className="text-sm sm:text-base font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Colonne Droite : Formulaire */}
        <div className="p-8 sm:p-12">
          <form className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-900 ml-1">Full Name</label>
              <input type="text" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Mohammed Ali" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-900 ml-1">Email</label>
              <input type="email" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="your@email.com" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-900 ml-1">Message</label>
              <textarea className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl h-32 focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Tell us about your project..."></textarea>
            </div>
            <button className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 active:scale-[0.98] transition-all shadow-lg shadow-blue-600/20">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}