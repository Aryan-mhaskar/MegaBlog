import { Container, PostForm } from '../components'

const Addpost = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">

            <Container>
                <div className="max-w-6xl mx-auto">

                    {/* Page Heading */}
                    <div className="mb-8 text-center">
                        <span className="inline-block px-4 py-2 mb-4 rounded-full bg-indigo-50 text-indigo-600 text-sm font-semibold">
                            MegaBlog Editor
                        </span>

                        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
                            Create a New Post
                        </h1>

                        <p className="mt-3 text-gray-500">
                            Share your ideas, stories, and knowledge with the world.
                        </p>
                    </div>

                    {/* Post Form */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
                        <PostForm />
                    </div>

                </div>
            </Container>

        </div>
    )
}

export default Addpost
