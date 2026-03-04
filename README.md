# Validaciones de Entrada (Django)

Proyecto demo para **validar datos de entrada** combinando:
- **Frontend (HTML5 + JS):** validación inmediata (atributo `pattern`, tipos de input, mensajes).
- **Backend (Django):** validación definitiva con `ModelForm` y métodos `clean_*`.

La app principal vive en `validaciones/` y la pantalla de prueba está en la ruta `/`.

## Requisitos

- **Python** (compatible con Django 5.2)
- `pip`

> Nota: el proyecto usa **SQLite** por defecto (archivo local) y no requiere levantar servicios extra.

## Instalación y ejecución (local)

Desde la raíz del repo:

```bash
cd validaciones_entrada

pip install -r ../requirements.txt

python manage.py migrate
python manage.py runserver
```

## Dónde está cada cosa

- `validaciones_entrada/settings.py`: configuración Django (apps instaladas, templates, SQLite, static).
- `validaciones/forms.py`: formulario `ValidacionesEntradaForm` con validaciones `clean_*`.
- `validaciones/patterns.py`: regex reutilizables (mismo patrón para HTML y backend).
- `validaciones/views.py`: vista `formulario_validaciones` (render HTML y JSON para AJAX).
- `validaciones/models.py`: modelo `RegistroEntrada`.
- `validaciones/templates/validaciones/formulario.html`: UI y guía didáctica.
- `static/`: CSS y JS.

## Buena práctica implementada

- **Validación en dos capas (defensa en profundidad):**
  - El navegador valida al escribir (mejor UX).
  - Django valida siempre en servidor con `form.is_valid()` (seguridad / consistencia).

- **Regex centralizadas y reutilizables:**
  - Los patrones viven en `validaciones/patterns.py`.
  - Se usan tanto en el atributo `pattern` del input (frontend) como en `re.fullmatch()` (backend).

- **Mensajes de error claros por campo:**
  - Se definen `error_messages` en los campos del formulario y mensajes específicos en `clean_*`.

- **Respuestas JSON para AJAX:**
  - Si la petición es `XMLHttpRequest`, se responde con `JsonResponse`.
  - En caso de error se retorna **HTTP 400** con `form.errors`.

## Librerías utilizadas

### Backend
- **Django 5.2.4**
- Biblioteca estándar de Python: `re`, `pathlib`, etc.

### Frontend
- **Bootstrap 5.3.8** (CDN)
- **Bootstrap Icons 1.11.3** (CDN)
- **JavaScript vanilla** (sin frameworks)
