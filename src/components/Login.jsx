
import React, { useState } from 'react'
import { login as authLogin } from '../store/AuthSlice'
import { Button, Input } from './index'
import authService from '../appwrite/Auth'
import { useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm()

    const [error, setError] = useState('')

    const login = async (data) => {
        setError('')

        try {
            const session = await authService.login(data)

            if (session) {
                const userData = await authService.getCurrentUser()

                if (userData) {
                    dispatch(authLogin({ userData }))
                    navigate('/')
                }
            }
        } catch (error) {
            setError(error.message || 'Unable to login. Please try again.')
        }
    }

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-linear-to-br from-indigo-50 via-white to-purple-50">

            <div className="w-full max-w-md bg-white rounded-3xl shadow-xl shadow-indigo-100/50 border border-gray-100 p-8 sm:p-10">

                {/* Logo */}
                <Link to="/" className="block text-center text-3xl font-extrabold tracking-tight mb-8">
                    <span className="text-indigo-600">Mega</span>
                    <span className="text-gray-900">Blog.</span>
                </Link>

                {/* Heading */}
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">
                        Welcome Back!
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Sign in to continue your blogging journey.
                    </p>
                </div>

                {/* Signup Link */}
                <p className="text-sm text-center text-gray-500 mb-7">
                    Don't have an account?{' '}
                    <Link
                        to="/signup"
                        className="font-semibold text-indigo-600 hover:text-purple-600 transition-colors"
                    >
                        Sign Up
                    </Link>
                </p>

                {/* Error Message */}
                {error && (
                    <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">
                        {error}
                    </div>
                )}

                {/* Login Form */}
                <form onSubmit={handleSubmit(login)} className="space-y-5">

                    {/* Email */}
                    <div>
                        <Input
                            label="Email Address"
                            type="email"
                            placeholder="Enter your email"
                            {...register('email', {
                                required: 'Email is required',
                                pattern: {
                                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                    message: 'Please enter a valid email address'
                                }
                            })}
                        />

                        {errors.email && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <Input
                            label="Password"
                            type="password"
                            placeholder="Enter your password"
                            {...register('password', {
                                required: 'Password is required'
                            })}
                        />

                        {errors.password && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <Button
                        type="submit"
                        className="w-full py-3 bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-base"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Signing In...' : 'Sign In'}
                    </Button>

                </form>

                {/* Footer Text */}
                <p className="text-center text-xs text-gray-400 mt-8">
                    By signing in, you agree to our Terms and Privacy Policy.
                </p>

            </div>
        </div>
    )
}

export default Login
