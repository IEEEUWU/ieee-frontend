import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { EVENTS, type CalendarEvent } from "./data";

function EventLink({
  event,
  featured = false,
}: {
  event: CalendarEvent;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/events/${event.slug}`}
      className={featured ? "featured-event" : undefined}
    >
      <div className="event-photo">
        <Image
          src={event.cover}
          width={900}
          height={600}
          alt=""
          sizes={featured ? "(max-width: 960px) 90vw, 44vw" : "100px"}
        />
      </div>
      <div className="event-info">
        <div className="event-byline">
          <span>
            {event.day} {event.month}
          </span>
          <span>{event.tag}</span>
        </div>
        <h3>{event.previewTitle}</h3>
        <p>{event.description}</p>
      </div>
      <ArrowRight aria-hidden size={21} />
    </Link>
  );
}

export function LandingEvents() {
  const [first, ...rest] = EVENTS;
  return (
    <section id="events" className="programme" data-land="events">
      <div className="wrap">
        <h2>Upcoming events</h2>
        <p className="programme-intro">
          Demo schedule only. These dates are examples for UWU students.
        </p>
        <div className="programme-list">
          <EventLink event={first} featured />
          <ul>
            {rest.map((event) => (
              <li key={event.slug}>
                <EventLink event={event} />
              </li>
            ))}
          </ul>
        </div>
        <Link className="programme-link" href="/events">
          View all &amp; past events{" "}
          <ArrowRight size={18} weight="bold" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
