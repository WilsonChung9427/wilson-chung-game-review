"use client";
import { useState, useEffect } from "react";
import GameForm from "../components/GameForm";
import GameList from "../components/GameList";
import FilterBar from "../components/FilterBar";

export default function Home() {
  const [games, setGames] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const storedGames = localStorage.getItem("games");
    if (storedGames) setGames(JSON.parse(storedGames));
  }, []);

  useEffect(() => {
    localStorage.setItem("games", JSON.stringify(games));
  }, [games]);

  const addGame = (game: any) => setGames([...games, game]);

  const deleteGame = (index: number) => setGames(games.filter((_, i) => i !== index));

  const filteredGames = games.filter((game) =>
    game.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>
      <header>
        <h1>🎮 Game Review Hub</h1>
        <p>Add, rate, and review your favorite games!</p>
      </header>

      <section aria-label="Add a new game">
        <GameForm addGame={addGame} />
      </section>

      <section aria-label="Game reviews">
        <FilterBar search={search} setSearch={setSearch} />

        {filteredGames.length > 0 ? (
          <GameList games={filteredGames} deleteGame={deleteGame} />
        ) : games.length > 0 && search.trim() !== "" ? (
          <p>No matching games found.</p>
        ) : (
          <p>No games added yet.</p>
        )}
      </section>
    </main>
  );
}