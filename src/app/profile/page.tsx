export default function ProfilePage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 py-8">
      <div className="bg-[#1b2838] p-8 relative min-h-[400px]">
        {/* Background Image Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1b2838] to-transparent z-0"></div>
        <img src="https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg" className="absolute inset-0 w-full h-[300px] object-cover opacity-20 z-0" alt="bg" />
        
        <div className="relative z-10 flex items-end gap-6 mb-8 pt-20">
          <div className="w-[164px] h-[164px] border-4 border-[#2d3b48] bg-black">
             <img src="https://avatars.steamstatic.com/fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb_full.jpg" alt="avatar" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-3xl text-white font-bold mb-2">Demo User</h1>
            <div className="text-[#8f98a0] text-sm">Indonesia</div>
          </div>
          <div className="ml-auto">
             <div className="bg-[#1b2838] border border-[#2d3b48] rounded p-2 text-center text-white text-xs px-4">
                Level <span className="text-[#1a9fff] text-xl block">15</span>
             </div>
          </div>
        </div>

        <div className="relative z-10 flex gap-8">
           <div className="flex-[2]">
              <div className="text-[#8f98a0] text-sm mb-4">No information given.</div>
              <div className="mt-8">
                 <h3 className="text-white mb-2 uppercase text-sm tracking-wider font-medium">Recent Activity</h3>
                 <div className="bg-[#000000]/30 p-4 border border-[#2d3b48] flex gap-4">
                    <img src="https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg" alt="game" className="w-[120px] object-cover" />
                    <div>
                       <div className="text-white font-medium">Elden Ring</div>
                       <div className="text-[#8f98a0] text-xs">45 hrs on record</div>
                       <div className="text-[#8f98a0] text-xs mt-2">Last played today</div>
                    </div>
                 </div>
              </div>
           </div>
           
           <div className="flex-1">
              <div className="bg-[#000000]/30 p-4 border border-[#2d3b48]">
                 <h3 className="text-white mb-2 uppercase text-sm tracking-wider font-medium">Currently Online</h3>
                 <div className="text-[#8f98a0] text-xs mb-4">Games 45</div>
                 <div className="text-[#8f98a0] text-xs mb-4">Friends 12</div>
                 <div className="text-[#8f98a0] text-xs mb-4">Groups 3</div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
