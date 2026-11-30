
from django.urls import include, path
from . import views



urlpatterns = [
    path('deposit/',views.deposit),
    path('withdraw/',views.withdraw),
    path('transfer/',views.transfer)
    
]
