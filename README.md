# GestãoPro — Prática Presencial Unidades 3 e 4

Aplicação web em React que implementa navegação, formulário com validação, listagem de dados e gerenciamento de estado compartilhado, integrada a uma API REST.

## Tecnologias

- **React 18** — biblioteca UI
- **React Router DOM v6** — roteamento entre páginas
- **Context API** — gerenciamento de estado compartilhado
- **Vite** — bundler e servidor de desenvolvimento
- **CSS externo** — estilização com arquivo `index.css`
- **JSONPlaceholder** — API REST pública para consumo de dados

## Funcionalidades

### Navegação
- Menu com 3 páginas: **Início**, **Cadastro** e **Listagem**
- Roteamento com `react-router-dom` (BrowserRouter + Routes)
- Link ativo destacado visualmente

### Formulário controlado (Cadastro)
- Campos: Nome, E-mail, Cargo (select), Departamento, Observações
- Validação de todos os campos obrigatórios
- Mensagens de erro inline por campo
- Estado controlado com `useState`
- Feedback visual de erro nos inputs

### Listagem dinâmica
- Exibe usuários cadastrados localmente
- Filtro por busca (nome/e-mail) e por cargo
- Renderização múltipla com `.map()`
- Estado vazio com link para cadastro
- Exclusão de usuários

### Estado compartilhado
- `UserContext` com `Context API` compartilha a lista de usuários entre todas as páginas
- Dados persistidos no `localStorage`
- Cadastro na página Cadastro → reflete imediatamente na Listagem e no contador do Início

### Integração com API REST
- Consome `https://jsonplaceholder.typicode.com/users`
- Exibido em preview na página Início e tabela completa na Listagem
- Tratamento de loading e erro

## Como executar

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento
npm run dev

# Build para produção
npm run build
```

Acesse: `http://localhost:5173`

## Estrutura do projeto

```
src/
├── components/
│   └── Navbar.jsx          # Barra de navegação
├── context/
│   └── UserContext.jsx     # Estado global (Context API)
├── pages/
│   ├── Inicio.jsx          # Página inicial com métricas e preview da API
│   ├── Cadastro.jsx        # Formulário com validação
│   └── Listagem.jsx        # Tabela com filtros + dados da API
├── services/
│   └── api.js              # Funções de chamada à API REST
├── App.jsx                 # Roteamento principal
├── main.jsx                # Entry point
└── index.css               # Estilos globais + responsividade
```
