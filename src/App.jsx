import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Outlet } from 'react-router-dom'

import authService from './appwrite/Auth'
import { login, logout } from './store/AuthSlice'

import Header from './components/header/Header'
import Footer from './components/Footer/Footer'

const App = () => {
    const dispatch = useDispatch()
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let isMounted = true

        const checkAuth = async () => {
            try {
                const userData = await authService.getCurrentUser()

                if (isMounted) {
                    if (userData) {
                        dispatch(login({ userData }))
                    } else {
                        dispatch(logout())
                    }
                }
            } catch (error) {
                console.error('Authentication error:', error)

                if (isMounted) {
                    dispatch(logout())
                }
            } finally {
                if (isMounted) {
                    setLoading(false)
                }
            }
        }

        checkAuth()

        return () => {
            isMounted = false
        }
    }, [dispatch])

    // Loading Screen
    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-indigo-50 via-white to-purple-50">
                <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>

                <p className="mt-5 text-sm font-medium text-gray-500">
                    Loading MegaBlog...
                </p>
            </div>
        )
    }

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">

            {/* Header */}
            <Header />

            {/* Main Content */}
            <main className="grow">
                <Outlet />
            </main>

            {/* Footer */}
            <Footer />

        </div>
    )
}

export default App
