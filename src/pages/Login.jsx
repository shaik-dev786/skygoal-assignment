import React from 'react'
import { useForm } from 'react-hook-form'
import { useAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'

export default function Login(){
  const { register, handleSubmit } = useForm()
  const { login } = useAuth()
  const nav = useNavigate()

  async function onSubmit(data){
    await login(data)
    nav('/products')
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input {...register('email', { required: true })} placeholder="Email" className="w-full p-2 border rounded" />
        <input {...register('password', { required: true })} type="password" placeholder="Password" className="w-full p-2 border rounded" />
        <button className="w-full bg-blue-600 text-white p-2 rounded">Login</button>
      </form>
      <div className="mt-3 text-sm">Don't have account? <Link to="/signup" className="text-blue-600">Signup</Link></div>
    </div>
  )
}
