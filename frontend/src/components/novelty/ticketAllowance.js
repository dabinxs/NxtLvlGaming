// Shared across products. Only consume the allowance once delivery succeeds.
export async function ticketAllowance({ demo, guest, limited, signals, previous, deny }) {
  if (demo || (!guest && !limited)) return () => {};
  const { latestEpoch, unlockedTickets } = await signals();
  const epochKey = "nxtlvl-novelty-creation-epoch-v1";
  const usedKey = "nxtlvl-guest-created-in-epoch";
  const epoch = Math.max(Number(localStorage.getItem(epochKey)) || 0, latestEpoch || 0);
  const event = String(epoch || "default");
  if (epoch) localStorage.setItem(epochKey, event);

  if (localStorage.getItem(usedKey) !== event) {
    return () => localStorage.setItem(usedKey, event);
  }
  const ticket = previous();
  const unlockKey = `nxtlvl-ticket-unlock-used-${ticket}`;
  if (ticket && unlockedTickets.has(String(ticket)) && localStorage.getItem(unlockKey) !== "1") {
    return () => localStorage.setItem(unlockKey, "1");
  }
  deny(`You already have a ticket${ticket ? " (#" + ticket + ")" : ""}. Ask the print station for help if you need another.`);
  return null;
}
