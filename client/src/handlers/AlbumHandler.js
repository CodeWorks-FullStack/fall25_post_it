import { Pop } from "@/utils/Pop.js";
import { SocketHandler } from "@/utils/SocketHandler.js";

class AlbumHandler extends SocketHandler {
  constructor() {
    super()
    this.on('ALBUM_CREATED', this.handleAlbumCreation)
  }

  handleAlbumCreation() {
    Pop.toast('Someone just created a new album!')
  }
}

export const albumHandler = new AlbumHandler()