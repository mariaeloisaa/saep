from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Produto, Movimentacao


# PRODUTO
class ProdutoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Produto
        fields = '__all__'


# MOVIMENTAÇÃO
class MovimentacaoSerializer(serializers.ModelSerializer):

    
    produto = ProdutoSerializer(read_only=True)

    # envio apenas do ID
    produto_id = serializers.PrimaryKeyRelatedField(
        queryset=Produto.objects.all(),
        source='produto',
        write_only=True
    )

    # usuário somente leitura (virá do request)
    usuario = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = Movimentacao
        fields = [
            'id',
            'produto',        
            'produto_id',      
            'usuario',         
            'tipo',
            'quantidade',
            'data_movimentacao',
        ]
