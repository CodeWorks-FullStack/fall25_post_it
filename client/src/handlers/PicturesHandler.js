import { AppState } from "@/AppState.js";
import { Picture } from "@/models/Picture.js";
import { SocketHandler } from "@/utils/SocketHandler.js";

class PicturesHandler extends SocketHandler {
  constructor() {
    super()
    this.on('CREATED_PICTURE', this.handleCreatedPicture)
  }
  handleCreatedPicture(payload) {
    const picture = new Picture(payload)
    AppState.pictures.push(picture)
  }
}

export const picturesHandler = new PicturesHandler()