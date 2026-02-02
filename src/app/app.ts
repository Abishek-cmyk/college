import { Component, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup} from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']   // <-- fixed here
})
export class App {

  showResult = signal(false); // initial false: form box visible, result box hidden
  submittedData = signal<any>(null); // can store string, number, object, etc.

  registerForm: FormGroup;   

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      gender: ['', Validators.required]
    });
  }

  submitForm() {
    if (this.registerForm.valid) {
      this.submittedData.set(this.registerForm.value);
      this.showResult.set(true);
    }
  }

  goBack() {
    this.showResult.set(false); 
    this.registerForm.reset();
  }
  
  
  textColor = 'blue';

changeColor() {
  this.textColor = 'purple';
}

}

