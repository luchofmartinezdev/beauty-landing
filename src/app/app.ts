import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header';
import { HeroComponent } from './components/hero/hero';
import { Services } from './components/services/services';
import { Footer } from './components/footer/footer';
import { FloatingButton } from './components/floating-button/floating-button';

interface Service {
  id: number;
  title: string;
  description: string;
  price: string;
  image: string; // En un caso real, usarías URLs de imágenes
  category: 'uñas' | 'cabello' | 'estética';
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, HeroComponent, Services, Footer, FloatingButton],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  businessName = 'Estética Lumière';
  phoneNumber = '5491112345678'; // REEMPLAZAR con tu número real

  services: Service[] = [
    {
      id: 1,
      title: 'Manicuría Rusa',
      description: 'Limpieza profunda de cutículas y nivelación con base rubber para un acabado impecable.',
      price: '$12.000',
      image: '💅',
      category: 'uñas'
    },
    {
      id: 2,
      title: 'Soft Gel Nails',
      description: 'Extensión de uñas con tips de gel de alta calidad, ligeras y ultra naturales.',
      price: '$18.500',
      image: '✨',
      category: 'uñas'
    },
    {
      id: 3,
      title: 'Diseño de Cejas',
      description: 'Perfilado con pinza y sombreado con henna para una mirada definida.',
      price: '$8.500',
      image: '👁️',
      category: 'estética'
    },
    {
      id: 4,
      title: 'Kapping Gel',
      description: 'Capa protectora de gel sobre uña natural para evitar quiebres y asegurar el largo.',
      price: '$10.000',
      image: '🛡️',
      category: 'uñas'
    }
  ];

  /**
   * Abre WhatsApp con un mensaje predefinido
   * @param serviceName (Opcional) El nombre del servicio que le interesa al cliente
   */
  bookAppointment(serviceName?: string): void {
    let message = '';
    
    if (serviceName) {
      message = `Hola! 👋 Me gustaría reservar un turno para *${serviceName}*.`;
    } else {
      message = 'Hola! 👋 Me gustaría consultar por turnos disponibles.';
    }

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${this.phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  }
}
