# Proyecto Olympo - Dashboard de Agentes Clasificados

## Descripción
Aplicación web interactiva *Front-End* que simula un panel de acceso seguro a una base de datos clasificada. Este proyecto fue desarrollado para consolidar y demostrar conocimientos en lógica de programación, manipulación dinámica del DOM y consumo de datos asíncronos. 

El sistema requiere una validación de credenciales estricta y, una vez autenticado el usuario, procesa y renderiza dinámicamente un conjunto de datos en formato JSON.

## Tecnologías y Herramientas
* **Lenguajes:** HTML5, CSS3, JavaScript (ES6+).
* **Librerías:** Axios (para peticiones HTTP), jQuery (interacciones menores de UI).
* **Formatos de datos:** JSON.

## Características Técnicas Principales

* **Autenticación y Expresiones Regulares (Regex):** Implementación de un sistema de login validado mediante Regex avanzado para garantizar un patrón de contraseña de alta seguridad (8 caracteres, letras, números y posiciones específicas).
* **Gestión de Sesiones:** Uso de la API web `sessionStorage` para mantener la persistencia de la sesión del usuario tras recargar la página y gestionar el cierre de sesión.
* **Asincronismo y Promesas:** Consumo de un archivo local `JSON` simulando una API externa mediante el uso de **Axios**. Implementación de `.then()`, `.catch()` y `.finally()` para gestionar la respuesta, los errores y los tiempos de carga simulados (`setTimeout`).
* **Algoritmia y Manipulación de Datos:** * Iteración sobre objetos JSON complejos.
  * **Filtrado:** Extracción exclusiva de agentes con "Nivel 5".
  * **Ordenación:** Reorganización del array de objetos de mayor a menor según el número de misiones utilizando el método `.sort()`.
* **Renderizado Dinámico del DOM:** Creación e inserción de elementos HTML (tablas, filas, botones) desde cero utilizando JavaScript puro (`document.createElement`, `appendChild`), sin depender de HTML estático preescrito.
* **Interactividad Delegada:** Creación de eventos dinámicos en elementos generados en tiempo real (eliminación de filas del DOM al hacer clic en "Desclasificar").

## Instalación y Uso Local

Para ejecutar este proyecto de forma local, es necesario utilizar un servidor local (como la extensión *Live Server* de VS Code), ya que las peticiones asíncronas con Axios a archivos locales (`olympo.json`) pueden ser bloqueadas por las políticas CORS del navegador si se abre directamente el archivo HTML.

1. Clona este repositorio: `git clone [tu-enlace-del-repositorio]`
2. Abre la carpeta en tu editor de código (ej. VS Code).
3. Inicia **Live Server** (o tu servidor local preferido).
4. La clave para acceder es: `abX1X2X3` (o cualquier otra que cumpla el patrón Regex).
