import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Jatetxeak } from '../jatetxeak';
import { Jatetxea } from '../jatetxea';

@Component({
  selector: 'app-jatetxe-xehetasuna',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './jatetxe-xehetasuna.html',
  styleUrl: './jatetxe-xehetasuna.css',
})
export class JatetxeXehetasuna implements OnInit {
  private route = inject(ActivatedRoute);
  private jatetxeakService = inject(Jatetxeak);

  jatetxea = signal<Jatetxea | null>(null);

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.jatetxeakService.bat(id).subscribe((datua) => {
          this.jatetxea.set(datua);
        });
      }
    });
  }
}
