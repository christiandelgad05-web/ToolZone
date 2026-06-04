# ToolZone API REST

## Nombre del proyecto
“ToolZone- para Renta, Venta y Préstamo de Herramientas por Zonas”

## Integrantes
Christian Armando Delgado Perez_22224016
Xitlali Segura Hernández_22224030

## Descripción de los 5 módulos

### 1. Usuarios

El módulo de usuarios permite administrar toda la información de las personas registradas dentro del sistema ToolZone.  
En este módulo se pueden crear usuarios nuevos, consultar información, actualizar datos personales y eliminar registros.  
También se utiliza para la autenticación mediante login con JWT.

### 2. Categorías

El módulo de categorías permite organizar las herramientas según su tipo o área de uso.  
Las categorías ayudan a clasificar las herramientas en secciones como carpintería, plomería, jardinería, construcción y electricidad, facilitando la búsqueda dentro del sistema.

### 3. Herramientas

El módulo de herramientas permite registrar las herramientas disponibles para renta, venta o préstamo.  
Cada herramienta contiene información como nombre, descripción, precio, estado, categoría y usuario propietario.  
Este módulo representa la parte principal del sistema ToolZone.

### 4. Solicitudes

El módulo de solicitudes permite gestionar las peticiones realizadas por los usuarios sobre las herramientas disponibles.  
Aquí se controla el proceso de renta, compra o préstamo, además del estado de cada solicitud, ya sea pendiente, aceptada o rechazada.


### 5. Zonas

El módulo de zonas permite administrar las ubicaciones o áreas donde se encuentran los usuarios y herramientas.  
Las zonas ayudan a organizar el sistema por distancia o ubicación geográfica, facilitando la búsqueda de herramientas cercanas.

## comandos de instalación
npm init -y
npm install express mysql2 dotenv cors nodemon
node server
npm run dev
npm install bcryptjs jsonwebtoken

## lista completa de endpoints
### Auth

POST /api/auth/registro
POST /api/auth/login

### inicio
GET /api/inicio

### usuarios 
GET /api/usuarios
GET /api/usuarios/:id
POST /api/usuarios
PUT /api/usuarios/:id
DELETE /api/usuarios/:id

### Categorías
GET /api/categorias
GET /api/categorias/:id
POST /api/categorias
PUT /api/categorias/:id
DELETE /api/categorias/:id
GET /api/categorias/buscar/:nombre

### Herramientas
GET /api/herramientas
GET /api/herramientas/:id
POST /api/herramientas
PUT /api/herramientas/:id
DELETE /api/herramientas/:id
GET /api/herramientas/tipo/:tipo

### Solicitudes
GET /api/solicitudes
GET /api/solicitudes/:id
POST /api/solicitudes
PUT /api/solicitudes/:id
DELETE /api/solicitudes/:id
GET /api/solicitudes/pendientes/lista

### Zonas
GET /api/zonas
GET /api/zonas/:id
POST /api/zonas
PUT /api/zonas/:id
DELETE /api/zonas/:id
GET /api/zonas/rango/:rango