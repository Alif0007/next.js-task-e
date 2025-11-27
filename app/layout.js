// app/layout.js
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from './AuthProvider';
// import Navbar from './Navbar';


// import Footer from './Footer';
Footer
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'EventHub - Simple Event App',
  description: 'A simple event management app',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}