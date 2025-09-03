import { Card } from "@/components/ui/card";
import { useGetAllQuizQuery } from "@/redux/api/quizApi";
import { setQuiz } from "@/redux/features/quizSlice";
import { useAppDispatch } from "@/redux/hooks";

const AllQuiz = () => {
  // data fetch api
  // call
  // all data show
  const { data: quizzes, isLoading } = useGetAllQuizQuery(undefined);
  const dispatch = useAppDispatch();
  if (isLoading) {
    return <div>Loading</div>;
  }

  const handleSetQuiz = (quiz) => {
    dispatch(setQuiz(quiz.questions));
  };
  return (
    <div className="grid grid-cols-3 gap-6">
      {quizzes.map((quiz) => {
        return (
          <Card
            className="cursor-pointer p-4"
            key={quiz._id}
            onClick={() => handleSetQuiz(quiz)}
          >
            <h3>{quiz.title}</h3>
            <p>{quiz.description}</p>
          </Card>
        );
      })}
    </div>
  );
};

export default AllQuiz;
