# 01 - Legibilidade

## ❌ Problema no Código Ruim
- Nomes de variáveis muito abreviados (`c`, `a`, `b`, `x`, `i`)
- Falta de contexto sobre o que a função faz
- Difícil de entender a lógica em uma leitura rápida

## ✅ Por Que o Código Bom é Melhor
- Nomes descritivos e significativos (`sumElementsGreaterThanThreshold`, `threshold`, `numberArray`)
- Código auto-explicativo sem necessidade de comentários
- Fácil de entender a intenção apenas lendo

## 🔧 O Que Foi Aplicado
- Renomeação significativa de variáveis
- Nomes de função descritivos (verb + context)
- Variáveis com nomes que indicam seu propósito
- Formatação clara e espaçamento melhorado
- Uso de `for...of` em vez de índice quando apropriado

## Resultado
```
Entrada: [10, 5, 8, 15, 20], threshold: 10
Saída: 45 (soma de 15 + 20 + 10)
```
