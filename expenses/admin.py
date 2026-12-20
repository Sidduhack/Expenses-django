from django.contrib import admin
from .models import Expense, Tag, Income, Category


admin.site.site_header = "EXPENSE TRACKER"
admin.site.site_title = "Expense Admin"
admin.site.index_title = "Financial Management Dashboard"


@admin.register(Expense)
class ExpenseAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "user",
        "category",
        "amount",
        "date",
    )

    list_filter = (
        "category",
        "date",
    )

    search_fields = (
        "category",
        "note",
        "user__username",
    )

    ordering = ("-date",)
    list_per_page = 20


@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    list_display = ("id", "name")
    search_fields = ("name",)


admin.site.register(Income)
admin.site.register(Category)
