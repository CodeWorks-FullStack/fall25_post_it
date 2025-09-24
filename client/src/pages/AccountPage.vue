<script setup>
import { computed, onMounted } from 'vue';
import { AppState } from '../AppState.js';
import { Pop } from '@/utils/Pop.js';
import { logger } from '@/utils/Logger.js';
import { watchersService } from '@/services/WatchersService.js';
import AlbumCard from '@/components/AlbumCard.vue';

const account = computed(() => AppState.account)
const watcherAlbums = computed(() => AppState.watcherAlbums)

onMounted(() => {
  getMyWatchedAlbums()
})


async function getMyWatchedAlbums() {
  try {
    await watchersService.getMyWatchedAlbums()
  } catch (error) {
    Pop.error(error)
    logger.error('COULD NOT GET MY WATCHED ALBUMS', error)
  }
}

async function deleteWatcher(watcherId) {
  const confirmed = await Pop.confirm('Are you sure you no longer want to watch this album?')

  if (!confirmed) {
    return
  }

  try {
    logger.log('watcher id', watcherId)
    await watchersService.deleteWatcher(watcherId)
  } catch (error) {
    Pop.error(error)
    logger.error('COULD NOT DELETE WATCHER', error)
  }
}


</script>

<template>
  <div>
    <div v-if="account">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <div class="text-center">
              <span>Welcome back <b>{{ account.name }}</b></span>
              <img :src="account.picture" alt="your picture" class="account-picture ms-3">

            </div>
            <p class="text-center mt-4">you are watching {{ watcherAlbums.length }} albums</p>
          </div>
        </div>
        <div class="row">
          <div v-for="watcher in watcherAlbums" :key="watcher.id" class="col-md-4 mb-4">
            <AlbumCard :album="watcher.album" />
            <div class="text-end mt-1">
              <button @click="deleteWatcher(watcher.id)" class="btn btn-pink rounded-pill" type="button">
                Leave <span class="mdi mdi-arrow-left"></span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else>
      <h1>Loading... <i class="mdi mdi-loading mdi-spin"></i></h1>
    </div>
  </div>
</template>

<style scoped lang="scss">
.account-picture {
  height: 4rem;
  aspect-ratio: 1/1;
  object-fit: cover;
  border-radius: 50%;
}
</style>
