/**
 * Quick Suggestion Questions Chips
 * @module components/chat/QuickQuestions
 */

interface QuickQuestionsProps {
  questions: string[];
  onSelect: (question: string) => void;
  disabled?: boolean;
}

export function QuickQuestions({ questions, onSelect, disabled }: QuickQuestionsProps) {
  return (
    <div className="p-3 bg-white border-t border-slate-100 flex gap-2 overflow-x-auto scrollbar-none">
      {questions.map((q, idx) => (
        <button
          key={idx}
          onClick={() => onSelect(q)}
          disabled={disabled}
          className="text-xs bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 px-3 py-1.5 rounded-full border border-slate-200 whitespace-nowrap transition-colors flex-shrink-0"
        >
          {q}
        </button>
      ))}
    </div>
  );
}
