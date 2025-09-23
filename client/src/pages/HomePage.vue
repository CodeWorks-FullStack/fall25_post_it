<script setup>
import { AppState } from '@/AppState.js';
import AlbumCard from '@/components/AlbumCard.vue';
import AlbumForm from '@/components/AlbumForm.vue';
import ModalWrapper from '@/components/ModalWrapper.vue';
import { albumsService } from '@/services/AlbumsService.js';
import { logger } from '@/utils/Logger.js';
import { Pop } from '@/utils/Pop.js';
import { computed, onMounted, ref } from 'vue';

// NOTE a computed can have a more complex function
// a computed must return a value
const albums = computed(() => {

  if (selectedCategory.value == 'all') {
    return AppState.albums
  }

  return AppState.albums.filter(album => album.category == selectedCategory.value)
})

const account = computed(() => AppState.account)

const selectedCategory = ref('all')

const categories = [
  {
    name: 'all',
    backgroundImg: 'https://images.unsplash.com/photo-1564801720666-83b2d7a3de73?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHN0YXJyeSUyMHNreXxlbnwwfHwwfHx8Mg%3D%3D'
  },
  {
    name: 'animals',
    backgroundImg: 'https://images.unsplash.com/photo-1686153789081-e614bd8d2754?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8a2l0dGVuc3xlbnwwfHwwfHx8Mg%3D%3D'
  },
  {
    name: 'vibes',
    backgroundImg: 'https://images.unsplash.com/photo-1533577116850-9cc66cad8a9b?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fG5lb24lMjBjaXR5fGVufDB8fDB8fHwy'
  },
  {
    name: 'games',
    backgroundImg: 'https://images.unsplash.com/photo-1511882150382-421056c89033?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YXJjYWRlfGVufDB8fDB8fHwy'
  },
  {
    name: 'aesthetics',
    backgroundImg: 'https://images.unsplash.com/photo-1573652102907-b75d25910c11?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y290dGFnZXxlbnwwfHwwfHx8Mg%3D%3D'
  },
  {
    name: 'food',
    backgroundImg: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGJyZWFrZmFzdHxlbnwwfHwwfHx8Mg%3D%3D'
  },
  {
    name: 'misc',
    backgroundImg: 'https://images.unsplash.com/photo-1516981879613-9f5da904015f?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWVzc3xlbnwwfHwwfHx8Mg%3D%3D'
  },
]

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
      <!-- NOTE makes sure that this key is unique for this specific v-for -->
      <!-- NOTE key => filter-button-all, filter-button-food, etc. -->
      <div v-for="category in categories" :key="'filter-button-' + category.name" class="col-md-3 mb-3">
        <!-- NOTE changes the ref value to whichever category is clicked on -->
        <div @click="selectedCategory = category.name"
          class="text-center py-4 fs-4 rounded filter-button text-capitalize" role="button"
          :style="{ backgroundImage: `url(${category.backgroundImg})` }">
          <b>
            {{ category.name }}
          </b>
        </div>
      </div>
      <div v-if="account" class="col-md-3 mb-3">
        <div class="create-bg text-center py-4 fs-4 rounded filter-button" role="button" data-bs-toggle="modal"
          data-bs-target="#album-form-modal">
          <b>Create +</b>
        </div>
      </div>
    </div>
  </section>
  <section class="container">
    <div class="row">
      <div class="col-12">
        <h2 class="text-capitalize">{{ selectedCategory }} Albums</h2>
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

.filter-button {
  background-size: cover;
  background-position: center;
}

.filter-section b {
  text-shadow: 1px 2px 3px black;
}
</style>
