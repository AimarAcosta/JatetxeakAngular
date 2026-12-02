import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Jatetxeak } from '../jatetxeak';
import { Jatetxea } from '../jatetxea';
import { NgxPaginationModule } from 'ngx-pagination';
import { desberdinak, gakoa, lurraldeDesberdinak } from '../testua';

@Component({
  selector: 'app-jatetxe-zerrenda',
  standalone: true,
  imports: [FormsModule, RouterLink, NgxPaginationModule],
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

  orria = signal(1);

  lurraldea = signal('');

  herria = signal('');

  lurraldeak = computed(() => lurraldeDesberdinak(this.jatetxeak().map((j) => j.territory)));

  lurraldekoak = computed(() => {
    const l = gakoa(this.lurraldea());
    return l ? this.jatetxeak().filter((j) => gakoa(j.territory).includes(l)) : this.jatetxeak();
  });

  herriak = computed(() => desberdinak(this.lurraldekoak().map((j) => this.herriaLortu(j))));

  bilaketaAldatu(testua: string): void {
    this.bilaketa.set(testua);
    this.orria.set(1);
  }

  lurraldeaAldatu(l: string): void {
    this.lurraldea.set(l);
    this.herria.set('');
    this.orria.set(1);
  }

  herriaAldatu(h: string): void {
    this.herria.set(h);
    this.orria.set(1);
  }

  iragaziak = computed(() => {
    let zerrenda = this.lurraldekoak();

    const h = gakoa(this.herria());
    if (h) {
      zerrenda = zerrenda.filter((j) => gakoa(this.herriaLortu(j)) === h);
    }

    const b = gakoa(this.bilaketa());
    if (b) {
      zerrenda = zerrenda.filter((j) => gakoa(this.herriaLortu(j)).includes(b));
    }

    return zerrenda;
  });
}
