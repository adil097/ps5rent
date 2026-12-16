from django.core.management.base import BaseCommand
from rent.models import Item


class Command(BaseCommand):
    help = 'Seed the database with sample items'

    def handle(self, *args, **options):
        items = [
            {'name': 'Mountain Bike', 'price': '15.00', 'rent_type': Item.RENT_TYPE_HOUR, 'image_url': 'https://example.com/bike.jpg'},
            {'name': 'Camping Tent', 'price': '40.00', 'rent_type': Item.RENT_TYPE_DAY, 'image_url': 'https://example.com/tent.jpg'},
            {'name': 'Kayak', 'price': '30.00', 'rent_type': Item.RENT_TYPE_DAY, 'image_url': 'https://example.com/kayak.jpg'},
        ]
        for it in items:
            obj, created = Item.objects.get_or_create(name=it['name'], defaults=it)
            if created:
                self.stdout.write(self.style.SUCCESS(f"Created item: {obj.name}"))
            else:
                self.stdout.write(self.style.NOTICE(f"Already exists: {obj.name}"))
