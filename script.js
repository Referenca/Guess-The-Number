/*
// Guess My number intro!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
'use strict';
console.log(document.querySelector('.message').textContent);
// -----------------------------------------------------------------------------------------------------------------------------
// Selecting and Manipulatimg Elements!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
document.querySelector('.message').textContent = 'correct number!';

document.querySelector('.number').textContent = 13;
document.querySelector('.score').textContent = 10;
document.querySelector('.guess').value = 23;
console.log(document.querySelector('.guess').value);
// -------------------------------------------------------------------------------------------------------------------------------
*/
// Handling Click Events and Implementing The Game Logic and Manipulating CSS Style and CHLLANGE N1 and Highscore and Drying Up Code----------------------------------------------------------------------------------------------------------------------------
let secretNumber = Math.trunc(Math.random() * 20 + 1);
let score = 20;
let highScore = 0;

const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);

  // when the player loses.
  if (!guess) {
    displayMessage('No Number!!!');
    // when the player wins
  } else if (guess === secretNumber) {
    document.querySelector('.number').textContent = secretNumber;
    displayMessage('You Guessed corectly! :) Play again for a higher score');
    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').style.width = '30rem';
    if (score >= highScore) {
      highScore = score;
    }
    document.querySelector('.highscore').textContent = highScore;
    // when it's too high.
  } else if (guess > 0 && guess > secretNumber + 3 && guess <= 20) {
    if (score > 1) {
      displayMessage('Go lower!');
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      displayMessage('You lost the game! :(');
      document.querySelector('.score').textContent = 0;
    }
    // when it's too low.
  } else if (guess > 0 && guess < secretNumber - 3 && guess <= 20) {
    if (score > 1) {
      displayMessage('Go higher');
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      displayMessage('You lost the game! :(');
      document.querySelector('.score').textContent = 0;
    }
    // when it's a bit higher.
  } else if (guess > 0 && guess > secretNumber && guess <= 20) {
    if (score > 1) {
      displayMessage('Go a bit lower!');
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      displayMessage('You lost the game! :(');
      document.querySelector('.score').textContent = 0;
    }
    // when it's a bit lower.
  } else if (guess > 0 && guess < secretNumber && guess <= 20) {
    if (score > 1) {
      displayMessage('Go a bit higher!');
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      displayMessage('You lost the game! :(');
      document.querySelector('.score').textContent = 0;
    }
    // when it's larger than 20.
  } else if (guess > 20) {
    displayMessage(
      "The number you've entered is larger than 20, pls enter a number less than 20. ",
    );
    // when it's less than 0.
  } else if (guess < 0) {
    displayMessage(
      "The number you've entered is less than 0, pls enter a number between 0 and 20",
    );
  }
});

document.querySelector('.again').addEventListener('click', function () {
  score = 20;
  document.querySelector('.score').textContent = score;
  secretNumber = Math.trunc(Math.random() * 20 + 1);
  document.querySelector('.number').textContent = '?';
  guess = document.querySelector('.guess').value = '';
  displayMessage('start guessing');
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
});
