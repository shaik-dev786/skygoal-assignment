import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Nav(){
  const { user, logout } = useAuth()
  const nav = useNavigate()
  return (
    <nav className="bg-white shadow">
      <div className="container flex items-center justify-between py-3">
        <div className="flex items-center gap-4">
          <Link to="/products" className="font-bold text-lg">SkyGoal</Link>
          {user && <Link to="/add-product" className="text-sm">Add Product</Link>}
        </div>
        <div>
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm">{user.email}</span>
              <button onClick={()=>{logout(); nav('/login')}} className="px-3 py-1 rounded bg-red-500 text-white text-sm">Logout</button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link to="/login" className="px-3 py-1 rounded bg-blue-500 text-white text-sm">Login</Link>
              <Link to="/signup" className="px-3 py-1 rounded border text-sm">Signup</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
