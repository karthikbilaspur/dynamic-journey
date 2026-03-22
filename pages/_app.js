// pages/_app.js
import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/globals.css';
import { useEffect } from 'react';

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    // Dynamically import Bootstrap JS on client-side
    // This ensures Bootstrap's JS functions are available after the component mounts
    import('bootstrap/dist/js/bootstrap.bundle.min.js');
  }, []); // Empty dependency array means this runs once after the initial render

  return <Component {...pageProps} />;
}

export default MyApp;