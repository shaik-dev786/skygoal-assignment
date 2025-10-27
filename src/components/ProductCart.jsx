import React from 'react'

export default function ProductCard({ p }){
  return (
    <div className="border rounded p-4 bg-white shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold">{p.name}</h3>
          <div className="text-sm text-gray-600">{p.brand} • {p.category}</div>
        </div>
        <div className="text-right">
          <div className="font-bold">₹{p.price}</div>
          <div className="text-xs text-gray-500">SKU: {p.sku}</div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-sm">
        <div>Status: <span className="font-medium">{p.status}</span></div>
        <div>Qty: {p.quantity}</div>
      </div>
    </div>
  )
}
