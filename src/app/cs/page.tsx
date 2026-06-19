export default function CsPage() {
  return (
    <div className="max-w-[940px] mx-auto px-4 py-8">
      <div className="text-[#8f98a0] text-xs mb-4">Home {'>'} Customer Service</div>
      <h1 className="text-3xl text-white font-bold mb-6">Customer Service</h1>
      
      <div className="bg-[#181a21] p-8 border border-[#2d3b48]">
         <h2 className="text-white text-xl mb-4">Submit a request</h2>
         <form className="space-y-4">
            <div>
               <label className="block text-[#8f98a0] text-sm mb-2">Email address</label>
               <input type="text" className="w-full bg-[#32353c] text-white p-2 rounded outline-none focus:ring-1 focus:ring-[#1a9fff]" />
            </div>
            <div>
               <label className="block text-[#8f98a0] text-sm mb-2">Subject</label>
               <input type="text" className="w-full bg-[#32353c] text-white p-2 rounded outline-none focus:ring-1 focus:ring-[#1a9fff]" />
            </div>
            <div>
               <label className="block text-[#8f98a0] text-sm mb-2">Description</label>
               <textarea rows={6} className="w-full bg-[#32353c] text-white p-2 rounded outline-none focus:ring-1 focus:ring-[#1a9fff]"></textarea>
            </div>
            <button className="bg-[#1a9fff] hover:bg-[#33b1ff] text-white px-6 py-2 rounded">
               Submit
            </button>
         </form>
      </div>
    </div>
  );
}
