export default function SupportPage() {
  return (
    <div className="max-w-[940px] mx-auto px-4 py-8">
      <h1 className="text-3xl text-white font-bold mb-8 text-center uppercase tracking-widest">Steam Support</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[600px] mx-auto">
         <a href="/cs" className="bg-[#181a21] border border-[#2d3b48] hover:bg-[#2d3b48] p-6 flex flex-col items-center justify-center text-center gap-4 transition-colors">
            <div className="w-12 h-12 bg-[#364655] rounded-full flex items-center justify-center text-white">?</div>
            <div className="text-[#1a9fff] font-medium text-lg">Games, Software, etc.</div>
         </a>
         <a href="/cs" className="bg-[#181a21] border border-[#2d3b48] hover:bg-[#2d3b48] p-6 flex flex-col items-center justify-center text-center gap-4 transition-colors">
            <div className="w-12 h-12 bg-[#364655] rounded-full flex items-center justify-center text-white">$</div>
            <div className="text-[#1a9fff] font-medium text-lg">Purchases</div>
         </a>
         <a href="/cs" className="bg-[#181a21] border border-[#2d3b48] hover:bg-[#2d3b48] p-6 flex flex-col items-center justify-center text-center gap-4 transition-colors">
            <div className="w-12 h-12 bg-[#364655] rounded-full flex items-center justify-center text-white">M</div>
            <div className="text-[#1a9fff] font-medium text-lg">My Account</div>
         </a>
         <a href="/cs" className="bg-[#181a21] border border-[#2d3b48] hover:bg-[#2d3b48] p-6 flex flex-col items-center justify-center text-center gap-4 transition-colors">
            <div className="w-12 h-12 bg-[#364655] rounded-full flex items-center justify-center text-white">C</div>
            <div className="text-[#1a9fff] font-medium text-lg">Steam Client</div>
         </a>
      </div>
    </div>
  );
}
