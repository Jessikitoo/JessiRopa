# Cherry Bloom

## Publicar en Netlify

El sitio usa Netlify Functions para la API de administración y Netlify Blobs
para guardar productos y ventas. No necesita MySQL ni una API alojada en
`localhost` una vez publicado.

1. Importa este repositorio en Netlify.
2. Deja el directorio base como la raíz del repositorio. La configuración de
   compilación y publicación está en `netlify.toml`.
3. Publica el sitio. Netlify compilará `frontend/` y desplegará la función
   `frontend/netlify/functions/api.mjs`.

La API crea el almacén de Netlify Blobs al usarlo por primera vez. Los datos
se guardan en la cuenta del sitio y no se comparten con el MySQL local. Si
tenías datos previos en MySQL, tendrás que volver a registrarlos; el despliegue
no los migra automáticamente.

El panel de administración se mantiene público, como se solicitó. Cualquier
visitante puede registrar, editar y eliminar productos y ventas. Para un sitio
real se recomienda restringirlo antes de publicar.

## Desarrollo local

`npm run dev` inicia Vite. El proxy `/api` apunta al backend Express local en
`http://localhost:3000`, por lo que este modo de desarrollo sigue requiriendo
el backend y su configuración local de base de datos. El sitio publicado usa
Netlify Functions y no utiliza ese backend.
