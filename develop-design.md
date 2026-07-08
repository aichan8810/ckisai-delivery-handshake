# Delivery Handshake MVP 基本設計・詳細設計

## 1. プロダクト概要

Delivery Handshake は、事業者が配送前に顧客へ受取確認を送り、回答状況・住所補足・置き配可否・要対応フラグをWeb管理画面で確認できるサービスである。

MVPでは配送会社の基幹システムとは連携せず、事業者がCSVまたは手入力で配送予定を登録し、メール/SMS/将来的なLINE通知で顧客回答フォームへ誘導する。配送担当者や出荷担当者は、管理画面で「通知済みか」「回答済みか」「要対応か」を確認し、再配達・誤配・問い合わせを減らす。

## 2. 想定ユーザー

### 2.1 事業者

- 冷蔵・冷凍食品D2C
- 花・植物・ギフト配送
- 家具・大型商品EC
- レンタル品・回収サービス
- クリーニング集配
- 医療・介護用品配送
- 地域商店の自社配送

### 2.2 事業者内の利用者

- 管理者: 組織設定、ユーザー管理、通知設定を行う
- 出荷担当者: 配送予定登録、通知送信、回答確認を行う
- 配送担当者: 配送メモ、置き配可否、住所補足を確認する

### 2.3 消費者

- 通知URLから回答フォームを開く
- 会員登録なしで、荷物ごとの受取方法を回答する

## 3. MVPスコープ

### 3.1 実装する機能

- 事業者ログイン
- 組織ごとのデータ分離
- 配送予定の手入力登録
- 配送予定のCSVアップロード
- 配送一覧画面
- 配送詳細画面
- 顧客回答用公開URL発行
- メール通知送信
- SMS通知送信
- 顧客回答フォーム
- 回答ステータス管理
- 要対応フラグ表示
- 配送メモ表示
- 配送メモCSV出力
- 通知ログ保存

### 3.2 MVPでは実装しない機能

- 配送会社API連携
- Shopify/Rakuten/Amazon連携
- LINE公式アカウント連携
- 決済
- 高度な住所正規化
- AIによる配送リスク判定
- ドライバー専用アプリ
- 受取人同士の匿名連絡
- 本人確認配送

### 3.3 第2段階候補

- LINE Messaging API連携
- Shopify注文インポート
- 住所正規化API
- 写真アップロード
- PDF配送メモ出力
- 通知テンプレート編集
- 配達完了証跡
- 組織別課金

## 4. 技術選定

### 4.1 アプリケーション

- Framework: Next.js App Router
- Language: TypeScript
- UI: Tailwind CSS + shadcn/ui
- Form: react-hook-form + zod
- CSV: Papa Parse
- Icons: lucide-react

### 4.2 バックエンド・データ

- Database: Supabase Postgres
- Auth: Supabase Auth
- Storage: Supabase Storage
- Row Level Security: Supabase RLS

### 4.3 外部サービス

- Email: Resend
- SMS: Twilio
- Deploy: Vercel
- Scheduled jobs: Vercel Cron または Supabase Edge Functions

### 4.4 選定理由

SupabaseはPostgres、Auth、Storage、管理UIを一体で扱えるため、個人または小チームのMVP開発に向いている。今回のMVPでは、認証、配送データ、通知ログ、将来的な写真添付が必要になるため、DB単体のNeonよりもSupabaseのほうが初速を出しやすい。

## 5. システム構成

```text
Business User
  |
  | Web管理画面
  v
Next.js App
  |-- Server Actions / Route Handlers
  |-- Supabase Auth
  |-- Supabase Postgres
  |-- Supabase Storage
  |-- Resend API
  |-- Twilio API
  |
  v
Consumer Public Form
```

## 6. 主要業務フロー

### 6.1 配送予定登録

1. 事業者ユーザーがログインする
2. 配送予定を手入力またはCSVで登録する
3. システムが公開回答URL用の `public_token` を発行する
4. 配送予定のステータスを `ready` にする

### 6.2 通知送信

1. 事業者が配送一覧から対象配送を選択する
2. メールまたはSMSで通知を送信する
3. 通知本文に顧客回答URLを含める
4. 通知ログを保存する
5. 配送ステータスを `notified` にする

### 6.3 顧客回答

1. 消費者が通知URLを開く
2. 荷物情報と配送予定日を確認する
3. 受取可否、希望時間、置き配可否、宅配ボックス可否、住所補足を回答する
4. 回答内容を保存する
5. 配送ステータスを `responded` または `needs_action` に更新する

### 6.4 配送前確認

1. 事業者または配送担当者が配送一覧を開く
2. 未回答、要対応、住所不備を確認する
3. 必要に応じて電話確認や再通知を行う
4. 配送メモをCSV出力する

## 7. ステータス設計

### 7.1 配送ステータス

| status | 表示名 | 意味 |
| --- | --- | --- |
| draft | 下書き | 登録途中 |
| ready | 通知可能 | 必要情報が揃い通知可能 |
| notified | 通知済み | 顧客へ通知済み |
| responded | 回答済み | 顧客回答が完了 |
| needs_action | 要対応 | 受取不可、住所不備、時間変更希望など |
| completed | 完了 | 配達完了 |
| cancelled | キャンセル | 配送キャンセル |

### 7.2 通知ステータス

| status | 意味 |
| --- | --- |
| queued | 送信待ち |
| sent | 送信済み |
| failed | 送信失敗 |
| opened | URLアクセスあり |
| responded | 回答済み |

### 7.3 リスクステータス

| risk_status | 意味 |
| --- | --- |
| low | 問題なし |
| medium | 注意 |
| high | 要対応 |

## 8. データモデル

### 8.1 organizations

```sql
id uuid primary key
name text not null
contact_email text
created_at timestamptz not null default now()
updated_at timestamptz not null default now()
```

### 8.2 organization_members

```sql
id uuid primary key
organization_id uuid not null references organizations(id)
user_id uuid not null references auth.users(id)
role text not null check (role in ('admin', 'operator', 'viewer'))
created_at timestamptz not null default now()
unique (organization_id, user_id)
```

### 8.3 shipments

```sql
id uuid primary key
organization_id uuid not null references organizations(id)
recipient_name text not null
recipient_phone text
recipient_email text
postal_code text
address_line1 text not null
address_line2 text
address_note text
scheduled_delivery_date date
scheduled_time_window text
status text not null default 'draft'
risk_status text not null default 'medium'
public_token text not null unique
last_notified_at timestamptz
responded_at timestamptz
created_at timestamptz not null default now()
updated_at timestamptz not null default now()
```

### 8.4 delivery_preferences

```sql
id uuid primary key
shipment_id uuid not null unique references shipments(id)
can_receive boolean
preferred_time_window text
allow_door_drop boolean
allow宅配box boolean
entrance_note text
delivery_note text
needs_contact boolean not null default false
submitted_at timestamptz not null default now()
created_at timestamptz not null default now()
updated_at timestamptz not null default now()
```

実装時のカラム名はASCIIに寄せるため、`allow宅配box` は `allow_delivery_box` とする。

### 8.5 notification_logs

```sql
id uuid primary key
shipment_id uuid not null references shipments(id)
organization_id uuid not null references organizations(id)
channel text not null check (channel in ('email', 'sms', 'line'))
destination text not null
status text not null
provider_message_id text
error_message text
sent_at timestamptz
opened_at timestamptz
responded_at timestamptz
created_at timestamptz not null default now()
```

### 8.6 shipment_events

```sql
id uuid primary key
shipment_id uuid not null references shipments(id)
organization_id uuid not null references organizations(id)
event_type text not null
event_note text
created_by uuid references auth.users(id)
created_at timestamptz not null default now()
```

## 9. RLS方針

### 9.1 事業者向けテーブル

`organizations`, `organization_members`, `shipments`, `delivery_preferences`, `notification_logs`, `shipment_events` は、ログインユーザーが所属する `organization_id` のデータのみ参照・更新できる。

### 9.2 顧客回答フォーム

顧客回答フォームはログイン不要で利用するため、通常のSupabaseクライアントから直接書き込ませない。Next.jsのRoute HandlerまたはServer Actionで `public_token` を検証し、サーバー側で保存する。

### 9.3 service role

通知送信、公開フォーム更新、CSV一括登録など、RLSを越える必要がある処理はサーバー側でService Role Keyを使う。ただしService Role Keyはクライアントへ露出させない。

## 10. 画面設計

### 10.1 ログイン画面

機能:

- メールログイン
- パスワードログイン
- パスワードリセット導線

### 10.2 配送一覧画面

表示項目:

- 配送予定日
- 顧客名
- 住所
- 通知ステータス
- 回答ステータス
- リスクステータス
- 受取可否
- 置き配可否
- 最終更新

操作:

- 新規登録
- CSVアップロード
- 通知送信
- ステータス絞り込み
- 配送メモCSV出力

### 10.3 配送詳細画面

表示項目:

- 顧客情報
- 配送予定
- 住所情報
- 顧客回答
- 通知ログ
- イベント履歴

操作:

- 編集
- 通知再送
- 要対応に変更
- 完了に変更

### 10.4 CSVアップロード画面

機能:

- CSVファイル選択
- カラムマッピング
- バリデーション結果表示
- インポート実行

必須項目:

- recipient_name
- address_line1

推奨項目:

- recipient_phone
- recipient_email
- postal_code
- scheduled_delivery_date

### 10.5 顧客回答フォーム

表示項目:

- 事業者名
- 配送予定日
- 宛名
- 配送先住所の一部

入力項目:

- 受取可能か
- 希望時間帯
- 置き配可否
- 宅配ボックス可否
- 建物入口・部屋番号補足
- 配送メモ
- 連絡希望

設計方針:

- ログイン不要
- スマートフォン最優先
- 入力は30秒以内
- 選択式を中心にする

## 11. API・Server Action設計

### 11.1 事業者向け

```text
GET /dashboard/shipments
GET /dashboard/shipments/:id
POST /dashboard/shipments
PATCH /dashboard/shipments/:id
POST /dashboard/shipments/import
POST /dashboard/shipments/:id/notify
POST /dashboard/shipments/bulk-notify
GET /dashboard/shipments/export
```

Next.js App Routerでは、画面遷移を伴う処理はServer Actions、外部サービス連携や公開フォームはRoute Handlersで実装する。

### 11.2 公開フォーム

```text
GET /r/:public_token
POST /api/public/shipments/:public_token/respond
POST /api/public/shipments/:public_token/open
```

`/r/:public_token` を顧客回答ページとする。URLアクセス時に `opened` イベントを記録する。

### 11.3 通知

```text
POST /api/notifications/email
POST /api/notifications/sms
```

内部利用前提。送信前にログインユーザーの組織権限を確認する。

## 12. 通知設計

### 12.1 メール通知テンプレート

件名:

```text
【{{organization_name}}】配送前の受取確認をお願いします
```

本文:

```text
{{recipient_name}} 様

{{organization_name}} からのお届けについて、受取方法の確認をお願いします。

確認はこちら:
{{response_url}}

配送予定日: {{scheduled_delivery_date}}
```

### 12.2 SMS通知テンプレート

```text
{{organization_name}}です。配送前の受取確認をお願いします: {{response_url}}
```

### 12.3 LINE通知

MVP後に実装する。初期方式は以下のどちらかを検討する。

- 事業者ごとのLINE公式アカウント連携
- サービス共通LINE公式アカウントから通知

## 13. リスク判定ロジック

MVPではルールベースで判定する。

### 13.1 high

- 配送予定日が翌日以内で未回答
- 顧客が受取不可を選択
- 連絡希望あり
- 電話番号とメールアドレスが両方ない
- 住所が極端に短い

### 13.2 medium

- 部屋番号・建物名がない可能性がある
- 置き配不可
- 宅配ボックス不可
- 通知済みだが未回答

### 13.3 low

- 回答済み
- 受取可能
- 住所補足あり

## 14. CSV仕様

### 14.1 入力CSV

```csv
recipient_name,recipient_phone,recipient_email,postal_code,address_line1,address_line2,scheduled_delivery_date,scheduled_time_window
山田太郎,09012345678,yamada@example.com,1500001,東京都渋谷区...,101,2026-08-01,18-20
```

### 14.2 出力CSV

```csv
scheduled_delivery_date,recipient_name,address,phone,status,risk_status,can_receive,allow_door_drop,allow_delivery_box,delivery_note
2026-08-01,山田太郎,東京都渋谷区... 101,09012345678,responded,low,true,true,false,玄関前に置き配可
```

## 15. バリデーション

### 15.1 配送登録

- recipient_name: 必須、最大100文字
- recipient_phone: 任意、電話番号形式を推奨
- recipient_email: 任意、メール形式
- address_line1: 必須、最大300文字
- scheduled_delivery_date: 任意、日付形式

### 15.2 顧客回答

- can_receive: 必須
- preferred_time_window: 任意
- allow_door_drop: 必須
- allow_delivery_box: 必須
- entrance_note: 任意、最大500文字
- delivery_note: 任意、最大1000文字

## 16. セキュリティ・個人情報

### 16.1 個人情報

扱う情報:

- 氏名
- 電話番号
- メールアドレス
- 住所
- 受取メモ
- 将来的な写真

### 16.2 方針

- Service Role Keyはサーバーのみで利用する
- `public_token` は推測困難なランダム文字列にする
- 公開回答ページでは不要な個人情報を表示しない
- 回答URLに有効期限を設ける
- 通知ログには本文全文を保存しない
- 個人情報のエクスポート権限を制限する
- 退会・契約終了時のデータ削除方針を定める

### 16.3 公開URLの有効期限

MVPでは配送予定日から7日後まで有効とする。期限切れ後は回答不可にする。

## 17. 環境変数

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

RESEND_API_KEY=
RESEND_FROM_EMAIL=

TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_FROM_PHONE=

APP_BASE_URL=
```

## 18. ディレクトリ構成案

```text
src/
  app/
    (auth)/
      login/
    dashboard/
      shipments/
        page.tsx
        new/
        [id]/
        import/
    r/
      [token]/
        page.tsx
    api/
      public/
        shipments/
      notifications/
  components/
    dashboard/
    forms/
    ui/
  lib/
    supabase/
    auth/
    db/
    notifications/
    shipments/
    csv/
    validation/
  server/
    actions/
    queries/
  types/
```

## 19. 実装順序

### Phase 1: 基礎

1. Next.jsプロジェクト作成
2. Supabaseプロジェクト作成
3. Supabase Auth設定
4. DBマイグレーション作成
5. RLS設定
6. ログイン画面作成

### Phase 2: 配送管理

1. 配送一覧画面
2. 配送新規登録
3. 配送詳細画面
4. ステータス更新
5. リスク判定

### Phase 3: 顧客回答

1. `public_token` 発行
2. 公開回答ページ
3. 回答保存API
4. 回答後のステータス更新
5. URLアクセスログ

### Phase 4: 通知

1. Resendメール送信
2. 通知ログ保存
3. Twilio SMS送信
4. 一括通知
5. 送信失敗表示

### Phase 5: CSV

1. CSVアップロード
2. カラム検証
3. 一括登録
4. 配送メモCSV出力

## 20. テスト方針

### 20.1 単体テスト

- リスク判定ロジック
- CSVパース
- バリデーションスキーマ
- 通知本文生成

### 20.2 結合テスト

- 配送登録から通知送信まで
- 公開回答フォームからステータス更新まで
- 組織Aのユーザーが組織Bの配送を見られないこと

### 20.3 手動検証

- スマートフォン幅で回答フォームが使いやすいこと
- CSVインポートのエラー表示が理解できること
- 通知URLが正しい公開フォームへ遷移すること

## 21. 成功指標

MVP検証では、以下を計測する。

- 通知送信数
- 回答率
- 回答までの平均時間
- 未回答件数
- 要対応件数
- 配送前に修正できた住所不備件数
- 事業者の手動連絡削減件数
- 再配達・再訪問削減の自己申告件数

## 22. 将来拡張

- LINE通知連携
- 住所正規化・建物名補完
- Shopify注文連携
- 配達完了写真
- 受取確認サイン
- 複数配送会社向けメモフォーマット
- 通知テンプレートの事業者別編集
- 顧客ごとの過去回答履歴
- 再配達・不在傾向分析
- 課金プラン

## 23. MVPの最小完成定義

以下ができれば、初期顧客に触ってもらえる状態とする。

- 事業者がログインできる
- 配送予定を登録できる
- 顧客回答URLを発行できる
- メールで顧客に通知できる
- 顧客がスマホで受取可否を回答できる
- 事業者が回答済み/未回答/要対応を一覧で見られる
- 配送メモをCSVで出力できる

## 24. 未確定要件の決め打ち初期案

この章はMVP実装を前に進めるための叩き台である。顧客ヒアリングや初回運用で違和感が出た場合は、既存章の正とする内容へ昇格または修正する。

### 24.1 権限マトリクス

| 操作 | admin | operator | viewer |
| --- | --- | --- | --- |
| 配送一覧・詳細閲覧 | 可 | 可 | 可 |
| 配送新規登録 | 可 | 可 | 不可 |
| 配送編集 | 可 | 可 | 不可 |
| 配送キャンセル | 可 | 可 | 不可 |
| 通知送信・再送 | 可 | 可 | 不可 |
| CSVアップロード | 可 | 可 | 不可 |
| 配送メモCSV出力 | 可 | 可 | 可 |
| 要対応・完了への手動変更 | 可 | 可 | 不可 |
| 組織設定変更 | 可 | 不可 | 不可 |
| メンバー招待・ロール変更 | 可 | 不可 | 不可 |

初期MVPでは、組織作成と初回admin作成は開発者がSupabase上で手動設定する。セルフサインアップとユーザー招待UIはMVP外とし、必要になった時点で追加する。

### 24.2 認証フロー

- ログイン方式はメールアドレスとパスワードを採用する。
- パスワードリセットはSupabase Authのメールリセットを利用する。
- 未所属ユーザーがログインした場合は、管理画面へ入れず「組織に所属していません」と表示する。
- サインアップ画面はMVPでは提供しない。
- ログイン後の初期遷移先は `/dashboard/shipments` とする。

### 24.3 配送編集・削除ルール

- 配送予定の物理削除はMVPでは提供しない。
- 削除相当の操作は `cancelled` へのステータス変更で扱う。
- `notified` 以降も、住所、配送予定日、配送時間帯、顧客連絡先は編集可能とする。
- `responded` 以降に配送情報を編集しても、顧客回答内容は自動削除しない。
- `completed` と `cancelled` の配送は編集不可とし、詳細閲覧とCSV出力のみ可能とする。
- `cancelled` の公開URLは閲覧・回答とも不可とする。

### 24.4 ステータス遷移

基本遷移は以下とする。

```text
draft -> ready -> notified -> responded -> completed
                         \-> needs_action -> completed
ready -> cancelled
notified -> cancelled
responded -> cancelled
needs_action -> cancelled
```

- 必須項目である `recipient_name` と `address_line1` が揃った時点で `ready` とする。
- 通知送信に成功した場合のみ `notified` とする。
- 顧客回答で問題がない場合は `responded` とする。
- 受取不可、連絡希望あり、住所補足が必要そうな回答の場合は `needs_action` とする。
- `needs_action` は管理者または出荷担当者が手動で `completed` にできる。
- `completed` は配達完了を事業者が手動で示すステータスとし、外部配送会社とは連動しない。
- 顧客の再回答はURL期限内であれば許可し、最新回答で `delivery_preferences` を上書きする。

### 24.5 顧客回答フォームの選択肢

受取可否:

- 受け取れる
- 受け取れない
- 日時を変更したい

希望時間帯:

- 指定なし
- 午前中
- 12-14
- 14-16
- 16-18
- 18-20
- 19-21

置き配可否:

- 可
- 不可

宅配ボックス可否:

- 可
- 不可
- なし

入力ルール:

- `can_receive` は必須とする。
- `allow_door_drop` と `allow_delivery_box` は必須とする。
- 受取不可または日時変更希望の場合、`delivery_note` を必須とする。
- 連絡希望ありの場合でも、MVPでは追加の電話番号入力は求めない。
- 回答完了画面では、回答内容の要約と「必要に応じて事業者から連絡する」旨を表示する。

### 24.6 リスク判定

リスクは `high > medium > low` の優先順位で判定する。複数条件に該当する場合は最も高いリスクを採用する。

high:

- 配送予定日が現在日付から翌日以内、かつ未回答
- 顧客が「受け取れない」または「日時を変更したい」を選択
- 連絡希望あり
- 電話番号とメールアドレスが両方未登録
- `address_line1` が15文字未満

medium:

- 通知済みだが未回答
- 置き配不可
- 宅配ボックス不可またはなし
- `address_line2` が空で、住所に部屋番号らしき文字列が含まれない

low:

- 回答済み
- 受取可能
- 住所補足または配送メモが入力されている

判定基準日はアプリケーションのサーバー時刻をJSTとして扱う。MVPでは手動で `risk_status` を編集するUIは提供せず、配送登録・編集・通知送信・顧客回答のタイミングで再計算する。

### 24.7 通知送信ルール

- 通知チャンネルはメールを優先する。
- メールアドレスがある場合はメールのみ送信する。
- メールアドレスがなく電話番号がある場合はSMSを送信する。
- 両方ない配送は通知対象外とし、`risk_status` を `high` にする。
- 一括通知では、各配送を独立して処理し、成功件数と失敗件数を表示する。
- 一括通知の一部失敗で全体ロールバックはしない。
- 同一配送への再送は1時間に1回までとする。
- 送信失敗時は `notification_logs.status = failed` とし、`error_message` へ外部サービスのエラー概要を保存する。
- 通知本文全文は保存しない。

### 24.8 通知テンプレート補足

- メール送信元名は `Delivery Handshake` とする。
- `RESEND_FROM_EMAIL` から送信する。
- 返信先は組織の `contact_email` があればそれを使い、なければ `RESEND_FROM_EMAIL` とする。
- 配送予定日が未設定の場合、テンプレートの配送予定日は「未定」と表示する。
- SMSはURLを含めて160文字以内を目安にし、長文になってもMVPでは分割送信を許容する。
- URL短縮サービスはMVPでは使わない。

### 24.9 公開URL・トークン

- `public_token` は32バイト以上の暗号学的乱数をURL-safeな文字列に変換して生成する。
- 公開URLは `/r/:public_token` とする。
- 回答期限は配送予定日から7日後の23:59:59 JSTまでとする。
- 配送予定日が未設定の場合、作成日から14日後の23:59:59 JSTまで有効とする。
- 期限切れ、無効トークン、キャンセル済みの場合は回答フォームを表示しない。
- URLアクセス時の `opened` ログは、同一配送につき最初の1回のみ `opened_at` を更新する。
- Botやメールクライアントのプリフェッチ対策はMVPでは厳密に行わない。

### 24.10 CSVアップロード

- 文字コードはUTF-8を正とする。
- Shift_JISはMVPでは非対応とし、必要になったら追加する。
- ヘッダーは英語カラム名のみ対応する。
- 必須カラムは `recipient_name` と `address_line1` とする。
- 日付形式は `YYYY-MM-DD` のみ対応する。
- 電話番号はハイフン、スペース、全角数字を正規化して保存する。
- 最大行数は1,000行、最大ファイルサイズは2MBとする。
- CSVインポートは正常行だけ登録し、エラー行は行番号と理由を表示する。
- 重複判定はMVPでは行わない。

### 24.11 CSV出力

- 配送一覧の現在の絞り込み条件を出力対象とする。
- 文字コードはUTF-8 BOM付きとする。
- ファイル名は `delivery-notes-YYYYMMDD-HHmm.csv` とする。
- `viewer` もCSV出力可能とするが、将来的に組織設定で制限できる余地を残す。
- CSV出力時は `shipment_events` に `export_delivery_notes` を記録する。

### 24.12 配送一覧の検索・絞り込み

- デフォルト表示は、本日から14日後までの配送予定とする。
- 配送予定日が未設定の配送も一覧末尾に表示する。
- デフォルトソートは `scheduled_delivery_date` 昇順、次に `updated_at` 降順とする。
- 検索対象は顧客名、住所、電話番号、メールアドレスとする。
- 絞り込みは配送ステータス、リスクステータス、通知状態、配送予定日範囲に対応する。

### 24.13 ログ・イベント種別

`shipment_events.event_type` は初期値として以下を使う。

- `shipment_created`
- `shipment_updated`
- `shipment_cancelled`
- `notification_sent`
- `notification_failed`
- `public_url_opened`
- `preference_submitted`
- `status_changed`
- `export_delivery_notes`

顧客操作の `created_by` は `null` とする。事業者操作はログインユーザーの `auth.users.id` を保存する。

### 24.14 エラー・空状態

- 配送一覧が空の場合は、新規登録とCSVアップロードへの導線を表示する。
- 通知失敗時は配送詳細の通知ログに失敗理由を表示し、再送ボタンを表示する。
- CSVエラーは、行番号、カラム名、エラー内容を表形式で表示する。
- 公開フォームの無効URLは「この確認ページは利用できません」と表示する。
- 期限切れURLは「回答期限が過ぎています」と表示する。
- 既回答の場合もフォームを表示し、期限内であれば再回答できる。

### 24.15 UI/UX初期方針

- 管理画面はPC利用を主対象とし、タブレット幅までは崩れないようにする。
- 顧客回答フォームはスマートフォン最優先で設計する。
- 管理画面トップは作らず、ログイン後は配送一覧へ直接遷移する。
- 色はニュートラルを基調にし、リスク表示のみ意味色を使う。
- 文言は日本語を基本とする。

### 24.16 データ保持・削除

- MVPでは配送データと通知ログの自動削除は行わない。
- 契約終了時の削除は運用手順で手動対応する。
- 個別配送の物理削除依頼もMVPでは管理者がDB上で手動対応する。
- 将来的には組織単位のエクスポートと削除機能を追加する。

### 24.17 テスト優先順位

MVP初期実装では以下を優先してテストする。

1. 組織をまたいで配送データを閲覧・更新できないこと
2. 公開トークンが不正または期限切れの場合に回答できないこと
3. 顧客回答後に配送ステータスとリスクが正しく更新されること
4. CSVインポートで正常行とエラー行を分けて処理できること
5. 通知送信失敗時にログが残り、配送ステータスが不正に進まないこと
