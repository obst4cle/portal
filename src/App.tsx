import { useCallback, useState } from 'react';
import { FourSeasonsIntro } from './components/FourSeasonsIntro';
import { PortalView } from './components/PortalView';

function shouldShowIntroInitially(): boolean {
  const params = new URLSearchParams(window.location.search);
  if (params.get('intro') === '0') return false;
  return true;
}

export function App() {
  const [showIntro, setShowIntro] = useState<boolean>(shouldShowIntroInitially);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <PortalView visible={!showIntro} />
      {showIntro && <FourSeasonsIntro onComplete={handleIntroComplete} />}
    </div>
  );
}

export default App;
