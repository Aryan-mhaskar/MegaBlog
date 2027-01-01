import React from 'react'
import { Login as LoginComponent } from '../components'

const Login = () => {
    return (
        <div className="min-h-screen w-full bg-linear-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4 py-10">
            <LoginComponent />
        </div>
    )
}

export default Login
