import Link from "next/link";
import { FEATURED_GAMES, SPECIAL_OFFERS } from "@/lib/dummy-data";

export default async function DetailPage({ params }: { params: { id: string } }) {
  // Await the params before using them as per Next.js 15 rules for dynamic routes
  const resolvedParams = await params;
  
  const allGames = [...FEATURED_GAMES, ...SPECIAL_OFFERS];
  const game = allGames.find((g) => g.id === resolvedParams.id) || FEATURED_GAMES[0];

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-8">
      {/* Game Title & Breadcrumb */}
      <div className="mb-6">
        <div className="text-[#8f98a0] text-xs mb-2">
          All Games {'>'} RPG Games {'>'} {game.title}
        </div>
        <h1 className="text-3xl font-bold text-white">{game.title}</h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 mb-12">
        {/* Media Gallery (Left) */}
        <div className="flex-[2] bg-black">
          <img src={game.image} alt={game.title} className="w-full h-auto object-cover" />
          {/* Thumbnails placeholder */}
          <div className="flex gap-2 p-2 bg-[#1b2838] overflow-x-auto">
             <img src={game.image} alt="thumb" className="w-[120px] h-[65px] border-2 border-white opacity-100 cursor-pointer" />
             <div className="w-[120px] h-[65px] bg-[#2d3b48] opacity-60 hover:opacity-100 cursor-pointer"></div>
             <div className="w-[120px] h-[65px] bg-[#2d3b48] opacity-60 hover:opacity-100 cursor-pointer"></div>
             <div className="w-[120px] h-[65px] bg-[#2d3b48] opacity-60 hover:opacity-100 cursor-pointer"></div>
             <div className="w-[120px] h-[65px] bg-[#2d3b48] opacity-60 hover:opacity-100 cursor-pointer"></div>
          </div>
        </div>

        {/* Game Info (Right) */}
        <div className="flex-1 flex flex-col gap-4">
          <img src={game.image} alt={game.title} className="w-full rounded" />
          <p className="text-[#c6d4df] text-sm leading-relaxed">
            THE NEW FANTASY ACTION RPG. Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.
          </p>
          
          <div className="text-[#556772] text-xs flex flex-col gap-1 mt-2">
             <div className="flex">
                <span className="w-24">RECENT REVIEWS:</span>
                <span className="text-[#66c0f4]">Very Positive</span>
             </div>
             <div className="flex">
                <span className="w-24">ALL REVIEWS:</span>
                <span className="text-[#66c0f4]">Very Positive</span>
             </div>
             <div className="flex mt-2">
                <span className="w-24">RELEASE DATE:</span>
                <span className="text-[#8f98a0]">Feb 24, 2022</span>
             </div>
             <div className="flex mt-2">
                <span className="w-24">DEVELOPER:</span>
                <span className="text-[#66c0f4]">FromSoftware Inc.</span>
             </div>
             <div className="flex">
                <span className="w-24">PUBLISHER:</span>
                <span className="text-[#66c0f4]">FromSoftware Inc., Bandai Namco</span>
             </div>
          </div>

          <div className="mt-auto">
             <div className="text-xs text-[#556772] mb-1">Popular user-defined tags for this product:</div>
             <div className="flex flex-wrap gap-1">
                {(game.tags || ['Action', 'RPG', 'Dark Fantasy']).map(tag => (
                   <span key={tag} className="bg-[#22303f] hover:bg-[#66c0f4] hover:text-white text-[#66c0f4] text-xs px-2 py-1 rounded-sm cursor-pointer transition-colors">
                     {tag}
                   </span>
                ))}
             </div>
          </div>
        </div>
      </div>

      {/* Purchase Section */}
      <div className="max-w-[800px]">
         <div className="relative overflow-hidden rounded bg-gradient-to-r from-[#181a21] to-[#202d39] p-6 mb-8 flex justify-between items-center shadow-lg">
            <div>
               <h2 className="text-xl text-white mb-1">Buy {game.title}</h2>
               <div className="text-[#c6d4df] text-xs flex gap-2">
                  <span className="bg-[#3b5a96]/40 px-2 py-1 rounded">Windows</span>
               </div>
            </div>
            
            <div className="bg-black/50 p-1.5 rounded flex items-center">
               {game.discount > 0 && (
                 <span className="bg-[#4c6b22] text-[#a4d007] px-2 py-1 text-xl font-bold">-{game.discount}%</span>
               )}
               <div className="flex flex-col items-end px-4">
                  {game.discount > 0 && (
                    <span className="text-[#738895] line-through text-xs">${game.price}</span>
                  )}
                  <span className="text-[#a4d007] text-lg">${(game.price * (1 - (game.discount || 0) / 100)).toFixed(2)}</span>
               </div>
               <Link href="/cart" className="bg-gradient-to-r from-[#75b022] to-[#588a1b] hover:from-[#8ed629] hover:to-[#6aa621] text-white px-6 py-2 rounded shadow text-sm transition-all">
                  Add to Cart
               </Link>
            </div>
         </div>

         {/* DLCs or Editions (Dummy) */}
         <div className="bg-[#181a21] p-4 rounded mb-8">
            <h3 className="text-white mb-4 uppercase tracking-wider text-sm font-bold">Content for this game</h3>
            <div className="flex items-center justify-between border-b border-[#2d3b48] py-2">
               <div className="flex items-center gap-4">
                  <div className="w-4 h-4 bg-[#2d3b48]"></div>
                  <span className="text-[#c6d4df] text-sm">Shadow of the Erdtree</span>
               </div>
               <div className="flex items-center gap-4 text-sm">
                  <span className="text-white">$39.99</span>
                  <Link href="/cart" className="bg-[#2d3b48] hover:bg-[#364655] text-white px-3 py-1 rounded text-xs">Add to Cart</Link>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
