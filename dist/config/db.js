import mongoose from 'mongoose';
import { config } from './env.js';
import { logger } from '../utils/logger.js';
/**
 * Connects to MongoDB using the validated connection string.
 */
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(config.MONGODB_URI);
        logger.info(`MongoDB Connected: ${conn.connection.host}`);
    }
    catch (error) {
        logger.error('MongoDB Connection Failure', error);
        process.exit(1);
    }
};
export default connectDB;
