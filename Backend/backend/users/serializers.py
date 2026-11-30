from .models import UsersModel
from rest_framework import serializers


class UsersSerializers(serializers.ModelSerializer):
    class Meta:
        model=UsersModel
        fields="__all__"