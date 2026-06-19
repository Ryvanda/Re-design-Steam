export default function DownloadPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 py-16 flex flex-col items-center text-center">
      <h1 className="text-4xl text-white font-bold mb-6">Steam, The Ultimate Online Game Platform.</h1>
      <p className="text-[#c6d4df] max-w-2xl mx-auto mb-12 text-lg">
         With nearly 30,000 games from AAA to indie and everything in-between. Enjoy exclusive deals, automatic game updates, and other great perks.
      </p>
      
      <button className="bg-gradient-to-r from-[#75b022] to-[#588a1b] hover:from-[#8ed629] hover:to-[#6aa621] text-white px-12 py-4 rounded-lg shadow-lg text-2xl font-medium mb-6">
         Install Steam
      </button>
      
      <div className="flex gap-4 items-center justify-center text-[#8f98a0]">
         <span>Available on:</span>
         <span className="flex items-center gap-2 border border-[#8f98a0] px-3 py-1 rounded cursor-pointer hover:text-white hover:border-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg> Windows
         </span>
         <span className="flex items-center gap-2 border border-[#8f98a0] px-3 py-1 rounded cursor-pointer hover:text-white hover:border-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg> Mac
         </span>
      </div>
      
      <div className="mt-16 w-full max-w-4xl">
         <img src="https://store.cloudflare.steamstatic.com/public/images/v6/about/pc_image.png" alt="Steam Client" className="w-full h-auto drop-shadow-2xl" />
      </div>
    </div>
  );
}
