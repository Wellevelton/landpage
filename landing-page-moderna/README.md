# Wellevelton - Landing Page Moderna

Uma landing page profissional e moderna para o portfólio do desenvolvedor Wellevelton, inspirada no design do site [Sean O'Brien](https://seanobrien.com.au/), com funcionalidades avançadas de modo escuro, cores vibrantes e animações interativas.

## 🚀 Características Principais

### ✨ Design Moderno e Responsivo
- **Layout inspirado** no site do Sean O'Brien com adaptações personalizadas
- **Design responsivo** que funciona perfeitamente em desktop, tablet e mobile
- **Tipografia moderna** usando a fonte Inter do Google Fonts
- **Interface limpa e profissional** focada na experiência do usuário

### 🌙 Modo Escuro Inteligente
- **Toggle automático** baseado na preferência do sistema
- **Persistência** da escolha do usuário usando localStorage
- **Transições suaves** entre os temas
- **Detecção automática** de mudanças na preferência do sistema
- **Atalho de teclado**: `Ctrl/Cmd + K` para alternar rapidamente

### 🎨 Paleta de Cores Vibrantes
- **6 cores vibrantes principais**: azul, roxo, rosa, laranja, amarelo e verde
- **Gradientes dinâmicos** que criam profundidade visual
- **Fundo animado** com gradiente deslizante
- **Partículas flutuantes** animadas no background
- **Efeitos de hover** com brilhos e transformações

### 🎭 Animações e Interatividade
- **Animações de entrada** suaves e elegantes
- **Contadores animados** para estatísticas
- **Efeito parallax** no hero section
- **Scroll suave** entre seções
- **Filtros interativos** no portfólio
- **Botão "voltar ao topo"** inteligente

### 📱 Funcionalidades Avançadas
- **Menu mobile** com animações
- **Formulário de contato** funcional com validação
- **Sistema de notificações** em tempo real
- **Lazy loading** para otimização de performance
- **Keyboard shortcuts** para navegação rápida

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica e acessível
- **CSS3** - Estilos modernos com variáveis CSS e animações
- **JavaScript ES6+** - Funcionalidades interativas e dinâmicas
- **Tailwind CSS** - Framework CSS utilitário para desenvolvimento rápido
- **Font Awesome** - Ícones vetoriais profissionais
- **Google Fonts** - Tipografia moderna (Inter)

## 📋 Seções da Landing Page

### 1. **Hero Section** - Apresentação Principal
- Nome e título profissional
- Badge de status "Disponível para projetos"
- Botões de call-to-action
- Estatísticas animadas
- Anel decorativo animado

### 2. **Sobre** - Informações Pessoais
- Imagem de perfil com gradiente
- Descrição profissional
- Lista de especialidades
- Botão de download do CV
- Elementos decorativos animados

### 3. **Serviços** - O que Ofereço
- 6 serviços principais com ícones
- Cards com efeitos de hover
- Descrições detalhadas
- Lista de recursos por serviço

### 4. **Portfólio** - Projetos Realizados
- Filtros por categoria (Web, Mobile, Consultoria)
- Cards de projeto com imagens
- Tags de tecnologias utilizadas
- Links para visualização

### 5. **Contato** - Formulário e Informações
- Formulário de contato funcional
- Informações de contato
- Links para redes sociais
- Validação em tempo real

## 🎨 Paleta de Cores

### Cores Principais (Modo Claro)
- **Azul Vibrante**: `#3b82f6`
- **Roxo Vibrante**: `#8b5cf6`
- **Rosa Vibrante**: `#ec4899`
- **Laranja Vibrante**: `#f97316`
- **Amarelo Vibrante**: `#eab308`
- **Verde Vibrante**: `#10b981`

### Cores do Modo Escuro
- **Fundo Primário**: `#0f172a`
- **Fundo Secundário**: `#1e293b`
- **Texto Primário**: `#f8fafc`
- **Texto Secundário**: `#cbd5e1`

## 🚀 Como Usar

### 1. **Visualização Local**
```bash
# Abrir o arquivo index.html em um navegador
# Ou usar um servidor local:
python -m http.server 8000
# Acessar: http://localhost:8000
```

### 2. **Testando Funcionalidades**

#### Modo Escuro
- Clique no ícone da lua/sol no header
- Use o atalho `Ctrl/Cmd + K`
- Teste a persistência recarregando a página

#### Animações
- Role a página para ver as animações de entrada
- Hover nos cards para ver efeitos
- Clique nos filtros do portfólio

#### Formulário
- Preencha o formulário de contato
- Teste a validação deixando campos vazios
- Veja as notificações aparecerem

### 3. **Personalização**

#### Mudando o Nome
Edite o arquivo `index.html`:
```html
<title>Seu Nome - Desenvolvedor Full Stack & Consultor Digital</title>
<h1 class="text-2xl font-bold bg-gradient-to-r from-vibrant-blue to-vibrant-purple bg-clip-text text-transparent">
    Seu Nome
</h1>
```

#### Alterando Cores
Edite as variáveis CSS no arquivo `styles.css`:
```css
:root {
    --vibrant-blue: #sua-cor-aqui;
    --vibrant-purple: #sua-cor-aqui;
    /* ... outras cores */
}
```

#### Modificando Conteúdo
- **Serviços**: Edite a seção `#services` no HTML
- **Portfólio**: Adicione/remova projetos na seção `#portfolio`
- **Contato**: Atualize informações na seção `#contact`

## 📱 Responsividade

A landing page é totalmente responsiva e otimizada para:

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

### Adaptações Mobile
- Menu hambúrguer colapsável
- Partículas desabilitadas para performance
- Botões e textos redimensionados
- Layout em coluna única

## ⚡ Performance

### Otimizações Implementadas
- **Lazy loading** para imagens
- **Debounce/throttle** para eventos de scroll
- **Intersection Observer** para animações
- **CSS transitions** otimizadas
- **Fontes pré-carregadas**

### Métricas Esperadas
- **Lighthouse Score**: 90+ em todas as categorias
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

## 🔧 Compatibilidade

### Navegadores Suportados
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Funcionalidades por Navegador
- **Modo Escuro**: Todos os navegadores modernos
- **Animações CSS**: Todos os navegadores modernos
- **Intersection Observer**: IE11+ (com polyfill)
- **CSS Grid**: Todos os navegadores modernos

## 📝 Estrutura de Arquivos

```
landing-page-moderna/
├── index.html          # Estrutura principal da página
├── styles.css          # Estilos personalizados e animações
├── script.js           # Funcionalidades JavaScript
└── README.md           # Documentação do projeto
```

## 🎯 Funcionalidades Especiais

### Sistema de Notificações
- Notificações toast animadas
- 4 tipos: success, error, info, warning
- Auto-remoção após 5 segundos
- Clique para fechar manualmente

### Animações Avançadas
- **fadeInUp**: Entrada suave de baixo para cima
- **fadeInLeft/Right**: Entrada lateral
- **pulse**: Efeito de pulso
- **float**: Flutuação suave
- **gradientShift**: Gradiente deslizante

### Interatividade
- **Hover effects** em todos os elementos clicáveis
- **Focus states** para acessibilidade
- **Keyboard navigation** completa
- **Smooth scrolling** entre seções

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🙏 Agradecimentos

- **Sean O'Brien** - Inspiração para o design
- **Tailwind CSS** - Framework CSS utilitário
- **Font Awesome** - Ícones vetoriais
- **Google Fonts** - Tipografia Inter

## 📞 Suporte

Para dúvidas ou sugestões:
- 📧 Email: contato@wellevelton.com
- 🌐 Website: https://wellevelton.com
- 💼 LinkedIn: [Wellevelton](https://linkedin.com/in/wellevelton)

---

**Desenvolvido com ❤️ por Wellevelton** 