# Eleição Eletrônica — Front-End (Ionic + Angular)

App mobile do Sistema de Simulação de Eleição Eletrônica. Consome a API FastAPI que fica na raiz deste repositório.

**Stack:** Ionic 8 · Angular 20 (standalone components) · TypeScript · Capacitor 8 (Android) · HttpClient com interceptors · Capacitor Preferences.

## Requisitos

- **Node.js 22 LTS**
- Ionic CLI (opcional): `npm i -g @ionic/cli`
- **Android Studio** (Android SDK 36) para gerar o APK
- Back-end rodando (veja o [README da raiz](../README.md))

## Executar no navegador

```bash
cd frontend
npm install
npm start            # http://localhost:4200
```

## Endereço da API

Padrão: `http://localhost:8000` (`src/app/core/config/api.config.ts`).

No celular, suba a API com `uvicorn app.main:app --host 0.0.0.0 --port 8000`, deixe celular e PC na mesma rede Wi-Fi, libere a porta 8000 no firewall e, na tela de login, toque em **Servidor** e informe `http://IP-DO-PC:8000`. O endereço fica salvo no aparelho.

## Gerar o APK

```bash
npm run build:android     # ng build + npx cap sync android
npm run android           # abre no Android Studio → Build → Build APK(s)
```

## Estrutura (setup inicial)

```
src/app/
├── app.config.ts / app.routes.ts
├── core/      config da API, auth (service, token, interceptors, guards), services e models
├── shared/    app-header, confirmação e avisos
├── layout/    menu em abas por perfil
└── pages/     login, sobre e rotas de cada perfil
```
