// app/events/page.js
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function EventsPage() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const response = await fetch('/api/events');
            const data = await response.json();
            setEvents(data);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto p-6">
                <p>Loading events...</p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">All Events</h1>

            {events.length === 0 ? (
                <p className="text-gray-600">No events found.</p>
            ) : (
                <div className="grid gap-4">
                    {events.map(event => (
                        <div key={event.id} className="border p-4 rounded-lg">
                            <h2 className="text-xl font-semibold">{event.title}</h2>
                            <p className="text-gray-600 mt-2">{event.description}</p>
                            <div className="mt-2 text-sm text-gray-500">
                                {event.date} • {event.location} • ${event.price}
                            </div>
                            <Link
                                href={`/events/${event.id}`}
                                className="inline-block mt-3 bg-blue-600 text-white px-4 py-2 rounded"
                            >
                                View Details
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}