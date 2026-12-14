# Patrones de diseño

**Equipo:** GATITOS · **Versión:** 1.5

## 1. Resumen
| ID | Patrón | Categoría | Problema concreto | Elemento afectado |
|---|---|---|---|---|
| PD-01 | Strategy | comportamiento | Exportación tabular Excel/CSV | GenDocs |
| PD-02 | Adapter | estructural | Integración de correo y WhatsApp | GestorNotif / NotifAdp / INotifier |
| PD-03 | Facade | estructural | Exportación documental para gestoría | GestoriaFac / GenDocs / Storage |

Se seleccionan tres aplicaciones: una nueva y dos refinamientos de decisiones arquitectónicas existentes. No se fuerza un patrón creacional. El adaptador de pagos se conserva sin descomponer: los contratos de suscripción, cobro y consulta bancaria no son necesariamente intercambiables.
## 2. Documentación de cada aplicación
### PD-01 — Strategy: Exportación tabular Excel/CSV
**Contexto y trazabilidad:** GenDocs. CU-15, flujo alternativo A1 (exportación masiva a CSV); FR-59 (exportación de paquetes CSV, PDF y ZIP), relacionado con UR-41. El UR-15 también contempla exportar informes a CSV o PDF. Excel no se exige expresamente en los requisitos originales: se conserva porque ya aparece en el diagrama de secuencia CU-15 de Entrega 2. El patrón se limita a la exportación tabular Excel/CSV, no al PDF ni al ZIP.
**Problema de diseño:** GenDocs debe generar dos formatos a partir del mismo dataset. Una implementación directa con ramas que mezclen ambos algoritmos dificultaría su evolución.
**Intención y justificación:** Este patrón permite tener diferentes algoritmos para realizar una misma tarea y seleccionar cuál utilizar en tiempo de ejecución. Un ejemplo sería un navegador como Google Maps: al elegir una ruta a pie, en coche o en bicicleta, se utiliza el algoritmo correspondiente. En nuestro diseño, GenDocs selecciona una estrategia concreta según el formato solicitado (Excel o CSV) y la ejecuta mediante la interfaz común EstrategiaExportacion. Para cada petición se utiliza una estrategia, no las dos a la vez. Esto facilita probar cada exportador por separado y ampliar los formatos, respetando el principio abierto/cerrado; la selección del formato sigue siendo necesaria.
**Participantes:**
| Rol del patrón | Clase/interfaz concreta | Responsabilidad |
|---|---|---|
| Contexto | `GenDocs` | Selecciona estrategia y conserva el almacenamiento temporal. |
| Strategy | `EstrategiaExportacion` | Define exportar(dataset). |
| ConcreteStrategy | `ExportadorExcel` | Genera Excel. |
| ConcreteStrategy | `ExportadorCSV` | Genera CSV. |
**Estructura:** [Fuente PlantUML](../sources/PD-01_Strategy_Exportacion.puml).
![PD-01 — estructura](../diagrams/PD-01_Strategy_Exportacion.svg)
**Comportamiento:** El operativo solicita CSV. SrvFact obtiene el dataset y llama a GenDocs.generarExportacionTabular(dataset, formato). GenDocs selecciona ExportadorCSV, obtiene el FileStream y lo guarda temporalmente antes de devolverlo. Para Excel cambia únicamente la estrategia. El PDF individual sigue recuperándose de Storage.
**Consecuencias:** Mejora cohesión y pruebas; añade dos clases, una interfaz y selección. Un futuro formato JSON podría añadirse con otra estrategia y su registro, sin cambiar los exportadores existentes.
**Integración:** [Modelo de clases actualizado](../entrega2_updated/diagramas/diagrama_clases.puml). Casos CU-15: se conservan sus mensajes externos y su nivel de abstracción. Arquitectura y persistencia sin cambios.

### PD-02 — Adapter: Integración de correo y WhatsApp
**Contexto y trazabilidad:** GestorNotif / NotifAdp / INotifier. CU-20 (envío por Email y WhatsApp simulado, gestión de rebotes y fallos del proveedor); FR-12 (estado de entrega de emails y reintentos), FR-13 (recordatorios configurables) y FR-60 (consentimiento por canal). CU-19 (envío de prueba de plantillas) y CU-12 (notificaciones de facturas) son casos relacionados; CU-10 utiliza el componente de notificaciones en el diseño de Entrega 2. El adaptador no gestiona por sí mismo el consentimiento ni las reglas de recordatorio.
**Problema de diseño:** Los proveedores de correo y WhatsApp tienen contratos técnicos distintos. Acoplar sus SDK al gestor mezclaría reglas de recordatorio y detalles de transporte.
**Intención y justificación:** Este patrón permite conectar nuestro sistema con librerías o APIs externas sin que el gestor dependa directamente de sus métodos. Tenemos una interfaz común, AdaptadorCanal, que implementan EmailAdapter y WhatsAppAdapter. Cada clase traduce las llamadas de nuestro sistema a las que necesita su API. Si en un futuro actualizan la API de WhatsApp, podemos modificar WhatsAppAdapter sin tocar la interfaz común ni el gestor de notificaciones, siempre que se mantenga el contrato. Así reducimos el acoplamiento. Se conserva INotifier como contrato externo de NotifAdp y se facilita la prueba aislada de los adaptadores.
**Participantes:**
| Rol del patrón | Clase/interfaz concreta | Responsabilidad |
|---|---|---|
| Cliente externo | `GestorNotif` | Solicita el envío mediante INotifier. |
| Target externo | `INotifier` | Contrato del componente. |
| Client (cliente directo de los adaptadores) | `NotifAdp` | Selecciona canal y delega mediante AdaptadorCanal. |
| Target interno | `AdaptadorCanal` | Contrato común de transporte. |
| Adapter | `EmailAdapter / WhatsAppAdapter` | Traducen el mensaje a la API correspondiente. |
| Adaptee | `ProveedorEmail / ProveedorWhatsApp` | Servicios externos con contratos propios. |
**Estructura:** [Fuente PlantUML](../sources/PD-02_Adapter_Comunicaciones.puml).
![PD-02 — estructura](../diagrams/PD-02_Adapter_Comunicaciones.svg)
**Comportamiento:** En CU-20 GestorNotif comprueba que el recordatorio no esté pausado y solicita el envío asíncrono a NotifAdp. Este selecciona el adaptador según el canal del contacto y traduce el mensaje a la API externa. La actualización del contador y los estados de entrega permanece en el flujo existente.
**Consecuencias:** Reduce acoplamiento a proveedores; introduce clases y traducción de errores. Cambiar el proveedor de correo afectaría al adaptador correspondiente, no a las reglas de impago.
**Integración:** [Modelo de clases actualizado](../entrega2_updated/diagramas/diagrama_clases.puml). CU-20 como caso principal; CU-10 y CU-12 como usos del componente en Entrega 2: se conservan sus mensajes externos y su nivel de abstracción. Arquitectura y persistencia sin cambios.

### PD-03 — Facade: Exportación documental para gestoría
**Contexto y trazabilidad:** GestoriaFac / GenDocs / Storage. CU-22 (generación y descarga de paquetes para gestoría); CU-15, flujo alternativo A1 (solicitud de paquete ZIP). FR-59 (exportación de paquetes mensuales o trimestrales), relacionado con UR-41 y BR-21 (facilitar el trabajo de gestoría). FR-23 (procesamiento en segundo plano) y FR-61 (auditoría de exportaciones) son requisitos del flujo global, no responsabilidades nuevas de la fachada.
**Problema de diseño:** El acceso al paquete trimestral requiere coordinar generación y almacenamiento. Exponer estos detalles al punto de entrada acoplaría la API al subsistema documental.
**Intención y justificación:** Este patrón permite simplificar el acceso a un conjunto de operaciones de distintos componentes. Por ejemplo, en lugar de llamar a mA, mB y mC por separado, el cliente puede llamar a un único método operation() de la fachada, que coordina esas operaciones internamente. No es necesario que se ejecuten simultáneamente. En nuestro proyecto GestoriaFac ofrece exportarZIP y delega en GenDocs, que coordina la recuperación, compresión y almacenamiento de documentos. Así podemos cambiar los pasos internos o su orden cuando sus dependencias lo permitan, sin cambiar el contrato externo. Se concreta la fachada ya prevista en arquitectura sin añadir pasos artificiales.
**Participantes:**
| Rol del patrón | Clase/interfaz concreta | Responsabilidad |
|---|---|---|
| Client | `RBACGuard` | Autoriza y solicita el paquete. |
| Facade | `GestoriaFac` | Expone exportarZIP. |
| Subsystem | `GenDocs` | Empaqueta documentos. |
| Subsystem | `Storage` | Recupera PDFs y guarda ZIP. |
**Estructura:** [Fuente PlantUML](../sources/PD-03_Facade_Gestoria.puml).
![PD-03 — estructura](../diagrams/PD-03_Facade_Gestoria.svg)
**Comportamiento:** En CU-22 RBACGuard invoca exportarZIP(trimestre, anio). GestoriaFac delega en GenDocs.empaquetarMasivo; GenDocs solicita a Storage recuperar PDFs y guardar ZIP. El FileStream vuelve por la fachada.
**Consecuencias:** Simplifica el contrato externo y aísla cambios internos; añade una delegación y una frontera que mantener. Un cambio en la biblioteca de compresión no exigiría cambiar la API de gestoría.
**Integración:** [Modelo de clases actualizado](../entrega2_updated/diagramas/diagrama_clases.puml). Casos CU-22: se conservan sus mensajes externos y su nivel de abstracción. Arquitectura y persistencia sin cambios.

## 3. Evolución del diseño
| Artefacto anterior | Cambio | Motivo / patrón | Versión o enlace actualizado |
|---|---|---|---|
| Diagrama de clases | Clases técnicas integradas mediante dependencias con el dominio; entidades y asociaciones originales intactas | PD-01, PD-02, PD-03 | [Fuente](../entrega2_updated/diagramas/diagrama_clases.puml) · [SVG](../diagrams/diagrama_clases.svg) |
| Documentación de clases | Justificación y trazabilidad adicionales | PD-01, PD-02, PD-03 | [Actualización](../entrega2_updated/documentacion/diagrama_clases.md) |
| Arquitectura de componentes | Sin cambios estructurales; se conservan GenDocs, NotifAdp, INotifier y GestoriaFac | PD-01, PD-02, PD-03 | Entrega 2 |
| Diagramas de secuencia | Se conservan los mensajes externos de los CU afectados | PD-01, PD-02, PD-03 | Entrega 2 |
| Modelo de datos | Sin cambios: las clases técnicas no son entidades persistentes | PD-01, PD-02, PD-03 | Entrega 2 |

Los nombres de las clases técnicas nuevas y las operaciones de proveedores son decisiones de diseño propuestas, no contratos de SDK verificados. Los DTO y tipos de transporte se conservan como tipos de frontera; no se añaden tablas. No se han evaluado correcciones de Entrega 1 por no disponer de ellas.


**Integración del modelo global (v1.6):** `SrvFact` depende de `Factura` para consultar facturas y solicita la exportación a `GenDocs` (CU-15). `GestorNotif` depende de `Notificacion` y `Contacto` para gestionar envíos y utilizar los datos de contacto (CU-10, CU-12, CU-20). Son dependencias de uso, no asociaciones persistentes ni cambios de multiplicidad. La fachada queda integrada a través de `GenDocs`. Se mantienen los contratos entre componentes y las relaciones originales. Los fragmentos individuales muestran únicamente los participantes de cada patrón.

**Fuentes de trazabilidad:** `requisitos.pdf`, sección 4.1 (FR-12 y FR-13, p. 7; FR-23, p. 8; FR-59 a FR-61, p. 10), y `casos-uso-especificación.pdf` (CU-15, pp. 10–11; CU-19, p. 13; CU-20, pp. 13–14; CU-22, pp. 15–16), ambos de 23/10/2026. Se conserva Excel por su presencia en el modelo de secuencia de Entrega 2.
