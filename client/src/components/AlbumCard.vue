<script setup>
import { Album } from '@/models/Album.js';

defineProps({
  album: { type: Album, required: true }
})

</script>


<template>
  <div class="rounded cover-img d-flex flex-column justify-content-end p-2 shadow-lg"
    :style="{ backgroundImage: `url(${album.coverImg})` }">

    <div class="bg-dark p-2 rounded">
      <div class="border-start border-purple border-2 d-flex justify-content-between align-items-center">
        <div class="ms-1">
          <b>{{ album.title }}</b>
          <div>
            <img :src="album.creator.picture" alt="" class="creator-img me-2 mt-2">
            <span>{{ album.creator.name }}</span>
          </div>
        </div>
        <div>
          5 <span class="mdi mdi-account-multiple"></span>
        </div>
      </div>
    </div>
  </div>
</template>


<style lang="scss" scoped>
.creator-img {
  height: 2rem;
  aspect-ratio: 1/1;
  border-radius: 50%;
  object-fit: cover;
}

.cover-img {
  min-height: 35dvh;
  background-size: cover;
  background-position: center;
}
</style>