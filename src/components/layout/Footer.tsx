import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-[#171a21] pt-10 pb-20 border-t border-[#2d3b48]/40 mt-16">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          {/* Logo & Copyright */}
          <div className="flex-shrink-0 max-w-xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-[#2d3b48] px-3 py-1.5 rounded text-white font-bold text-sm tracking-widest border border-[#3d4d5c]">
                VALVE
              </div>
              <div className="flex items-center gap-1.5">
                <img src="/steam-logo-icon.png" alt="Steam" className="w-6 h-6 object-contain opacity-70" />
                <span className="text-[#c6d4df] font-bold text-lg tracking-wider">STEAM</span>
              </div>
            </div>
            <p className="text-[#8f98a0] text-[11px] leading-relaxed">
              © 2023 Valve Corporation. All rights reserved. All trademarks are property of their respective owners in the US and other countries.
              VAT included in all prices where applicable.
            </p>
          </div>

          {/* Link Columns */}
          <div className="flex flex-wrap gap-10 text-[#8f98a0] text-[12px]">
            <div className="flex flex-col gap-2.5">
              <Link href="#" className="hover:text-white transition-colors">About Valve</Link>
              <Link href="#" className="hover:text-white transition-colors">Jobs</Link>
              <Link href="#" className="hover:text-white transition-colors">Steamworks</Link>
              <Link href="#" className="hover:text-white transition-colors">Steam Distribution</Link>
              <Link href="/support" className="hover:text-white transition-colors">Support</Link>
            </div>
            <div className="flex flex-col gap-2.5">
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors">Legal</Link>
              <Link href="#" className="hover:text-white transition-colors">Steam Subscriber Agreement</Link>
              <Link href="#" className="hover:text-white transition-colors">Refunds</Link>
              <Link href="#" className="hover:text-white transition-colors">Cookies</Link>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex gap-3">
            <a href="#" className="w-9 h-9 bg-[#2d3b48] hover:bg-[#3d4d5c] rounded flex items-center justify-center text-[#c6d4df] hover:text-white transition-colors text-sm font-bold">
              f
            </a>
            <a href="#" className="w-9 h-9 bg-[#2d3b48] hover:bg-[#3d4d5c] rounded flex items-center justify-center text-[#c6d4df] hover:text-white transition-colors text-sm font-bold">
              X
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
