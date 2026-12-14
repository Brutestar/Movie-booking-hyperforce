import { seatRows } from "../../services/bookingService";

export default function SeatLayout({ selected, taken, toggle }: {
  selected: string[]; taken: Set<string>; toggle: (seat: string) => void;
}) {
  return <div className="panel seat-panel">
    <div className="screen">Screen</div>
    <div className="seat-grid">{seatRows.map((row) =>
      <div className="seat-row" key={row[0]}>
        {row.map((seat) => <button key={seat} type="button" className="seat" aria-label={`Seat ${seat}`}
          disabled={taken.has(seat)} aria-pressed={selected.includes(seat)} onClick={() => toggle(seat)}>{seat}</button>)}
      </div>
    )}</div>
    <div className="seat-legend"><span>Available</span><span>Selected</span><span>Booked</span></div>
  </div>;
}
