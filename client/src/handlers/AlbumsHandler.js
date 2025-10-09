import { AppState } from "@/AppState.js";
import { Album } from "@/models/Album.js";
import { Pop } from "@/utils/Pop.js";
import { SocketHandler } from "@/utils/SocketHandler.js";

class AlbumsHandler extends SocketHandler {
  constructor() {
    super()
    this.on('ALBUM_CREATED', this.handleAlbumCreation)
    this.on('WATCHED_ALBUM', this.handleWatchedAlbum)
  }

  handleAlbumCreation(payload) {
    // Pop.toast('Someone just created a new album!')
    const album = new Album(payload)
    AppState.albums.unshift(album)
  }

  handleWatchedAlbum(payload) {
    Pop.toast(`${payload.profile.name} just watched your ${payload.album.title} album!`)
  }
}

export const albumsHandler = new AlbumsHandler()