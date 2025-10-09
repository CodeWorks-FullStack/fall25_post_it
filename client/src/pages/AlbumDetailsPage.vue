<script setup>
import { AppState } from '@/AppState.js';
import ModalWrapper from '@/components/ModalWrapper.vue';
import PictureCard from '@/components/PictureCard.vue';
import PictureForm from '@/components/PictureForm.vue';
import { albumsHandler } from '@/handlers/AlbumsHandler.js';
import { albumsService } from '@/services/AlbumsService.js';
import { picturesService } from '@/services/PicturesService.js';
import { watchersService } from '@/services/WatchersService.js';
import { logger } from '@/utils/Logger.js';
import { Pop } from '@/utils/Pop.js';
import { computed, onMounted, onUnmounted } from 'vue';
import { onBeforeRouteLeave, useRoute } from 'vue-router';

const album = computed(() => AppState.activeAlbum)
const account = computed(() => AppState.account)
const watcherProfiles = computed(() => AppState.watcherProfiles)
// NOTE the some array method determines whether the specified callback function returns true for any element of an array
// NOTE this checks to see if the logged in user is currently watching the album
const isWatching = computed(() => watcherProfiles.value.some(watcher => watcher.accountId == account.value?.id))
const pictures = computed(() => AppState.pictures)
const route = useRoute()

onMounted(() => {
  getAlbumById()
  getWatchersByAlbumId()
  getPicturesByAlbumId()
  joinAlbumRoom()
})

onBeforeRouteLeave(() => {
  leaveAlbumRoom()
})

function joinAlbumRoom() {
  albumsHandler.emit('JOIN_ROOM', route.params.albumId)
}

function leaveAlbumRoom() {
  albumsHandler.emit('LEAVE_ROOM', route.params.albumId)
}

async function getAlbumById() {
  try {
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

async function createWatcher() {
  try {
    // NOTE your request body must be formatted as an object!
    const watcherData = { albumId: route.params.albumId }
    await watchersService.createWatcher(watcherData)
  } catch (error) {
    Pop.error(error)
    logger.error('COULD NOT WATCH ALBUM', error)
  }
}

async function getPicturesByAlbumId() {
  try {
    await picturesService.getPicturesByAlbumId(route.params.albumId)
  } catch (error) {
    Pop.error(error)
    logger.error('COULD NOT GET PICTURES', error)
  }
}
</script>


<template>
  <div v-if="album" class="container">
    <div class="row">
      <!-- ANCHOR album details -->
      <section class="col-12">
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
      </section>
    </div>
    <div class="row mt-3">
      <!-- ANCHOR watchers -->
      <section class="col-md-3">
        <div class="d-flex">
          <div class="bg-dark rounded p-2 flex-grow-1">
            <b class="d-block">{{ album.watcherCount }}</b>
            <b>Watchers</b>
          </div>
          <div v-if="isWatching" class="bg-pink rounded p-2 text-center">
            <span class="d-block mdi mdi-heart"></span>
            <b>Watching</b>
          </div>
          <button v-else-if="account" @click="createWatcher()" class="btn btn-cyan" type="button">
            <span class="mdi mdi-account-plus"></span>
            <b class="d-block">Join</b>
          </button>
        </div>
        <div class="row mt-1">
          <div v-for="watcher in watcherProfiles" :key="watcher.id" class="col-4 mb-3">
            <img :src="watcher.profile.picture" :alt="'Profile picture for ' + watcher.profile.name"
              class="watcher-profile-picture rounded"
              :title="`${watcher.profile.name} has been watching this album since ${watcher.createdAt.toLocaleDateString()}`">
          </div>
        </div>
      </section>
      <!-- ANCHOR pictures -->
      <section class="col-md-9 masonry-container">
        <PictureCard v-for="picture in pictures" :key="picture.id" :picture="picture" />
      </section>
    </div>
    <button v-if="account" :disabled="album.archived" class="btn btn-success picture-button m-3" type="button"
      data-bs-toggle="modal" data-bs-target="#picture-form-modal">
      Add Picture <span class="mdi mdi-plus-box"></span>
    </button>
  </div>
  <div v-else class="container">
    <div class="row">
      <section class="col-12">
        <h2 class="text-center">
          Loading... <span class="mdi mdi-loading mdi-spin"></span>
        </h2>
      </section>
    </div>
  </div>
  <ModalWrapper modalId="picture-form-modal" modalHeader="Create Picture">
    <PictureForm />
  </ModalWrapper>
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

.watcher-profile-picture {
  width: 100%;
  aspect-ratio: 1/1;
  object-fit: cover;
  box-shadow: 5px 5px var(--bs-light);
}

.album-details {
  width: 75%;
}

.masonry-container {
  columns: 250px;

  >div {
    break-inside: avoid;
  }
}

.picture-button {
  position: fixed;
  bottom: 0;
  right: 0;
}

@media screen AND (max-width: 767.8px) {
  .album-details {
    width: 100%;
  }
}
</style>