<p align="center">
  <img src="logo.svg" width="82" alt="">
</p>
<h1 align="center">Profile Studio</h1>
<p align="center">
  Примерь аватар и баннер на пяти площадках до публикации.<br>
  <strong>Discord · Twitch · Steam · Telegram · YouTube</strong>
</p>

<p align="center">
  <a href="https://github.com/L1sovskyy/profile-studio/releases/latest"><img alt="Последний выпуск" src="https://img.shields.io/github/v/release/L1sovskyy/profile-studio?label=release&amp;color=ab8bf5&amp;labelColor=252334"></a>
  <img alt="Windows x64" src="https://img.shields.io/badge/Windows-x64-78bff2?labelColor=252334">
  <a href="LICENSE"><img alt="Лицензия ISC" src="https://img.shields.io/badge/license-ISC-8edcc2?labelColor=252334"></a>
</p>

<p align="center">
  <a href="https://github.com/L1sovskyy/profile-studio/releases/latest/download/Profile-Studio-windows-x64.exe"><img src="docs/download.svg" width="318" alt="Скачать Profile Studio для Windows x64 (.exe)"></a>
  <br>
  <sub>Без установки · Интерфейс на русском · Проекты хранятся на компьютере</sub>
</p>

<p align="center">
  <a href="docs/guide.md">Руководство</a> ·
  <a href="https://github.com/L1sovskyy/profile-studio/releases/latest">Последний выпуск</a> ·
  <a href="https://github.com/L1sovskyy/profile-studio/issues">Сообщить об ошибке</a>
</p>

![Редактор Profile Studio с предпросмотром профиля Discord](docs/editor.png)

## От аватара до готового комплекта

1. **Загрузи изображения.** Обрежь аватар и баннер, настрой масштаб и выбери HEX-цвет из палитры изображения.
2. **Сравни десять макетов.** Переключайся между компьютером и телефоном, чтобы проверить, где обрежется баннер и что закроет аватар.
3. **Сохрани результат.** Экспортируй изображения в PNG или GIF, а весь комплект — в ZIP для переноса на другой компьютер.

| Галерея дизайнов | Редактор GIF |
| :--- | :--- |
| [![Пять комплектов с миниатюрами в галерее](docs/gallery.png)](docs/gallery.png) | [![Лента кадров и настройки времени GIF](docs/motion.png)](docs/motion.png) |
| Находи варианты по имени или площадке и добавляй лучшие в избранное. | Обрезай анимацию, меняй задержки кадров и скорость, включай реверс или бумеранг. |

Можно подключить свои шрифты и значки. Макеты приблизительные, а счётчики и даты приведены для примера. Приложение не входит в аккаунты. Готовые изображения ты загружаешь на площадки самостоятельно.

## Первый запуск

[Скачай .exe для Windows x64](https://github.com/L1sovskyy/profile-studio/releases/latest/download/Profile-Studio-windows-x64.exe) и запусти файл. Для работы нужен [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/).

Если у сборки нет цифровой подписи, Windows может показать предупреждение. Проверить SHA-256 файла можно на [странице последнего выпуска](https://github.com/L1sovskyy/profile-studio/releases/latest).

## Сборка для Windows x64

Понадобятся Node.js 22.12+ с npm, Rust stable для MSVC, Visual Studio Build Tools с компонентами C++ и Windows SDK. Для запуска нужен Microsoft Edge WebView2 Runtime.

```powershell
git clone https://github.com/L1sovskyy/profile-studio.git
Set-Location profile-studio
npm.cmd ci
npm.cmd run windows
```

Готовый **Profile Studio.exe** появится в корне проекта. Интерфейс встраивается в исполняемый файл. Перед повторной сборкой закрой запущенную копию.

## Разработка

```powershell
npm.cmd run dev
```

Для работы над интерфейсом достаточно Node.js. Команда `npm.cmd run build` создаёт автономный `dist/index.html`. Команда `npm.cmd run check` собирает интерфейс и запускает тесты в установленном Microsoft Edge. Проверки редактора охватывают GIF, ZIP, галерею, макеты, темы и значки.

Для проверки Windows-сборки из PowerShell используй `& '.\Profile Studio.exe' --smoke`. Тест работает в отдельном профиле и экспортирует пробный архив во временную папку.

Изменения приветствуются. В pull request опиши, что изменилось и как это проверить. Для правок макетов укажи площадку и режим просмотра.

## Выпуск версии

Для проверки без публикации открой [Windows release](https://github.com/L1sovskyy/profile-studio/actions/workflows/release.yml) и выбери **Run workflow**. Готовая сборка доступна в разделе **Artifacts** семь дней.

Чтобы опубликовать выпуск, отправь на GitHub новый тег формата `vX.Y.Z` на нужном коммите. Например, для версии 0.4.7 из актуальной ветки main выполни

```powershell
git switch main
git pull --ff-only
git tag v0.4.7
git push origin refs/tags/v0.4.7
```

GitHub Actions берёт номер для интерфейса из тега, запускает тесты в Edge, собирает Windows x64 и проверяет экспорт в приложении. После проверки SHA-256 в черновике публикуется релиз с описанием, списком изменений, файлом `SHA256SUMS.txt` и двумя копиями одной сборки. Имя `Profile-Studio-windows-x64.exe` сохраняет постоянную ссылку для кнопки скачивания.

## Данные и сеть

Дизайны хранятся локально. Загрузка дополнительных шрифтов и значков из сети выключена по умолчанию. При её включении приложение обращается к серверам Steam, Google и GitHub. Экспортируемый ZIP содержит исходные изображения, включая обрезанные области.

## Лицензия

Код проекта распространяется под [лицензией ISC](LICENSE). У сторонних компонентов свои лицензии. Уведомления для встроенных шрифтов и Google Material Icons собраны в [font-notices.txt](font-notices.txt). В проекте также используются [Lucide](https://lucide.dev/), [Simple Icons](https://simpleicons.org/), Wry и Tao. Profile Studio — независимый проект.
