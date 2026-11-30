import json

from django.http import JsonResponse
from django.shortcuts import render
from django.views.decorators.csrf import csrf_exempt
from .models import BankAccountModel
from .serializers import AccountsSerializers
import random

# Create your views here.


@csrf_exempt
def create(req):
    jsondata=json.loads(req.body)
    account_type=jsondata.get("account_type")
    if not account_type:
        return JsonResponse({"status":"Account type is needed..!"})
    user=jsondata.get('user')
    last_account=BankAccountModel.objects.order_by("account_number").first()
    if last_account:
        account_number=last_account.account_number+1
    account_number=random.randint(100000,9999999)
    account=BankAccountModel.objects.create(
        user=user,
        account_number=account_number,
        account_type="savings",
        balance=0,
        status="active" 
    )
    serializer=AccountsSerializers(account)
    return JsonResponse({"status":serializer.data})

def viewaccount(req):
    modeldata=BankAccountModel.objects.all()
    serializers=AccountsSerializers(modeldata,many=True)
    return JsonResponse({"Status":serializers.data})

