import Link from "next/link";
import Logo from "./Logo";
import { Space_Grotesk } from "next/font/google";

// ✅ Font import
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

type NavbarLinkType = {
  title: string;
  href: string;
};

const Navbar = () => {
  const NavbarLink: NavbarLinkType[] = [
    { title: "Features", href: "/Features" },
    { title: "Install", href: "/Install" },
    { title: "Docs", href: "/Docs" },
    { title: "Community", href: "/Community" },
  ];

  return (
    <nav
      className={`w-full flex items-center justify-around  py-3 
      border-b border-white/10 bg-[#161525] ${spaceGrotesk.className}`}
    >
      {/* Left: Logo */}
      <div className="flex items-center gap-2">
        <Logo />
        <Link href={"/"}>
          <span className="text-base font-bold tracking-tight text-white">
            cbs
          </span>
        </Link>
      </div>

      {/* Center: Links */}
      <div className="hidden md:flex items-center gap-8">
        {NavbarLink.map(({ title, href }) => (
          <Link
            key={title}
            href={href}
            className=" text-sm text-gray-500 hover:text-white transition-colors font-semibold"
          >
            {title}
          </Link>
        ))}
      </div>

      {/* Right: Action */}
      <div className="flex items-center gap-4">
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://github.com/amanasthana1111/create-backend-setup"
          className="text-gray-400 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
        </a>

        <Link href={"https://www.npmjs.com/package/create-backend-setup"} className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition font-medium">
          Get Started
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
