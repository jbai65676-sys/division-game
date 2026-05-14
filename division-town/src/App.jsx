import { useState, useEffect } from "react";

export default function App() {
  const [question, setQuestion] = useState({
    a: 12,
    b: 3,
    answer: 4,
  });

  const [input, setInput] = useState("");
  const [message, setMessage] = useState("");

  const [coins, setCoins] = useState(0);
  const [combo, setCombo] = useState(0);
  const [level, setLevel] = useState(1);

  const [buildings, setBuildings] = useState([]);

  const buildingList = [
    { coin: 30, name: "🏠 小さな家" },
    { coin: 60, name: "🌳 公園" },
    { coin: 100, name: "🏫 学校" },
    { coin: 150, name: "🏰 お城" },
  ];

  // 問題生成
  function generateQuestion() {
    let divisor;
    let quotient;

    if (level === 1) {
      divisor = Math.floor(Math.random() * 4) + 2;
      quotient = Math.floor(Math.random() * 5) + 1;
    } else if (level === 2) {
      divisor = Math.floor(Math.random() * 7) + 2;
      quotient = Math.floor(Math.random() * 7) + 1;
    } else {
      divisor = Math.floor(Math.random() * 8) + 2;
      quotient = Math.floor(Math.random() * 9) + 1;
    }

    setQuestion({
      a: divisor * quotient,
      b: divisor,
      answer: quotient,
    });
  }

  useEffect(() => {
    generateQuestion();
  }, [level]);

  // 答え合わせ
  function checkAnswer() {
    if (Number(input) === question.answer) {
      const newCoins = coins + 10;
      const newCombo = combo + 1;

      setCoins(newCoins);
      setCombo(newCombo);

      // レベルアップ
      if (newCombo >= 5 && level < 3) {
        setLevel(level + 1);
        setCombo(0);
        setMessage("🎉 レベルアップ！");
      } else {
        setMessage("⭕ せいかい！");
      }

      // 建物追加
      buildingList.forEach((b) => {
        if (newCoins >= b.coin && !buildings.includes(b.name)) {
          setBuildings((prev) => [...prev, b.name]);
        }
      });

      setInput("");
      generateQuestion();

    } else {
      setMessage("❌ ちがうよ！");
      setCombo(0);
    }
  }

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "sans-serif",
        backgroundColor: "#dff6ff",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "20px",
        }}
      >
        <h1 style={{ textAlign: "center", fontSize: "40px" }}>
          わりざんタウン
        </h1>

        {/* ステータス */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginTop: "20px",
            marginBottom: "20px",
          }}
        >
          <div>
            <h2>🪙 コイン</h2>
            <p>{coins}</p>
          </div>

          <div>
            <h2>🔥 コンボ</h2>
            <p>{combo}</p>
          </div>

          <div>
            <h2>⭐ レベル</h2>
            <p>{level}</p>
          </div>
        </div>

        {/* 問題 */}
        <div
          style={{
            backgroundColor: "#f3d9ff",
            padding: "30px",
            borderRadius: "20px",
            textAlign: "center",
          }}
        >
          <h2>もんだい</h2>

          <div
            style={{
              fontSize: "50px",
              marginTop: "20px",
              marginBottom: "20px",
            }}
          >
            {question.a} ÷ {question.b} = ?
          </div>

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="number"
            style={{
              fontSize: "30px",
              width: "120px",
              textAlign: "center",
            }}
          />

          <br />
          <br />

          <button
            onClick={checkAnswer}
            style={{
              fontSize: "25px",
              padding: "10px 20px",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            こたえる
          </button>

          <p style={{ fontSize: "30px" }}>
            {message}
          </p>
        </div>

        {/* 街 */}
        <div
          style={{
            marginTop: "30px",
            backgroundColor: "#ffe8cc",
            padding: "20px",
            borderRadius: "20px",
          }}
        >
          <h2>🏘️ まちのようす</h2>

          {buildings.length === 0 ? (
            <p>まだなにもありません</p>
          ) : (
            <div style={{ fontSize: "40px" }}>
              {buildings.map((b, index) => (
                <span key={index} style={{ marginRight: "15px" }}>
                  {b}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* 説明 */}
        <div
          style={{
            marginTop: "30px",
            backgroundColor: "#f1f3f5",
            padding: "20px",
            borderRadius: "20px",
          }}
        >
          <h2>📚 あそびかた</h2>

          <ul>
            <li>わりざんをとこう！</li>
            <li>せいかいするとコインがもらえる！</li>
            <li>5回れんぞくでレベルアップ！</li>
            <li>まちをはってんさせよう！</li>
          </ul>
        </div>
      </div>
    </div>
  );
}