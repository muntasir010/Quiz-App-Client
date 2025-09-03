import AddQuiz from "./home/AddQuiz";
import AllQuiz from "./home/AllQuiz";
import Question from "./home/Question";
import QuizSummary from "./home/QuizSummary";
import { useAppSelector } from "./redux/hooks";

function App() {
  const { quizComplete } = useAppSelector((state) => state.quiz);
  return (
    <div>
      <div>
        <h2 className="text-4xl text-center my-8">QUIZ APP</h2>
      </div>
      <AddQuiz/>
      <AllQuiz/>
      {!quizComplete ? <Question /> : <QuizSummary />}
    </div>
  );
}

export default App;
