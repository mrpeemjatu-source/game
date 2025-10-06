import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const questions = [
  {
    type: 'mcq',
    question: 'AI ย่อมาจากอะไร? 🤖',
    options: ['Artificial Intelligence', 'Automatic Internet', 'Advanced Interface', 'Auto Input'],
    answer: 'Artificial Intelligence'
  },
  {
    type: 'tf',
    question: 'AI สามารถเรียนรู้จากข้อมูลได้จริงหรือไม่? 📚',
    answer: 'True'
  },
  {
    type: 'mcq',
    question: 'เทคโนโลยีใดเป็นพื้นฐานของ AI ด้านการรู้จำภาพ? 🖼️',
    options: ['NLP', 'Computer Vision', 'Blockchain', 'Data Mining'],
    answer: 'Computer Vision'
  },
  {
    type: 'tf',
    question: 'AI ใช้เฉพาะในหุ่นยนต์เท่านั้น 🤖',
    answer: 'False'
  },
  {
    type: 'mcq',
    question: 'ChatGPT เป็นตัวอย่างของ AI ประเภทใด? 💬',
    options: ['Generative AI', 'Reactive AI', 'Narrow AI', 'Super AI'],
    answer: 'Generative AI'
  }
];

export default function AIQuizGame() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleAnswer = (selected) => {
    const q = questions[current];
    const correct = (q.type === 'tf' ? selected : selected === q.answer);

    if (correct) {
      setScore(score + 1);
      setFeedback('เก่งมาก! 🎉');
      new Audio('https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg').play();
    } else {
      setFeedback(`ใกล้ถูกแล้วนะ ✨ คำตอบที่ถูกคือ: ${q.answer}`);
      new Audio('https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg').play();
    }

    setTimeout(() => {
      if (current + 1 < questions.length) {
        setCurrent(current + 1);
        setFeedback('');
      } else {
        setFinished(true);
        new Audio('https://actions.google.com/sounds/v1/cartoon/slide_whistle_to_drum_hit.ogg').play();
      }
    }, 1500);
  };

  const restartGame = () => {
    setCurrent(0);
    setScore(0);
    setFeedback('');
    setFinished(false);
  };

  const medal = score === 5 ? '🥇 เยี่ยมที่สุด!' : score >= 3 ? '🥈 สุดยอดเลย!' : '🥉 สู้ต่อไปนะ!';

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 p-6">
      <motion.h1 initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ duration: 0.5 }} className="text-3xl font-bold text-pink-600 mb-6">
        🎮 เกมตอบคำถาม AI 🌸✨
      </motion.h1>

      <Card className="w-full max-w-md shadow-lg rounded-2xl bg-white/70 backdrop-blur-md">
        <CardContent className="p-6 text-center">
          {!finished ? (
            <>
              <h2 className="text-lg font-semibold text-purple-700 mb-4">{questions[current].question}</h2>

              {questions[current].type === 'mcq' ? (
                <div className="grid gap-3">
                  {questions[current].options.map((opt, i) => (
                    <Button key={i} onClick={() => handleAnswer(opt)} className="bg-pink-200 hover:bg-pink-300 text-purple-800">
                      {opt}
                    </Button>
                  ))}
                </div>
              ) : (
                <div className="flex justify-center gap-4">
                  <Button onClick={() => handleAnswer('True')} className="bg-green-200 hover:bg-green-300 text-green-800">ถูก ✅</Button>
                  <Button onClick={() => handleAnswer('False')} className="bg-red-200 hover:bg-red-300 text-red-800">ผิด ❌</Button>
                </div>
              )}

              {feedback && <p className="mt-4 text-lg text-pink-600 animate-bounce">{feedback}</p>}
            </>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
              <h2 className="text-2xl font-bold text-purple-700 mb-2">จบเกมแล้ว! 🎉</h2>
              <p className="text-lg text-pink-600 mb-4">คุณได้คะแนน {score} / {questions.length}</p>
              <p className="text-xl mb-6">{medal}</p>
              <Button onClick={restartGame} className="bg-purple-300 hover:bg-purple-400 text-white">🔄 เล่นใหม่อีกครั้ง</Button>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
