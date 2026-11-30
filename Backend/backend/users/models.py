from django.db import models

# Create your models here.
class UsersModel(models.Model):
    name=models.CharField(max_length=100)
    email=models.EmailField()
    password=models.CharField(max_length=100)
    first_name=models.CharField(max_length=100)
    last_name=models.CharField(max_length=100)
    phone=models.BigIntegerField()
    date_joined=models.DateField()
    is_active=models.CharField(max_length=100)