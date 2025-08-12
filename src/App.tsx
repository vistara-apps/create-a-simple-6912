import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import TokenSwap from './components/TokenSwap';
import './App.css';

function App() {
  const { isConnected } = useAccount();

  return (
    <div className="container">
      <div className="header">
        <h1 className="title">DeFi Swap</h1>
        <ConnectButton />
      </div>
      
      {isConnected ? (
        <TokenSwap />
      ) : (
        <div style={{ 
          padding: '3rem 2rem', 
          textAlign: 'center',
          color: 'rgba(255, 255, 255, 0.8)',
          fontSize: '1.1rem'
        }}>
          Please connect your wallet to start swapping tokens on Base network
        </div>
      )}
    </div>
  );
}

export default App;