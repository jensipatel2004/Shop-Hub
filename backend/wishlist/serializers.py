from rest_framework import serializers
from .models import Wishlist
from products.serializers import ProductSerializer


class WishlistSerializer(serializers.ModelSerializer):

    product = ProductSerializer(read_only=True)

    product_name = serializers.CharField(
        source='product.name',
        read_only=True
    )

    price = serializers.DecimalField(
        source='product.price',
        max_digits=10,
        decimal_places=2,
        read_only=True
    )

    image = serializers.ImageField(
        source='product.image',
        read_only=True
    )

    class Meta:
        model = Wishlist
        fields = '__all__'