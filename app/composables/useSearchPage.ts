// app/composables/useSearchPage.ts

export const useSearchPage = () => {
  // 1. Estado reactivo para el input de búsqueda
  const searchQuery = ref('hip hop')
  
  // 2. Traemos la lógica base de YouTube que ya tenías
  const { videos, searchVideos } = useYouTube()

  // 3. Función para ejecutar la búsqueda
  const handleSearch = () => {
    if (searchQuery.value.trim()) {
      searchVideos(searchQuery.value)
    }
  }

  // 4. Función para interactuar con los videos
  const openVideo = (videoId: string) => {
    if (videoId) {
      window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank')
    }
  }

  // Exponemos todo lo que el index.vue necesita
  return {
    searchQuery,
    videos,
    handleSearch,
    openVideo
  }
}