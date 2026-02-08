const quotes = [
  {
    quote: 'The only way to do great work is to love what you do',
    author: 'Steve Jobs',
  },
  {
    quote: 'Innovation distinguishes between a leader and a follower',
    author: 'Steve Jobs',
  },
  {
    quote: "Your time is limited, so don't waste it living someone else's life",
    author: 'Steve Jobs',
  },
  {
    quote: "Life is what happens when you're busy making other plans",
    author: 'John Lennon',
  },
  {
    quote:
      'Success is not final, failure is not fatal: it is the courage to continue that counts',
    author: 'Winston Churchill',
  },
  {
    quote: 'In the middle of every difficulty lies opportunity',
    author: 'Albert Einstein',
  },
  {
    quote: 'Do what you can, with what you have, where you are',
    author: 'Theodore Roosevelt',
  },
  {
    quote:
      'The future belongs to those who believe in the beauty of their dreams',
    author: 'Eleanor Roosevelt',
  },
  {
    quote: 'It always seems impossible until it’s done',
    author: 'Nelson Mandela',
  },
  {
    quote: 'Happiness depends upon ourselves',
    author: 'Aristotle',
  },
  {
    quote: "Don't watch the clock; do what it does. Keep going",
    author: 'Sam Levenson',
  },
  {
    quote: "Believe you can and you're halfway there",
    author: 'Theodore Roosevelt',
  },
];

const quoteElement = document.getElementById('quote');
const quoteAuthorElement = document.getElementById('quote-author');
const generateBtn = document.getElementById('generate-btn');

function generateRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  console.log(randomQuote);
  const { quote, author: quoteAuthor } = randomQuote;
  // const quote = randomQuote.quote;
  // const quoteAuthor = randomQuote.author;
  quoteElement.innerHTML = quote;
  quoteAuthorElement.textContent = quoteAuthor;
}

generateBtn.addEventListener('click', generateRandomQuote);
