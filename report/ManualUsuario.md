# Manual de usuario

**Aplicación:** FACTURBINEH (TurbineH) · **Equipo:** Gatitos · **Versión:** 1.0

## 1\. Introducción

**FACTURBINEH** es la plataforma corporativa de gestión comercial, facturación recurrente y puntual, conciliación de cobros y control financiero de TurbineH. Permite administrar el ciclo de vida completo de los clientes (altas, modificaciones fiscales, pausas y bajas), automatizar la emisión mensual de facturas y la revisión anual de tarifas, gestionar incidencias o excepciones comerciales bajo flujos de aprobación y exportar paquetes contables listos para gestoría.

La aplicación está dirigida al personal interno de TurbineH con acceso corporativo (`@turbineh.com`), organizándose en tres niveles de perfil según sus responsabilidades:

* **Superadministrador:** Control total sobre la plataforma, configuración global, aprobación de condonaciones, copias de seguridad y auditoría del sistema.
* **Administrador:** Gestión integral de clientes, facturación, conciliación de cobros, aprobaciones operativas, informes para gestoría y cierre de periodos.
* **Usuario Operativo:** Gestión diaria de contactos y datos fiscales, emisión de presupuestos y facturas puntuales, seguimiento de incidencias y consulta documental.

### Matriz de permisos por perfil

|Acción \\ Perfil|Superadministrador|Administrador|Usuario Operativo|
|-|:-:|:-:|:-:|
|Iniciar sesión en la plataforma|✓|✓|✓|
|Recuperar y restablecer contraseña|✓|✓|✓|
|Gestionar usuarios y roles|✓|1\~|✗|
|Asignación y Delegación Temporal de Clientes|✓|✓|✗|
|Alta de Nuevo Cliente y Registro Comercial|✓|✓|✗|
|Gestión de Contactos e Información Fiscal (del cliente)|✓|✓|✓|
|Pausa Temporal y Reactivación de Suscripción|✓|✓|✗|
|Tramitar Baja Comercial y Anonimización / Purgado Lógico|✓|✓|✗|
|Fusión y Control de Clientes Duplicados|✓|✓|✗|
|Revisión Anual y Propuesta de Cambio de Rango de Facturación|✓|✓|✗|
|Aprobación de Cambio de Rango de Facturación|✓|2\~|✗|
|Solicitud de Excepciones Comerciales|✓|✓|✓|
|Aprobación de Excepciones Comerciales|✓|3\~|✗|
|Emisión de Facturas Puntuales y Presupuestos|✓|✓|✓|
|Modificación y Rectificación de Facturas|✓|✓|✗|
|Consulta, Descarga y Exportación de Facturas y Documentos|✓|✓|✓|
|Integración y Conciliación de Pagos|✓|✓|✓|
|Solicitud de Condonación de Deudas|✓|✓|✗|
|Aprobación de Condonación de Deudas|✓|✗|✗|
|Gestión de Incidencias de Clientes y Facturas|✓|✓|✓|
|Gestión de Plantillas de Notificación|✓|✓|✗|
|Visualización del Dashboard de Trabajo Diario|✓|✓|✓|
|Visualización del Dashboard Financiero y Configuración de Objetivos|✓|✓|✗|
|Generación de Informes y Paquetes para Gestoría|✓|✓|✗|
|Configuración de Parámetros Globales del Sistema|✓|✗|✗|
|Consulta de Registros de Auditoría (Audit Log)|✓|✗|✗|
|Cierre de Periodos Fiscales|✓|✓|✗|
|Gestión de Copias de Seguridad|✓|✗|✗|

**Condicionales de permisos:**

* **1\~** El Administrador no puede desactivar su propia cuenta ni modificar la cuenta de un Superadministrador.
* **2\~** El Administrador puede aprobar cambios de rango de facturación siempre que se encuentren dentro de los márgenes establecidos en la configuración del sistema.
* **3\~** El Administrador no puede aprobar una excepción comercial solicitada por él mismo cuando las reglas de negocio exijan separación de funciones.

\---

## 2\. Primer acceso

### Requisitos de uso

* Disponer de una cuenta registrada y activa en el sistema asociada a un correo electrónico corporativo (`@turbineh.com`). No existe autorregistro público.
* Si se trata del primer acceso tras el alta por parte de un administrador, haber establecido la contraseña mediante el enlace temporal de un solo uso recibido por correo electrónico.

### Autenticación e inicio de sesión

1. Accede a la pantalla de inicio de sesión de **FACTURBINEH** e introduce tu correo corporativo y tu contraseña.
2. Pulsa el botón **"Iniciar sesión"** para validar tus credenciales y acceder al panel principal.

   * *Nota:* Si introduces credenciales erróneas de forma reiterada, el sistema bloqueará los intentos de acceso durante **15 minutos** por seguridad.

### Recuperación y cambio de contraseña

* **En caso de olvido (desde la pantalla de acceso):**

  1. Pulsa el enlace **"¿Olvidaste tu contraseña?"** situado encima del botón *Iniciar sesión*.
  2. Introduce tu correo corporativo y pulsa **"Enviar enlace"**.
  3. Abre el enlace recibido en tu bandeja de entrada (o carpeta de correo no deseado), introduce y confirma tu nueva contraseña, guárdala e inicia sesión.
* **Cambio voluntario (con la sesión iniciada):**

  1. Pulsa el botón de tu perfil en la esquina superior derecha y selecciona **"Preferencias personales"**.
  2. Dentro del apartado *Seguridad*, pulsa **"Cambiar contraseña"** para actualizar tus claves.

\---

## 3\. Visión general de la interfaz

Tras iniciar sesión, el usuario accede al **Dashboard (Panel Principal)**, cuya estructura se adapta automáticamente según el rol y las carteras asignadas:

`\[Insertar boceto de la pantalla inicial: Dashboard principal con menú lateral izquierdo y tarjetas de resumen]`

### Navegación y menús principales

* **Menú lateral izquierdo:** Permite desplazarse entre los módulos operativos (*Dashboard*, *Clientes*, *Facturas*, *Facturación Recurrente*, *Conciliación de Pagos*, *Incidencias*, *Aprobaciones y Solicitudes*, *Informes y Gestoría*) y, según permisos, los bloques de *Administración* (*Usuarios y Roles*, *Plantillas*, *Periodos Fiscales y Salud*) y *Gobierno* (*Configuración Global*, *Auditoría*).
* **Barra superior derecha:** Contiene el acceso al perfil de usuario y a las *Preferencias personales*.

### Controles y paneles del Dashboard

1. **Dashboard de trabajo diario (Todos los perfiles):** Muestra tarjetas interactivas con contadores en tiempo real que redirigen directamente a su módulo de gestión:

   * **Facturas por vencer:** Facturas próximas a su fecha límite $\\rightarrow$ *Módulo Facturas*.
   * **Facturas vencidas:** Facturas que han superado el vencimiento sin cobro $\\rightarrow$ *Módulo Facturas*.
   * **Cobros por conciliar:** Pagos recibidos pendientes de vincular $\\rightarrow$ *Módulo Conciliación de pagos*.
   * **Rebotes de entrega:** Notificaciones no entregadas correctamente $\\rightarrow$ *Módulo Notificaciones y envíos*.
   * **Incidencias abiertas:** Casos pendientes de resolución $\\rightarrow$ *Módulo Incidencias*.
   * **Solicitudes pendientes:** Excepciones o cambios esperando aprobación $\\rightarrow$ *Módulo Aprobaciones y solicitudes*.
   * **Revisiones anuales:** Actualizaciones de tarifa pendientes de revisión $\\rightarrow$ *Módulo Revisión anual de tarifas*.
2. **Dashboard financiero (Exclusivo Administrador y Superadministrador):** Permite filtrar por periodo («Semana» por defecto, «Mes», «Trimestre» o «Año») para consultar los indicadores de **Facturado**, **Cobrado**, **Pendiente**, **Vencido**, **Tiempo medio de cobro**, **Previsión MRR**, la gráfica **Ingresos vs. cobros**, **Clientes con mayor deuda** y el **Objetivo de facturación**.

\---

## 4\. Operaciones principales

### Bloque A: Gestión de Clientes y Suscripciones

#### 4.1. Dar de alta un nuevo cliente y activar su suscripción

**Quién puede realizarla:** Superadministrador y Administrador *(según matriz de permisos de alta comercial)*.

**Antes de empezar:** Los parámetros globales de monedas, impuestos y tarifas deben estar previamente configurados en el sistema y la empresa no debe estar registrada previamente.

**Pasos:**

1. Accede al módulo **Clientes** en el menú lateral y pulsa **"+ Alta de cliente"**.
2. Completa los datos identificativos básicos (el sistema validará en tiempo real que no haya duplicados) y los parámetros comerciales y de facturación.
3. Selecciona la tarifa o plan de suscripción y revisa la vista previa del prorrateo hasta final de mes. Si el acuerdo comercial exime este primer tramo, marca la casilla **"No cobrar prorrateo"**.
4. Añade al menos un contacto principal de facturación y pulsa **"Crear y activar cliente"** (o **"Guardar pendiente"** si deseas conservar un borrador).

`\[Insertar boceto relevante: Formulario de alta de cliente con vista previa de prorrateo]`

**Resultado esperado:** El sistema crea la ficha del cliente, inicializa su cuenta contable y programa su ciclo de facturación recurrente mensual.

**Si algo sale mal:**

* **NIF/CIF duplicado:** El sistema bloquea el registro para evitar duplicidades; utiliza la búsqueda o fusión de fichas si la empresa ya existe.
* **Datos fiscales obligatorios incompletos:** El cliente se guarda en estado *"Pendiente de activación"* y no se iniciará la facturación recurrente hasta completarlos.

\---

#### 4.2. Actualizar datos fiscales y gestionar contactos

**Quién puede realizarla:** Usuario Operativo, Administrador y Superadministrador.

**Antes de empezar:** La ficha del cliente debe existir en el sistema.

**Pasos:**

1. Entra en el módulo **Clientes**, abre la ficha de la empresa y selecciona la pestaña **"Contactos y Fiscalidad"**.
2. Edita los campos fiscales necesarios o pulsa **"Añadir Contacto"** para registrar un interlocutor con su Nombre, Cargo, Email, Teléfono y canales autorizados (Email y/o WhatsApp).
3. Marca la casilla **"Contacto Principal de Facturación"** en el interlocutor correspondiente y guarda los cambios. Para dar de baja un interlocutor antiguo, pulsa **"Eliminar contacto"**.

`\[Insertar boceto relevante: Pestaña Contactos y Fiscalidad de la ficha de cliente]`

**Resultado esperado:** La información fiscal queda actualizada para las futuras facturas emitidas (sin alterar las anteriores) y los contactos antiguos se marcan con borrado lógico manteniendo la trazabilidad histórica.

**Si algo sale mal:**

* **Intento de borrar el único contacto principal:** El sistema bloquea la acción; asigna primero otro contacto principal activo antes de eliminar el anterior.
* **Colisión de datos:** Si el NIF o correo entra en conflicto con otro cliente registrado, la actualización se detiene con un aviso.

\---

#### 4.3. Pausar, reactivar o tramitar la baja comercial de un cliente

**Quién puede realizarla:** Administrador y Superadministrador *(el Usuario Operativo solo puede consultar el estado o abrir una incidencia)*.

**Antes de empezar:** Para tramitar una baja definitiva, el cliente debe tener saldo pendiente igual a cero (sin facturas vencidas ni impagadas).

**Pasos:**

1. Accede a la ficha del cliente y despliega el menú **"Cambiar Estado"**.
2. **Para pausar/reactivar:** Pulsa **"Pausar temporalmente"**, indica *Fecha de Inicio*, *Fecha Estimada de Reactivación* y *Motivo* (marca **"Pausar notificaciones de impago relacionadas"** si hay disputa) y pulsa **"Confirmar pausa"**. Para reanudar antes de fecha, pulsa **"Reactivar suscripción"**.
3. **Para baja definitiva:** Pulsa **"Tramitar Baja"** y, tras la verificación automática de deuda cero, pulsa **"Confirmar Baja"**.

`\[Insertar boceto relevante: Modal de pausa temporal y verificación de baja comercial]`

**Resultado esperado:** En una pausa, la cuenta pasa a *"Pausado"* y detiene futuras emisiones hasta la fecha de reactivación. En una baja definitiva, se cancela la suscripción en la pasarela, se retira la ficha de la vista operativa y se anonimizan los datos personales conforme a GDPR conservando los registros contables legales.

**Si algo sale mal:**

* **Bloqueo por deuda pendiente:** Si existen facturas impagadas o vencidas, el sistema rechaza la baja comercial hasta liquidar el saldo mediante cobro, factura rectificativa o condonación autorizada.

\---

#### 4.4. Delegar clientes temporalmente y fusionar fichas duplicadas

**Quién puede realizarla:** Administrador y Superadministrador.

**Antes de empezar:** Las fichas de cliente implicadas deben estar registradas previamente en el sistema.

**Pasos:**

1. **Para delegar cuentas (ej. vacaciones):** Entra en **Clientes**, selecciona el cliente, abre la pestaña **"Asignación y delegación"**, elige en el panel derecho el usuario delegado y las fechas de inicio y fin, y pulsa **"Guardar delegación"**.
2. **Para fusionar duplicados:** En el módulo **Clientes**, pulsa **"Detección de Duplicados"**, selecciona a la izquierda el cliente duplicado, elige a la derecha la ficha con los datos maestros reales y pulsa **"Confirmar fusión"**.

`\[Insertar boceto relevante: Pantalla de Detección de Duplicados con comparativa de fichas]`

**Resultado esperado:** La cartera queda reasignada automáticamente durante el intervalo indicado, o bien ambas fichas duplicadas quedan unificadas conservando todo su historial de facturas y contactos.

**Si algo sale mal:** Si se selecciona una ficha maestra errónea antes de confirmar, utiliza los controles de selección del panel derecho para alternar los campos prevalentes antes de pulsar *Confirmar fusión*.

\---

### Bloque B: Facturación y Gestión Documental

#### 4.5. Emitir presupuestos y facturas puntuales

**Quién puede realizarla:** Usuario Operativo, Administrador y Superadministrador.

**Antes de empezar:** El cliente debe estar dado de alta en la plataforma.

**Pasos:**

1. Accede al módulo **Facturas** en el menú lateral y haz clic en **"Nueva Factura Puntual"** (o crea un presupuesto previo).
2. Selecciona el cliente, la moneda y añade las líneas de detalle (concepto del catálogo o libre, cantidad, precio unitario, descuento e impuestos).
3. Revisa los totales calculados en el borrador y pulsa **"Emitir Factura"** (si partes de un presupuesto aceptado, entra en su ficha y pulsa **"Registrar pago"** para convertirlo reutilizando sus líneas).

`\[Insertar boceto relevante: Editor de líneas de factura puntual y vista previa de totales]`

**Resultado esperado:** El sistema asigna la serie y numeración correlativa oficial, genera el documento PDF y actualiza el balance financiero del cliente.

**Si algo sale mal:**

* **Alerta de variación de precio:** Si el precio unitario difiere drásticamente del precio habitual del catálogo, el sistema mostrará una advertencia de verificación antes de confirmar la emisión.

\---

#### 4.6. Resolver errores en la facturación recurrente mensual

**Quién puede realizarla:** Usuario Operativo, Administrador y Superadministrador.

**Antes de empezar:** Haber recibido una alerta de error de emisión en el *Dashboard de Trabajo Diario* tras la ejecución automática mensual.

**Pasos:**

1. Haz clic en la alerta del **Dashboard de Trabajo Diario** o entra en **Clientes** y abre la ficha del cliente afectado.
2. Accede a la pestaña **"Contactos y Fiscalidad"**, pulsa **"Editar"** y corrige los datos fiscales erróneos o incompletos (Razón Social, NIF/CIF o Domicilio Fiscal).
3. Entra en el módulo **Facturación Recurrente** del menú lateral para verificar y completar la emisión de la factura que quedó retenida.

`\[Insertar boceto relevante: Listado de Facturación Recurrente con estado de emisión]`

**Resultado esperado:** La factura aislada pasa a estado *Emitida* con su numeración correlativa y PDF oficial sin haber interrumpido el resto del lote mensual.

**Si algo sale mal:**

* **Caída del proceso automático:** Si el generador sufre una interrupción técnica a mitad de ciclo, al reanudarse detecta automáticamente las facturas pendientes y las emite sin duplicar numeraciones.

\---

#### 4.7. Modificar facturas emitidas o crear facturas rectificativas

**Quién puede realizarla:** Administrador y Superadministrador.

**Antes de empezar:** La factura original debe existir en el sistema en estado *Emitida* o *Pagada*.

**Pasos:**

1. Accede al módulo **Facturas**, localiza la factura original y abre su ficha de detalle.
2. Verifica en la cabecera el estado del periodo fiscal:

   * **Si el trimestre está abierto:** Realiza los ajustes autorizados en los campos habilitados, escribe el motivo obligatorio y guarda.
   * **Si el trimestre está cerrado:** Pulsa **"Crear rectificativa"** en la parte superior derecha.
3. Revisa los datos precargados (se asignará automáticamente la serie rectificativa oficial), redacta la justificación obligatoria y confirma la operación. *(Recuerda corregir también la ficha del cliente si el fallo proviene de sus datos maestros).*

`\[Insertar boceto relevante: Detalle de factura con botón Crear rectificativa e indicador de periodo fiscal]`

**Resultado esperado:** La factura original permanece inmutable y se emite una nueva factura rectificativa con su propia serie correlativa independiente, manteniendo íntegra la trazabilidad contable.

**Si algo sale mal:**

* **Bloqueo por trimestre cerrado:** El sistema impedirá editar campos directamente y exigirá emitir una factura rectificativa.
* **Superación de umbral económico:** Si el importe rectificado supera el límite configurado, el documento quedará retenido en la *Bandeja de Aprobaciones* hasta su validación.

\---

#### 4.8. Consultar, descargar facturas y subir documentos anexos

**Quién puede realizarla:** Usuario Operativo, Administrador y Superadministrador.

**Antes de empezar:** Haber iniciado sesión en la aplicación.

**Pasos:**

1. Selecciona **"Clientes"** en el menú lateral izquierdo y abre la ficha del cliente deseado.
2. Pulsa sobre la pestaña **"Facturas y presupuestos"** y haz clic en la factura que deseas inspeccionar.
3. Utiliza los botones del panel para descargar el PDF oficial, revisar el estado de cobros o entra en **"Documentos anexos"** y pulsa **"Seleccionar archivo"** para adjuntar justificantes o pedidos desde tu equipo.

`\[Insertar boceto relevante: Vista de detalle de factura con descarga PDF y sección de Documentos anexos]`

**Resultado esperado:** El PDF oficial se descarga en el equipo o el documento externo queda vinculado y accesible en el historial de la factura.

**Si algo sale mal:** Verifica el formato y tamaño del archivo local si el selector de documentos rechaza la carga.

\---

### Bloque C: Gestión de Cobros, Impagos e Incidencias

#### 4.9. Conciliar pagos automáticos y transferencias manuales

**Quién puede realizarla:** Usuario Operativo *(consulta e integración automática)*; Administrador y Superadministrador *(registro y conciliación manual de transferencias)*.

**Antes de empezar:** Deben existir facturas emitidas pendientes de cobro y mantenerse activa la integración con las pasarelas de pago.

**Pasos:**

1. Accede al módulo **Conciliación de Pagos** en el menú lateral y revisa los cobros conciliados automáticamente vía webhook.
2. Para transferencias bancarias o ingresos sin referencia clara, pulsa **"Registrar / conciliar pago"** (o **"+ Registrar pago manual"**), indica el importe, la fecha y selecciona la factura pendiente a vincular.
3. Comprueba si existen pagos parciales, discrepancias de importe o posibles dobles pagos y pulsa **"Confirmar conciliación"**.

`\[Insertar boceto relevante: Panel de Conciliación de Pagos con movimientos bancarios y facturas vinculables]`

**Resultado esperado:** El estado de la factura se actualiza a *Pagada* (o refleja el saldo pendiente en pagos parciales) y el movimiento queda registrado en el historial contable.

**Si algo sale mal:**

* **Doble pago o discrepancia:** Revisa ambos movimientos en la vista de conciliación para dejar el saldo restante abierto o gestionar la devolución/saldo a favor según el procedimiento interno.

\---

#### 4.10. Abrir, gestionar y cerrar incidencias o disputas de cobro

**Quién puede realizarla:** Usuario Operativo, Administrador y Superadministrador.

**Antes de empezar:** El cliente (y la factura, si el caso está ligado a un documento concreto) debe existir en el sistema.

**Pasos:**

1. Accede al módulo **Incidencias** en el menú lateral y pulsa **"Nueva incidencia"**.
2. Selecciona el cliente, asocia opcionalmente la factura en disputa, establece la prioridad y describe el problema (puedes usar menciones `@usuario` para avisar internamente a un compañero).
3. Si la factura está en disputa, activa la casilla **"Pausar notificaciones automáticas de cobro"** y guarda la incidencia.
4. Una vez resuelto el caso, entra en la incidencia, redacta la resolución obligatoria y pulsa **"Cerrar incidencia"**.

`\[Insertar boceto relevante: Formulario de incidencia con opción de pausar recordatorios de cobro]`

**Resultado esperado:** Los recordatorios automáticos de impago quedan detenidos mientras dura la investigación y se reactivan o ajustan al registrar el cierre con su resolución documentada.

**Si algo sale mal:** El sistema no permitirá cerrar la incidencia si el campo de resolución está vacío.

\---

#### 4.11. Solicitar y aprobar excepciones comerciales o condonaciones de deuda

**Quién puede realizarla:**

* *Solicitud de excepciones comerciales:* Usuario Operativo, Administrador y Superadministrador.
* *Solicitud de condonación de deudas:* Administrador y Superadministrador.
* *Aprobación de condonación de deudas:* Exclusivamente Superadministrador.

**Antes de empezar:** Contar con justificación documentada y respetar la separación de funciones (quien solicita no puede aprobar su propia solicitud).

**Pasos:**

1. Localiza la factura impagada o el cliente afectado y pulsa **"Solicitar condonación"** (o crea la solicitud de excepción comercial correspondiente).
2. Indica si la condonación es total o parcial, escribe el motivo obligatorio y pulsa **"Enviar a aprobación"**.
3. Desde un perfil autorizado distinto al solicitante, abre la solicitud en *Aprobaciones*, marca **"Generar nota de abono PDF"** si procede y confirma la resolución.

`\[Insertar boceto relevante: Bandeja de aprobaciones con detalle de condonación y nota de abono]`

**Resultado esperado:** La factura actualiza su estado contable, se genera el PDF de nota de abono (si se marcó) y la operación queda registrada en la auditoría inmutable.

**Si algo sale mal:**

* **Conflicto de separación de funciones:** Si un Administrador intenta aprobar una excepción solicitada por él mismo, el sistema bloqueará la acción; deberá validarla otro Administrador o un Superadministrador.

\---

### Bloque D: Informes, Administración y Gobierno del Sistema

#### 4.12. Generar informes y exportar el paquete contable para gestoría

**Quién puede realizarla:** Administrador y Superadministrador.

**Antes de empezar:** Haber iniciado sesión con perfil autorizado.

**Pasos:**

1. Selecciona **"Informes y Gestoría"** en el menú lateral izquierdo.
2. **Para exportar indicadores individuales:** En el panel izquierdo, elige el indicador financiero en el desplegable y pulsa **"Exportar CSV"**.
3. **Para descargar el cierre contable completo:** En el panel derecho (*Paquete Gestoría*), selecciona el año y periodo en los desplegables y pulsa **"Generar Paquete ZIP"**.

`\[Insertar boceto relevante: Pantalla Informes y Gestoría con panel de analíticas y descarga de Paquete ZIP]`

**Resultado esperado:** Se descarga un archivo CSV con los datos analíticos o un paquete comprimido ZIP con toda la documentación contable lista para remitir a la gestoría.

**Si algo sale mal:**

* **Periodo aún abierto:** Si generas el paquete de un periodo que todavía no ha finalizado, los informes incluirán automáticamente una marca de agua de **BORRADOR**.

\---

#### 4.13. Configurar objetivos financieros, usuarios y revisión anual de tarifas

**Quién puede realizarla:** Administrador y Superadministrador *(la aprobación de cambios de tarifa fuera de margen corresponde solo al Superadministrador)*.

**Antes de empezar:** Contar con permisos de administración activos.

**Pasos:**

1. **Objetivo mensual:** En el *Dashboard financiero*, pulsa **"Configurar objetivo"** dentro de *Objetivo de facturación*, introduce el importe y pulsa **"Guardar objetivo"**.
2. **Usuarios internos:** Entra en *Administración > Usuarios y Roles*, pulsa **"+ Crear usuario"**, introduce el correo `@turbineh.com`, nombre, apellidos y rol, y guarda (o entra en un usuario existente `>` para cambiar su rol o pulsar **"Desactivar"**).
3. **Revisión anual de tarifas:** En el *Dashboard*, pulsa la tarjeta **"Revisiones anuales"**, revisa la facturación anual y tarifa sugerida de cada cliente y pulsa **"Revisar"** para enviar la propuesta a *Aprobaciones* o confirmarla.

`\[Insertar boceto relevante: Vista de Revisión anual de tarifas con comparativa de tarifa actual y sugerida]`

**Resultado esperado:** El objetivo queda auditado, el nuevo usuario recibe su enlace de activación de un solo uso y las tarifas revisadas se aplican únicamente a las futuras facturas sin alterar las pasadas.

**Si algo sale mal:**

* **Correo no corporativo o duplicado:** El sistema rechaza correos externos a `@turbineh.com` o ya existentes.
* **Jerarquía de cuentas:** Un Administrador no puede desactivar su propia cuenta ni editar la de un Superadministrador.

\---

#### 4.14. Personalizar plantillas de comunicación

**Quién puede realizarla:** Administrador y Superadministrador.

**Antes de empezar:** Haber iniciado sesión con permisos de administración.

**Pasos:**

1. Accede a *Administración > Plantillas* en el menú lateral izquierdo.
2. Selecciona el tipo de notificación (*Recordatorio preventivo*, *Factura vencida*, *Rebote* o *Confirmación de pago*) y el idioma (`ES` / `EN`).
3. Edita la versión activa (`>`) usando las variables dinámicas permitidas (`{empresa}`, `{numero\_factura}`, `{importe}`, `{vencimiento}`, `{responsable}`, `{enlace\_soporte}`), pulsa **"Vista previa"** o envía un correo de prueba y guarda. *(Puedes volver a una versión anterior pulsando **"Restaurar"** en el historial).*

`\[Insertar boceto relevante: Editor de plantillas con selector de idioma y variables dinámicas]`

**Resultado esperado:** Se crea una nueva versión numerada (`v4`, `v7`...) de la plantilla sin perder el historial de versiones previas.

**Si algo sale mal:**

* **Error de sintaxis en variables:** Si escribes una variable inexistente o mal formada, el sistema la marcará en rojo e impedirá guardar hasta corregirla.

\---

#### 4.15. Administrar configuración global, cerrar periodos fiscales y consultar auditoría

**Quién puede realizarla:** Exclusivamente Superadministrador *(los Administradores pueden participar en el cierre de periodos según configuración)*.

**Antes de empezar:** Para cerrar un periodo fiscal, deben haberse completado las entregas a gestoría sin dejar facturas en borrador ni aprobaciones pendientes.

**Pasos:**

1. **Configuración global:** Entra en *Gobierno > Configuración Global*, revisa las pestañas (*Entidades emisoras*, *Fiscalidad y proyectos*, *Aprobaciones y alertas*, *Seguridad e integraciones*), pulsa **"Simular impacto"** y finalmente **"Guardar configuración"**.
2. **Cierre de periodo y backups:** Entra en *Administración > Periodos Fiscales y Salud*. En el panel izquierdo pulsa **"Cerrar periodo"** tras verificar que no hay borradores pendientes; en el panel derecho supervisa los backups y usa **"Ejecutar prueba de restauración simulada"** o **"Descargar respaldo cifrado"**.
3. **Auditoría:** Entra en *Gobierno > Auditoría*, filtra por usuario, acción (`UPDATE`, `CREATE`, `SEND`, `APPROVE`) o datos GDPR y pulsa **"Exportar log"** si necesitas descargar el registro.

`\[Insertar boceto relevante: Panel de Periodos Fiscales y Salud del Sistema]`

**Resultado esperado:** Las reglas globales aplican solo a operaciones futuras, el trimestre cerrado queda bloqueado contra cualquier edición y la actividad del sistema queda auditada de forma inmutable durante 7 años.

**Si algo sale mal:**

* **Intento de edición en periodo cerrado:** Una vez cerrado un trimestre, ningún usuario (incluido el Superadministrador) podrá crear, editar ni eliminar facturas en ese intervalo; cualquier corrección requerirá una factura rectificativa.

\---

## 5\. Problemas frecuentes y ayuda

|Problema|Qué puede hacer el usuario|
|-|-|
|**Bloqueo de inicio de sesión tras varios intentos fallidos**|Esperar **15 minutos** a que expire el bloqueo automático o contactar con un Administrador/Superadministrador para que desbloquee la cuenta desde *Usuarios y Roles*.|
|**Olvido de contraseña o enlace de activación caducado**|Utilizar la opción **"¿Olvidaste tu contraseña?"** en la pantalla de acceso con el correo `@turbineh.com` y revisar la carpeta de correo no deseado.|
|**El sistema impide dar de baja a un cliente**|Revisar la pestaña de facturas del cliente: tiene saldo pendiente o facturas vencidas. Debe liquidarse primero mediante cobro, factura rectificativa o condonación autorizada.|
|**No se puede eliminar un contacto de un cliente**|El contacto está marcado como único *Contacto Principal de Facturación*. Añadir o designar otro contacto principal antes de eliminar el anterior.|
|**No se puede editar una factura ya emitida**|Las facturas emitidas o pagadas son inmutables. Si el trimestre está abierto, usar los ajustes autorizados con motivo; si el trimestre está cerrado, pulsar **"Crear rectificativa"**.|
|**Error al guardar una plantilla de notificación**|Comprobar que todas las variables dinámicas estén escritas exactamente como permite el sistema (`{empresa}`, `{numero\_factura}`, `{importe}`, `{vencimiento}`, `{responsable}`, `{enlace\_soporte}`) sin errores de sintaxis.|
|**El paquete de gestoría aparece con marca de agua "BORRADOR"**|Se ha seleccionado un periodo fiscal que aún no ha concluido. Esperar al cierre del periodo o utilizar el archivo únicamente como consulta previa.|
|**Un Administrador no puede aprobar una excepción comercial**|Si el Administrador fue quien creó la solicitud, las reglas de separación de funciones bloquean su autoaprobación. Debe aprobarla otro Administrador o un Superadministrador.|

\---

## 6\. Cobertura (anexo técnico breve)

|Apartado del manual|Caso de uso / Proceso funcional|Pantallas / Módulos|
|-|-|-|
|**2 / 4.13**|CU-01 · Autenticación, recuperación de cuenta y gestión de usuarios internos|UI-01 (Login / Recuperación), UI-14 (Usuarios y Roles)|
|**3 / 4.13**|CU-02 · Consulta de Dashboard diario, financiero y configuración de objetivos|UI-02 (Dashboard Principal)|
|**4.1 / 4.2**|CU-03 · Alta comercial de cliente, prorrateo y gestión de datos fiscales/contactos|UI-03 (Listado Clientes), UI-04 (Alta / Ficha de Cliente)|
|**4.3 / 4.4**|CU-04 · Pausa, reactivación, baja comercial con anonimización, delegación y fusión|UI-04 (Ficha de Cliente), UI-05 (Detección de Duplicados)|
|**4.5 / 4.6**|CU-05 · Emisión de presupuestos, facturas puntuales y control de facturación recurrente|UI-06 (Facturas), UI-07 (Facturación Recurrente)|
|**4.7 / 4.8**|CU-06 · Modificación en periodo abierto, facturas rectificativas y gestión de adjuntos|UI-06 (Detalle de Factura / Rectificativas)|
|**4.9**|CU-07 · Conciliación automática por webhook y registro manual de transferencias|UI-08 (Conciliación de Pagos)|
|**4.10 / 4.11**|CU-08 · Gestión de incidencias/disputas, excepciones comerciales y condonación de deudas|UI-09 (Incidencias), UI-10 (Bandeja de Aprobaciones)|
|**4.12**|CU-09 · Exportación de analíticas CSV y generación de Paquete ZIP para gestoría|UI-11 (Informes y Gestoría)|
|**4.13 / 4.14**|CU-10 · Revisión anual automática de tarifas y versionado de plantillas de notificación|UI-12 (Revisión Anual de Tarifas), UI-13 (Plantillas)|
|**4.15**|CU-11 · Configuración global, cierre de periodos fiscales, backups y auditoría GDPR|UI-15 (Periodos Fiscales y Salud), UI-16 (Configuración Global), UI-17 (Auditoría)|



