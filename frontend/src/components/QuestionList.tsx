import { Plus } from "lucide-react";

interface QuestionListProps {
  questions: { question: string; answer: string }[];
}

/** Questions that open to show their answers. */
export function QuestionList({ questions }: QuestionListProps) {
  return (
    <div className="questions">
      {questions.map(({ question, answer }) => (
        <details key={question}>
          <summary>
            <h3>{question}</h3>
            <Plus aria-hidden />
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
