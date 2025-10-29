
import React from 'react';
import { AspectRatio } from '../types';

interface AspectRatioSelectorProps {
  selectedRatio: AspectRatio;
  onSelectRatio: (ratio: AspectRatio) => void;
  disabled: boolean;
}

const aspectRatios = [
  { value: AspectRatio.SQUARE, label: 'Square' },
  { value: AspectRatio.PORTRAIT, label: 'Portrait' },
  { value: AspectRatio.LANDSCAPE, label: 'Landscape' },
  { value: AspectRatio.WIDE, label: 'Wide' },
  { value: AspectRatio.TALL, label: 'Tall' },
];

const AspectRatioSelector: React.FC<AspectRatioSelectorProps> = ({ selectedRatio, onSelectRatio, disabled }) => {
  return (
    <div className="flex flex-col items-center my-4">
      <label className="text-lg font-medium text-gray-300 mb-3">Aspect Ratio</label>
      <div className="flex flex-wrap justify-center gap-2">
        {aspectRatios.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onSelectRatio(value)}
            disabled={disabled}
            className={`px-4 py-2 text-sm font-semibold rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark focus:ring-brand-purple ${
              selectedRatio === value
                ? 'bg-brand-purple text-white'
                : 'bg-brand-dark-secondary text-gray-300 hover:bg-gray-700'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {label} ({value})
          </button>
        ))}
      </div>
    </div>
  );
};

export default AspectRatioSelector;
