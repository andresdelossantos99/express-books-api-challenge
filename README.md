🚀 Challenge — Módulo 2 | Lecture 2
API REST de libros con Express
Modalidad: trabajo en parejas (2 estudiantes).
Instancia: práctica para realizar fuera del horario de clase.
Entrega: código en GitHub + video explicativo.
🎯 Objetivo
Construir un servidor utilizando Node.js y Express que permita consultar y crear libros mediante una API REST. Además, deberán implementar un middleware para registrar las peticiones que recibe el servidor.

El objetivo no es solamente conseguir que el código funcione, sino también comprenderlo y poder explicar cómo y por qué funciona.
🤝 Modalidad de trabajo
- Formen equipos de dos integrantes.
- Cada pareja deberá resolver las cuatro consignas completas dentro de un mismo proyecto. No se asignará una consigna diferente a cada equipo.
- Trabajen de manera colaborativa: ambos integrantes deben participar en el desarrollo, las pruebas y la explicación del código.
- Cada estudiante deberá contar con el proyecto completo en su repositorio de GitHub (pueden trabajar en un repositorio compartido y utilizar un fork para la entrega individual).
- Ambos integrantes deben poder explicar cualquiera de las consignas, independientemente de quién haya escrito el código.
🛠️ Preparación del proyecto
1. Creen una carpeta para el challenge.
2. Inicialicen un proyecto de Node.js e instalen Express:
   npm init -y
   npm install express
3. Creen un archivo index.js.
4. Utilicen el siguiente código como punto de partida.
const express = require("express");

const app = express();
app.use(express.json());

let books = [
  { id: 1, title: "1984", author: "George Orwell" },
  { id: 2, title: "El Principito", author: "Antoine de Saint-Exupéry" },
];

let nextId = 3;

// TODO: registrar el middleware de la consigna 4 antes de las rutas.

// TODO: implementar los endpoints de las consignas 1, 2 y 3.

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
Para ejecutar el servidor:
node index.js
La API utilizará un array en memoria como fuente de datos. No es necesario implementar una base de datos: los cambios realizados se perderán al reiniciar el servidor.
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
- Crear un middleware que se ejecute antes de los endpoints y registre todas las peticiones recibidas (incluidas las que terminan en error).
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
Cada repositorio deberá incluir, como mínimo:
challenge-m2-lecture-2/
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
Pueden utilizar otra estructura si lo prefieren, siempre que expliquen cómo ejecutar el proyecto.
- Incluyan node_modules/ en .gitignore.
- Realicen commits descriptivos durante el desarrollo.
- En el README.md de su entrega indiquen los nombres de los dos integrantes, las instrucciones de instalación y ejecución, los endpoints implementados y el enlace al video explicativo.
- Verifiquen que el equipo docente tenga acceso al repositorio y al video.
- Cada integrante deberá compartir el enlace a su repositorio por el medio de entrega indicado por el equipo docente.
✅ Checklist antes de entregar
- [ ] El servidor se inicia correctamente.
- [ ] Las cuatro consignas están resueltas en el mismo proyecto.
- [ ] Los tres endpoints devuelven las respuestas y los status correspondientes.
- [ ] Se validan los datos recibidos mediante params y body.
- [ ] Los libros nuevos tienen identificadores únicos.
- [ ] El middleware registra las peticiones y permite que continúen.
- [ ] Probamos casos exitosos y casos de error.
- [ ] El código está publicado en GitHub y no incluye node_modules/.
- [ ] El README contiene las instrucciones para ejecutar el proyecto.
- [ ] El video explica el código, muestra las pruebas y cuenta con la participación de ambos integrantes.
- [ ] Los enlaces al repositorio y al video son accesibles para el equipo docente.
Recuerden: un buen desarrollo no es únicamente aquel que funciona, sino aquel que pueden comprender, explicar, probar y mantener.

¡Éxitos con el challenge! 🚀