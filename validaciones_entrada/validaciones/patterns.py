# Patrones para validaciones (backend con Python `re.fullmatch` y frontend con HTML `pattern`).
# Nota: `pattern` de HTML se evalúa como coincidencia total; aun así dejamos anclas para claridad.

NOMBRE_PATTERN = r"^[A-Za-zÁÉÍÓÚáéíóúÑñ ]{3,50}$"
MATRICULA_UTEZ_PATTERN = r"^\d{5}[A-Za-z]{2}\d{3}$"
CORREO_INSTITUCIONAL_PATTERN = r"^[a-zA-Z0-9._%+-]+@utez\.edu\.mx$"
TELEFONO_10_PATTERN = r"^\d{10}$"
RFC_PATTERN = r"^[A-ZÑ&]{4}\d{6}[A-Z0-9]{3}$"

# CURP (18 caracteres). Patrón didáctico (no valida el dígito verificador).
CURP_PATTERN = r"^[A-Z][AEIOUX][A-Z]{2}\d{6}[HM][A-Z]{5}[0-9A-Z]\d$"

# Dirección: letras/números y algunos símbolos comunes.
DIRECCION_PATTERN = r"^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9.,#\- ]{5,120}$"
