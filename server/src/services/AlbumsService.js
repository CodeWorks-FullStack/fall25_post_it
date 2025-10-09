import { dbContext } from "../db/DbContext.js"
import { Forbidden } from "../utils/Errors.js"

class AlbumsService {

  async createAlbum(albumData) {
    const album = await dbContext.Albums.create(albumData)
    // REVIEW cannot create and populate in the same request
    await album.populate('creator', 'name picture')
    return album
  }

  async getAllAlbums() {
    const albums = await dbContext.Albums.find().populate('creator', 'name picture').populate('watcherCount').sort('-createdAt')
    return albums
  }

  async getAlbumById(albumId) {
    const album = await dbContext.Albums.findById(albumId).populate('creator', 'name picture').populate('watcherCount')

    if (album == null) {
      throw new Error(`Invalid album id: ${albumId}`)
    }

    return album
  }

  async archiveAlbum(albumId, userInfo) {
    const album = await this.getAlbumById(albumId)

    // NOTE use != for comparison, if using !== you must .toString any objectId from mongoose
    // NOTE ALWAYS VALIDATE OWNERSHIP *BEFORE* PERFORMING ACTIONS IN THE DATABASE
    if (userInfo.id != album.creatorId) {
      throw new Forbidden(`YOU CANNOT ARCHIVE ANOTHER USER'S ALBUM, ${userInfo.name.toUpperCase()}!`)
    }

    album.archived = !album.archived

    await album.save() // notifies the database of changes

    return album
  }

}

export const albumsService = new AlbumsService()