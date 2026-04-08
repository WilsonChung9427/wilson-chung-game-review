"use client";
import { useState, useRef } from "react";

export default function GameForm({ addGame }: any) {
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState(1);
  const [review, setReview] = useState("");
  const [hover, setHover] = useState(0);
  const [image, setImage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!title.trim()) return;

    addGame({ title, rating, review, image });

    setTitle("");
    setRating(1);
    setReview("");
    setImage(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <form onSubmit={handleSubmit}>

      {/* Game Title */}
      <fieldset>
        <legend>Game Title</legend>
        <input
          type="text"
          placeholder="Enter game title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </fieldset>

      {/* Rating */}
      <fieldset>
        <legend>Rating</legend>
        <div style={{ display: "flex", gap: "5px" }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              style={{
                cursor: "pointer",
                fontSize: "24px",
                color: star <= (hover || rating) ? "gold" : "gray",
              }}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              aria-label={star <= rating ? "Filled star" : "Empty star"}
            >
              ★
            </span>
          ))}
        </div>
      </fieldset>

      {/* Review */}
      <fieldset>
        <legend>Review</legend>
        <textarea
          placeholder="Write your review"
          value={review}
          onChange={(e) => setReview(e.target.value)}
        />
      </fieldset>

      {/* Upload Image */}
      <fieldset>
        <legend>Game Image (optional)</legend>
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              setImage(URL.createObjectURL(file));
            }
          }}
        />
        {image && (
          <img
            src={image}
            alt="Preview"
            style={{ width: "150px", marginTop: "10px", borderRadius: "8px" }}
          />
        )}
      </fieldset>

      <button type="submit">Add Game</button>
    </form>
  );
}