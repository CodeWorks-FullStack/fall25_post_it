import { Profile } from "./Account.js"

export class Picture {
  constructor(data) {
    this.id = data.id || data._id
    this.albumId = data.albumId
    this.creatorId = data.creatorId
    this.createdAt = new Date(data.createdAt)
    this.updatedAt = new Date(data.updatedAt)
    this.creator = new Profile(data.creator)
    this.imgUrl = data.imgUrl
  }
}