
import React from 'react';

interface AvatarUploadProps {
  player: {
    name: string;
    color: string;
    avatar?: string;
    isAI: boolean;
  };
  isActive: boolean;
  onImageUpload: (base64: string) => void;
}

const AvatarUpload: React.FC<AvatarUploadProps> = ({ player, isActive, onImageUpload }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageUpload(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const defaultAIAvatar = "https://cdn-icons-png.flaticon.com/512/2004/2004530.png"; // Computer icon
  const avatarSrc = player.avatar || (player.isAI ? defaultAIAvatar : null);

  return (
    <div className={`flex flex-col items-center p-4 rounded-2xl transition-all duration-300 ${isActive ? 'bg-white shadow-xl scale-105 border-2' : 'opacity-60 grayscale-[0.5]'}`}
         style={{ borderColor: isActive ? player.color : 'transparent' }}>
      <div className="relative group">
        <div 
          className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 shadow-inner overflow-hidden flex items-center justify-center bg-slate-100"
          style={{ borderColor: player.color }}
        >
          {avatarSrc ? (
            <img src={avatarSrc} alt={player.name} className="w-full h-full object-cover" />
          ) : (
            <div className="text-4xl text-slate-300">👤</div>
          )}
        </div>
        
        {!player.isAI && (
          <label className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-lg border border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors">
            <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </label>
        )}
      </div>
      
      <div className="mt-4 text-center">
        <h3 className="font-bold text-lg text-slate-800">{player.name}</h3>
        {player.isAI && <p className="text-xs text-indigo-500 font-bold tracking-tighter uppercase">AI Opponent</p>}
      </div>
    </div>
  );
};

export default AvatarUpload;
