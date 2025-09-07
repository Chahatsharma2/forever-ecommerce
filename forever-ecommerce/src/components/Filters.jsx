export default function Filters({ category, setCategory, sort, setSort, min, setMin, max, setMax }){
  return (
    <div className="filters">
      <select value={category} onChange={e => setCategory(e.target.value)} aria-label="Category">
        <option value="">All Categories</option>
        <option>Women</option>
        <option>Men</option>
        <option>Accessories</option>
        <option>Electronics</option>
      </select>
      <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort by">
        <option value="">Sort by</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating-desc">Rating</option>
      </select>
      <input type="number" placeholder="Min $" value={min} onChange={e => setMin(e.target.value)} />
      <input type="number" placeholder="Max $" value={max} onChange={e => setMax(e.target.value)} />
    </div>
  )
}
