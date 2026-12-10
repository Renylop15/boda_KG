import { Component, computed, input, output } from '@angular/core';

export type VehicleType = 'Sedan' | 'SUV' | 'Small Van';

interface FleetOption {
  id: VehicleType;
  name: string;
  models: string;
  passengers: string;
  luggage: string;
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
            'Traslados puerta a puerta con anfitrión profesional. Selecciona la unidad ideal para tu grupo y equipaje.',
          selectBtn: 'RESERVAR',
          perks: [
            'Unidad 100% privada',
            'Aire acondicionado',
            'Anfitrión profesional',
            'Equipaje incluido'
          ]
        }
      : {
          overline: 'CHOOSE YOUR PRIVATE RIDE',
          title: 'AVAILABLE VEHICLES',
          subtitle:
            'Door-to-door private service with a professional host. Pick the unit that best fits your group and luggage.',
          selectBtn: 'BOOK',
          perks: [
            '100% Private unit',
            'Climate control A/C',
            'Professional host',
            'Luggage included'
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
            luggage: '2–3 maletas',
            idealFor: 'Parejas o viaje individual'
          },
          {
            id: 'SUV',
            name: 'SUV',
            models: 'Highlander, Sienna o similar',
            passengers: 'Hasta 4 pasajeros',
            luggage: '4 maletas',
            idealFor: 'Familias o grupos pequeños'
          },
          {
            id: 'Small Van',
            name: 'Small Van',
            models: 'Toyota Hiace o similar',
            passengers: 'Hasta 10 pasajeros',
            luggage: '8–10 maletas',
            idealFor: 'Amigos y grupos grandes'
          }
        ]
      : [
          {
            id: 'Sedan',
            name: 'Sedan',
            models: 'Corolla, Prius or similar',
            passengers: 'Up to 3 passengers',
            luggage: '2–3 suitcases',
            idealFor: 'Couples & solo guests'
          },
          {
            id: 'SUV',
            name: 'SUV',
            models: 'Highlander, Sienna or similar',
            passengers: 'Up to 4 passengers',
            luggage: '4 suitcases',
            idealFor: 'Families & small groups'
          },
          {
            id: 'Small Van',
            name: 'Small Van',
            models: 'Toyota Hiace or similar',
            passengers: 'Up to 10 passengers',
            luggage: '8–10 suitcases',
            idealFor: 'Friends & larger groups'
          }
        ]
  );

  onSelect(vehicle: VehicleType): void {
    this.selectVehicle.emit(vehicle);
  }
}
