---
title: "Plantillas personalizadas para videoconferencias | plugNmeet"
description: "Cree una interfaz de videoconferencia personalizada con plantillas de plugNmeet. Diseñe la sala y las pantallas de acceso, y elija una plantilla por sala, enlace o grabación."
keywords: [plantillas de plugNmeet, plantilla de videoconferencia personalizada, interfaz de videoconferencia de marca blanca, interfaz de reunión personalizada, pantalla de acceso personalizada]
sidebar_position: 3.5
sidebar_label: Plantillas
---

# Plantillas personalizadas para videoconferencias

Adapte la interfaz de reuniones de plugNmeet a su producto: cree un diseño propio para la sala, diseñe una pantalla de acceso o de espera, o cambie la distribución de las funciones. Puede elegir una plantilla compilada en el cliente de plugNmeet por sala, enlace de acceso o grabación. El cliente de plugNmeet sigue gestionando las conexiones, los permisos y el comportamiento compartido de la sala.

Una plantilla personalizada es un módulo de presentación incluido en el cliente de plugNmeet. Use los bloques listos para componer una sala nueva o reemplace una sola pantalla y conserve el resto de la plantilla `default`. Añada una carpeta para la plantilla, vuelva a compilar el cliente y selecciónela donde la necesite.

:::caution[Se compilan en el cliente; no se cargan en tiempo de ejecución]
Las plantillas son código de confianza compilado en el cliente. No se pueden cargar plantillas en tiempo de ejecución ni hay un catálogo de plantillas: para añadir una, debe volver a compilar el cliente de plugNmeet. No hace falta recompilar para elegir entre las plantillas que ya están incluidas; consulte [Cómo elegir una plantilla](#elegir-una-plantilla).
:::

## Plantillas y personalización del diseño

| | Personalización del diseño | Plantilla |
| --- | --- | --- |
| Qué cambia | Colores, logotipo, fondo y CSS personalizado | Distribución, componentes, CSS y pantallas individuales |
| Cómo se aplica | En tiempo de ejecución mediante `config.js`, el parámetro URL `custom_design` o los valores predeterminados de la API | Se compila en el cliente |
| Cómo se elige | Por implementación o enlace de acceso | Por sala (API), enlace, usuario durante la sesión o grabación |

Ambas opciones se pueden combinar: `designCustomization` sigue funcionando con cualquier plantilla.

## Plantillas incluidas

| ID | Descripción | Pantallas personalizadas |
| --- | --- | --- |
| [`default`](https://github.com/mynaparrot/plugNmeet-client/tree/main/src/templates/default) | Interfaz estándar de plugNmeet y plantilla de respaldo automática para las pantallas que otra plantilla no proporciona. | Todas |
| [`media-room`](https://github.com/mynaparrot/plugNmeet-client/tree/main/src/templates/media-room) | Interfaz sencilla centrada en los medios: encabezado, escenario (cámaras, pantalla compartida y participantes activos), paneles de chat y participantes, y una barra compacta de controles. Solo cambia la sala; las pantallas previas a la entrada usan `default`. | Ninguna |
| [`stage`](https://github.com/mynaparrot/plugNmeet-client/tree/main/src/templates/stage) | Interfaz de presentación con una consola de controles inferior y pantallas propias de carga, error, acceso y espera. La pantalla de clave E2EE usa la de `default`. | Carga, error, acceso y espera |

Consulte en [GitHub el código de las plantillas incluidas y del SDK](https://github.com/mynaparrot/plugNmeet-client/tree/main/src/templates) para ver cómo se construyen antes de crear la suya.

<figure>
  <img src="/img/templates/default_template_room.webp" alt="La plantilla default con la interfaz estándar de una sala de reuniones" />
  <figcaption>Default — la sala de reuniones estándar de plugNmeet.</figcaption>
</figure>

<figure>
  <img src="/img/templates/media-room_template_room.webp" alt="La plantilla media-room con cámaras, chat, participantes y una barra compacta de controles" />
  <figcaption>Media Room — una sala centrada en los medios, con paneles de chat y participantes.</figcaption>
</figure>

<figure>
  <img src="/img/templates/stage_template_room.webp" alt="La plantilla stage con una sala de presentación y una consola de controles inferior" />
  <figcaption>Stage — una sala de presentación con su propia consola de controles inferior.</figcaption>
</figure>

Pruebe una plantilla incluida añadiendo el parámetro `template` al enlace de acceso, por ejemplo `?access_token=<TOKEN>&template=stage`. Consulte [Unirse a una sala](/docs/api/room/join#plantilla) para más información sobre el enlace.

## Elegir una plantilla

No hace falta recompilar para elegir entre las plantillas incluidas en el cliente. Puede especificar el ID en varios lugares:

- **Por sala (API):** indique `template_id` en [`template_features`](/docs/api/room/create#características-de-plantillas) al crear la sala.
- **En el enlace de acceso:** añada `?template=<id>` a la URL de la reunión.
- **Para toda la implementación:** establezca `defaultTemplate: '<id>'` en `config.js` (`window.plugNmeetConfig`).
- **Durante la sesión:** cada participante puede elegir su plantilla en **Configuración de la sala → Aplicación**. Los administradores también pueden sincronizar su selección para aplicarla a toda la sala.

### Cómo se determina la plantilla

Se utiliza el primer ID válido. Los ID desconocidos se omiten y, como último recurso, se usa `default`; un ID incorrecto no deja la pantalla en blanco.

| Pantalla | Orden de selección |
| --- | --- |
| Sala (participante normal) | Selección durante la sesión (plantilla de la sala, elección del usuario o sincronización del administrador) → `?template=` → `defaultTemplate` → `default` |
| Pantallas previas a la entrada (carga, error, clave E2EE, acceso y espera) | `?template=` → `defaultTemplate` → `default` |
| Bot de grabación o RTMP | Las pantallas previas a la entrada siempre usan `default`; la sala usa `?template=` → `template_id` de grabación → `defaultTemplate` → `default` |

### Fijar una plantilla para la sala

`template_features` permite controlar si los participantes pueden cambiar de plantilla durante la sesión:

- `disable_runtime_change: true`: nadie puede cambiarla. Se ocultan el selector y la opción de sincronización del administrador, y el servidor de plugNmeet rechaza las actualizaciones de plantilla durante la sesión.
- `lock_for_users: true`: los participantes no pueden elegir su propia plantilla, pero los administradores sí pueden elegir una y sincronizarla para todos.

Ambos valores son `false` de forma predeterminada. Así, los participantes pueden cambiar su propia vista y solo la sincronización de un administrador cambia la plantilla para toda la sala.

## Usar una plantilla para grabar

Las grabaciones a pantalla completa y las transmisiones RTMP pueden usar una plantilla propia mediante `template_id` en [`recorder_bot_options`](/docs/api/room/create#opciones-del-bot-grabador), independiente de la plantilla que ven los participantes.

## Crear una plantilla propia

Trabaje en `src/templates/` del [código fuente del cliente de plugNmeet en GitHub](https://github.com/mynaparrot/plugNmeet-client/tree/main/src/templates). El registro detecta automáticamente cada carpeta con un archivo `index.ts`: añada la carpeta y vuelva a compilar; no necesita registrarla en otro lugar.

### 1. Definir la plantilla

`Room` es obligatorio. Las demás pantallas son opcionales; si no define una, se usa la pantalla correspondiente de la plantilla `default`.

```ts
// src/templates/acme/index.ts
import { lazy } from 'react';
import { defineTemplate } from '../sdk';

export default defineTemplate({
  id: 'acme', // ID único y estable para la API, la URL y la configuración
  name: 'Acme',
  Room: lazy(() => import('./Room')),
  Landing: lazy(() => import('./screens/Landing')), // opcional
});
```

### 2. Componer la sala con bloques del SDK

Cada bloque comprueba por sí mismo las funciones habilitadas, los permisos y las restricciones, y no se muestra si no corresponde. La plantilla decide dónde colocar los bloques. Por ejemplo, una sala sencilla centrada en video:

```tsx
// src/templates/acme/Room.tsx
import { Chat, Participants, ScreenShare, Webcams } from '../sdk';
import { ChatIcon, LeaveButton, MicIcon, ParticipantsIcon, WebcamIcon } from '../sdk/controls';
import './style.css';

export default function Room() {
  return (
    <main className="acme-room">
      <section className="acme-stage">
        <Webcams mode="grid" />
        <ScreenShare />
      </section>
      <Participants />
      <Chat />
      <footer className="acme-controls">
        <MicIcon />
        <WebcamIcon />
        <ChatIcon />
        <ParticipantsIcon />
        <LeaveButton />
      </footer>
    </main>
  );
}
```

Otros bloques disponibles incluyen `ActiveSpeakers`, `Whiteboard`, `SharedNotepad`, `ExternalMediaPlayer`, `ExternalLink`, `Transcription`, `InsightsAiChat`, `Polls` y `BreakoutRooms`. También hay bloques de encabezado como `Logo`, `RoomTitle` y `ConnectionStatus`, y un `DefaultStage` listo para usar si solo quiere cambiar el encabezado o el pie de página. Puede reutilizar componentes de otras plantillas; la plantilla `stage`, por ejemplo, reutiliza el encabezado de `default`.

Para mostrar elementos de forma condicional en su interfaz, consulte el estado que usan los bloques:

```tsx
const whiteboard = useBlockState('whiteboard');
if (!whiteboard.allowed) return null;
```

`useBlockState(id)` devuelve `{ allowed, active, isLocked? }`. Es preferible mostrar los controles bloqueados como deshabilitados en vez de ocultarlos, para que los usuarios sepan qué funciones puede habilitar un moderador.

### 3. Reemplazar una pantalla (opcional)

Puede reemplazar pantallas sin volver a implementar la lógica para unirse. El SDK expone los mismos controladores que usan las pantallas de `default`:

- `useLandingController()` y `useDeviceSetupController()`: selección de dispositivos, acciones para unirse o hacerlo solo como oyente y estado de las restricciones.
- `useWaitingRoomController()`: mensaje de espera y estado de la cola.
- `useE2EEKeyController()`: envío y validación de la clave E2EE.

La plantilla `stage` es un ejemplo funcional: sus pantallas de acceso y espera se crean con estos controladores y componentes compartidos como `DevicePanel` y `QueuePanel` de `sdk/landing`. Puede adaptar esas pantallas sin reimplementar el flujo para unirse, las reglas de acceso, la aprobación de la sala de espera ni la selección de dispositivos.

Estas capturas muestran cómo una plantilla puede reemplazar solo la pantalla de acceso y conservar el mismo flujo principal:

<figure>
  <img src="/img/templates/default_template_landing.webp" alt="Pantalla de acceso de la plantilla default con la configuración de dispositivos" />
  <figcaption>Default — la pantalla de acceso estándar, también utilizada por la plantilla media-room.</figcaption>
</figure>

<figure>
  <img src="/img/templates/stage_template_landing.webp" alt="Pantalla de acceso personalizada de stage con un diseño de presentación propio" />
  <figcaption>Stage — una pantalla de acceso personalizada que conserva el flujo principal de dispositivos y entrada.</figcaption>
</figure>

### 4. Aplicar estilos

Importe el CSS desde la plantilla y delimite todas las reglas con su ID. El cliente de plugNmeet establece `data-template="<id-efectivo>"` en `<html>`, incluso para los cuadros de diálogo que se muestran en portales. El CSS de las plantillas usa la capa `template`, por lo que las utilidades de Tailwind conservan un orden predecible:

```css
@layer template {
  [data-template='acme'] {
    .acme-room {
      display: flex;
      flex-direction: column;
      height: 100%;
    }
  }
}
```

### API del SDK

Importe solo desde el SDK o desde archivos dentro de `src/templates/` (incluidas otras plantillas). No importe directamente componentes internos del cliente (`components`, `store`, `helpers`, etc.): el SDK es la interfaz estable para las plantillas.

| Importación | Contenido |
| --- | --- |
| `../sdk` | Bloques del escenario, paneles y encabezado; `useBlockState`, `useTemplate`, acciones (`openPanel`, `closePanel`, `openDialog`, `switchTemplate`, `updateRoomTemplate`, `setWhiteboardActive`, entre otras) y controladores de acceso |
| `../sdk/controls` | Controles con iconos (`MicIcon`, `WebcamIcon`, `LeaveButton`, entre otros) |
| `../sdk/landing` | `DevicePanel`, `QueuePanel`, `JoinModal` y componentes relacionados |
| `../sdk/ui` | Componentes de interfaz compartidos (modal, menú desplegable, pestañas, información sobre herramientas, etc.) |
| `../sdk/unstable` | Acceso de bajo nivel al estado, la API y las conexiones LiveKit/NATS. Solo para plantillas de confianza: usted se encarga de la limpieza, las reconexiones y de evitar suscripciones duplicadas. El servidor de plugNmeet y LiveKit siguen siendo la autoridad de seguridad. |

### Recomendaciones para crear plantillas

- Asegúrese de que los componentes toleren el desmontaje y el montaje: el cambio de plantilla es inmediato y no recarga la página. Mantenga fuera de la plantilla el estado que debe conservarse y limpie los eventos o suscripciones que cree.
- Mantenga siempre una forma de salir de la reunión y añada `aria-label` a los controles que solo muestran un icono.
- Los bloques de funciones deshabilitadas no se muestran. Evite dejar espacios vacíos en la distribución.
- Pruebe la plantilla en escritorio, tableta y móvil, en orientación vertical y horizontal, con temas claro y oscuro, y con idiomas RTL. El diseño adaptable es responsabilidad de cada plantilla.
- Ejecute `pnpm test`, `pnpm lint` y `pnpm build` desde la raíz del código fuente del cliente de plugNmeet.

Si una plantilla no se puede cargar o falla al mostrarse, el cliente de plugNmeet usa automáticamente la plantilla `default` para esa pantalla y mantiene la conexión. Esta protección no sustituye las pruebas antes de publicar.
