import { bookModel } from "../../DB/models/book.model.js"

export const insertOneBook = async ({ title, year, author, genres }) => {

    const titleExist = await bookModel.findOne({ title })
    if (titleExist) {
        throw new Error('title already exists', { cause: { status: 409 } })
    }

    const book = await bookModel.insertOne({ title, year, author, genres })
    return book
}
export const insertManyBooks = async (inputs) => {

    if (inputs.length < 3) {
        throw new Error('at least add 3 books', { cause: { status: 409 } })
    }
    const books = await bookModel.insertMany(inputs)
    return books
}
export const updateYearByTitle = async ({ title }, inputs) => {

    const book = await bookModel.findOneAndUpdate(
        { title },
        { $set: inputs },
        { returnDocument: 'after' }
    )
    if (!book) {
        throw new Error('book not found', { cause: { status: 404 } })
    }

    return book
}
export const findBookByTitle = async ({ title }) => {

    const book = await bookModel.findOne(
        { title },
    )
    if (!book) {
        throw new Error('book not found', { cause: { status: 404 } })
    }

    return book
}
export const findBooksByRangeYears = async ({ from, to }) => {

    const books = await bookModel.find(
        {
            year: {
                $gt: Number(from),
                $lt: Number(to)
            }
        },
    ).toArray()

    if (!books) {
        throw new Error('book not found', { cause: { status: 404 } })
    }

    return books
}
export const findBooksByGenres = async ({ genre }) => {

    const books = await bookModel.find(
        { genres: genre }
    ).toArray()

    if (!books) {
        throw new Error('book not found', { cause: { status: 404 } })
    }

    return books
}
export const findBooksYearsDesc = async () => {

    const books = await bookModel.find({}).sort({ year: -1 }).skip(2).limit(3).toArray()

    if (!books) {
        throw new Error('book not found', { cause: { status: 404 } })
    }

    return books
}
export const findBooksYearsInt = async () => {

    const books = await bookModel.find({ year: { $type: 'int' } }).toArray()

    if (!books) {
        throw new Error('book not found', { cause: { status: 404 } })
    }

    return books
}
export const findBooksNoProgNoAi = async () => {

    const books = await bookModel.find(
        { genres: {$nin:['prog','ai']} }
    ).toArray()

    if (!books) {
        throw new Error('book not found', { cause: { status: 404 } })
    }

    return books
}
export const deleteBooksBeforeYear = async ({year}) => {

    const books = await bookModel.deleteMany({year:{$lt:Number(year)}})

    if (books.deletedCount === 0) {
        throw new Error('no books deleted', {cause: { status: 404 }})
    }

    return books
}
export const getBooksAgg1 = async () => {

    const books = await bookModel.aggregate(
        [
            {
                $match:{year:{$gt:2020}}
            },
            {
                $sort:{year:-1}
            },

        ]
    ).toArray()

    if (!books) {
        throw new Error('no books found', {cause: { status: 404 }})
    }

    return books
}
export const getBooksAgg2 = async () => {

    const books = await bookModel.aggregate(
        [
            {
                $match:{year:{$gt:2020}}
            },
            {
                $sort:{year:-1}
            },
            {
                $project:{genres:0}
            },

        ]
    ).toArray()

    if (!books) {
        throw new Error('no books found', {cause: { status: 404 }})
    }

    return books
}
export const getBooksAgg3 = async () => {

    const books = await bookModel.aggregate(
        [
            {
                $match:{year:{$gt:2020}}
            },
            {
                $sort:{year:-1}
            },
            {
                $project:{title:1,genres:1}
            },
            {
                $unwind:'$genres'
            }

        ]
    ).toArray()

    if (!books) {
        throw new Error('no books found', {cause: { status: 404 }})
    }

    return books
}