import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import QuizControls from "./QuizControls";
import { setAnswer } from "@/redux/features/quizSlice";

const Question = () => {
  const { questions, currentQuestionIndex, userAnswer } = useAppSelector(
    (state) => state.quiz
  );
  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = userAnswer[currentQuestionIndex];
  const dispatch = useAppDispatch();

  const handleAnswerChange = (ans: string) => {
    dispatch(
      setAnswer({
        questionIndex: currentQuestionIndex,
        answer: ans,
      })
    );
    console.log(ans);
  };
  return (
    <div className="flex justify-center">
      {questions.length ? (
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>{currentQuestion.question}</CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              {currentQuestion?.options.map((option, index) => (
                <Button
                  onClick={() => handleAnswerChange(option)}
                  variant={option === currentAnswer ? "default" : "outline"}
                  className="w-full mt-3"
                  size={"lg"}
                  key={index}
                >
                  {option}
                </Button>
              ))}
            </div>
            <QuizControls />
          </CardContent>
        </Card>
      ):("")}
    </div>
  );
};

export default Question;
