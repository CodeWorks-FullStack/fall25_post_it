<script setup>
import { Picture } from '@/models/Picture.js';

defineProps({
  picture: { type: Picture, required: true }
})

</script>


<template>
  <div class="position-relative mb-3">
    <img :src="picture.imgUrl" :alt="'A picture posted by ' + picture.creator.name" class="picture-img rounded">
    <div class="creator-info m-1">
      <img :src="picture.creator.picture" :alt="picture.creator.name" class="creator-img me-2">
      <kbd>{{ picture.creator.name }}</kbd>
    </div>
  </div>
</template>


<style lang="scss" scoped>
.picture-img {
  width: 100%;
  height: auto;
  box-shadow: 5px 5px var(--bs-pink);
}

.creator-img {
  height: 3rem;
  aspect-ratio: 1/1;
  border-radius: 50%;
  object-fit: cover;
}

.creator-info {
  position: absolute;
  bottom: 0;
  opacity: 0;
  transition: opacity 200ms ease;
}

.position-relative:hover .creator-info {
  opacity: 1;
}
</style>