import express from 'express'
import { apiRouter } from './routes/apiRoutes.js'
import { falseRouter } from './routes/falseRoute.js'
const PORT = 5500

const app = express()

app.use('/api',apiRouter)
app.use(falseRouter)

app.listen(PORT, () => console.log(`server connected on port ${PORT}`))

/*
Challenge:
1. Refactor the code to use express.Router()
*/


/*
Challenge:
1. If a client uses an unknown route, serve this JSON 

{ message: "Endpoint not found. Please check the API documentation." }

Remember to serve an error code!

Test:
http://localhost:5500/wrong-api/useless/user
*/