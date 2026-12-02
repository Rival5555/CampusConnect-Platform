import {
    collection,
    getDocs,
    addDoc,
    deleteDoc,
    doc,
    query,
    orderBy,
    serverTimestamp,
    onSnapshot
} from 'firebase/firestore';
import { db } from '../firebase';
import { sortEventsByDate } from './events';

const EVENTS_COLLECTION = 'events';

const eventsQuery = () => query(collection(db, EVENTS_COLLECTION), orderBy('date', 'asc'));

const mapEventSnapshot = (snapshot) => sortEventsByDate(snapshot.docs.map((eventDoc) => {
    const data = eventDoc.data();
    return {
        id: eventDoc.id,
        ...data,
        date: data.date?.toDate ? data.date.toDate() : new Date(data.date)
    };
}));

export const getEvents = async () => {
    try {
        const snapshot = await getDocs(eventsQuery());
        return mapEventSnapshot(snapshot);
    } catch (error) {
        console.error("Error fetching events:", error);
        throw error;
    }
};

export const subscribeToEvents = (onEvents, onError) => {
    try {
        return onSnapshot(
            eventsQuery(),
            (snapshot) => onEvents(mapEventSnapshot(snapshot)),
            onError
        );
    } catch (error) {
        console.error('Error subscribing to events:', error);
        throw error;
    }
};

export const createEvent = async (eventData) => {
    try {
        const docRef = await addDoc(collection(db, EVENTS_COLLECTION), {
            ...eventData,
            createdAt: serverTimestamp(),
            date: new Date(eventData.date) // ensure it's a date object or standard string
        });
        return docRef.id;
    } catch (error) {
        console.error("Error creating event:", error);
        throw error;
    }
};

export const deleteEvent = async (id) => {
    try {
        await deleteDoc(doc(db, EVENTS_COLLECTION, id));
    } catch (error) {
        console.error("Error deleting event:", error);
        throw error;
    }
};
