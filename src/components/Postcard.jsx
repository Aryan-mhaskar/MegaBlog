import React from 'react'
import appwriteService from '../appwrite/Config'
import { Link } from 'react-router-dom'

const Postcard = ({ $id, title, featuredImage, content, status }) => {

    return (
        <Link to={`/post/${$id}`} className="group block">

            <div className="
                bg-white
                rounded-2xl
                overflow-hidden
                border border-gray-100
                shadow-sm
                hover:shadow-xl
                hover:-translate-y-1
                transition-all duration-300
            ">

                {/* Featured Image */}
                <div className="relative overflow-hidden h-56 bg-gray-100">

                    <img
                        src={appwriteService.getFilePreview(featuredImage)}
                        alt={title || 'Blog post'}
                        loading="lazy"
                        className="
                            w-full h-full
                            object-cover
                            group-hover:scale-110
                            transition-transform duration-500
                        "
                    />

                    {/* Image Overlay */}
                    <div className="
                        absolute inset-0
                        bg-linear-to-t from-black/40 to-transparent
                        opacity-0 group-hover:opacity-100
                        transition-opacity duration-300
                    "></div>

                    {/* Status */}
                    {status && (
                        <span className="
                            absolute top-4 left-4
                            px-3 py-1
                            rounded-full
                            bg-indigo-600
                            text-white
                            text-xs font-semibold
                            shadow-md
                        ">
                            {status}
                        </span>
                    )}

                </div>

                {/* Post Details */}
                <div className="p-5">

                    <h2 className="
                        text-lg font-bold
                        text-gray-900
                        leading-snug
                        line-clamp-2
                        group-hover:text-indigo-600
                        transition-colors duration-300
                    ">
                        {title}
                    </h2>

                    {content && (
                        <p className="
                            mt-3
                            text-sm text-gray-500
                            leading-6
                            line-clamp-2
                        ">
                            {content}
                        </p>
                    )}

                    {/* Read More */}
                    <div className="
                        flex items-center justify-between
                        mt-5 pt-4
                        border-t border-gray-100
                    ">

                        <span className="
                            text-sm font-semibold
                            text-indigo-600
                            group-hover:text-purple-600
                            transition-colors
                        ">
                            Read Article
                        </span>

                        <span className="
                            w-9 h-9
                            flex items-center justify-center
                            rounded-full
                            bg-indigo-50
                            text-indigo-600
                            group-hover:bg-indigo-600
                            group-hover:text-white
                            group-hover:translate-x-1
                            transition-all duration-300
                        ">
                            →
                        </span>

                    </div>

                </div>

            </div>

        </Link>
    )
}

export default Postcard
