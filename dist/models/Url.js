import { Schema, model } from 'mongoose';
const UrlSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: false
    },
    originalUrl: {
        type: String,
        required: true,
        trim: true
    },
    shortCode: {
        type: String,
        required: true,
        unique: true,
        trim: true
    }
}, {
    timestamps: true
});
const Url = model('Url', UrlSchema);
export default Url;
