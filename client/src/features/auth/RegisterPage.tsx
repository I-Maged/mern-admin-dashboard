import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { register, clearError } from '@/redux/slices/authSlice'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import type { AppDispatch, RootState } from '@/redux/store'

export function RegisterPage() {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const { token, loading, error } = useSelector(
    (state: RootState) => state.auth,
  )

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    if (token) navigate('/')
  }, [token, navigate])

  useEffect(() => {
    return () => {
      dispatch(clearError())
    }
  }, [dispatch])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    dispatch(register({ name, email, password }))
  }

  return (
    <div className='flex min-h-screen items-center justify-center px-4'>
      <div className='w-full max-w-sm space-y-6'>
        <div className='text-center'>
          <h1 className='text-2xl font-bold text-primary-600'>
            Admin Dashboard
          </h1>
          <p className='mt-1 text-sm text-gray-500 dark:text-gray-400'>
            Create a new account
          </p>
        </div>

        <form onSubmit={handleSubmit} className='space-y-4'>
          <Input
            label='Name'
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            label='Email'
            type='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label='Password'
            type='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
          {error && <p className='text-sm text-red-500'>{error}</p>}
          <Button type='submit' loading={loading} className='w-full'>
            Sign up
          </Button>
        </form>

        <p className='text-center text-sm text-gray-500 dark:text-gray-400'>
          Already have an account?{' '}
          <Link
            to='/login'
            className='font-medium text-primary-600 hover:text-primary-500'
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
