import React from 'react';
import { Utensils, ArrowRight } from 'lucide-react';

interface RecipePanelProps {
  url: string;
}

const RecipePanel: React.FC<RecipePanelProps> = ({ url }) => {
  return (
    <div className="flex-1 bg-white h-1/2 md:h-full w-full md:w-1/2 flex flex-col justify-center items-center p-6 md:p-8 border-b md:border-b-0 md:border-r border-gray-200 relative overflow-hidden group">
      
      {/* Decorative Background Blob */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="relative z-10 text-center max-w-md w-full">
        {/* Logo Image */}
        <img 
          src="/logo.png" 
          alt="Family Garden & Pelican Pharmacy" 
          className="mx-auto mb-4 md:mb-6 h-16 md:h-20 w-auto object-contain"
        />

        <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-3 md:mb-4 tracking-tight">
          今月のおすすめ
        </h2>
        <p className="text-gray-500 mb-6 md:mb-8 text-sm md:text-lg">
          旬の食材を使用した限定レシピを公開中。<br className="hidden md:block"/>
          素材の味を活かした極上の一皿です。
        </p>
        
        <a 
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 md:gap-3 bg-recipe hover:bg-recipeHover text-white text-lg md:text-xl font-semibold px-6 py-4 md:px-8 md:py-5 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-orange-500/25"
        >
          <Utensils className="w-5 h-5 md:w-6 md:h-6" />
          <span>レシピを見る</span>
          <ArrowRight className="w-5 h-5 ml-1" />
        </a>
      </div>
    </div>
  );
};

export default RecipePanel;