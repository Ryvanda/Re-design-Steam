import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#171a21] pt-12 pb-24 border-t border-[#363c44] mt-20">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          {/* Logo & Copyright */}
          <div className="flex-1 text-[#8f98a0] text-sm max-w-2xl">
            <div className="mb-4 text-white text-xl font-bold flex items-center">
              VALVE <span className="mx-2">|</span> STEAM
            </div>
            <p>
              &copy; 2023 Valve Corporation. All rights reserved. All trademarks are property of their respective owners in the US and other countries.
              VAT included in all prices where applicable.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col md:flex-row gap-12 text-[#8f98a0] text-sm">
            <div className="flex flex-col gap-3">
              <Link href="#" className="hover:text-white">About Valve</Link>
              <Link href="#" className="hover:text-white">Jobs</Link>
              <Link href="#" className="hover:text-white">Steamworks</Link>
              <Link href="#" className="hover:text-white">Steam Distribution</Link>
              <Link href="/support" className="hover:text-white">Support</Link>
            </div>
            <div className="flex flex-col gap-3">
              <Link href="#" className="hover:text-white">Privacy Policy</Link>
              <Link href="#" className="hover:text-white">Legal</Link>
              <Link href="#" className="hover:text-white">Steam Subscriber Agreement</Link>
              <Link href="#" className="hover:text-white">Refunds</Link>
              <Link href="#" className="hover:text-white">Cookies</Link>
            </div>
          </div>
          
          {/* Socials */}
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 bg-[#2d3b48] hover:bg-[#364655] rounded-full flex items-center justify-center text-white transition-colors">
               f
            </a>
            <a href="#" className="w-10 h-10 bg-[#2d3b48] hover:bg-[#364655] rounded-full flex items-center justify-center text-white transition-colors">
               X
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
