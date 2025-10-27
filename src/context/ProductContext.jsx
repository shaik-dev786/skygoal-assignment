import React, { createContext, useContext, useEffect, useState } from 'react'
import PRODUCTS from '../data/products.json'

const ProductsContext = createContext()

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState(() => {
    try {
      const raw = localStorage.getItem('sg_products')
      return raw ? JSON.parse(raw) : PRODUCTS
    } catch {
      return PRODUCTS
    }
  })

  useEffect(() => {
    localStorage.setItem('sg_products', JSON.stringify(products))
  }, [products])

  function addProduct(prod) {
    setProducts(prev => [prod, ...prev])
  }

  function skuExists(sku) {
    return products.some(p => String(p.sku).toLowerCase() === String(sku).toLowerCase())
  }

  return (
    <ProductsContext.Provider value={{ products, addProduct, skuExists }}>
      {children}
    </ProductsContext.Provider>
  )
}

export function useProducts() {
  return useContext(ProductsContext)
}
