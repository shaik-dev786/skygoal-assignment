import React from 'react'
import { useForm } from 'react-hook-form'
import { useAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'

export default function Signup(){
  const { register, handleSubmit } = useForm()
  const { signup } = useAuth()
  const nav = useNavigate()

  async function onSubmit(data){
    await signup(data)
    nav('/products')
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Signup</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input {...register('email', { required: true })} placeholder="Email" className="w-full p-2 border rounded" />
        <input {...register('password', { required: true, minLength: 6 })} type="password" placeholder="Password" className="w-full p-2 border rounded" />
        <button className="w-full bg-green-600 text-white p-2 rounded">Signup</button>
      </form>
      <div className="mt-3 text-sm">Already have account? <Link to="/login" className="text-blue-600">Login</Link></div>
    </div>
  )
}
