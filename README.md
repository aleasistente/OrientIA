# OrientIA - Despregamento en botx0

Esta é unha versión conteinerizada da aplicación web para os orientadores educativos.
Utiliza **Nginx** lixeiro para servir os ficheiros estáticos no porto 8080.

## Instrucións para o Servidor (`botx0`)

Unha vez que fagas `git clone` ou `git pull` deste proxecto no servidor `botx0`, segue estes pasos para levantar a aplicación:

1. **Entra no cartafol do proxecto**:
   ```bash
   cd OrientIA
   ```

2. **Levanta o contedor en segundo plano (detached)**:
   ```bash
   docker-compose up -d
   ```

3. **Acceso á aplicación**:
   Abre calquera navegador nos ordenadores da túa casa e escribe a IP do teu servidor `botx0` máis o porto 8080.
   Exemplo:
   ```text
   http://<IP_DE_BOTX0>:8080
   ```

## Mantemento

- Para deter o servidor:
  ```bash
  docker-compose down
  ```

- Para ver os logs se hai algún erro:
  ```bash
  docker-compose logs -f
  ```
