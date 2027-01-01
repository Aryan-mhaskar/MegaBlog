import React, { useCallback, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Button, Input, Select, RTE } from '../index'
import appwriteService from '../../appwrite/Config'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

const PostForm = ({ post }) => {
  const navigate = useNavigate()

  const userData = useSelector((state) => state.auth.userData)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    control,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      title: post?.title || '',
      slug: post?.slug || '',
      content: post?.content || '',
      Status: post?.Status || 'active'
    }
  })

  // Convert title into URL-friendly slug
  const slugTransform = useCallback((value) => {
    if (value && typeof value === 'string') {
      return value
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
    }

    return ''
  }, [])

  // Watch title and automatically update slug
  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === 'title') {
        setValue('slug', slugTransform(value.title), {
          shouldValidate: true
        })
      }
    })

    return () => subscription.unsubscribe()
  }, [watch, slugTransform, setValue])

  // Submit post
  const submit = async (data) => {
    try {
      let file = null

      if (data.image && data.image.length > 0) {
        file = await appwriteService.uploadFile(data.image[0])
      }

      if (post) {
        const updatedPost = await appwriteService.updatePost(post.$id, {
          title: data.title,
          slug: data.slug,
          content: data.content,
          Status: data.Status,
          featuredImage: file ? file.$id : post.featuredImage
        })

        // Delete old image only after successful update
        if (updatedPost && file && post.featuredImage) {
          await appwriteService.deleteFile(post.featuredImage)
        }

        if (updatedPost) {
          navigate(`/post/${updatedPost.$id}`)
        }
      } else {
        if (!file) {
          throw new Error('Please select a featured image.')
        }

        const dbPost = await appwriteService.createPost({
          title: data.title,
          slug: data.slug,
          content: data.content,
          Status: data.Status,
          featuredImage: file.$id,
          userId: userData.$id
        })

        if (dbPost) {
          navigate(`/post/${dbPost.$id}`)
        }
      }
    } catch (error) {
      console.error('Post submission error:', error)
      alert(error.message || 'Something went wrong. Please try again.')
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-10">

      {/* Page Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          {post ? 'Edit Post' : 'Create New Post'}
        </h1>

        <p className="mt-2 text-gray-500">
          {post
            ? 'Update your article and share your latest changes.'
            : 'Write something interesting and share it with the world.'}
        </p>
      </div>

      <form
        onSubmit={handleSubmit(submit)}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >

        {/* Main Content */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">

          <div>
            <Input
              label="Post Title"
              type="text"
              placeholder="Enter an attractive title"
              {...register('title', {
                required: 'Post title is required'
              })}
            />

            {errors.title && (
              <p className="text-red-500 text-xs mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <Input
              label="Post Slug"
              type="text"
              placeholder="post-url-slug"
              {...register('slug', {
                required: 'Post slug is required',
                pattern: {
                  value: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                  message: 'Use lowercase letters, numbers and hyphens only'
                }
              })}
              onInput={(e) => {
                setValue('slug', slugTransform(e.currentTarget.value), {
                  shouldValidate: true
                })
              }}
            />

            {errors.slug && (
              <p className="text-red-500 text-xs mt-1">
                {errors.slug.message}
              </p>
            )}

            <p className="text-xs text-gray-400 mt-2">
              This will be used in your post URL.
            </p>
          </div>

          <div>
            <RTE
              label="Post Content"
              name="content"
              control={control}
              defaultValue={getValues('content')}
            />

            {errors.content && (
              <p className="text-red-500 text-xs mt-1">
                {errors.content.message}
              </p>
            )}
          </div>

        </div>

        {/* Sidebar */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8 h-fit space-y-6">

          <h2 className="text-lg font-bold text-gray-900">
            Post Settings
          </h2>

          {/* Featured Image */}
          <div>
            <Input
              label="Featured Image"
              type="file"
              accept="image/png, image/jpeg, image/jpg, image/gif, image/webp"
              {...register('image', {
                required: post ? false : 'Featured image is required'
              })}
            />

            {errors.image && (
              <p className="text-red-500 text-xs mt-1">
                {errors.image.message}
              </p>
            )}

            {post?.featuredImage && (
              <div className="mt-4">
                <p className="text-xs font-medium text-gray-500 mb-2">
                  Current Featured Image
                </p>

                <img
                  src={appwriteService.getFilePreview(post.featuredImage)}
                  alt={post.title}
                  className="w-full h-44 object-cover rounded-xl border border-gray-200"
                />
              </div>
            )}
          </div>

          {/* Status */}
          <div>
            <Select
              label="Post Status"
              options={[
                { label: 'Active', value: 'active' },
                { label: 'Inactive', value: 'inactive' }
              ]}
              {...register('Status', {
                required: 'Please select a status'
              })}
            />

            {errors.Status && (
              <p className="text-red-500 text-xs mt-1">
                {errors.Status.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <Button
            type="submit"
            bgColor={post ? 'bg-green-600' : 'bg-indigo-600'}
            className="w-full py-3"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? 'Saving...'
              : post
                ? 'Update Post'
                : 'Publish Post'}
          </Button>

          <p className="text-xs text-center text-gray-400">
            Review your content before publishing.
          </p>

        </div>

      </form>
    </div>
  )
}

export default PostForm
