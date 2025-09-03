import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useAppSelector } from "@/redux/hooks";

const getPerformance = (percentage: number) => {
  if (percentage >= 90) {
    return { rating: "Excellent", color: "bg-green-800" };
  } else if (percentage >= 50) {
    return { rating: "Good", color: "bg-yellow-500" };
  } else if (percentage >= 30) {
    return { rating: "Needs Improvement", color: "bg-orange-500" };
  } else {
    return { rating: "Poor", color: "bg-red-500" };
  }
};

const QuizSummary = () => {
  const { questions, userAnswer } = useAppSelector((state) => state.quiz);

  const correctAnswerCount = questions.reduce((count, questions, idx) => {
    return questions.correctAnswer === userAnswer[idx] ? count + 1 : count;
  }, 0);

  const incorrectAnswerCount = questions.length - correctAnswerCount;

  const correctAnswerPercentage = parseFloat(
    ((correctAnswerCount / questions.length) * 100).toFixed(2)
  );

   const { rating, color } = getPerformance(correctAnswerPercentage);

  return (
    <div>
      <Card className="max-w-md mx-auto p-6 shadow-xl rounded-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Quiz Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xl font-medium mb-4">You got {correctAnswerCount} out of {questions.length}</p>
          {/* Progress bar */}
          <div className="mb-4">
            <Progress value={33} className={`h-4 rounded-full ${color}`} />
            <div className="flex justify-between mt-2 text-sm">
              <span>{correctAnswerPercentage}</span>
              <span>Performance: {rating}</span>
            </div>
            <div className="text-sm mb-4">
              <p>
                <strong>Incorrect Answer: </strong>{incorrectAnswerCount}
              </p>
            </div>
            <div>
              <p>Great Job! Keep practicing.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default QuizSummary;
