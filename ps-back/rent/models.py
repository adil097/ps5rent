from django.db import models


class Item(models.Model):    
    RENT_TYPE_HOUR = 'hour'
    RENT_TYPE_DAY = 'day'
    RENT_TYPE_CHOICES = [
        (RENT_TYPE_HOUR, 'Per hour'),
        (RENT_TYPE_DAY, 'Per day'),
    ]

    id = models.AutoField(primary_key=True)
    updated_at = models.DateTimeField(auto_now=True)
    created_at = models.DateTimeField(auto_now_add=True)
    name = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    rent_type = models.CharField(max_length=10, choices=RENT_TYPE_CHOICES, default=RENT_TYPE_HOUR)
    image_url = models.URLField(blank=True)

    def __str__(self):
        return self.name
