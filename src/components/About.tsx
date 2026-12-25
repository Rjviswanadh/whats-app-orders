import React from "react";
import { CheckCircle, Factory } from "lucide-react";

const orderUrl = "https://wa.me/c/917396236286";

export const About: React.FC = () => {
  const points = [
    "An oil mill focused on extracted edible oils",
    "Sesame, coconut and groundnut oil options",
    "Online store coming soon; enquiries are welcome on WhatsApp",
    "Retail and wholesale enquiries welcome",
    "Contact our team to confirm availability and place an enquiry",
    "Seeds and selected traditional food products also available",
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-700 mb-3">What SLN Products does</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-emerald-950 mb-4">Your source for extracted oils</h2>
            <div className="w-20 h-1 bg-amber-400 mb-6" />
            <p className="text-gray-700 mb-6 text-lg">
              SLN Products is Sri Lakshmi Narayana Oil Mills. We make and sell extracted edible oils, including sesame oil, coconut oil and groundnut oil. Our website introduces our mill, products and traditional food offerings.
            </p>
            <div className="mb-8 flex items-start gap-4 rounded-xl border-2 border-amber-400 bg-amber-50 p-5 shadow-sm">
              <Factory aria-hidden="true" className="mt-1 h-7 w-7 flex-shrink-0 text-emerald-800" />
              <div>
                <h3 className="mb-2 text-xl font-bold text-emerald-950">Visit our mill before you buy</h3>
                <p className="text-gray-700">
                  Visit SLN Products to see our oil extraction process and check the quality of our seeds before you buy.
                </p>
              </div>
            </div>
            <p className="text-gray-600 mb-8 text-lg">
              Our online store is coming soon. In the meantime, please contact us on WhatsApp to check available products and pack sizes, confirm availability or place an enquiry.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
              {points.map((point, index) => <div key={index} className="flex items-start"><CheckCircle className="h-5 w-5 text-emerald-600 mr-2 mt-0.5 flex-shrink-0" /><span className="text-gray-700">{point}</span></div>)}
            </div>
            <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="bg-emerald-800 hover:bg-emerald-900 text-white px-6 py-3 rounded-full font-semibold transition-all inline-block">View Products on WhatsApp</a>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative">
              <img loading="lazy" decoding="async" width="1000" height="750" src="https://res.cloudinary.com/dh0wwy8i8/image/upload/f_auto,q_auto:eco,w_1000/v1748153089/Screenshot_20250525-112941_2_y0oo37.png" alt="Oil extraction equipment at SLN Products oil mill" className="rounded-lg w-full h-auto shadow-xl" />
              <div className="absolute -bottom-5 left-4 md:-left-5 bg-amber-400 rounded-lg p-5 shadow-lg">
                <p className="text-emerald-950 font-bold text-xl">SLN Products</p>
                <p className="text-emerald-950 font-semibold">Extracted edible oils</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
