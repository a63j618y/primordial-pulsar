"use client";

import { useEffect, useState } from "react";
import { Search, Send, FileText, Calendar, MoreVertical, Paperclip } from "lucide-react";
import { getMessages, type Conversation } from "@/lib/api";

export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selected, setSelected] = useState<Conversation | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getMessages()
      .then(res => {
        setConversations(res.data);
        setSelected(res.data[0] ?? null);
      })
      .catch((e) => setError(e.message))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden">
      <div className="p-4 sm:px-8 border-b border-white/10 shrink-0">
        <h1 className="text-xl font-bold">メッセージ</h1>
      </div>

      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* 左側：チャットリスト */}
        <div className="w-full sm:w-1/3 max-w-sm border-r border-white/10 flex flex-col bg-zinc-950/50">
          <div className="p-4 shrink-0 border-b border-white/5">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input type="text" placeholder="メッセージ・候補者を検索" className="w-full pl-9 pr-4 py-2 bg-black border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-purple-500 transition-colors" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto w-full no-scrollbar">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin w-6 h-6 border-4 border-purple-500 border-t-transparent rounded-full" />
              </div>
            ) : error ? (
              <div className="p-4 text-rose-400 text-sm">{error}</div>
            ) : (
              conversations.map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => setSelected(conv)}
                  className={`p-4 border-b border-white/5 cursor-pointer transition-colors flex gap-3 ${selected?.id === conv.id ? "bg-white/10 border-l-2 border-l-purple-500" : "hover:bg-white/5 border-l-2 border-l-transparent"}`}
                >
                  <div className="w-10 h-10 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center font-bold text-sm shrink-0">
                    {conv.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-bold text-sm text-white truncate">{conv.name}</h3>
                      <span className="text-xs text-zinc-500 shrink-0">{conv.time}</span>
                    </div>
                    <p className="text-[10px] text-zinc-400 mb-1 truncate">{conv.role}</p>
                    <p className={`text-xs truncate ${conv.unread > 0 ? "text-white font-medium" : "text-zinc-500"}`}>{conv.lastMsg}</p>
                  </div>
                  {conv.unread > 0 && (
                    <div className="w-5 h-5 rounded-full bg-rose-500 flex items-center justify-center text-[10px] font-bold text-white shrink-0 self-center">
                      {conv.unread}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* 右側：メッセージ詳細 */}
        <div className="hidden sm:flex flex-1 flex-col bg-black">
          {selected ? (
            <>
              <div className="p-4 border-b border-white/10 flex justify-between items-center shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center font-bold">{selected.name[0]}</div>
                  <div>
                    <h2 className="font-bold text-lg leading-tight">{selected.name}</h2>
                    <p className="text-xs text-zinc-400">{selected.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors"><FileText className="w-5 h-5" /></button>
                  <button className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors"><Calendar className="w-5 h-5" /></button>
                  <button className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors"><MoreVertical className="w-5 h-5" /></button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="flex justify-center">
                  <span className="text-xs text-zinc-500 bg-zinc-900 px-3 py-1 rounded-full border border-white/5">今日</span>
                </div>
                {selected.messages.map((msg) => (
                  <div key={msg.id} className={`flex gap-4 max-w-2xl ${msg.from === "employer" ? "ml-auto flex-row-reverse" : ""}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${msg.from === "employer" ? "rounded bg-gradient-to-br from-indigo-500 to-purple-600" : "bg-zinc-800 border border-white/10"}`}>
                      {msg.from === "employer" ? "T" : selected.name[0]}
                    </div>
                    <div className={`rounded-2xl p-4 text-sm shadow-lg ${msg.from === "employer" ? "bg-purple-600 text-white rounded-tr-none shadow-purple-900/20" : "bg-zinc-900 border border-white/10 text-zinc-300 rounded-tl-none"}`}>
                      {msg.text.split("\n").map((line, i) => <p key={i} className={i > 0 ? "mt-2" : ""}>{line}</p>)}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-white/10 bg-zinc-950 shrink-0">
                <div className="flex items-end gap-2 bg-black border border-white/10 rounded-xl p-2 focus-within:border-purple-500 transition-colors">
                  <button className="p-2 text-zinc-500 hover:text-white transition-colors"><Paperclip className="w-5 h-5" /></button>
                  <textarea placeholder="メッセージを入力してEnterで送信..." className="flex-1 bg-transparent resize-none outline-none text-sm text-white max-h-32 min-h-10 py-2.5" rows={1} />
                  <button className="p-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors shadow-lg shadow-purple-900/20">
                    <Send className="w-4 h-4 ml-0.5" />
                  </button>
                </div>
                <p className="text-[10px] text-zinc-500 mt-2 ml-1 text-center sm:text-left">Enterキーで送信、Shift+Enterで改行</p>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-zinc-500 text-sm">会話を選択してください</div>
          )}
        </div>
      </div>
    </div>
  );
}
