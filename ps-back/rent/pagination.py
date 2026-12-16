# pagination.py
from rest_framework.pagination import CursorPagination, PageNumberPagination

class ProductsPageNumberPagination(PageNumberPagination):
    page_size = 5
    page_size_query_param = "limit"  # Allow ?limit=50 to override page size
    max_page_size = 100
    page_query_param = "page"  # Use ?page=2 for page 2

