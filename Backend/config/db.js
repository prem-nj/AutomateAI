import mongoose from "mongoose"

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('mongodb is connected')
  } catch (error) {
    console.log(`mongodb connection error - ${error}`)
  }
}


export default connectDb