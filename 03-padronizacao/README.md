# 03 - Padronização

## ❌ Problemas no Código Ruim
- Inconsistência de capitalização (product vs Product)
- Nomes de métodos mistos (get_name vs CHANGE_PRICE)
- Falta de tipos TypeScript (parâmetros sem tipagem)
- Formatação inconsistente (quebras de linha aleatórias)
- Uso de `public` e `Private` incorretos (maiúscula errada)
- Template strings não usadas
- Exports inconsistentes

## ✅ Por Que o Código Bom é Melhor
- Segue convenções de nomenclatura padrão (camelCase, PascalCase)
- Tipagem TypeScript completa
- Formatting consistente e legível
- Métodos getter/setter apropriados
- Validação de entrada (preço negativo)
- Imports/exports corretos

## 🔧 O Que Foi Aplicado
- **PascalCase** para nomes de classes
- **camelCase** para variáveis, funções e métodos
- **Tipagem explícita** em todos os parâmetros
- **Template literals** para concatenação de strings
- **async/await** em vez de promises encadeadas
- **Métodos getter** para acesso a propriedades privadas
- Validação apropriada com **throw Error**

## Benefícios
- Código mais previsível e fácil de navegar
- Melhor integração com ferramentas de linting (ESLint, Prettier)
- Reduz surpresas ao trabalhar em equipe
