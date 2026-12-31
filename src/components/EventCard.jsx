
import { Link } from "react-router-dom";

function EventCard({ event, onFavorite, isFavorite }) {
  return (
    <div className="event-card">
      <img src={event.image} alt={event.title} />

      <div className="event-info">
        <h3>{event.title}</h3>

        <p>Catégorie : {event.category}</p>
        <p>Date : {event.date}</p>
        <p>Lieu : {event.location}</p>

        <Link to={`/events/${event.id}`}>
          Voir les détails
        </Link>

        <br />

        <button onClick={() => onFavorite(event.id)}>
          {isFavorite ? "❤️ Retirer des favoris" : "🤍 Ajouter aux favoris"}
        </button>
      </div>
    </div>
  );
}

export default EventCard;
