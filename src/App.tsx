import { useState } from "react";

const ANSWERS: Record<string, string> = {
  b1: "불",
  b2: "기화",
  b3: "융해",
  b4: "응고",
  b5: "물",
  b6: "액체",
  b7: "흐르는",
  b8: "모양",
  b9: "공기",
  b10: "온도",
  b11: "부피",
  b12: "부력",
  b13: "융해",
  b14: "유리",
  b15: "기화",
  b16: "증발",
  b17: "액화",
};

function Blank({
  id,
  color = "orange",
  answers,
  onChange,
  showAnswer,
}: {
  id: string;
  color?: "orange" | "blue" | "green";
  answers: Record<string, string>;
  onChange: (id: string, val: string) => void;
  showAnswer: boolean;
}) {
  const colorMap = {
    orange: "border-orange-400 text-orange-600 focus:ring-orange-200",
    blue: "border-blue-400  text-blue-600  focus:ring-blue-200",
    green: "border-green-500 text-green-700 focus:ring-green-200",
  };
  const correct = answers[id] === ANSWERS[id];

  return (
    <span
      className="inline-flex flex-col items-center mx-1 align-bottom"
      style={{ minWidth: 64 }}
    >
      <input
        type="text"
        value={answers[id] || ""}
        onChange={(e) => onChange(id, e.target.value)}
        placeholder="　"
        className={`w-16 text-center text-sm font-bold border-0 border-b-2 bg-transparent outline-none pb-0.5
          ${
            showAnswer
              ? correct
                ? "border-green-500 text-green-600"
                : "border-red-400 text-red-500"
              : colorMap[color]
          }`}
      />
      {showAnswer && !correct && (
        <span className="text-xs text-green-600 font-bold mt-0.5">
          {ANSWERS[id]}
        </span>
      )}
    </span>
  );
}

function SceneCard({
  emoji,
  title,
  gradient,
  border,
  children,
}: {
  emoji: string;
  title: string;
  gradient: string;
  border: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`rounded-2xl border-2 ${border} overflow-hidden mb-5`}>
      <div
        className={`${gradient} px-5 py-2.5 text-white font-black text-sm flex items-center gap-2`}
      >
        {emoji} {title}
      </div>
      <div className="bg-gray-50 p-5 text-sm leading-loose text-gray-700 space-y-2">
        {children}
      </div>
    </div>
  );
}

function HighlightBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-yellow-50 border-2 border-dashed border-yellow-300 rounded-xl px-4 py-3 text-sm text-yellow-900 leading-loose">
      {children}
    </div>
  );
}

export default function App() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showAnswer, setShowAnswer] = useState(false);
  const [q1, setQ1] = useState("");
  const [q2, setQ2] = useState("");
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (id: string, val: string) =>
    setAnswers((prev) => ({ ...prev, [id]: val }));

  const score = Object.keys(ANSWERS).filter(
    (k) => answers[k] === ANSWERS[k]
  ).length;
  const total = Object.keys(ANSWERS).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-50 to-blue-100 py-8 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* HEADER */}
        <div className="bg-gradient-to-r from-orange-400 via-yellow-300 to-blue-400 px-8 py-7 text-center relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-10 select-none pointer-events-none gap-4">
            🔥💧🌬️🪨
          </div>
          <div className="inline-block bg-white/30 border border-white/50 rounded-full px-4 py-1 text-xs text-white font-bold tracking-widest mb-3">
            🧪 대단원 Ⅰ. 물질의 구성
          </div>
          <h1 className="text-2xl font-black text-white drop-shadow mb-1">
            🔥💧 엘리멘탈 속 과학 이야기
          </h1>
          <p className="text-white/90 text-sm">영화 속에서 원소를 찾아봐요!</p>
          <div className="flex justify-center gap-4 mt-4 flex-wrap">
            {(
              [
                ["학번", studentId, setStudentId],
                ["이름", name, setName],
              ] as const
            ).map(([label, val, setter]) => (
              <div
                key={label}
                className="bg-white/25 border border-white/40 rounded-xl px-4 py-2 flex items-center gap-2"
              >
                <span className="text-white text-xs font-semibold">
                  {label}
                </span>
                <input
                  value={val}
                  onChange={(e) => setter(e.target.value)}
                  placeholder="입력하세요"
                  className="bg-transparent border-b border-white/60 text-white text-sm w-24 text-center outline-none placeholder:text-white/50 font-medium"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 space-y-5">
          {/* GOAL */}
          <div className="bg-yellow-50 border-2 border-yellow-300 rounded-2xl px-5 py-4 flex items-start gap-3">
            <span className="text-2xl">🎯</span>
            <p className="text-sm font-bold text-yellow-800 leading-relaxed">
              학습 목표 | 영화 <strong>'엘리멘탈'</strong> 속에서{" "}
              <strong>원소</strong>를 찾고, 물질의 <strong>상태 변화</strong>를
              설명할 수 있다.
            </p>
          </div>

          {/* INTRO */}
          <div className="bg-blue-50 border-l-4 border-blue-400 rounded-r-2xl px-5 py-4 text-sm text-blue-800 leading-loose">
            🎬 물🌊, 불🔥, 공기🌬️, 흙🪨 4개의 원소들이 살고 있는{" "}
            <strong>'엘리멘트 시티'</strong>
            <br />
            재치 있고 불처럼 열정 넘치는{" "}
            <span className="font-bold text-orange-500">🔥 앰버</span>는 어느 날
            우연히,
            <br />
            유쾌하고 감성적이며 물 흐르듯 사는{" "}
            <span className="font-bold text-blue-500">💧 웨이드</span>를 만나
            <br />
            특별한 우정을 쌓으며 새로운 경험을 하게 되는데...🌟
          </div>

          {/* SCENE 1 */}
          <SceneCard
            emoji="🔥"
            title="장면 1 — 앰버의 분노"
            gradient="bg-gradient-to-r from-orange-400 to-yellow-400"
            border="border-orange-300"
          >
            <p>
              <Blank
                id="b1"
                color="orange"
                answers={answers}
                onChange={handleChange}
                showAnswer={showAnswer}
              />{" "}
              원소인 버니와 신더, 그의 딸 앰버의 가게 🏪{" "}
              <strong>'파이어 플레이스'</strong>
            </p>
            <p>
              가게에 들어와 장난치던 물 원소들은 앰버가 화를 내자 수증기로
              <Blank
                id="b2"
                color="orange"
                answers={answers}
                onChange={handleChange}
                showAnswer={showAnswer}
              />
              한다. 💨
            </p>
            <p>
              앰버는 진열대의 깨진 유리를 먹어 액체로
              <Blank
                id="b3"
                color="orange"
                answers={answers}
                onChange={handleChange}
                showAnswer={showAnswer}
              />
              시키고, 다시 고체로
              <Blank
                id="b4"
                color="orange"
                answers={answers}
                onChange={handleChange}
                showAnswer={showAnswer}
              />
              시켜 복구한다. ✨
            </p>
          </SceneCard>

          {/* SCENE 2 */}
          <SceneCard
            emoji="💧"
            title="장면 2 — 웨이드의 등장"
            gradient="bg-gradient-to-r from-blue-400 to-cyan-400"
            border="border-blue-300"
          >
            <p>
              배수관이 터지고, 물이 차오른 지하실에서 등장한
              <Blank
                id="b5"
                color="blue"
                answers={answers}
                onChange={handleChange}
                showAnswer={showAnswer}
              />{" "}
              원소 웨이드는 폐업을 통보한다! 😱
            </p>
            <p>앰버가 앞길을 가로막아도 웨이드는 자유롭게 나아간다.</p>
            <HighlightBox>
              ➡️ 왜냐하면?
              <Blank
                id="b6"
                color="blue"
                answers={answers}
                onChange={handleChange}
                showAnswer={showAnswer}
              />
              인 물은
              <Blank
                id="b7"
                color="blue"
                answers={answers}
                onChange={handleChange}
                showAnswer={showAnswer}
              />{" "}
              성질이 있고, 담는 그릇에 따라
              <Blank
                id="b8"
                color="blue"
                answers={answers}
                onChange={handleChange}
                showAnswer={showAnswer}
              />
              이 달라지기 때문이에요! 🫙
            </HighlightBox>
          </SceneCard>

          {/* SCENE 3 */}
          <SceneCard
            emoji="🌈"
            title="장면 3 — 앰버와 웨이드"
            gradient="bg-gradient-to-r from-green-400 to-teal-400"
            border="border-green-300"
          >
            <p>
              신고를 철회하기 위해
              <Blank
                id="b9"
                color="green"
                answers={answers}
                onChange={handleChange}
                showAnswer={showAnswer}
              />{" "}
              원소인 상사 게일을 찾아 에어 볼 경기장으로! 🎈
            </p>
            <HighlightBox>
              🎈 열기구가 올라간 이유? 기체의
              <Blank
                id="b10"
                color="green"
                answers={answers}
                onChange={handleChange}
                showAnswer={showAnswer}
              />
              를 높이면
              <Blank
                id="b11"
                color="green"
                answers={answers}
                onChange={handleChange}
                showAnswer={showAnswer}
              />
              가 커져서
              <Blank
                id="b12"
                color="green"
                answers={answers}
                onChange={handleChange}
                showAnswer={showAnswer}
              />
              이 커지기 때문!
              <span className="ml-1 text-xs text-gray-400">
                (중력 / 마찰력 / 부력 중 선택)
              </span>
            </HighlightBox>
            <p>
              🏖️ 해변에서 모래는
              <Blank
                id="b13"
                color="green"
                answers={answers}
                onChange={handleChange}
                showAnswer={showAnswer}
              />
              되어
              <Blank
                id="b14"
                color="green"
                answers={answers}
                onChange={handleChange}
                showAnswer={showAnswer}
              />
              로 변한다.
            </p>
            <p>
              🤝 두 사람이 손을 잡자 뜨거운 열로
              <Blank
                id="b15"
                color="green"
                answers={answers}
                onChange={handleChange}
                showAnswer={showAnswer}
              />
              된 증기만 만들어진다.
            </p>
            <p>
              💨 밀폐된 가게에서 온도가 오르자 웨이드가
              <Blank
                id="b16"
                color="green"
                answers={answers}
                onChange={handleChange}
                showAnswer={showAnswer}
              />
              하여 사라진다...
            </p>
            <p>
              😊 앰버는 증기 상태의 웨이드를
              <Blank
                id="b17"
                color="green"
                answers={answers}
                onChange={handleChange}
                showAnswer={showAnswer}
              />
              시켜 다시 물로 만든다! 🎉
            </p>
          </SceneCard>

          {/* Q SECTION */}
          <div>
            <div className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-3 flex items-center gap-2">
              💬 생각해봐요
              <span className="flex-1 h-px bg-gradient-to-r from-gray-200 to-transparent" />
            </div>
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-5 mb-4">
              <div className="text-xs font-black text-red-500 tracking-wide mb-2">
                🔴 Q1. 나의 생각
              </div>
              <p className="text-sm font-semibold text-gray-700 mb-3">
                엘리멘탈 시티에서 불 원소들이 차별받는 이유는 무엇일까요? 차별은
                정당화될 수 있을까요? 🔥
              </p>
              <textarea
                value={q1}
                onChange={(e) => setQ1(e.target.value)}
                rows={3}
                placeholder="여기에 자유롭게 써봐요 ✏️"
                className="w-full text-sm border border-red-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-red-300 resize-none bg-white placeholder:text-gray-300"
              />
            </div>
            <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-5">
              <div className="text-xs font-black text-blue-500 tracking-wide mb-2">
                🔵 Q2. 나는 누구와 더 비슷한가요?
              </div>
              <p className="text-sm font-semibold text-gray-700 mb-3">
                성격도 모습도 다른 앰버와 웨이드, 나는 누구와 더 비슷한가요? 그
                이유는? 💭
              </p>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="bg-orange-100 border border-orange-300 rounded-full px-3 py-1 text-xs font-bold text-orange-600">
                  🔥 앰버 — 열정적, 직선적
                </span>
                <span className="bg-blue-100 border border-blue-300 rounded-full px-3 py-1 text-xs font-bold text-blue-600">
                  💧 웨이드 — 감성적, 유연한
                </span>
                <span className="bg-purple-100 border border-purple-300 rounded-full px-3 py-1 text-xs font-bold text-purple-600">
                  ⭐ 나는?
                </span>
              </div>
              <textarea
                value={q2}
                onChange={(e) => setQ2(e.target.value)}
                rows={3}
                placeholder="여기에 자유롭게 써봐요 ✏️"
                className="w-full text-sm border border-blue-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-300 resize-none bg-white placeholder:text-gray-300"
              />
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-col items-center gap-3 pt-2">
            <div className="flex gap-3 flex-wrap justify-center">
              <button
                onClick={() => setShowAnswer((v) => !v)}
                className="px-5 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-white font-bold text-sm shadow transition"
              >
                {showAnswer ? "🙈 정답 숨기기" : "✅ 정답 확인하기"}
              </button>
              <button
                onClick={() => setSubmitted(true)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-400 to-pink-400 text-white font-bold text-sm shadow transition hover:brightness-105"
              >
                🚀 제출하기
              </button>
            </div>

            {showAnswer && (
              <div className="bg-green-50 border-2 border-green-300 rounded-2xl px-6 py-3 text-center">
                <p className="text-lg font-black text-green-700">
                  🎉 {score} / {total} 정답!
                </p>
                <p className="text-xs text-green-500 mt-1">
                  {score === total
                    ? "완벽해요! 🌟"
                    : "틀린 빈칸을 다시 확인해봐요 💪"}
                </p>
              </div>
            )}

            {submitted && (
              <div className="bg-purple-50 border-2 border-purple-300 rounded-2xl px-6 py-4 text-center w-full">
                <p className="text-base font-black text-purple-700">
                  📬 제출 완료!
                </p>
                <p className="text-xs text-purple-400 mt-1">
                  {name || "학생"}님의 답변이 저장되었어요. 수고했어요! 🎊
                </p>
              </div>
            )}
          </div>
        </div>

        {/* FOOTER */}
        <div className="bg-gray-50 border-t border-gray-100 px-6 py-3 flex justify-between text-xs text-gray-400">
          <span>📚 중학교 과학 2학년 — 물질의 구성</span>
          <span>🎬 Elemental (2023) 기반 활동지</span>
        </div>
      </div>
    </div>
  );
}
