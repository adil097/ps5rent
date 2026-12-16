from rest_framework import generics
from rest_framework.permissions import AllowAny
from .models import Item
from .serializers import ItemSerializer
from .pagination import ProductsPageNumberPagination


class ItemListView(generics.ListAPIView):
    """
    List view for items with page number pagination.
    Supports ?page=2, ?page=3, etc.
    """
    queryset = Item.objects.all().order_by("created_at", "id")
    serializer_class = ItemSerializer
    permission_classes = (AllowAny,)
    pagination_class = ProductsPageNumberPagination  # Supports ?page=2, ?page=3
