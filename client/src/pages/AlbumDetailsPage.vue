<script setup>
import { AppState } from '@/AppState.js';
import { albumsService } from '@/services/AlbumsService.js';
import { watchersService } from '@/services/WatchersService.js';
import { logger } from '@/utils/Logger.js';
import { Pop } from '@/utils/Pop.js';
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';

const album = computed(() => AppState.activeAlbum)
const account = computed(() => AppState.account)
const route = useRoute()

onMounted(() => {
  getAlbumById()
  getWatchersByAlbumId()
})

async function getAlbumById() {
  try {
    // logger.log('Album id is ' + route.params.albumId)
    await albumsService.getAlbumById(route.params.albumId)
  } catch (error) {
    Pop.error(error)
    logger.error("COULD NOT GET ALBUM", error)
  }
}

async function archiveAlbum() {
  const confirmed = await Pop.confirm(
    `Are you sure you want to ${album.value.archived ? 'unarchive' : 'archive'} this album?`,
    `${album.value.archived ? 'Anyone' : 'No one'} can add pictures to the album after it has been ${album.value.archived ? 'unarchived' : 'archived'}`
  )

  if (!confirmed) {
    return
  }

  try {
    // logger.log('ARCHIVE ALBUM!', route.params.albumId)
    await albumsService.archiveAlbum(route.params.albumId)
  } catch (error) {
    Pop.error(error)
    logger.error('COULD NOT ARCHIVE ALBUM', error)
  }
}

async function getWatchersByAlbumId() {
  try {
    await watchersService.getWatchersByAlbumId(route.params.albumId)
  } catch (error) {
    Pop.error(error)
    logger.error('COULD NOT GET WATCHERS', error)
  }
}
</script>


<template>
  <section v-if="album" class="container">
    <div class="row">
      <div class="col-12">
        <div class="d-flex justify-content-center align-items-end rounded p-2 cover-img"
          :style="{ backgroundImage: `url(${album.coverImg})` }">
          <div class="bg-dark rounded mb-5 p-2 album-details">
            <h2 class="text-center">
              {{ album.title }}
            </h2>
            <p v-if="album.archived" class="text-center">
              <span class="mdi mdi-sign-caution text-warning"></span>
              This album has been archived
              <span class="mdi mdi-sign-caution text-warning"></span>
            </p>
            <p v-if="album.description">
              {{ album.description }}
            </p>
            <div class="d-md-flex justify-content-between align-items-end">
              <div class="d-flex justify-content-center justify-content-md-start gap-2">
                <div class="bg-purple rounded-pill px-3 py-2">
                  {{ album.category }}
                </div>
                <!-- TODO unarchive album -->
                <button v-if="album.creatorId == account?.id" @click="archiveAlbum()"
                  class="btn btn-pink rounded-pill archive-button px-3 py-2" type="button">
                  {{ album.archived ? 'Unarchive' : 'Archive' }} album <span class="mdi mdi-close-circle"></span>
                </button>
              </div>
              <div class="d-flex gap-2 align-items-end justify-content-end">
                <span>Created by {{ album.creator.name }}</span>
                <img :src="album.creator.picture" :alt="'A picture of ' + album.creator.name" class="creator-img">
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="row mt-3">
      <!-- ANCHOR watchers -->
      <div class="col-md-3">
        <div class="d-flex">
          <div class="bg-dark rounded p-2 flex-grow-1">
            <span class="d-block">{{ album.watcherCount }}</span>
            <span>Watchers</span>
          </div>
          <button class="btn btn-cyan">
            <span class="mdi mdi-account-plus"></span>
            <b class="d-block">Join</b>
          </button>
        </div>
        <div>

        </div>
      </div>
      <!-- ANCHOR pictures -->
      <div class="col-md-9">
      </div>
    </div>
  </section>
  <section v-else class="container">
    <div class="row">
      <div class="col-12">
        <h2 class="text-center">
          Loading... <span class="mdi mdi-loading mdi-spin"></span>
        </h2>
      </div>
    </div>
  </section>
</template>


<style lang="scss" scoped>
.cover-img {
  min-height: 60dvh;
  background-size: cover;
  background-position: center;
}

.creator-img {
  height: 3rem;
  aspect-ratio: 1/1;
  border-radius: 50%;
  object-fit: cover;
}

.album-details {
  width: 75%;
}

@media screen AND (max-width: 767.8px) {
  .album-details {
    width: 100%;
  }
}
</style>