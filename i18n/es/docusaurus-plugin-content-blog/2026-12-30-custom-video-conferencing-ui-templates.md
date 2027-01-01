---
title: "Cree una interfaz de videoconferencia personalizada sin mantener un fork"
slug: custom-video-conferencing-ui-templates
authors: [jibon]
tags: [desarrollador, videoconferencia, personalización, código-abierto, autoalojado, marca-blanca]
description: "Descubra cómo las plantillas de plugNmeet permiten crear una interfaz de videoconferencia personalizada, elegir qué funciones aparecen y reutilizar la experiencia central de las reuniones."
keywords: ["interfaz de videoconferencia personalizada", "personalizar interfaz de videoconferencia", "plantillas de videoconferencia", "videoconferencia de marca blanca", "personalización de videoconferencia de código abierto", "interfaz de sala de reuniones", "plantillas plugNmeet"]
---

Una sala para una llamada individual y breve no necesita la misma interfaz que una clase colaborativa o un seminario web. Los equipos de desarrollo necesitan adaptar la experiencia a cada caso de uso, incluida la selección de las herramientas que aparecen durante la reunión.

Las plantillas de plugNmeet lo hacen posible. Puede crear una interfaz de videoconferencia personalizada mediante bloques de interfaz compatibles, mientras el cliente de plugNmeet sigue gestionando el comportamiento compartido de la sala, los permisos y las conexiones. Así puede adaptar la distribución y las funciones visibles sin tener que reconstruir esos flujos centrales por su cuenta.

<!--truncate-->

---

### El problema: una sola interfaz no sirve para todas las reuniones

Una interfaz de reuniones de propósito general debe adaptarse a muchos tipos de sesiones. Por eso puede incluir controles y paneles útiles en un taller, pero innecesarios en una llamada breve con un cliente. La imagen de marca por sí sola no resuelve este problema: cambiar los colores o el logotipo no modifica los componentes ni la estructura de la sala.

Una interfaz de videoconferencia personalizada debe permitir controlar tanto la presentación como su composición. Quizá necesite una sala centrada en las cámaras, un escenario diseñado para presentaciones o una pantalla de acceso con la identidad visual de su producto.

### La solución: componga la sala con las funciones que necesita

Una plantilla de plugNmeet es un módulo de presentación incluido en el cliente. Quien la desarrolla elige qué bloques del SDK utilizar y dónde mostrarlos. Entre los bloques disponibles se encuentran las cámaras, la pantalla compartida, el chat, la lista de participantes, la pizarra, las encuestas y la información del encabezado.

De este modo, seleccionar las funciones visibles pasa a formar parte del diseño. Una sala sencilla puede incluir las cámaras y los controles esenciales de llamada, sin añadir paneles de pizarra o encuestas. En cambio, una sala de formación puede incorporar esas herramientas de colaboración cuando sean pertinentes. La interfaz se adapta al propósito de la sesión en lugar de mostrar todas las herramientas posibles de forma predeterminada.

La plantilla integrada `default` presenta la sala estándar de plugNmeet y sirve como alternativa predeterminada para las pantallas que otra plantilla no proporciona.

<figure>
  <img src="/img/templates/default_template_room.webp" alt="Sala clásica de plugNmeet con videos de participantes y controles habituales de reunión" />
  <figcaption>Default — la sala clásica de reuniones de plugNmeet.</figcaption>
</figure>

La plantilla integrada `media-room` ofrece una composición más selectiva: organiza las cámaras, los participantes activos, la pantalla compartida, el chat y la lista de participantes alrededor de una barra de controles compacta, sin añadir los bloques de Pizarra ni Encuestas a la composición de la sala. Una plantilla propia puede ser aún más sencilla.

<figure>
  <img src="/img/templates/media-room_template_room.webp" alt="Plantilla media-room de plugNmeet con un escenario multimedia y una barra compacta de controles" />
  <figcaption>Media Room — una composición centrada en los medios, con paneles y una barra compacta de controles.</figcaption>
</figure>

La plantilla `stage` adopta un enfoque centrado en las presentaciones: incorpora su propia consola de controles inferior y una composición muy distinta de la sala estándar.

<figure>
  <img src="/img/templates/stage_template_room.webp" alt="Plantilla stage de plugNmeet con una sala para presentaciones y una consola de controles inferior" />
  <figcaption>Stage — una sala para presentaciones con su propia consola de controles inferior.</figcaption>
</figure>

### Cómo funciona: añada únicamente los bloques que utiliza su plantilla

Cree una carpeta en `src/templates/` y defina la plantilla. La pantalla de la sala es obligatoria; puede reemplazar otras pantallas, como las de acceso o espera, de forma independiente. Si no las reemplaza, se utiliza la pantalla correspondiente de `default`.

Las plantillas integradas también muestran cómo se pueden reutilizar las pantallas: `media-room` utiliza las pantallas previas de `default`, mientras que `stage` incluye pantallas propias de carga, error, acceso y espera. Estas capturas muestran la diferencia sin repetir la pantalla que comparten `default` y `media-room`.

<figure>
  <img src="/img/templates/default_template_landing.webp" alt="Pantalla de acceso predeterminada de plugNmeet para comprobar los dispositivos antes de entrar a una sala" />
  <figcaption>Pantalla de acceso de Default — también utilizada por Media Room.</figcaption>
</figure>

<figure>
  <img src="/img/templates/stage_template_landing.webp" alt="Pantalla de acceso personalizada de la plantilla stage antes de entrar a una reunión" />
  <figcaption>Pantalla de acceso de Stage — una experiencia propia antes de la reunión.</figcaption>
</figure>

```ts
// src/templates/focused-room/index.ts
import { lazy } from 'react';
import { defineTemplate } from '../sdk';

export default defineTemplate({
  id: 'focused-room',
  name: 'Focused Room',
  Room: lazy(() => import('./Room')),
});
```

El componente de la sala combina el bloque de cámaras con los controles necesarios para una llamada básica:

```tsx
// src/templates/focused-room/Room.tsx
import React from 'react';
import { Webcams } from '../sdk';
import { LeaveButton, MicIcon, WebcamIcon } from '../sdk/controls';

export default function Room() {
  return (
    <main className="focused-room">
      <section className="focused-room-video" aria-label="Video meeting">
        <Webcams mode="grid" />
      </section>
      <footer className="focused-room-controls" aria-label="Meeting controls">
        <MicIcon />
        <WebcamIcon />
        <LeaveButton />
      </footer>
    </main>
  );
}
```

Esta composición no incluye los bloques `Whiteboard`, `Polls` ni `Chat`. En una implementación real, añada estilos adaptables y pruebe la plantilla en computadoras y dispositivos móviles, con los modos claro y oscuro, y con idiomas que utilicen escritura RTL. La [guía para desarrolladores de plantillas](/docs/developer-guide/templates) explica con más detalle el SDK, las pantallas opcionales y las reglas de desarrollo.

### Mantenga separadas la visibilidad de las funciones y las autorizaciones

Quien desarrolla la plantilla decide cómo se presenta una función bloqueada: puede mantener visible un icono del SDK, pero deshabilitado; mostrar una explicación propia; presentar un control solo en el contexto pertinente; u omitirlo de una interfaz deliberadamente enfocada. El SDK ofrece controles como `WhiteboardIcon`, `PollsIcon`, `MicIcon` y `WebcamIcon`; también puede crear controles propios. Use `useBlockState()` para consultar `allowed`, `active` e `isLocked` en un control propio, y prefiera las acciones documentadas del SDK para las operaciones disponibles. Mantenga la configuración de la sala y los permisos del servidor como mecanismo para hacer cumplir las restricciones.

La visibilidad no equivale a autorización. Ocultar un botón u omitir un bloque de la plantilla no desactiva por sí solo una capacidad de la sala. Si una función no debe estar disponible para los participantes, configure también las opciones y los permisos de la sala mediante el servidor o la API. El servidor y LiveKit siguen siendo la autoridad de acceso. Consulte las [opciones de plantillas y funciones de la API Create Room](/docs/api/room/create) para configurar la sala.

#### La regla de imports es un límite, no un sandbox

Para los archivos de código fuente de las plantillas, las reglas de lint del cliente bloquean el alias `~` y determinadas importaciones directas de módulos internos como `components`, `helpers`, `store`, `engine`, `styles` y `assets`. Así se orientan las integraciones con el núcleo a través del SDK. Se trata de un límite arquitectónico para reducir el acoplamiento: protege la frontera de importaciones, pero no impone una distribución ni decide cómo se muestran los controles bloqueados. No es un sandbox. Las plantillas se compilan dentro del cliente; no se suben ni se cargan de forma remota, por lo que el modelo de despliegue presupone que quien las desarrolla es de confianza. `sdk/unstable` es una vía de escape explícita: quien la utilice se responsabiliza de la limpieza, las reconexiones y los riesgos de suscripciones duplicadas.

### Elija una plantilla para cada tipo de reunión

Las plantillas se compilan dentro del cliente de plugNmeet. Añadir una plantilla requiere volver a compilar el cliente, pero no es necesario hacerlo para seleccionar una de las plantillas que ya están incluidas. Puede elegirla desde la configuración de la sala, con un enlace de acceso como `?template=stage`, desde la configuración de la instalación o mediante las opciones de grabación.

Este enfoque resulta útil cuando una aplicación ofrece distintos modos de reunión: una llamada de soporte sencilla, una sala de aprendizaje interactiva o un evento centrado en una presentación. Cada modo puede utilizar una plantilla distinta y reutilizar el comportamiento central de las reuniones. Consulte [Cómo elegir una plantilla](/docs/developer-guide/templates) y la [API para unirse a una sala](/docs/api/room/join) para conocer las opciones y el orden de selección.

Las plantillas complementan la personalización del diseño, no la sustituyen. Use `designCustomization` para adaptar la identidad visual y las plantillas para reorganizar componentes, seleccionar bloques visibles o reemplazar pantallas concretas. La [guía de personalización del diseño](/docs/developer-guide/design-customisation) describe las opciones de marca. Para conocer las ventajas de una experiencia propia y personalizada, lea [Por qué su empresa necesita una solución de videoconferencia de marca blanca](/blog/why-your-business-needs-a-white-labeled-video-conferencing-solution).

### Cree la interfaz de reuniones que necesita su producto

Una sala bien diseñada no tiene que mostrar todas las funciones a todas las personas. Con las plantillas de plugNmeet, puede crear una interfaz de videoconferencia personalizada a partir de bloques reutilizables, ofrecer un conjunto de controles específico y conservar los flujos de reunión subyacentes del cliente.

Empiece con la [guía de plantillas](/docs/developer-guide/templates), explore los [ejemplos de plantillas del cliente en GitHub](https://github.com/mynaparrot/plugNmeet-client/tree/main/src/templates) y elija una composición adecuada para su producto. Incluya los bloques que necesitan sus usuarios, omita los que no necesitan y aplique las restricciones de capacidades en la configuración de la sala.