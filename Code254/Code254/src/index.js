import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '../src/main-component/App/App';
import '../node_modules/react-modal-video/scss/modal-video.scss';
import 'bootstrap/dist/css/bootstrap.min.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './css/fontawesome.css';
import './css/themify-icons.css';
import './css/animate.css';
import './sass/style.scss';

const root = ReactDOM.createRoot(document.getElementById('root'));

/*
// 🎉 Fun, ultra vibrant, chaotic background
const FunBackground = () => {
  const totalShapes = 30;
  const totalSymbols = 25;
  const totalWords = 25;

  const shapes = Array.from({ length: totalShapes }).map((_, i) => <div key={`shape-${i}`} className="shape"></div>);
  const symbolsArray = ['{ }', '< />', '();', '[]', '!=', '//', '++', '--', '&&', '||', '%', '$', '#', '@', '?'];
  const symbols = Array.from({ length: totalSymbols }).map((_, i) => (
    <div key={`symbol-${i}`} className="code-symbol">{symbolsArray[i % symbolsArray.length]}</div>
  ));
  const wordsArray = ['HTML','CSS','JS','Python','GhettoCode','BugBusters','React','Node','AI','Coder','Debug','Fun','Loop','Array','Function','Variable','Object','Class','Element','Component','State','Props','Event','Logic','Game'];
  const words = Array.from({ length: totalWords }).map((_, i) => (
    <div key={`word-${i}`} className="lang-name">{wordsArray[i % wordsArray.length]}</div>
  ));

  return <>
    {shapes}
    {symbols}
    {words}
  </>;
};
*/

root.render(
  <React.StrictMode>
    {/* <div className="global-background">
      <FunBackground /> */}
      <App />
    {/* </div> */}
  </React.StrictMode>
);
