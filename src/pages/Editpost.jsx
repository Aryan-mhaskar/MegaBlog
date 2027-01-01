import React, { useEffect, useState } from 'react'
import appwriteService from '../appwrite/Config'
import { Container, PostForm } from '../components'
import { useNavigate, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'

const Editpost = () => {
    const [post, setPost] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const { slug } = useParams()
    const navigate = useNavigate()

    const userData = useSelector((state) => state.auth.userData)

    useEffect(() => {
        const fetchPost = async () => {
            try {
                setLoading(true)
                setError('')

                if (!slug) {
                    navigate('/', { replace: true })
                    return
                }

                const response = await appwriteService.getPost(slug)

                if (response) {
                    setPost(response)
                } else {
                    navigate('/', { replace: true })
                }
            } catch (error) {
                console.error('Error fetching post:', error)
                setError('Unable to load the post.')
            } finally {
                setLoading(false)
            }
        }

        fetchPost()
    }, [slug, navigate])

    // Loading
    if (loading) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
            </div>
        )
    }

    // Error
    if (error) {
        return (
            <Container>
                <div className="py-20 text-center">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Something went wrong
                    </h2>
                    <p className="mt-3 text-red-500">{error}</p>
                    <button
                        onClick={() => navigate('/')}
                        className="mt-6 px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
                    >
                        Back to Home
                    </button>
                </div>
            </Container>
        )
    }

    // Check post author
    if (post && userData && post.userId !== userData.$id) {
        return (
            <Container>
                <div className="py-20 text-center">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Access Denied
                    </h2>
                    <p className="mt-3 text-gray-500">
                        You are not authorized to edit this post.
                    </p>
                    <button
                        onClick={() => navigate('/')}
                        className="mt-6 px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
                    >
                        Back to Home
                    </button>
                </div>
            </Container>
        )
    }

    return post ? (
        <div className="min-h-screen bg-gray-50 py-10">
            <Container>
                <div className="max-w-6xl mx-auto">

                    {/* Heading */}
                    <div className="mb-8">
                        <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-2">
                            Manage Your Content
                        </p>

                        <h1 className="text-3xl font-bold text-gray-900">
                            Edit Your Post
                        </h1>

                        <p className="mt-2 text-gray-500">
                            Make changes to your article and keep your readers updated.
                        </p>
                    </div>

                    {/* Edit Form */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6">
                        <PostForm post={post} />
                    </div>

                </div>
            </Container>
        </div>
    ) : null
}

export default Editpost
