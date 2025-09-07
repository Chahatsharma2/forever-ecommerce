import { useMemo, useState } from 'react'
import data from '../data/products.json'
import ProductCard from '../components/ProductCard'
import Filters from '../components/Filters'

export default function Shop({ query }){
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState('')
  const [min, setMin] = useState('')
  const [max, setMax] = useState('')

  const products = useMemo(() => {
    let list = data

    if (query){
      const q = query.toLowerCase()
      list = list.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
    }

    if (category) list = list.filter(p => p.category === category)

    if (min) list = list.filter(p => p.price >= Number(min))
    if (max) list = list.filter(p => p.price <= Number(max))

    if (sort === 'price-asc') list = [...list].sort((a,b) => a.price - b.price)
    if (sort === 'price-desc') list = [...list].sort((a,b) => b.price - a.price)
    if (sort === 'rating-desc') list = [...list].sort((a,b) => b.rating - a.rating)

    return list
  }, [query, category, sort, min, max])

  return (
    <div className="container section">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14, gap:10, flexWrap:'wrap'}}>
        <h2>Shop</h2>
        <Filters {...{category, setCategory, sort, setSort, min, setMin, max, setMax}}/>
      </div>
      <div className="grid products">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}
