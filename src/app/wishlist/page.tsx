export default function WishlistPage() {
  return (
    <div className="max-w-[940px] mx-auto px-4 py-8">
      <h1 className="text-3xl text-white font-bold mb-6">Demo User&apos;s Wishlist</h1>
      
      <div className="bg-[#181a21] border border-[#2d3b48] flex items-center justify-between p-3 rounded-md mb-2">
         <div className="flex items-center gap-4">
            <img src="https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1086940/header.jpg" alt="Baldur" className="w-[160px] h-[75px] object-cover rounded" />
            <div>
               <h3 className="text-white text-lg font-medium">Baldur&apos;s Gate 3</h3>
               <span className="text-[#8f98a0] text-xs">Added on Jun 19, 2024</span>
            </div>
         </div>
         <div className="flex flex-col items-end gap-2">
            <div className="text-white font-medium">$59.99</div>
            <button className="bg-[#2d3b48] hover:bg-[#364655] text-white px-4 py-1 rounded text-sm transition-colors">
               Add to Cart
            </button>
         </div>
      </div>
    </div>
  );
}
