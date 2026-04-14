from rest_framework.routers import DefaultRouter
from .views import EmployeeViewSet

router = DefaultRouter()
router.register('', EmployeeViewSet)   # 👈 EMPTY
urlpatterns = router.urls