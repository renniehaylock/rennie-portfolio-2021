import { useRouter } from 'next/router'
import '../styles/globals.css'
import AuroraBackdrop from '../components/auroraBackdrop'

function MyApp({ Component, pageProps }) {
  // Keyed by route so the aurora remounts on navigation and measures the new page's
  // <main>, which it stays above.
  const { asPath } = useRouter()
  return (
    <>
      <AuroraBackdrop key={asPath} avoidSelector="main" />
      <Component {...pageProps} />
    </>
  )
}

export default MyApp
