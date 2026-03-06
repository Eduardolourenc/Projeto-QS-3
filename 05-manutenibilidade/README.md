# 05 - Manutenibilidade

## ❌ Problema no Código Ruim
- Uma única classe com múltiplas responsabilidades
- Violação do princípio SOLID (Single Responsibility)
- Modificar um validador afeta toda a classe
- Difícil testar componentes isoladamente
- Acoplamento alto entre componentes

## ✅ Por Que o Código Bom é Melhor
- Cada classe tem uma única responsabilidade
- Uso de interfaces para definir contratos
- Injeção de dependência para desacoplamento
- Fácil de testar cada componente isoladamente
- Fácil substituir implementações (ex: trocar banco de dados)

## 🔧 O Que Foi Aplicado
- **Single Responsibility Principle (SRP)** - cada classe tem uma responsabilidade
- **Interface Segregation** - interfaces específicas para cada contrato
- **Dependency Injection** - injetar dependências no construtor
- **Separation of Concerns** - validação, notificação, persistência separadas

## Benefícios
- Alterações em um componente não afetam os outros
- Fácil adicionar novas formas de validação ou notificação
- Código testável com mocks/stubs
- Melhor organização e clareza
