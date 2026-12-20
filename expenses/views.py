from django.http import HttpResponse
from django.shortcuts import render, get_object_or_404
from django.views import View
from .models import Expense

def expense_list(request):
    expenses = Expense.objects.order_by("-date")
    return render(request, "expenses/expense_list.html", {"expenses": expenses})

def expense_detail(request, pk):
    expenses = get_objects_or_404(Expense, pk=pk)
    return render(request, "expenses/expense_detail.html", {"expenses":
expenses})

def expense_category(request, name):
    return HttpResponse(f"All {name} expenses")

class ExpenseListView(View):
    def get(self, request):
        return HttpResponse("My Expenses page(class view)")

class ExpenseDetailView(View):
    def get(self, request, pk):
        return HttpResponse(f"Expense number {pk} details (class view)")
