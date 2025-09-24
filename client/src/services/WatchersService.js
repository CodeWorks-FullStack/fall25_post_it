import { logger } from "@/utils/Logger.js"
import { api } from "./AxiosService.js"
import { WatcherAlbum, WatcherProfile } from "@/models/Watcher.js"
import { AppState } from "@/AppState.js"

class WatchersService {
  async deleteWatcher(watcherId) {
    const response = await api.delete(`api/watchers/${watcherId}`)
    logger.log('DELETED WATCHER!', response.data)
    const index = AppState.watcherAlbums.findIndex(watcher => watcher.id == watcherId)
    AppState.watcherAlbums.splice(index, 1)
  }
  async getMyWatchedAlbums() {
    const response = await api.get('account/watching')
    logger.log('GOT MY WATCHED ALBUMS 👀👀👀', response.data)
    const watcherAlbums = response.data.map(pojo => new WatcherAlbum(pojo))
    AppState.watcherAlbums = watcherAlbums
  }
  async createWatcher(watcherData) {
    const response = await api.post('api/watchers', watcherData)
    logger.log('CREATED WATCHER ✨👀', response.data)
    const watcher = new WatcherProfile(response.data)
    AppState.watcherProfiles.push(watcher)
    AppState.activeAlbum.watcherCount++
  }
  async getWatchersByAlbumId(albumId) {
    AppState.watcherProfiles = [] //🚫👻
    const response = await api.get(`api/albums/${albumId}/watchers`)
    logger.log('GOT WATCHERS 👀👀👀👀', response.data)
    const watchers = response.data.map(pojo => new WatcherProfile(pojo))
    AppState.watcherProfiles = watchers
  }
}

export const watchersService = new WatchersService()