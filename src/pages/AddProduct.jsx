import React from 'react'
import { useForm } from 'react-hook-form'
import { useProducts } from '../context/ProductsContext'
import { useNavigate } from 'react-router-dom'

function sanitize(str){
  return String(str).replace(/[<>]/g, '')
}

export default function AddProduct(){
  const { register, handleSubmit, formState: { errors } } = useForm()
  const { addProduct, skuExists } = useProducts()
  const nav = useNavigate()

  function onSubmit(data){
    if(!/^[a-zA-Z0-9 \-]+$/.test(data.name)){
      alert('Name: only letters, numbers, space and hyphen allowed')
      return
    }
    if(Number(data.price) <= 0){ alert('Price must be positive'); return }
    if(Number(data.quantity) < 0 || !Number.isInteger(Number(data.quantity))){ alert('Quantity must be positive integer'); return }
    if(skuExists(data.sku)){ alert('SKU must be unique'); return }

    const prod = {
      id: 'p_' + Date.now(),
      name: sanitize(data.name),
      price: Number(data.price),
      inStock: data.inStock === 'true',
      category: data.category,
      brand: sanitize(data.brand),
      status: data.status,
      quantity: Number(data.quantity),
      color: sanitize(data.color),
      sku: sanitize(data.sku),
      rating: Number(data.rating) || 0
    }

    addProduct(prod)
    nav('/products')
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Add Product</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-3">
        <input {...register('name', { required: true })} placeholder="Name" className="p-2 border rounded" />
        <input {...register('price', { required: true })} type="number" step="0.01" placeholder="Price" className="p-2 border rounded" />
        <select {...register('inStock')} className="p-2 border rounded">
          <option value="true">In stock</option>
          <option value="false">Not in stock</option>
        </select>
        <select {...register('category')} className="p-2 border rounded">
          <option>Electronics</option>
          <option>Clothing</option>
          <option>Furniture</option>
        </select>
        <input {...register('brand', { required: true })} placeholder="Brand" className="p-2 border rounded" />
        <select {...register('status')} className="p-2 border rounded">
          <option>Available</option>
          <option>Out of Stock</option>
          <option>Coming Soon</option>
        </select>
        <input {...register('quantity', { required: true })} type="number" placeholder="Quantity" className="p-2 border rounded" />
        <input {...register('color')} placeholder="Color" className="p-2 border rounded" />
        <input {...register('sku', { required: true })} placeholder="SKU" className="p-2 border rounded" />
        <input {...register('rating')} type="number" min="0" max="5" step="0.1" placeholder="Rating (0-5)" className="p-2 border rounded" />

        <div className="flex gap-2">
          <button className="px-4 py-2 bg-green-600 text-white rounded">Add Product</button>
          <button type="button" onClick={()=>nav('/products')} className="px-4 py-2 border rounded">Cancel</button>
        </div>
      </form>
    </div>
  )
}
