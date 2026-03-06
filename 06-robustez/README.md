# 06 - Robustez

## ❌ Problemas no Código Ruim
- Sem validação de entrada
- Divisão por zero sem tratamento
- Parsing JSON sem try-catch
- Acesso a propriedades sem verificar existência
- Valores negativos permitidos onde não fazem sentido
- Sem tratamento de erros em requisições HTTP

## ✅ Por Que o Código Bom é Melhor
- Valida todos os inputs antes de usar
- Trata exceções apropriadamente
- Verifica condições inválidas (divisão por zero)
- Parsing seguro com error handling
- Mascaras dados sensíveis para segurança
- Mensagens de erro informativas

## 🔧 O Que Foi Aplicado
- Validações de entrada com `if` e `throw`
- Try-catch para operações arriscadas
- Verificação de divisor antes de dividir
- Parsing seguro com error handling
- Mascaramento de dados sensíveis
- Tipos TypeScript para segurança
- Mensagens de erro descritivas

## Benefícios
- Previne crashes inesperados
- Comportamento previsível em casos extremos
- Melhor experiência do usuário
- Mais fácil debug de problemas
- Código mais confiável em produção
