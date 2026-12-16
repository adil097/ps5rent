from django.urls import reverse
from rest_framework.test import APITestCase
from django.contrib.auth import get_user_model

User = get_user_model()


class TestAuth(APITestCase):
    def test_signup_and_login(self):
        url = reverse('signup')
        data = {'phone': '1234567890', 'password': 'pass1234'}
        resp = self.client.post(url, data, format='json')
        self.assertEqual(resp.status_code, 201)
        self.assertEqual(resp.data['phone'], '1234567890')

        # login
        login_url = reverse('token_obtain_pair')
        resp = self.client.post(login_url, {'phone': '1234567890', 'password': 'pass1234'}, format='json')
        self.assertEqual(resp.status_code, 200)
        self.assertIn('access', resp.data)

    def test_me_endpoint(self):
        # signup with additional data
        url = reverse('signup')
        data = {'phone': '999888777', 'password': 'pass1234', 'name': 'John', 'surname': 'Doe', 'mail': 'john@example.com', 'age': 30}
        resp = self.client.post(url, data, format='json')
        self.assertEqual(resp.status_code, 201)

        # login
        login_url = reverse('token_obtain_pair')
        resp = self.client.post(login_url, {'phone': '999888777', 'password': 'pass1234'}, format='json')
        self.assertEqual(resp.status_code, 200)
        token = resp.data['access']

        self.client.credentials(HTTP_AUTHORIZATION='Bearer ' + token)
        resp = self.client.get(reverse('me'))
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.data['phone'], '999888777')
        self.assertEqual(resp.data['name'], 'John')
        self.assertEqual(resp.data['mail'], 'john@example.com')
