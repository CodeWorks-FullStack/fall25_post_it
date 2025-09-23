import { Schema } from "mongoose";

export const AlbumSchema = new Schema(
  {
    // REVIEW ids are created by the database, so you don't need to add them to your schema
    creatorId: { type: Schema.ObjectId, required: true, ref: 'Account' },
    title: { type: String, required: true, minLength: 3, maxLength: 25 },
    description: { type: String, required: false, minLength: 15, maxLength: 250 },
    coverImg: { type: String, required: true, maxLength: 1000 },
    archived: { type: Boolean, required: true, default: false },
    category: { type: String, enum: ['aesthetics', 'food', 'games', 'animals', 'vibes', 'misc'], required: true },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true }
  }
)

AlbumSchema.virtual('creator', {
  localField: 'creatorId',
  ref: 'Account',
  foreignField: '_id',
  justOne: true
})

AlbumSchema.virtual('watcherCount', {
  localField: '_id', // you can always use your own id from your schema
  ref: 'Watcher',
  foreignField: 'albumId',
  justOne: false,
  count: true // just counts the relationships
})