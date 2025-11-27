// In-memory storage - this resets when server restarts
let events = [
    {
        id: 1,
        title: 'Tech Conference 2024',
        description: 'Learn about the latest in technology',
        date: '2024-03-15',
        location: 'San Francisco, CA',
        price: 99,
        category: 'Technology'
    },
    {
        id: 2,
        title: 'Music Festival',
        description: 'Amazing music and performances',
        date: '2024-04-20',
        location: 'New York, NY',
        price: 75,
        category: 'Music'
    }, {
        id: 3,
        title: 'Tech Conference ',
        description: 'Learn about the latest in technology',
        date: '2024-03-15',
        location: 'San Francisco, CA',
        price: 99,
        category: 'Technology'
    }, {
        id: 4,
        title: ' Conference 2024',
        description: 'Learn about the latest in technology',
        date: '2024-03-15',
        location: 'San Francisco, CA',
        price: 99,
        category: 'Technology'
    }, {
        id: 5,
        title: 'Tech  2024',
        description: 'Learn about the latest in technology',
        date: '2024-03-15',
        location: 'San Francisco, CA',
        price: 99,
        category: 'Technology'
    },
];

let nextId = 3;

export function getEvents() {
    return events;
}

export function addEvent(event) {
    const newEvent = {
        id: nextId++,
        ...event
    };
    events.push(newEvent);
    return newEvent;
}

export function deleteEvent(id) {
    const index = events.findIndex(event => event.id === id);
    if (index > -1) {
        return events.splice(index, 1)[0];
    }
    return null;
}

export function getEventById(id) {
    return events.find(event => event.id === parseInt(id));
}