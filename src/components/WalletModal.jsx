import { useConnect, useDisconnect, useAccount } from "wagmi";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

// Wallet icons as inline SVGs to avoid extra dependencies
const MetaMaskIcon = () => (
  <svg width="34" height="34" viewBox="0 0 129 119" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M121.709 0.24691L71.7912 37.2782L81.0737 15.4544L121.709 0.24691Z" fill="#E17726" stroke="#E17726" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M6.56689 0.24691L56.0406 37.6238L47.2025 15.4544L6.56689 0.24691Z" fill="#E27625" stroke="#E27625" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M103.737 86.11L90.455 106.453L118.895 114.303L127.042 86.5544L103.737 86.11Z" fill="#E27625" stroke="#E27625" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M1.28375 86.5544L9.38125 114.303L37.7719 106.453L24.5394 86.11L1.28375 86.5544Z" fill="#E27625" stroke="#E27625" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M36.2412 51.745L28.3412 63.6938L56.485 64.9775L55.5469 34.6119L36.2412 51.745Z" fill="#E27625" stroke="#E27625" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M92.0349 51.745L72.4331 34.2663L71.7912 64.9775L99.9349 63.6938L92.0349 51.745Z" fill="#E27625" stroke="#E27625" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M37.7719 106.453L54.8063 98.2069L40.1419 86.7519L37.7719 106.453Z" fill="#E27625" stroke="#E27625" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M73.47 98.2069L90.455 106.453L88.1344 86.7519L73.47 98.2069Z" fill="#E27625" stroke="#E27625" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M90.455 106.453L73.47 98.2069L74.8525 109.267L74.7044 113.958L90.455 106.453Z" fill="#D5BFB2" stroke="#D5BFB2" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M37.7719 106.453L53.5719 113.958L53.4732 109.267L54.8063 98.2069L37.7719 106.453Z" fill="#D5BFB2" stroke="#D5BFB2" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M53.8681 79.4444L39.7469 75.2969L49.7206 70.705L53.8681 79.4444Z" fill="#233447" stroke="#233447" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M74.4081 79.4444L78.5556 70.705L88.5788 75.2969L74.4081 79.4444Z" fill="#233447" stroke="#233447" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M37.7719 106.453L40.2406 86.11L24.5394 86.5544L37.7719 106.453Z" fill="#CC6228" stroke="#CC6228" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M88.0356 86.11L90.455 106.453L103.737 86.5544L88.0356 86.11Z" fill="#CC6228" stroke="#CC6228" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M99.9349 63.6938L71.7912 64.9775L74.4081 79.4444L78.5556 70.705L88.5787 75.2969L99.9349 63.6938Z" fill="#CC6228" stroke="#CC6228" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M39.7469 75.2969L49.7206 70.705L53.8681 79.4444L56.485 64.9775L28.3412 63.6938L39.7469 75.2969Z" fill="#CC6228" stroke="#CC6228" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M28.3412 63.6938L40.1419 86.7519L39.7469 75.2969L28.3412 63.6938Z" fill="#E27525" stroke="#E27525" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M88.5787 75.2969L88.1343 86.7519L99.935 63.6938L88.5787 75.2969Z" fill="#E27525" stroke="#E27525" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M56.485 64.9775L53.8681 79.4444L57.1762 96.5282L57.9169 74.0132L56.485 64.9775Z" fill="#E27525" stroke="#E27525" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M71.7912 64.9775L70.4088 73.9638L71.1 96.5282L74.4081 79.4444L71.7912 64.9775Z" fill="#E27525" stroke="#E27525" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M74.4082 79.4444L71.1 96.5282L73.47 98.2069L88.1344 86.7519L88.5788 75.2969L74.4082 79.4444Z" fill="#F5841F" stroke="#F5841F" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M39.7469 75.2969L40.1419 86.7519L54.8063 98.2069L57.1763 96.5282L53.8681 79.4444L39.7469 75.2969Z" fill="#F5841F" stroke="#F5841F" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M74.7044 113.958L74.8525 109.267L73.5688 108.181H54.7075L53.4732 109.267L53.5719 113.958L37.7719 106.453L43.3019 110.995L54.51 118.747H73.7169L84.9744 110.995L90.455 106.453L74.7044 113.958Z" fill="#C0AC9D" stroke="#C0AC9D" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M73.4699 98.2069L71.1 96.5282H57.1762L54.8062 98.2069L53.4731 109.267L54.7075 108.181H73.5687L74.8525 109.267L73.4699 98.2069Z" fill="#161616" stroke="#161616" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M123.833 39.6975L128.029 19.2563L121.709 0.24691L73.47 36.0438L92.035 51.745L118.253 59.3982L124.03 52.6338L121.512 50.8069L125.511 47.1532L122.45 44.7832L126.449 41.7219L123.833 39.6975Z" fill="#763E1A" stroke="#763E1A" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M0.246887 19.2563L4.49314 39.6975L1.77751 41.7219L5.82626 44.7832L2.76501 47.1532L6.76439 50.8069L4.24627 52.6338L10.0231 59.3982L36.2413 51.745L54.8063 36.0438L6.56689 0.24691L0.246887 19.2563Z" fill="#763E1A" stroke="#763E1A" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M118.253 59.3982L92.035 51.745L99.935 63.6938L88.1343 86.7519L103.737 86.5544H127.042L118.253 59.3982Z" fill="#F5841F" stroke="#F5841F" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M36.2412 51.745L10.0231 59.3982L1.28375 86.5544H24.5394L40.1419 86.7519L28.3413 63.6938L36.2412 51.745Z" fill="#F5841F" stroke="#F5841F" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M71.7912 64.9775L73.4699 36.0438L81.0737 15.4544H47.2025L54.8062 36.0438L56.4849 64.9775L57.1268 74.0625L57.1762 96.5282H71.1L71.1493 74.0625L71.7912 64.9775Z" fill="#F5841F" stroke="#F5841F" stroke-width="0.49375" stroke-linecap="round" stroke-linejoin="round" />
  </svg>

);

const CoinbaseIcon = () => (
  <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
    <circle cx="20" cy="20" r="20" fill="#1652F0" />
    <path d="M20 8C13.4 8 8 13.4 8 20s5.4 12 12 12 12-5.4 12-12S26.6 8 20 8zm0 18.5c-3.6 0-6.5-2.9-6.5-6.5s2.9-6.5 6.5-6.5 6.5 2.9 6.5 6.5-2.9 6.5-6.5 6.5z" fill="white" />
    <rect x="16.5" y="17" width="7" height="6" rx="1" fill="white" />
  </svg>
);

// Truncate an Ethereum address: 0x1234...abcd
function truncateAddress(address) {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export default function WalletModal({ onClose }) {
  // We drop `isPending` from wagmi — it never auto-resets after the popup
  // closes without approval, leaving the spinner stuck forever.
  const { connect, connectors, error } = useConnect();
  const { disconnect } = useDisconnect();
  const { address, isConnected } = useAccount();
  const overlayRef = useRef(null);
  // Track WHICH wallet button is loading (null = none)
  const [connectingId, setConnectingId] = useState(null);

  // Close modal when clicking the dark background overlay
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  // Close modal on Escape key
  useEffect(() => {
    const handler = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const walletOptions = [
    {
      id: "injected",
      label: "MetaMask",
      description: "Connect with your browser wallet",
      icon: <MetaMaskIcon />,
    },
    {
      id: "coinbaseWallet",
      label: "Coinbase Wallet",
      description: "Connect with Coinbase Wallet",
      icon: <CoinbaseIcon />,
    },
  ];

  const handleConnect = (connectorId) => {
    const connector = connectors.find((c) => c.id === connectorId);
    if (!connector) return;

    setConnectingId(connectorId);
    connect(
      { connector },
      { 
        // wagmi calls these after the wallet popup resolves — clears the spinner
        onSuccess: () => setConnectingId(null),
        onError: () => setConnectingId(null),
      }
    );
  };

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/70 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-md mx-4 bg-[#0a0f1a] border border-[#21E786]/30 rounded-2xl p-8 shadow-[0_0_60px_rgba(33,231,134,0.15)]">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/40 hover:text-[#21E786] transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>

        {isConnected ? (
          /* ── CONNECTED STATE ── */
          <div className="flex flex-col items-center gap-6 text-center">
            {/* Green pulsing dot */}
            <div className="relative flex items-center justify-center w-16 h-16">
              <span className="absolute w-16 h-16 rounded-full bg-[#21E786]/20 animate-ping" />
              <span className="w-10 h-10 rounded-full bg-[#21E786]/30 border-2 border-[#21E786] flex items-center justify-center">
                <span className="w-4 h-4 rounded-full bg-[#21E786]" />
              </span>
            </div>

            <div>
              <p className="text-[#21E786] font-bakbak text-lg tracking-widest">CONNECTED</p>
              <p className="text-white/60 text-sm mt-1">Your wallet is linked to AlienVerse</p>
            </div>

            {/* Address pill */}
            <div className="w-full bg-white/5 border border-[#21E786]/20 rounded-xl px-5 py-3 flex items-center justify-between">
              <span className="text-white/80 text-sm font-mono">{truncateAddress(address)}</span>
              <button
                onClick={() => navigator.clipboard.writeText(address)}
                className="text-[#21E786] text-xs hover:underline"
              >
                Copy
              </button>
            </div>

            <button
              onClick={() => { disconnect(); onClose(); }}
              className="w-full py-3 border-2 border-red-500/60 text-red-400 hover:bg-red-500/10 rounded-xl transition-all font-bakbak tracking-widest text-sm cursor-pointer"
            >
              DISCONNECT
            </button>
          </div>
        ) : (
          /* ── DISCONNECTED STATE ── */
          <>
            <div className="mb-8">
              <h2 className="text-white font-bakbak text-2xl tracking-widest">CONNECT WALLET</h2>
              <p className="text-white/50 text-sm mt-1">Choose a wallet to enter the AlienVerse</p>
            </div>

            <div className="flex flex-col gap-3">
              {walletOptions.map((wallet) => {
                const isThisConnecting = connectingId === wallet.id;
                const isOtherConnecting = connectingId !== null && connectingId !== wallet.id;
                return (
                  <button
                    key={wallet.id}
                    onClick={() => handleConnect(wallet.id)}
                    disabled={connectingId !== null} // disable all while one is connecting
                    className={`group flex items-center gap-4 w-full px-5 py-4 bg-white/5 border rounded-xl transition-all duration-200 cursor-pointer disabled:cursor-not-allowed
                      ${isThisConnecting
                        ? "border-[#21E786]/60 bg-[#21E786]/10" // highlight the active one
                        : isOtherConnecting
                          ? "border-white/5 opacity-40"             // dim the others
                          : "border-white/10 hover:bg-[#21E786]/10 hover:border-[#21E786]/60"
                      }`}
                  >
                    <div className="flex-shrink-0">{wallet.icon}</div>
                    <div className="text-left">
                      <p className={`font-semibold text-sm transition-colors ${isThisConnecting ? "text-[#21E786]" : "text-white group-hover:text-[#21E786]"
                        }`}>
                        {wallet.label}
                      </p>
                      <p className="text-white/40 text-xs mt-0.5">
                        {isThisConnecting ? "Waiting for wallet..." : wallet.description}
                      </p>
                    </div>
                    {/* Spinner only on the clicked button */}
                    {isThisConnecting && (
                      <div className="ml-auto w-4 h-4 rounded-full border-2 border-[#21E786] border-t-transparent animate-spin" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Error message */}
            {error && (
              <p className="mt-4 text-red-400 text-xs text-center bg-red-500/10 border border-red-500/20 rounded-lg py-2 px-4">
                {error.message || "Connection failed. Please try again."}
              </p>
            )}

            <p className="text-white/30 text-xs text-center mt-6">
              By connecting, you agree to the AlienVerse Terms of Service
            </p>
          </>
        )}
      </div>
    </div>
  );
}
