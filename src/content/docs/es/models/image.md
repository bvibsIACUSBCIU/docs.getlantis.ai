---
title: Modelos de imagen
description: Elige y llama a modelos de imagen en Lantis, incluidos OpenAI Images, imagen nativa de Gemini, Wan y Seedream.
---

Los modelos de imagen de Lantis generan o editan imágenes a partir de prompts de texto y, opcionalmente, imágenes de referencia. A diferencia de los modelos de texto, conservan sus propios contratos de solicitud: una petición de imagen no es un mensaje de Chat Completions y los campos de tamaño, cantidad y formato de salida dependen del modelo. Consulta [Modelos y precios](https://getlantis.ai/pricing) para ver los IDs disponibles en tu cuenta.

## Qué confirmar antes de llamar

1. El ID exacto del modelo y la interfaz indicada para él en el catálogo.
2. Si acepta solo prompts de texto, imágenes de referencia o ambos.
3. Los tamaños, proporciones, cantidad de imágenes y formatos de salida admitidos.
4. La unidad de facturación de la página de precios, por ejemplo por imagen generada en lugar de por token.

No copies parámetros de una familia de modelos de imagen a otra. Un parámetro aceptado por un modelo puede ignorarse o rechazarse en otro.

## OpenAI Images

Los modelos de imagen de OpenAI usan su contrato de generación de imágenes, no el contrato de chat. Usa el ID y los parámetros de imagen documentados para ese modelo, y envía la solicitud al endpoint de imágenes indicado en la documentación de Lantis o en la ficha del modelo.

Para uso interactivo, abre la [consola de Lantis](https://getlantis.ai/console) y selecciona un modelo de imagen disponible en el catálogo. Para uso mediante API, mantén la clave API en el servidor y lee la imagen generada desde el formato de respuesta que solicites.

## Gemini de imagen

Los modelos de imagen de Gemini pueden generar y editar imágenes mediante su interfaz nativa de imagen. Usa el endpoint y los campos específicos del modelo Gemini seleccionado y comprueba si espera una imagen de referencia o solo un prompt de texto.

## Wan / Seedream

Los modelos de imagen Wan y Seedream exponen sus propios campos de prompt, imagen de referencia, tamaño y semilla. Revisa la ficha del modelo con atención antes de adaptar parámetros de una aplicación existente, especialmente al cambiar desde un modelo de chat o de OpenAI Images.

## Trabajar con archivos generados

Las respuestas de imagen pueden devolver datos de imagen en línea o una URL. Si necesitas conservar una imagen, guarda una copia en tus propios sistemas según el formato de respuesta y las condiciones de conservación indicadas para ese modelo. Consulta la [Política de privacidad](/es/privacy-policy/) para saber cómo trata Lantis los recursos generados. Para calcular el coste, compara el número y la resolución de las imágenes generadas con la página de precios.

Si una solicitud falla, empieza por [Errores](/es/guides/errors/) y comprueba que el modelo admite el endpoint y los parámetros enviados.
