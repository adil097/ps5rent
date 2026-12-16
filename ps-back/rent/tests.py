from django.urls import reverse
from rest_framework.test import APITestCase
from .models import Item


class TestItemList(APITestCase):
    def setUp(self):
        Item.objects.create(name='Test Item 1', price='10.00', rent_type=Item.RENT_TYPE_HOUR, image_url='https://example.com/1.jpg')
        Item.objects.create(name='Test Item 2', price='20.00', rent_type=Item.RENT_TYPE_DAY, image_url='https://example.com/2.jpg')

    def test_get_all_items(self):
        url = reverse('item-list')
        resp = self.client.get(url)
        self.assertEqual(resp.status_code, 200)
        self.assertIsInstance(resp.data, list)
        self.assertGreaterEqual(len(resp.data), 2)
