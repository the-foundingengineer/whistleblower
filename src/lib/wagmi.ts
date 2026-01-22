import { createConfig, http } from 'wagmi';
import { cronosTestnet } from 'wagmi/chains';
import { injected, walletConnect } from 'wagmi/connectors';

// WalletConnect project ID - replace with your own in production
const WALLETCONNECT_PROJECT_ID = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID || 'demo';

export const config = createConfig({
    chains: [cronosTestnet],
    connectors: [
        injected(),
        walletConnect({ projectId: WALLETCONNECT_PROJECT_ID }),
    ],
    transports: {
        [cronosTestnet.id]: http(),
    },
});

// Contract address - will be set after deployment
export const WHISTLEBLOWER_CONTRACT = import.meta.env.VITE_CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000';
