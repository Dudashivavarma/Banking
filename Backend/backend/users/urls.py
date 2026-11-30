from django.urls import include, path

from . import views

urlpatterns = [
    path('register/',views.register),
    path('login/',views.login)
]
