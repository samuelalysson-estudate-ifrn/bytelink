# ByteLink — Site Corporativo ISP

Site institucional **SPA** (Single Page Application) para operadora de internet, em HTML, CSS e JavaScript vanilla, com identidade visual no Rio Grande do Norte.

**Slogan:** *Conectando você ao futuro com a velocidade da luz*

---

## Status da versão

Versão **demo / final de apresentação** — funcional em navegador com servidor HTTP local. Dados de login, CEP e cobertura são **simulados** para demonstração.

---

## Funcionalidades implementadas

| Recurso | Descrição |
|---------|-----------|
| **Router SPA** | Navegação por hash (`#home`, `#coverage`, etc.) com `fetch` das páginas em `pages/` |
| **Hero carrossel** | 3 slides (fibra, gamers, família) com autoplay e máscaras de degradê |
| **Planos** | Cards na home + tabela em `#plans` |
| **CEP / cobertura** | Consulta na home e mapa em `#coverage` — qualquer CEP com 8 dígitos retorna cobertura disponível (demo) |
| **Speed test** | API Cloudflare + histórico em `localStorage` |
| **Área do cliente** | Login demo, painel, chamados, faturas, mapa do técnico |
| **Sair** | Botão **Sair** no topo do painel + **Sair da conta** em Configurações |
| **Contato** | Formulário com validação e protocolo simulado |
| **Galeria** | 3 cards com recorte da imagem `Tecnico especializado.jpg` |
| **Chat / WhatsApp** | Botão flutuante com link para WhatsApp |

---

## Credenciais de teste (área do cliente)

| Campo | Valor |
|-------|-------|
| CPF | `000.000.000-00` |
| Senha | `bytelink2026` |

Sessão gravada em `localStorage` (`bytelink_session`), válida por 7 dias.

---

## Identidade visual

| Elemento | Valor |
|----------|--------|
| Azul primário | `#0078E7` |
| Roxo secundário | `#8A3DCC` |
| Cinza claro | `#E1E1E6` |
| Cinza escuro | `#333A45` |
| Fundo hero | `#22242a` (gradiente) |
| Títulos | Poppins |
| Corpo | Open Sans |
| Logo | `assets/img/logo-bytelink.png` |

---

## Tecnologias

| Tecnologia | Uso |
|------------|-----|
| HTML5 | Estrutura semântica e ARIA |
| CSS3 | Design system, hero, galeria, responsivo |
| JavaScript (ES6+) | Router, carrosséis, auth, CEP |
| [Leaflet.js](https://leafletjs.com/) | Mapas |
| [Lucide Icons](https://lucide.dev/) | Ícones (CDN) |
| [Google Fonts](https://fonts.google.com/) | Poppins + Open Sans |
| [Cloudflare Speed API](https://speed.cloudflare.com/) | Speed test |

---

## Estrutura de pastas

```
bytelink/
├── index.html                 # Shell SPA (navbar, footer, scripts)
├── README.md
├── CHECKLIST.md               # Checklist legado (parcialmente desatualizado)
├── assets/
│   ├── CSS/                   # Estilos (referenciados como assets/css/ no HTML)
│   │   ├── main.css
│   │   ├── components.css
│   │   ├── animations.css
│   │   └── responsive.css
│   ├── JS/                    # Scripts (referenciados como assets/js/ no HTML)
│   │   ├── app.js             # Router + home (hero, CEP, depoimentos)
│   │   ├── utils.js           # Dados estáticos, lookupCepCoverage
│   │   ├── coverage.js        # Mapa e busca
│   │   ├── speedtest.js
│   │   └── auth.js            # Login, logout, painel
│   ├── img/                   # Imagens do site ativo
│   │   ├── logo-bytelink.png
│   │   ├── Cabos.webp         # Hero slide 1
│   │   ├── Internet-para-Gamers-scaled-1-1536x864.jpg  # Hero slide 2
│   │   ├── Familia conectada.png                       # Hero slide 3
│   │   └── Tecnico especializado.jpg                   # Galeria (3 recortes)
│   └── images/                # Assets extras / legado
├── pages/
│   ├── home.html
│   ├── plans.html
│   ├── coverage.html
│   ├── speedtest.html
│   ├── faq.html
│   ├── contact.html
│   └── client-area.html
├── css/                       # ⚠ Legado — não usado pela SPA
└── js/                        # ⚠ Legado — não usado pela SPA
```

> **Deploy Linux:** pastas reais são `assets/CSS` e `assets/JS`. O `index.html` usa `assets/css/` e `assets/js/` (minúsculas). Em servidores case-sensitive, renomeie as pastas para minúsculas **ou** ajuste os links no `index.html`.

---

## Imagens do hero e galeria

| Uso | Arquivo em `assets/img/` |
|-----|---------------------------|
| Slide 1 — Ultra velocidade | `Cabos.webp` |
| Slide 2 — Gamers | `Internet-para-Gamers-scaled-1-1536x864.jpg` |
| Slide 3 — Família | `Familia conectada.png` |
| Galeria (3 colunas) | `Tecnico especializado.jpg` (recorte via CSS) |

---

## Como rodar localmente

O site **não funciona** abrindo `index.html` direto no disco (`file://`) — o router usa `fetch`.

### Python

```bash
cd bytelink
python -m http.server 8080
```

Acesse: http://localhost:8080

### Node (serve)

```bash
npx serve . -p 8080
```

### VS Code

Extensão **Live Server** no `index.html`.

---

## Rotas (hash)

| Hash | Conteúdo |
|------|----------|
| `#home` | Hero carrossel, planos, benefícios, avaliações, CEP, galeria, FAQ resumido |
| `#plans` | Tabela comparativa de planos |
| `#coverage` | Mapa Leaflet + consulta bairro/CEP |
| `#speedtest` | Teste de velocidade |
| `#faq` | Perguntas frequentes |
| `#contact` | Formulário e mapa do escritório |
| `#client-area` | Login e painel do cliente |

---

## Consulta de CEP (comportamento demo)

Função `ByteLink.lookupCepCoverage()` em `assets/JS/utils.js`:

- CEP com **8 dígitos** → sempre retorna **cobertura disponível** (prazo 3–5 dias úteis).
- Se o prefixo existir em `ByteLink.neighborhoods`, usa o nome do bairro cadastrado.
- CEP inválido (&lt; 8 dígitos) → mensagem de erro.

Para produção, substitua por API real (ViaCEP + backend de cobertura).

---

## Speed test

- Ping: `https://speed.cloudflare.com/cdn-cgi/trace`
- Download: `GET https://speed.cloudflare.com/__down?bytes=...`
- Upload: `POST https://speed.cloudflare.com/__up`

Requer internet e CORS liberado. Histórico: `localStorage` → `bytelink_speed_history`.

---

## Personalizar dados (arquivo principal)

Edite **`assets/JS/utils.js`**:

| Propriedade | Conteúdo |
|-------------|----------|
| `ByteLink.plans` | Planos e preços |
| `ByteLink.neighborhoods` | Bairros, CEP, mapa, status |
| `ByteLink.cities` | Select do formulário de contato |
| `ByteLink.faq` | FAQ por categoria |
| `ByteLink.demoUser` | Painel demo (CPF, senha, faturas, chamados) |

Edite também **`index.html`** (telefone, e-mail, redes, CNPJ, WhatsApp).

---

## O que ainda precisa atualizar (produção)

Ver também [CHECKLIST.md](CHECKLIST.md).

### Já aplicado nesta versão

- Planos unificados (300 / 600 / 1 GIGA — R$ 79,90 / 99,90 / 129,90)
- Hero “Teste de Velocidade” → `#speedtest`
- Favicon, menu Speed Test + FAQ, links do rodapé
- Caminhos `assets/CSS` e `assets/JS` (compatível com Linux)
- `robots.txt` e `sitemap.xml` básicos

### Pendente antes de publicar

| Área | Ação |
|------|------|
| Marca | CNPJ, endereço e URLs reais das redes sociais |
| Contato | Telefones e e-mails definitivos em `index.html` |
| CEP | API real + regras de cobertura (hoje: demo sempre disponível) |
| Backend | Login, contato, faturas e chamados reais |
| Segurança | Ocultar senha demo em produção; usar HTTPS |
| Deploy | Não publicar pastas legado `css/` e `js/` |
| Performance | Minificar assets, WebP, Lighthouse |

---

## Integração com backend (referência)

| Endpoint | Método | Descrição |
|----------|--------|-----------|
| `/api/auth/login` | POST | CPF + senha → JWT |
| `/api/coverage?cep=` | GET | Status de cobertura |
| `/api/coverage/waitlist` | POST | Lista de espera |
| `/api/contact` | POST | Formulário de contato |
| `/api/tickets` | GET/POST | Chamados |
| `/api/invoices` | GET | Faturas |

---

## Acessibilidade

- Link “Pular para o conteúdo”
- `aria-*` em carrosséis, modais e abas
- Foco visível (`:focus-visible`)

---

## Créditos

- Mapas © [OpenStreetMap](https://www.openstreetmap.org/copyright)
- Ícones © [Lucide](https://lucide.dev/) (ISC)
- Speed test © [Cloudflare](https://www.cloudflare.com/)
- Fontes © Google Fonts

Projeto demonstrativo — licença **MIT**.

---

**ByteLink Telecomunicações** — CNPJ fictício: 12.345.678/0001-90  
Natal/RN — WhatsApp: (84) 9 9999-9999 — `suporte@bytelink.com.br`
