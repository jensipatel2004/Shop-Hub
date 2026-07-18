from django.urls import path
from .views import *

urlpatterns = [

    path(
        'add/',
        AddWishlistView.as_view()
    ),

    path(
        '',
        WishlistView.as_view()
    ),

    path(
        'delete/<int:pk>/',
        RemoveWishlistView.as_view()
    ),
]