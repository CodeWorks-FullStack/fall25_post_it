import { dbContext } from "../db/DbContext.js"

class WatchersService {
  async createWatcher(watcherData) {
    const watcher = await dbContext.Watchers.create(watcherData)
    await watcher.populate('profile', 'name picture')
    await watcher.populate('album')
    return watcher
  }
  async getWatchersByAlbumId(albumId) {
    // const watchers = await dbContext.Watchers.find({ albumId: '68d2c9e025d4bcf0795285e5' })
    const watchers = await dbContext.Watchers.find({ albumId: albumId }).populate('profile', 'name picture')
    return watchers
  }
  async getWatchersByAccountId(userId) {
    // NOTE Regular populate
    // const watchers = await dbContext.Watchers.find({ accountId: userId }).populate('album')

    // NOTE Nested populate
    const watchers = await dbContext.Watchers.find({ accountId: userId }).populate({
      path: 'album', // populate album first
      populate: {
        path: 'creator watcherCount', // populate from album schema
        select: 'name picture'
      }
    })
    return watchers
  }
  async deleteWatcher(watcherId) {
    const watcher = await dbContext.Watchers.findById(watcherId)

    if (!watcher) {
      throw new Error(`Invalid watcher id: ${watcherId}`)
    }

    await watcher.deleteOne() // deletes itself from the database
  }
}

export const watchersService = new WatchersService()