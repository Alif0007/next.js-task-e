// components/Footer.js
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-gray-800 text-white py-8 mt-16">
            <div className="max-w-6xl mx-auto px-4 text-center">
                <p>&copy; 2024 EventHub. A simple event app.</p>
                <div className="mt-4">
                    <Link href="/" className="hover:text-blue-300 mx-2">Home</Link>
                    <Link href="/events" className="hover:text-blue-300 mx-2">Events</Link>
                </div>
            </div>
        </footer>
    );
}