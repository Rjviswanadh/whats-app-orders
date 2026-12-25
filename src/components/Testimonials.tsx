import React from "react";
import { CheckCircle2, Droplet, ShoppingBag } from "lucide-react";
export const Testimonials: React.FC = () => (
  <section className="bg-emerald-900 py-20"><div className="container mx-auto px-4 md:px-6">
    <div className="mb-12 text-center"><h2 className="mb-4 font-serif text-3xl font-bold text-white md:text-4xl">Know What SLN Products Offers</h2><div className="mx-auto mb-6 h-1 w-20 bg-amber-400" /><p className="mx-auto max-w-2xl text-lg text-emerald-100">Browse the products listed by our oil mill and contact us to confirm current availability before ordering.</p></div>
    <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
      <div className="rounded-lg border border-emerald-700 bg-emerald-800 p-6 text-white"><Droplet className="mb-4 h-9 w-9 text-amber-300" /><h3 className="mb-2 text-lg font-bold">Extracted edible oils</h3><p className="text-sm text-emerald-100">Sesame, coconut and groundnut oils, subject to current catalogue availability.</p></div>
      <div className="rounded-lg border border-emerald-700 bg-emerald-800 p-6 text-white"><ShoppingBag className="mb-4 h-9 w-9 text-amber-300" /><h3 className="mb-2 text-lg font-bold">Listed products only</h3><p className="text-sm text-emerald-100">Our website catalogue shows the products and pack options we currently offer.</p></div>
      <div className="rounded-lg border border-emerald-700 bg-emerald-800 p-6 text-white"><CheckCircle2 className="mb-4 h-9 w-9 text-amber-300" /><h3 className="mb-2 text-lg font-bold">Confirm before ordering</h3><p className="text-sm text-emerald-100">Contact SLN Products if you need help checking product availability or order details.</p></div>
    </div></div></section>
);
