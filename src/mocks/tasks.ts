import type { Task } from '../types';

export const initialTasks: Task[] = [
  {
    id: 1,
    title: 'トップ画面のヒーロー文言を更新',
    status: 'todo',
    assignee: 'Aki',
    dueDate: '2026-03-20',
    description: 'マーケティング訴求に合わせてファーストビューを更新する。',
  },
  {
    id: 2,
    title: 'ログインフォームのエラー表示確認',
    status: 'doing',
    assignee: 'Mina',
    dueDate: '2026-03-28',
    description: 'バリデーション文言の統一と表示崩れのチェック。',
  },
  {
    id: 3,
    title: '通知設定モーダルの見た目調整',
    status: 'done',
    assignee: 'Ken',
    dueDate: '2026-03-15',
    description: '余白とトグル位置をデザインに合わせる。',
  },
  {
    id: 4,
    title: 'メンバー招待導線の改善',
    status: 'todo',
    assignee: 'Sara',
    dueDate: '2026-04-02',
    description: '一覧画面から招待できるショートカットを追加する。',
  },
  {
    id: 5,
    title: 'ダッシュボードの指標カード修正',
    status: 'doing',
    assignee: 'Ryo',
    dueDate: '2026-03-10',
    description: '指標カードのラベルを調整し、並び順を見直す。',
  },
];
