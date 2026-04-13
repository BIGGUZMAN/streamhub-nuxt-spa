<template>
  <div class="min-h-screen text-neutral-100 font-sans">
    <header
      class="border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-sm sticky top-0 z-50"
    >
      <div
        class="container mx-auto px-6 py-4 flex items-center justify-between"
      >
        <div class="flex items-center gap-2">
          <span class="text-3xl text-red-500">▶</span>
          <h1 class="text-2xl font-black tracking-tighter">
            <span class="text-white">STREAM</span
            ><span class="text-red-600">HUB</span>
          </h1>
        </div>
        <p class="text-sm text-neutral-500 font-medium">
          SPA de Videos por Aaron
        </p>
      </div>
    </header>

    <main class="container mx-auto px-6 py-10">
      <section class="mb-16 text-center max-w-3xl mx-auto">
        <h2
          class="text-4xl md:text-5xl font-extrabold tracking-tighter text-white mb-4"
        >
          Descubre tu próximo video musical.
        </h2>
        <div class="relative group">
          <div
            class="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-pink-600 rounded-full blur opacity-30 group-focus-within:opacity-70 transition duration-300"
          ></div>
          <div
            class="relative flex gap-3 p-2 bg-neutral-900 border border-neutral-800 rounded-full shadow-2xl"
          >
            <input
              v-model="searchQuery"
              @keyup.enter="handleSearch"
              placeholder="Buscar..."
              class="flex-grow bg-transparent text-white pl-6 text-lg focus:outline-none"
            />
            <button
              @click="handleSearch"
              class="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-3 rounded-full transition-all active:scale-95"
            >
              Buscar
            </button>
          </div>
        </div>
      </section>

      <section>
        <div
          v-if="videos.length > 0"
          class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
        >
          <div
            v-for="video in videos"
            :key="video.id.videoId"
            @click="openVideo(video.id.videoId)"
            class="group relative bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 transition-all cursor-pointer flex flex-col"
          >
            <div class="aspect-video overflow-hidden relative">
              <img
                :src="
                  video.snippet.thumbnails.high?.url ||
                  video.snippet.thumbnails.medium.url
                "
                class="w-full h-full object-cover group-hover:scale-105 transition-duration-500"
              />
              <div
                class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20"
              >
                <div class="bg-red-600 p-3 rounded-full">▶</div>
              </div>
            </div>
            <div class="p-5 flex-grow">
              <h3
                class="font-bold text-white line-clamp-2"
                v-html="video.snippet.title"
              ></h3>
              <p class="text-neutral-500 text-sm mt-3">
                {{ video.snippet.channelTitle }}
              </p>
            </div>
          </div>
        </div>
        <div
          v-else
          class="text-center py-24 bg-neutral-900 rounded-3xl border-2 border-dashed border-neutral-800"
        >
          <p class="text-2xl text-neutral-600">Busca videos para comenzar...</p>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
// Importamos la lógica desde el nuevo composable
const { searchQuery, videos, handleSearch, openVideo } = useSearchPage()

// Carga inicial
onMounted(() => {
  handleSearch()
})
</script>
