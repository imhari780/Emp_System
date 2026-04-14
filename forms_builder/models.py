from django.db import models

# Create your models here.
from django.db import models

class Form(models.Model):
    name = models.CharField(max_length=100)

class Field(models.Model):
    form = models.ForeignKey(Form, on_delete=models.CASCADE, related_name='fields')
    label = models.CharField(max_length=100)
    field_type = models.CharField(max_length=50)
    order = models.IntegerField()