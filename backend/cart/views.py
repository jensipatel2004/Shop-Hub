from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .models import Cart, CartItem
from .serializers import CartSerializer
from products.models import Product


class AddToCartView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        product_id = request.data.get("product_id")
        quantity = request.data.get("quantity")

        product = Product.objects.get(id=product_id)

        cart, created = Cart.objects.get_or_create(
            user=request.user
        )

        item, item_created = CartItem.objects.get_or_create(
            cart=cart,
            product=product
        )

        if not item_created:
            item.quantity += int(quantity)

        else:
            item.quantity = quantity

        item.save()

        return Response(
            {
                "message": "Added to cart"
            }
        )


class ViewCartView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        cart, created = Cart.objects.get_or_create(
            user=request.user
        )

        serializer = CartSerializer(cart)

        return Response(serializer.data)


class UpdateCartView(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        item = CartItem.objects.get(id=pk)

        item.quantity = request.data.get(
            "quantity"
        )

        item.save()

        return Response(
            {
                "message": "Quantity updated"
            }
        )


class DeleteCartItemView(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        item = CartItem.objects.get(id=pk)

        item.delete()

        return Response(
            {
                "message": "Item deleted"
            }
        )
