import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import '../index.css';

const whatsappUrl = 'https://wa.me/c/917396236286';
const whatsappChatUrl = `https://wa.me/917396236286?text=${encodeURIComponent('Hello, Sri Lakshmi Narayana Oil Mills (శ్రీ లక్ష్మీ నారాయణ ఆయిల్ మిల్స్). I have a question about your products. / నమస్కారం, మీ ఉత్పత్తుల గురించి నాకు ఒక ప్రశ్న ఉంది.')}`;

export const Hero: React.FC = () => (
  <section id="home" className="relative min-h-[88vh] flex items-center pt-24">
    <div className="absolute inset-0 overflow-hidden"><div className="bg-dimension" style={{backgroundImage:"url('https://res.cloudinary.com/dh0wwy8i8/image/upload/f_auto,q_auto:eco,w_1600/v1764220586/file_00000000675c71fa8493eef3f4bf91a9_ozqewk.png')"}}><div className="absolute inset-0 bg-emerald-950/75"/></div></div>
    <div className="container mx-auto px-4 md:px-6 relative z-10 py-20"><div className="max-w-4xl">
      <p className="mb-6 inline-flex flex-col rounded-xl border border-amber-300/70 bg-black/20 px-4 py-2 text-sm font-bold uppercase tracking-wider text-amber-300"><span>SLN Products · Sri Lakshmi Narayana Oil Mills</span><span lang="te">శ్రీ లక్ష్మీ నారాయణ ఆయిల్ మిల్స్</span></p>
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6">We make and sell <span className="text-amber-400">extracted edible oils.</span></h1>
      <p className="text-xl md:text-2xl text-white mb-5 max-w-3xl font-semibold">Sesame oil · Coconut oil · Groundnut oil · Black sesame oil</p>
      <p className="text-lg text-gray-100 mb-6 max-w-2xl">Looking for the oils made by our mill? You’re in the right place. Browse our oils, seeds and traditional food products in our WhatsApp catalogue.</p>
      <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-amber-300 bg-emerald-900/70 px-5 py-3 font-bold text-amber-300"><span className="h-2.5 w-2.5 rounded-full bg-amber-300"/> Online Store Coming Soon</div>
      <div className="flex flex-col sm:flex-row gap-4">
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="bg-amber-400 hover:bg-amber-300 text-emerald-950 px-8 py-4 rounded-full font-bold transition-all flex items-center justify-center w-full sm:w-auto">
          View Products on WhatsApp <ArrowRight className="ml-2 h-5 w-5"/>
        </a>
        <a href={whatsappChatUrl} target="_blank" rel="noopener noreferrer" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-emerald-900 px-8 py-4 rounded-full font-semibold transition-all flex items-center justify-center w-full sm:w-auto"><Phone className="mr-2 h-5 w-5"/> Ask us a question</a>
      </div>
      <p className="mt-6 text-sm text-emerald-100">Our online ordering facility is being prepared with more features you like. Until it launches, contact us on WhatsApp for product availability, pack sizes and orders.</p>
    </div></div>
  </section>
);
