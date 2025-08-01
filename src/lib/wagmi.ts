import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { sepolia } from "wagmi/chains";

const config = getDefaultConfig({
  appName: "Nft-Badge",
  projectId: "YOUR_PROJECT_ID",
  chains: [sepolia],
  ssr: true,
});

export default config;