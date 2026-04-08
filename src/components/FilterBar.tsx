"use client";

export default function FilterBar({ search, setSearch }: any) {
    return (
        <input
            type="text"
            className="search-input"
            placeholder="Search games..."
            aria-label="Search games"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />
    );
}