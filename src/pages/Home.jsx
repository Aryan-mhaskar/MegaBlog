import React, { useEffect, useState } from 'react'
import appwriteService from '../appwrite/Config'
import { Container, Postcard } from '../components'
import { Link } from 'react-router-dom'

const Home = () => {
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
                setError('Unable to load posts. Please try again later.')
            } finally {
                setLoading(false)
            }
        }

        fetchPosts()
    }, [])

    return (
        <div className="w-full min-h-screen bg-gray-50">

            {/* Hero Section */}
            <section className="bg-linear-to-br from-indigo-600 via-indigo-700 to-purple-700 text-white">
                <Container>
                    <div className="py-20 md:py-28 text-center max-w-3xl mx-auto">

                        <span className="inline-block px-4 py-2 mb-6 text-sm font-medium bg-white/10 border border-white/20 rounded-full">
                            Welcome to MegaBlog
                        </span>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
                            Share Your Ideas.
                            <span className="block text-indigo-200">
                                Inspire The World.
                            </span>
                        </h1>

                        <p className="mt-6 text-indigo-100 text-base sm:text-lg leading-relaxed">
                            Discover interesting stories, explore new perspectives,
                            and share your thoughts with a community of passionate writers.
                        </p>

                        <div className="mt-8 flex flex-wrap justify-center gap-4">
                            <a
                                href="#latest-posts"
                                className="px-7 py-3 rounded-xl bg-white text-indigo-700 font-semibold hover:bg-indigo-50 transition-all duration-300"
                            >
                                Explore Articles
                            </a>

                            <Link
                                to="/signup"
                                className="px-7 py-3 rounded-xl border border-white/40 text-white font-semibold hover:bg-white/10 transition-all duration-300"
                            >
                                Start Writing
                            </Link>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Latest Posts */}
            <section id="latest-posts" className="py-16">
                <Container>

                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
                        <div>
                            <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-2">
                                Discover & Read
                            </p>

                            <h2 className="text-3xl font-bold text-gray-900">
                                Latest Articles
                            </h2>

                            <p className="mt-2 text-gray-500">
                                Explore the latest stories from our community.
                            </p>
                        </div>

                        <span className="text-sm text-gray-500">
                            {posts.length} {posts.length === 1 ? 'Article' : 'Articles'}
                        </span>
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
                                className="mt-4 px-5 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
                            >
                                Try Again
                            </button>
                        </div>
                    )}

                    {/* Empty State */}
                    {!loading && !error && posts.length === 0 && (
                        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
                            <div className="text-5xl mb-4">📝</div>

                            <h3 className="text-xl font-bold text-gray-800">
                                No Articles Yet
                            </h3>

                            <p className="text-gray-500 mt-2">
                                Be the first one to share an interesting story!
                            </p>

                            <Link
                                to="/add-post"
                                className="inline-block mt-6 px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
                            >
                                Create Your First Post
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
            </section>

            {/* Bottom CTA */}
            <section className="pb-16 px-4">
                <Container>
                    <div className="bg-linear-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 sm:p-12 text-center text-white">
                        <h2 className="text-2xl sm:text-3xl font-bold">
                            Have a Story to Share?
                        </h2>

                        <p className="mt-3 text-indigo-100">
                            Turn your ideas into meaningful articles and inspire others.
                        </p>

                        <Link
                            to="/add-post"
                            className="inline-block mt-6 px-7 py-3 bg-white text-indigo-700 rounded-xl font-semibold hover:bg-indigo-50 transition"
                        >
                            Write an Article
                        </Link>
                    </div>
                </Container>
            </section>

        </div>
    )
}

export default Home
