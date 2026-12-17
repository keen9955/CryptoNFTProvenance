// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CryptoNFTProvenance title', () => {
    render(<App />);
    const titleElement = screen.getByText(/CryptoNFTProvenance/i);
    expect(titleElement).toBeInTheDocument();
});
