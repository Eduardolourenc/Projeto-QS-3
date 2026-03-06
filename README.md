# 📌 Exercício - Código de Má Qualidade vs Código de Qualidade

## 👨‍💼 Informações do Aluno
- **Nome do Aluno**: [Seu Nome]
- **Data**: Março de 2026
- **Linguagem Utilizada**: TypeScript

---

## 📚 Sobre Qualidade de Código

Qualidade de código vai muito além de "código que funciona". Um código de qualidade é:

- ✅ **Legível**: Fácil de entender para qualquer desenvolvedor
- ✅ **Manutenível**: Pode ser modificado sem quebrar outras partes
- ✅ **Testável**: Permite testes automatizados e confiáveis
- ✅ **Eficiente**: Usa recursos de forma otimizada
- ✅ **Seguro**: Protege dados e previne vulnerabilidades
- ✅ **Escalável**: Cresce com o projeto sem necessidade de reescrever

Este repositório contém **10 exemplos comparativos** demonstrando claramente a diferença entre código de má qualidade e código de boa qualidade.

---

## 📁 Estrutura do Repositório

```
exercicio-qualidade-codigo/
├── 01-legibilidade/
│   ├── ruim.ts          # Nomes ruins, código confuso
│   ├── bom.ts           # Nomes significativos, claro
│   └── README.md        # Explicação das melhorias
├── 02-documentacao/
│   ├── ruim.ts          # Sem comentários
│   ├── bom.ts           # Documentação JSDoc completa
│   └── README.md
├── 03-padronizacao/
│   ├── ruim.ts          # Inconsistências de formatação
│   ├── bom.ts           # Padrões claros e consistentes
│   └── README.md
├── 04-reutilizacao/
│   ├── ruim.ts          # Código duplicado
│   ├── bom.ts           # Generics e abstração
│   └── README.md
├── 05-manutenibilidade/
│   ├── ruim.ts          # Muitas responsabilidades
│   ├── bom.ts           # SOLID - SRP, DI
│   └── README.md
├── 06-robustez/
│   ├── ruim.ts          # Sem validação de entrada
│   ├── bom.ts           # Validação e error handling
│   └── README.md
├── 07-testabilidade/
│   ├── ruim.ts          # Dependências hardcoded
│   ├── bom.ts           # Injeção de dependência
│   └── README.md
├── 08-eficiencia/
│   ├── ruim.ts          # Algoritmos O(n²)
│   ├── bom.ts           # Algoritmos O(n) e O(1)
│   └── README.md
├── 09-escalabilidade/
│   ├── ruim.ts          # Tudo em memória
│   ├── bom.ts           # Paginação e índices
│   └── README.md
├── 10-seguranca/
│   ├── ruim.ts          # SQL Injection, XSS
│   ├── bom.ts           # Prepared statements, sanitização
│   └── README.md
└── README.md            # Este arquivo
```

---

## 🎯 Critérios Cobertos

### 1️⃣ Legibilidade
**Problema**: Nomes abreviados e lógica confusa  
**Solução**: Nomes descritivos e código auto-explicativo

### 2️⃣ Documentação
**Problema**: Sem comentários ou explicação  
**Solução**: JSDoc com descrição de propósito, parâmetros e retorno

### 3️⃣ Padronização
**Problema**: Inconsistências em capitalização e formatação  
**Solução**: Padrões claros (PascalCase, camelCase, consistent formatting)

### 4️⃣ Reutilização
**Problema**: Código duplicado em múltiplas funções  
**Solução**: Generics e interfaces para máxima reutilização

### 5️⃣ Manutenibilidade
**Problema**: Múltiplas responsabilidades em uma classe  
**Solução**: SOLID principles, especialmente SRP e DI

### 6️⃣ Robustez
**Problema**: Sem validação de entrada ou tratamento de erro  
**Solução**: Validação completa e try-catch apropriado

### 7️⃣ Testabilidade
**Problema**: Dependências hardcoded, impossível fazer mocks  
**Solução**: Injeção de dependência, interfaces, testes com mocks

### 8️⃣ Eficiência
**Problema**: Algoritmos ineficientes (O(n²), busca linear)  
**Solução**: Estruturas de dados apropriadas (Set), algoritmos O(1)/O(n)

### 9️⃣ Escalabilidade
**Problema**: Tudo em memória, sem paginação  
**Solução**: Índices, paginação, pronto para banco de dados

### 🔟 Segurança
**Problema**: SQL Injection, XSS, passwords em plaintext  
**Solução**: Prepared statements, sanitização, bcrypt

---

## 🚀 Como Executar os Exemplos

### Pré-requisitos
- Node.js (v14+)
- npm ou yarn
- TypeScript

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/exercicio-qualidade-codigo.git
cd exercicio-qualidade-codigo

# Instale as dependências
npm install

# Instale TypeScript globalmente (opcional)
npm install -g typescript
```

### Executar um Exemplo

```bash
# Compilar TypeScript
npx tsc 01-legibilidade/ruim.ts --outDir dist

# Executar
node dist/01-legibilidade/ruim.js
```

Ou com ts-node (mais simples):

```bash
npm install -g ts-node

# Executar diretamente
ts-node 01-legibilidade/ruim.ts
ts-node 01-legibilidade/bom.ts
```

### Explorar cada Exemplo

Cada pasta contém:
1. **ruim.ts** - Demonstração do problema
2. **bom.ts** - Solução implementada
3. **README.md** - Explicação detalhada

---

## 📊 Comparação Visual

| Critério | Ruim | Bom | Benefício |
|----------|------|-----|-----------|
| Legibilidade | `c(a, b)` | `sumGreaterThan(array, value)` | Código autoexplicativo |
| Documentação | Nenhuma | JSDoc completo | Fácil usar em qualquer IDE |
| Padrões | Inconsistentes | Consistentes | Previsível e profissional |
| Reutilização | Duplicado | Genéricos | Uma vez, use em qualquer lugar |
| Manutenção | Acoplado | Desacoplado | Mudanças isoladas |
| Robustez | Sem validação | Validação completa | Sem surpresas |
| Testes | Impossível | Com mocks | Rápido e confiável |
| Eficiência | O(n²), lento | O(1), rápido | Escalável |
| Escalabilidade | Memória | Paginação | Milhões de registros |
| Segurança | Injeção SQL | Prepared statements | Dados protegidos |

---

## 🔍 Principios SOLID Demonstrados

- **S** - Single Responsibility: Cada classe tem uma responsabilidade
- **O** - Open/Closed: Aberto para extensão, fechado para modificação
- **L** - Liskov Substitution: Subclasses substituem classes base
- **I** - Interface Segregation: Interfaces específicas, não genéricas
- **D** - Dependency Inversion: Depender de abstrações, não implementações

---

## 💡 Principais Aprendizados

1. **Nomes importantes**: Gastar tempo com bons nomes economiza em documentação
2. **Documentação**: Código bem documentado é mais valioso
3. **Padrões**: Consistência reduz cognitiva load
4. **DRY**: Don't Repeat Yourself - refatore código duplicado
5. **Testes**: Código testável é mais fácil de manter
6. **Performance**: Algoritmos certos fazem diferença
7. **Segurança**: Sempre validar e sanitizar input
8. **Escalabilidade**: Pensar no crescimento desde o início

---

## 🔗 Recursos Adicionais

- [Clean Code - Robert C. Martin](https://www.oreilly.com/library/view/clean-code-a/9780136083238/)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)
- [TypeScript Best Practices](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)

---

## 📝 Licença

Este projeto é educacional e está disponível sob a licença MIT.

---

## ✅ Checklist de Avaliação

- ✅ 10 exemplos comparativos completos
- ✅ Estrutura de diretórios bem organizada
- ✅ Código ruim e bom em cada pasta
- ✅ README explicativo em cada pasta
- ✅ README principal descritivo
- ✅ TypeScript consistente
- ✅ Padrões e melhores práticas aplicadas
- ✅ Conceitos bem explicados
- ✅ Exemplos funcionais e relevantes

---

**Criado como exercício educacional de qualidade de código** 🎓
