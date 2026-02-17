import re

from django import forms

from .models import RegistroEntrada
from .patterns import (
    CURP_PATTERN,
    DIRECCION_PATTERN,
    NOMBRE_PATTERN,
    RFC_PATTERN,
)


class ValidacionesEntradaForm(forms.ModelForm):
    class Meta:
        model = RegistroEntrada
        fields = ["nombre", "edad", "email", "curp", "rfc", "direccion"]

    nombre = forms.CharField(
        min_length=3,
        max_length=50,
        widget=forms.TextInput(
            attrs={
                "class": "form-control",
                "placeholder": "Cristian",
                "pattern": NOMBRE_PATTERN,
                "title": "Solo letras y espacios (3 a 50 caracteres)",
                "autocomplete": "name",
            }
        ),
        error_messages={"required": "Ingresa tu nombre"},
    )

    edad = forms.IntegerField(
        min_value=0,
        max_value=120,
        widget=forms.NumberInput(
            attrs={
                "class": "form-control",
                "placeholder": "20",
                "title": "Ingresa una edad entre 0 y 120",
                "inputmode": "numeric",
            }
        ),
        error_messages={
            "required": "Ingresa tu edad",
            "min_value": "La edad no puede ser negativa",
            "max_value": "La edad máxima es 120",
            "invalid": "La edad debe ser un número",
        },
    )

    email = forms.EmailField(
        max_length=254,
        widget=forms.EmailInput(
            attrs={
                "class": "form-control",
                "placeholder": "correo@ejemplo.com",
                "title": "Ingresa un correo válido",
                "autocomplete": "email",
            }
        ),
        error_messages={
            "required": "Ingresa tu correo",
            "invalid": "Ingresa un correo válido",
        },
    )

    curp = forms.CharField(
        min_length=18,
        max_length=18,
        widget=forms.TextInput(
            attrs={
                "class": "form-control",
                "placeholder": "GOCC050221HDFRRL09",
                "pattern": CURP_PATTERN,
                "title": "CURP de 18 caracteres en MAYÚSCULAS",
                "autocomplete": "off",
            }
        ),
        error_messages={"required": "Ingresa tu CURP (18 caracteres)"},
    )

    rfc = forms.CharField(
        min_length=13,
        max_length=13,
        widget=forms.TextInput(
            attrs={
                "class": "form-control",
                "placeholder": "GOCC050221XXX",
                "pattern": RFC_PATTERN,
                "title": "RFC: 4 letras, 6 números, 3 alfanuméricos (MAYÚSCULAS)",
                "autocomplete": "off",
            }
        ),
        error_messages={"required": "Ingresa tu RFC (13 caracteres)"},
    )

    direccion = forms.CharField(
        min_length=5,
        max_length=120,
        widget=forms.TextInput(
            attrs={
                "class": "form-control",
                "placeholder": "Av. Universidad #100, Col. Centro",
                "pattern": DIRECCION_PATTERN,
                "title": "5 a 120 caracteres. Letras, números y . , # -",
                "autocomplete": "street-address",
            }
        ),
        error_messages={"required": "Ingresa tu dirección"},
    )


    def clean_nombre(self):
        data = self.cleaned_data["nombre"].strip()
        if not re.fullmatch(NOMBRE_PATTERN, data):
            raise forms.ValidationError("Solo letras y espacios (3 a 50).", code="invalid")
        return data

    def clean_curp(self):
        data = self.cleaned_data["curp"].strip().upper()
        if not re.fullmatch(CURP_PATTERN, data):
            raise forms.ValidationError(
                "CURP inválida. Debe ser de 18 caracteres en MAYÚSCULAS.",
                code="invalid",
            )
        return data

    def clean_rfc(self):
        data = self.cleaned_data["rfc"].strip().upper()
        if not re.fullmatch(RFC_PATTERN, data):
            raise forms.ValidationError(
                "RFC inválido. Revisa el formato y usa MAYÚSCULAS.",
                code="invalid",
            )
        return data

    def clean_direccion(self):
        data = self.cleaned_data["direccion"].strip()
        if not re.fullmatch(DIRECCION_PATTERN, data):
            raise forms.ValidationError(
                "Dirección inválida (solo letras, números y . , # -).",
                code="invalid",
            )
        return data

