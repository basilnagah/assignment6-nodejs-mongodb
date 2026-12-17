export const sucessResponse = ({ res, status = 200, message = 'done', data = undefined }) => {

    return res.status(status).json({ status, message, data })
}