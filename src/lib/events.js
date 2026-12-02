export function sortEventsByDate(events) {
    return [...events].sort((first, second) => {
        const firstDate = first.date instanceof Date ? first.date : new Date(first.date);
        const secondDate = second.date instanceof Date ? second.date : new Date(second.date);
        const firstTime = Number.isNaN(firstDate.getTime()) ? Infinity : firstDate.getTime();
        const secondTime = Number.isNaN(secondDate.getTime()) ? Infinity : secondDate.getTime();

        if (firstTime === secondTime) return 0;
        return firstTime < secondTime ? -1 : 1;
    });
}

export function filterUpcomingEvents(
    events,
    { searchTerm = '', activeCategory = 'All', now = new Date() } = {}
) {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase();

    return events.filter((event) => {
        const eventDate = event.date instanceof Date ? event.date : new Date(event.date);
        if (Number.isNaN(eventDate.getTime()) || eventDate < now) {
            return false;
        }

        const matchesSearch = [event.title, event.description]
            .some((value) => String(value ?? '').toLocaleLowerCase().includes(normalizedSearch));
        const matchesCategory = activeCategory === 'All' || event.category === activeCategory;

        return matchesSearch && matchesCategory;
    });
}
