import { AppState } from "@/AppState.js";
import { Album } from "@/models/Album.js";
import { SocketHandler } from "@/utils/SocketHandler.js";

class AlbumsHandler extends SocketHandler {
  constructor() {
    super()
    this.on('ALBUM_CREATED', this.handleAlbumCreation)
  }

  handleAlbumCreation(payload) {
    // Pop.toast('Someone just created a new album!')
    const album = new Album(payload)
    AppState.albums.unshift(album)
  }
}

export const albumsHandler = new AlbumsHandler()