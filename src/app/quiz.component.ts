import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.css']
})
export class QuizComponent {

  questions = signal([
    {
      image: 'assets/img/avenger.jpg',
      question: 'What is HTML?',
      options: ['<html>', 'console.log()', 'SELECT *'],
      correct: 0
    },
    {
      image: 'assets/img/doom.jpg',
      question: 'Which is Angular framework?',
      options: ['React', 'Vue', 'Angular'],
      correct: 2
    }
  ]);

  currentIndex = signal(0);
  selectedOption = signal<number | null>(null);
  score = signal(0);
  showResult = signal(false);
  showScoreImage = signal(false);

  selectOption(index: number) {
    if (this.selectedOption() !== null) return;

    this.selectedOption.set(index);

    if (index === this.questions()[this.currentIndex()].correct) {
      this.score.set(this.score() + 1);
    }
  }

  nextQuestion() {
    this.selectedOption.set(null);

    if (this.currentIndex() < this.questions().length - 1) {
      this.currentIndex.set(this.currentIndex() + 1);
    } else {
      this.showResult.set(true);
    }
  }

  getScoreImage() {
    if (this.score() === this.questions().length) {
      return 'assets/img/iron.jpg';
    } else if (this.score() >= 1) {
      return 'assets/img/thor.jpg';
    } else {
      return 'assets/img/spider.jpg';
    }
  }
}
