
import React from 'react';

const Stat: React.FC<{ icon: React.ReactNode; value: string; label: string }> = ({ icon, value, label }) => (
  <div className="flex items-center space-x-2 text-sm">
    {icon}
    <span className="font-semibold">{value}</span>
    <span className="text-gray-400 hidden sm:inline">{label}</span>
  </div>
);

const VideoCameraIcon: React.FC<{ className?: string }> = ({ className = "h-5 w-5 text-gray-400" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);

const ImageIcon: React.FC<{ className?: string }> = ({ className = "h-5 w-5 text-gray-400" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const ChatBubbleIcon: React.FC<{ className?: string }> = ({ className = "h-5 w-5 text-gray-400" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);

const HeartIcon: React.FC<{ className?: string }> = ({ className = "h-5 w-5 text-gray-400" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.5l1.318-1.182a4.5 4.5 0 116.364 6.364L12 20.036l-7.682-7.682a4.5 4.5 0 010-6.364z" />
  </svg>
);

const SocialIcon: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="p-2 rounded-full border border-neutral-700 hover:bg-neutral-800 cursor-pointer transition-colors">
    {children}
  </div>
);


const ProfileSection: React.FC = () => {
  return (
    <div className="pb-6">
      <div 
        className="h-48 sm:h-64 bg-cover bg-center" 
        style={{ backgroundImage: `url('https://picsum.photos/seed/cover/1200/400')` }}
        onContextMenu={(e) => e.preventDefault()}
      ></div>

      <div className="px-4">
        <div className="relative flex justify-start -mt-16">
          <img 
            src="https://picsum.photos/seed/avatar/200" 
            alt="Profile" 
            className="w-32 h-32 rounded-full border-4 border-black select-none" 
            onContextMenu={(e) => e.preventDefault()}
            draggable={false}
          />
        </div>

        <div className="pt-4">
          <div className="flex items-center space-x-2">
            <h2 className="text-2xl font-bold text-white">Maya Richter</h2>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm3.733 8.707a1 1 0 10-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <p className="text-gray-400">@mayarichter_</p>
        </div>
      </div>

      <div className="my-4 px-4 flex flex-wrap gap-4 justify-start text-white">
        <Stat icon={<VideoCameraIcon />} value="420" label="Vídeos" />
        <Stat icon={<ImageIcon />} value="465" label="Fotos" />
        <Stat icon={<ChatBubbleIcon />} value="36" label="Comentários" />
        <Stat icon={<HeartIcon />} value="264.2K" label="Curtidas" />
      </div>

      <p className="text-gray-300 text-sm my-4 px-4 leading-relaxed">
        aqui você vai INVESTIR um valor super ACESSÍVEL e vai encontrar mais de 70 VÍDEOS e FOTOS. Dando muuuito minha bucetinha rosinha no pelo com gozada dentro, fazendo oral bem babado olhando pra você, dando muito meu cuzinho. Brincando sozinha pra você na câmera. Lésbico com minhas amiguinhas, videos e fotos dos pezinhos. SÃO MAIS DE 70 MÍDIAS QUE VOCÊ VAI TER ACESSO INSTANTANEAMENTE, DURANTE TODO O PERÍODO QUE ESTIVER POR AQUI 🍑🧡 TUDO SEM CENSURA, MOSTRANDO TUUUDINHO 😈.
      </p>

      <div className="flex justify-center space-x-4 my-6 px-4">
        {/* Social Icons would go here */}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 my-6 px-4">
          <button className="flex-1 bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-4 rounded-full transition duration-300 text-center shadow-lg shadow-pink-900/50">
            Acessar Conteúdo Exclusivo
          </button>
      </div>
    </div>
  );
};

export default ProfileSection;
