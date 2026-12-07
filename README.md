# Taller de Incidentes de Git

Este repositorio contiene el material de las prácticas de **Despliegue de
Aplicaciones Web**.

- `ENUNCIADO.md` → los nueve incidentes y los tres exámenes.
- `inc-01` … `inc-09` → los ejecutables que preparan cada escenario.
- `mega-a`, `mega-b`, `mega-c` → los ejecutables de los exámenes.
- La rama `main` → el proyecto web con su historial, sus ramas y sus
  etiquetas. Es sobre la que vas a trabajar.

---

## 1. Montaje (se hace una vez)

Necesitas una cuenta de GitHub y un repositorio vacío llamado `mi-tienda`.

```bash
# Clona este repositorio
git clone https://github.com/raul-profesor/Ejercicios_troubleshooting_Git.git
cd Ejercicios_troubleshooting_Git
```

A partir de aquí tienes dos ramas:

- `main` → el proyecto web con su historial. **Es la que vas a usar.**
- `material` → este README, el enunciado y los ejecutables.

```bash
# Lee las instrucciones y el enunciado
git checkout material
```

Ahora convierte la rama `main` en tu repositorio de trabajo:

```bash
# 1. Publica la plantilla en tu repositorio
git checkout main
git remote set-url origin https://github.com/<tu-usuario>/mi-tienda.git
git push -u origin main

# 2. Crea en local las otras ramas y publicalas
git checkout feature-carrito
git push -u origin feature-carrito
git checkout hotfix-logo
git push -u origin hotfix-logo

# 3. Vuelve a main y publica las etiquetas
git checkout main
git push origin --tags
```

Comprueba que ha ido bien:

```bash
git branch -a
git tag
git log --oneline --graph --all
```

Deberías ver las ramas `main`, `feature-carrito` y `hotfix-logo`, y las
etiquetas `v0.9.0` y `v1.0.0`.

!!!tip "Si algo falla"
    Si `git push` te pide credenciales, es la primera vez: usa tu usuario de
    GitHub y un **Personal Access Token** en vez de tu contraseña. GitHub ya
    no acepta contraseñas para estas operaciones.

---

## 2. Trabajar un incidente

Cada ejecutable deja el repositorio en el estado en el que se produce el
problema. Se ejecuta **desde dentro del repositorio**:

```bash
cd ~/Ejercicios_troubleshooting_Git
git checkout main
./inc-01
```

El ejecutable avisa cuando el escenario está preparado. A partir de ahí, el
repositorio está roto y te toca a ti.

!!!warning "Lee el enunciado antes de ejecutar"
    Cada ejecutable prepara un escenario concreto. Mira en `ENUNCIADO.md` el
    Incidente que te toca, porque el ejecutable no dice qué va a pasar:
    prepárate para el error que vas a ver.

!!!note "Repetir un escenario"
    Si un ejecutable deja el repositorio en un estado que ya no te sirve,
    puedes volver al punto de partida con:

    ```bash
    git fetch origin
    git reset --hard origin/main
    git clean -fd
    ```

    Los escenarios que tocan el remoto (2, 8 y los exámenes) dejan el estado
    también en tu repositorio de GitHub. Si necesitas volver atrás del todo,
    lo más sencillo es repetir el montaje desde el principio.

---

## 3. Entregar

Por cada incidente entrega, en un documento o en la pizarra:

1. **El diagnóstico**: qué está mal y con qué orden lo demuestras.
2. **La resolución**: las órdenes que has usado.
3. **La justificación**: por qué la solución rápida no vale aquí.

No hace falta que el repositorio quede limpio, pero sí que se entienda qué
has hecho y por qué.

---

## 4. Estructura del proyecto

```
mi-tienda/
├── index.html        Página principal
├── productos.html    Listado de productos
├── contacto.html     Formulario de contacto
├── carrito.html      Página del carrito
├── css/estilos.css   Estilos de la aplicación
├── js/app.js         Lógica del catálogo
└── README.md         Documentación del sitio
```

El historial, las ramas y las etiquetas son reales: puedes navegar por ellos
como en cualquier proyecto.
