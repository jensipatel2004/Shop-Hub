from django.urls import path
from .views import *

urlpatterns = [

    path(
        'place/',
        PlaceOrderView.as_view()
    ),

    path(
        '',
        OrderHistoryView.as_view()
    ),

    path(
        '<int:pk>/',
        OrderDetailView.as_view()
    ),

    path(
        'status/<int:pk>/',
        UpdateOrderStatusView.as_view()
    ),
]