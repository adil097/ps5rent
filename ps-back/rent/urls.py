from django.urls import path
from .views import ItemListView

urlpatterns = [
    path('all/', ItemListView.as_view(), name='item-list'),
]