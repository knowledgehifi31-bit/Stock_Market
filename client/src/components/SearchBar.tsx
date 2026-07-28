interface Props {
  keyword: string;
  setKeyword: React.Dispatch<React.SetStateAction<string>>;
  onSearch: () => void;
}

const SearchBar = ({
  keyword,
  setKeyword,
  onSearch,
}: Props) => {
  return (
    <div className="flex gap-3">

      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Search AAPL, TSLA, NVDA..."
        className="flex-1 border rounded-lg p-3"
      />

      <button
        onClick={onSearch}
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-lg"
      >
        Search
      </button>

    </div>
  );
};

export default SearchBar;