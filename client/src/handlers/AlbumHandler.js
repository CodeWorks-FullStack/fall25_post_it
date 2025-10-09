import { AppState } from "@/AppState.js";
import { Album } from "@/models/Album.js";
import { Pop } from "@/utils/Pop.js";
import { SocketHandler } from "@/utils/SocketHandler.js";

class AlbumHandler extends SocketHandler {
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

export const albumHandler = new AlbumHandler()