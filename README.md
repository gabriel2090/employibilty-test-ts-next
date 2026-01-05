# 🧪 Prueba Técnica – Evaluación de Empleabilidad  
**Stack:** TypeScript + Next.js 15  
**API:** Rick and Morty (https://rickandmortyapi.com)  
**Modalidad:** Individual  
**Duración sugerida:** 6 a 8 horas  

---

## 📌 Contexto

Has sido incorporado/a a un equipo de desarrollo que mantiene una aplicación web construida con **Next.js 15 y TypeScript**.  
La aplicación consume datos públicos de la **API de Rick and Morty** para mostrar información de personajes.

El proyecto **funciona de forma parcial**, pero presenta múltiples problemas reales que suelen encontrarse en proyectos existentes:

- Errores de lógica
- Tipado deficiente o inexistente
- Mala organización de carpetas
- Mezcla de responsabilidades
- Uso incorrecto de datos de la API
- Falta de manejo de estados (loading / error)

Este ejercicio **NO consiste en crear una app desde cero**, sino en **analizar, corregir y mejorar código existente**, tal como ocurre en un entorno laboral real.

---

## 🎯 Objetivo del Ejercicio

Evaluar tu capacidad para:

- Leer y comprender código ajeno
- Identificar errores reales
- Tomar decisiones técnicas justificadas
- Refactorizar con criterio profesional
- Usar TypeScript correctamente
- Organizar un proyecto Next.js de forma mantenible

---

## 🛠️ Tu Tarea

Debes trabajar sobre este repositorio y:

### 1️⃣ Análisis
- Revisar el proyecto existente
- Identificar problemas de:
  - Lógica
  - Tipado
  - Arquitectura
  - Buenas prácticas

### 2️⃣ Corrección y Refactorización
- Corregir errores de ejecución y renderizado
- Refactorizar el código para mejorar:
  - Legibilidad
  - Mantenibilidad
  - Separación de responsabilidades

### 3️⃣ TypeScript
- Eliminar el uso innecesario de `any`
- Definir interfaces o tipos para:
  - Respuestas de la API
  - Props de componentes
  - Funciones y helpers
- Garantizar que el proyecto compile **sin errores de TypeScript**

### 4️⃣ Consumo de API
- Consumir la API de Rick and Morty de forma correcta
- Centralizar el consumo en un servicio
- Manejar adecuadamente:
  - Estados de carga
  - Errores
  - Datos vacíos

---

## 🌐 Alcance Funcional Mínimo

La aplicación debe, como mínimo:

- Mostrar una lista de personajes
- Renderizar por personaje:
  - Nombre
  - Imagen
  - Especie
  - Estado
- Funcionar sin errores de consola
- Compilar correctamente con TypeScript

> 🔹 La navegación a detalle de personaje es **opcional**, pero será valorada positivamente.

---

## 📂 Reglas Importantes

### 🚫 NO está permitido
- Reescribir el proyecto desde cero
- Eliminar funcionalidades existentes sin justificación
- Ignorar TypeScript o desactivar validaciones
- Dejar errores o warnings de compilación
- Copiar soluciones externas sin comprenderlas

### ✅ SÍ está permitido
- Reorganizar carpetas
- Crear nuevos archivos (services, types, components, etc.)
- Mejorar la estructura del proyecto
- Agregar manejo de errores y estados
- Tomar decisiones técnicas propias (siempre que estén justificadas)

---

## 📦 Entregables

Debes entregar:

### 1️⃣ Código
- Repositorio con el proyecto corregido y refactorizado
- El proyecto debe:
  - Ejecutar correctamente
  - Compilar sin errores
  - Mantener una estructura clara

### 2️⃣ README (obligatorio)
Agrega o completa este README con una sección donde expliques:

- Principales problemas encontrados
- Decisiones técnicas tomadas
- Qué mejorarías si tuvieras más tiempo
- Dificultades enfrentadas (si las hubo)

---

## 🧠 Criterios de Evaluación

Serás evaluado/a en aspectos como:

- Comprensión del código existente
- Uso correcto de TypeScript
- Arquitectura del proyecto
- Manejo de lógica y estados
- Calidad y claridad del código
- Mentalidad profesional y comunicación técnica

> ⚠️ No se evalúa “qué tan bonito se ve”, sino **qué tan mantenible y profesional es el código**.

---

## 💬 Nota Final

Este ejercicio simula una situación real de trabajo.  
No se espera perfección, sino **criterio, claridad y capacidad de mejora**.

Piensa siempre:
> *“¿Cómo dejaría este proyecto para que otro desarrollador pueda continuarlo sin problemas?”*

Éxitos 🚀

#  Informe de Refactorizacion

Problemas Detectados
API y Datos
Fetch incorrecto: faltaba .json() para parsear la respuesta

No se accedía a results del objeto de respuesta

Sin tipado TypeScript en las respuestas de la API

No había manejo de errores ni estados de carga

TypeScript
Uso excesivo de any implícito

Props de componentes sin tipar

Falta de interfaces para estructuras de datos

Estructura del Proyecto
Carpeta con typo: src/app/home) en lugar de src/app/home

Imports rotos por rutas incorrectas

Componentes duplicados o sin utilizar

Lógica mezclada entre componentes

Lógica de Componentes
Fetch ejecutándose directamente en el render

Sin estados de loading ni error

No había separación de responsabilidades

Soluciones Implementadas
Sistema de Tipos
Creación de interfaces claras para Character y ApiResponse en src/types. Esto proporciona autocompletado, validación de tipos y reduce errores en tiempo de desarrollo.

Servicio de API
Lógica centralizada en src/services con manejo de errores y retorno tipado. La función getCharacters ahora retorna Promise<ApiResponse> y maneja todos los casos edge.

Componentes Refactorizados
CharacterCard recibe props tipadas correctamente. Dashboard y Home usan el servicio centralizado, manejan estados de loading y error, y tienen separación clara de responsabilidades.

Limpieza de Código
Eliminación de carpeta home) con typo, componentes rotos en src/app/components, dependencias no utilizadas e imports arreglados.