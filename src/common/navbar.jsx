import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { useState } from "react";
import { motion } from "motion/react";
import Logo from "@/custom/logo";

export default function NavbarDemo() {
  const navItems = [
    {
      name: "About Us",
      link: "#about-us",
      offset: 100,
    },
    {
      name: "Solutions",
      link: "#solutions",
      offset: 100,
    },
    {
      name: "Projects",
      link: "#projects",
      offset: 100,
    },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <motion.div
      // initial={{ y: -100, opacity: 0 }}
      // animate={{ y: 0, opacity: 1 }}
      // transition={{ duration: 0.5, ease: "easeInOut", delay: 3.5 }}
      className="sticky top-0 w-full z-99999">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody>
          <Logo />
          <NavItems items={navItems} />
          <div className="flex items-center gap-4">
            <button className='px-7 py-2 cursor-pointer border-[3px] border-[#21E786] text-white text-sm font-bakbak'>CONNECT WALLET</button>
            {/* <NavbarButton href="mailto:info@eoion-ltd.com" variant="secondary">Email</NavbarButton> */}
            {/* <NavbarButton href="tel:+2348166666666" variant="primary">Book a call</NavbarButton> */}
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
            <div className="flex w-full flex-col gap-4">
              <button className='px-7 py-2 cursor-pointer border-[3px] border-[#21E786] text-white text-sm font-bakbak'>CONNECT WALLET</button>
              {/* <NavbarButton
                onClick={() => setIsMobileMenuOpen(false)}
                variant="primary"
                href="mailto:info@eoion-ltd.com"
                className="w-full"
              >
                Email
              </NavbarButton>
              <NavbarButton
                onClick={() => setIsMobileMenuOpen(false)}
                variant="primary"
                href="tel:+2348166666666"
                className="w-full"
              >
                Book a call
              </NavbarButton> */}
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </motion.div>
  );
}
