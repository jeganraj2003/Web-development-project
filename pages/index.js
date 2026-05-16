import Head from 'next/head'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import MarqueeBar from '../components/Marquee'
import About from '../components/About'
import Programs from '../components/Programs'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import CTA from '../components/CTA'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Head>
        <title>Verdant Wellness Studio — Nourish Your Inner Garden</title>
        <meta name="description" content="A holistic wellness studio rooted in ancient wisdom and modern science. Yoga, meditation, and breathwork programs in Bangalore." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌿</text></svg>" />
      </Head>

      <Navbar />
      <main>
        <Hero />
        <MarqueeBar />
        <About />
        <Programs />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
