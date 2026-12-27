# Gamseed MCP

[日本語](README.md) | [English](README.en.md) | [简体中文](README.zh-CN.md) | [한국어](README.ko.md) | Español

**Encuentra y juega** juegos de navegador dentro de tu chat con IA, y **crea y publica** los tuyos. Todo viene en este único plugin.
[Gamseed](https://gamseed.store) es un lugar para compartir ideas de juegos en forma jugable.

Funciona con Claude y con otras aplicaciones de LLM compatibles con MCP, una forma común de conectar herramientas a las aplicaciones de IA. Este repositorio contiene los datos de conexión, un plugin para Claude y plantillas de juegos que puedes modificar.

## Juega ahora

No necesitas cuenta ni iniciar sesión. Pega esta línea en la aplicación de IA que uses (Claude, ChatGPT, Codex, Cursor y otras).

```
Lee https://gamseed.store/agent-setup/prompt.md y sigue sus instrucciones para que pueda jugar a los juegos de Gamseed.
```

La IA lee las [instrucciones](https://gamseed.store/agent-setup/prompt.md) y te guía desde la conexión. Cuando esté conectada, pide:

> Búscame un juego corto en Gamseed.

Las aplicaciones que pueden mostrar una pantalla en el chat te dejan jugar ahí mismo. En las demás, o con juegos que no funcionan dentro del chat, recibes un enlace para jugar en el navegador. Las partidas no se guardan en el chat. Para otras aplicaciones, mira [cómo conectar](#cómo-conectar).

## Tu primer juego en 3 pasos

1. **Prepárate** (solo la primera vez): inicia sesión en el [panel de desarrollo](https://gamseed.store/studio), acepta los términos y crea allí tu primer juego. No hace falta código de invitación. Se te pedirá registrar una aplicación de autenticación después de publicar tu primer juego. Por ahora, el panel solo está en japonés.
2. **Conecta**: añade Gamseed a la aplicación de IA que uses ([cómo conectar](#cómo-conectar)).
3. **Pide**: envía este mensaje.

   > Crea mi primer juego para Gamseed.

Puedes empezar a crear el juego antes de terminar el paso 1.

## Plantillas de juegos

Cada una es un solo archivo, se juega solo con toques e incluye guardado y textos en japonés e inglés. Descárgala y ábrela en el navegador para jugar tal cual. Dale el archivo a tu IA y pídele que lo modifique.

| Plantilla | El juego |
|---|---|
| [Esquivar](templates/dodge/index.html) | Muévete con el dedo y sobrevive 30 segundos |
| [Precisión](templates/timing/index.html) | Detén la aguja dentro de la zona verde |
| [Puzle](templates/puzzle/index.html) | Apaga todas las luces; cada toque también cambia las vecinas |

## Cómo conectar

Pega esta línea y la IA te guiará desde la conexión.

```
Lee https://gamseed.store/agent-setup/prompt.md y sigue sus instrucciones para que pueda crear y publicar un juego en Gamseed.
```

Para configurarlo tú, usa estos valores. Los valores son los mismos en todas las aplicaciones. Esta única conexión sirve para jugar y para publicar.

| Campo | Valor |
|---|---|
| Nombre | `gamseed` |
| Tipo | Servidor MCP remoto (Streamable HTTP) |
| URL | `https://api.gamseed.store/mcp` |
| Autenticación | Ninguna para jugar. OAuth para publicar (inicias sesión en Gamseed en el navegador) |

La conexión anterior `gamseed-play` (solo para jugar) sigue funcionando. Cuando añadas `gamseed`, puedes eliminarla.

La primera vez que publiques se te pedirá iniciar sesión y se abrirá el navegador. Inicia sesión en Gamseed, introduce el código de tu aplicación de autenticación si te lo pide y pulsa 「許可する」 (Permitir). **Permítelo solo si tú iniciaste la conexión.** Si esta página se abrió con un enlace que te envió otra persona, ciérrala.

### Claude Code

Pega esto tal cual y Claude instalará el plugin. Incluye la conexión `gamseed`, las skills, las plantillas y la comprobación previa.

```
Ejecuta estos dos comandos en orden para instalar el plugin de Gamseed.
claude plugin marketplace add kiika848/gamseed-mcp
claude plugin install gamseed@gamseed
```

Después vuelve a abrir Claude Code. Para jugar no necesitas nada más. Para crear y publicar, abre `/mcp`, elige `gamseed` e inicia sesión.

### claude.ai

En un navegador de ordenador con la sesión de claude.ai iniciada, pulsa [Añadir Gamseed](https://gamseed.store/agent-setup/claude). Se abre la pantalla para añadir con el nombre y la URL ya puestos. Compruébalos y pulsa Añadir.

Para jugar no necesitas nada más. Cuando pidas publicar, aparecerá un botón Conectar en el chat; púlsalo e inicia sesión.

Si el nombre y la URL están vacíos, copia el enlace y pégalo en la barra de direcciones. Si tampoco funciona, ve a [Conectores](https://claude.ai/customize/connectors), elige Añadir y luego Añadir conector personalizado, e introduce el nombre y la URL de la tabla de arriba.

El plan Free permite un solo conector personalizado. Para usar también las skills y las plantillas, añade este repositorio como marketplace en la [página de plugins](https://claude.ai/customize/plugins).

### Otras aplicaciones de LLM

Puede conectarse cualquier aplicación que permita añadir un servidor MCP remoto. Es posible que algunas aplicaciones o planes no lo permitan.

1. En los ajustes de la aplicación, añade un servidor MCP (conector) con los valores de la tabla de arriba. Los nombres de los menús cambian en cada aplicación; si tienes dudas, pregúntale a la propia IA: «¿Cómo añado un servidor MCP a esta aplicación?».
2. Para jugar, ya has terminado. Para crear y publicar, abre 「Claude との接続」 (Conexiones) en el [panel de desarrollo](https://gamseed.store/studio). Allí también aparecen las aplicaciones que no son Claude.
3. Comprueba el nombre y el proveedor de la aplicación y pulsa 「使えるようにする」 (Habilitar). Hasta entonces, las herramientas no funcionan. Si no reconoces una aplicación, elimina su conexión.

El paso 3 evita que una aplicación que se haga pasar por ti cambie tus juegos.

## Qué pedir

> Búscame en Gamseed un puzle de unos tres minutos.

> Crea un juego de esquivar de 30 segundos y publícalo en Gamseed.

> Sube este juego HTML a Gamseed y dame un enlace de prueba.

> El nivel 2 de ese juego era demasiado difícil. Corrígelo y vuelve a subirlo.

> Haz privado «Tap Counter» por ahora.

Si solo quieres ver cómo se usa el SDK, mira el pequeño ejemplo [examples/tap-counter](examples/tap-counter/index.html).

## Comprobación previa

Encuentra, antes de subir el juego, lo que no pasaría las comprobaciones automáticas (falta el SDK, archivos externos, nombres incorrectos, etc.). Necesita Node 18 o posterior y no envía nada. Con el plugin de Claude Code, la IA la ejecuta por ti. Sus mensajes están en japonés.

```
node skills/publish-game/scripts/check-game.mjs path/to/game
```

## Qué se puede hacer y qué no

| Puedes pedirle a la IA | Se hace en el panel de desarrollo de Gamseed |
|---|---|
| Encontrar y jugar juegos públicos | Conservar tus partidas (juega en el navegador) |
| Crear un juego, subirlo y publicarlo | Cambiar la versión de un juego público (requiere el código de 6 dígitos de tu aplicación de autenticación) |
| Subir juegos con imágenes y audio, y exportaciones web de Unity o Godot (solo donde haya terminal y Node) | Ver por qué una versión no pasó las comprobaciones automáticas |
| Añadir imágenes y un tráiler | Editar el contenido de un juego privado |
| Rellenar los textos de la tienda, la declaración de uso de IA, la clasificación por edad y si se puede jugar solo con toques | Crear un estudio o eliminar una conexión |
| Hacer privado un juego público y volver a publicar uno que hiciste privado (solo propietarios y administradores) | Habilitar aplicaciones que no son Claude |
| Eliminar un borrador que nunca se ha publicado (solo propietarios y administradores; no se puede deshacer) | Ver el registro de lo que la IA ha publicado, eliminado, etc., en «最近の操作» (acciones recientes) |

**Al confirmar una versión, se publica en cuanto pasa las comprobaciones automáticas.** La IA tiene instrucciones de preguntarte antes de confirmar una versión, hacer privado un juego, volver a publicarlo o eliminar un borrador, pero no se garantiza que siempre lo haga. Los juegos detenidos por los operadores de Gamseed no se pueden volver a publicar. Los juegos que alguna vez fueron públicos no se pueden eliminar.

## Desconectar

Elimina la conexión en 「Claude との接続」 (Conexiones), en el [panel de desarrollo](https://gamseed.store/studio). Cerrar sesión en Gamseed no desconecta la aplicación.

## Ayuda

Las causas y soluciones más comunes están en la [lista de solución de problemas](skills/publish-game/references/troubleshooting.md) (en japonés).

Si no se resuelve, abre un [issue](https://github.com/kiika848/gamseed-mcp/issues) e indica qué aplicación usas. No publiques tokens, códigos de verificación ni direcciones de correo.

## Condiciones y licencia

- Los juegos que subes se rigen por los [Términos](https://gamseed.store/terms), las [Normas de contenido](https://gamseed.store/guidelines) y la [Política de privacidad](https://gamseed.store/privacy) de Gamseed.
- El contenido de este repositorio tiene [licencia MIT](LICENSE). El servicio Gamseed en sí no está incluido.
