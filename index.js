import { handleQuote } from './src/handlers/quote';

const generateBtn = document.getElementById('generate-btn');
generateBtn.addEventListener('click', generateAndDisplayRandomQuote);
