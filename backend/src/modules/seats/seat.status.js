// slots: [{ half: 1 | 2, holdExpiresAt? }]
function seatStatus(slots) {
  const halfStatus = (half) => {
    const slot = slots.find((s) => s.half === half);
    if (!slot) return 'available';
    return slot.holdExpiresAt ? 'hold' : 'booked';
  };

  const first = halfStatus(1);
  const second = halfStatus(2);
  const full = first === 'available' && second === 'available' ? 'available' : 'unavailable';

  let label = 'Khali';
  if (first !== 'available' && second !== 'available') {
    label = first === 'hold' && second === 'hold' ? 'Hold' : 'Booked';
  } else if (first !== 'available') label = '2nd shift khali';
  else if (second !== 'available') label = '1st shift khali';

  return { first, second, full, label };
}

module.exports = { seatStatus };
