import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import authService from '../../appwrite/Auth'
import { logout } from '../../store/AuthSlice'

const LogoutBtn = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const logoutHandler = async () => {
        try {
            setLoading(true)
            setError('')

            await authService.logout()

            dispatch(logout())
            navigate('/login', { replace: true })

        } catch (error) {
            console.error('Logout error:', error)
            setError('Unable to logout. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <button
                type="button"
                onClick={logoutHandler}
                disabled={loading}
                className="px-5 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold shadow-sm hover:bg-red-600 hover:shadow-md transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {loading ? 'Logging out...' : 'Logout'}
            </button>

            {error && (
                <p className="text-red-500 text-xs mt-2">
                    {error}
                </p>
            )}
        </div>
    )
}

export default LogoutBtn
