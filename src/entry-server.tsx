import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'
import { asset } from './asset'

export * from './seo'
export { asset }

export function render(path: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter basename={import.meta.env.BASE_URL} location={asset(path)}>
        <App />
      </StaticRouter>
    </StrictMode>
  )
}
