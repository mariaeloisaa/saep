from django.urls import path
from .views import *
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [

    # PRODUTOS
    path('produtos/', ProdutoView.as_view()),
    path('produto/<int:pk>', ProdutoDetailView.as_view()),

    # MOVIMENTAÇÕES
    path('movimentacoes/', MovimentacaoView.as_view()),
    path('movimentacao/<int:pk>', MovimentacaoDetailView.as_view()),

    # LOGIN (JWT)
    path('login/', TokenObtainPairView.as_view(), name='login'),
    path('refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
