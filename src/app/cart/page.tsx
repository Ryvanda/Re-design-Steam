import Link from "next/link";
import { FEATURED_GAMES } from "@/lib/dummy-data";

export default function CartPage() {
  // Using a single item to simulate the cart based on the screenshot
  const cartItem = FEATURED_GAMES[0];
  const itemPrice = cartItem.price;

  return (
    <div className="max-w-[940px] mx-auto px-4 py-8">
      {/* Secondary Nav */}
      <div className="flex items-center gap-6 mb-8 text-[13px] text-white/70">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search Store" 
            className="bg-[#316282]/30 text-white pl-10 pr-4 py-1.5 rounded-full border border-transparent focus:border-[#1a9fff] focus:bg-[#316282]/50 outline-none w-[220px]"
          />
        </div>
        <Link href="#" className="hover:text-white">Discover</Link>
        <Link href="#" className="hover:text-white">Browse</Link>
        <Link href="#" className="hover:text-white">News</Link>
        <Link href="/wishlist" className="hover:text-white">Wishlist</Link>
        <span className="text-white font-bold">Cart</span>
        <Link href="/download" className="hover:text-white">Download</Link>
      </div>

      <h1 className="text-3xl font-bold text-white mb-6">Cart</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          {/* Cart Item List */}
          <div className="space-y-2 mb-6">
            <div className="bg-[#181a21] border border-[#2d3b48] flex items-center justify-between p-3 rounded-md">
              <div className="flex items-center gap-4">
                <img src={cartItem.image} alt={cartItem.title} className="w-[160px] h-[75px] object-cover rounded" />
                <div>
                  <h3 className="text-white text-lg font-medium">{cartItem.title}</h3>
                  <span className="text-[#8f98a0] text-xs">Windows</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                 <div className="text-right">
                    <div className="text-white font-medium">${itemPrice}</div>
                 </div>
                 <button className="text-[#67707b] hover:text-white p-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                 </button>
              </div>
            </div>
          </div>

          {/* Cart Total Section */}
          <div className="bg-[#181a21] border border-[#2d3b48] rounded-md p-6">
            <div className="flex justify-between items-center mb-8 border-b border-[#2d3b48] pb-4">
              <span className="text-white text-lg">Estimated total <span className="text-[#8f98a0] text-sm">1</span></span>
              <div className="flex items-center gap-4">
                <span className="text-white text-xl font-bold">${itemPrice}</span>
                <button className="text-red-500 hover:text-red-400 p-1">
                   <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                </button>
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <Link href="/" className="bg-[#2d3b48] hover:bg-[#364655] text-white px-6 py-2.5 rounded text-sm w-full md:w-auto text-center transition-colors">
                Continue Shopping
              </Link>
              <div className="flex gap-4 w-full md:w-auto">
                <button className="flex-1 md:flex-none bg-[#3b5a96] hover:bg-[#4b71b8] text-white px-6 py-2.5 rounded text-sm transition-colors">
                  Purchase as a Gift
                </button>
                <button className="flex-1 md:flex-none bg-[#3b5a96] hover:bg-[#4b71b8] text-white px-6 py-2.5 rounded text-sm transition-colors">
                  Purchase for Myself
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-[300px]">
           <h3 className="text-white text-sm font-medium mb-4 uppercase">DLCs you might be interested in</h3>
           <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="bg-[#181a21] border border-[#2d3b48] rounded overflow-hidden">
                  <img src={cartItem.image} alt="DLC" className="w-full h-auto" />
                  <div className="p-3">
                     <div className="flex justify-between items-center mb-2">
                        <span className="text-white font-medium">{cartItem.title}</span>
                        <button className="text-[#8f98a0] hover:text-white bg-[#2d3b48] p-1.5 rounded">
                           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                        </button>
                     </div>
                     <div className="flex justify-between items-center mt-4">
                        <span className="text-[#8f98a0] text-xs">Windows</span>
                        <div className="flex items-center gap-2">
                           {i === 2 && <span className="bg-[#4c6b22] text-[#a4d007] px-1 text-xs">-34%</span>}
                           <span className="text-white text-sm">${i === 2 ? "23.09" : "34.99"}</span>
                           <button className="bg-[#3b5a96] hover:bg-[#4b71b8] text-white px-3 py-1 text-xs rounded transition-colors">
                              Add to Cart
                           </button>
                        </div>
                     </div>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
