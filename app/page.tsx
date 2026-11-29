import Header from '@/components/Header/Header'
import Hero from '@/components/Hero/Hero'
import Strip from '@/components/Strip/Strip'
import Problem from '@/components/Problem/Problem'
import Journey from '@/components/Journey/Journey'
import Safety from '@/components/Safety/Safety'
import AudienceTabs from '@/components/AudienceTabs/AudienceTabs'
import FAQ from '@/components/FAQ/FAQ'
import WaitlistForm from '@/components/WaitlistForm/WaitlistForm'
import Footer from '@/components/Footer/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <Strip />
        <Problem />
        <Journey />
        <Safety />
        <AudienceTabs />
        <FAQ />
        <WaitlistForm />
      </main>
      <Footer />
    </>
  )
}
