
from django.urls import include, path
from .  import views



urlpatterns = [
    path('create/',views.create),
    path('viewaccount/',views.viewaccount)
]
