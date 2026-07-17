'use client';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 relative">
      
      {/* Bouton WhatsApp Flottant */}
      <motion.a
        href="https://wa.me/96879737448"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <MessageCircle size={32} />
      </motion.a>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto bg-white rounded-[2rem] shadow-2xl overflow-hidden grid lg:grid-cols-2"
      >
        
        {/* Colonne Gauche : Informations */}
        <div className="bg-blue-950 p-8 sm:p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-800 rounded-full opacity-20"></div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight relative z-10">Get in Touch</h2>
          <p className="mt-4 text-blue-200 leading-relaxed relative z-10">
            Ready to transform your home? Let's discuss your project and find the perfect IoT solution for you in Oman.
          </p>
          
          <div className="mt-10 space-y-6 relative z-10">
            {[ 
              { icon: Mail, text: "contact@smarthome-oman.com" },
              { icon: Phone, text: "+968 79737448" },
              { icon: MapPin, text: "Muscat, Sultanate of Oman" }
            ].map((item, idx) => (
              <motion.div 
                key={idx} 
                className="flex items-center gap-4 group cursor-pointer"
                whileHover={{ x: 10 }}
              >
                <div className="p-3 bg-white/10 rounded-xl group-hover:bg-blue-500 transition-colors">
                  <item.icon className="w-5 h-5 text-blue-300 group-hover:text-white" />
                </div>
                <span className="text-sm sm:text-base font-medium">{item.text}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-blue-300 text-sm">
            Available 24/7 for emergency technical support.
          </div>
        </div>

        {/* Colonne Droite : Formulaire */}
        <div className="p-8 sm:p-12 bg-white">
          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-900 ml-1">Full Name</label>
              <input 
                type="text" 
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-100 outline-none transition-all" 
                placeholder="Mohammed Ali" 
              />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-900 ml-1">Email</label>
                <input type="email" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-100 outline-none transition-all" placeholder="your@email.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-900 ml-1">Phone Number</label>
                <input type="tel" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-100 outline-none transition-all" placeholder="+968 ..." />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-900 ml-1">Project Type</label>
              <select className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-100 outline-none transition-all">
                <option>Smart Home Security</option>
                <option>Energy Management</option>
                <option>Full Automation</option>
                <option>Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-900 ml-1">Message</label>
              <textarea className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl h-32 focus:ring-4 focus:ring-blue-100 outline-none transition-all" placeholder="Tell us about your home requirements..."></textarea>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20"
            >
              Send Message <Send size={18} />
            </motion.button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}