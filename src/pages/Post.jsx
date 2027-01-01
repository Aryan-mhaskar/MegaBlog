import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import parse from 'html-react-parser'

import appwriteService from '../appwrite/Config'
import { Button, Container } from '../components'

export default function Post() {
    const [post, setPost] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [deleting, setDeleting] = useState(false)
    const [imageError, setImageError] = useState(false)

    const { slug } = useParams()
    const navigate = useNavigate()

    const userData = useSelector((state) => state.auth.userData)

    const isAuthor = post && userData
        ? post.userId === userData.$id
        : false

    // Fetch Post
    useEffect(() => {
        const fetchPost = async () => {
            try {
                setLoading(true)
                setError('')
                setPost(null)
                setImageError(false)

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
                setError('Unable to load this article. Please try again.')
            } finally {
                setLoading(false)
            }
        }

        fetchPost()
    }, [slug, navigate])

    // Delete Post
    const deletePost = async () => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this post?'
        )

        if (!confirmDelete) return

        try {
            setDeleting(true)
            setError('')

            await appwriteService.deletePost(post.$id)

            if (post.featuredImage) {
                try {
                    await appwriteService.deleteFile(post.featuredImage)
                } catch (imageError) {
                    console.error('Image deletion error:', imageError)
                }
            }

            navigate('/', { replace: true })

        } catch (error) {
            console.error('Error deleting post:', error)
            setError('Unable to delete the post. Please try again.')
        } finally {
            setDeleting(false)
        }
    }

    // Loading Screen
    if (loading) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center">
                <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />

                <p className="mt-4 text-gray-500 font-medium">
                    Loading article...
                </p>
            </div>
        )
    }

    // Error Screen
    if (error && !post) {
        return (
            <Container>
                <div className="py-20 text-center">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Something went wrong
                    </h2>

                    <p className="mt-3 text-red-500">{error}</p>

                    <Link
                        to="/"
                        className="inline-block mt-6 px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
                    >
                        Back to Home
                    </Link>
                </div>
            </Container>
        )
    }

    if (!post) return null

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">
            <Container>

                <article className="max-w-5xl mx-auto bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">

                    {/* Featured Image */}
                    <div className="relative w-full h-64 sm:h-96 bg-gray-100">

                        {post.featuredImage && !imageError ? (
                            <img
                                src={appwriteService.getFilePreview(post.featuredImage)}
                                alt={post.title}
                                onError={() => setImageError(true)}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                                <span className="text-5xl mb-3">📝</span>
                                <p>Featured image unavailable</p>
                            </div>
                        )}

                        {/* Author Actions */}
                        {isAuthor && (
                            <div className="absolute top-5 right-5 flex flex-wrap gap-3">

                                <Link to={`/edit-post/${post.$id}`}>
                                    <Button
                                        bgColor="bg-green-600"
                                        className="shadow-lg"
                                    >
                                        Edit Post
                                    </Button>
                                </Link>

                                <Button
                                    bgColor="bg-red-600"
                                    className="shadow-lg"
                                    onClick={deletePost}
                                    disabled={deleting}
                                >
                                    {deleting ? 'Deleting...' : 'Delete'}
                                </Button>

                            </div>
                        )}
                    </div>

                    {/* Article Content */}
                    <div className="p-6 sm:p-10">

                        {/* Title */}
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
                            {post.title}
                        </h1>

                        {/* Article Details */}
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 border-b border-gray-100 pb-6 mb-8">

                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-indigo-600" />
                                MegaBlog Article
                            </span>

                            {post.Status && (
                                <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 font-medium">
                                    {post.Status}
                                </span>
                            )}

                        </div>

                        {/* Article Body */}
                        <div className="prose prose-lg prose-indigo max-w-none wrap-break-word">
                            {post.content ? (
                                parse(post.content)
                            ) : (
                                <p className="text-gray-400 italic">
                                    No content available for this article.
                                </p>
                            )}
                        </div>

                        {/* Delete Error */}
                        {error && (
                            <p className="mt-6 text-sm text-red-500">
                                {error}
                            </p>
                        )}

                        {/* Back Button */}
                        <div className="mt-12 pt-6 border-t border-gray-100">
                            <Link
                                to="/"
                                className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-purple-600 transition-colors"
                            >
                                ← Back to Articles
                            </Link>
                        </div>

                    </div>
                </article>

            </Container>
        </div>
    )
}
