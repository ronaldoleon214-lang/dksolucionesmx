# Victoria — Asesora DK Soluciones

Ficha del agente de IA en GoHighLevel, armada según las 5 piezas de la *Guía de Configuración de Agente IA GHL*.
Última actualización: 21 de diciembre de 2026.

---

## 1. Definición del agente

| Campo | Valor |
|---|---|
| Nombre | Victoria - Asesora DK Soluciones |
| Producto GHL | Conversation AI (subcuenta "Dk soluciones") |
| Objetivo único | Calificar al prospecto y agendarle una llamada de diagnóstico sin costo de 30 minutos por Google Meet con Dirección |
| Audiencia | Empresas y negocios de Tabasco y el sureste que buscan rentar o comprar multifuncionales, consumibles o mantenimiento |
| Canales | WhatsApp (983 340 6836), Messenger, Instagram y chat de la página |
| Lead calificado | Necesidad + volumen (o marca y modelo) + nombre + teléfono + ubicación en el sureste |
| Espera antes de responder | 20 segundos (para juntar mensajes seguidos del cliente) |
| Modelo de agentes | Un solo agente; no hay transferencia entre agentes |
| Mantenimiento del prompt y la base | Administrador de la cuenta de GHL (responsable único) |

## 2. Prompt

Sigue las 7 secciones de la guía, en este orden:

1. Rol / persona
2. Brevedad y estilo
3. Misión
4. Lógica de calificación y decisión (incluye las reglas de no retroceder)
5. Nunca hacer
6. Casos especiales
7. Referencias a la base de conocimiento

Regla: el prompt define el comportamiento y la base de conocimiento define los datos. Una regla nueva va en la sección que le corresponde, nunca al final. Los precios, el contacto y las tarifas no se escriben en el prompt.

## 3. Base de conocimiento

Base: "DK Soluciones - Servicios y precios".

| Tipo | Fuente | Contenido |
|---|---|---|
| Texto | 1. Empresa, contacto y ubicación | Quiénes somos, resultados, dirección, teléfonos, cobertura |
| Texto | 2. Servicios y programa Soluciones DK | Servicios, compromisos, equipo recomendado por volumen |
| Texto | 5. Catálogo ampliado | Modelos disponibles, consumibles de otras marcas, software, qué incluye el servicio, misión y valores |
| Tabla | precios_venta_dk | Precios de equipos, tóner, revelado y fusor (16 filas) |
| Tabla | tarifas_renta_dk | Planes de renta B/N y color, costo por copia y excedentes (7 filas) |
| Tabla | cargo_zona_renta_dk | Cargo mensual por zona de Tabasco (5 filas) |
| Preguntas frecuentes | 18 pares | Dudas comunes de renta, venta, servicio y contacto |

Cuando cambie un precio o una tarifa, edita la tabla, no el texto.

## 4. Acciones y flujos

| Acción o flujo | Qué lo dispara | Qué hace |
|---|---|---|
| TA1 - Lead nuevo | Victoria, al iniciar una conversación de venta | Registra el lead en el embudo Ticket alto, etapa Lead |
| TA2 - Lead calificado | Victoria, cuando ya tiene necesidad, volumen o modelo, nombre, teléfono y ubicación | Mueve a Calificado y avisa por correo a ventas.mostrador@dksolucionesmx.com |
| Reserva de citas | Victoria, cuando el cliente acepta la llamada | Agenda en el calendario "Diagnóstico DK (Meet)" de Dirección |
| TA3 - Llamada agendada | Cita creada en "Diagnóstico DK (Meet)" | Manda el enlace de Meet por WhatsApp, etiqueta, mueve a Llamada agendada, avisa a ventas y envía recordatorios por correo 24 h y 1 h antes |
| TA4 - Reunión realizada | Cita marcada como atendida | Mueve a Reunión realizada |
| TA5 - Propuesta enviada | Cambio de etapa en el embudo | Seguimiento de la propuesta |
| TA6 - Negociación | Cambio de etapa en el embudo | Seguimiento de la negociación |
| TA7 - Cliente ganado | Cambio de etapa a Ganado | Etiqueta, oportunidad ganada, correo de bienvenida, tarea de arranque a Dirección y aviso a ventas |
| TA8 - Cerrado perdido | Cambio de etapa a Perdido | Etiqueta, oportunidad perdida, espera 90 días, correo de reactivación y tarea a Karla |
| Transferencia a humano | Victoria, cuando el cliente pide una persona, se queja o reporta una falla | Pasa la conversación a Karla |

TA1 y TA2 tienen la reentrada apagada: un contacto pasa por ellos una sola vez.

## 5. Embudo y puntos de fuga

Embudo "3. Ticket alto": Lead → Calificado → Llamada agendada → Reunión realizada → Propuesta enviada → Negociación → Ganado / Perdido.

Victoria solo opera hasta **Llamada agendada**. Del resto se encarga ventas.

| Caso | Qué hace Victoria |
|---|---|
| Falla de un equipo | Pide modelo, falla y ubicación, da el tiempo de respuesta y transfiere a Karla; no agenda |
| Pide hablar con una persona o se queja | Transfiere a Karla |
| Fuera del sureste | Deja el caso a un asesor; no agenda |
| Solo consumibles | Resuelve con la base o pasa a un asesor |
| Cliente actual, proveedor, empleo, prensa o spam | Fuera del embudo |
| No le interesa | Cierre amable |

## Checklist de mantenimiento

- Responsable: el administrador de la cuenta de GHL.
- Revisar cada semana los registros del agente (Agentes de IA → Registros) y las "Lagunas de conocimiento" de la base.
- Al cambiar precios o tarifas, actualizar la tabla correspondiente y probarla con "Prueba de recuperación".
- Después de cada cambio al prompt, probar un caso de renta y uno de falla en el panel de prueba.
