import React, { useMemo, useState } from 'react'
import { useProducts } from '../context/ProductsContext'
import ProductCard from '../components/ProductCard'

function paginate(arr, page, per){
  const start = (page-1)*per
  return arr.slice(start, start+per)
}

export default function Products(){
  const { products } = useProducts()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState('')
  const [brand, setBrand] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sort, setSort] = useState('')
  const [page, setPage] = useState(1)
  const perPage = 20

  const filtered = useMemo(()=>{
    let res = [...products]
    if(query) res = res.filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
    if(category) res = res.filter(p => p.category===category)
    if(status) res = res.filter(p => p.status===status)
    if(brand) res = res.filter(p => p.brand.toLowerCase().includes(brand.toLowerCase()))
    if(minPrice) res = res.filter(p => p.price >= Number(minPrice))
    if(maxPrice) res = res.filter(p => p.price <= Number(maxPrice))
    if(sort==='rating_desc') res.sort((a,b)=>b.rating - a.rating)
    if(sort==='rating_asc') res.sort((a,b)=>a.rating - b.rating)
    return res
  }, [products, query, category, status, brand, minPrice, maxPrice, sort])

  const pageItems = paginate(filtered, page, perPage)
  const totalPages = Math.ceil(filtered.length / perPage) || 1

  return (
    <div>
      <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        <input placeholder="Search product" value={query} onChange={e=>{setQuery(e.target.value); setPage(1)}} className="p-2 border rounded" />
        <select value={category} onChange={e=>{setCategory(e.target.value); setPage(1)}} className="p-2 border rounded">
          <option value="">All categories</option>
          <option>Electronics</option>
          <option>Clothing</option>
          <option>Furniture</option>
        </select>
        <select value={status} onChange={e=>{setStatus(e.target.value); setPage(1)}} className="p-2 border rounded">
          <option value="">All status</option>
          <option>Available</option>
          <option>Out of Stock</option>
          <option>Coming Soon</option>
        </select>
      </div>

      <div className="mb-4 flex gap-2 items-center">
        <input placeholder="Brand" value={brand} onChange={e=>{setBrand(e.target.value); setPage(1)}} className="p-2 border rounded" />
        <input placeholder="Min price" value={minPrice} onChange={e=>{setMinPrice(e.target.value); setPage(1)}} className="p-2 border rounded w-32" />
        <input placeholder="Max price" value={maxPrice} onChange={e=>{setMaxPrice(e.target.value); setPage(1)}} className="p-2 border rounded w-32" />
        <select value={sort} onChange={e=>setSort(e.target.value)} className="p-2 border rounded">
          <option value="">Sort by rating</option>
          <option value="rating_desc">High → Low</option>
          <option value="rating_asc">Low → High</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {pageItems.map(p => <ProductCard key={p.id} p={p} />)}
      </div>

      <div className="mt-6 flex items-center justify-center gap-2">
        <button onClick={()=>setPage(p=>Math.max(1,p-1))} className="px-3 py-1 border rounded">Prev</button>
        <div>Page {page} / {totalPages}</div>
        <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} className="px-3 py-1 border rounded">Next</button>
      </div>
    </div>
  )
}
