
import events from "../data/events";
import EventCard from "../components/EventCard";
import { useFavorites } from "../context/FavoritesContext";

function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();

  const favoriteEvents = events.filter((event) =>
    favorites.includes(event.id)
  );

  return (
    <div className="events-page">
      <h1>Mes événements favoris ❤️</h1>

      {favoriteEvents.length === 0 ? (
        <p>Aucun événement dans vos favoris.</p>
      ) : (
        <div className="events-list">
          {favoriteEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onFavorite={toggleFavorite}
              isFavorite={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
