from django.http import JsonResponse
from django.shortcuts import render

from .forms import ValidacionesEntradaForm
from .models import RegistroEntrada


def formulario_validaciones(request):
	registros = RegistroEntrada.objects.order_by("-created_at")[:10]

	if request.method == "POST":
		form = ValidacionesEntradaForm(request.POST)

		if form.is_valid():
			registro = form.save()
			cleaned = dict(form.cleaned_data)
			payload = {
				"status": "ok",
				"mensaje": "Datos válidos. (Validación backend OK)",
				"id": registro.id,
				"data": cleaned,
			}
			if request.headers.get("x-requested-with") == "XMLHttpRequest":
				return JsonResponse(payload)
			return render(
				request,
				"validaciones/formulario.html",
				{"form": ValidacionesEntradaForm(), "resultado": payload, "registros": registros},
			)

		error_payload = {
			"status": "error",
			"mensaje": "Corrige los campos marcados.",
			"errors": form.errors,
		}
		if request.headers.get("x-requested-with") == "XMLHttpRequest":
			return JsonResponse(error_payload, status=400)
		return render(request, "validaciones/formulario.html", {"form": form, "registros": registros})

	form = ValidacionesEntradaForm()
	return render(request, "validaciones/formulario.html", {"form": form, "registros": registros})
