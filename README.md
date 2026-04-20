# NEXUS VISION - Landing Page

Landing page premium para captacion de leads de una empresa de instalacion de camaras de seguridad y alarmas.

## Stack tecnico

- Next.js 14 (App Router)
- TailwindCSS
- TypeScript
- SEO tecnico (Metadata API + Open Graph + Schema LocalBusiness)

## Estructura del proyecto

- `app/layout.tsx`: metadata SEO global
- `app/page.tsx`: entrada principal de la landing
- `app/api/contact/route.ts`: endpoint del formulario de contacto
- `components/landing-page.tsx`: composicion de toda la pagina
- `components/contact-form.tsx`: formulario y validacion
- `components/whatsapp-float.tsx`: boton flotante de WhatsApp
- `lib/site-config.ts`: configuracion editable de marca, ciudad y SEO local

## Configuracion local (macOS)

1. Instalar dependencias:

```bash
npm install
```

2. Ejecutar en modo desarrollo:

```bash
npm run dev
```

3. Abrir en navegador:

`http://localhost:3000`

4. Verificaciones recomendadas:

```bash
npm run lint
npm run build
```

## Personalizacion rapida

Edita `lib/site-config.ts` para cambiar:

- Ciudad para SEO local (`city`)
- Telefono y enlace de WhatsApp
- Mensajes comerciales
- Keywords locales

## WhatsApp y conversion

- Canal principal: boton CTA principal + boton flotante siempre visible
- URL preconfigurada:
  - `https://wa.me/5354755816?text=Hello%2C%20I%20am%20interested%20in%20installing%20security%20cameras%20and%20would%20like%20more%20information`
- Formulario secundario: `POST /api/contact` con validacion basica

## SEO local implementado

- Meta title y meta description
- Open Graph tags
- Schema markup tipo `LocalBusiness`
- Jerarquia semantica con `H1` y `H2`
- Frases objetivo:
  - `security camera installation in [CITY]`
  - `home and business alarm systems in [CITY]`

## Preparacion para GitHub

Ejecuta estos comandos en la raiz del proyecto:

```bash
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin <repo-url>
git push -u origin main
```

## Despliegue en Cloudflare Pages

### Configuracion del proyecto

- Framework preset: `Next.js`
- Build command: `npm run build`
- Output directory: `.next`

### Paso a paso

1. Subir el codigo a GitHub (repositorio `nexus-vision`).
2. Ir a Cloudflare Pages y seleccionar **Create a project**.
3. Conectar la cuenta de GitHub y seleccionar el repositorio.
4. Configurar:
   - Framework: `Next.js`
   - Build command: `npm run build`
   - Output directory: `.next`
5. Guardar y desplegar.
6. Verificar que el sitio cargue y que el CTA de WhatsApp funcione.

## Checklist de salida a produccion

- [ ] `npm install` sin errores
- [ ] `npm run dev` funcionando en `localhost:3000`
- [ ] `npm run lint` sin errores
- [ ] `npm run build` exitoso
- [ ] Formulario responde correctamente
- [ ] Boton de WhatsApp visible y funcional
