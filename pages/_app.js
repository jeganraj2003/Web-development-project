import '../styles/globals.css'
import CustomCursor from '../components/CustomCursor'
import ScrollProgress from '../components/ScrollProgress'
import Preloader from '../components/Preloader'

export default function App({ Component, pageProps }) {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <ScrollProgress />
      <Component {...pageProps} />
    </>
  )
}
