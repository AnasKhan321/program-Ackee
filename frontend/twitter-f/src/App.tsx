import './App.css'
import { WalletProvider} from '@solana/wallet-adapter-react';
import { ConnectionProvider } from '@solana/wallet-adapter-react';
import { WalletModalProvider, WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import "@solana/wallet-adapter-react-ui/styles.css"
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Home from './components/Home';
// TypeScript interfaces


function App() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5, // 5 minutes
        retry: 1,
      },
    },
  });

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <ConnectionProvider endpoint={"https://api.devnet.solana.com/"}>
          <WalletProvider wallets={[]}>
            <div className="min-h-screen bg-black text-white">
              {/* Header */}
              <header className="bg-gray-900 border-b border-gray-800 p-4">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                  <h1 className="text-2xl font-bold ">
                    Web3 Social Hub
                  </h1>
                  <WalletModalProvider>
                    <WalletMultiButton className="!bg-gradient-to-r !from-yellow-400 !to-yellow-600 !text-black !font-bold !px-6 !py-3 !rounded-xl hover:!from-yellow-500 hover:!to-yellow-700 !transition-all !duration-300 !shadow-lg hover:!shadow-xl hover:!scale-105" />
                  </WalletModalProvider>
                </div>
              </header>
              <Home />
            </div>
          </WalletProvider>
        </ConnectionProvider>
      </QueryClientProvider>
    </>
  )
}

export default App
