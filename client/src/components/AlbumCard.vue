<script setup>
import { Album } from '@/models/Album.js';


defineProps({
  album: { type: Album, required: true }
})

</script>


<template>
  <div>
    {{ album.title }}
  </div>
</template>


<style lang="scss" scoped></style>