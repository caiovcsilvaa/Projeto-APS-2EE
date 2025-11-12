# 🏛️ Plataforma SDS Torcedor Arretado - Frontend

> Sistema de gerenciamento de torcidas organizadas do Governo de Pernambuco

## 🚀 Quick Start

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Rodar produção
npm start
```

Acesse [http://localhost:3000](http://localhost:3000)

## 🏗️ Arquitetura

Este projeto segue uma arquitetura **Feature-Based** com **Módulos Independentes**.

### Estrutura de Diretórios

```
src/
├── app/                    # Next.js App Router (apenas roteamento)
├── modules/                # Módulos de funcionalidades
│   └── fans/              # Módulo de torcidas
├── components/            # Componentes compartilhados
├── types/                 # Types globais
└── lib/                   # Utilitários
```

### Conceitos Principais

- **Módulos**: Funcionalidades completas e independentes
- **Colocation**: Código relacionado mantido junto
- **Feature-Based**: Organização por funcionalidade, não por tipo
- **Type-Safe**: TypeScript em strict mode

📖 **Documentação completa:** Veja [.cursorrules](./.cursorrules)

## 📦 Módulos

### Fans (Torcidas)

Gerenciamento de torcidas organizadas e seus membros.

**Rotas:**

- `/torcidas` - Listagem de torcidas
- `/torcidas/nova` - Cadastro de nova torcida

📖 **Documentação:** [src/modules/fans/README.md](./src/modules/fans/README.md)

## 🎨 Tecnologias

- **Framework:** Next.js 15+ (App Router)
- **Linguagem:** TypeScript 5+
- **Styling:** Tailwind CSS 4
- **UI Library:** @uigovpe/components
- **Icons:** Lucide React
- **Linting:** ESLint + Prettier

## 📝 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev              # Inicia dev server com Turbopack

# Build
npm run build           # Build de produção
npm start              # Roda build de produção

# Qualidade de Código
npm run lint           # Verifica erros de linting
npm run lint:fix       # Corrige erros automaticamente
npm run format         # Formata código com Prettier
npm run format:check   # Verifica formatação
npm run validate       # Lint + Format
```

## 🔧 Configurações

### Path Aliases

```typescript
import { Component } from '@/components/...'; // Componentes globais
import { Page } from '@fans/pages/...'; // Módulo Fans
```

Configurado em `tsconfig.json`

### ESLint + Prettier

- **ESLint:** Regras do Next.js + TypeScript + Prettier
- **Prettier:** Formatação automática de código
- Integrados para trabalhar juntos

## 🏛️ Padrões de Código

### Componentes

```typescript
// component-name/component-name.tsx
'use client'; // Apenas se necessário

interface ComponentNameProps {
  title: string;
}

export const ComponentName = ({ title }: ComponentNameProps) => {
  return <div>{title}</div>;
};
```

### Páginas de Módulo

```typescript
// modules/[modulo]/pages/[pagina]/[pagina].tsx
'use client';

export default function MinhaPage() {
  return <div>Página</div>;
}
```

### Conexão com App Router

```typescript
// app/rota/page.tsx
export { MinhaPage as default } from '@modulo/pages/minha-page';
```

## 📋 Convenções

### Nomenclatura

| Tipo        | Padrão          | Exemplo              |
| ----------- | --------------- | -------------------- |
| Pastas      | kebab-case      | `fans-group-new/`    |
| Arquivos    | kebab-case      | `fans-group-new.tsx` |
| Componentes | PascalCase      | `FansGroupNew`       |
| Funções     | camelCase       | `handleSubmit()`     |
| Hooks       | use + camelCase | `useAuth()`          |

### Importações

1. Dependências externas
2. Aliases de módulos (`@modulo/*`)
3. Aliases globais (`@/*`)
4. Importações relativas

## 🆕 Criando Novo Módulo

```bash
# 1. Criar estrutura
mkdir -p src/modules/[nome]/pages/[pagina]/{components,mocks}

# 2. Adicionar alias no tsconfig.json
# "@nome/*": ["./src/modules/nome/*"]

# 3. Criar página e conectar com App Router
```

📖 **Guia completo:** Ver [.cursorrules](./.cursorrules)

## 🧪 Testes (A Implementar)

```bash
npm run test           # Rodar testes
npm run test:watch     # Modo watch
npm run test:coverage  # Coverage report
```

## 🔮 Próximas Implementações

- [ ] React Server Components patterns
- [ ] Separação Model/View
- [ ] Testes unitários e E2E
- [ ] Storybook para componentes
- [ ] CI/CD pipeline

## 📚 Documentação

- [Regras do Projeto](./.cursorrules) - **LEIA PRIMEIRO**
- [Módulo Fans](./src/modules/fans/README.md)
- [Next.js Docs](https://nextjs.org/docs)
- [@uigovpe/components](https://www.npmjs.com/package/@uigovpe/components)

## 🤝 Contribuindo

1. Siga as regras em [.cursorrules](./.cursorrules)
2. Use as convenções de nomenclatura
3. Mantenha a arquitetura de módulos
4. Rode `npm run validate` antes de commitar
5. Documente novos módulos

## 📄 Licença

Governo do Estado de Pernambuco - Secretaria de Defesa Social

---

**Dúvidas?** Consulte [.cursorrules](./.cursorrules) ou a documentação dos módulos.
