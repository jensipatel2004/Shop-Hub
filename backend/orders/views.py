import uuid

from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from cart.models import Cart, CartItem
from .models import Order, OrderItem
from .serializers import OrderSerializer
from payments.models import Payment


class PlaceOrderView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        payment_method = request.data.get(
            "payment_method"
        )

        cart = Cart.objects.get(
            user=request.user
        )

        cart_items = CartItem.objects.filter(
            cart=cart
        )

        total = 0

        for item in cart_items:
            total += item.quantity * item.product.price

        order = Order.objects.create(
            user=request.user,
            total_amount=total,
            payment_status=True
        )

        for item in cart_items:

            OrderItem.objects.create(
                order=order,
                product=item.product,
                quantity=item.quantity,
                price=item.product.price
            )

        Payment.objects.create(
            order=order,
            payment_method=payment_method,
            transaction_id=str(uuid.uuid4())
        )

        cart_items.delete()

        return Response(
            {
                "message": "Order placed successfully",
                "order_id": order.id
            }
        )


class OrderHistoryView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        orders = Order.objects.filter(
            user=request.user)

        serializer = OrderSerializer(
            orders,
            many=True
        )

        return Response(serializer.data)


class OrderDetailView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        order = Order.objects.get(
            id=pk
        )

        serializer = OrderSerializer(order)

        return Response(serializer.data)
    
class UpdateOrderStatusView(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        if request.user.role != "admin":
            return Response(
                {
                    "error": "Permission denied"
                },
                status=403
            )

        order = Order.objects.get(
            id=pk
        )

        order.status = request.data.get(
            "status"
        )

        order.save()

        return Response(
            {
                "message": "Status updated"
            }
        )
