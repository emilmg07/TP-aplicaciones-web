# Amber Club — Final Aplicaciones Web I

Ejecutar desde FINAL: `python -m http.server 8000` (Windows: `py -m http.server 8000`). Abrir http://localhost:8000. No abrir HTML con doble clic porque fetch requiere HTTP.

## Configuración indispensable
Editar `js/pedidos.js`, constante TELEFONO_COMERCIAL: número real de WhatsApp con código internacional, sin +, espacios ni guiones. Sin número el enlace permite elegir destinatario. El usuario debe confirmar el envío; no se simula la recepción. Los precios y stock se consultan, como en el TP4 original.

## Pruebas
`npm test` con Node 22: siete pruebas unitarias/de integración con fetch y almacenamiento simulados. Prueba E2E en `tests/e2e.py`, requiere Python, Playwright y Chromium. En el entorno de elaboración el navegador bloqueó la navegación por política administrativa; E2E pendiente de ejecución exitosa.

## Publicación
Subir todo el repositorio a GitHub incluyendo `.github/workflows/ci.yml`. En Vercel importar repositorio y seleccionar FINAL como Root Directory, Framework Preset Other, sin comando de compilación. Verificar URL y flujo de pedido. GitHub Actions corre las pruebas en push y pull request. Para impedir que cambios fallidos lleguen a producción, exigir el check test antes de fusionar a main y configurar main como rama de producción en Vercel. Sin esa configuración, CI no garantiza bloquear despliegues. No se ha publicado ni se ha enviado un pedido real desde este entorno.

## Entrega
Conservar TP1–TP4 originales. Completar PDF unificado, video y datos de entrega con URLs reales. Revisar correcciones del docente (no incluidas en el ZIP).
