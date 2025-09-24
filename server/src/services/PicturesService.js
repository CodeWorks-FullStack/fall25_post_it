import { dbContext } from "../db/DbContext.js"
import { BadRequest } from "../utils/Errors.js"
import { albumsService } from "./AlbumsService.js"

class PicturesService {
  async createPicture(pictureData) {
    // NOTE services can talk to each other 🤝
    const album = await albumsService.getAlbumById(pictureData.albumId)

    if (album.archived) {
      throw new BadRequest(`${album.title} has been archived and is no longer accepting new pictures!`)
    }

    const picture = await dbContext.Pictures.create(pictureData)
    await picture.populate('creator', 'name picture')
    return picture
  }
  async getPicturesByAlbumId(albumId) {
    // const pictures = await dbContext.Pictures.find({ albumId: albumId })
    const pictures = await dbContext.Pictures.find({ albumId }).populate('creator', 'name picture')
    return pictures
  }
}

export const picturesService = new PicturesService()