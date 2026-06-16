# Groovy Overlay Extension

🌍 [Read in English](README.md)

## 📌 Descripción del Proyecto

Este proyecto es una extensión de Chrome diseñada para trabajar en conjunto con un [servidor en Node/ExpressJS](https://github.com/Code-D-Garcia/groovy-overlay). Su función principal es extraer la información de la canción que está sonando actualmente en el Media Request de StreamElements y enviarla al servidor local en tiempo real, para que pueda ser mostrada en un overlay personalizado.

## 🤔 ¿Cómo surgió la necesidad del proyecto?

StreamElements cuenta con una función que permite a los espectadores solicitar canciones durante las transmisiones en vivo. Si bien ofrecen su propio overlay para mostrar esta información, su configuración me pareció algo engorrosa y con opciones de personalización muy limitadas. Por este motivo, decidí desarrollar una alternativa propia. Mientras que el servidor se encarga de mostrar la información en OBS brindando total libertad creativa, esta extensión actúa como el puente necesario para leer los datos directamente desde el Media Request de StreamElements y enviarlos al servidor de forma automática.

## ⚙️ Puntos Importantes de la Extensión

El proyecto funciona como una extensión de navegador muy ligera que tiene las siguientes características principales:
1. **Captura de datos**: Lee constantemente el reproductor de "Media Request" de StreamElements para obtener el título de la canción y el usuario que la solicitó.
2. **Sincronización en tiempo real**: Al detectar un cambio de canción, envía estos datos inmediatamente a través de una petición HTTP (API) a tu servidor.
3. **Seguridad**: Se comunica usando una clave `API_KEY` configurable para asegurar que solo tu extensión pueda actualizar tu overlay.

A continuación se detalla la estructura y el propósito de los archivos principales del proyecto:

### 📁 Estructura del Proyecto

- **`manifest.json`**
  Archivo de configuración principal de la extensión. Define los permisos necesarios, los scripts de contenido (`content_scripts`) que se inyectan en StreamElements y el *service worker* que corre en segundo plano.

- **`config.js`**
  Contiene las variables de configuración de la extensión, como la URL del servidor local y la clave de la API (`API_KEY`) para asegurar la comunicación.

- **`core/api.js`**
  Funciona como el *service worker* en segundo plano. Escucha los mensajes internos de la extensión cuando cambia una canción y se encarga de enviar la petición (POST) con los datos actualizados al servidor.

- **`core/RecordPlayer.js`**
  Proporciona la lógica central para monitorear el estado del reproductor y emitir los eventos de cambio de canción hacia la extensión.

- **`platforms/StreamElements.js`**
  Script específico que se inyecta en la página de StreamElements. Se encarga de buscar en el código de la página el título de la canción actual y el nombre de usuario que la solicitó.
