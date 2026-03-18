import NoDataState from "../components/NoDataState";

const QuizPage = () => {
  const quizzes = [];

  if (quizzes.length === 0) {
    return (
      <NoDataState
        title="No Active Quizzes"
        subtitle="No quizzes are available right now. Check back later!"
      />
    );
  }

  return <div>Quiz List</div>;
};

export default QuizPage;