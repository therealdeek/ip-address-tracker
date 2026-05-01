import { useState } from "react";

interface SearchBarProps {
  onSearch: (query: string) => Promise<void>;
  isLoading: boolean;
}

function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [query, setQuery] = useState<string>("");

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>): void {
    e.preventDefault();

    const trimmed = query.trim();

    if (!trimmed) return;

    void onSearch(trimmed);
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        className="search-bar__input"
        type="text"
        placeholder="Search for any IP address or domain"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search for any IP address or domain"
        disabled={isLoading}
      />
      <button
        className="search-bar__button"
        type="submit"
        disabled={isLoading}
        aria-label="Search"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="11" height="14">
          <path fill="none" stroke="#FFF" strokeWidth="3" d="M2 1l6 6-6 6" />
        </svg>
      </button>
    </form>
  );
}

export default SearchBar;
