import { createConfig, http } from "wagmi";
import { mainnet } from "wagmi/chains";
import { injected, coinbaseWallet } from "wagmi/connectors";

export const config = createConfig({
  chains: [mainnet],
  connectors: [
    injected(), // MetaMask and any other browser-injected wallet
    coinbaseWallet({ appName: "AlienVerse NFT" }),
  ],
  transports: {
    [mainnet.id]: http(),
  },
});
