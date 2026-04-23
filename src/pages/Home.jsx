import Footer from '../components/layout/Footer.jsx'
import AttackNotOnlyCode from '../components/sections/AttackNotOnlyCode.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import AttackFlow from '../components/sections/AttackFlow.jsx'
import CTASection from '../components/sections/CTASection.jsx'
import ChecklistSection from '../components/sections/ChecklistSection.jsx'
import CommonMistakesSection from '../components/sections/CommonMistakesSection.jsx'
import FrontendTrustSection from '../components/sections/FrontendTrustSection.jsx'
import Hero from '../components/sections/Hero.jsx'
import ImpactSection from '../components/sections/ImpactSection.jsx'
import PracticalQA from '../components/sections/PracticalQA.jsx'
import QuizSection from '../components/sections/QuizSection.jsx'
import ScenarioSection from '../components/sections/ScenarioSection.jsx'
import ToolsSection from '../components/sections/ToolsSection.jsx'
import Vulnerabilities from '../components/sections/Vulnerabilities.jsx'
import WhatIsPentest from '../components/sections/WhatIsPentest.jsx'
import WhyItMatters from '../components/sections/WhyItMatters.jsx'

function Home() {
  return (
    <div className="relative overflow-x-clip">
      <div className="pointer-events-none absolute left-[-12rem] top-28 h-[28rem] w-[28rem] rounded-full bg-[rgba(0,194,255,0.08)] blur-3xl" />
      <div className="pointer-events-none absolute right-[-16rem] top-[34rem] h-[32rem] w-[32rem] rounded-full bg-[rgba(47,128,237,0.08)] blur-3xl" />

      <Navbar />

      <main>
        <Hero />
        <WhyItMatters />
        <ImpactSection />
        <WhatIsPentest />
        <AttackFlow />
        <AttackNotOnlyCode />
        <FrontendTrustSection />
        <Vulnerabilities />
        <PracticalQA />
        <ToolsSection />
        <ScenarioSection />
        <ChecklistSection />
        <CommonMistakesSection />
        <QuizSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  )
}

export default Home
