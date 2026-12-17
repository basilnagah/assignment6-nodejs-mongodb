import express from 'express'
import { port } from '../config/config.js'
import { bookRouter } from './modules/index.js'
import { globalErrorHandling } from './middleware/error.middleware.js'
import { connectdb } from './DB/connection.db.js'
const app = express()
app.use(express.json())
connectdb()



app.use('/books', bookRouter)




// invalid routing
app.all(
    '{/*dummy}',
    (req, res) => {
        return res.status(404).json({ message: "invalid routing" })
    }
)

// global error handling
app.use(globalErrorHandling)

app.listen(port, () => {
    console.log(`listining on port ${port}`);

})