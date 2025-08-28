import { registerSW } from 'virtual:pwa-register'

export const registerSWEvents = () => {
  const updateSW = registerSW({
    immediate: true,
    onNeedRefresh() {
      if (confirm('Hay una actualización disponible. ¿Actualizar ahora?')) {
        updateSW(true)
      }
    },
    onOfflineReady() {
      console.log('App lista para offline')
    },
  })
}
