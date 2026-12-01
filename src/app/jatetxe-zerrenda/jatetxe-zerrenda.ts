import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Jatetxeak } from '../jatetxeak';
import { Jatetxea } from '../jatetxea';

@Component({
  selector: 'app-jatetxe-zerrenda',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './jatetxe-zerrenda.html',
  styleUrl: './jatetxe-zerrenda.css',
})
export class JatetxeZerrenda implements OnInit {
  private jatetxeakService = inject(Jatetxeak);

  jatetxeak = signal<Jatetxea[]>([]);

  ngOnInit(): void {
    this.jatetxeakService.guztiak().subscribe((datuak) => {
      console.log('Jatetxe kopurua:', datuak.length);
      console.log(datuak);
      this.jatetxeak.set(datuak);
    });
  }

  herriaLortu(j: Jatetxea): string {
    return (j.municipality || j.locality || '').trim();
  }

  bilaketa = signal('');

  iragaziak = computed(() => {
    const testua = this.bilaketa().trim().toLowerCase();
    if (!testua) return this.jatetxeak();

    return this.jatetxeak().filter((j) => this.herriaLortu(j).toLowerCase().includes(testua));
  });
}
