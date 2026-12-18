# Desarrollo

Todo lo necesario para trabajar en el portafolio 2D: tecnologías, instalación,
scripts, publicación y seguridad.

## Tecnologías

| Área | Herramientas |
|---|---|
| Interfaz | React 19, Vite 8, React Router 7 |
| Estilos | styled-components y CSS por página |
| Idiomas | i18next (español e inglés) |
| Animación | GSAP y humo en CSS, respetando `prefers-reduced-motion` |
| Formulario | EmailJS, reCAPTCHA v2 y SweetAlert2 |
| Calidad | TypeScript, ESLint y Vitest |
| Runtime y gestor | Node.js 24 (`.nvmrc`) y pnpm 10.34.5 (`packageManager`) |
| Publicación | GitHub Pages con GitHub Actions |

No hay backend ni base de datos: los proyectos viven en `src/data/projects.js`
y los textos en `src/translations/{es,en}/`.

## Instalación

```bash
git clone git@github.com:milagros-marquina-jumi/portafolio-jumi-2d.git
cd portafolio-jumi-2d
corepack enable
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev
```

El sitio queda en `http://localhost:5173/portafolio-jumi-2d/`. La ruta base
viene de `base` en `vite.config.ts` y tiene que coincidir con el nombre del
repositorio, o todos los assets dan 404.

**`--ignore-scripts` no es opcional.** Un `preinstall` o un `postinstall` de una
dependencia comprometida se ejecutaría al instalar, con acceso a la red y sin
que nadie lo lea; ese fue el vector del incidente del 2026-09-01. `CI=true`
**no** lo reemplaza.

Una vez por clon, el hook local y la firma de los commits:

```bash
git config core.hooksPath .githooks
git config --local user.name  "Tu Nombre"
git config --local user.email "tu@correo"
git config --local --add security.allowedEmail "tu@correo"
git config --local gpg.format ssh
git config --local user.signingkey "<ruta a tu clave pública SSH>"
git config --local commit.gpgsign true
```

El correo tiene que estar en `.github/autores-permitidos.txt`, que es lo que
valida el CI.

## Scripts

| Comando | Qué hace |
|---|---|
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | `tsc -b` y compilación de producción en `dist/` |
| `pnpm lint` | ESLint sobre todo el proyecto |
| `pnpm test` | Vitest |
| `pnpm preview` | Sirve `dist/` en local |

No hay `deploy`: publicar es automático.

## Ramas y publicación

```
feature/mila  ->  develop  ->  master  ->  GitHub Pages
```

Cada push a `master` dispara `.github/workflows/deploy.yml`, que instala, pasa
el lint, compila y publica `dist/` en
`https://milagros-marquina-jumi.github.io/portafolio-jumi-2d/`. El entorno
`github-pages` publica desde `master`. En su configuración (Settings,
Environments) aparece además una regla para `main`, que GitHub añade por
defecto al activar Pages: el repositorio no tiene esa rama y la regla se puede
quitar. `public/404.html`
reescribe las rutas profundas para que la SPA funcione en Pages.

`master` y `develop` están protegidas por el ruleset *Protección de master y
develop*: no se pueden borrar ni reescribir con push forzado, todo cambio entra
por pull request y tienen que pasar los checks `Compilar y revisar el codigo` y
`Escanear configuraciones y assets`. Los pull requests hacia `master` solo se
aceptan desde `develop` (`check-origen.sh`). La firma de los commits la exige el
hook local, no el ruleset.

## Seguridad

Los controles de
[mimotech-security](https://github.com/mimotech-projects/mimotech-security)
están **vendorizados** en `.github/`, porque el repositorio vive en una cuenta
personal y no puede invocar la Action privada de la organización.
`.github/motor-version.txt` anota de qué versión vienen; no se actualizan solos.

| Workflow | Qué vigila |
|---|---|
| `security-integrity.yml` (`Escanear configuraciones y assets`) | Malware, archivos prohibidos, identidades, bits de ejecución y un solo gestor sin scripts de instalación |
| `build.yml` (`Compilar y revisar el codigo`) | Que el proyecto instale, compile, pase el lint y las pruebas |

El hook `pre-commit` repite las mismas comprobaciones antes de cada commit.
Dependabot revisa las dependencias una vez al mes (día 28) contra `develop`, y
`pnpm.overrides` fija versiones corregidas de dependencias indirectas.

La *site key* de reCAPTCHA y los identificadores de EmailJS están en el código
**a propósito**: son públicos por diseño. La *secret key* de reCAPTCHA vive solo
en el panel de EmailJS.
