// app/page.js
import Link from 'next/link';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to EventHub</h1>
        <p className="text-xl mb-8">Simple event management</p>
        <Link href="/events" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold">
          Browse Events
        </Link>
      </section>

      {/* Features */}
      <section className="py-16 max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Why EventHub?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 border rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Easy to Use</h3>
            <p className="text-gray-600">Simple and intuitive interface</p>
          </div>
          <div className="text-center p-6 border rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Manage Events</h3>
            <p className="text-gray-600">Add and manage your events</p>
          </div>
          <div className="text-center p-6 border rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Free</h3>
            <p className="text-gray-600">Completely free to use</p>
          </div>
        </div>
      </section>
    </div>
  );
}