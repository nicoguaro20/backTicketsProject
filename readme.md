🎟️ Backend – Ticket Management API (Parque Explora)

Este repositorio contiene el backend serverless de la aplicación generadora y gestora de tickets desarrollada como parte de la Prueba Técnica – Parque Explora.

La API expone endpoints REST para la gestión de tickets y usuarios, diferenciando funcionalidades según el rol del usuario (usuario estándar y administrador).

🧱 Arquitectura

Plataforma: AWS

Compute: AWS Lambda

Exposición: Amazon API Gateway (HTTP API)

Framework: Serverless Framework

Arquitectura: Serverless desacoplada

Cada endpoint está implementado como una función Lambda independiente, lo que facilita la escalabilidad y el mantenimiento.

🚀 URL de la API

👉 API Base URL:
https://rk7smql7xc.execute-api.us-east-2.amazonaws.com

📦 Requisitos

Para ejecutar o desplegar el proyecto se requiere:

Node.js v18 o superior

Serverless Framework

AWS CLI configurado con credenciales válidas

⚙️ Instalación

Clonar el repositorio:

git clone https://github.com/nicoguaro20/backTicketsProject.git


Ingresar al proyecto:

cd backTicketsProject


Instalar dependencias:

npm install

🧪 Ejecución local (opcional)

El proyecto puede ejecutarse localmente utilizando Serverless Framework (por ejemplo, con serverless-offline si se desea simular la API).

serverless offline


(La ejecución local es opcional, ya que la API se encuentra desplegada en AWS).

🚀 Despliegue

Para desplegar la API en AWS:

serverless deploy


⚠️ Este comando no es necesario para evaluar la prueba, ya que la API ya se encuentra desplegada y accesible públicamente.

🛠 Endpoints
👤 Usuarios
Método	Endpoint	Descripción
POST	/user	Registro de usuarios
POST	/login	Autenticación de usuarios
🎟️ Tickets (Usuario)
Método	Endpoint	Descripción
GET	/users/{userId}/tickets	Obtener tickets de un usuario
POST	/ticket	Crear un ticket
PATCH	/ticket/update/{id}	Actualizar un ticket
🛡️ Administración
Método	Endpoint	Descripción
GET	/admin/tickets	Obtener todos los tickets
GET	/admin/users	Obtener todos los usuarios
PATCH	/admin/user/{userId}	Actualizar usuario
🔐 Consideraciones de seguridad

La lógica de control de acceso se gestiona a nivel de aplicación.

Los endpoints administrativos están destinados únicamente a usuarios con rol Admin.

No se exponen credenciales ni secretos en este repositorio.

📌 Notas finales

El backend está diseñado para ser consumido por un frontend desacoplado.

La arquitectura serverless permite escalar automáticamente según la demanda.

El proyecto prioriza claridad, modularidad y buenas prácticas en AWS.

👤 Autor

Juan Nicolás García Guarín
📧 jungarciagu@unal.edu.co