from django.db import models

# Create your models here.
class TranscationModels(models.Model):
    transaction_id=models.IntegerField()
    sender_account=models.CharField(max_length=100)
    receiver_account=models.CharField(max_length=100)
    transaction_type=models.CharField(max_length=100)
    amount=models.IntegerField()
    status=models.CharField(max_length=100)
    description=models.CharField(max_length=100)
    created_at=models.DateField(auto_now_add=True)