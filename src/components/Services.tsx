import React from "react";
import { Droplet, Package, ShoppingBag } from "lucide-react";

interface ProductInfo { icon: React.ReactNode; title: string; description: string; }
const ProductCard: React.FC<ProductInfo> = ({ icon, title, description }) => (
  <div className="h-full rounded-lg border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:shadow-lg">
    <div className="mb-4 text-emerald-700">{icon}</div>
    <h3 className="mb-3 font-serif text-xl font-bold text-emerald-900">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);
export const Services: React.FC = () => {
  const products: ProductInfo[] = [
    { icon: <Droplet className="h-10 w-10" />, title: "Extracted edible oils", description: "Explore the edible oils made and sold by SLN Products, including sesame, coconut and groundnut oils. Check the catalogue for current availability." },
    { icon: <Package className="h-10 w-10" />, title: "Seeds and traditional products", description: "Selected seeds and traditional food products are also available. Product details and current pack options are shown in our catalogue." },
    { icon: <ShoppingBag className="h-10 w-10" />, title: "Retail and wholesale orders", description: "Choose the products and quantities listed by SLN Products. Contact us to confirm availability and order details." },
  ];
  return <section id="products-we-offer" className="bg-gray-50 py-20"><div className="container mx-auto px-4 md:px-6"><div className="mb-16 text-center"><h2 className="mb-4 font-serif text-3xl font-bold text-emerald-900 md:text-4xl">Extracted Oils &amp; Products We Sell</h2><div className="mx-auto mb-6 h-1 w-20 bg-amber-400" /><p className="mx-auto max-w-2xl text-lg text-gray-600">SLN Products focuses on our own listed extracted edible oils and selected mill products. We are not a supplier of every cooking-oil brand or variety.</p></div><div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product.title} {...product} />)}</div></div></section>;
};
