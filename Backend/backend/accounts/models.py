from django.db import models

# Create your models here.
class BankAccountModel(models.Model):
    user=models.CharField(max_length=100)
    account_number=models.IntegerField()
    account_type=models.CharField(max_length=100)
    balance=models.IntegerField()
    status=models.CharField(max_length=100)
    created_at=models.DateField(auto_now_add=True)
    updated_at=models.DateField(auto_now=True)