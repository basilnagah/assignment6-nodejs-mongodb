import { db } from "../connection.db.js";

export const bookSchema = {
    $jsonSchema: {
        bsonType: 'object',
        required: ['title', 'author', 'year', 'genres'],
        properties: {
            title: { bsonType: 'string' },
            author: { bsonType: 'string' },
            year: { bsonType: 'int' },
            genres: { bsonType: 'array', items: { bsonType: 'string' } },
        }
    }
}

export const bookModel = await db.createCollection('Books', {
    validator: bookSchema
})

