export default function SettingsPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 py-8 flex gap-8">
       {/* Sidebar */}
       <div className="w-[240px]">
          <h2 className="text-white text-xl font-bold mb-4 uppercase tracking-widest">Settings</h2>
          <div className="flex flex-col gap-1 text-[13px] font-medium text-[#8f98a0]">
             <a href="#" className="text-white bg-[#3d4450] px-3 py-2 rounded">Account</a>
             <a href="#" className="hover:text-white px-3 py-2">Friends & Chat</a>
             <a href="#" className="hover:text-white px-3 py-2">Family</a>
             <a href="#" className="hover:text-white px-3 py-2">In-Game</a>
             <a href="#" className="hover:text-white px-3 py-2">Interface</a>
             <a href="#" className="hover:text-white px-3 py-2">Notifications</a>
             <a href="#" className="hover:text-white px-3 py-2">Downloads</a>
             <a href="#" className="hover:text-white px-3 py-2">Storage</a>
          </div>
       </div>
       
       {/* Content */}
       <div className="flex-1 bg-[#181a21] p-8 border border-[#2d3b48] min-h-[500px]">
          <h3 className="text-white text-2xl font-normal mb-8">Account Details</h3>
          
          <div className="space-y-6">
             <div className="flex justify-between items-center border-b border-[#2d3b48] pb-4">
                <div>
                   <div className="text-white font-medium">Contact Info</div>
                   <div className="text-[#8f98a0] text-sm">user@test.com</div>
                </div>
                <button className="bg-[#2d3b48] hover:bg-[#364655] text-white px-4 py-1.5 rounded text-sm transition-colors">
                   Change Email
                </button>
             </div>
             
             <div className="flex justify-between items-center border-b border-[#2d3b48] pb-4">
                <div>
                   <div className="text-white font-medium">Security Status</div>
                   <div className="text-[#a4d007] text-sm">Steam Guard Mobile Authenticator enabled</div>
                </div>
                <button className="bg-[#2d3b48] hover:bg-[#364655] text-white px-4 py-1.5 rounded text-sm transition-colors">
                   Manage Steam Guard
                </button>
             </div>
          </div>
       </div>
    </div>
  );
}
