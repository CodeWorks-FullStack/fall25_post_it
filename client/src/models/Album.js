import { Profile } from "./Account.js"

export class Album {
  constructor(data) {
    this.id = data.id || data._id
    this.creatorId = data.creatorId
    this.title = data.title
    this.coverImg = data.coverImg
    this.archived = data.archived
    this.category = data.category
    this.createdAt = new Date(data.createdAt)
    this.updatedAt = new Date(data.updatedAt)
    this.creator = new Profile(data.creator)
    this.description = data.description
    this.watcherCount = data.watcherCount
  }
}