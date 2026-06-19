import Link from "next/link";
import { FEATURED_GAMES, SPECIAL_OFFERS } from "@/lib/dummy-data";

export default function Home() {
  const mainFeatured = FEATURED_GAMES[0];

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-8">
      {/* Secondary Nav & Search */}
      <div className="flex items-center gap-6 mb-8 text-[13px] text-white/70">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search Store" 
            className="bg-[#316282]/30 text-white pl-10 pr-4 py-1.5 rounded-sm border border-transparent focus:border-[#1a9fff] focus:bg-[#316282]/50 outline-none w-[220px]"
          />
          <svg className="w-4 h-4 absolute left-3 top-2 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>
        <Link href="#" className="hover:text-white">Discover</Link>
        <Link href="#" className="hover:text-white">Browse</Link>
        <Link href="#" className="hover:text-white">News</Link>
        <Link href="/wishlist" className="hover:text-white">Wishlist</Link>
        <Link href="/cart" className="hover:text-white">Cart</Link>
        <Link href="/download" className="hover:text-white">Download</Link>
      </div>

      {/* Featured Section */}
      <h2 className="text-white text-xl font-normal mb-4 uppercase tracking-wider">Featured & Recommended</h2>
      <div className="bg-[#0a141d] shadow-[0_0_15px_rgba(0,0,0,0.5)] mb-12">
        <Link href={`/detail/${mainFeatured.id}`} className="flex flex-col md:flex-row group relative overflow-hidden">
           <img 
            src={mainFeatured.image} 
            alt={mainFeatured.title} 
            className="w-full md:w-[65%] object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="flex-1 p-4 md:p-6 bg-gradient-to-r from-transparent to-[#0a141d] flex flex-col justify-between">
            <div>
              <h3 className="text-2xl text-white mb-4">{mainFeatured.title}</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {mainFeatured.tags.map(tag => (
                  <span key={tag} className="bg-[#384959] text-[#c6d4df] text-xs px-2 py-1 rounded-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="flex items-center justify-end md:justify-start gap-4">
               {mainFeatured.os.map(os => (
                  <span key={os} className="text-[#c6d4df] text-xs uppercase bg-[#202d39] px-2 py-1 rounded">
                    {os}
                  </span>
               ))}
               <div className="text-white text-lg ml-auto">
                 ${mainFeatured.price}
               </div>
            </div>
          </div>
        </Link>
      </div>

      {/* Special Offers Section */}
      <h2 className="text-white text-xl font-normal mb-4 uppercase tracking-wider">Special Offers</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SPECIAL_OFFERS.map(game => {
          const finalPrice = (game.price * (1 - game.discount / 100)).toFixed(2);
          return (
            <Link key={game.id} href={`/detail/${game.id}`} className="group relative block overflow-hidden bg-[#202d39]">
               <img src={game.image} alt={game.title} className="w-full object-cover transition-transform duration-500 group-hover:scale-105" />
               <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex justify-between items-end">
                 <div>
                   <h4 className="text-white font-medium shadow-black drop-shadow-md">{game.title}</h4>
                   <div className="text-[#a4d007] text-xs mt-1">Offer ends soon</div>
                 </div>
                 <div className="flex items-center bg-black/50 p-1 rounded">
                    <span className="bg-[#4c6b22] text-[#a4d007] px-2 py-1 text-lg font-bold">-{game.discount}%</span>
                    <div className="flex flex-col items-end px-2">
                       <span className="text-[#738895] line-through text-xs">${game.price}</span>
                       <span className="text-[#a4d007] text-sm">${finalPrice}</span>
                    </div>
                 </div>
               </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
