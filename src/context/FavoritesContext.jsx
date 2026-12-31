
import { createContext, useContext, useState } from "react";
import initialEvents from "../data/events";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [allEvents, setAllEvents] = useState(() => {
    const saved = localStorage.getItem("events");
    return saved ? JSON.parse(saved) : initialEvents;
  });

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const updated = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];

      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    });
  };

  const addEvent = (event) => {
    setAllEvents((prev) => {
      const updated = [...prev, event];
      localStorage.setItem("events", JSON.stringify(updated));
      return updated;
    });
  };

  const updateEvent = (updatedEvent) => {
    setAllEvents((prev) => {
      const updated = prev.map((event) =>
        event.id === updatedEvent.id ? updatedEvent : event
      );

      localStorage.setItem("events", JSON.stringify(updated));
      return updated;
    });
  };

  const deleteEvent = (id) => {
    setAllEvents((prev) => {
      const updated = prev.filter((event) => event.id !== id);
      localStorage.setItem("events", JSON.stringify(updated));
      return updated;
    });

    setFavorites((prev) => {
      const updated = prev.filter((item) => item !== id);
      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
        allEvents,
        addEvent,
        updateEvent,
        deleteEvent
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
