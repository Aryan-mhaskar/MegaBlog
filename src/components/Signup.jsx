
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import authService from '../appwrite/Auth'
import { login } from '../store/AuthSlice'
import { Button, Input } from './index'
import { useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'

const Signup = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm()

    const [error, setError] = useState('')

    const createacc = async (data) => {
        setError('')

        try {
            const account = await authService.createAccount(data)

            if (account) {
                const userData = await authService.getCurrentUser()

                if (userData) {
                    dispatch(login({ userData }))
                    navigate('/')
                } else {
                    setError('Account created, but unable to retrieve user details. Please sign in.')
                }
            }
        } catch (error) {
            setError(error.message || 'Unable to create account. Please try again.')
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
                        Create an Account
                    </h2>
                    <p className="mt-2 text-sm text-gray-500">
                        Join MegaBlog and start sharing your ideas.
                    </p>
                </div>

                <p className="text-sm text-center text-gray-500 mb-7">
                    Already have an account?{' '}
                    <Link
                        to="/login"
                        className="font-semibold text-indigo-600 hover:text-purple-600 transition-colors"
                    >
                        Sign In
                    </Link>
                </p>

                {/* Error Message */}
                {error && (
                    <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">
                        {error}
                    </div>
                )}

                {/* Signup Form */}
                <form onSubmit={handleSubmit(createacc)} className="space-y-5">

                    {/* Full Name */}
                    <div>
                        <Input
                            label="Full Name"
                            type="text"
                            placeholder="Enter your full name"
                            {...register('name', {
                                required: 'Full name is required',
                                minLength: {
                                    value: 2,
                                    message: 'Name must contain at least 2 characters'
                                }
                            })}
                        />
                        {errors.name && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.name.message}
                            </p>
                        )}
                    </div>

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
                            placeholder="Create a password"
                            {...register('password', {
                                required: 'Password is required',
                                minLength: {
                                    value: 8,
                                    message: 'Password must be at least 8 characters'
                                }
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
                        {isSubmitting ? 'Creating Account...' : 'Create Account'}
                    </Button>

                </form>

                <p className="text-center text-xs text-gray-400 mt-8">
                    By creating an account, you agree to our Terms and Privacy Policy.
                </p>

            </div>
        </div>
    )
}

export default Signup
