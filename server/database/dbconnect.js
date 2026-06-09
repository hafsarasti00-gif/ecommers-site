import mongoose, { connection } from 'mongoose'
import { MONGODB_CLOUD_URI } from '../config/config.js'

/* step 6: Mongodb connection in our dbConnect function */
const dbConnect = () => {
    mongoose.connect(MONGODB_CLOUD_URI)
        .then( conn => console.log(`mongodb database "${conn.connection.db.databaseName}"connected with express (${conn.connection.host})`))
        .catch( err => console.log(`DB connection failed ...${err.message}`))
}

export default dbConnect