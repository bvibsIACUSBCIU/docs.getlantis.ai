---
title: Modelos de vídeo
description: Llama a modelos de vídeo en Lantis, incluidos Seedance, Wan, Kling, MiniMax y los flujos de tareas asíncronas de Runway.
---

Los modelos de vídeo de Lantis generan vídeo a partir de texto, imágenes o medios de referencia. La mayoría de las familias usan un flujo asíncrono: envías una tarea, recibes un identificador, consultas su estado hasta que termina y recuperas el archivo o resultado. Como cada familia tiene sus propios campos de solicitud, usa la ficha exacta del modelo en lugar de un esquema común de chat.

Consulta [Modelos y precios](https://getlantis.ai/pricing) para los modelos disponibles en tu cuenta y sus entradas, duraciones, resoluciones y unidades de facturación.

## Cómo funcionan las tareas asíncronas

1. **Envía una tarea** con el ID del modelo, el prompt y los campos de medios que requiera ese modelo.
2. **Guarda el ID de la tarea** devuelto por el servicio. No repitas la misma generación mientras la tarea siga en curso.
3. **Consulta el estado** mediante el mecanismo indicado para el modelo. Espera a un estado completado o fallido en lugar de dar la tarea por fallida tras un timeout del cliente.
4. **Recupera y guarda el resultado** antes de que caduque el enlace del proveedor. Si necesitas el vídeo a largo plazo, cópialo a tu propio almacenamiento.

Un timeout del cliente o una conexión interrumpida no significa necesariamente que la tarea no se haya creado o facturado. Consulta el estado antes de reintentar.

## Seedance

Los modelos de vídeo Seedance usan sus propios campos de tarea y recursos para generación texto-vídeo, imagen-vídeo y a partir de referencias. Confirma en la ficha del modelo el ID, la duración, la resolución y los requisitos de entrada. Si tu flujo gestiona recursos reutilizables, sigue las normas de recursos y conservación indicadas para esa función.

## Wan y Kling

Los modelos Wan y Kling exponen generación por tareas con entradas específicas para texto, primer fotograma o contenido de referencia. Comprueba si el modelo elegido es una variante texto-vídeo, imagen-vídeo o referencia-vídeo y envía solo los campos que acepta.

## MiniMax y Runway

Los modelos de vídeo MiniMax y Runway pueden aceptar texto, imagen o referencias según el modelo seleccionado. Verifica la proporción, duración, resolución y si el resultado se devuelve como URL o recurso antes de construir la descarga.

## Antes de enviar una tarea

- Confirma el ID exacto y sus modos de entrada en [Modelos y precios](https://getlantis.ai/pricing).
- Conoce la unidad de facturación: los modelos de vídeo suelen cobrarse por segundo generado o por tarea, no por token.
- Mantén las claves API en el servidor y evita incluirlas en solicitudes de vídeo generadas desde el navegador.
- Consulta el estado con moderación y guarda los estados en tu sistema para que recargar una página no reenvíe la tarea.
- Descarga el resultado pronto y no uses las URL del proveedor como almacenamiento permanente.

Si falla el envío o la consulta de estado, consulta [Errores](/es/guides/errors/) y [Uso y coste](/es/guides/usage-and-cost/).
