import React, { useState, useEffect, useRef } from 'react';
import { Star, Heart, Sparkles, Award, Play, Pause, Upload, Video, Smile } from 'lucide-react';

export default function IshaBestWishes() {
  const [activeCard, setActiveCard] = useState(null);
  const [confetti, setConfetti] = useState([]);
  const [stars, setStars] = useState([]);
  const [particles, setParticles] = useState([]);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [video1, setVideo1] = useState(null);
  const [video2, setVideo2] = useState(null);
  const audioRef = useRef(null);

  // Generate twinkling stars and particles
  useEffect(() => {
    const newStars = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 4,
      duration: 2 + Math.random() * 3,
      size: Math.random() * 3 + 1
    }));
    setStars(newStars);

    const newParticles = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 6,
      duration: 4 + Math.random() * 5
    }));
    setParticles(newParticles);
  }, []);

  const triggerConfetti = () => {
    const newConfetti = Array.from({ length: 120 }, (_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 100,
      rotation: Math.random() * 360,
      delay: Math.random() * 0.5,
      color: ['#FFD700', '#FFA500', '#FF69B4', '#87CEEB', '#E6E6FA', '#40E0D0'][Math.floor(Math.random() * 6)]
    }));
    setConfetti(newConfetti);
    setTimeout(() => setConfetti([]), 4500);
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (musicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setMusicPlaying(!musicPlaying);
    }
  };

  const handleVideoUpload = (e, setter) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setter(url);
    }
  };

  const images = [
    'https://via.placeholder.com/500x600/4169E1/FFFFFF?text=Isha+-+Smile+1',
    'https://via.placeholder.com/500x600/FF69B4/FFFFFF?text=Isha+-+Smile+2',
    'https://via.placeholder.com/500x600/40E0D0/FFFFFF?text=Isha+-+Smile+3'
  ];

  return (
    <div className="min-h-screen relative overflow-hidden" style={{
      background: 'linear-gradient(135deg, #2b4c7e 0%, #3d5a80 25%, #4a6fa5 50%, #567ebb 75%, #6b8fd1 100%)',
      fontFamily: "'Poppins', sans-serif"
    }}>
      <audio ref={audioRef} loop>
        <source src="https://www.bensound.com/bensound-music/bensound-inspire.mp3" type="audio/mpeg" />
      </audio>

      <button
        onClick={toggleMusic}
        className="fixed top-6 right-6 z-50 bg-white bg-opacity-25 backdrop-blur-md p-4 rounded-full shadow-2xl hover:bg-opacity-35 transition-all hover:scale-110"
      >
        {musicPlaying ? <Pause className="text-white" size={28} /> : <Play className="text-white" size={28} />}
      </button>

      {/* Twinkling Stars */}
      {stars.map(star => (
        <div
          key={star.id}
          className="absolute bg-white rounded-full"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animation: `twinkle ${star.duration}s ease-in-out infinite`,
            animationDelay: `${star.delay}s`,
            boxShadow: '0 0 15px rgba(255,255,255,0.9)'
          }}
        />
      ))}

      {/* Floating Particles */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute w-2 h-2 bg-yellow-300 rounded-full opacity-70"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            animation: `floatParticle ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`,
            boxShadow: '0 0 10px rgba(251, 191, 36, 0.8)'
          }}
        />
      ))}

      {/* Confetti */}
      {confetti.map(piece => (
        <div
          key={piece.id}
          className="absolute rounded-sm"
          style={{
            left: `${piece.left}%`,
            top: '-20px',
            width: '12px',
            height: '12px',
            backgroundColor: piece.color,
            transform: `rotate(${piece.rotation}deg)`,
            animation: `confettiFall 4.5s ease-out forwards`,
            animationDelay: `${piece.delay}s`,
            boxShadow: `0 0 8px ${piece.color}`
          }}
        />
      ))}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
        
        @keyframes confettiFall {
          to { 
            transform: translateY(110vh) rotate(720deg); 
            opacity: 0; 
          }
        }
        
        @keyframes floatParticle {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(10px, -20px); }
          50% { transform: translate(-10px, -40px); }
          75% { transform: translate(5px, -30px); }
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.4); }
        }
        
        @keyframes shimmerGlow {
          0%, 100% { 
            text-shadow: 0 0 20px rgba(255,255,255,0.9), 
                         0 0 40px rgba(251,191,36,0.7),
                         0 0 60px rgba(251,191,36,0.5); 
          }
          50% { 
            text-shadow: 0 0 30px rgba(255,255,255,1), 
                         0 0 60px rgba(251,191,36,0.9),
                         0 0 90px rgba(251,191,36,0.7); 
          }
        }
        
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(60px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
        
        @keyframes gentleFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        
        @keyframes shimmerSlide {
          to { background-position: 200% center; }
        }
        
        .glow-header { 
          animation: shimmerGlow 3s ease-in-out infinite; 
        }
        
        .card-enter { 
          animation: slideUp 0.7s ease-out; 
        }
        
        .pulse-effect {
          animation: pulse 2.5s ease-in-out infinite;
        }
        
        .float-effect {
          animation: gentleFloat 4s ease-in-out infinite;
        }
        
        .gradient-border {
          border: 4px solid transparent;
          background: linear-gradient(white, white) padding-box,
                      linear-gradient(135deg, #fbbf24, #ec4899, #a78bfa, #40e0d0) border-box;
        }
        
        .shimmer-text {
          background: linear-gradient(90deg, #fbbf24 0%, #fff 50%, #fbbf24 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmerSlide 3s linear infinite;
        }

        .glass-effect {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
      `}</style>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="text-center mb-16 card-enter">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 glow-header">
            ✨ Best Wishes ISHA TRAR ✨
          </h1>
          <p className="text-2xl md:text-4xl text-white opacity-95 font-light tracking-wide">
            For Your SSB Interview Journey
          </p>
          <div className="flex justify-center gap-4 mt-8">
            <Star className="text-yellow-300 pulse-effect" size={36} />
            <Heart className="text-pink-300 float-effect" size={36} />
            <Sparkles className="text-blue-300 pulse-effect" size={36} />
            <Heart className="text-pink-300 float-effect" size={36} />
            <Star className="text-yellow-300 pulse-effect" size={36} />
          </div>
        </div>

        {/* Interactive Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <button
            onClick={() => setActiveCard('motivation')}
            className="relative overflow-hidden bg-gradient-to-br from-orange-400 via-pink-500 to-rose-600 text-white py-8 px-6 rounded-3xl shadow-2xl hover:shadow-pink-500/60 transform hover:scale-105 transition-all duration-300 font-semibold text-2xl group"
          >
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-25 transition-opacity"></div>
            <div className="relative flex flex-col items-center gap-3">
              <div className="text-5xl">🌅</div>
              <span>Best Wishes</span>
            </div>
          </button>

          <button
            onClick={() => { setActiveCard('congratulations'); triggerConfetti(); }}
            className="relative overflow-hidden bg-gradient-to-br from-green-400 via-teal-500 to-blue-600 text-white py-8 px-6 rounded-3xl shadow-2xl hover:shadow-blue-500/60 transform hover:scale-105 transition-all duration-300 font-semibold text-2xl group"
          >
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-25 transition-opacity"></div>
            <div className="relative flex flex-col items-center gap-3">
              <div className="text-5xl">💪</div>
              <span>I Believe Yourself</span>
            </div>
          </button>

          <button
            onClick={() => setActiveCard('future')}
            className="relative overflow-hidden bg-gradient-to-br from-purple-400 via-indigo-500 to-blue-700 text-white py-8 px-6 rounded-3xl shadow-2xl hover:shadow-purple-500/60 transform hover:scale-105 transition-all duration-300 font-semibold text-2xl group"
          >
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-25 transition-opacity"></div>
            <div className="relative flex flex-col items-center gap-3">
              <div className="text-5xl">⭐</div>
              <span>Your Future</span>
            </div>
          </button>
        </div>

        {/* Modal Cards */}
        {activeCard && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 backdrop-blur-md" onClick={() => setActiveCard(null)}>
            <div className="bg-white rounded-3xl p-12 max-w-3xl w-full card-enter shadow-2xl" onClick={e => e.stopPropagation()}>
              {activeCard === 'motivation' && (
                <div className="text-center">
                  <div className="bg-gradient-to-br from-orange-200 via-pink-200 to-rose-200 rounded-3xl p-12 mb-10 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-30">
                      <div className="absolute top-0 right-0 w-40 h-40 bg-yellow-400 rounded-full blur-3xl"></div>
                      <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-400 rounded-full blur-3xl"></div>
                    </div>
                    <div className="relative">
                      <div className="text-9xl mb-8 float-effect">🌅</div>
                      <h3 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-pink-600 mb-4">Rise & Shine</h3>
                    </div>
                  </div>
                  <div className="my-10 gradient-border rounded-3xl overflow-hidden shadow-2xl">
                    <img src={images[0]} alt="Isha" className="w-full h-auto" />
                  </div>
                  <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-600 mb-8 leading-snug">
                    You're born to fly high, Isha
                  </p>
                  <p className="text-gray-700 text-2xl leading-relaxed">
                    Keep believing in yourself — because your dreams are not just wishes, they're prophecies waiting to unfold. The sky recognizes greatness when it sees it, and Isha, it sees you! 🦅✨
                  </p>
                </div>
              )}
              
              {activeCard === 'congratulations' && (
                <div className="text-center">
                  <div className="bg-gradient-to-br from-green-200 via-teal-200 to-blue-200 rounded-3xl p-12 mb-10 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-30">
                      <div className="absolute top-0 left-0 w-48 h-48 bg-green-400 rounded-full blur-3xl"></div>
                      <div className="absolute bottom-0 right-0 w-40 h-40 bg-blue-400 rounded-full blur-3xl"></div>
                    </div>
                    <div className="relative">
                      <div className="text-9xl mb-8">🎊</div>
                      <h3 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600 mb-4">Dreams Taking Flight!</h3>
                    </div>
                  </div>
                  <div className="my-10 gradient-border rounded-3xl overflow-hidden shadow-2xl">
                    <img src={images[1]} alt="Isha" className="w-full h-auto" />
                  </div>
                  <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-blue-600 mb-6">
                    Flying Officer Isha Trar
                  </p>
                  <p className="text-gray-700 text-2xl leading-relaxed">
                    Your dream is ready to take flight — the runway is clear, the sky is waiting, and the stars are aligning just for you! 💫✈️
                  </p>
                </div>
              )}
              
              {activeCard === 'future' && (
                <div className="text-center">
                  <div className="bg-gradient-to-br from-purple-200 via-indigo-200 to-blue-200 rounded-3xl p-12 mb-10 relative overflow-hidden">
                    <Star className="absolute top-8 left-8 text-yellow-400 pulse-effect" size={48} />
                    <Star className="absolute top-8 right-8 text-yellow-400 pulse-effect" size={48} />
                    <Star className="absolute bottom-8 left-1/4 text-yellow-400 pulse-effect" size={40} />
                    <Star className="absolute bottom-8 right-1/4 text-yellow-400 pulse-effect" size={40} />
                    <div className="relative">
                      <div className="text-9xl mb-8">⭐</div>
                      <h3 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 mb-8">Your Destiny</h3>
                      <Award className="text-yellow-400 mx-auto float-effect" size={96} />
                    </div>
                  </div>
                  <div className="my-10 gradient-border rounded-3xl overflow-hidden shadow-2xl">
                    <img src={images[2]} alt="Isha" className="w-full h-auto" />
                  </div>
                  <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-600 mb-8 leading-snug">
                    See, Isha! These stars belong to you
                  </p>
                  <p className="text-gray-700 text-2xl leading-relaxed">
                    They're yours to shine with honor — earned through dedication, courage, and unwavering belief. Wear them with pride, because you've truly earned every single one! 🌟✨
                  </p>
                </div>
              )}
              
              <button
                onClick={() => setActiveCard(null)}
                className="mt-10 bg-gradient-to-r from-gray-500 to-gray-700 text-white py-4 px-12 rounded-full hover:shadow-2xl transition-all text-xl font-semibold hover:scale-105"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Heartfelt Message */}
        <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 rounded-3xl shadow-2xl p-10 md:p-14 mb-16 card-enter backdrop-blur-lg border border-purple-100">
          <div className="flex items-center justify-center mb-10">
            <Heart className="text-pink-500 mr-3 pulse-effect" size={40} />
            <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
              A Note from My Heart
            </h2>
            <Heart className="text-pink-500 ml-3 pulse-effect" size={40} />
          </div>
          
          <div className="text-gray-800 leading-relaxed space-y-6 text-lg md:text-xl">
            <p className="text-center italic text-3xl text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 font-bold mb-8">
              Dear Isha Trar,
            </p>
            
            <p className="first-letter:text-6xl first-letter:font-bold first-letter:text-purple-600 first-letter:mr-2 first-letter:float-left">
              As the dawn of November 3rd, 2025 approaches, I find myself reflecting on the incredible journey that has brought you to this momentous day. Your SSB Interview isn't just another milestone — it's the gateway where your dreams meet destiny, where your dedication transforms into wings, and where your courage finds its true calling.
            </p>
            
            <p>
              Isha, watching you prepare for this moment has been an absolute privilege. Your unwavering determination, the discipline in your routine, the fire that burns bright in your eyes when you speak of serving our nation — it all paints the portrait of a warrior destined for the skies. You don't merely aspire to wear the uniform; you embody every virtue it stands for.
            </p>
            
            <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 p-6 rounded-2xl border-l-4 border-purple-500 my-8">
              <p className="italic text-2xl text-purple-700 text-center font-semibold">
                "Dreams don't work unless you do, and Isha, you've worked harder than anyone I know. Your wings are ready — it's time to soar."
              </p>
            </div>
            
            <p>
              Every sacrifice you've made, every hour of preparation, every moment you chose discipline over comfort — all of it has been sculpting you into the officer you're meant to become. The journey hasn't been easy, but you've faced every challenge with grace and emerged stronger each time. That resilience, that spirit, that unwavering belief in your purpose — these are the qualities that make true leaders.
            </p>
            
            <p>
              I can already see those stars shining on your shoulders, Isha. They're not distant dreams anymore — they're inevitable realities waiting for you to claim them. The assessors will see what we all see: a confident, capable, and compassionate leader ready to serve with honor and distinction. Your dedication has earned you this opportunity, and your spirit will carry you through.
            </p>
            
            <p>
              So as you walk into that SSB center, carry with you the love of everyone who believes in you, the strength of every challenge you've conquered, and the confidence that comes from knowing you're absolutely ready. Let your preparation shine through. Let your personality illuminate every room you enter. Let your passion for service echo in every word you speak.
            </p>
            
            <p className="text-center font-bold text-3xl text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 mt-10 leading-relaxed py-4">
              The sky isn't the limit for you, Isha — it's just the beginning. Go forth and claim what's rightfully yours. Fly high, fly proud, and fly with the unshakeable belief that you were born for this! 🚀✨
            </p>
            
            <div className="mt-12 pt-8 border-t-2 border-purple-200">
              <p className="text-right italic text-2xl text-blue-700 mb-3">
                With endless love, boundless pride, and absolute faith in you,
              </p>
              <p className="text-right font-bold text-4xl shimmer-text">
                — Verma 💖
              </p>
            </div>
          </div>
        </div>

        {/* Smiles Section */}
        <div className="bg-white bg-opacity-95 rounded-3xl shadow-2xl p-10 md:p-12 mb-16 backdrop-blur-lg card-enter">
          <h3 className="text-4xl md:text-5xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center gap-4">
            <Smile size={40} />
            Smiles 😇
            <Smile size={40} />
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {images.map((img, idx) => (
              <div key={idx} className="gradient-border rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-300 float-effect" style={{ animationDelay: `${idx * 0.5}s` }}>
                <img src={img} alt={`Isha smile ${idx + 1}`} className="w-full h-80 object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Golden Days Video Section */}
        <div className="bg-white bg-opacity-95 rounded-3xl shadow-2xl p-10 md:p-12 mb-16 backdrop-blur-lg card-enter">
          <h3 className="text-4xl md:text-5xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-600 flex items-center justify-center gap-4">
            <Video size={40} />
            Golden Days 🎥
            <Video size={40} />
          </h3>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="gradient-border rounded-3xl overflow-hidden p-8 text-center">
              {video1 ? (
                <video controls className="w-full rounded-2xl shadow-xl">
                  <source src={video1} />
                </video>
              ) : (
                <div className="border-4 border-dashed border-blue-300 rounded-3xl p-12 hover:border-purple-400 transition-all">
                  <Upload className="mx-auto text-blue-500 mb-6" size={64} />
                  <p className="text-gray-600 text-xl mb-6">Upload Journey Moments</p>
                  <input type="file" accept="video/*" className="hidden" id="video1" onChange={(e) => handleVideoUpload(e, setVideo1)} />
                  <label htmlFor="video1" className="bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 px-8 rounded-full cursor-pointer hover:shadow-xl transition-all inline-block text-lg font-semibold">
                    Choose Video
                  </label>
                </div>
              )}
            </div>

            <div className="gradient-border rounded-3xl overflow-hidden p-8 text-center">
              {video2 ? (
                <video controls className="w-full rounded-2xl shadow-xl">
                  <source src={video2} />
                </video>
              ) : (
                <div className="border-4 border-dashed border-pink-300 rounded-3xl p-12 hover:border-purple-400 transition-all">
                  <Upload className="mx-auto text-pink-500 mb-6" size={64} />
                  <p className="text-gray-600 text-xl mb-6">Upload Memory Video</p>
                  <input type="file" accept="video/*" className="hidden" id="video2" onChange={(e) => handleVideoUpload(e, setVideo2)} />
                  <label htmlFor="video2" className="bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 px-8 rounded-full cursor-pointer hover:shadow-xl transition-all inline-block text-lg font-semibold">
                    Choose Video
                  </label>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Final Banner */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-12 text-center shadow-2xl mb-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-25">
            <div className="absolute top-0 left-0 w-48 h-48 bg-yellow-400 rounded-full blur-3xl pulse-effect"></div>
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-pink-400 rounded-full blur-3xl pulse-effect"></div>
          </div>
          <p className="relative text-3xl md:text-4xl font-bold text-white mb-6 leading-relaxed">
            The sky is not the limit — it's your beginning,
          </p>
          <p className="relative text-5xl md:text-6xl font-bold text-yellow-300 glow-header leading-tight">
            Flying Officer Isha Trar 💫
          </p>
        </div>

        {/* Footer */}
        <div className="text-center pb-10">
          <p className="text-3xl font-bold shimmer-text mb-3 hover:scale-110 transition-transform inline-block cursor-default">
            BY Verma 💖
          </p>
          <p className="text-white text-base opacity-80">November 2025 • For Your Dreams</p>
        </div>
      </div>
    </div>
  );
}