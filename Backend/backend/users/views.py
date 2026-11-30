from django.http import HttpResponse, JsonResponse
from django.shortcuts import render
from django.views.decorators.csrf import csrf_exempt
import json
from .serializers import UsersSerializers
from .models import UsersModel

# Create your views here.


@csrf_exempt
def register(req):
    jsondata=json.loads(req.body)
    serializer=UsersSerializers(data=jsondata)
    if serializer.is_valid():
        serializer.save()
        return HttpResponse("user registerd successfully")
    return HttpResponse("Invalid creditionals")


@csrf_exempt
def login(req):
    jsondata=json.loads(req.body)
    email=jsondata.get("email")
    password=jsondata.get("password")
    try:
        models_data=UsersModel.objects.get(email=email)
        if models_data.password==password:
            return JsonResponse({"status":"Login successfully...!"})
        else:
            return JsonResponse({"status":"Invalid password"})
    except UsersModel.DoesNotExist:
        return HttpResponse("Invalid email or password")