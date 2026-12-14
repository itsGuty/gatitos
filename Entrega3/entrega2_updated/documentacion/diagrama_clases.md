# Diagrama UML de clases — Plataforma FACTURBINEH

## Alcance

Estructura estática del dominio de gestión de facturación, clientes, cobros, aprobaciones, notificaciones y auditoría para la plataforma **FACTURBINEH** de la empresa Turbineh. El modelo cubre los procesos administrativos internos (desde la autenticación de usuarios corporativos y gestión de clientes hasta la facturación recurrente/puntual, conciliación bancaria, control de incidencias y cierre fiscal), excluyendo la lógica externa de CRM de prospectos y la interfaz pública para clientes externos.

## Decisiones de diseño

* **Composición en entidades dependientes del ciclo de vida:** `Cliente` mantiene una relación de **composición** (`*--`) con `Contacto` (con multiplicidad `1..*`, garantizando al menos un contacto de facturación activo), y `Factura` mantiene una **composición** con `LineaFactura` (`1..*`), ya que las líneas de detalle carecen de sentido fuera del documento contable al que pertenecen.

* **Separación de responsabilidades en facturación:** Se desacopla `Presupuesto` de `Factura` mediante una relación de dependencia (`..>`) con operación `convertirEnFactura()`, permitiendo reutilizar líneas y condiciones sin generar numeración oficial ni afectar el balance contable hasta su emisión efectiva. Asimismo, `EntidadEmisora` encapsula las series correlativas y datos fiscales para soportar escenarios multiempresa.

* **Inmutabilidad fiscal y trazabilidad:** Las facturas rectificativas y fusiones de clientes se modelan mediante asociaciones reflexivas (`factura_original_id` en `Factura` y `cliente_absorbente_id` en `Cliente`) para preservar el histórico legal sin sobrescribir ni eliminar registros previos. `RegistroAuditoria` opera de forma append-only vinculada al `Usuario` ejecutor.

* **Control de accesos y separación de funciones:** `AsignacionCliente` actúa como entidad asociativa entre `Usuario` y `Cliente` para gestionar tanto titularidades permanentes como delegaciones temporales con rango de fechas. En `SolicitudExcepcionComercial`, se distinguen dos asociaciones hacia `Usuario` (`solicitante_id` y `aprobador_id`) para hacer cumplir la regla de negocio de separación de funciones por encima del umbral parametrizado.

* **Enumeraciones como restricciones de dominio:** Los estados comerciales, fiscales, de conciliación y niveles de acceso (`RolUsuario`, `EstadoFactura`, `EstadoCliente`, `EstadoPeriodoFiscal`, etc.) se definen mediante enumeraciones estrictas para evitar estados inconsistentes en la lógica de negocio.

## Trazabilidad

| Requisito / CU | Clases y operaciones | Motivo | 
| ----- | ----- | ----- | 
| FR-03, FR-06, FR-22, FR-23, FR-24 / CU-01, CU-02, CU-03 | `Usuario.iniciarSesion()`, `Usuario.recuperarContraseña()`, `Usuario.restablecerContraseña()`, `Rol.asignarPermisos()`, `Rol.verificarPermiso()`, `RolUsuario`, `EstadoUsuario` | Autenticación corporativa, recuperación segura por token, control de jerarquía de roles e invalidación inmediata de sesiones. | 
| FR-02, UR-02, UR-03 / CU-04 | `AsignacionCliente.asignarTitular()`, `AsignacionCliente.crearDelegacion()`, `AsignacionCliente.expirarDelegacion()`, `AsignacionCliente.reasignarDefinitivo()` | Control de cartera de clientes por usuario operativo y gestión de delegaciones temporales con expiración automática. | 
| FR-13, FR-17, FR-18, FR-19, FR-38, FR-39, FR-40, FR-41, FR-42, FR-43 / CU-05, CU-06, CU-07, CU-08, CU-09 | `Cliente.crearCliente()`, `Cliente.modificarDatos()`, `Cliente.pausarSuscripcion()`, `Cliente.reactivarSuscripcion()`, `Cliente.tramitarBajaComercial()`, `Cliente.fusionarCon()`, `Contacto.desactivarContacto()`, `EstadoCliente` | Ciclo de vida completo del cliente, validación de duplicados, borrado lógico, gestión de contactos de facturación y consolidación auditada. | 
| FR-09 / CU-10 | `TarifaPlan.evaluarCambioDeRango()`, `TarifaPlan.aplicarNuevaTarifa()` | Evaluación anual de facturación acumulada frente a umbrales contractuales y actualización tarifaria sin efecto retroactivo. | 
| FR-44, FR-45, FR-46, RB-05 / CU-11, CU-17 | `SolicitudExcepcionComercial.crearSolicitud()`, `SolicitudExcepcionComercial.evaluarUmbralAprobacion()`, `SolicitudExcepcionComercial.aprobar()`, `SolicitudExcepcionComercial.rechazar()`, `Factura.condonarDeuda()`, `TipoAprobacion`, `EstadoSolicitud` | Flujo de aprobaciones con bandeja de pendientes, justificación obligatoria y separación de funciones para descuentos, carencias y condonaciones. | 
| FR-01, FR-10, FR-11, FR-12, FR-26, FR-36 / CU-12, CU-13, CU-14, CU-15 | `Factura.calcularTotales()`, `Factura.emitir()`, `Factura.rectificar()`, `LineaFactura.calcularSubtotalLinea()`, `Presupuesto.generarPresupuesto()`, `Presupuesto.convertirEnFactura()`, `EntidadEmisora.obtenerSiguienteNumeroCorrelativo()`, `EstadoFactura` | Emisión recurrente y puntual, prorrateos, conversión de presupuestos, numeración correlativa por sociedad y emisión de facturas rectificativas. | 
| FR-04 / CU-16 | `MovimientoPago.registrarMovimiento()`, `MovimientoPago.vincularConFactura()`, `MovimientoPago.conciliarParcialmente()`, `MovimientoPago.detectarDoblesPagos()`, `EstadoConciliacion` | Conciliación automática o manual de cobros (Stripe, Revolut, transferencias), gestión de pagos parciales y detección de duplicidades. | 
| FR-34 / CU-18 | `Incidencia.abrirIncidencia()`, `Incidencia.resolverIncidencia()`, `PrioridadIncidencia`, `EstadoIncidencia` | Registro y resolución obligatoria de disputas operativas con capacidad de pausar recordatorios de impago. | 
| FR-05, FR-31, FR-35 / CU-19, CU-20 | `PlantillaNotificacion.validarSintaxisVariables()`, `PlantillaNotificacion.reemplazarVariablesDinamicas()`, `PlantillaNotificacion.restaurarVersion()`, `Notificacion.enviarRecordatorio()`, `Notificacion.gestionarRebote()`, `CanalComunicacion` | Envío automatizado de avisos de vencimiento e impago respetando días hábiles, versionado de plantillas y gestión de rebotes. | 
| FR-14, FR-15, FR-25, FR-27, FR-29, FR-30, FR-33, FR-37 / CU-21, CU-22, CU-23, CU-24, CU-25, CU-26 | `ConfiguracionParametrosGlobales.actualizarParametros()`, `ConfiguracionParametrosGlobales.simularImpactoDeCambio()`, `PeriodoFiscal.cerrarPeriodo()`, `RegistroAuditoria.registrarEvento()`, `RegistroAuditoria.consultarLogs()`, `RegistroAuditoria.exportarAuditoria()` | Parametrización dinámica de reglas de negocio, cierre inmutable de trimestres fiscales y registro inalterable de auditoría. | 

## Consistencia con otros modelos

* **Correspondencia con el Modelo Entidad-Relación (ER):** Existe una correspondencia estructural directa entre el modelo conceptual/lógico de clases y el diseño físico relacional (`USUARIO`, `ROL`, `CLIENTE`, `CONTACTO`, `ASIGNACION_CLIENTE`, `TARIFA_PLAN`, `ENTIDAD_EMISORA`, `PERIODO_FISCAL`, `PRESUPUESTO`, `FACTURA`, `LINEA_FACTURA`, `MOVIMIENTO_PAGO`, `INCIDENCIA`, `PLANTILLA_NOTIFICACION`, `NOTIFICACION` y `REGISTRO_AUDITORIA`), aunque con matices propios del paso a tablas físicas:

  * **Enumeraciones vs. Columnas tipadas:** Ninguna de las enumeraciones del diagrama de clases (`RolUsuario`, `EstadoUsuario`, `EstadoCliente`, `CanalComunicacion`, `TipoAprobacion`, `EstadoSolicitud`, `EstadoFactura`, `EstadoPresupuesto`, `EstadoIncidencia`, `PrioridadIncidencia`, `EstadoEntregaNotificacion`, `EstadoPeriodoFiscal`, `EstadoConciliacion`) genera una tabla independiente; en el modelo ER se materializan como columnas de cadena restringida (`VARCHAR`) en sus respectivas tablas (`estado`, `rol`, `prioridad`, `canal`, etc.).

  * **Desglose físico de líneas de presupuesto:** Mientras que en el diagrama de clases `Presupuesto` encapsula sus conceptos internamente para simplificar la vista de dominio antes de la conversión (`convertirEnFactura()`), en el modelo ER se normaliza explícitamente en la tabla `LINEA_PRESUPUESTO` (`1..*` respecto a `PRESUPUESTO`), replicando la estructura de `LINEA_FACTURA`.

  * **Materialización de configuración global:** La clase única `ConfiguracionParametrosGlobales` se traduce en el modelo físico a una tabla de pares clave-valor (`CONFIGURACION_GLOBAL` con `clave_parametro` y `valor_parametro`), permitiendo almacenar monedas, tipos de cambio, impuestos, umbrales y festivos de forma extensible sin alterar el esquema de base de datos.

  * **Refinamientos de nomenclatura y claves foráneas adicionales:** La clase `SolicitudExcepcionComercial` corresponde a la tabla `SOLICITUD_APROBACION`, incorporando además una clave foránea directa hacia `CLIENTE` (`id_cliente`) y manteniendo las dos referencias a `USUARIO` (`id_solicitante` e `id_aprobador`). Asimismo, `NOTIFICACION` añade la clave foránea `id_contacto` para registrar exactamente a qué persona de contacto del cliente se envió cada aviso, y `FACTURA` incluye `id_presupuesto_origen` para materializar físicamente la dependencia de conversión desde `PRESUPUESTO`.

  * **Jerarquía de roles:** La clase `Rol` se materializa en la tabla `ROL` (con `nombre_rol` y `permisos_json`), vinculada mediante `id_rol` a `USUARIO`, manteniendo desacoplada la definición de permisos de cada perfil.

* **Consistencia con Casos de Uso y Requisitos:** Todas las operaciones críticas identificadas en los casos de uso (prorrateo inicial en CU-05, bloqueo trimestral en CU-14/CU-26, detección de dobles pagos en CU-16, pausa de notificaciones en CU-18 y separación de funciones en CU-11/CU-17) tienen respaldo tanto en los métodos del diagrama de clases como en los atributos y restricciones del modelo ER (`motivo_perdon_deuda`, `pausar_notificaciones_cobro`, `es_duplicado_falso`, `id_cliente_absorbente`, `id_factura_original`). Las ampliaciones previstas (FR-26 multiempresa y FR-36/FR-37 multidivisa) quedan cubiertas mediante `ENTIDAD_EMISORA` y los campos de divisa (`moneda_habitual`, `moneda`) y parametrización global.

## Refinamiento de diseño — Entrega 3

Se mantiene el modelo de dominio anterior y se añaden clases técnicas que concretan componentes existentes, integradas con el dominio sin un paquete aislado. PD-01 separa exportación Excel/CSV en GenDocs (CU-15); PD-02 concreta INotifier y NotifAdp con adaptadores de canal (CU-10, CU-12, CU-20); PD-03 concreta GestoriaFac y su colaboración con GenDocs y Storage (CU-22). No se modifican las entidades, enumeraciones ni asociaciones previas. Las nuevas clases no requieren tablas. Los contratos de las secuencias se conservan. Véase [informe de patrones](../../report/PatronesDiseno.md).


**Integración del modelo global (v1.6):** `SrvFact` depende de `Factura` para consultar facturas y solicita la exportación a `GenDocs` (CU-15). `GestorNotif` depende de `Notificacion` y `Contacto` para gestionar envíos y utilizar los datos de contacto (CU-10, CU-12, CU-20). Son dependencias de uso, no asociaciones persistentes ni cambios de multiplicidad. La fachada queda integrada a través de `GenDocs`. Se mantienen los contratos entre componentes y las relaciones originales. Los fragmentos individuales muestran únicamente los participantes de cada patrón.
