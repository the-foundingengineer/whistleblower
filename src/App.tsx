import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { WagmiProvider } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { config } from './lib/wagmi'
import LandingPage from './pages/LandingPage'
import WhistleblowerPage from './pages/WhistleblowerPage'
import BrowseSubmissionsPage from './pages/BrowseSubmissionsPage'

const queryClient = new QueryClient()

function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <Router>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/whistleblower" element={<WhistleblowerPage />} />
            <Route path="/browse" element={<BrowseSubmissionsPage />} />
          </Routes>
        </Router>
      </QueryClientProvider>
    </WagmiProvider>
  )
}

export default App
