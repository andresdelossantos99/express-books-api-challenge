🚀 Challenge — Módulo 2 | Lecture 2
API REST de libros con Express
Modalidad: Pair Programming en parejas (2 estudiantes).
Instancia: práctica para realizar fuera del horario de clase.
Entrega: un repositorio público de GitHub y un video explicativo por pareja.
🎯 Objetivo
Completar un servidor base de Node.js y Express para construir una API REST que permita consultar y crear libros. Además, deberán implementar un middleware para registrar las peticiones que recibe el servidor.

El objetivo no es solamente conseguir que el código funcione, sino también comprenderlo y poder explicar cómo y por qué funciona.
🤝 Modalidad de trabajo
- Formen equipos de dos integrantes.
- Cada pareja deberá resolver las cuatro consignas completas dentro de un mismo proyecto. No se asignará una consigna diferente a cada equipo.
- Trabajen juntos mediante Pair Programming: una persona escribe el código mientras la otra analiza, revisa y propone soluciones. Alternen estos roles durante el desarrollo.
- No se dividan las consignas para resolverlas por separado. Ambos deben participar en la resolución de las cuatro, las pruebas y la explicación del código.
- Utilicen un único repositorio público por pareja, creado a partir de esta plantilla en la cuenta de GitHub de uno de los integrantes.
- Ambos integrantes deben poder explicar la totalidad del código. No es necesario que cada uno tenga su propio repositorio ni que ambos clonen el proyecto.
🛠️ Cómo comenzar
Este repositorio es una plantilla (Starter Kit). Ya contiene la configuración inicial del servidor, los datos de ejemplo, las dependencias declaradas y los comentarios TODO que indican dónde resolver las consignas. No necesitan crear un proyecto desde cero ni volver a instalar Express como dependencia individual.
1. Crear el repositorio de la pareja
1. Uno de los integrantes deberá seleccionar Use this template → Create a new repository en GitHub.
2. Crear un repositorio público en su cuenta de GitHub. Nombre sugerido: express-books-api-challenge.
3. Ese mismo integrante deberá clonar el nuevo repositorio en su computadora, no el repositorio original de la consigna. No es necesario invitar al compañero como colaborador ni crear un segundo repositorio.
2. Clonar e instalar las dependencias
Desde la terminal de la computadora en la que van a trabajar, utilizando la URL del nuevo repositorio:
git clone https://github.com/TU-USUARIO/express-books-api-challenge.git
cd express-books-api-challenge
npm ci
Reemplacen TU-USUARIO por el usuario propietario del repositorio y adapten el nombre de la carpeta si eligieron otro.

Al clonar se descargan los archivos versionados. Las dependencias se instalan localmente con npm ci, utilizando el archivo package-lock.json. No deben subir la carpeta node_modules/ a GitHub.
3. Ejecutar el servidor
Para trabajar en modo desarrollo:
npm run dev
Este comando reinicia el servidor automáticamente cuando guardan cambios. Si su versión de Node.js no admite el modo --watch, utilicen una versión LTS compatible o ejecuten:
npm start
El servidor estará disponible en http://localhost:3000. Antes de implementar las rutas, es normal que las peticiones a /books devuelvan un error 404: el servidor está funcionando, pero todavía no existe ese endpoint.
4. Conocer el código base
express-books-api-challenge/
├── index.js           # Servidor inicial y espacios TODO
├── package.json       # Dependencias y scripts start / dev
├── package-lock.json  # Versiones de dependencias
├── .gitignore         # Archivos excluidos de Git
└── README.md          # Consignas y documentación de la entrega
En index.js encontrarán Express configurado, el middleware express.json(), el puerto 3000, un array books con dos libros y el contador nextId inicializado en 3.

Su tarea consiste en completar los cuatro TODO del archivo. No necesitan copiar nuevamente el código base ni modificar la configuración inicial para empezar.

La API utilizará un array en memoria como fuente de datos. No necesitan implementar una base de datos: los cambios realizados se perderán al reiniciar el servidor, incluso cuando el modo desarrollo lo reinicie automáticamente.
5. Trabajar en equipo — Pair Programming
Pueden trabajar presencialmente o mediante una videollamada compartiendo pantalla. Utilicen una sola copia local del proyecto.
- Driver: escribe el código y ejecuta las pruebas.
- Navigator: analiza la consigna, revisa el código, propone soluciones y detecta posibles errores.
- Alternen los roles durante el challenge para que ambos participen activamente.
- Resuelvan y prueben cada consigna juntos antes de continuar con la siguiente.
- Realicen commits descriptivos, preferentemente semánticos, a medida que avancen (por ejemplo, feat: implementar consulta de libros).
No necesitan crear ramas separadas, hacer forks ni coordinar cambios entre dos computadoras.
🟢 Consigna 1 — Obtener todos los libros
GET /books
Objetivo: devolver todos los libros disponibles.
Requisitos
- Crear una ruta que responda al método HTTP GET.
- Devolver el array completo de libros en formato JSON.
- Responder con el código de estado HTTP 200 OK.
Resultado esperado
Petición:
GET http://localhost:3000/books
Respuesta inicial (200 OK):
[
  { "id": 1, "title": "1984", "author": "George Orwell" },
  { "id": 2, "title": "El Principito", "author": "Antoine de Saint-Exupéry" }
]
🔵 Consigna 2 — Obtener un libro por ID
GET /books/:id
Objetivo: buscar un libro a partir de su identificador.
Requisitos
- Obtener el id desde req.params.
- Convertir el valor recibido a número.
- Validar que el identificador sea un número entero positivo. Si no es válido, responder con 400 Bad Request.
- Buscar el libro correspondiente dentro del array.
- Si existe, devolverlo en formato JSON con 200 OK.
- Si no existe, responder con 404 Not Found y un mensaje de error.
Código de partida
app.get("/books/:id", (req, res) => {
  const id = req.params.id;

  // TODO: convertir el id a número.
  // TODO: validar el id.
  // TODO: buscar el libro.
  // TODO: enviar la respuesta correspondiente.
});
Casos que deben funcionar
Petición	Status esperado	Resultado
GET /books/1	200	Libro con ID 1.
GET /books/999	404	Libro inexistente.
GET /books/abc	400	ID inválido.
🔴 Consigna 3 — Crear un libro
POST /books
Objetivo: recibir información desde el body de una petición y agregar un nuevo libro al array.
Requisitos
- Obtener title y author desde req.body.
- Validar que ambos campos sean textos no vacíos (incluidos los textos que contienen solamente espacios).
- Si los datos son inválidos, responder con 400 Bad Request y un mensaje de error, sin modificar el array.
- Crear un nuevo objeto con las propiedades id, title y author.
- Asignarle un identificador único utilizando nextId y actualizar el contador después de cada creación exitosa.
- Agregar el libro al array.
- Devolver el libro creado con 201 Created.
Código de partida
app.post("/books", (req, res) => {
  const { title, author } = req.body;

  // TODO: validar los datos.
  // TODO: crear el objeto y asignarle un ID.
  // TODO: agregarlo al array y actualizar el contador.
  // TODO: enviar la respuesta correspondiente.
});
Ejemplo de petición
POST http://localhost:3000/books
Content-Type: application/json
Body:
{
  "title": "El Hobbit",
  "author": "J. R. R. Tolkien"
}
Respuesta esperada para la primera creación (201 Created):
{
  "id": 3,
  "title": "El Hobbit",
  "author": "J. R. R. Tolkien"
}
Comprueben que el nuevo libro también aparezca al realizar GET /books y pueda consultarse mediante GET /books/3.
🟣 Consigna 4 — Middleware de registro de peticiones
Objetivo: comprender cómo funciona un middleware en Express y cómo interviene en el ciclo de una petición HTTP.
Requisitos
- Crear un middleware global que se ejecute antes de los endpoints y registre las peticiones, incluidas las que terminan con errores de validación o libros inexistentes. Si quieren registrar también las peticiones con JSON malformado, deben ubicarlo antes de express.json().
- Mostrar en la consola del servidor:
  - Método HTTP (GET, POST, etc.).
  - Ruta solicitada.
  - Fecha y hora de la petición.
- Permitir que la petición continúe hacia el siguiente middleware o hacia el endpoint correspondiente.
Punto de partida
// TODO: crear y registrar el middleware antes de las rutas.
Ejemplo de salida en consola
GET /books - 2026-12-17T15:00:00.000Z
POST /books - 2026-12-17T15:01:00.000Z
GET /books/3 - 2026-12-17T15:02:00.000Z
<details>
<summary>💡 Pistas (abrir si necesitan ayuda)</summary>- Un middleware puede recibir tres parámetros: req, res y next.
- Se puede registrar de manera global con app.use().
- Investiguen qué información proporcionan req.method y req.url.
- Piensen qué sucede si no se llama a next() y el middleware tampoco envía una respuesta.
</details>🧪 Pruebas de funcionamiento
Utilicen Postman, Thunder Client, Insomnia o cualquier cliente HTTP para probar sus endpoints. No alcanza con comprobar únicamente los casos exitosos.
Prueba	Resultado esperado
Consultar todos los libros	200 y array de libros.
Consultar un ID existente	200 y libro correspondiente.
Consultar un ID inexistente	404 y mensaje de error.
Consultar un ID inválido	400 y mensaje de error.
Crear un libro válido	201 y libro creado.
Crear un segundo libro válido	201 e ID diferente al anterior.
Crear un libro sin title o author	400 y array sin cambios.
Crear un libro con campos vacíos o de tipo incorrecto	400 y array sin cambios.
Consultar un libro recién creado	200 y datos correctos.
Revisar la consola al realizar peticiones	Registro de método, ruta y fecha/hora.
🎥 Video explicativo — Entrega obligatoria
Cada pareja deberá grabar un video mostrando el código y explicando cómo funciona. Duración sugerida: 5 a 10 minutos. No es necesario mostrar el rostro, pero ambos integrantes deben participar de la explicación con su voz.

El video debe incluir:
1. Presentación: nombres de los integrantes y objetivo del challenge.
2. Servidor: cómo se inicializa Express, qué función cumple express.json() y cómo se pone en funcionamiento el servidor.
3. Endpoints: explicación de los tres endpoints, cómo obtienen información de las peticiones, cómo buscan o crean libros y cómo manejan los distintos códigos de estado HTTP.
4. Middleware: dónde se registra, qué información obtiene de la petición y por qué es necesario llamar a next().
5. Demostración en vivo: ejecutar peticiones HTTP, mostrar casos exitosos y de error, crear un libro, volver a consultarlo y mostrar los registros en la consola.
6. Reflexión: mencionar una dificultad que encontraron, cómo la resolvieron y qué aprendieron durante el challenge.
Importante: no se trata de leer el código línea por línea. Expliquen con sus propias palabras qué decisiones tomaron y cómo viaja una petición desde que llega al servidor hasta que se genera la respuesta. Si utilizaron IA u otras herramientas de ayuda, deberán comprender y poder justificar el código que entregan.

Pueden subir el video a Google Drive, YouTube como no listado, Loom o una plataforma similar. Verifiquen que el enlace tenga permisos de visualización para el equipo docente. No es necesario subir el archivo de video al repositorio.
📦 Entrega en GitHub
La entrega es una sola por pareja: un repositorio público con las cuatro consignas resueltas y un video explicativo en el que participen ambos integrantes.
1. Finalicen las cuatro consignas y verifiquen juntos su funcionamiento.
2. Completen la sección de documentación de este README con los datos de ambos integrantes y el enlace al video.
3. El integrante propietario del repositorio deberá subir los cambios finales a GitHub. Por ejemplo:
   git add .
   git commit -m "docs: completar documentación de entrega"
   git push
4. Comprueben que el repositorio sea público, que contenga la versión final y que el enlace al video permita su visualización.
5. Uno de los integrantes deberá compartir la entrega con el TA por el medio indicado, utilizando el siguiente formato:
   Challenge — M2 | Lecture 2
   
   Integrante 1: Nombre y apellido
   Integrante 2: Nombre y apellido
   Repositorio público de GitHub: URL
   Video explicativo: URL
No es necesario que el segundo integrante realice una entrega adicional, cree un fork o publique una copia del proyecto en su cuenta de GitHub.
Documentación de la entrega
Conserven las consignas de este README y completen la siguiente sección con los datos de su equipo. No es necesario crear un README nuevo.

Integrantes:
- Integrante 1: [Nombre y apellido] — [Usuario de GitHub]
- Integrante 2: [Nombre y apellido] — [Usuario de GitHub]
Repositorio público de la pareja: [URL del repositorio]

Video explicativo: [URL del video]

Endpoints implementados: [Indiquen los endpoints resueltos y describan brevemente su funcionamiento.]

Dificultades y aprendizajes: [Expliquen brevemente qué dificultades encontraron y cómo las resolvieron.]

Las instrucciones de instalación y ejecución ya están incluidas en este README. Si modifican la configuración del proyecto, actualícenlas para que cualquier persona pueda clonar y ejecutar su entrega.
✅ Checklist antes de entregar
- [ ] Creamos un único repositorio público a partir de la plantilla.
- [ ] Trabajamos mediante Pair Programming, alternando roles y resolviendo juntos las cuatro consignas.
- [ ] El proyecto se instala con npm ci y el servidor se inicia correctamente.
- [ ] Las cuatro consignas están resueltas en el mismo proyecto.
- [ ] Los tres endpoints devuelven las respuestas y los status correspondientes.
- [ ] Se validan los datos recibidos mediante params y body.
- [ ] Los libros nuevos tienen identificadores únicos.
- [ ] El middleware registra las peticiones y permite que continúen.
- [ ] Probamos casos exitosos y casos de error.
- [ ] El repositorio público de la pareja contiene el proyecto completo y actualizado.
- [ ] El código no incluye node_modules/ y cuenta con commits descriptivos.
- [ ] El README contiene las instrucciones para ejecutar el proyecto, los datos del equipo y el enlace al video.
- [ ] El video explica el código, muestra las pruebas y cuenta con la participación de ambos integrantes.
- [ ] Los enlaces al repositorio y al video son accesibles para el equipo docente.
- [ ] Un integrante realizó la entrega incluyendo los nombres de ambos y los dos enlaces.
Recuerden: un buen desarrollo no es únicamente aquel que funciona, sino aquel que pueden comprender, explicar, probar y mantener.

¡Éxitos con el challenge! 🚀