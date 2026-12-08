# AGENTS.md — react-adv

React avanzado: lazy loading, patrones de componentes y formularios (Formik/Yup).

## Stack

- React 19.2.5
- Vite 8.0.8
- TypeScript 6.0.2
- React Router 7.14.0
- Yup 1.7.1
- Vitest 4.1.4
- Formik 2.4.9

## Comandos

Gestor de paquetes: `pnpm`.

| Comando | Ejecuta |
|---|---|
| `pnpm run dev` | `vite` |
| `pnpm run build` | `tsc -b && vite build` |
| `pnpm run preview` | `vite preview` |
| `pnpm test` | `vitest` |
| `pnpm run test:ui` | `vitest --ui` |
| `pnpm run coverage` | `vitest run --coverage` |

## Estructura

| Ruta | Contenido |
|---|---|
| `src/01-lazyload/` | Páginas lazy |
| `src/02-component-patterns/` | Compound components |
| `src/03-forms/` | Formik, Yup, formularios dinámicos desde JSON |
| `src/routes/` | Definición y navegación |

## Arquitectura

- `routes.ts` es la fuente de rutas y menú.

## Convenciones

- Página nueva: agregar a `routes.ts`.
- Tests con Vitest + Testing Library.

Más detalle en [README.md](./README.md).
