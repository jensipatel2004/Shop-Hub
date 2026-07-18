from django.urls import path
from .views import *

urlpatterns = [

    path(
        'add/',
        AddToCartView.as_view()
    ),

    path(
        '',
        ViewCartView.as_view()
    ),

    path(
        'update/<int:pk>/',
        UpdateCartView.as_view()
    ),

    path(
        'delete/<int:pk>/',
        DeleteCartItemView.as_view()
    ),
]