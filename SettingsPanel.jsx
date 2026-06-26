import ModelSection from './sections/ModelSection.jsx'
import BackgroundSection from './sections/BackgroundSection.jsx'
import CameraSection from './sections/CameraSection.jsx'
import LightingSection from './sections/LightingSection.jsx'
import TurntableSection from './sections/TurntableSection.jsx'
import RecordingSection from './sections/RecordingSection.jsx'
import RenderQualitySection from './sections/RenderQualitySection.jsx'

export default function SettingsPanel() {
  return (
    <aside className="panel">
      <div className="panel-scroll">
        <ModelSection />
        <BackgroundSection />
        <CameraSection />
        <LightingSection />
        <TurntableSection />
        <RecordingSection />
        <RenderQualitySection />
      </div>
    </aside>
  )
}
