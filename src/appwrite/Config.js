import conf from '../conf/conf'
import { Client, ID, TablesDB, Storage } from 'appwrite'

export class Service {
    client = new Client()
    tablesDB
    bucket

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId)

        this.tablesDB = new TablesDB(this.client)
        this.bucket = new Storage(this.client)
    }

    // Create Post
    async createPost({ title, content, featuredImage, Status, userId }) {
        try {
            return await this.tablesDB.createRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteTableId,
                rowId: ID.unique(),
                data: {
                    title,
                    content,
                    featuredImage,
                    Status: Status || 'Published',
                    userId
                }
            })
        } catch (error) {
            console.error('Create Post Error:', error)
            throw error
        }
    }

    // Update Post
    async updatePost(rowId, { title, content, featuredImage, Status }) {
        try {
            const data = {
                title,
                content,
                Status
            }

            // Only update image when a new image is uploaded
            if (featuredImage) {
                data.featuredImage = featuredImage
            }

            return await this.tablesDB.updateRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteTableId,
                rowId,
                data
            })
        } catch (error) {
            console.error('Update Post Error:', error)
            throw error
        }
    }

    // Delete Post
    async deletePost(rowId) {
        try {
            await this.tablesDB.deleteRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteTableId,
                rowId
            })

            return true
        } catch (error) {
            console.error('Delete Post Error:', error)
            throw error
        }
    }

    // Get Single Post
    async getPost(rowId) {
        try {
            return await this.tablesDB.getRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteTableId,
                rowId
            })
        } catch (error) {
            console.error('Get Post Error:', error)
            throw error
        }
    }

    // Get All Posts
    async getPosts() {
        try {
            return await this.tablesDB.listRows({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteTableId
            })
        } catch (error) {
            console.error('Get Posts Error:', error)
            throw error
        }
    }

    // Upload File
    async uploadFile(file) {
        try {
            return await this.bucket.createFile({
                bucketId: conf.appwriteBucketId,
                fileId: ID.unique(),
                file
            })
        } catch (error) {
            console.error('Upload File Error:', error)
            throw error
        }
    }

    // Delete File
    async deleteFile(fileId) {
        try {
            await this.bucket.deleteFile({
                bucketId: conf.appwriteBucketId,
                fileId
            })

            return true
        } catch (error) {
            console.error('Delete File Error:', error)
            throw error
        }
    }

    // Get File Preview
    getFilePreview(fileId) {
        if (!fileId) return null

        try {
            return this.bucket.getFileView({
                bucketId: conf.appwriteBucketId,
                fileId
            })
        } catch (error) {
            console.error('Get File Error:', error)
            return null
        }
    }
}

const service = new Service()

export default service
