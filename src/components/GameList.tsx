"use client";
import GameCard from "./GameCard";

export default function GameList({ games, deleteGame }: any) {
    if (games.length === 0) {
        return <p style={{ textAlign: "center", color: "#94a3b8" }}>
            No games yet... add your first one! 🎮
        </p>;
    }

    return (
        <section aria-label="Game list">
            {games.map((game: any, index: number) => (
                <GameCard
                    key={index}
                    game={game}
                    index={index}
                    deleteGame={deleteGame}
                />
            ))}
        </section>
    );
}