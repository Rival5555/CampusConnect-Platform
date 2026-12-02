import test from 'node:test';
import assert from 'node:assert/strict';
import { filterUpcomingEvents } from '../src/lib/events.js';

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
