import { AnimatePresence, motion } from 'framer-motion';
import { useVideoPlayer } from '@/lib/video';
import { Scene1 } from './Scene1';
import { Scene2 } from './Scene2';
import { Scene3 } from './Scene3';
import { Scene4 } from './Scene4';
import { Scene5 } from './Scene5';

const SCENE_DURATIONS = {
  scene1: 3500,
  scene2: 4500,
  scene3: 4500,
  scene4: 4500,
  scene5: 5000,
};

export default function VideoTemplate() {
  const { currentScene } = useVideoPlayer({
    durations: SCENE_DURATIONS,
  });

  return (
    <div
      className="w-full h-screen overflow-hidden relative"
      style={{ backgroundColor: '#020617' }}
    >
      {/* Persistent ambient rotating background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%]"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.15) 0%, #020617 60%)',
          }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        />

        {/* Persistent color blob that shifts with scene */}
        <motion.div
          className="absolute w-[60vw] h-[60vw] rounded-full blur-[120px]"
          style={{ top: '20%', left: '20%' }}
          animate={{
            background: currentScene % 2 === 0 ? 'rgba(99,102,241,0.35)' : 'rgba(6,182,212,0.35)',
            x: currentScene === 0 ? '20vw' : currentScene === 2 ? '-20vw' : '0vw',
            y: currentScene === 1 ? '10vh' : currentScene === 3 ? '-10vh' : '0vh',
          }}
          transition={{ duration: 2.5, ease: 'easeInOut' }}
        />

        {/* Second persistent blob */}
        <motion.div
          className="absolute w-[40vw] h-[40vw] rounded-full blur-[100px]"
          style={{ bottom: '10%', right: '5%' }}
          animate={{
            background: currentScene % 2 === 1 ? 'rgba(99,102,241,0.25)' : 'rgba(6,182,212,0.2)',
            scale: [1, 1.15, 1],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Grid overlay for tech feel */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '4vw 4vw',
          maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, #000 20%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, #000 20%, transparent 100%)',
        }}
      />

      {/* Main content scenes */}
      <AnimatePresence mode="wait">
        {currentScene === 0 && <Scene1 key="scene1" />}
        {currentScene === 1 && <Scene2 key="scene2" />}
        {currentScene === 2 && <Scene3 key="scene3" />}
        {currentScene === 3 && <Scene4 key="scene4" />}
        {currentScene === 4 && <Scene5 key="scene5" />}
      </AnimatePresence>
    </div>
  );
}
