from pathlib import Path
from playwright.sync_api import sync_playwright
import mimetypes
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None,args=['--no-sandbox'])
    page=browser.new_page(); errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
    base='https://amber.test/'
    def serve(route):
        from urllib.parse import urlsplit,unquote
        path=root/unquote(urlsplit(route.request.url).path.lstrip('/'))
        if path.is_file(): route.fulfill(path=str(path),content_type=mimetypes.guess_type(path)[0] or 'application/octet-stream')
        else: route.fulfill(status=404,body='Not found')
    page.route(base+'**',serve)
    page.goto(base+'catalogo.html'); page.locator('.product-card').first.wait_for(); assert page.locator('.product-card').count()==4
    page.locator('#buscar').fill('Hawas'); assert page.locator('.product-card').count()==1
    page.locator('.product-card a').first.click(); page.get_by_role('button',name='Agregar al carrito').click()
    page.goto(base+'carrito.html'); page.locator('#productos-carrito input').wait_for(); page.reload(); page.locator('#productos-carrito input').wait_for()
    page.locator('#confirmar-pedido').click(); assert 'Hawas' in page.locator('#mensaje-pedido textarea').input_value(); assert 'wa.me' in page.get_by_role('link',name='Continuar en WhatsApp').get_attribute('href')
    page.goto(base+'contacto.html'); page.locator('#nombre').fill('Prueba Amber'); page.locator('#correo').fill('prueba@example.com'); page.locator('#motivo').select_option(index=1); page.locator('#mensaje').fill('Consulta de prueba del catálogo'); page.locator('#formulario-contacto button').click(); page.get_by_role('link',name='Continuar en WhatsApp').wait_for(); assert not errors,errors
    print('E2E: catálogo, filtro, detalle, carrito persistente, consulta y contacto OK'); browser.close()
