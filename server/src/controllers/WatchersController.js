import { Auth0Provider } from "@bcwdev/auth0provider";
import { watchersService } from "../services/WatchersService.js";
import BaseController from "../utils/BaseController.js";
import { socketProvider } from "../SocketProvider.js";

export class WatchersController extends BaseController {
  constructor() {
    super('api/watchers')
    this.router
      .use(Auth0Provider.getAuthorizedUserInfo)
      .post('', this.createWatcher)
      .delete('/:watcherId', this.deleteWatcher)
  }

  async createWatcher(request, response, next) {
    try {
      const watcherData = request.body
      watcherData.accountId = request.userInfo.id
      const watcher = await watchersService.createWatcher(watcherData)
      response.send(watcher)

      // @ts-ignore
      socketProvider.messageUser(watcher.album.creatorId.toString(), 'WATCHED_ALBUM', watcher)

    } catch (error) {
      next(error)
    }
  }

  async deleteWatcher(request, response, next) {
    try {
      const watcherId = request.params.watcherId
      const userInfo = request.userInfo
      await watchersService.deleteWatcher(watcherId, userInfo)
      response.send('Deleted watcher!')
    } catch (error) {
      next(error)
    }
  }
}