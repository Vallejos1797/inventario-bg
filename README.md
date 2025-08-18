🌐 BankTechTest – Frontend Web

Este proyecto corresponde al sistema web desarrollado en Angular 17+.
Permite a los usuarios administradores gestionar productos, proveedores y usuarios, mientras que los proveedores administran sus productos y los compradores pueden visualizar el inventario.

⚙️ Requisitos previos

Antes de ejecutar el proyecto asegúrate de tener instalado:

Node.js 20+

Angular CLI 17+

Git (opcional, para clonar el repo)

📦 Instalación

Clona el repositorio:

git clone https://github.com/Vallejos1797/inventario-bg.git
cd inventario-bg


Instala las dependencias:

npm install

🔑 Configuración

Crea o edita el archivo src/environments/environment.ts con la URL del backend:

export const environment = {
production: false,
apiUrl: 'http://localhost:5267/api' // URL del backend .NET
};

▶️ Ejecución en desarrollo

Para correr el proyecto:

ng serve -o


Esto abrirá automáticamente en:

http://localhost:4200

🖥️ Funcionalidades principales

Login de usuario (administrador, proveedor, comprador)

Gestión de productos (CRUD)

Gestión de proveedores (CRUD)

Gestión de usuarios (solo administrador)

Visualización de inventario y stock

🧑‍💻 Desarrollo

Puedes compilar con hot reload:

ng serve


Y para generar el build de producción:

ng build --configuration production
