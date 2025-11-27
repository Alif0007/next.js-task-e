// app/events/[id]/page.js
'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function EventDetailsPage() {
    const params = useParams();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (params.id) {
            fetchEvent();
        }
    }, [params.id]);

    const fetchEvent = async () => {
        try {
            const response = await fetch('/api/events');
            const events = await response.json();
            const foundEvent = events.find(e => e.id === parseInt(params.id));
            setEvent(foundEvent);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto p-6">
                <p>Loading event...</p>
            </div>
        );
    }

    if (!event) {
        return (
            <div className="max-w-4xl mx-auto p-6">
                <p>Event not found.</p>
                <Link href="/events" className="text-blue-600 mt-4 inline-block">
                    Back to events
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-6">
            <Link href="/events" className="text-blue-600 mb-4 inline-block">
                ← Back to events
            </Link>

            <h1 className="text-3xl font-bold mb-4">{event.title}</h1>
            <p className="text-gray-600 text-lg mb-4">{event.description}</p>

            <div className="bg-gray-100 p-4 rounded-lg">
                <p><strong>Date:</strong> {event.date}</p>
                <p><strong>Location:</strong> {event.location}</p>
                <p><strong>Price:</strong> ${event.price}</p>
                <p><strong>Category:</strong> {event.category}</p>
            </div>
        </div>
    );
}