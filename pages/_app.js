import '../styles/globals.css'
import Backdrop from '../components/backdrop'

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Backdrop />
      <Component {...pageProps} />
    </>
  )
}

export default MyApp
