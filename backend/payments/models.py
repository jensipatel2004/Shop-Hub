from django.db import models
from orders.models import Order


class Payment(models.Model):

    METHOD_CHOICES = (
        ('UPI', 'UPI'),
        ('Card', 'Card'),
        ('COD', 'COD')
    )

    order = models.OneToOneField(
        Order,
        on_delete=models.CASCADE
    )

    payment_method = models.CharField(
        max_length=20,
        choices=METHOD_CHOICES
    )

    transaction_id = models.CharField(
        max_length=100
    )

    payment_success = models.BooleanField(
        default=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.transaction_id