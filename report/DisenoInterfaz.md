# Diseño de la interfaz gráfica

**Equipo:** FACTURBINEH · **Versión:** 1.0

## 1. Contexto de uso

La interfaz gráfica de **FACTURBINEH** da soporte a la gestión integral de facturación, clientes, cobros, aprobaciones e incidencias de la empresa **Turbineh**, actuando como una aplicación web interna totalmente independiente de BrainOS (**NFR-06**) y concebida para operar en entornos de escritorio, tableta y móvil mediante diseño web responsivo (**NFR-02**, **NFR-16**).

* **Actores principales en interfaz:**

  * **Usuario Operativo / Lector:** Gestiona clientes asignados, contactos, presupuestos, facturas puntuales, seguimiento de incidencias y solicitudes de excepción comercial (**UR-02**, **UR-09**, **UR-10**, **UR-11**, **UR-14**, **UR-15**, **UR-16**, **RB-02**).

  * **Administrador:** Además de la operativa anterior, administra usuarios y asignaciones, revisa duplicados y cambios de rango, concilia pagos manuales, gestiona aprobaciones, cierra periodos fiscales y consulta analíticas y paquetes de gestoría (**UR-03**, **UR-04**, **UR-07**, **UR-12**, **UR-16**).

  * **Superadministrador:** Dispone de acceso completo a configuración global crítica, umbrales de separación de funciones, auditoría inmutable del sistema y supervisión de copias de seguridad y salud del sistema (**FR-06**, **FR-33**, **FR-46**, **CU-23**, **CU-24**, **CU-26**).

* **Entorno y objetivos de uso:** Uso administrativo y operativo diario en navegadores modernos de escritorio y móviles (Chrome, Firefox, Edge, Safari) orientado a completar tareas habituales con el menor número de clics posible (**NFR-01**), garantizando aislamiento de permisos por rol/asignación en servidor (**NFR-08**) y ocultando trazas técnicas sensibles tras códigos de incidencia comprensibles (**FR-16**, **UR-08**).

## 2. Catálogo de pantallas

| ID | Pantalla | Actor | Caso(s) de uso | Objetivo |
| ----- | ----- | ----- | ----- | ----- |
| UI-01 | Inicio de Sesión | Usuario Operativo, Administrador, Superadministrador | CU-01, CU-02 | Autenticar al personal interno con correo corporativo y contraseña, o iniciar la recuperación de contraseña |
| UI-02 | Dashboard Principal | Usuario Operativo, Administrador, Superadministrador | CU-21 | Mostrar métricas financieras globales (según rol) y bandeja de trabajo diario con accesos directos filtrados |
| UI-03 | Listado y Alta de Clientes | Usuario Operativo, Administrador, Superadministrador | CU-05, CU-09 | Consultar el directorio de clientes asignados, registrar nuevas empresas con detección de duplicados y revisar posibles fusiones |
| UI-04 | Ficha Detallada de Cliente | Usuario Operativo, Administrador, Superadministrador | CU-04, CU-06, CU-07, CU-08, CU-10, CU-11 | Gestionar contactos y datos fiscales, visualizar la línea temporal de eventos, delegar asignaciones y tramitar pausas, bajas o excepciones |
| UI-05 | Facturación y Presupuestos | Usuario Operativo, Administrador, Superadministrador | CU-12, CU-13, CU-14, CU-15 | Consultar, filtrar y descargar facturas/presupuestos, emitir facturas puntuales, convertir presupuestos y generar rectificativas |
| UI-06 | Cobros y Conciliación Bancaria | Administrador, Superadministrador, Usuario Operativo | CU-16, CU-17 | Revisar cobros conciliados por webhook, vincular transferencias manuales, resolver discrepancias y tramitar condonaciones de deuda |
| UI-07 | Bandeja de Aprobaciones | Administrador, Superadministrador, Usuario Operativo | CU-10, CU-11, CU-14, CU-17 | Consultar solicitudes enviadas y resolver aprobaciones pendientes respetando la separación de funciones |
| UI-08 | Incidencias y Disputas | Usuario Operativo, Administrador, Superadministrador | CU-18 | Abrir tickets vinculados a clientes o facturas, pausar recordatorios de cobro, añadir menciones internas y registrar resoluciones |
| UI-09 | Informes, Gestoría y Auditoría | Administrador, Superadministrador | CU-22, CU-24 | Generar y exportar analíticas e informes trimestrales en CSV/ZIP y consultar el registro inmutable de auditoría |
| UI-10 | Administración y Configuración del Sistema | Administrador, Superadministrador | CU-03, CU-19, CU-23, CU-26 | Gestionar usuarios y roles, editar plantillas de notificación, ajustar parámetros globales y cerrar periodos fiscales |

## 3. Modelo de navegación

La navegación de **FACTURBINEH** se articula en torno a una vista pública de acceso (`UI-01`) y un espacio privado con barra lateral persistente (`UI-02` a `UI-10`), filtrando dinámicamente las opciones visibles y los accesos directos según el rol autenticado (**FR-06**, **NFR-08**).

| Origen | Acción / evento | Condición | Destino | Retorno / manejo de error |
| ----- | ----- | ----- | ----- | ----- |
| `UI-01` (Inicio de Sesión) | Pulsar «Iniciar Sesión» | Credenciales válidas y dominio corporativo autorizado (**CU-01**) | `UI-02` (Dashboard Principal) | Si fallan credenciales, expira token o hay bloqueo temporal (**FR-24**), permanece en `UI-01` con aviso neutro |
| `UI-02` (Dashboard Principal) | Selección en menú lateral o clic en KPI/bloque operativo | Sesión activa y permisos vigentes | `UI-03`, `UI-05`, `UI-06`, `UI-07`, `UI-08`, `UI-09` (Admin/Superadmin), `UI-10` (Admin/Superadmin) | Retorno inmediato a `UI-02` desde el menú lateral o logotipo; si se intenta forzar ruta sin permiso, redirige con aviso de acceso denegado (**NFR-08**) |
| `UI-03` (Listado y Alta de Clientes) | Seleccionar fila de cliente o confirmar «Alta de Cliente» | Sin duplicado de NIF/CIF (**CU-05**) | `UI-04` (Ficha Detallada de Cliente) | Cancelar alta guarda borrador automático (**CU-05 A1**) o vuelve al listado `UI-03`; NIF duplicado bloquea creación en `UI-03` |
| `UI-04` (Ficha Detallada de Cliente) | «Nueva factura puntual», «Abrir incidencia» o «Tramitar baja» | Datos fiscales completos para emitir (**FR-41**) | `UI-05`, `UI-08` o retorno a `UI-03` tras baja (**CU-08**) | Breadcrumb y botón «Volver a clientes» retornan a `UI-03`; si faltan datos fiscales bloquea activación en `UI-04` |
| `UI-05` (Facturación y Presupuestos) | «Registrar cobro», «Solicitar condonación» o «Abrir disputa» | Factura existente en estado válido | `UI-06` o `UI-08` | Cancelar asistente regresa a `UI-05`; intento de editar factura en trimestre cerrado bloquea edición y exige rectificativa (**CU-14 E1**) |
| `UI-06` (Cobros y Conciliación) | Enviar solicitud de condonación de deuda | Motivo obligatorio informado (**CU-17**) | `UI-07` (Bandeja de Aprobaciones) | Cancelar modal mantiene vista en `UI-06`; doble pago detectado detiene conciliación automática con alerta (**CU-16 E1**) |
| `UI-07` (Bandeja de Aprobaciones) | «Aprobar» o «Rechazar» solicitud pendiente | Aprobador distinto al solicitante cuando aplica umbral (**RB-05**) | Permanece en `UI-07` actualizado | Si el aprobador coincide con el solicitante por encima del umbral, bloquea confirmación en `UI-07` (**CU-11 A1**) |
| `UI-02` – `UI-10` (Cualquier vista privada) | Pulsar «Cerrar sesión», desactivación de cuenta (**FR-23**) o inactividad (**FR-22**) | Expiración de sesión o cierre manual | `UI-01` (Inicio de Sesión) | Invalida el token activo y exige nueva autenticación |

## 4. Especificación de pantallas

### UI-01 — Inicio de Sesión

* Actor(es): Usuario Operativo, Administrador, Superadministrador
* Requisitos y casos de uso: UR-01, FR-03, FR-22, FR-23, FR-24, NFR-07, CU-01, CU-02
* Acceso: Pantalla inicial de la aplicación web o tras cierre/expiración de sesión
* Objetivo: Autenticar al usuario corporativo o gestionar el restablecimiento seguro de contraseña

| Elemento de interfaz | Datos mostrados/introducidos | Acción o comportamiento | Validación / feedback |
| ----- | ----- | ----- | ----- |
| Campo `Correo corporativo` | Email interno del usuario | Entrada de texto obligatorio | Validación de formato de correo y dominio corporativo permitido (**CU-01 E3**) |
| Campo `Contraseña` | Clave secreta enmascarada | Entrada de texto con opción de mostrar/ocultar | Campo obligatorio; sin revelar cuál credencial falló si hay error (**CU-01 E1**) |
| Botón `Iniciar Sesión` | Credenciales introducidas | Envía autenticación al servidor y redirige a `UI-02` | Mensaje neutro ante fallo; retardo/aviso tras intentos repetidos (**FR-24**) |
| Enlace `¿Olvidaste tu contraseña?` | Correo corporativo para recuperación | Abre vista/modal de solicitud de enlace temporal (**CU-02**) | Mensaje neutro confirmando el envío si la cuenta existe (**CU-02 E2**) |

| Situación | Respuesta de la interfaz | Destino o recuperación |
| ----- | ----- | ----- |
| Éxito | Genera sesión autenticada y muestra panel inicial personalizado | Redirige a `UI-02` (Dashboard Principal) |
| Error relevante | Muestra alerta «Credenciales incorrectas» o aviso de bloqueo temporal / token caducado | Permanece en `UI-01` permitiendo reintentar o solicitar nuevo enlace |
| Cancelación, si procede | Al cancelar recuperación de contraseña limpia el formulario | Regresa al formulario de acceso en `UI-01` |

### UI-02 — Dashboard Principal

* Actor(es): Usuario Operativo, Administrador, Superadministrador
* Requisitos y casos de uso: UR-10, UR-11, UR-12, FR-04, FR-21, FR-29, FR-37, RB-01, RB-06, CU-21
* Acceso: Tras autenticación exitosa en `UI-01` o desde el menú lateral «Dashboard»
* Objetivo: Supervisar el estado operativo diario y los indicadores financieros consolidados según el rol

| Elemento de interfaz | Datos mostrados/introducidos | Acción o comportamiento | Validación / feedback |
| ----- | ----- | ----- | ----- |
| Tarjetas KPI financieras | Facturación del periodo, cobrado, pendiente, vencido, MRR y progreso de objetivo | Visibles solo para Admin/Superadmin; clic navega a listado filtrado en `UI-05` | Conversión informativa a moneda base manteniendo importe original (**FR-37**, **RB-03**) |
| Bandeja de trabajo diario | Facturas próximas a vencer, vencidas, cobros por conciliar, rebotes, aprobaciones e incidencias | Clic en cada bloque o fila abre la vista de gestión correspondiente | Filtrado automático por clientes asignados si el actor es Usuario Operativo (**RB-02**) |
| Acceso rápido `Favoritos y Recientes` | Listado breve de clientes marcados o consultados recientemente | Clic navega directamente a `UI-04` | Verifica permisos de acceso en servidor al abrir la ficha (**RB-01**, **NFR-08**) |
| Botón `Configurar Objetivos` | Objetivo mensual o anual de facturación/cobro | Disponible solo para Admin/Superadmin; guarda meta vigente del periodo | Conserva histórico de periodos anteriores sin sobrescribirlos (**FR-30**) |

| Situación | Respuesta de la interfaz | Destino o recuperación |
| ----- | ----- | ----- |
| Éxito | Carga métricas e indicadores actualizados con navegación directa a cada módulo | Permanece en `UI-02` o navega al módulo filtrado seleccionado |
| Error relevante | Si un Usuario Operativo intenta forzar métricas globales o hay error de carga, oculta datos restringidos o muestra código de incidencia | Mantiene vista operativa autorizada o permite recargar en `UI-02` |
| Cancelación, si procede | Al cancelar edición de objetivos descarta cambios sin guardar | Cierra modal y vuelve a `UI-02` |

### UI-03 — Listado y Alta de Clientes

* Actor(es): Usuario Operativo, Administrador, Superadministrador
* Requisitos y casos de uso: UR-09, FR-11, FR-17, FR-18, FR-19, CU-05, CU-09
* Acceso: Menú lateral «Clientes» desde `UI-02` o cualquier vista interna
* Objetivo: Consultar el catálogo de clientes, registrar nuevas empresas evitando duplicados y gestionar fusiones

| Elemento de interfaz | Datos mostrados/introducidos | Acción o comportamiento | Validación / feedback |
| ----- | ----- | ----- | ----- |
| Buscador y filtros de clientes | Razón social, NIF/CIF, estado comercial, sector, país y etiqueta | Filtra la tabla paginada de clientes accesibles | Muestra solo clientes asignados al Usuario Operativo o todos para Admin (**RB-02**) |
| Botón `Alta de Cliente` | Abre formulario guiado de registro empresarial | Solicita datos fiscales, parámetros comerciales, tarifa y contacto principal | Comprobación de duplicados en tiempo real por NIF, correo y nombre (**FR-17**) |
| Vista previa de prorrateo y check `No cobrar prorrateo` | Importe proporcional hasta fin de mes y tarifa seleccionada | Calcula automáticamente la primera cuota o difiere al día 1 del mes siguiente | Muestra desglose exacto antes de confirmar (**FR-11**, **CU-05 A2**) |
| Acceso `Detección de Duplicados` | Pares de fichas coincidentes (Admin/Superadmin) | Permite seleccionar ficha principal/secundaria o marcar «Duplicado Falso» | Prohibida fusión automática; muestra vista previa consolidada antes de confirmar (**CU-09**) |

| Situación | Respuesta de la interfaz | Destino o recuperación |
| ----- | ----- | ----- |
| Éxito | Crea el cliente (activo o pendiente de activación si faltan datos opcionales) o consolida fichas fusionadas | Navega a `UI-04` (Ficha Detallada del Cliente) |
| Error relevante | Bloquea alta ante NIF/CIF duplicado o avisa de datos fiscales faltantes para activar recurrencia | Mantiene el formulario abierto señalando el campo conflictivo en `UI-03` |
| Cancelación, si procede | Guarda borrador automático si el formulario quedó incompleto o descarta fusión | Regresa al listado principal en `UI-03` |

### UI-04 — Ficha Detallada de Cliente

* Actor(es): Usuario Operativo, Administrador, Superadministrador
* Requisitos y casos de uso: UR-03, UR-10, UR-14, UR-15, FR-13, FR-19, FR-20, FR-38 a FR-43, CU-04, CU-06, CU-07, CU-08, CU-10, CU-11
* Acceso: Selección de cliente desde `UI-02` o `UI-03`
* Objetivo: Administrar contactos, fiscalidad, asignaciones, suscripción y ciclo de vida completo de un cliente

| Elemento de interfaz | Datos mostrados/introducidos | Acción o comportamiento | Validación / feedback |
| ----- | ----- | ----- | ----- |
| Cabecera de estado y acciones de ciclo de vida | Razón social, estado comercial, favorito y botones (`Pausar`, `Reactivar`, `Baja Comercial`) | Cambia estado tras mostrar resumen de consecuencias sobre recurrencias y cobros (**FR-40**) | Avisa si existen facturas pendientes o datos fiscales incompletos (**FR-41**, **FR-42**) |
| Pestaña `Contactos y Fiscalidad` | Lista de contactos, canal autorizado (`Email`/`WhatsApp`), contacto principal y domicilio fiscal | Permite añadir, editar o desactivar contactos (borrado lógico) | Advierte si se intenta eliminar/desactivar el único contacto de facturación activo (**FR-43**) |
| Pestaña `Línea Temporal` | Eventos cronológicos de negocio (alta, cambios de tarifa, facturas, cobros, pausas, incidencias) | Vista consolidada de solo lectura del historial del cliente (**FR-20**, **A-04**) | Ordenación cronológica con autor y fecha de cada hito |
| Bloque `Asignación y Excepciones` | Responsable titular, delegación temporal (fechas) y solicitud de descuento/carencia | Admin asigna/delega (**CU-04**); Operativo solicita excepción comercial (**CU-11**) | Bloquea autoasignación por Operativo (**CU-04 E1**) y envía excepciones a `UI-07` |

| Situación | Respuesta de la interfaz | Destino o recuperación |
| ----- | ----- | ----- |
| Éxito | Actualiza ficha, contactos, estado o solicitud y añade registro en la línea temporal | Permanece en `UI-04` mostrando confirmación visual |
| Error relevante | Bloquea activación de recurrencia por falta de datos fiscales o deniega acción sin jerarquía | Mantiene `UI-04` indicando explícitamente los campos o permisos requeridos |
| Cancelación, si procede | Cancela edición de contacto, pausa o solicitud sin alterar el estado vigente | Permanece en `UI-04` |

### UI-05 — Facturación y Presupuestos

* Actor(es): Usuario Operativo, Administrador, Superadministrador
* Requisitos y casos de uso: UR-02, UR-13, FR-01, FR-02, FR-10, FR-12, FR-26, FR-27, FR-36, NFR-17, NFR-18, CU-12, CU-13, CU-14, CU-15
* Acceso: Menú lateral «Facturación» desde `UI-02` o acceso directo desde `UI-04`
* Objetivo: Consultar, filtrar, emitir, rectificar y exportar facturas oficiales y presupuestos

| Elemento de interfaz | Datos mostrados/introducidos | Acción o comportamiento | Validación / feedback |
| ----- | ----- | ----- | ----- |
| Barra de filtros y búsqueda inteligente | Cliente, rango de fechas, estado (`Borrador`, `Emitida`, `Pagada`, `Vencida`, `Condonada`, `Parcial`), moneda y país | Filtra el listado paginado de facturas y presupuestos | Respeta el ámbito de clientes asignados al usuario (**RB-02**) |
| Botón `Nueva Factura Puntual / Presupuesto` | Entidad emisora, cliente, moneda, proyecto/centro de coste y líneas de detalle | Calcula subtotales e impuestos en tiempo real y permite emitir o convertir presupuesto (**CU-13**) | Alerta de variación inusual de precio (**CU-13 E1**) y valida serie fiscal activa (**CU-13 E2**) |
| Acciones por documento (`Ver PDF`, `Rectificar`, `Exportar CSV/ZIP`) | Documento seleccionado o lote marcado | Descarga PDF oficial con plantilla original, genera rectificativa o prepara paquete gestoría | Si el trimestre fiscal está cerrado, bloquea edición directa y exige rectificativa (**FR-12**, **CU-14 E1**) |

| Situación | Respuesta de la interfaz | Destino o recuperación |
| ----- | ----- | ----- |
| Éxito | Emite factura con numeración correlativa única, genera PDF o inicia descarga CSV/ZIP | Actualiza listado en `UI-05` y permite abrir documento |
| Error relevante | Bloquea modificación en periodo cerrado o acceso no autorizado mostrando código de incidencia | Permanece en `UI-05` con mensaje explicativo sin exponer detalles técnicos |
| Cancelación, si procede | Descarta borrador o asistente de emisión/rectificación | Regresa al listado principal en `UI-05` |

### UI-06 — Cobros y Conciliación Bancaria

* Actor(es): Administrador, Superadministrador, Usuario Operativo
* Requisitos y casos de uso: FR-04, NFR-18, CU-16, CU-17
* Acceso: Menú lateral «Cobros» desde `UI-02` o acción sobre factura desde `UI-05`
* Objetivo: Supervisar cobros recibidos por pasarela, conciliar transferencias manuales y gestionar condonaciones de deuda

| Elemento de interfaz | Datos mostrados/introducidos | Acción o comportamiento | Validación / feedback |
| ----- | ----- | ----- | ----- |
| Tabla de movimientos de pago | Referencia pasarela (`Stripe`/`Revolut`/Transferencia), origen, importe recibido, fecha y estado conciliación | Muestra cobros conciliados automáticamente y pendientes de revisión | Destaca alertas de pago parcial, discrepancia o posible doble pago (**CU-16 A1/E1**) |
| Modal `Registrar / Conciliar Pago Manual` | Factura pendiente, importe recibido, fecha cobro y referencia bancaria | Vincula manualmente transferencias sin referencia clara (solo Admin/Superadmin) | Recalcula saldo pendiente y actualiza estado de factura (`Pagada` o `Parcial`) |
| Acción `Solicitar Condonación de Deuda` | Factura vencida, alcance (total/parcial), motivo obligatorio y opción de nota de abono | Envía solicitud de condonación a `UI-07` (**CU-17**) | Impide envío si el campo de motivo está vacío (**CU-17 E1**) |

| Situación | Respuesta de la interfaz | Destino o recuperación |
| ----- | ----- | ----- |
| Éxito | Actualiza estado de conciliación de factura y saldo del cliente o registra solicitud de condonación | Permanece en `UI-06` (o navega a `UI-07` para seguimiento de aprobación) |
| Error relevante | Bloquea conciliación automática ante doble pago detectado o impide condonación sin justificación | Muestra alerta destacada en `UI-06` requiriendo revisión manual |
| Cancelación, si procede | Cierra modal de registro manual o de condonación sin aplicar cambios | Permanece en `UI-06` |

### UI-07 — Bandeja de Aprobaciones

* Actor(es): Administrador, Superadministrador, Usuario Operativo
* Requisitos y casos de uso: UR-16, UR-17, FR-44, FR-45, FR-46, RB-05, CU-10, CU-11, CU-14, CU-17
* Acceso: Menú lateral «Aprobaciones» o acceso directo desde `UI-02`
* Objetivo: Revisar solicitudes pendientes de aprobación y consultar el estado y comentario de resoluciones

| Elemento de interfaz | Datos mostrados/introducidos | Acción o comportamiento | Validación / feedback |
| ----- | ----- | ----- | ----- |
| Pestañas `Pendientes de mi aprobación` y `Mis solicitudes` | Tipo (`Descuento`, `Carencia`, `Cambio de rango`, `Rectificativa`, `Condonación`), cliente, impacto, solicitante y estado | Filtra solicitudes según rol y autoría (**FR-44**, **FR-45**) | Muestra el comentario del aprobador en solicitudes resueltas |
| Panel de detalle y resolución | Justificación del solicitante, valores anterior/nuevo y campo `Comentario de resolución` | Botones `Aprobar` y `Rechazar` para perfiles autorizados | Bloquea autoaprobación cuando aplica separación de funciones por umbral (**FR-46**, **RB-05**) |

| Situación | Respuesta de la interfaz | Destino o recuperación |
| ----- | ----- | ----- |
| Éxito | Cambia estado a `Aprobada` o `Rechazada`, aplica condiciones vigentes y notifica al solicitante | Actualiza la bandeja en `UI-07` |
| Error relevante | Deniega confirmación si el aprobador coincide con el solicitante por encima del umbral configurado | Permanece en `UI-07` mostrando aviso de separación de funciones (**CU-11 A1**) |
| Cancelación, si procede | Cierra panel de detalle sin emitir resolución | Permanece en `UI-07` |

### UI-08 — Incidencias y Disputas

* Actor(es): Usuario Operativo, Administrador, Superadministrador
* Requisitos y casos de uso: UR-14, FR-34, CU-18
* Acceso: Menú lateral «Incidencias» o botón «Abrir Incidencia» desde `UI-04` o `UI-05`
* Objetivo: Registrar, comentar y cerrar disputas asociadas a clientes o facturas controlando los avisos de cobro

| Elemento de interfaz | Datos mostrados/introducidos | Acción o comportamiento | Validación / feedback |
| ----- | ----- | ----- | ----- |
| Formulario `Nueva Incidencia` | Cliente, factura opcional, prioridad (`Baja` a `Crítica`), responsable, descripción y adjuntos | Crea ticket operativo y registra apertura en historial | Valida existencia de cliente y factura asociada |
| Interruptor `Pausar notificaciones de cobro` | Estado booleano de pausa y motivo asociado | Detiene recordatorios automáticos de impago mientras la disputa sigue abierta (**CU-20 A2**) | Controla permiso explícito si el actor es Lector (**FR-34**) |
| Hilo de seguimiento con `@menciones` | Comentarios internos y notas externas opcionales | Notifica internamente al usuario mencionado (`@usuario`) | Diferencia notas internas de comunicaciones externas al cliente (**CU-18 A1**) |
| Campo `Resolución` y botón `Cerrar Incidencia` | Texto explicativo de cierre | Cierra el ticket y reanuda o ajusta recordatorios de cobro | Bloquea cierre si el campo de resolución está vacío (**CU-18 E1**) |

| Situación | Respuesta de la interfaz | Destino o recuperación |
| ----- | ----- | ----- |
| Éxito | Abre, actualiza o cierra la incidencia registrando trazabilidad en cliente y auditoría | Permanece en `UI-08` o retorna a `UI-04` si se abrió desde ficha |
| Error relevante | Impide cerrar incidencia sin texto de resolución o deniega pausa de avisos sin permiso | Resalta campo obligatorio o muestra aviso de permisos en `UI-08` |
| Cancelación, si procede | Descarta creación o comentario no enviado | Regresa al listado de incidencias en `UI-08` |

### UI-09 — Informes, Gestoría y Auditoría

* Actor(es): Administrador, Superadministrador
* Requisitos y casos de uso: UR-07, UR-17, FR-04, FR-15, NFR-17, CU-22, CU-24
* Acceso: Menú lateral «Informes y Auditoría» desde `UI-02`
* Objetivo: Generar analíticas financieras, exportar paquetes contables y consultar el log inmutable de auditoría

| Elemento de interfaz | Datos mostrados/introducidos | Acción o comportamiento | Validación / feedback |
| ----- | ----- | ----- | ----- |
| Generador de informes y paquete gestoría | Tipo de reporte (1 semana, 1 mes, 1 año, prorrateos, ventas, paquete trimestral) y filtros | Ejecuta generación (en segundo plano si es pesada) y descarga `CSV` (UTF-8) o `ZIP` | Añade marca de agua «Borrador / Periodo No Cerrado» si el trimestre sigue abierto (**CU-22 E1**) |
| Visor `Registro de Auditoría` (Superadmin) | Filtros por usuario, cliente, acción, tabla afectada y rango de fechas | Consulta tabla de solo lectura con `valor_anterior`, `valor_nuevo`, IP y fecha/hora | Carece de botones de edición o borrado para garantizar inmutabilidad (**CU-24 E1**) |

| Situación | Respuesta de la interfaz | Destino o recuperación |
| ----- | ----- | ----- |
| Éxito | Descarga fichero CSV/ZIP legible sin caracteres rotos o muestra trazas auditadas filtradas | Permanece en `UI-09` con notificación de descarga lista |
| Error relevante | Muestra aviso de periodo abierto con marca de agua o código de incidencia ante fallo de exportación | Permanece en `UI-09` permitiendo ajustar filtros o reintentar |
| Cancelación, si procede | Limpia filtros o cancela configuración de envío programado | Permanece en `UI-09` |

### UI-10 — Administración y Configuración del Sistema

* Actor(es): Administrador, Superadministrador
* Requisitos y casos de uso: UR-03, UR-04, UR-12, FR-06, FR-07, FR-23, FR-25, FR-31, FR-33, FR-35, NFR-15, CU-03, CU-19, CU-23, CU-26
* Acceso: Menú lateral «Configuración» desde `UI-02`
* Objetivo: Administrar usuarios/roles, plantillas de notificación, parámetros globales, cierres trimestrales y salud del sistema

| Elemento de interfaz | Datos mostrados/introducidos | Acción o comportamiento | Validación / feedback |
| ----- | ----- | ----- | ----- |
| Pestaña `Usuarios y Roles` | Correo corporativo, nombre, apellidos, rol (`Superadministrador`, `Administrador`, `Usuario Operativo`) y estado | Alta, edición de rol o desactivación con invalidación inmediata de sesiones (**FR-23**) | Impide auto-desactivación o modificación de Superadmin por Admin estándar (**CU-03 E1**) |
| Pestaña `Plantillas de Notificación` | Tipo de aviso, idioma (`ES`/`EN`), versión y editor con variables dinámicas (`{empresa}`, `{importe}`, etc.) | Valida sintaxis, permite enviar prueba y guarda nueva versión o restaura anterior (**CU-19**) | Marca en rojo variables inválidas e impide guardar hasta corregirlas (**CU-19 E1**) |
| Pestaña `Parámetros Globales y Calendario` | Entidades emisoras, series, impuestos, monedas, umbrales de aprobación, alertas y festivos | Guarda reglas corporativas aplicables únicamente a operaciones futuras (**CU-23 E1**) | Restringe edición crítica al Superadministrador (**FR-33**) |
| Pestaña `Cierre de Periodos y Salud` | Trimestre fiscal (`ABIERTO`/`CERRADO`), estado de backups y colas de envío | Bloquea trimestre tras verificar ausencia de borradores/pendientes y muestra estado de copias | Bloquea cierre si quedan facturas en borrador o pendientes de aprobación (**CU-26**) |

| Situación | Respuesta de la interfaz | Destino o recuperación |
| ----- | ----- | ----- |
| Éxito | Guarda configuración, versiona plantilla, actualiza usuario o cierra periodo fiscal con registro auditado | Permanece en `UI-10` mostrando confirmación |
| Error relevante | Bloquea cierre trimestral con borradores activos o rechaza variables de plantilla mal formadas | Muestra alerta descriptiva en `UI-10` señalando los elementos pendientes |
| Cancelación, si procede | Descarta cambios no guardados en formularios de configuración o plantilla | Permanece en `UI-10` |

## 5. Decisiones de usabilidad y accesibilidad

| Principio | Decisión concreta | Pantalla(s) |
| ----- | ----- | ----- |
| Consistencia y estándares | Uso uniforme de navegación lateral persistente, badges semánticos de estado (`Emitida`, `Pagada`, `Vencida`, `Condonada`, `Pausado`), botones primarios/secundarios coherentes y formatos monetarios/fecha estandarizados | UI-02, UI-03, UI-04, UI-05, UI-06, UI-07, UI-08, UI-09, UI-10 |
| Visibilidad del estado y feedback | Confirmaciones explícitas tras cada operación, vista previa inmediata del cálculo de prorrateo y totales, indicadores de progreso en exportaciones pesadas y mensajes con código de incidencia comprensible ante fallos | UI-01, UI-02, UI-03, UI-05, UI-06, UI-08, UI-09, UI-10 |
| Prevención de errores | Detección de duplicados en tiempo real al crear clientes, advertencia al desactivar el único contacto de facturación, validación sintáctica de variables en plantillas, bloqueo de autoaprobación y bloqueo de cierre de periodo con borradores | UI-03, UI-04, UI-05, UI-06, UI-07, UI-08, UI-10 |
| Eficiencia y simplicidad | Acceso directo a clientes favoritos y recientes, navegación directa desde KPIs del dashboard a listados filtrados, conversión directa de presupuesto a factura y filtrado combinado en listados | UI-02, UI-03, UI-04, UI-05, UI-09 |
| Accesibilidad | Diseño web responsivo adaptable a escritorio, tableta y móvil (**NFR-02**), etiquetas asociadas a todos los campos de formulario, contraste suficiente en estados y alertas sin depender solo del color y navegación operables por teclado | UI-01, UI-02, UI-03, UI-04, UI-05, UI-06, UI-07, UI-08, UI-09, UI-10 |

## 6. Coherencia con el diseño del sistema

| Caso de uso | Pantalla y acción | Componente / operación del diseño | Requisito |
| ----- | ----- | ----- | ----- |
| CU-01, CU-02 | UI-01 / Iniciar sesión y recuperar contraseña | `Usuario.iniciarSesion()`, `Usuario.recuperarContraseña()`, `Rol.verificarPermiso()` | UR-01, FR-03, FR-22, FR-24, NFR-07 |
| CU-03 | UI-10 / Crear y desactivar usuarios | `Usuario`, `Rol.asignarPermisos()`, `RegistroAuditoria.registrarEvento()` | UR-03, FR-06, FR-23 |
| CU-04 | UI-04 / Asignar responsable y delegación temporal | `AsignacionCliente.asignarTitular()`, `AsignacionCliente.crearDelegacion()` | UR-03, RB-02 |
| CU-05, CU-09 | UI-03 / Alta de cliente con prorrateo y fusión duplicados | `Cliente.crearCliente()`, `Cliente.fusionarCon()`, `Contacto.crearContacto()` | UR-09, FR-11, FR-17, FR-18, FR-19 |
| CU-06, CU-07, CU-08 | UI-04 / Gestionar contactos, pausar o dar de baja cliente | `Contacto.desactivarContacto()`, `Cliente.pausarSuscripcion()`, `Cliente.tramitarBajaComercial()` | UR-15, FR-13, FR-38 a FR-43 |
| CU-10, CU-11 | UI-04, UI-07 / Proponer y aprobar cambio de rango o excepción | `TarifaPlan.evaluarCambioDeRango()`, `SolicitudExcepcionComercial.aprobar()` | UR-16, FR-09, FR-44, FR-45, FR-46, RB-05 |
| CU-13, CU-14, CU-15 | UI-05 / Emitir factura/presupuesto, rectificar y exportar PDF/CSV | `Factura.emitir()`, `Factura.rectificar()`, `Presupuesto.convertirEnFactura()`, `EntidadEmisora` | UR-02, UR-13, FR-01, FR-10, FR-12, FR-26, NFR-17, NFR-18 |
| CU-16, CU-17 | UI-06, UI-07 / Conciliar pagos manuales y condonar deuda | `MovimientoPago.vincularConFactura()`, `Factura.condonarDeuda()` | FR-04, NFR-18 |
| CU-18 | UI-08 / Abrir incidencia, pausar avisos y cerrar con resolución | `Incidencia.abrirIncidencia()`, `Incidencia.resolverIncidencia()` | UR-14, FR-34 |
| CU-19, CU-23 | UI-10 / Editar plantillas y parámetros globales | `PlantillaNotificacion.validarSintaxisVariables()`, `ConfiguracionParametrosGlobales.actualizarParametros()` | UR-04, UR-12, FR-25, FR-31, FR-33, FR-35 |
| CU-21 | UI-02 / Visualizar dashboard operativo y financiero | `Dashboard` (consultas agregadas sobre `Factura`, `Cliente`, `MovimientoPago`, `Incidencia`) | UR-10, UR-11, FR-04, FR-21, FR-29, FR-37 |
| CU-22, CU-24 | UI-09 / Generar informes gestoría y consultar auditoría | `RegistroAuditoria.consultarLogs()`, `RegistroAuditoria.exportarAuditoria()` | UR-07, UR-17, FR-04, FR-15, NFR-17 |
| CU-26 | UI-10 / Cerrar periodo fiscal y supervisar backups | `PeriodoFiscal.cerrarPeriodo()`, `ConfiguracionParametrosGlobales.cerrarPeriodoFiscal()` | FR-07, FR-12, NFR-15 |

## 7. Revisión del diseño

* **Problema detectado 1 — Riesgo de edición directa de facturas en trimestres cerrados:** En la primera iteración de `UI-05`, el botón de edición aparecía habilitado de forma uniforme en el listado de facturas, pudiendo inducir a error cuando el periodo fiscal ya había sido cerrado (**FR-12**). **Cambio realizado:** Se condicionó la interfaz para deshabilitar la edición directa en periodos cerrados y mostrar explícitamente la acción «Crear Factura Rectificativa» (**CU-14**).
* **Problema detectado 2 — Confusión entre métricas globales y operativa asignada por rol:** El prototipo inicial mostraba tarjetas financieras globales en `UI-02` sin distinguir el rol del usuario. **Cambio realizado:** Se separó la vista de `UI-02` en un panel operativo centrado en clientes asignados para el Usuario Operativo (**RB-02**) y un bloque financiero consolidado exclusivo para Administrador y Superadministrador (**CU-21 E1**).
* **Problema detectado 3 — Visibilidad insuficiente del bloqueo de notificaciones en disputas:** Al abrir una incidencia desde una factura vencida en `UI-08`, la pausa de recordatorios automáticos quedaba oculta en opciones secundarias. **Cambio realizado:** Se incorporó un interruptor explícito «Pausar notificaciones de cobro» con control de permisos (**FR-34**, **CU-18**) y exigencia de resolución escrita antes de habilitar el cierre del ticket.