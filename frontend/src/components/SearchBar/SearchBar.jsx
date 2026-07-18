import "./Searchbar.css";

function Searchbar({ keyword, setKeyword, searchProduct }) {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Search products..."
        value={keyword}
        onChange={(e)=>setKeyword(e.target.value)}
      />

      <button onClick={searchProduct}>
        Search
      </button>
    </div>
  );
}

export default Searchbar;