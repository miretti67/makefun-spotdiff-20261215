OddPair.howTo = function howToPlay() {
  return `<h2>How to play</h2><ol>
    <li>Compare Before and After. Click a change in either picture to mark it on both.
      Use the arrows and Space to play by keyboard. Tab swaps sides.</li>
    <li>Hold <kbd>L</kbd> to magnify both pictures. Press <kbd>H</kbd> for a hint lamp
      over an unfound change. Each hint costs 250 points.</li>
    <li>Finds add 4 seconds on the clock. Chain finds within 8 seconds for up to
      ×5 points. A miss breaks the chain except in Chill.</li>
    <li>Earn three stars with no hints and at most two misses on a timed hunt.
      Zen is untimed and awards up to two stars.</li>
    <li>Win the Daily Challenge in any mode to grow your streak. The new pair arrives
      at midnight UTC.</li>
  </ol>${OddPair.button('close', 'Got it', 'Got it', 'primary')}`;
};
