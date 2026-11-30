import json
from django.http import HttpResponse, JsonResponse
from django.shortcuts import render
from .models import TranscationModels
from  accounts.models import BankAccountModel
import random
from django.views.decorators.csrf import csrf_exempt
# Create your views here.
@csrf_exempt
def deposit(req):
    jsondata=json.loads(req.body)
    account_number=jsondata.get('account_number')
    amount=jsondata.get('amount')
    if not account_number:
        return JsonResponse({'sattus':'Account number is nedded..!'})
    if not amount:
        return JsonResponse({"status":"You Should Enter Amount..!"})
    account=BankAccountModel.objects.get(account_number=account_number)
    if amount<=0:
        return JsonResponse({"status":"Amount Must be grater than Zero..!"})
    account.balance=account.balance+amount
    account.save()
    transactiondata=TranscationModels.objects.create(
        transaction_id=str(random.randint(10000, 9999999)),
        sender_account="BANK",
        receiver_account=account_number,
        transaction_type="DEPOSIT",
        amount=amount,
        status="SUCCESS",
        description="Money deposited into account"
    )
    return  JsonResponse({
        "message": "Money deposited successfully",
        "transaction_id": transactiondata.transaction_id,
        "receiver_account": transactiondata.receiver_account,
        "transaction_type": transactiondata.transaction_type,
        "amount": transactiondata.amount,
        "status": transactiondata.status
    })

@csrf_exempt
def withdraw(req):
    jsondata=json.loads(req.body)
    account_number=jsondata.get('account_number')
    amount=jsondata.get('amount')
    if not account_number:
        return HttpResponse("Enter the Account Number 1st")
    if not amount:
        return HttpResponse("Enter the amount 1st")
    account=BankAccountModel.objects.get(account_number=account_number)
    account.balance=account.balance-amount
    account.save()
    transactiondata=TranscationModels.objects.create(
            transaction_id=100012,
            sender_account=account_number,
            receiver_account="CASH",
            transaction_type="WITHDRAW",
            amount=amount,
            status="SUCCESS",
            description="Money successfully debited from the account"
        )
    return  JsonResponse({
            "message": "Money debited successfully",
            "transaction_id": transactiondata.transaction_id,
            "receiver_account": transactiondata.receiver_account,
            "transaction_type": transactiondata.transaction_type,
            "amount": transactiondata.amount,
            "status": transactiondata.status
        })

@csrf_exempt
def transfer(req):
    jsondata=json.loads(req.body)
    receiver_account=jsondata.get('receiver_account')
    sender_account=jsondata.get('sender_account')
    amount=jsondata.get('amount')

    if receiver_account==sender_account:
        return JsonResponse({'status':'sender and receiver account must be different'})
    if amount <= 0:
        return JsonResponse(
            {"status": "Amount must be greater than zero"}
        )
    sender=BankAccountModel.objects.get(account_number=sender_account)
    receiver=BankAccountModel.objects.get(account_number=receiver_account)
    if sender.balance<amount:
        return JsonResponse({'status':'Insuffient Balance'})
    sender.balance=sender.balance-amount
    receiver.balance+=amount
    sender.save()
    receiver.save()
    return JsonResponse({
        "status": "Money transferred successfully",
        "sender_balance": sender.balance,
        "receiver_balance": receiver.balance
    })
