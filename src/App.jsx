import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import PeriodicTable from './components/PeriodicTable';
import ElementModal from './components/ElementModal';
import CardCustomizerModal, { DEFAULT_CARD_CONFIG } from './components/CardCustomizerModal';
import IonsView from './components/IonsView';
import ToolsView from './components/ToolsView';
import LearningLabView from './components/LearningLabView';
import SettingsView from './components/SettingsView';
import { ELEMENT_BY_Z } from './data/elements';

export default function App() {
  const [activeTab, setActiveTab] = useState('table');
  const [labSubTab, setLabSubTab] = useState('worksheet');
  const [activeTool, setActiveTool] = useState(null);
  const [darkTheme, setDarkTheme] = useState(false);
  const [selectedElement, setSelectedElement] = useState(null);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [cardConfig, setCardConfig] = useState(DEFAULT_CARD_CONFIG);
  const [settings, setSettings] = useState({
    defaultView: 'structure',
    autoPlay: true,
    animSpeed: 0.6,
    massMode: '3dec',
    units: {
      temp: '°C',
      density: 'g/cm³',
      energy: 'kJ/mol',
    },
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark-theme', darkTheme);
  }, [darkTheme]);

  const handleNavigateElement = (delta) => {
    if (!selectedElement) return;
    let nextZ = selectedElement.z + delta;
    if (nextZ < 1) nextZ = 118;
    if (nextZ > 118) nextZ = 1;
    setSelectedElement(ELEMENT_BY_Z[nextZ]);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'tools') setActiveTool(null);
        }}
        labSubTab={labSubTab}
        setLabSubTab={setLabSubTab}
        darkTheme={darkTheme}
        setDarkTheme={setDarkTheme}
        onSelectElement={setSelectedElement}
        massMode={settings.massMode}
      />

      <main style={{ flex: 1 }}>
        {activeTab === 'table' && (
          <PeriodicTable
            onSelectElement={setSelectedElement}
            onOpenCustomizer={() => setCustomizerOpen(true)}
            onOpenFlameStudio={() => {
              setActiveTool('flame');
              setActiveTab('tools');
            }}
            cardConfig={cardConfig}
            darkTheme={darkTheme}
            units={settings.units}
            massMode={settings.massMode}
          />
        )}

        {activeTab === 'ions' && <IonsView darkTheme={darkTheme} />}

        {activeTab === 'tools' && (
          <ToolsView
            activeTool={activeTool}
            setActiveTool={setActiveTool}
            darkTheme={darkTheme}
          />
        )}

        {activeTab === 'lab' && (
          <LearningLabView subTab={labSubTab} setSubTab={setLabSubTab} />
        )}

        {activeTab === 'settings' && (
          <SettingsView settings={settings} setSettings={setSettings} />
        )}
      </main>

      {selectedElement && (
        <ElementModal
          element={selectedElement}
          onClose={() => setSelectedElement(null)}
          onNavigate={handleNavigateElement}
          settings={settings}
          darkTheme={darkTheme}
        />
      )}

      {customizerOpen && (
        <CardCustomizerModal
          config={cardConfig}
          onApply={setCardConfig}
          onClose={() => setCustomizerOpen(false)}
        />
      )}
    </div>
  );
}
