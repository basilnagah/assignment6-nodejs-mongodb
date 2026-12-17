import {MongoClient} from 'mongodb'
import { DB_NAME, DB_URI } from '../../config/config.js'

export const client = new MongoClient(DB_URI) 

export async function connectdb(){
    try {
        await client.connect()
        console.log('db connected');
        
    } catch (error) {
        console.log('db failed');
        
    }
}

export const db = client.db(DB_NAME)