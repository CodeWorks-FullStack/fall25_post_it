<script setup>
import { Picture } from '@/models/Picture.js';

defineProps({
  picture: { type: Picture, required: true }
})

</script>


<template>
  <img :src="picture.imgUrl" :alt="'A picture posted by ' + picture.creator.name" class="picture-img">
</template>


<style lang="scss" scoped>
.picture-img {
  width: 100%;
  height: auto;
}
</style>