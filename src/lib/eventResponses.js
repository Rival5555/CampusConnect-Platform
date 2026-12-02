const responseKey = (eventId) => `campusconnect-event-response:${eventId}`;

export function readEventResponse(storage, eventId) {
    if (!eventId) return null;

    const savedResponse = storage.getItem(responseKey(eventId));
    return savedResponse === 'interested' || savedResponse === 'going' ? savedResponse : null;
}

export function writeEventResponse(storage, eventId, response) {
    if (!eventId) return;

    if (response === 'interested' || response === 'going') {
        storage.setItem(responseKey(eventId), response);
    } else {
        storage.removeItem(responseKey(eventId));
    }
}
