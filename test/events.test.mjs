import test from 'node:test';
import assert from 'node:assert/strict';
import { filterUpcomingEvents, sortEventsByDate } from '../src/lib/events.js';
import { readEventResponse, writeEventResponse } from '../src/lib/eventResponses.js';

const now = new Date('2026-12-02T12:00:00.000Z');
const events = [
    {
        id: 'future',
        title: 'Winter Concert',
        description: 'Live music on campus',
        category: 'Entertainment',
        date: '2026-12-10T18:00:00.000Z',
    },
    {
        id: 'today',
        title: 'Campus Workshop',
        description: 'Learn something new',
        category: 'Academic',
        date: now,
    },
    {
        id: 'past',
        title: 'Old Festival',
        description: 'Already happened',
        category: 'Entertainment',
        date: '2026-12-01T18:00:00.000Z',
    },
    {
        id: 'invalid',
        title: 'Undated Event',
        description: 'Missing a usable date',
        category: 'Academic',
        date: 'not-a-date',
    },
    {
        id: 'incomplete',
        category: 'Academic',
        date: '2026-12-15T10:00:00.000Z',
    },
];

test('filters upcoming events by case-insensitive title and description', () => {
    assert.deepEqual(
        filterUpcomingEvents(events, { searchTerm: '  LIVE MUSIC ', now }).map(({ id }) => id),
        ['future'],
    );
    assert.deepEqual(
        filterUpcomingEvents(events, { searchTerm: 'workshop', now }).map(({ id }) => id),
        ['today'],
    );
});

test('applies categories and excludes past or invalid dates', () => {
    assert.deepEqual(
        filterUpcomingEvents(events, { activeCategory: 'Entertainment', now }).map(({ id }) => id),
        ['future'],
    );
});

test('handles missing searchable fields and includes events at the current time', () => {
    assert.deepEqual(
        filterUpcomingEvents(events, { now }).map(({ id }) => id),
        ['future', 'today', 'incomplete'],
    );
});

test('sorts mixed date representations chronologically and leaves invalid dates last', () => {
    const sorted = sortEventsByDate([
        { id: 'later-string', date: '2026-12-10T18:00:00.000Z' },
        { id: 'invalid', date: 'not-a-date' },
        { id: 'earlier-timestamp', date: new Date('2026-12-05T18:00:00.000Z') },
    ]);

    assert.deepEqual(sorted.map(({ id }) => id), [
        'earlier-timestamp',
        'later-string',
        'invalid',
    ]);
});

test('stores one locally persisted response per event and clears it when toggled off', () => {
    const data = new Map();
    const storage = {
        getItem: (key) => data.get(key) ?? null,
        setItem: (key, value) => data.set(key, value),
        removeItem: (key) => data.delete(key),
    };

    assert.equal(readEventResponse(storage, 'event-1'), null);
    writeEventResponse(storage, 'event-1', 'going');
    assert.equal(readEventResponse(storage, 'event-1'), 'going');
    writeEventResponse(storage, 'event-1', 'interested');
    assert.equal(readEventResponse(storage, 'event-1'), 'interested');
    writeEventResponse(storage, 'event-1', null);
    assert.equal(readEventResponse(storage, 'event-1'), null);
});
