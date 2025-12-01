from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Produto, Movimentacao


# PRODUTO
class ProdutoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Produto
        fields = '__all__'


class MovimentacaoSerializer(serializers.ModelSerializer):
    # produto completo
    produto = ProdutoSerializer(read_only=True)

    # envio apenas do ID para criar movimentação
    produto_id = serializers.PrimaryKeyRelatedField(
        queryset=Produto.objects.all(),
        source='produto',
        write_only=True
    )

    # usuário: retorna string (username)
    usuario = serializers.StringRelatedField(read_only=True)

 
    produto_nome = serializers.CharField(source='produto.nome', read_only=True)
    usuario_nome = serializers.CharField(source='usuario.username', read_only=True)

    class Meta:
        model = Movimentacao
        fields = [
            'id',
            'produto',
            'produto_nome',
            'produto_id',
            'usuario',
            'usuario_nome',
            'tipo',
            'quantidade',
            'data_movimentacao',
        ]