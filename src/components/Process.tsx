import React from "react";


const orderUrl = 'https://wa.me/c/917396236286';

const steps = [
  { number: "1", title: "Explore our products", description: "Browse available products in our WhatsApp catalogue." },
  { number: "2", title: "Choose your pack size", description: "Confirm an available litre pack or a kilogram quantity where the product supports it." },
  { number: "3", title: "Place your order", description: "Send your product list and delivery details to our team on WhatsApp to place an enquiry/order." },
  { number: "4", title: "We confirm and dispatch", description: "Our team reviews the order and delivery details, confirms the final amount when required, and arranges dispatch through the courier service." },
];

export const Process: React.FC = () => (
  <section id="process" className="py-20 bg-emerald-50">
    <div className="container mx-auto px-4 md:px-6">
      <div className="text-center mb-14">
        <p className="text-sm font-bold uppercase tracking-widest text-emerald-700 mb-3">Simple ordering</p>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-emerald-950 mb-4">How to buy from SLN Products</h2>
        <div className="w-20 h-1 bg-amber-400 mx-auto mb-6" />
        <p className="max-w-2xl mx-auto text-gray-600 text-lg">Our online store is coming soon. Until then, contact our team to confirm products, pack sizes and order details.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 max-w-5xl mx-auto">
        {steps.map(step => <div key={step.number} className="flex items-start"><div className="bg-emerald-800 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold flex-shrink-0">{step.number}</div><div className="ml-4"><h3 className="text-xl font-serif font-bold text-emerald-950 mb-2">{step.title}</h3><p className="text-gray-600">{step.description}</p></div></div>)}
      </div>
      <div className="text-center mt-12"><a href={orderUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full bg-emerald-800 px-7 py-3 font-semibold text-white hover:bg-emerald-900">Browse Catalogue on WhatsApp</a></div>
    </div>
  </section>
);
