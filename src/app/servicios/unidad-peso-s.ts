import { Injectable, signal } from '@angular/core';
export type UnidadPeso = 'kg' | 'lb';

@Injectable({
  providedIn: 'root',
})
export class UnidadPesoS {
  private readonly clave = 'vigia-unidad-peso';
  private readonly seleccion = signal<UnidadPeso>(this.leerUnidad());
  readonly unidad = this.seleccion.asReadonly();

  // Recuperar la unidad seleccionada
  private leerUnidad(): UnidadPeso {
    try {
      return localStorage.getItem(this.clave) === 'kg' ? 'kg' : 'lb';
    } catch {
      return 'lb';
    }
  }

  // Cambiar y guardar la unidad
  cambiar(unidad: UnidadPeso): void {
    this.seleccion.set(unidad);
    try {
      localStorage.setItem(this.clave, unidad);
    } catch { }
  }

  // Obtener la unidad secundaria
  get alternativa(): UnidadPeso {
    return this.unidad() === 'lb' ? 'kg' : 'lb';
  }

  // Convertir los gramos originales
  convertir(gramos: number | string | null | undefined, unidad: UnidadPeso = this.unidad()): number {
    return Number(gramos ?? 0) / (unidad === 'kg' ? 1000 : 453.59237);
  }

  // Mostrar el peso con su unidad
  formatear(gramos: number | string | null | undefined, unidad: UnidadPeso = this.unidad()): string {
    if (gramos == null || gramos === '' || !Number.isFinite(Number(gramos))) return '—';
    return `${this.convertir(gramos, unidad).toFixed(3)} ${unidad}`;
  }
}
