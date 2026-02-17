from django.urls import path

from . import views

urlpatterns = [
    path("", views.formulario_validaciones, name="formulario_validaciones"),
]
