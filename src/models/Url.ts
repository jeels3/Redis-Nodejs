import { Schema, model, Document, Types } from 'mongoose';

export interface IUrl extends Document {
  userId?: Types.ObjectId;
  originalUrl: string;
  shortCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const UrlSchema = new Schema<IUrl>(
  {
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
  },
  {
    timestamps: true
  }
);

const Url = model<IUrl>('Url', UrlSchema);

export default Url;
