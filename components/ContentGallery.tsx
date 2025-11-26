
import React, { useState, useMemo, useEffect, useRef } from 'react';
import type { GalleryItem } from '../types';

const generateMockData = (): GalleryItem[] => {
    const items: GalleryItem[] = [];
    const totalItems = 21;
    const videoUrl = "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4";

    for (let i = 1; i <= totalItems; i++) {
        const isPhoto = i % 2 !== 0; // Alternate between photo and video
        items.push({
            id: i,
            type: isPhoto ? 'photo' : 'video',
            thumbnailUrl: `https://picsum.photos/seed/${i + 10}/400/400`,
            url: isPhoto ? `https://picsum.photos/seed/${i + 10}/1200/1200` : videoUrl,
            isLocked: false // This will be set below
        });
    }

    let unlockedPhotos = 0;
    let unlockedVideos = 0;

    return items.map(item => {
        if (item.type === 'photo' && unlockedPhotos < 6) {
            unlockedPhotos++;
            return { ...item, isLocked: false };
        }
        if (item.type === 'video' && unlockedVideos < 6) {
            unlockedVideos++;
            return { ...item, isLocked: false };
        }
        return { ...item, isLocked: true };
    });
};

const Modal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-75 z-[60] flex justify-center items-center p-4 transition-opacity duration-300"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div 
                className="bg-white rounded-xl p-8 text-center text-black relative shadow-2xl max-w-sm w-full transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale"
                onClick={(e) => e.stopPropagation()}
            >
                <style>{`
                    @keyframes fade-in-scale {
                        from { transform: scale(0.95); opacity: 0; }
                        to { transform: scale(1); opacity: 1; }
                    }
                    .animate-fade-in-scale { animation: fade-in-scale 0.3s forwards cubic-bezier(0.16, 1, 0.3, 1); }
                `}</style>
                <button 
                    onClick={onClose} 
                    className="absolute top-3 right-3 text-gray-400 hover:text-gray-800 transition-colors"
                    aria-label="Fechar"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
                <h3 className="text-2xl font-bold mb-2">Acesso Exclusivo</h3>
                <p className="text-gray-500 mb-6">
                    Para visualizar este conteúdo, você precisa liberar o acesso.
                </p>
                <button 
                    className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-4 rounded-full transition duration-300 shadow-lg shadow-pink-900/50"
                    onClick={onClose}
                >
                    Liberar
                </button>
            </div>
        </div>
    );
};

const Lightbox: React.FC<{
  items: GalleryItem[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}> = ({ items, currentIndex, onClose, onPrev, onNext }) => {
    const avatarUrl = "https://picsum.photos/seed/avatar/200";
    const username = "mayarichter_";
    const displayName = "Maya Richter";
    
    const videoRef = useRef<HTMLVideoElement>(null);
    const [volume, setVolume] = useState(1);
    const [isMuted, setIsMuted] = useState(false);

    const currentItem = items[currentIndex];
    const isFirstItem = currentIndex === 0;
    const isLastItem = currentIndex === items.length - 1;

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') onNext();
            if (e.key === 'ArrowLeft') onPrev();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose, onNext, onPrev]);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.volume = volume;
            videoRef.current.muted = isMuted;
        }
    }, [volume, isMuted, currentIndex]);

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.stopPropagation();
        const newVolume = parseFloat(e.target.value);
        setVolume(newVolume);
        if (newVolume === 0) {
            setIsMuted(true);
        } else {
            setIsMuted(false);
        }
    };

    const toggleMute = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsMuted(!isMuted);
        if (isMuted && volume === 0) {
            setVolume(0.5); // Restore to some volume if unmuting from 0
        }
    };
    
    // Sync state if user uses native controls
    const handleVideoVolumeUpdate = (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
        const vid = e.currentTarget;
        setVolume(vid.volume);
        setIsMuted(vid.muted);
    };

    const VolumeIcon = () => {
        if (isMuted || volume === 0) {
            return (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                </svg>
            );
        }
        if (volume < 0.5) {
             return (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072" />
                </svg>
            );
        }
        return (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636a9 9 0 010 12.728" />
            </svg>
        );
    };

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            onContextMenu={(e) => e.preventDefault()}
        >
             <style>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fade-in { animation: fade-in 0.2s ease-out; }
            `}</style>
            
            {/* User Info Header */}
            <div className="absolute top-4 left-4 flex items-center space-x-3 z-[60]" onClick={(e) => e.stopPropagation()}>
                <img src={avatarUrl} alt="User" className="w-10 h-10 rounded-full border-2 border-white shadow-md select-none" draggable={false} />
                <div className="flex flex-col">
                    <span className="text-white text-sm font-bold drop-shadow-md shadow-black">{displayName}</span>
                    <span className="text-gray-300 text-xs drop-shadow-md shadow-black">@{username}</span>
                </div>
            </div>

            {/* Top Right Controls */}
            <div className="absolute top-4 right-4 z-[60] flex items-center space-x-3 sm:space-x-4">
                <button
                    onClick={(e) => { e.stopPropagation(); onClose(); }}
                    className="text-white hover:text-pink-500 transition-colors"
                    aria-label="Fechar galeria"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            </div>

            {!isFirstItem && (
                <button
                    onClick={(e) => { e.stopPropagation(); onPrev(); }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-75 hover:text-pink-500 transition-all z-[60]"
                    aria-label="Conteúdo anterior"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </button>
            )}

            <div className="relative max-w-4xl max-h-[90vh] w-full flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
                {currentItem.type === 'photo' ? (
                    <img 
                        src={currentItem.url} 
                        alt={`Conteúdo ${currentItem.id}`} 
                        className="max-h-[85vh] max-w-full object-contain rounded-lg shadow-2xl select-none" 
                        onContextMenu={(e) => e.preventDefault()}
                        draggable={false}
                    />
                ) : (
                    <>
                        <video 
                            ref={videoRef}
                            src={currentItem.url} 
                            controls 
                            controlsList="nodownload"
                            disablePictureInPicture
                            onContextMenu={(e) => e.preventDefault()}
                            loop 
                            playsInline 
                            onVolumeChange={handleVideoVolumeUpdate}
                            className="max-h-[80vh] max-w-full outline-none rounded-lg shadow-2xl bg-black" 
                        />
                         {/* Volume Control Below Video */}
                        <div className="mt-4 flex items-center space-x-2 bg-neutral-900/80 backdrop-blur-sm rounded-full px-4 py-2 border border-white/10" onClick={e => e.stopPropagation()}>
                            <button onClick={toggleMute} className="text-white hover:text-pink-500 transition-colors focus:outline-none">
                                <VolumeIcon />
                            </button>
                            <input 
                                type="range" 
                                min="0" 
                                max="1" 
                                step="0.05" 
                                value={isMuted ? 0 : volume} 
                                onChange={handleVolumeChange}
                                className="w-32 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-pink-500"
                            />
                        </div>
                    </>
                )}
            </div>

            {!isLastItem && (
                <button
                    onClick={(e) => { e.stopPropagation(); onNext(); }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-75 hover:text-pink-500 transition-all z-[60]"
                    aria-label="Próximo conteúdo"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
            )}
        </div>
    );
};


const LockIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);

const GalleryItemCard: React.FC<{ item: GalleryItem; onClick?: () => void }> = ({ item, onClick }) => {
    const commonClasses = "relative aspect-square group overflow-hidden cursor-pointer";
    const avatarUrl = "https://picsum.photos/seed/avatar/200";
    const username = "mayarichter_";

    if (item.isLocked) {
        return (
            <div 
              className={`${commonClasses} bg-neutral-800`}
              onClick={onClick}
              role="button"
              aria-label="Conteúdo bloqueado"
              onContextMenu={(e) => e.preventDefault()}
            >
                <img 
                    src={item.thumbnailUrl} 
                    alt="Conteúdo bloqueado" 
                    className="w-full h-full object-cover filter blur-lg scale-110 select-none" 
                    draggable={false}
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <LockIcon />
                </div>
            </div>
        );
    }

    return (
        <div 
            className={commonClasses} 
            onClick={onClick} 
            role="button" 
            aria-label={`Ver conteúdo ${item.id}`}
            onContextMenu={(e) => e.preventDefault()}
        >
            <img 
                src={item.thumbnailUrl} 
                alt={`Conteúdo ${item.id}`} 
                className="w-full h-full object-cover select-none" 
                draggable={false}
            />
            
             {/* Gradient for text readability - Moved to TOP */}
            <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/60 to-transparent pointer-events-none"></div>
            
            {/* User Overlay - Moved to TOP */}
            <div className="absolute top-2 left-2 right-2 flex items-center space-x-1.5 z-10 pointer-events-none">
                <img src={avatarUrl} alt="User" className="w-5 h-5 rounded-full border border-white/80 shadow-sm" />
                <span className="text-white text-[10px] font-medium drop-shadow-md truncate">@{username}</span>
            </div>

            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                 {item.type === 'video' && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                )}
                 {item.type === 'photo' && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                 )}
            </div>
        </div>
    );
};


const TabButton: React.FC<{ label: string; count: number; isActive: boolean; onClick: () => void; }> = ({ label, count, isActive, onClick }) => {
  const activeClasses = 'text-pink-500 border-pink-500';
  const inactiveClasses = 'text-gray-400 border-transparent hover:text-white';
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 font-semibold border-b-2 transition-colors ${isActive ? activeClasses : inactiveClasses}`}
    >
      {label} <span className="text-xs font-normal">{count}</span>
    </button>
  );
};


const ContentGallery: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'all' | 'photos' | 'videos'>('all');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const allItems = useMemo(() => generateMockData(), []);
    const photos = useMemo(() => allItems.filter(item => item.type === 'photo'), [allItems]);
    const videos = useMemo(() => allItems.filter(item => item.type === 'video'), [allItems]);

    const filteredItems = useMemo(() => {
        if (activeTab === 'photos') return photos;
        if (activeTab === 'videos') return videos;
        return allItems;
    }, [activeTab, allItems, photos, videos]);

    const handleOpenLightbox = (index: number) => {
        setLightboxIndex(index);
    };

    const handleCloseLightbox = () => {
        setLightboxIndex(null);
    };

    const handleNextItem = () => {
        if (lightboxIndex !== null && lightboxIndex < filteredItems.length - 1) {
            setLightboxIndex(lightboxIndex + 1);
        } else {
            handleCloseLightbox();
        }
    };
    
    const handlePrevItem = () => {
        if (lightboxIndex !== null && lightboxIndex > 0) {
            setLightboxIndex(lightboxIndex - 1);
        }
    };

    return (
        <div className="w-full">
            <div className="border-b border-neutral-800 flex justify-center">
                 <TabButton label="Todos" count={allItems.length} isActive={activeTab === 'all'} onClick={() => setActiveTab('all')} />
                 <TabButton label="Fotos" count={photos.length} isActive={activeTab === 'photos'} onClick={() => setActiveTab('photos')} />
                 <TabButton label="Vídeos" count={videos.length} isActive={activeTab === 'videos'} onClick={() => setActiveTab('videos')} />
            </div>
            <div className="grid grid-cols-3 gap-1 pt-1">
                {filteredItems.map((item, index) => (
                    <GalleryItemCard 
                      key={item.id} 
                      item={item} 
                      onClick={item.isLocked ? () => setIsModalOpen(true) : () => handleOpenLightbox(index)}
                    />
                ))}
            </div>
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            {lightboxIndex !== null && (
                <Lightbox
                    items={filteredItems}
                    currentIndex={lightboxIndex}
                    onClose={handleCloseLightbox}
                    onNext={handleNextItem}
                    onPrev={handlePrevItem}
                />
            )}
        </div>
    );
};

export default ContentGallery;
