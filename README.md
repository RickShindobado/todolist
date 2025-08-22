# Todo List App

Uma aplicação moderna de lista de tarefas desenvolvida com Next.js, TypeScript e Tailwind CSS.

## 📋 Sobre o Projeto

Esta aplicação foi desenvolvida como parte de um teste técnico para a vaga de Desenvolvedor na WhatsMenu. O objetivo era criar uma aplicação completa de Todo-List que demonstrasse conhecimentos em desenvolvimento web moderno, manipulação de estado, uso de bibliotecas e boas práticas de programação.

## ✨ Funcionalidades

### Funcionalidades Principais
- ✅ **Adicionar Tarefas**: Criação de novas tarefas com título e descrição
- ✅ **Visualizar Lista**: Exibição organizada de todas as tarefas criadas
- ✅ **Marcar como Completa**: Toggle para marcar/desmarcar tarefas como concluídas
- ✅ **Editar Tarefas**: Modificação de título e descrição de tarefas existentes
- ✅ **Excluir Tarefas**: Remoção de tarefas da lista com confirmação
- ✅ **Persistência Local**: Armazenamento automático no localStorage
- ✅ **Filtrar Tarefas**: Filtros por "Todas", "Pendentes" e "Concluídas"

### Funcionalidades Extras
- 🌙 **Dark Mode**: Alternância entre tema claro e escuro
- 📱 **Design Responsivo**: Interface adaptável para desktop e mobile
- ⚡ **Animações Suaves**: Transições e micro-interações
- ♿ **Acessibilidade**: Suporte a leitores de tela e navegação por teclado
- 🎨 **Interface Moderna**: Design clean e profissional

## 🛠️ Tecnologias Utilizadas

- **Next.js 15.5.0** - Framework React com App Router
- **TypeScript** - Tipagem estática para JavaScript
- **Tailwind CSS** - Framework CSS utilitário
- **React Hooks** - Gerenciamento de estado e efeitos
- **Context API** - Estado global da aplicação
- **localStorage** - Persistência de dados local

## 🏗️ Arquitetura e Decisões Técnicas

### Estrutura do Projeto

```
src/
├── app/                    # App Router do Next.js
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página inicial
│   └── globals.css        # Estilos globais
├── components/            # Componentes reutilizáveis
│   ├── TodoForm.tsx       # Formulário de tarefas
│   ├── TodoItem.tsx       # Item individual de tarefa
│   ├── TodoList.tsx       # Lista de tarefas
│   ├── TodoFilter.tsx     # Filtros de tarefas
│   └── ThemeToggle.tsx    # Alternador de tema
├── contexts/              # Contextos React
│   ├── TodoContext.tsx    # Estado global das tarefas
│   └── ThemeContext.tsx   # Estado global do tema
└── types/                 # Definições TypeScript
    └── todo.ts            # Tipos das tarefas
```

### Decisões Técnicas

#### 1. **Next.js com App Router**
Escolhi o Next.js 15 com App Router por oferecer:
- Server Components por padrão para melhor performance
- Roteamento baseado em arquivos mais intuitivo
- Otimizações automáticas de bundle e imagens
- Suporte nativo ao TypeScript

#### 2. **Context API + useReducer**
Para gerenciamento de estado, optei por Context API com useReducer ao invés de Redux porque:
- Menor complexidade para o escopo do projeto
- Não requer bibliotecas externas
- Padrão nativo do React
- Facilita testes e manutenção

#### 3. **TypeScript**
Implementação completa em TypeScript para:
- Detecção de erros em tempo de desenvolvimento
- Melhor experiência de desenvolvimento com IntelliSense
- Documentação implícita através dos tipos
- Refatoração mais segura

#### 4. **Tailwind CSS**
Escolha do Tailwind CSS pelos benefícios:
- Desenvolvimento mais rápido com classes utilitárias
- Bundle CSS otimizado (apenas classes utilizadas)
- Design system consistente
- Suporte nativo ao dark mode

#### 5. **Componentes Funcionais com Hooks**
Uso exclusivo de componentes funcionais com hooks por:
- Sintaxe mais limpa e concisa
- Melhor performance com React 18
- Facilita reutilização de lógica
- Padrão moderno do React

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Instalação

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd todo-list-app
```

2. **Instale as dependências**
```bash
npm install
# ou
yarn install
```

3. **Execute em modo de desenvolvimento**
```bash
npm run dev
# ou
yarn dev
```

4. **Acesse a aplicação**
Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

### Scripts Disponíveis

```bash
npm run dev      # Executa em modo de desenvolvimento
npm run build    # Gera build de produção
npm run start    # Executa build de produção
npm run lint     # Executa linting do código
```

## 📱 Como Usar

### Adicionando uma Tarefa
1. Digite o título da tarefa (obrigatório)
2. Adicione uma descrição (opcional)
3. Clique em "Adicionar"

### Gerenciando Tarefas
- **Marcar como concluída**: Clique no checkbox ao lado da tarefa
- **Editar**: Clique no botão "Editar" para modificar título/descrição
- **Excluir**: Clique no botão "Excluir" e confirme a ação

### Filtrando Tarefas
Use os botões de filtro para visualizar:
- **Todas**: Mostra todas as tarefas
- **Pendentes**: Apenas tarefas não concluídas
- **Concluídas**: Apenas tarefas finalizadas

### Dark Mode
Clique no ícone de lua/sol no canto superior direito para alternar entre os temas.

## 🧪 Testes

O projeto inclui testes unitários para os principais componentes e funcionalidades:

```bash
npm run test        # Executa todos os testes
npm run test:watch  # Executa testes em modo watch
npm run test:coverage # Gera relatório de cobertura
```

## 📦 Build e Deploy

### Build de Produção
```bash
npm run build
```

### Deploy
A aplicação pode ser facilmente deployada em plataformas como:
- **Vercel** (recomendado para Next.js)
- **Netlify**
- **AWS Amplify**
- **GitHub Pages**

## 🔧 Configuração

### Variáveis de Ambiente
Não são necessárias variáveis de ambiente para este projeto.

### Personalização
- **Cores**: Modifique o arquivo `tailwind.config.js`
- **Temas**: Ajuste as classes CSS nos componentes
- **Persistência**: Substitua localStorage por API externa se necessário

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

Desenvolvido por **Manus AI** para o teste técnico da WhatsMenu.

---

## 📚 Recursos Adicionais

### Documentação das Tecnologias
- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev/)

### Padrões e Boas Práticas
- [React Best Practices](https://react.dev/learn/thinking-in-react)
- [TypeScript Best Practices](https://typescript-eslint.io/rules/)
- [Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

*Última atualização: 22 de agosto de 2025*
