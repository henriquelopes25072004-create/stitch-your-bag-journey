import { useCallback, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { AnalysisScreen } from "@/components/croche/AnalysisScreen";
import { LandingScreen } from "@/components/croche/LandingScreen";
import { QuizScreen } from "@/components/croche/QuizScreen";
import { TrainingPreviewScreen } from "@/components/croche/TrainingPreviewScreen";
import { SocialProofScreen } from "@/components/croche/SocialProofScreen";
import {
  questionOrder,
  quizQuestions,
  type OptionId,
  type QuestionId,
  type QuizAnswers,
} from "@/lib/quiz";

const metaPixelId = "1018255581167680";

// Load once per document, independently of the quiz's screen transitions.
const metaPixelScript = `
  !function(f,b,e,v,n,t,s){
    if(f.fbq)return;
    n=f.fbq=function(){
      n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)
    };
    if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];
    t=b.createElement(e);t.async=!0;t.src=v;
    s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s);
    n('init', '${metaPixelId}');
    n('track', 'PageView');
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
`;

export const Route = createFileRoute("/")({
  head: () => ({
    scripts: [{ id: "meta-pixel", children: metaPixelScript }],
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

type Screen = "landing" | "quiz" | "social-proof" | "training-preview" | "analysis";

function Index() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [screen, currentQuestion]);

  const finishAnalysis = useCallback(() => setScreen("training-preview"), []);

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
    <div
      key={screen}
      className={screen === "training-preview" ? undefined : "animate-screen-enter"}
    >
      <noscript>
        <img
          alt=""
          width="1"
          height="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`}
        />
      </noscript>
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
      {screen === "social-proof" && <SocialProofScreen onContinue={() => setScreen("analysis")} />}
      {screen === "training-preview" && <TrainingPreviewScreen answers={answers} />}
      {screen === "analysis" && <AnalysisScreen onComplete={finishAnalysis} />}
    </div>
  );
}
