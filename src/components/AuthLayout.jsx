import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

export default function Protected({ children, authentication = true }) {
    const authStatus = useSelector((state) => state.auth.status)

    // Redirect unauthenticated users to Login
    if (authentication && !authStatus) {
        return <Navigate to="/login" replace />
    }

    // Redirect authenticated users away from Login and Signup
    if (!authentication && authStatus) {
        return <Navigate to="/" replace />
    }

    return <>{children}</>
}
