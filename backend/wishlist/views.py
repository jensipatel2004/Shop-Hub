from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .models import Wishlist
from .serializers import WishlistSerializer
from products.models import Product


class AddWishlistView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        product_id = request.data.get(
            "product_id"
        )

        product = Product.objects.get(
            id=product_id
        )

        item, created = Wishlist.objects.get_or_create(
            user=request.user,
            product=product
        )

        if created:
            return Response(
                {
                    "message": "Added to wishlist"
                }
            )

        return Response(
            {
                "message": "Already exists"
            }
        )


class WishlistView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        items = Wishlist.objects.filter(
            user=request.user
        )

        serializer = WishlistSerializer(
            items,
            many=True
        )

        return Response(serializer.data)


class RemoveWishlistView(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        item = Wishlist.objects.get(
            id=pk
        )

        item.delete()

        return Response(
            {
                "message": "Removed from wishlist"
            }
        )
