type Event = {
  id: string;
  title: string;
  description: string;
  locationName: string;
  latitude: number;
  longitude: number;
  imageUrl: string;
  createdAt: string;
};

type EventListProps = {
  events: Event[];
};

export default function EventList({ events }: EventListProps) {
  if (events.length === 0) {
    return (
      <div>
        Событий пока нет
      </div>
    );
  }

  return (
    <div>
      {events.map((event) => (
        <article key={event.id}>
          <h3>{event.title}</h3>

          <p>{event.locationName}</p>

          <p>{event.description}</p>
        </article>
      ))}
    </div>
  );
}