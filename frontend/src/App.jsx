import { useState, useEffect } from "react";
import { useStore } from "./store/useStore";
import { TopNav, TabBar } from "./components/UI";
import Learn from "./pages/Learn";
import Chat from "./pages/Chat";
import Call from "./pages/Call";
import Quiz from "./pages/Quiz";
import Vocab from "./pages/Vocab";
import Progress from "./pages/Progress";

export default function App() {
  const { xp, streak, level, checkStreak } = useStore();
  const [tab, setTab] = useState("learn");
  const [chatMsg, setChatMsg] = useState(null);
  const [goToCall, setGoToCall] = useState(false);

  useEffect(() => { checkStreak(); }, []);

  // Navigate to chat with a prefilled message
  function handlePractice(msg, callMode = false) {
    if (callMode) {
      setTab("call");
    } else {
      setChatMsg(msg);
      setTab("chat");
    }
  }

  function handleTabChange(newTab) {
    setTab(newTab);
    if (newTab !== "chat") setChatMsg(null);
  }

  const pages = {
    learn: <Learn onPractice={handlePractice} />,
    chat: <Chat initialMessage={chatMsg} />,
    call: <Call />,
    quiz: <Quiz />,
    vocab: <Vocab />,
    progress: <Progress />,
  };

  return (
    <div className="flex flex-col min-h-screen bg-bg">
      <TopNav xp={xp} streak={streak} level={level} />
      <TabBar active={tab} onChange={handleTabChange} />
      <main className="flex-1">
        {pages[tab]}
      </main>
    </div>
  );
}
