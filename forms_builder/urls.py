from rest_framework.routers import DefaultRouter
from .views import FormViewSet, FieldViewSet

router = DefaultRouter()
router.register('forms', FormViewSet)
router.register('fields', FieldViewSet)

urlpatterns = router.urls