// app/manage-events/page.js
'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import Link from 'next/link';

export default function ManageEventsPage() {
    const { session, status } = useAuth();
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

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this event?')) return;

        try {
            const response = await fetch(`/api/events?id=${id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                alert('Event deleted successfully');
                setEvents(events.filter(event => event.id !== id));
            } else {
                alert('Failed to delete event');
            }
        } catch (error) {
            alert('Error deleting event');
        }
    };

    if (status === 'loading' || loading) {
        return (
            <div className="max-w-4xl mx-auto p-6">
                <p>Loading...</p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Manage Events</h1>
                <Link
                    href="/add-event"
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    Add New Event
                </Link>
            </div>

            {events.length === 0 ? (
                <p className="text-gray-600">No events found.</p>
            ) : (
                <div className="space-y-4">
                    {events.map((event) => (
                        <div key={event.id} className="border p-4 rounded-lg flex justify-between items-center">
                            <div>
                                <h3 className="font-semibold text-lg">{event.title}</h3>
                                <p className="text-gray-600">{event.date} • {event.location}</p>
                            </div>
                            <div className="flex gap-2">
                                <Link
                                    href={`/events/${event.id}`}
                                    className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
                                >
                                    View
                                </Link>
                                <button
                                    onClick={() => handleDelete(event.id)}
                                    className="bg-red-600 text-white px-3 py-1 rounded text-sm"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}