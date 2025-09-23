<script setup>
import { AppState } from '@/AppState.js';
import AlbumCard from '@/components/AlbumCard.vue';
import AlbumForm from '@/components/AlbumForm.vue';
import ModalWrapper from '@/components/ModalWrapper.vue';
import { albumsService } from '@/services/AlbumsService.js';
import { logger } from '@/utils/Logger.js';
import { Pop } from '@/utils/Pop.js';
import { computed, onMounted } from 'vue';

const albums = computed(() => AppState.albums)
const account = computed(() => AppState.account)

onMounted(() => {
  getAlbums()
})

async function getAlbums() {
  try {
    await albumsService.getAlbums()
  } catch (error) {
    Pop.error(error)
    logger.error('COULD NOT GET ALBUMS', error)
  }
}

</script>

<template>
  <section class="container mb-5">
    <div class="row filter-section">
      <div class="col-12">
        <h2>Find Your Interest</h2>
        <hr>
      </div>
      <!-- TODO filter buttons -->
      <!-- TODO disable create button if not logged in -->
      <div v-if="account" class="col-md-3">
        <div class="create-bg text-center py-4 fs-4 rounded" role="button" data-bs-toggle="modal"
          data-bs-target="#album-form-modal">
          <b>Create +</b>
        </div>
      </div>
    </div>
  </section>
  <section class="container">
    <div class="row">
      <div class="col-12">
        <h2>Popular Albums</h2>
        <hr>
      </div>
    </div>
    <div class="row">
      <div v-for="album in albums" :key="album.id" class="col-md-4 mb-3">
        <AlbumCard :album="album" />
      </div>
    </div>
  </section>

  <ModalWrapper modalId="album-form-modal" modalHeader="Create Album">
    <AlbumForm />
  </ModalWrapper>
</template>

<style scoped lang="scss">
.create-bg {
  background-image: url(https://images.unsplash.com/photo-1581084324492-c8076f130f86?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YWJzdHJhY3QlMjBncmVlbnxlbnwwfHwwfHx8Mg%3D%3D);
}

.filter-section b {
  text-shadow: 1px 2px 3px black;
}
</style>
