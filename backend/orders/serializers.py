from rest_framework import serializers
from .models import Order, OrderItem
from payments.models import Payment


class OrderItemSerializer(serializers.ModelSerializer):

    product_name = serializers.CharField(
        source='product.name',
        read_only=True
    )

    product_image = serializers.ImageField(
        source='product.image',
        read_only=True
    )

    total_price = serializers.SerializerMethodField()

    class Meta:
        model = OrderItem
        fields = [
            'id',
            'product',
            'product_name',
            'product_image',
            'quantity',
            'price',
            'total_price'
        ]

    def get_total_price(self, obj):
        return obj.quantity * obj.price


class OrderSerializer(serializers.ModelSerializer):

    items = OrderItemSerializer(
        many=True,
        read_only=True
    )

    payment_method = serializers.SerializerMethodField()

    payment_success = serializers.SerializerMethodField()

    transaction_id = serializers.SerializerMethodField()

    class Meta:
        model = Order
        fields = [
            'id',
            'user',
            'total_amount',
            'payment_status',
            'payment_method',
            'payment_success',
            'transaction_id',
            'status',
            'created_at',
            'items'
        ]

    def get_payment_method(self, obj):

        payment = Payment.objects.filter(
            order=obj
        ).first()

        if payment:
            return payment.payment_method

        return ""

    def get_payment_success(self, obj):

        payment = Payment.objects.filter(
            order=obj
        ).first()

        if payment:
            return payment.payment_success

        return False

    def get_transaction_id(self, obj):

        payment = Payment.objects.filter(
            order=obj
        ).first()

        if payment:
            return payment.transaction_id

        return ""
