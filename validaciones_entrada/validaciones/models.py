from django.db import models


class RegistroEntrada(models.Model):
	nombre = models.CharField(max_length=50)
	edad = models.PositiveSmallIntegerField()
	email = models.EmailField()
	curp = models.CharField(max_length=18)
	rfc = models.CharField(max_length=13)
	direccion = models.CharField(max_length=120)
	created_at = models.DateTimeField(auto_now_add=True)

	def __str__(self) -> str:
		return f"{self.nombre} ({self.email})"
