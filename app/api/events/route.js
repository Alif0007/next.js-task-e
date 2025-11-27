import { NextResponse } from 'next/server';
import { getEvents, addEvent, deleteEvent } from './database';
import { auth } from '../../../lib/auth'; // Updated import


// GET all events
export async function GET() {
    const events = getEvents();
    return NextResponse.json(events);
}

// POST - Add new event (protected)
export async function POST(request) {
    const session = await auth(); // Use the new auth
    if (!session) {
        return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const body = await request.json();

    if (!body.title || !body.description) {
        return NextResponse.json({ error: 'Title and description required' }, { status: 400 });
    }

    const newEvent = addEvent(body);
    return NextResponse.json(newEvent);
}

// DELETE - Delete event (protected)
export async function DELETE(request) {
    const session = await auth(); // Use the new auth
    if (!session) {
        return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = parseInt(searchParams.get('id'));

    if (!id) {
        return NextResponse.json({ error: 'Event ID required' }, { status: 400 });
    }

    const deleted = deleteEvent(id);
    if (!deleted) {
        return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Event deleted' });
}

