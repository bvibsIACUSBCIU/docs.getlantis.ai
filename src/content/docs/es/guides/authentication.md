---
title: Autenticación
description: Crea una clave de API de Lantis, guárdala de forma segura y úsala en cada solicitud.
---

Lantis autentica las solicitudes de API mediante un token Bearer. Crea y administra las claves en la [consola de tokens](https://getlantis.ai/console/token) y envía la clave en la cabecera `Authorization`.

```http
Authorization: Bearer YOUR_LANTIS_API_KEY
```

## Crear una clave

1. Abre la [consola de tokens](https://getlantis.ai/console/token) y crea una clave para el entorno que vas a configurar.
2. Copia el valor y guárdalo en un almacén de secretos. No lo pegues en el código fuente, en una aplicación web ni en una incidencia pública.
3. Consulta la [página de precios](https://getlantis.ai/pricing) y comprueba el ID exacto del modelo al que tienes acceso.

En los ejemplos se usa `https://getlantis.ai/v1` como URL base. Si la consola muestra otra dirección para tu cuenta, utiliza la de la consola.

## Configurar la clave en local

Durante las pruebas, introduce la clave con una lectura oculta de Bash. Pégala sin el prefijo `Bearer`:

```bash
export LANTIS_BASE_URL='https://getlantis.ai/v1'
read -rsp 'LANTIS_API_KEY: ' LANTIS_API_KEY; echo
export LANTIS_API_KEY
```

Comprueba que la variable existe sin mostrar su contenido:

```bash
test -n "$LANTIS_API_KEY" && echo 'Clave de API configurada'
```

## Enviar la cabecera

Sustituye `YOUR_MODEL_ID` por el ID de un modelo compatible con Chat Completions de [Modelos y precios](https://getlantis.ai/pricing). Ejecuta la prueba en la misma terminal. La solicitud puede tener un coste.

```bash
curl -sS "$LANTIS_BASE_URL/chat/completions" \
  -H "Authorization: Bearer $LANTIS_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"YOUR_MODEL_ID","messages":[{"role":"user","content":"Responde solo con OK."}]}'
```

Los SDK de OpenAI del [inicio rápido](/es/quickstart/) añaden `Bearer` automáticamente. Pasa solo la clave. Si recibes un `401`, comprueba que no falte la clave ni se repita el prefijo. Para un `403`, revisa los permisos y la cuota en la [guía de errores](/es/guides/errors/).

## Proteger y rotar claves

En producción, guarda la clave en el gestor de secretos del entorno de despliegue. Una aplicación web, móvil o un repositorio público no pueden mantenerla en secreto. Si una clave aparece en un commit, registro, captura o paquete de cliente, revócala en la [consola de tokens](https://getlantis.ai/console/token), crea otra y actualiza el servicio.

Al terminar las pruebas, elimina las variables de la sesión:

```bash
unset LANTIS_API_KEY LANTIS_BASE_URL
```
