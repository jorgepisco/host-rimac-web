// shell-rimac/src/app/home/home.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  
  features = [
    {
      title: 'Seguro Vehicular',
      description: 'Protege tu vehículo con la cobertura más completa. Asistencia 24/7 en todo el país.',
      icon: '🚗'
    },
    {
      title: 'Seguro de Salud',
      description: 'Accede a los mejores centros médicos y especialistas con cobertura nacional e internacional.',
      icon: '🏥'
    },
    {
      title: 'Seguro de Vida',
      description: 'Garantiza el bienestar económico de tu familia con nuestros planes personalizados.',
      icon: '❤️'
    },
    {
      title: 'SOAT Digital',
      description: 'Compra tu SOAT en minutos, 100% digital. Cumple con la ley de manera rápida y segura.',
      icon: '🛡️'
    },
    {
      title: 'Seguro Hogar',
      description: 'Protege tu casa y todo lo que hay en ella contra robos, incendios y desastres naturales.',
      icon: '🏠'
    },
    {
      title: 'Seguro Viaje',
      description: 'Viaja tranquilo con cobertura médica internacional y asistencia en todo momento.',
      icon: '✈️'
    }
  ];

  stats = [
    { value: '2M+', label: 'Clientes Satisfechos' },
    { value: '98%', label: 'Satisfacción' },
    { value: '24/7', label: 'Atención Continua' },
    { value: '125', label: 'Años de Experiencia' }
  ];

  ngOnInit(): void {
    // Animaciones al hacer scroll
    this.initScrollAnimations();
  }

  private initScrollAnimations(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observar elementos para animar
    document.querySelectorAll('.feature-card, .stat-card').forEach(el => {
      observer.observe(el);
    });
  }
}