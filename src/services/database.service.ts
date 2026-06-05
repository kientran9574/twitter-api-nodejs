import { Collection, Db, MongoClient } from 'mongodb'
import User from '../models/schemas/User.schema'

const uri = `mongodb+srv://kientran9574_db_user:vankien237@twitter.2hc2neg.mongodb.net/`

class DatabaseService {
  private client: MongoClient
  private dB: Db
  constructor() {
    this.client = new MongoClient(uri)
    this.dB = this.client.db('twitter')
  }
  async connect() {
    try {
      // Connect the client to the server (optional starting in v4.7)
      // await this.client.connect()
      await this.dB.command({ ping: 1 })
      console.log('Pinged your deployment. You successfully connected to MongoDB!')
    } catch (error) {
      console.log('Error', error)
      throw error
    }
  }
  get users(): Collection<User> {
    return this.dB.collection('users')
  }
}

const databaseService = new DatabaseService()

export default databaseService
