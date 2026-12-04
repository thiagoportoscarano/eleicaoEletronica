# Eleição Eletrônica — Front-End (Ionic + Angular)

App mobile do Sistema de Simulação de Eleição Eletrônica. Consome a API FastAPI que fica na raiz deste repositório.

**Stack:** Ionic 8 · Angular 20 (standalone components) · TypeScript · Capacitor 8 (Android) · HttpClient com interceptors · Capacitor Preferences (token e endereço da API).

## Sumário

1. [Requisitos](#requisitos)
2. [Executar no navegador](#executar-no-navegador)
3. [Configurar o endereço da API](#configurar-o-endereço-da-api)
4. [Gerar o APK](#gerar-o-apk)
5. [Usuários de teste](#usuários-de-teste)
6. [Organização do projeto](#organização-do-projeto)
7. [Chamadas à API](#chamadas-à-api)
8. [Navegação e perfis](#navegação-e-perfis)
9. [Tratamento de erros](#tratamento-de-erros)
10. [Componentes reutilizáveis](#componentes-reutilizáveis)

## Requisitos

- **Node.js 22 LTS** (o Angular 20 exige 20.19+ ou 22.12+)
- Ionic CLI (opcional, só para `ionic serve`/`ionic g`): `npm i -g @ionic/cli`
- **Android Studio** (com Android SDK 36) para gerar o APK
- Back-end rodando (veja o [README da raiz](../README.md))

## Executar no navegador

```bash
cd frontend
npm install
npm start            # ou: ionic serve
```

Abra http://localhost:4200. Use o modo celular das DevTools (F12 → ícone de celular) para ver como no Android.

## Configurar o endereço da API

O app chama a API em `http://localhost:8000` por padrão (arquivo `src/app/core/config/api.config.ts`).

**No celular** o `localhost` é o próprio celular, então é preciso usar o IP do computador:

1. Suba a API aceitando conexões da rede:
   ```bash
   uvicorn app.main:app --host 0.0.0.0 --port 8000
   ```
2. Descubra o IP do PC (`ipconfig` no Windows, `ip a` no Linux/macOS), ex.: `192.168.0.10`.
3. Libere a porta 8000 no firewall do computador.
4. Celular e PC na **mesma rede Wi-Fi**.
5. No app, na tela de login, toque em **Servidor** e informe `http://192.168.0.10:8000`.
   O endereço fica salvo no aparelho, então **não é preciso recompilar o APK quando o IP muda**.

Para deixar outro IP como padrão no APK, altere `DEFAULT_API_URL` em `api.config.ts` antes de gerar.

> O Android bloqueia HTTP sem criptografia por padrão. Já está liberado em `capacitor.config.ts`
> (`androidScheme: 'http'`, `cleartext: true`) e em `android/app/src/main/AndroidManifest.xml`
> (`android:usesCleartextTraffic="true"`).

## Gerar o APK

```bash
cd frontend
npm run build:android     # ng build + npx cap sync android
npm run android           # abre o projeto no Android Studio
```

No Android Studio: **Build → Build App Bundle(s) / APK(s) → Build APK(s)**.
O arquivo sai em `android/app/build/outputs/apk/debug/app-debug.apk`.

O APK de entrega fica nos **Releases** do GitHub (o `.gitignore` do Android não versiona `*.apk`).

## Usuários de teste

Crie os dados de demonstração no back-end com `python -m scripts.popular_demo`:

| Perfil | Login | Senha |
|---|---|---|
| Chefe da Seção | `admin` | `admin123` |
| Eleitor | `eleitor1` … `eleitor5` | `1234` |
| Candidato | `ana`, `bruno`, `carla`, `diego` | `1234` |

## Organização do projeto

```
src/app/
├── app.config.ts             providers: rotas, HttpClient + interceptors, Ionic, inicialização
├── app.routes.ts             rotas principais e guards por perfil
├── core/                     serviços e infraestrutura (instância única)
│   ├── config/api.config.ts  URL base da API (padrão + valor salvo no aparelho)
│   ├── auth/
│   │   ├── auth.service.ts       login, logout, sessão e perfil atual
│   │   ├── token.storage.ts      guarda a sessão (JWT) com Capacitor Preferences
│   │   ├── auth.interceptor.ts   põe "Authorization: Bearer" em toda chamada
│   │   ├── error.interceptor.ts  traduz erros HTTP em mensagens; 401 → volta ao login
│   │   ├── auth.guard.ts         exige login
│   │   └── role.guard.ts         exige o perfil da rota
│   ├── services/             um service por router do back-end
│   ├── models/               interfaces espelhando os schemas do back (schemas.py)
│   └── utils/erros.ts        ErroApi e extrairMensagem()
├── shared/                   componentes e serviços reutilizáveis
├── layout/                   menu em abas (mesmo componente, abas diferentes por perfil)
└── pages/
    ├── login/  sobre/
    ├── chefe/       painel · eleicao-form · eleitores · eleitor-form · candidatos · candidato-form
    ├── eleitor/     cargos · votar · comprovante
    ├── candidato/   acompanhamento
    └── apuracao/    compartilhada: parcial e resultado final
```

Fluxo de cada tela: **page → service → HttpClient → API**. Nenhuma page chama `HttpClient` direto e nenhum dado vem de arquivo fixo (a única exceção são os nomes dos integrantes da tela Sobre).

## Chamadas à API

- Cada `*.service.ts` expõe métodos tipados que devolvem `Observable<T>`:
  `eleicoesService.abrir(id)`, `votacaoService.votar(eleicaoId, candidatoId)`…
- A URL é montada por `ApiConfigService.url('/caminho')`.
- `auth.interceptor` anexa o token JWT; `error.interceptor` converte qualquer falha em `ErroApi { status, mensagem }`.

| Tela | Endpoints |
|---|---|
| Login | `POST /auth/login` |
| Painel do Chefe | `GET /eleicoes/atual`, `POST /eleicoes/{id}/abrir`, `POST /eleicoes/{id}/encerrar` |
| Cadastro de eleição | `POST /eleicoes`, `PUT /eleicoes/{id}` |
| Eleitores | `GET/POST/PUT/DELETE /eleitores` (busca por nome) |
| Candidatos | `GET/POST/PUT/DELETE /candidatos` |
| Cargos e votação | `GET /eleicoes/{id}/cargos`, `POST /eleicoes/{id}/votos` |
| Comprovante | `GET /eleicoes/{id}/meus-votos` |
| Apuração | `GET /eleicoes/{id}/apuracao` (polling a cada 5 s) |
| Resultado final | `GET /eleicoes/{id}/resultado` (após ENCERRADA; trata empate) |

## Navegação e perfis

- Após o login, o app redireciona pelo campo `perfil` da resposta: CHEFE → `/chefe`, ELEITOR → `/eleitor`, CANDIDATO → `/candidato`.
- Cada área usa o `TabsLayoutComponent` com abas diferentes (`layout/abas.ts`):

| Perfil | Abas |
|---|---|
| Chefe | Painel · Eleitores · Candidatos · Apuração · Sobre |
| Eleitor | Votar · Comprovante · Apuração · Sobre |
| Candidato | Meu cargo · Sobre |

- Rotas carregadas sob demanda com `canActivate: [authGuard, roleGuard]` e `data: { perfis: ['CHEFE'] }`. Quem tenta abrir a área de outro perfil volta para a própria.
- A proteção de verdade continua na API (403).

## Tratamento de erros

| Situação | Resposta da API | No app |
|---|---|---|
| Erro de autenticação | 401 "Login ou senha inválidos." | Mensagem no formulário de login |
| Sessão vencida | 401 em rota protegida | Limpa a sessão e volta ao login com aviso |
| Falha de comunicação | sem resposta (status 0) | `app-erro-conexao` com "Tentar novamente" |
| Votar com eleição fechada | 409 "A eleição não está aberta" | Mensagem + cargos bloqueados |
| Votar novamente | 409 "Você já votou para o cargo…" | Mensagem + cargo marcado como votado |
| Dados não encontrados | 404 ou lista vazia | `app-estado-vazio` |

O `detail` do FastAPI vem como texto nos erros de negócio e como lista nos erros de validação (422); `extrairMensagem()` trata os dois formatos.

## Componentes reutilizáveis

| Componente | Uso |
|---|---|
| `app-header` | título, botão voltar e sair |
| `app-situacao-chip` | AGENDADA / ABERTA / ENCERRADA com cores |
| `app-candidato-item` | nome, número e partido |
| `app-cargo-card` | cargo com seus candidatos (votação) |
| `app-barra-votos` | votos com barra proporcional (apuração e resultado) |
| `app-estado-vazio` | "nenhum dado" |
| `app-erro-conexao` | falha de conexão com "Tentar novamente" |
| `ConfirmarService` | confirmação de voto, exclusão, abrir e encerrar |
| `AvisoService` | mensagens rápidas (toast) |
