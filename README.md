# 🔗 Encurtador de URLs

Um encurtador de URLs simples, rápido e moderno construído com **Bun**, **TypeScript** e **SQLite**.

## 🚀 Funcionalidades

-   **Encurtamento de URLs:** Transforma URLs longas em links curtos e fáceis de compartilhar.
-   **Redirecionamento Automático:** Redireciona instantaneamente o usuário para a URL original.
-   **Estatísticas e QR Code:** Visualize o número de acessos e gere um QR Code para cada link encurtado.
-   **Listagem de URLs:** Interface simples para visualizar todos os links criados.
-   **Persistência:** Utiliza SQLite para armazenar os dados de forma eficiente.

# Desafios implementados

Foram implementados os seguintes desafios no projeto:

-  **Desafio B — Página de estatísticas:** Foi criada a rota `GET /stats/:codigo`, que retorna uma página HTML com informações da URL encurtada, incluindo: URL original, data de criação, quantidade de acessos e um QR Code gerado utilizando a API pública `api.qrserver.com`.

- **Desafio D — Testes automatizados**  
  Foram implementados testes utilizando o test runner nativo do Bun para cobrir as funções dos arquivos `util.ts` e `banco.ts`.  

  Para executar os testes:
  ```bash
  bun test
  ```

- **Desafio E — Variáveis de ambiente** Foi configurado o uso de variáveis de ambiente através de um arquivo .env, contendo por exemplo:
  ```
  PORTA=3000
  ```
  A variável é acessada na aplicação via `process.env.PORTA`. 
  Para alterar a porta da aplicação, basta modificar o valor no arquivo .env.


## 🛠️ Tecnologias Utilizadas

-   [Bun](https://bun.sh/) - Runtime JavaScript/TypeScript rápido.
-   [TypeScript](https://www.typescriptlang.org/) - Tipagem estática para maior segurança.
-   [SQLite](https://sqlite.org/) - Banco de dados leve e integrado.
-   [QR Code API](https://goqr.me/api/) - Geração dinâmica de QR Codes.

## 📦 Instalação e Execução

### Pré-requisitos

-   [Bun](https://bun.sh/) instalado em sua máquina.

### Passos

1. Instale as dependências:
   ```bash
   bun install
   ```

2. Configure as variáveis de ambiente:
   - Copie o arquivo de exemplo:
     ```bash
     cp .env.example .env
     ```
   - (Opcional) Edite o arquivo `.env` para alterar a porta padrão (`PORTA`).

3. Inicie o servidor:
   ```bash
   bun run index.ts
   ```
   O servidor estará disponível em `http://localhost:3000` (ou na porta definida na variável de ambiente `PORTA`).

## 📡 API Endpoints

### Encurtar URL
- **POST** `/api/encurtar`
- **Body:** `{ "urlOriginal": "https://google.com" }`
- **Retorno:** Objeto com o código gerado e detalhes da URL.

### Listar URLs
- **GET** `/api/urls`
- **Retorno:** Lista de todas as URLs encurtadas cadastradas.

### Estatísticas
- **GET** `/stats/:codigo`
- **Retorno:** Página HTML com estatísticas de acesso e QR Code.

### Redirecionamento
- **GET** `/:codigo`
- **Ação:** Redireciona para a URL original associada ao código.

## 📂 Estrutura do Projeto

```text
├── src/
│   ├── routes/          # Definição das rotas (API, Redirecionamento, Stats, Estáticos)
│   ├── banco.ts         # Configuração e operações do SQLite
│   ├── index.ts         # Ponto de entrada do servidor
│   ├── router.ts        # Orquestrador de rotas
│   ├── tipos.ts         # Definições de interfaces TypeScript
│   └── util.ts          # Funções utilitárias (geração de código, validação)
├── public/              # Arquivos do frontend (HTML, CSS, JS)
├── data/                # Armazenamento do banco de dados SQLite
└── tests/               # Testes automatizados
```

## 🧪 Testes

Para executar os testes unitários:
```bash
bun test
```

---
