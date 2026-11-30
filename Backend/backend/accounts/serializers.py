from rest_framework import serializers
from .models import BankAccountModel

class AccountsSerializers(serializers.ModelSerializer):
    class Meta:
        model=BankAccountModel
        fields="__all__"