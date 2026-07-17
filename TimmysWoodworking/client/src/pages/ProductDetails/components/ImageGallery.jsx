import { useState } from 'react';
export default function ImageGallery({ images, name }) {
  const [active, setActive] = useState(0);
  const current = images[active]?.url || images[0]?.url;
  return <div><img src={current} alt={name} className="aspect-square w-full rounded-lg object-cover" /><div className="mt-4 grid grid-cols-4 gap-3">{images.map((image, index) => <button key={image.url} onClick={() => setActive(index)}><img src={image.url} alt={image.alt || name} className={`aspect-square rounded-md object-cover ring-2 ${active === index ? 'ring-[#7a4a28]' : 'ring-transparent'}`} /></button>)}</div></div>;
}
