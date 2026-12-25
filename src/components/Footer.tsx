import React from "react";
import { Droplet, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

const socials = [
  { label: "Facebook", Icon: Facebook, href: import.meta.env.VITE_FACEBOOK_URL },
  { label: "Twitter", Icon: Twitter, href: import.meta.env.VITE_TWITTER_URL },
  { label: "LinkedIn", Icon: Linkedin, href: import.meta.env.VITE_LINKEDIN_URL },
  { label: "Instagram", Icon: Instagram, href: import.meta.env.VITE_INSTAGRAM_URL },
].filter((item) => Boolean(item.href));


export const Footer: React.FC = () => {


  return <footer className="bg-emerald-950 text-white">
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center"><Droplet className="h-8 w-8 text-emerald-300" /><span className="ml-2 text-xl font-serif font-bold text-white">SLN Products</span></div>
          <p className="mb-6 text-emerald-100">SLN Products · Sri Lakshmi Narayana Oil Mills. We make and sell extracted edible oils and selected traditional food products.</p>
          <div className="flex space-x-4">{socials.map(({label, Icon, href}) => <a key={label} href={href} aria-label={label} title={label} target="_blank" rel="noopener noreferrer" className="text-emerald-100 transition-colors hover:text-white"><Icon className="h-5 w-5" /></a>)}</div>
        </div>
        <div><h3 className="mb-4 text-lg font-bold text-white">Quick Links</h3><ul className="space-y-2">{["Home","About","Process","Gallery","Contact"].map(item=><li key={item}><a href={`/#${item.toLowerCase()}`} className="text-emerald-100 transition-colors hover:text-white">{item}</a></li>)}<li><Link to="/blog" className="text-emerald-100 hover:text-white">Blog</Link></li><li><span className="text-amber-300">Online Store — Coming Soon</span></li></ul></div>
        <div><h3 className="mb-4 text-lg font-bold text-white">Our Products</h3><ul className="space-y-2">{["Sesame oil","Coconut oil","Groundnut oil","Sesame seeds","Black sesame seeds","Black sesame oil for pooja","Guntur red chilli powder"].map(item=><li key={item}><a href="https://wa.me/c/917396236286" target="_blank" rel="noreferrer" className="text-emerald-100 hover:text-white">{item}</a></li>)}</ul></div>
        <div><h3 className="mb-4 text-lg font-bold text-white">Need Product Details?</h3><p className="mb-4 text-emerald-100">Have a question about our oils or other products? Contact our team directly.</p><a href="https://wa.me/c/917396236286" target="_blank" rel="noopener noreferrer" className="inline-flex rounded-md bg-emerald-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-emerald-500">Browse WhatsApp Catalogue</a></div>
      </div>
      <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-emerald-800 pt-6 md:flex-row">
        <p className="text-sm text-emerald-100">© {new Date().getFullYear()} SLN Products. All rights reserved.</p>
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm"><Link to="/privacy-policy" className="text-emerald-100 hover:text-white">Privacy Policy</Link><Link to="/terms-of-service" className="text-emerald-100 hover:text-white">Terms of Service</Link><a href="/sitemap.xml" className="text-emerald-100 hover:text-white">Sitemap</a></div>
      </div>
    </div>
  </footer>;
};
