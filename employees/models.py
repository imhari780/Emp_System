from django.db import models

# Create your models here.
from django.db import models
from forms_builder.models import Form

class Employee(models.Model):
    form = models.ForeignKey(Form, on_delete=models.CASCADE)
    data = models.JSONField()