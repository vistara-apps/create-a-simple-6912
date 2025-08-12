import React, { useState } from 'react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface Token {
  symbol: string;
  name: string;
  balance: string;
  price: number;
}

const TOKENS: Token[] = [
  { symbol: 'ETH', name: 'Ethereum', balance: '2.5', price: 2500 },
  { symbol: 'USDC', name: 'USD Coin', balance: '1250.0', price: 1 },
  { symbol: 'DAI', name: 'Dai Stablecoin', balance: '500.0', price: 1 },
  { symbol: 'WBTC', name: 'Wrapped Bitcoin', balance: '0.1', price: 45000 },
];

const TokenSwap: React.FC = () => {
  const [fromToken, setFromToken] = useState<Token>(TOKENS[0]);
  const [toToken, setToToken] = useState<Token>(TOKENS[1]);
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [hasPremium, setHasPremium] = useState(false);
  const { createSession } = usePaymentContext();

  const calculateSwap = (amount: string, from: Token, to: Token) => {
    if (!amount || isNaN(Number(amount))) return '';
    const usdValue = Number(amount) * from.price;
    const toTokenAmount = usdValue / to.price;
    return toTokenAmount.toFixed(6);
  };

  const handleFromAmountChange = (value: string) => {
    setFromAmount(value);
    setToAmount(calculateSwap(value, fromToken, toToken));
  };

  const handleToAmountChange = (value: string) => {
    setToAmount(value);
    setFromAmount(calculateSwap(value, toToken, fromToken));
  };

  const handleSwapTokens = () => {
    const tempToken = fromToken;
    setFromToken(toToken);
    setToToken(tempToken);
    setFromAmount(toAmount);
    setToAmount(fromAmount);
  };

  const handleSwap = () => {
    if (!fromAmount || !toAmount) return;
    alert(`Swapping ${fromAmount} ${fromToken.symbol} for ${toAmount} ${toToken.symbol}`);
  };

  const handleUnlockPremium = async () => {
    try {
      await createSession();
      setHasPremium(true);
      alert('Premium features unlocked! You now have access to advanced trading tools.');
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  return (
    <div>
      <div className="swap-container">
        <div className="token-input">
          <div className="token-select">
            <select 
              className="token-button"
              value={fromToken.symbol}
              onChange={(e) => setFromToken(TOKENS.find(t => t.symbol === e.target.value) || TOKENS[0])}
            >
              {TOKENS.map(token => (
                <option key={token.symbol} value={token.symbol}>
                  {token.symbol}
                </option>
              ))}
            </select>
            <span className="balance">Balance: {fromToken.balance}</span>
          </div>
          <input
            type="number"
            className="amount-input"
            placeholder="0.0"
            value={fromAmount}
            onChange={(e) => handleFromAmountChange(e.target.value)}
          />
        </div>

        <button className="swap-arrow" onClick={handleSwapTokens}>
          ↓
        </button>

        <div className="token-input">
          <div className="token-select">
            <select 
              className="token-button"
              value={toToken.symbol}
              onChange={(e) => setToToken(TOKENS.find(t => t.symbol === e.target.value) || TOKENS[1])}
            >
              {TOKENS.map(token => (
                <option key={token.symbol} value={token.symbol}>
                  {token.symbol}
                </option>
              ))}
            </select>
            <span className="balance">Balance: {toToken.balance}</span>
          </div>
          <input
            type="number"
            className="amount-input"
            placeholder="0.0"
            value={toAmount}
            onChange={(e) => handleToAmountChange(e.target.value)}
          />
        </div>
      </div>

      <button 
        className="swap-button"
        onClick={handleSwap}
        disabled={!fromAmount || !toAmount}
      >
        Swap Tokens
      </button>

      <div className="stats">
        <div className="stat-card">
          <span className="stat-value">0.3%</span>
          <div className="stat-label">Swap Fee</div>
        </div>
        <div className="stat-card">
          <span className="stat-value">~2s</span>
          <div className="stat-label">Est. Time</div>
        </div>
      </div>

      {!hasPremium && (
        <div className="premium-features">
          <h3 className="premium-title">🌟 Premium Features</h3>
          <ul>
            <li>Advanced price charts & analytics</li>
            <li>Limit orders & stop-loss</li>
            <li>Portfolio tracking & insights</li>
            <li>Priority customer support</li>
            <li>Reduced swap fees (0.1%)</li>
          </ul>
          <button className="unlock-button" onClick={handleUnlockPremium}>
            Unlock Premium - $2
          </button>
        </div>
      )}

      {hasPremium && (
        <div className="premium-features">
          <h3 className="premium-title">✅ Premium Active</h3>
          <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: '1rem 0' }}>
            You now have access to all premium features including advanced analytics, 
            limit orders, and reduced fees!
          </p>
          <div className="stats" style={{ marginTop: '1rem' }}>
            <div className="stat-card">
              <span className="stat-value">0.1%</span>
              <div className="stat-label">Premium Fee</div>
            </div>
            <div className="stat-card">
              <span className="stat-value">∞</span>
              <div className="stat-label">Limit Orders</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TokenSwap;