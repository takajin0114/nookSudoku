# nook Sudoku

「解けない」を「学び」に変える、知的で静かな数独Webアプリ。

## 技術スタック

- **Next.js 14** (App Router)
- **Tailwind CSS**
- **Lucide React**（アイコン）
- **sudoku-gen**（パズル生成）

## 開発

```bash
npm install
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開く。

## 実装済み（フェーズ1）

- 9×9グリッドの表示と数字入力・セル選択
- メモモード（候補数字のトグル入力）
- 紙のような質感・モノクロ基調のミニマルUI
- 難易度選択（かんたん / ふつう / むずかしい / エキスパート）と新規パズル生成
- モバイル向け下部数字パッド

## 今後のフェーズ

- **フェーズ2:** ロジックソルバー統合（ヒント用の手筋・セル特定）
- **フェーズ3:** Gemini API による教育的ヒント解説
- **フェーズ4:** E-inkモード、Focusモード、PWA同期

## ドキュメント

- 要件定義 … [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)
- フェーズ2〜4のプロンプト例 … [docs/CURSOR_PROMPTS.md](docs/CURSOR_PROMPTS.md)

## ライセンス

Private.
