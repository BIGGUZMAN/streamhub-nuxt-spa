export const useYouTube = () => {
  const config = useRuntimeConfig(); // <-- 1. Llamamos a la configuración
  const videos = ref<any[]>([]);

  const searchVideos = async (query: string) => {
    const { data } = await useFetch<any>('https://www.googleapis.com/youtube/v3/search', {
      query: {
        part: 'snippet',
        q: query,
        type: 'video',
        // 2. Usamos la variable en lugar del texto largo
        key: config.public.youtubeApiKey, 
        maxResults: 12
      }
    });
    
    if (data.value && data.value.items) {
      videos.value = data.value.items;
    }
  };

  return { videos, searchVideos };
};