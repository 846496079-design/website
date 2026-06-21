import React, { useState, useRef } from 'react';
import Home from './components/Home';
import ZhiZhuBoYi from './components/ZhiZhuBoYi';
import DataInsight from './components/DataInsight';
import PrdModal from './components/PrdModal';
import BiModal from './components/BiModal';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [prdModalOpen, setPrdModalOpen] = useState(false);
  const [prdModalExiting, setPrdModalExiting] = useState(false);
  const [biModalOpen, setBiModalOpen] = useState(false);
  const [biModalExiting, setBiModalExiting] = useState(false);
  const [zhizhuExiting, setZhizhuExiting] = useState(false);
  const [dataInsightExiting, setDataInsightExiting] = useState(false);
  const [homeDefaultTab, setHomeDefaultTab] = useState('chatbot');
  const prdTimerRef = useRef(null);
  const biTimerRef = useRef(null);
  const zhizhuTimerRef = useRef(null);
  const dataInsightTimerRef = useRef(null);

  const handleOpenPrd = () => {
    setPrdModalExiting(false);
    setPrdModalOpen(true);
  };

  const handleClosePrd = () => {
    setPrdModalExiting(true);
    clearTimeout(prdTimerRef.current);
    prdTimerRef.current = setTimeout(() => {
      setPrdModalOpen(false);
      setPrdModalExiting(false);
    }, 200);
  };

  const handleOpenBiModal = () => {
    setBiModalExiting(false);
    setBiModalOpen(true);
  };

  const handleCloseBiModal = () => {
    setBiModalExiting(true);
    clearTimeout(biTimerRef.current);
    biTimerRef.current = setTimeout(() => {
      setBiModalOpen(false);
      setBiModalExiting(false);
    }, 200);
  };

  const handleOpenZhiZhu = () => {
    setZhizhuExiting(false);
    setCurrentView('zhizhu');
  };

  const handleBackFromZhiZhu = () => {
    setZhizhuExiting(true);
    clearTimeout(zhizhuTimerRef.current);
    zhizhuTimerRef.current = setTimeout(() => {
      setCurrentView('home');
      setZhizhuExiting(false);
    }, 250);
  };

  const handleOpenDataInsight = () => {
    setDataInsightExiting(false);
    setHomeDefaultTab('project2');
    setCurrentView('dataInsight');
  };

  const handleBackFromDataInsight = () => {
    setDataInsightExiting(true);
    clearTimeout(dataInsightTimerRef.current);
    dataInsightTimerRef.current = setTimeout(() => {
      setCurrentView('home');
      setDataInsightExiting(false);
    }, 250);
  };

  return (
    <div>
      {currentView === 'home' && (
        <Home 
          onOpenZhiZhu={handleOpenZhiZhu}
          onOpenPrd={handleOpenPrd}
          onOpenBiModal={handleOpenBiModal}
          onOpenDataInsight={handleOpenDataInsight}
          defaultTab={homeDefaultTab}
        />
      )}

      {currentView === 'zhizhu' && (
        <ZhiZhuBoYi onBack={handleBackFromZhiZhu} exiting={zhizhuExiting} />
      )}

      {currentView === 'dataInsight' && (
        <DataInsight onBack={handleBackFromDataInsight} exiting={dataInsightExiting} />
      )}

      {prdModalOpen && (
        <PrdModal onClose={handleClosePrd} exiting={prdModalExiting} />
      )}

      {biModalOpen && (
        <BiModal onClose={handleCloseBiModal} exiting={biModalExiting} />
      )}
    </div>
  );
}

export default App;
