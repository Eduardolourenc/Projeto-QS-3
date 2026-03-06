# 04 - Reutilização

## ❌ Problema no Código Ruim
- Código duplicado em três funções diferentes
- Cada função faz exatamente a mesma coisa
- Manutenção cara: qualquer mudança exige alterar 3 lugares
- Violação do princípio DRY (Don't Repeat Yourself)

## ✅ Por Que o Código Bom é Melhor
- Uma única função genérica que funciona para todos os casos
- Usa generics TypeScript para reutilização segura
- Usa interface comum para definir contrato
- Cada tipo específico estende a interface comum
- Fácil adicionar novos tipos sem duplicação

## 🔧 O Que Foi Aplicado
- **Generics** (`<T extends Purchasable>`) para tipos parametrizados
- **Interface comum** que define contrato mínimo
- **Herança de interface** para especializar tipos
- **Reduce** em vez de loop manual
- **DRY Principle** - Single Source of Truth

## Benefícios
- Menos código para manter
- Mudanças em um único lugar
- Menos bugs (menos lugar para errar)
- Código mais escalável para novos tipos
