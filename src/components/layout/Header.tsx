import Link from "next/link";
import { Download, Globe, User } from "lucide-react";

export function Header() {
  return (
    <header className="bg-[#171d25] border-b border-[#2d3b48]">
      <div className="max-w-[1200px] mx-auto px-4 h-[104px] flex items-center justify-between">
        <div className="flex items-center gap-12">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-white tracking-widest flex items-center">
              STEAM<sup className="text-xs ml-1">&reg;</sup>
            </span>
          </Link>

          {/* Main Navigation */}
          <nav className="flex items-center gap-6 text-[15px] font-medium text-[#dcdedf]">
            <Link href="/" className="hover:text-white pb-1 border-b-2 border-transparent hover:border-[#1a9fff]">STORE</Link>
            <Link href="#" className="hover:text-white pb-1 border-b-2 border-transparent hover:border-[#1a9fff]">COMMUNITY</Link>
            <Link href="/settings" className="hover:text-white pb-1 border-b-2 border-transparent hover:border-[#1a9fff]">SETTINGS</Link>
            <Link href="#" className="hover:text-white pb-1 border-b-2 border-transparent hover:border-[#1a9fff]">ABOUT</Link>
            <Link href="/support" className="hover:text-white pb-1 border-b-2 border-transparent hover:border-[#1a9fff]">SUPPORT</Link>
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-6">
          <button className="text-[#dcdedf] hover:text-white">
            <Globe className="w-5 h-5" />
          </button>
          <Link href="/login" className="flex items-center gap-2 text-[#dcdedf] hover:text-white text-[15px]">
            <User className="w-5 h-5" />
            <span>Sign In</span>
          </Link>
          <Link href="/download" className="bg-[#1a9fff] hover:bg-[#33b1ff] text-white px-6 py-2 rounded flex items-center gap-2 text-[15px] font-medium transition-colors">
            <Download className="w-4 h-4" />
            <span>Download</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
