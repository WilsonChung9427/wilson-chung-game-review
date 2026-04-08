"use client";

export default function GameCard({ game, index, deleteGame }: any) {
    return (
        <article className="game-card">
            <h3>{game.title}</h3>
            <div>
                {[1, 2, 3, 4, 5].map((star) => (
                    <span
                        key={star}
                        style={{
                            color: star <= game.rating ? "gold" : "gray",
                            fontSize: "20px"
                        }}
                        aria-label={star <= game.rating ? "Filled star" : "Empty star"}
                    >
                        ★
                    </span>
                ))}
            </div>
            <p>{game.review}</p>
            {game.image && (
                <img
                    src={game.image}
                    alt={`${game.title} screenshot`}
                    style={{ width: "100%", borderRadius: "8px", marginBottom: "10px" }}
                />
            )}

            <button onClick={() => deleteGame(index)}>Delete</button>
        </article>
    );
}