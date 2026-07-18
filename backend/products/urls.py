from django.urls import path
from .views import *

urlpatterns = [

    path(
        'categories/',
        CategoryListCreateView.as_view()
    ),

    path(
        'categories/<int:pk>/',
        CategoryDetailView.as_view()
    ),

    path(
        '',
        ProductListCreateView.as_view()
    ),

    path(
        '<int:pk>/',
        ProductDetailView.as_view()
    ),

    path(
        'search/',
        SearchProductView.as_view()
    ),

    path(
        'create/',
        CreateProductView.as_view()
    ),

    path(
        'update/<int:pk>/',
        UpdateProductView.as_view()
    ),

    path(
        'delete/<int:pk>/',
        DeleteProductView.as_view()
    ),
]