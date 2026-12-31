
import { useState } from "react";
import EventCard from "../components/EventCard";
import { useFavorites } from "../context/FavoritesContext";

function Events() {
  const { favorites, toggleFavorite, allEvents } = useFavorites();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Toutes");

  const filteredEvents = allEvents.filter((event) => {
    const matchSearch = event.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "Toutes" || event.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <div className="events-page">
      <h1>Nos événements</h1>

      <input
        placeholder="Rechercher un événement..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Toutes">Toutes les catégories</option>
        <option value="Formation">Formation</option>
        <option value="Technologie">Technologie</option>
        <option value="Conférence">Conférence</option>
        <option value="Atelier">Atelier</option>
      </select>

      <div className="events-list">
        {filteredEvents.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onFavorite={toggleFavorite}
            isFavorite={favorites.includes(event.id)}
          />
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <p>Aucun événement trouvé.</p>
      )}
    </div>
  );
}

export default Events;
