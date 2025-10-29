
import React from 'react';

interface PromptInputProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ prompt, setPrompt, onSubmit, isLoading }) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (!isLoading) {
        onSubmit();
      }
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="e.g., A majestic lion wearing a crown, cinematic lighting, hyperrealistic..."
        rows={3}
        className="w-full p-4 bg-brand-dark-secondary text-brand-light border border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-purple focus:outline-none resize-none transition-colors"
        disabled={isLoading}
      />
      <button
        onClick={onSubmit}
        disabled={isLoading || !prompt.trim()}
        className="w-full py-3 px-6 text-lg font-bold text-white bg-brand-purple rounded-lg hover:bg-brand-purple-light focus:outline-none focus:ring-4 focus:ring-purple-400 focus:ring-opacity-50 transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:hover:bg-gray-600 flex items-center justify-center gap-2"
      >
        {isLoading ? 'Generating...' : 'Weave Image'}
      </button>
    </div>
  );
};

export default PromptInput;
