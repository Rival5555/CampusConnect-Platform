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
