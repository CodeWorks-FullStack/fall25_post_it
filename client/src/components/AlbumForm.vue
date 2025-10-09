<script setup>
import { albumsService } from '@/services/AlbumsService.js';
import { logger } from '@/utils/Logger.js';
import { Pop } from '@/utils/Pop.js';
import { Modal } from 'bootstrap';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter() // changes information about the route

const categories = ['aesthetics', 'food', 'games', 'animals', 'vibes', 'misc']

const editableAlbumData = ref({
  title: '',
  description: '',
  coverImg: '',
  category: ''
})

async function createAlbum() {
  try {
    // NOTE make sure your service RETURNS a value so we can use it here
    const album = await albumsService.createAlbum(editableAlbumData.value)

    editableAlbumData.value = {
      title: '',
      description: '',
      coverImg: '',
      category: ''
    }

    Modal.getInstance('#album-form-modal').hide() // hide modal

    // NOTE pushes the user to the details page
    // router.push({ name: 'Album Details', params: { albumId: album.id } })
  } catch (error) {
    Pop.error(error)
    logger.error('COULD NOT CREATE ALBUM', error)
  }
}

</script>


<template>
  <form @submit.prevent="createAlbum()">
    <div class="form-floating mb-3">
      <input v-model="editableAlbumData.title" type="text" class="form-control" id="album-title"
        placeholder="Album Title..." required minlength="3" maxlength="25">
      <label for="album-title">Album Title</label>
    </div>
    <div class="form-floating mb-3">
      <textarea v-model="editableAlbumData.description" class="form-control" placeholder="Album Description..."
        id="album-description" minlength="15" maxlength="250"></textarea>
      <label for="album-description">Album Description</label>
    </div>
    <div class="form-floating mb-3">
      <input v-model="editableAlbumData.coverImg" type="url" class="form-control" id="album-cover-img"
        placeholder="Album Cover Image..." required maxlength="1000">
      <label for="album-cover-img">Album Cover Image</label>
    </div>
    <div class="form-floating mb-3">
      <select v-model="editableAlbumData.category" class="form-select" id="album-category"
        aria-label="Pick a category for your album" required>
        <option selected disabled value="">Select a category</option>
        <option v-for="category in categories" :key="'select-option-' + category" :value="category">
          {{ category }}
        </option>
      </select>
      <label for="album-category">Album Category</label>
    </div>
    <div class="text-end">
      <button class="btn btn-success" type="submit">Submit</button>
    </div>
  </form>
</template>


<style lang="scss" scoped>
textarea {
  min-height: 100px !important;
}
</style>