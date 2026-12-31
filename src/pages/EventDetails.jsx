
import { useParams, Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

function EventDetails() {
  const { id } = useParams();
  const { allEvents, favorites, toggleFavorite } = useFavorites();

  const event = allEvents.find(
    (item) => item.id === Number(id)
  );

  if (!event) {
    return (
      <div className="details-page">
        <h2>Événement introuvable</h2>
        <Link to="/events">Retour aux événements</Link>
      </div>
    );
  }

  const isFavorite = favorites.includes(event.id);

  return (
    <div className="details-page">
      <img src={event.image} alt={event.title} />

      <h1>{event.title}</h1>

      <p><strong>Catégorie :</strong> {event.category}</p>
      <p><strong>Date :</strong> {event.date}</p>
      <p><strong>Lieu :</strong> {event.location}</p>
      <p><strong>Description :</strong> {event.description}</p>

      <button onClick={() => toggleFavorite(event.id)}>
        {isFavorite ? "❤️ Retirer des favoris" : "🤍 Ajouter aux favoris"}
      </button>

      <br /><br />

      <Link to="/events">Retour aux événements</Link>
    </div>
  );
}

export default EventDetails;
