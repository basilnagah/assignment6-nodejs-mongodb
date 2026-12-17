import { Router } from "express";
import {  deleteBooksBeforeYear, findBookByTitle, findBooksByGenres, findBooksByRangeYears, findBooksNoProgNoAi, findBooksYearsDesc, findBooksYearsInt, getBooksAgg1, getBooksAgg2, getBooksAgg3, insertManyBooks, insertOneBook, updateYearByTitle } from "./book.service.js";
import { sucessResponse } from "../../common/utils/response/success.response.js";
const router = Router()




router.post(
    '/insertBook',
    async (req, res, next) => {
        const data = await insertOneBook(req.body)
        sucessResponse({ res, message: 'book added successfully', status: 201, data })
    }
)
router.post(
    '/insertBooks',
    async (req, res, next) => {
        const data = await insertManyBooks(req.body)
        sucessResponse({ res, message: 'book added successfully', status: 201, data })
    }
)
router.put(
    '/updateYear/:title',
    async (req, res, next) => {
        const data = await updateYearByTitle(req.params , req.body)
        sucessResponse({ res, message: 'book updated successfully', status: 201, data })
    }
)
router.get(
    '/title',
    async (req, res, next) => {
        const data = await findBookByTitle(req.query)
        sucessResponse({ res, message: 'book retrived successfully', status: 201, data })
    }
)
router.get(
    '/year',
    async (req, res, next) => {
        const data = await findBooksByRangeYears(req.query)
        sucessResponse({ res, message: 'books retrived successfully', status: 201, data })
    }
)
router.get(
    '/genres/:genre',
    async (req, res, next) => {
        const data = await findBooksByGenres(req.params)
        sucessResponse({ res, message: 'books retrived successfully', status: 201, data })
    }
)
router.get(
    '/skip-limit',
    async (req, res, next) => {
        const data = await findBooksYearsDesc()
        sucessResponse({ res, message: 'books retrived successfully', status: 201, data })
    }
)
router.get(
    '/year-integar',
    async (req, res, next) => {
        const data = await findBooksYearsInt()
        sucessResponse({ res, message: 'books retrived successfully', status: 201, data })
    }
)
router.get(
    '/exclude-genres',
    async (req, res, next) => {
        const data = await findBooksNoProgNoAi()
        sucessResponse({ res, message: 'books retrived successfully', status: 201, data })
    }
)
router.delete(
    '/before-year',
    async (req, res, next) => {
        const data = await deleteBooksBeforeYear(req.query)
        sucessResponse({ res, message: 'books deleted successfully', status: 201, data })
    }
)
router.get(
    '/aggregate1',
    async (req, res, next) => {
        const data = await getBooksAgg1()
        sucessResponse({ res, message: 'books retrived successfully', status: 201, data })
    }
)
router.get(
    '/aggregate2',
    async (req, res, next) => {
        const data = await getBooksAgg2()
        sucessResponse({ res, message: 'books retrived successfully', status: 201, data })
    }
)
router.get(
    '/aggregate3',
    async (req, res, next) => {
        const data = await getBooksAgg3()
        sucessResponse({ res, message: 'books retrived successfully', status: 201, data })
    }
)



export default router