import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface GalleryImage { url: string; alt: string; category: string; }
const optimizeCloudinary = (url: string, width: number) => url.replace('/image/upload/', `/image/upload/f_auto,q_auto:eco,w_${width}/`);

export const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const images: GalleryImage[] = [
    {url:"https://res.cloudinary.com/dh0wwy8i8/image/upload/v1688402615/sesame-1273412_pufmu4.jpg",alt:"White sesame seeds",category:"Products"},
    {url:"https://res.cloudinary.com/dh0wwy8i8/image/upload/v1688402623/black-sesame_ttxjcx.jpg",alt:"Black sesame seeds",category:"Products"},
    {url:"https://res.cloudinary.com/dh0wwy8i8/image/upload/v1688402595/Glass-bottle-of-sesame-oil-and-raw-sesame-seeds_1024x400_xdcmoq.webp",alt:"Sesame oil with sesame seeds",category:"Products"},
    {url:"https://res.cloudinary.com/dh0wwy8i8/image/upload/v1688486062/uploadtocloddy_p4ywhm.jpg",alt:"Groundnut oil",category:"Products"},
    {url:"https://res.cloudinary.com/dh0wwy8i8/image/upload/v1688404582/jug-coconut-oil-whit-coconut-put-dark-background_csh8dj.jpg",alt:"Coconut oil with fresh coconut",category:"Products"},
    {url:"https://res.cloudinary.com/dh0wwy8i8/image/upload/v1688402594/vecteezy_black-sesame-oil_2032171_jm3fjx.jpg",alt:"Black sesame oil",category:"Products"},
    {url:"https://res.cloudinary.com/dh0wwy8i8/image/upload/v1688402579/shutterstock277819244-825558_l_bxjcvl.jpg",alt:"Red chilli powder",category:"Products"},
    {url:"https://res.cloudinary.com/dh0wwy8i8/image/upload/v1688402608/spices-3331974_bkaxty.jpg",alt:"Assorted traditional spices",category:"Products"}
  ];
  useEffect(()=>{
    if(!selectedImage) return;
    const onKeyDown=(event:KeyboardEvent)=>{if(event.key==="Escape")setSelectedImage(null);};
    const previousOverflow=document.body.style.overflow; document.body.style.overflow="hidden";
    window.addEventListener("keydown",onKeyDown);
    return ()=>{window.removeEventListener("keydown",onKeyDown);document.body.style.overflow=previousOverflow;};
  },[selectedImage]);
  return <section id="gallery" className="py-20 bg-white"><div className="container mx-auto px-4 md:px-6">
    <div className="mb-16 text-center"><h2 className="mb-4 text-3xl font-serif font-bold text-emerald-900 md:text-4xl">Our Extracted Oils & Products</h2><div className="mx-auto mb-6 h-1 w-20 bg-amber-400"/><p className="mx-auto max-w-2xl text-lg text-gray-600">See examples of the oils, seeds and traditional food products offered by SLN Products. Check the online catalogue for current availability and prices.</p></div>
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">{images.map((image,index)=><button type="button" key={image.url} onClick={()=>setSelectedImage(image)} aria-label={`View ${image.alt}`} className="group relative overflow-hidden rounded-lg text-left shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-600"><img loading="lazy" decoding="async" width="900" height="600" src={optimizeCloudinary(image.url,900)} alt={image.alt} className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"/><span className="absolute bottom-3 left-3 rounded-full bg-emerald-800/90 px-3 py-1 text-sm text-white">{image.alt}</span></button>)}</div>
  </div>
  {selectedImage && <div role="dialog" aria-modal="true" aria-label={selectedImage.alt} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 pt-16 sm:p-6" onMouseDown={e=>{if(e.target===e.currentTarget)setSelectedImage(null);}}>
    <button type="button" onClick={()=>setSelectedImage(null)} aria-label="Close image" className="absolute right-3 top-3 z-[101] flex h-12 w-12 items-center justify-center rounded-full bg-white text-emerald-950 shadow-lg sm:right-5 sm:top-5"><X size={28}/></button>
    <div className="flex max-h-full w-full max-w-5xl flex-col items-center"><img loading="eager" decoding="async" src={optimizeCloudinary(selectedImage.url,1600)} alt={selectedImage.alt} className="max-h-[78vh] w-full rounded-lg object-contain"/><p className="mt-3 text-center text-white">{selectedImage.alt}</p></div>
  </div>}
  </section>;
};
