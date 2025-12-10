import React, { useEffect } from 'react'

function useTelegramInit() {
  useEffect(() => {
    // Telegram Web App injects `window.Telegram.WebApp` in its WebView environment.
    // Здесь — заглушка: позже будем обрабатывать `initData` и авторизацию.
    if ((window as any).Telegram?.WebApp) {
      const webApp = (window as any).Telegram.WebApp
      webApp.ready()
      console.log('Telegram WebApp detected:', webApp.initData)
    } else {
      console.log('Telegram WebApp not detected (running standalone).')
    }
  }, [])
}

export default function App() {
  useTelegramInit()
  return (
    <div className="app">
      <header>
        <h1>Juniors.kz Community</h1>
        <p>React + Vite starter (Telegram Mini App)</p>
      </header>
      <main>
        <p>
          Инициализация фронтенда завершена. Для разработки выполните
          `npm install` и `npm run dev` в папке `frontend`.
        </p>
      </main>
    </div>
  )
}
