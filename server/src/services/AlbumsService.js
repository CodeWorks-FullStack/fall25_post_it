import { dbContext } from "../db/DbContext.js"

class AlbumsService {
  // @ts-ignore
  async createAlbum(albumData) {
    const album = await dbContext.Albums.create(albumData)
    await album.populate('creator', 'name picture')
    return album
  }
}

export const albumsService = new AlbumsService()