import SearchBar from "./SearchBar";

interface HeaderProps {
  onSearch: (query: string) => Promise<void>;
  isLoading: boolean;
}

function Header({ onSearch, isLoading }: HeaderProps) {
  return (
    <header className="header">
      <h1 className="header__title">IP Address Tracker</h1>
      <SearchBar onSearch={onSearch} isLoading={isLoading} />
    </header>
  );
}

export default Header;
