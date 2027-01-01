import conf from '../conf/conf'
import { Client, Account, ID } from 'appwrite'

export class AuthService {
    client = new Client()
    account

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId)

        this.account = new Account(this.client)
    }

    // Create new account
    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create({
                userId: ID.unique(),
                email,
                password,
                name
            })

            if (userAccount) {
                return await this.login({ email, password })
            }

            return userAccount

        } catch (error) {
            console.error('Appwrite service :: createAccount :: error', error)
            throw error
        }
    }

    // Login
    async login({ email, password }) {
        try {
            return await this.account.createEmailPasswordSession({
                email,
                password
            })

        } catch (error) {
            console.error('Appwrite service :: login :: error', error)
            throw error
        }
    }

    // Get current logged-in user
    async getCurrentUser() {
        try {
            return await this.account.get()

        } catch (error) {
            if (error.code === 401) {
                return null
            }

            console.error('Appwrite service :: getCurrentUser :: error', error)
            throw error
        }
    }

    // Logout
    async logout() {
        try {
            return await this.account.deleteSessions()

        } catch (error) {
            console.error('Appwrite service :: logout :: error', error)
            throw error
        }
    }
}

const authService = new AuthService()

export default authService
