# CoachFlow — Preparação Mobile / Android (Play Store)

## Estado atual (preparado neste repo)
- Web app responsiva (header mobile, dashboard com menu móvel).
- PWA/manifest: `app/manifest.ts` + ícones em `public/icons/`.
- Política de privacidade: `/privacy-policy` (publicar em produção).
- Configuração Capacitor: `capacitor.config.json` (appId `com.coachflow.app`, appName `CoachFlow`).
- Ícones gerados: `public/icons/` (inclui 512x512 para Play Store e maskable).

## Abordagem técnica (recomendada para esta arquitetura)
O CoachFlow é um Next.js (App Router) com SSR, route handlers e Prisma/NextAuth no servidor. Por isso **não** é adequado exportar como app estática offline. A abordagem adequada é:
1. **Deploy da web app em produção (HTTPS)**.
2. Empacotar a app Android com **Capacitor** apontando para o URL de produção (`server.url`), mantendo o shell nativo (ícone, splash, status bar, build AAB).

> Nota: o shell nativo carrega a app de produção. Para cumprir a exigência de “não ser apenas abrir o site sem adaptação”, a própria web app foi adaptada para mobile (navegação móvel, layout responsivo, manifest, ícones, tema, política de privacidade). Qualquer funcionalidade nova deve ser implementada na web app (fonte única) para se refletir no Android.

## O que falta para gerar o AAB (requer a tua máquina/contas)
### Pré-requisitos
- Node.js >= 20.9
- Java 21 (já detetado nesta máquina)
- Android Studio + Android SDK (ANDROID_HOME) + cmdline-tools
- Conta Google Play Console

### Passos
1. Definir o URL de produção em `capacitor.config.json` (`server.url`).
2. Instalar dependências Capacitor:
   ```bash
   npm install --save-dev @capacitor/core @capacitor/cli @capacitor/android
   ```
3. Inicializar/plataforma Android (primeira vez):
   ```bash
   npx cap add android
   npx cap sync android
   ```
4. Copiar ícones/splash para o projeto Android (Android Studio > Image Asset / ou `@capacitor/assets`).
5. Abrir no Android Studio:
   ```bash
   npx cap open android
   ```
6. Em Android Studio: configurar `applicationId` = `com.coachflow.app`, `versionName`/`versionCode`, assinar (keystore) e gerar **Android App Bundle (.aab)** (Build > Generate Signed Bundle / APK).

## Checklist Play Store
- [ ] URL de produção HTTPS ativo
- [ ] Política de privacidade pública (URL)
- [ ] Ícone 512x512 (pronto: `public/icons/icon-512.png`)
- [ ] Feature graphic 1024x500 (criar no design)
- [ ] Screenshots reais em dispositivo Android
- [ ] Preencher Data Safety na Play Console
- [ ] Testar login, clientes, agenda, treinos, progresso, metas, dashboard
- [ ] NÃO publicar sem autorização explícita

## Permissões
O projeto não requer permissões especiais além de Internet (padrão WebView). Não adicionar permissões desnecessárias.
