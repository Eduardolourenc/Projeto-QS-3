# 10 - Segurança

## ❌ Problemas no Código Ruim
- **SQL Injection**: Concatenação direta na query
- **Armazenamento de senha em plaintext**: Totalmente inseguro
- **Exposição de dados sensíveis**: Email, phone, SSN no console
- **XSS (Cross-Site Scripting)**: innerHTML com input do usuário
- **Nenhuma validação**: Aceita qualquer input
- **Sem tratamento de erro**: Expõe detalhes técnicos

## ✅ Por Que o Código Bom é Melhor
- **Prepared Statements**: Previne SQL Injection
- **Bcrypt para senha**: Hash + salt, seguro
- **Dados sensíveis privados**: Nunca expõe em respostas
- **Sanitização XSS**: Escapa ou usa textContent
- **Validação de entrada**: Verifica tipo e tamanho
- **Tratamento de erro seguro**: Mensagens genéricas

## 🔧 O Que Foi Aplicado
- **Prepared Statements** com parâmetros (?)
- **Bcrypt** para hash de password
- **Interfaces** que definem dados públicos vs privados
- **Validação** de entrada antes de usar
- **Sanitização** de output para HTML
- **Tratamento de erro** que não expõe detalhes

## Vulnerabilidades Prevenidas
| Vulnerabilidade | Prevenção |
|---|---|
| SQL Injection | Prepared statements |
| Password Weak | Bcrypt + validação de força |
| Data Exposure | Interfaces com apenas campos públicos |
| XSS | escapeHtml() ou textContent |
| Invalid Input | Validação de tipo e tamanho |

## Benefícios
- Dados dos usuários protegidos
- Aplicação resistente a ataques comuns
- Confiança do usuário
- Conformidade com regulações (GDPR, etc.)
