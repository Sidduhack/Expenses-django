from django.db import models
from django.contrib.auth.models import User

class Tag(models.Model):

    name = models.CharField(max_length=30)

    def __str__(self):
        return self.name

class Expense(models.Model):

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    title = models.CharField(max_length=100, blank=True, default="")

    amount = models.DecimalField(max_digits=10, decimal_places=2)

    category = models.CharField(max_length=50)

    date = models.DateField()

    note = models.CharField(max_length=200, blank=True)

    tags = models.ManyToManyField(Tag, blank=True)

    def __str__ (self):

        return f"{self.category}  • ₹{self.amount}"

class Income(models.Model):
    ...
    def __str__(self):
        return f"{self.source} {self.amount}"
class Category(models.Model):
    ...
    def __str__(self):
        return f"{self.icon} {self.name}"
