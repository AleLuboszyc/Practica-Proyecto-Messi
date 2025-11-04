# React + Vite Generación de proyecto formato CRUD con Dataset en csv.

⚽ Documentación del Proyecto: Dashboard de Goles de Messi
Este documento detalla la configuración, estructura y funcionalidades implementadas en el frontend del proyecto, desarrollado con React y Vite.
Configuración Inicial y Entorno
Pre-requisitos
Antes de iniciar, es crucial que el entorno de desarrollo cuente con:
Node.js v24.11.0
React Vite.

Creación del Proyecto
En consolta cmd o git bash en consola o vs code:
npm create vite@latest
Seleccionar: [nombre-del-proyecto]
React 
JavaScript
cd nombre-del-proyecto

Una vez instalado ejecutar:
npm install

Correr el proyecto con el comando.
npm run dev

Dependencias Clave
Se instalaron las siguientes librerías para habilitar la navegación, el manejo de datos y la generación de IDs:
react-router-dom	
npm install react-router-dom  Manejo de Rutas 

Papaparse	(/, /login, /admin-crud) 
npm install papaparse	Lectura y parseo del archivo CSV estático (dataset_messi.csv).

uuid	npm install uuid	Generación de IDs únicos para las funciones CRUD.

Funcionalidades Avanzadas
Carga del Dataset (GoalsContext)
Se importa el archivo CSV usando la sintaxis de Asset URL de Vite.
La librería papaparse parsea el CSV en el GoalsContext, convirtiéndolo en un Array de Objetos JavaScript (goals), listo para ser consumido por cualquier componente mediante el hook useGoals().

Autenticación y Permisos (AuthContext)
AuthContext.jsx define los roles (SUPER_ADMIN, OPERATOR) y el estado del usuario.
ProtectedRoute.jsx verifica el rol del usuario antes de permitir el acceso a rutas sensibles. 
Si el usuario no cumple los requisitos, es redirigido a /login.

Implementación CRUD (Crear, Leer, Actualizar, Eliminar)
Las funciones CRUD se implementaron en el GoalsContext y manipulan el estado (goals) en la memoria de React.
Crear/Actualizar: El componente GoalForm.jsx es un modal que reutiliza las funciones addGoal y updateGoal del contexto.
Eliminar: El botón en CrudAdminPage llama a la función deleteGoal(id).

Restricción de Permisos
La restricción de seguridad clave se implementó en CrudAdminPage.jsx y App.jsx:
Acceso a la Página: La ruta /admin-crud solo permite el acceso a SUPER_ADMIN (definido en App.jsx en el <ProtectedRoute>).
Botón de Eliminación (Diferenciación de Rol): Dentro de CrudAdminPage.jsx, el botón Eliminar está condicionado al rol del usuario logueado.
Resultado: El Operador puede editar, pero el botón de Eliminar no se renderiza. El Super Admin tiene control total.
