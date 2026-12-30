// Images are served from the site's base path, which is "/" on the clinic's own domain
// and "/frekhaug-fysio/" on the temporary github.io address.
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '')
