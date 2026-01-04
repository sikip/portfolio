import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import emailjs from 'emailjs-com';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  submitted = false;
  loading = false;

  formData = {
    name: '',
    email: '',
    message: '',
    date: '',
    time: ''
  };

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  isValidEmail(email: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  setDateTime() {
    const now = new Date();
    this.formData.date = now.toLocaleDateString('fr-FR');
    this.formData.time = now.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  isSpam(): boolean {
    const text = this.formData.message.toLowerCase();
    return text.includes('http') || text.includes('www');
  }

  sendMessage() {
    this.submitted = true;

    if (!this.formData.name.trim() ||
        !this.isValidEmail(this.formData.email) ||
        !this.formData.message.trim()) {
      return;
    }

    if (this.isSpam()) {
      if (isPlatformBrowser(this.platformId)) alert('Message détecté comme spam ❌');
      return;
    }

    this.loading = true;
    this.setDateTime();

    emailjs.send(
      'service_w9xy4uf',
      'template_9qtktju',
      this.formData,
      '_SIVfA9fZV70Yrq4T'
    ).then(() => {
      if (isPlatformBrowser(this.platformId)) alert('✅ Message envoyé');
      this.resetForm();
    }).catch(() => {
      if (isPlatformBrowser(this.platformId)) alert('❌ Erreur lors de l’envoi');
      this.loading = false;
    });
  }

  resetForm() {
    this.formData = {
      name: '',
      email: '',
      message: '',
      date: '',
      time: ''
    };
    this.submitted = false;
    this.loading = false;
  }
}
