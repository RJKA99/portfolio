import '@fontsource-variable/familjen-grotesk';
import './portfolio.css';
import { initDemo } from './demo.js';
import { initCarousels } from './carousel.js';
import { MESSAGES, pageLang } from './messages.js';

initCarousels();
initDemo(MESSAGES[pageLang]);
