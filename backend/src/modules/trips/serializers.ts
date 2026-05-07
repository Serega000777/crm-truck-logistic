export function serializeTrip(trip: {
  id: string;
  tripDate: Date;
  destination: string;
  amount: unknown;
  distanceKm: unknown;
  comment: string | null;
  moneyStatus: 'PAID' | 'UNPAID';
  vehicle?: { id: string; name: string; plate: string | null } | null;
}) {
  return {
    id: trip.id,
    tripDate: trip.tripDate.toISOString().slice(0, 10),
    destination: trip.destination,
    amount: Number(trip.amount),
    distanceKm: trip.distanceKm == null ? null : Number(trip.distanceKm),
    comment: trip.comment,
    moneyStatus: trip.moneyStatus,
    vehicle: trip.vehicle
      ? {
          id: trip.vehicle.id,
          name: trip.vehicle.name,
          plate: trip.vehicle.plate,
        }
      : null,
  };
}
