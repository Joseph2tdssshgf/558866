
import React, { useState, useCallback } from 'react';
import { AspectRatio } from './types';
import { generateImage } from './services/geminiService';
import Header from './components/Header';
import Footer from './components/Footer';
import PromptInput from './components/PromptInput';
import AspectRatioSelector from './components/AspectRatioSelector';
import ImageDisplay from './components/ImageDisplay';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.SQUARE);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateImage = useCallback(async () => {
    if (!prompt.trim() || isLoading) {
      return;
    }

    setIsLoading(true);
    setError(null);
    setImageUrl(null);

    try {
      const url = await generateImage(prompt, aspectRatio);
      setImageUrl(url);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [prompt, aspectRatio, isLoading]);

  return (
    <div className="min-h-screen bg-brand-dark text-brand-light flex flex-col p-4 font-sans">
      <Header />
      <main className="flex-grow w-full max-w-4xl mx-auto flex flex-col items-center">
        <div className="w-full">
          <PromptInput
            prompt={prompt}
            setPrompt={setPrompt}
            onSubmit={handleGenerateImage}
            isLoading={isLoading}
          />
          <AspectRatioSelector
            selectedRatio={aspectRatio}
            onSelectRatio={setAspectRatio}
            disabled={isLoading}
          />
          <ImageDisplay
            imageUrl={imageUrl}
            isLoading={isLoading}
            error={error}
            aspectRatio={aspectRatio}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
