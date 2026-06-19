import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { useState } from "react";
import { motion } from "motion/react";
import Logo from "@/custom/logo";
import WalletModal from "@/components/WalletModal";
import { useAccount } from "wagmi";

// Truncate address for display: 0x1234...abcd
function truncateAddress(address) {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export default function NavbarDemo() {
  const navItems = [
    { name: "About",      link: "#about",      offset: 100 },
    { name: "Collection", link: "#collection", offset: 100 },
    { name: "Roadmap",    link: "#roadmap",    offset: 100 },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);

  // useAccount gives us the connected wallet's address and connection status
  const { address, isConnected } = useAccount();

  const ConnectButton = ({ className = "" }) => (
    <button
      onClick={() => setIsWalletModalOpen(true)}
      className={`px-7 py-2 cursor-pointer border-[3px] border-[#21E786] text-white text-sm font-bakbak transition-all hover:bg-[#21E786]/10 ${className}`}
    >
      {isConnected ? truncateAddress(address) : "CONNECT WALLET"}
    </button>
  );

  return (
    <>
      <motion.div
        // initial={{ y: -100, opacity: 0 }}
        // animate={{ y: 0, opacity: 1 }}
        // transition={{ duration: 0.5, ease: "easeInOut", delay: 3.5 }}
        className="sticky top-0 w-full z-99999"
      >
        <Navbar>
          {/* Desktop Navigation */}
          <NavBody>
            <Logo />
            <NavItems items={navItems} />
            <div className="relative flex items-center gap-4 cursor-pointer">
              <ConnectButton />
            </div>
          </NavBody>

          {/* Mobile Navigation */}
          <MobileNav>
            <MobileNavHeader>
              <Logo />
              <MobileNavToggle
                isOpen={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              />
            </MobileNavHeader>

            <MobileNavMenu
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            >
              {navItems.map((item, idx) => (
                <a
                  key={`mobile-link-${idx}`}
                  href={item.link}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="relative text-white"
                >
                  <span className="block">{item.name}</span>
                </a>
              ))}
              <div className="flex w-full flex-col gap-4 cursor-pointer">
                <ConnectButton className="w-full" />
              </div>
            </MobileNavMenu>
          </MobileNav>
        </Navbar>
      </motion.div>

      {/* Wallet Modal — renders outside the navbar so it covers the full screen */}
      {isWalletModalOpen && (
        <WalletModal onClose={() => setIsWalletModalOpen(false)} />
      )}
    </>
  );
}

