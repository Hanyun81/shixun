from django.db import models

# Create your models here.


class ChinaHousePrice(models.Model):
    city = models.CharField(max_length=10)
    price = models.IntegerField()
    change = models.FloatField()
    province = models.CharField(max_length=10)
    date = models.DateField()

    unique_together = ('city', 'data')

    def __str__(self):
        return self.city