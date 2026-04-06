from django.shortcuts import render
from .models import Breed, Dog

# Главная страница
def main(request):
    # получим список пород
    breeds = Breed.objects.all()
    return render(request, 'index.html', {'breeds': breeds})

# список собак
def dogs_list(request, id_breed):
    # получим список пород
    breeds = Breed.objects.all()
    # получим список собак этой породы
    dogs = Dog.objects.filter(breed_id=id_breed)
    return render(request, 'dogs_list.html', {'breeds': breeds, 'dogs': dogs})

# Create your views here.
