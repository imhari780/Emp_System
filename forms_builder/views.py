from django.shortcuts import render

# Create your views here.
from rest_framework import viewsets
from .models import Form, Field
from .serializers import FormSerializer, FieldSerializer

class FormViewSet(viewsets.ModelViewSet):
    queryset = Form.objects.all()
    serializer_class = FormSerializer

class FieldViewSet(viewsets.ModelViewSet):
    queryset = Field.objects.all()
    serializer_class = FieldSerializer