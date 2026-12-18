import { useCallback, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { AnalysisScreen } from "@/components/croche/AnalysisScreen";
import { LandingScreen } from "@/components/croche/LandingScreen";
import { QuizScreen } from "@/components/croche/QuizScreen";
import { ResultScreen } from "@/components/croche/ResultScreen";
import { TrainingPreviewScreen } from "@/components/croche/TrainingPreviewScreen";
import { SocialProofScreen } from "@/components/croche/SocialProofScreen";
import {
  questionOrder,
  quizQuestions,
  type OptionId,
  type QuestionId,
  type QuizAnswers,
} from "@/lib/quiz";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fio & Forma | Plano Personalizado de Bolsas de Crochê" },
      {
        name: "description",
        content:
          "Responda 10 perguntas e descubra um plano personalizado para criar bolsas de crochê com acabamento profissional, no seu ritmo.",
      },
      { property: "og:title", content: "Fio & Forma | Plano Personalizado de Bolsas de Crochê" },
      {
        property: "og:description",
        content:
          "Descubra seu estilo, ritmo ideal e o passo a passo para criar bolsas de crochê, mesmo começando do zero.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Screen = "landing" | "quiz" | "social-proof" | "training-preview" | "analysis" | "result";

function Index() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [screen, currentQuestion]);

  const finishAnalysis = useCallback(() => setScreen("result"), []);

  function startQuiz() {
    setScreen("quiz");
  }

  function answerQuestion(questionId: QuestionId, optionId: OptionId) {
    setAnswers((previous) => ({ ...previous, [questionId]: optionId }));

    if (currentQuestion === quizQuestions.length - 1) {
      setScreen("social-proof");
      return;
    }

    setCurrentQuestion((question) => question + 1);
  }

  function goBack() {
    if (currentQuestion === 0) {
      setScreen("landing");
      return;
    }

    setCurrentQuestion((question) => question - 1);
  }

  const question = quizQuestions[currentQuestion];

  return (
    <div key={screen} className="animate-screen-enter">
      {screen === "landing" && <LandingScreen onStart={startQuiz} />}
      {screen === "quiz" && question && (
        <QuizScreen
          key={question.id}
          question={question}
          questionIndex={currentQuestion}
          totalQuestions={questionOrder.length}
          onAnswer={answerQuestion}
          onBack={goBack}
        />
      )}
      {screen === "social-proof" && <SocialProofScreen onContinue={() => setScreen("training-preview")} />}
      {screen === "training-preview" && <TrainingPreviewScreen onContinue={() => setScreen("analysis")} />}
      {screen === "analysis" && <AnalysisScreen onComplete={finishAnalysis} />}
      {screen === "result" && <ResultScreen answers={answers} />}
    </div>
  );
}
