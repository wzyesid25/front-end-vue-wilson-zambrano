# Pokémon Front WZ  

Una Pokédex moderna construida con **Vue 3 + TypeScript + Pinia + Vite**, inspirada en el universo Pokémon.  
Este proyecto fue una gran oportunidad para aprender, experimentar y demostrar mi forma de pensar como desarrollador frontend.

---

## Sobre mí y el enfoque del proyecto

Soy **desarrollador frontend con experiencia en React**, y mi entorno habitual de testing es **Jest**.  
Decidi enfrentar este reto y hacerlo con **Vue 3** y su ecosistema moderno, para salir de mi zona de confort y demostrar mi **capacidad de adaptación y aprendizaje autónomo**.  

Este fue mi **primer acercamiento real con Vitest y Vue Test Utils**, y aunque la curva inicial fue diferente a la de React Testing Library, descubrí un entorno muy fluido y con una excelente integración con Vite.  
La experiencia me ayudó a reforzar que, más allá del framework, los **principios de arquitectura limpia, testing y buenas prácticas** son universales.

Mi objetivo fue **crear una aplicación visualmente "igual" al diseño de Figma**, con un código estructurado, mantenible y fácil de entender.  
Quise que cada componente tuviera una razón de existir, y que el resultado final transmitiera cuidado en los detalles.

---

## Tecnologías utilizadas

| Tecnología | Uso principal |
|-------------|---------------|
| **Vue 3 (Composition API)** | Framework principal para construir la interfaz. |
| **TypeScript** | Tipado estático para mayor robustez y legibilidad. |
| **Pinia** | Manejo de estado global (favoritos, UI y listado). |
| **Vue Router** | Control de navegación entre pantallas. |
| **Axios** | Consumo de la API pública de Pokémon. |
| **Vite** | Entorno de desarrollo y build rápido. |
| **Vitest + Vue Test Utils** | Pruebas unitarias de componentes, stores y servicios. |

---

## Estructura del proyecto

src/
├── assets/ # Recursos gráficos exportados de Figma
├── components/ # Componentes de UI reutilizables
├── pages/ # Páginas principales (Welcome, List, Favorites)
├── store/ # Pinia stores: favorites, pokemonList, ui
├── ui/ # Componentes del sistema visual (loaders, toasts)
├── utils/ # Funciones helper (API, clipboard, etc.)
├── types/ # Tipos TypeScript
└── tests/ # Tests unitarios con Vitest


La estructura sigue un patrón claro, buscando **separación de responsabilidades y coherencia entre capas**.  
Cada directorio tiene un propósito específico, evitando duplicación de código y manteniendo la aplicación fácil de extender.

---

## Diseño y estilos

El diseño está completamente basado en el archivo **Figma**.  
Se respetaron tamaños, colores, espaciados y tipografías para lograr un **resultado ideal**.

- **Tipografía principal:** Lato (700 / 500)  
- **Colores principales:**  
  - Rojo principal: `#F22539`  
  - Gris texto: `#5E5E5E`  
  - Bordes: `#E8E8E8`  
  - Fondo: `#F5F5F5`  

Además, la aplicación es **totalmente responsive**, adaptándose a los dos marcos de referencia de Figma:  
- Desktop (1152px)  
- Mobile (375px)

---

### Navegación general
- Pantalla de bienvenida con transición suave hacia la lista principal.
- Vista de **Listado de Pokémon** con scroll infinito.
- Vista de **Favoritos**, sincronizada con localStorage mediante Pinia.

### Búsqueda
- Barra de búsqueda **sticky** (fija) al hacer scroll.  
- Filtrado en tiempo real según el nombre del Pokémon.

### Favoritos
- Cada Pokémon se puede marcar/desmarcar como favorito.
- Los favoritos persisten en localStorage.
- La vista “Favorites” muestra únicamente los marcados.

### Loaders y feedback visual

Se implementaron dos loaders distintos con funciones específicas:

- **GlobalLoader.vue** → loader a pantalla completa.  
  Se usa al inicio o en transiciones entre páginas (por ejemplo, Welcome → List).  
  Incluye una Pokébola animada con parpadeo en el centro, inspirada en la serie.

- **PokemonLoader.vue** → loader local para secciones específicas.  
  Se utiliza al cargar más elementos o dentro del modal.

Separarlos permitió mantener la UX fluida y evitar bloqueos globales.

---

## Sistema de alertas — `ToastHost.vue`

Se implementó un sistema de toasts controlado desde el store `ui`.  
Esto permite mostrar mensajes de confirmación, errores o acciones de usuario de forma no intrusiva.  

Ejemplo:
```ts
ui.toast("Attributes copied!", "success", 2000);

Se utiliza, por ejemplo, cuando el usuario copia atributos de un Pokémon desde la modal.

## Modal de detalle

Componente ModalPokemon.vue:

Carga información completa del Pokémon desde la API.

Muestra sprite, altura, peso, tipos, y permite marcar como favorito.

Botón “Share to my friends” que copia los atributos al portapapeles y lanza un toast de confirmación.

Bloquea el scroll del fondo al abrirse y lo libera al cerrarse.

Diseño fiel a Figma con fondo de paisaje y sprite central.

## Principios y buenas prácticas aplicadas
Principio	    Aplicación
KISS	        Componentes simples, con una sola responsabilidad.
SOLID	        Separación entre lógica (stores/utils) y presentación (components/pages).
DRY	            Reutilización de estilos, tipados y funciones.
Atomic Design	Construcción jerárquica: botones → tarjetas → páginas.

## Pruebas unitarias (Vitest)

Como mencioné antes, mi experiencia previa en testing fue con Jest, pero en este proyecto decidí aprender Vitest, el estándar moderno para proyectos Vue + Vite.
Me permitió validar comportamientos esenciales en stores, componentes y servicios.


##Estructura de los test
__tests__/
 ├── store.favorites.spec.ts
 ├── utils/pokemonService.spec.ts
 ├── components/SearchBar.spec.ts
 └── components/PokemonCard.spec.ts


## Comandos
npm run test         # Ejecuta todos los tests
npm run test:watch   # Modo interactivo (re-ejecuta al guardar)

A pesar de venir del ecosistema React + Jest, trabajar con Vue me permitió descubrir un entorno ágil, ordenado y muy productivo. La composición de componentes y la forma en que se organiza el estado crean una experiencia de desarrollo fluida y escalable.

Este proyecto refleja mi forma de trabajar:

Atención a los detalles visuales

Código limpio, modular y entendible

Adaptabilidad y aprendizaje continuo

Las tecnologías evolucionan, pero la pasión por construir soluciones sólidas y bien hechas se mantiene.

 Stack utilizado: Vue 3 · Vite · TypeScript · Pinia · Vitest
 Desarrollado por: Wilson Yesid Zambrano Robles
 Año: 2025

Este proyecto representa mi compromiso con la calidad, la mejora constante y las buenas prácticas