import { Profile } from "./Account.js"
import { Album } from "./Album.js"

// NOTE base class to inherit from
class Watcher {
  constructor(data) {
    this.id = data.id || data._id
    this.accountId = data.accountId
    this.albumId = data.albumId
    this.createdAt = new Date(data.createdAt)
    this.updatedAt = new Date(data.updatedAt)

  }
}

// NOTE we use this model when the watcher has a profile populated
export class WatcherProfile extends Watcher {
  constructor(data) {
    super(data)
    this.profile = new Profile(data.profile)
  }
}

// NOTE we use this model when a watcher has an album populated
export class WatcherAlbum extends Watcher {
  constructor(data) {
    super(data)
    this.album = new Album(data.album)
  }
}