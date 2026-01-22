import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import ProblemSection from '../components/ProblemSection'
import HowItWorks from '../components/HowItWorks'
import TrustSignals from '../components/TrustSignals'
import Portals from '../components/Portals'
import Footer from '../components/Footer'

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-[#0A0E27]">
            <Navbar />
            <main>
                <Hero />
                <ProblemSection />
                <HowItWorks />
                <TrustSignals />
                <Portals />
            </main>
            <Footer />
        </div>
    )
}
