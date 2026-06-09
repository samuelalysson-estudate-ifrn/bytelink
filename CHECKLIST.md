# Checklist — ByteLink (produção)

Use junto com o [README.md](README.md). Itens já feitos na versão demo estão marcados.

## Concluído na versão atual

- [x] SPA com router hash e páginas em `pages/`
- [x] Hero com carrossel (3 imagens em `assets/img/`)
- [x] Galeria “Instalações de Qualidade” com recortes CSS
- [x] Planos alinhados: home, `#plans` e `assets/JS/utils.js` (300 / 600 / 1 GIGA)
- [x] CEP demo: qualquer CEP com 8 dígitos → cobertura disponível
- [x] Área do cliente: login demo, botão **Sair**, senha `bytelink2026`
- [x] Speed test Cloudflare + histórico local
- [x] Favicon (logo PNG)
- [x] Caminhos `assets/CSS` e `assets/JS` no `index.html` (Linux)
- [x] `robots.txt` e `sitemap.xml` básicos
- [x] Menu: Speed Test e FAQ

## Ainda precisa (antes de publicar)

### Marca e conteúdo

- [ ] Confirmar URLs reais do Facebook e Instagram (`index.html`)
- [ ] Trocar CNPJ, endereço e telefones fictícios
- [ ] Logo definitiva e favicon `.ico` otimizado
- [x] Nome da marca padronizado como **ByteLink** em todo o site

### Backend

- [ ] API de login (substituir demo em `assets/JS/auth.js`)
- [ ] API de CEP/cobertura real (substituir `lookupCepCoverage` em `utils.js`)
- [ ] Envio do formulário de contato (`ContactInit` em `auth.js`)
- [ ] Ocultar credenciais demo na tela de login em produção

### Arquivos principais para editar

| O quê | Onde |
|-------|------|
| Planos, bairros, FAQ, usuário demo | `assets/JS/utils.js` |
| Contato, redes, rodapé | `index.html` |
| Textos das páginas | `pages/*.html` |

### Infra

- [ ] HTTPS no domínio final
- [ ] Minificar CSS/JS e comprimir imagens (WebP)
- [ ] Google Analytics / Tag Manager (se desejar)
- [ ] Remover pastas legado `css/` e `js/` do deploy (não usadas pela SPA)

### Legado (não usar)

As pastas `css/style.css` e `js/script.js` pertencem a uma versão antiga — **não** são carregadas pelo `index.html` atual.
