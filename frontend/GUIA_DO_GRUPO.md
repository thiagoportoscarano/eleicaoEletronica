# Guia do grupo — como continuar o front

O núcleo já está pronto e testado contra a API: login, sessão, interceptors, guards, services de todos os endpoints, models, componentes compartilhados, menus por perfil e a tela Sobre. As telas de cada perfil já existem, estão nas rotas e ligadas ao service certo; o que falta está marcado com `TODO (Integrante N)` no próprio arquivo.

Para achar o que é seu: `grep -rn "TODO (Integrante 3)" src/` (ou a busca do VS Code).

## Divisão (fatias verticais)

| Integrante | Fatia | Arquivos |
|---|---|---|
| 1 | Núcleo: auth, interceptors, guards, login, rotas, Sobre | `core/`, `app.routes.ts`, `pages/login`, `pages/sobre` ✅ |
| 2 | Chefe: painel e cadastro de eleição (abrir, encerrar) | `pages/chefe/painel`, `pages/chefe/eleicao-form` |
| 3 | Chefe: CRUD de eleitores e candidatos | `pages/chefe/eleitores`, `eleitor-form`, `candidatos`, `candidato-form` |
| 4 | Eleitor: cargos, votação, confirmação, comprovante | `pages/eleitor/*` |
| 5 | Apuração, resultado, Candidato, visual, APK e README | `pages/apuracao`, `pages/candidato`, `shared/`, `android/` |

Todos precisam entender o fluxo completo (login → cadastro → abrir → votar → resultado): a arguição é individual.

**Pendência do Integrante 1:** colocar os nomes reais em `src/app/pages/sobre/integrantes.ts`.

## Primeira vez

```bash
git clone https://github.com/thiagoportoscarano/eleicaoEletronica.git
cd eleicaoEletronica

# back-end (terminal 1)
python -m venv .venv && source .venv/bin/activate     # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python -m scripts.popular_demo
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

# front-end (terminal 2)
cd frontend
npm install
npm start          # http://localhost:4200
```

## Fluxo de Git

Cada um trabalha na sua branch e abre Pull Request para a `main`. Ninguém dá push direto na `main`.

```bash
git checkout main && git pull
git checkout -b front/eleitores          # nome da sua fatia
# ... trabalha, testa ...
git add frontend/
git commit -m "Front: lista e exclusão de eleitores"
git push -u origin front/eleitores
# abra o Pull Request no GitHub; outra pessoa revisa e faz o merge
```

Antes de abrir o PR: `npm run build` sem erros e a tela testada com a API rodando.

Para evitar conflito: cada um mexe só nos arquivos da sua fatia. Se precisar alterar algo em `core/` ou `shared/` (ex.: um componente novo), avise o grupo e faça um PR pequeno só com isso.

## Padrão de uma tela

Copie o que já está em `pages/chefe/eleitores/eleitores.page.ts`:

```ts
export class MinhaPage implements ViewWillEnter {
  private service = inject(AlgumService);

  carregando = signal(true);
  erro = signal<string | null>(null);
  itens = signal<Item[]>([]);

  // O Ionic guarda a page em cache: use ionViewWillEnter (e não ngOnInit) para recarregar ao voltar
  ionViewWillEnter() { this.carregar(); }

  carregar() {
    this.carregando.set(true);
    this.erro.set(null);
    this.service.listar().subscribe({
      next: (lista) => { this.itens.set(lista); this.carregando.set(false); },
      error: (e: ErroApi) => { this.erro.set(e.mensagem); this.carregando.set(false); },
    });
  }
}
```

```html
@if (carregando()) { <ion-spinner /> }
@else if (erro()) { <app-erro-conexao [mensagem]="erro()!" (tentarNovamente)="carregar()" /> }
@else if (itens().length === 0) { <app-estado-vazio mensagem="Nenhum item." /> }
@else { ... lista ... }
```

Ações (salvar, excluir, votar):

```ts
async excluir(e: Eleitor) {
  const ok = await this.confirmar.perguntar({
    titulo: 'Excluir eleitor', mensagem: `Excluir ${e.nome}?`, textoConfirmar: 'Excluir', perigoso: true,
  });
  if (!ok) return;
  this.service.excluir(e.id).subscribe({
    next: () => { this.aviso.sucesso('Eleitor excluído.'); this.carregar(); },
    error: (err: ErroApi) => this.aviso.erro(err.mensagem),   // ex.: 409 "já votou"
  });
}
```

Regras:

- Page **nunca** usa `HttpClient` direto: sempre pelo service de `core/services`.
- Nada de dados fixos ("mockados"): tudo vem da API.
- A mensagem de erro já vem pronta em `e.mensagem` (o `error.interceptor` trata 401, status 0 e o `detail` do FastAPI).
- Componentes Ionic são importados um a um de `@ionic/angular/standalone` no `imports` do componente.
- Ícones novos: `addIcons({ nomeDoIcone })` no construtor (veja `estado-vazio.component.ts`).

## Gerar telas/componentes novos

```bash
npx ng g component shared/components/meu-componente
# ou, com o Ionic CLI instalado:
ionic g page pages/chefe/minha-tela
```

E registre a rota em `pages/<perfil>/<perfil>.routes.ts`.

## Roteiro da apresentação (Android)

1. Login como Chefe (e mostrar erro de senha errada).
2. Cadastrar eleitor, candidatos e eleição; abrir a eleição.
3. Login como Eleitor: votar e tentar votar de novo (409).
4. Chefe acompanhando a apuração subir.
5. Candidato vendo só o próprio cargo.
6. Encerrar, mostrar o resultado; tentar votar com a eleição fechada.
7. Desligar a API e mostrar o tratamento de falha de conexão.
8. No notebook: estrutura de pastas, um service, o interceptor e o role guard.
