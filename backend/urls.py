from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('users.urls')),      # autenticación
    path('api/', include('productos.urls')),  # productos
]

