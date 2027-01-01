import React, { useEffect, useState } from 'react'
import { Container, Postcard } from '../components'
import appwriteService from '../appwrite/Config'
import { Link } from 'react-router-dom'

const Allpost = () => {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setLoading(true)
                setError('')

                const response = await appwriteService.getPosts()

                if (response) {
                    setPosts(response.documents || response.rows || [])
                }
            } catch (error) {
                console.error('Error fetching posts:', error)
                setError('Unable to load articles. Please try again.')
            } finally {
                setLoading(false)
            }
        }

        fetchPosts()
    }, [])

    return (
        <div className="min-h-screen bg-gray-50 py-12">

            <Container>

                {/* Page Heading */}
                <div className="text-center mb-12">
                    <span className="inline-block px-4 py-2 mb-4 rounded-full bg-indigo-50 text-indigo-600 text-sm font-semibold">
                        Explore MegaBlog
                    </span>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900">
                        Discover All Articles
                    </h1>

                    <p className="mt-4 max-w-2xl mx-auto text-gray-500 text-base sm:text-lg">
                        Explore interesting stories, learn something new,
                        and discover fresh perspectives from our community.
                    </p>

                    <p className="mt-4 text-sm text-gray-400">
                        {posts.length} {posts.length === 1 ? 'Article' : 'Articles'} available
                    </p>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="flex justify-center items-center py-20">
                        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div className="text-center py-16">
                        <p className="text-red-500 font-medium">{error}</p>

                        <button
                            onClick={() => window.location.reload()}
                            className="mt-5 px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && posts.length === 0 && (
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm text-center py-20 px-6">
                        <div className="text-5xl mb-4">📝</div>

                        <h2 className="text-2xl font-bold text-gray-800">
                            No Articles Found
                        </h2>

                        <p className="mt-3 text-gray-500">
                            There are no articles available right now.
                            Be the first to share your story!
                        </p>

                        <Link
                            to="/add-post"
                            className="inline-block mt-6 px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition"
                        >
                            Create Article
                        </Link>
                    </div>
                )}

                {/* Posts Grid */}
                {!loading && !error && posts.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {posts.map((post) => (
                            <div key={post.$id}>
                                <Postcard {...post} />
                            </div>
                        ))}
                    </div>
                )}

            </Container>
        </div>
    )
}

export default Allpost
