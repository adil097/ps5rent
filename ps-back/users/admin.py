from django.contrib import admin
from django.contrib.auth import get_user_model

User = get_user_model()

@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ('phone', 'name', 'surname', 'email', 'email_confirmed', 'phone_confirmed', 'is_staff', 'is_active', 'date_added', 'last_changed')
    search_fields = ('phone', 'name', 'surname', 'email')
