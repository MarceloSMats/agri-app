# AgriInsight — Aplicativo Android

Aplicativo Android nativo (Kotlin + AndroidX + Material 3) construído como camada móvel do **AgriInsight** (`agri-app`), preservando 100% da base agronômica da raiz do repositório (54 culturas em 11 categorias × 6 macrorregiões brasileiras, fenologia regional, ciclos perenes, GDD, balanço hídrico FAO-56/33, ZARC e previsão de 16 dias via Open-Meteo).

## Arquitetura

- **Origem segura offline (`WebViewAssetLoader`)**: os arquivos `css/`, `js/` e `index.html` da raiz são sincronizados automaticamente em tempo de build pela tarefa Gradle `syncWebAssets` e servidos em `https://appassets.androidplatform.net/assets/www/index.html`.
- **Ativos vendor empacotados**: `Chart.js 4.4.7`, `chartjs-plugin-annotation 3.0.1`, `Hammer.js 2.0.8`, `chartjs-plugin-zoom 2.0.1` e a fonte `Material Symbols Rounded` (`.woff2`) ficam armazenados em `app/src/main/assets/vendor/`, garantindo carregamento da interface e dos gráficos mesmo sem internet.
- **Recursos nativos Android**:
  - **Edge-to-edge** com injeção dinâmica de safe-area (`WindowInsetsCompat` → variáveis CSS `--android-inset-*`).
  - **Geolocalização nativa** (`LocationManager` compatível com API 24–35, sem dependência de Google Play Services) integrada via `android-bridge.js` à busca da lavoura.
  - **Pull-to-refresh** (`SwipeRefreshLayout`) com recarga forçada na Open-Meteo (ignora o cache de 15 min) e bloqueio automático quando o modal de consulta está aberto.
  - **Botão voltar preditivo**: fecha dropdown de busca → fecha modal → volta da aba *Culturas*/*Clima* para o *Painel* → encerra o aplicativo.
  - **Monitor de conectividade** (`ConnectivityManager.NetworkCallback`) exibindo banner discreto quando offline.
  - **SplashScreen AndroidX**, ícone adaptativo vetorial (API 26+) e PNGs de fallback (`mdpi`–`xxxhdpi` para API 24–25).
  - **Segurança de navegação**: tráfego cleartext desabilitado (`usesCleartextTraffic="false"`), política estrita de URLs (`UrlNavigationPolicy`) que abre links externos (ex.: Open-Meteo) no navegador padrão e bloqueia esquemas inseguros (`file://`, `javascript:`, `intent://`, `content://`).
  - **Preservação de estado na rotação**: `configChanges` configurado para não recarregar o gráfico ao alternar orientação.

## Requisitos

- JDK 17+ (testado com OpenJDK 21)
- Android SDK com `platforms/android-35` e `build-tools/35.0.0` (ou Android Studio Ladybug+)
- Arquivo `android/local.properties` apontando para o Android SDK (`sdk.dir=...`)

## Como abrir no Android Studio

1. Abra o Android Studio e selecione **Open**.
2. Aponte para a pasta `agri-app/android/`.
3. Aguarde a sincronização do Gradle e execute no emulador ou dispositivo físico (Android 7.0 / API 24 ou superior).

## Como compilar e testar pela linha de comando

```bash
cd android

# Executar testes unitários Kotlin e gerar APK debug
./gradlew testDebugUnitTest assembleDebug
```

O APK compilado será gerado em:
`android/app/build/outputs/apk/debug/app-debug.apk`

Para gerar um APK de release (assinado posteriormente via keystore própria):
```bash
./gradlew assembleRelease
```

## Como instalar em um celular Android via ADB

```bash
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

## Publicação de Release no GitHub (CI/CD e Assinatura)

O workflow `.github/workflows/android-release.yml` automatiza testes, compilação de `APK` (release + debug), `AAB`, checksums SHA-256 e publicação no **GitHub Releases**.

### 1. Gerar a keystore permanente de release (apenas uma vez)

Nunca commite arquivos `.keystore`, `.jks` ou `keystore.properties` no repositório.

```bash
keytool -genkeypair -v \
  -keystore agriinsight-release.keystore \
  -alias agriinsight \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

### 2. Converter a keystore para Base64

```bash
base64 -w0 agriinsight-release.keystore
```

*(No macOS use `base64 -i agriinsight-release.keystore | tr -d '\n'`.)*

### 3. Configurar os 4 Secrets no GitHub

Em **Settings → Secrets and variables → Actions → New repository secret**, cadastre:

| Secret | Valor |
| :--- | :--- |
| `ANDROID_KEYSTORE_BASE64` | Saída Base64 da keystore |
| `ANDROID_KEYSTORE_PASSWORD` | Senha da keystore |
| `ANDROID_KEY_ALIAS` | Alias da chave (ex.: `agriinsight`) |
| `ANDROID_KEY_PASSWORD` | Senha da chave privada |

Para assinatura local opcional, você também pode criar `android/keystore.properties` (ignorado pelo Git) com `ANDROID_KEYSTORE_PATH`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` e `ANDROID_KEY_PASSWORD`.

### 4. Publicar uma nova versão

- **Por tag Git:**
  ```bash
  git tag v2.0.0
  git push origin v2.0.0
  ```
- **Manualmente:** acesse **Actions → Android Release → Run workflow**, informe `release_tag` (ex.: `v2.0.0`) e se é pré-release.

Se os 4 secrets estiverem configurados, o workflow gera e publica os artefatos **assinados** (`-release.apk` e `-release.aab`). Sem os secrets, o workflow ainda compila e publica os artefatos `-release-unsigned.apk` / `-release-unsigned.aab`, o `-debug.apk` e o `SHA256SUMS.txt`.
