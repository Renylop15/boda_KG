import { Component, computed, input, output } from '@angular/core';

export type VehicleType = 'Sedan' | 'SUV' | 'Small Van';

interface FleetOption {
  id: VehicleType;
  name: string;
  models: string;
  passengers: string;
  idealFor: string;
}

@Component({
  selector: 'app-fleet',
  standalone: true,
  templateUrl: './fleet.component.html',
  styleUrl: './fleet.component.css'
})
export class FleetComponent {
  readonly lang = input<'en' | 'es'>('en');
  readonly selectVehicle = output<VehicleType>();

  readonly copy = computed(() =>
    this.lang() === 'es'
      ? {
          overline: 'ELIGE TU UNIDAD PRIVADA',
          title: 'UNIDADES DISPONIBLES',
          subtitle:
            'Traslados puerta a puerta con anfitrión profesional. Selecciona la unidad ideal para tu grupo.',
          selectBtn: 'RESERVAR',
          perks: [
            'Unidad 100% privada',
            'Aire acondicionado',
            'Anfitrión profesional'
          ]
        }
      : {
          overline: 'CHOOSE YOUR PRIVATE RIDE',
          title: 'AVAILABLE VEHICLES',
          subtitle:
            'Door-to-door private service with a professional host. Pick the unit that best fits your group.',
          selectBtn: 'BOOK',
          perks: [
            '100% Private unit',
            'Climate control A/C',
            'Professional host'
          ]
        }
  );

  readonly vehicles = computed<FleetOption[]>(() =>
    this.lang() === 'es'
      ? [
          {
            id: 'Sedan',
            name: 'Sedan',
            models: 'Corolla, Prius o similar',
            passengers: 'Hasta 3 pasajeros',
            idealFor: 'Parejas o viaje individual'
          },
          {
            id: 'SUV',
            name: 'SUV',
            models: 'Highlander, Sienna o similar',
            passengers: 'Hasta 5 pasajeros',
            idealFor: 'Familias o grupos pequeños'
          },
          {
            id: 'Small Van',
            name: 'Small Van',
            models: 'Toyota Hiace o similar',
            passengers: 'Hasta 11 pasajeros',
            idealFor: 'Amigos y grupos grandes'
          }
        ]
      : [
          {
            id: 'Sedan',
            name: 'Sedan',
            models: 'Corolla, Prius or similar',
            passengers: 'Up to 3 passengers',
            idealFor: 'Couples & solo guests'
          },
          {
            id: 'SUV',
            name: 'SUV',
            models: 'Highlander, Sienna or similar',
            passengers: 'Up to 5 passengers',
            idealFor: 'Families & small groups'
          },
          {
            id: 'Small Van',
            name: 'Small Van',
            models: 'Toyota Hiace or similar',
            passengers: 'Up to 11 passengers',
            idealFor: 'Friends & larger groups'
          }
        ]
  );

  onSelect(vehicle: VehicleType): void {
    this.selectVehicle.emit(vehicle);
  }
}
