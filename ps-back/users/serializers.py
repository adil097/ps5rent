from rest_framework import serializers
from django.contrib.auth import get_user_model

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    mail = serializers.EmailField(source='email', allow_blank=True, required=False)

    class Meta:
        model = User
        fields = ('phone', 'name', 'surname', 'age', 'mail', 'email_confirmed', 'phone_confirmed', 'date_added', 'last_changed')


class UserSignupSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    mail = serializers.EmailField(source='email', allow_blank=True, required=False)

    class Meta:
        model = User
        fields = ('phone', 'password', 'name', 'surname', 'age', 'mail')

    def create(self, validated_data):
        password = validated_data.pop('password')
        user = User.objects.create(**validated_data)
        user.set_password(password)
        user.save()
        return user
