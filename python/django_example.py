"""Run with python django_example.py in an environment with Django installed."""
import unittest
from django.conf import settings
from django.http import JsonResponse
from django.test import Client
from django.urls import path
import django
from breaks import Drop, drops
from test_checkout import basket

if __name__ == "__main__":
    settings.configure(ROOT_URLCONF=__name__, SECRET_KEY="local-test-only",
                       ALLOWED_HOSTS=["testserver"], MIDDLEWARE=[])
    django.setup()


def estimate(request):
    return JsonResponse({"total_pence": basket(int(request.GET["quantity"]))})


urlpatterns = [path("quote/", estimate)]


class QuoteTest(unittest.TestCase):
    def test_threshold(self):
        client = Client()
        def delivered(q):
            response = client.get("/quote/", {"quantity": q})
            self.assertEqual(response.status_code, 200)
            return response.json()["total_pence"]
        self.assertEqual(drops(delivered, [10]), [Drop(10, 58500, 55250)])


if __name__ == "__main__":
    unittest.main()
