import { NextResponse } from "next/server";

const conversations = [
  {
    id: 1,
    name: "山田 太郎",
    role: "シニアフロントエンドエンジニア",
    lastMsg: "はい、本日の14時からよろしくお願いいたします。",
    time: "10:30",
    unread: 0,
    messages: [
      { id: 1, from: "candidate", text: "初めまして、山田太郎と申します。御社のフロントエンドエンジニアのポジションに興味があり、応募させていただきました。ReactとTypeScriptを用いたSaaS開発の経験が5年あります。ぜひ一度面談の機会をいただけますと幸いです。よろしくお願いいたします。", time: "09:00" },
      { id: 2, from: "employer", text: "山田様、ご応募ありがとうございます！TechNexusの採用担当です。ご経歴を拝見し、当社の求めているスキルセットと非常にマッチしていると感じました。ぜひカジュアル面談を設定させてください。以下のリンクからご都合の良い日程を選択していただけますでしょうか？\nhttps://cal.example.com/technexus/casual", time: "09:45" },
      { id: 3, from: "candidate", text: "ご連絡ありがとうございます。日程を入力いたしました。はい、本日の14時からよろしくお願いいたします。", time: "10:30" },
    ],
  },
  {
    id: 2,
    name: "佐藤 美咲",
    role: "UI/UXデザイナー",
    lastMsg: "ポートフォリオを更新しましたのでご確認ください。",
    time: "昨日",
    unread: 1,
    messages: [
      { id: 1, from: "employer", text: "佐藤様、応募いただきありがとうございます。書類選考を通過されましたのでご連絡いたします。", time: "昨日 14:00" },
      { id: 2, from: "candidate", text: "ありがとうございます！ポートフォリオを更新しましたのでご確認ください。https://portfolio.example.com/sato", time: "昨日 15:30" },
    ],
  },
  {
    id: 3,
    name: "鈴木 一郎",
    role: "バックエンドエンジニア",
    lastMsg: "面接の日程調整について、いくつか候補をいただけますと幸いです。",
    time: "月曜日",
    unread: 2,
    messages: [
      { id: 1, from: "candidate", text: "鈴木一郎と申します。バックエンドエンジニアとして応募させていただきました。よろしくお願いいたします。", time: "月曜日 10:00" },
      { id: 2, from: "candidate", text: "面接の日程調整について、いくつか候補をいただけますと幸いです。", time: "月曜日 10:05" },
    ],
  },
];

export async function GET() {
  return NextResponse.json({ data: conversations });
}
