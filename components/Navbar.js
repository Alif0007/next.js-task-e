// components/Navbar.js
'use client';
import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';

export default function Navbar() {
    const { data: session } = useSession();

    return (
        <nav className="bg-white shadow-lg p-4">
            <div className="max-w-6xl mx-auto flex justify-between items-center">
                <Link href="/" className="text-xl font-bold text-blue-600">
                    EventHub
                </Link>

                <div className="flex items-center gap-4">
                    <Link href="/" className="hover:text-blue-600">Home</Link>
                    <Link href="/events" className="hover:text-blue-600">Events</Link>

                    {session ? (
                        <>
                            <Link href="/add-event" className="bg-blue-600 text-white px-4 py-2 rounded">
                                Add Event
                            </Link>
                            <Link href="/manage-events" className="bg-green-600 text-white px-4 py-2 rounded">
                                Manage Events
                            </Link>
                            <button
                                onClick={() => signOut()}
                                className="text-gray-700 hover:text-blue-600"
                            >
                                Sign Out
                            </button>
                        </>
                    ) : (
                        <Link href={'/api/auth/login'}><button

                            className="bg-blue-600 text-white px-4 py-2 rounded"
                        >
                            Login
                        </button></Link>

                    )}
                </div>
            </div>
        </nav>
    );
}