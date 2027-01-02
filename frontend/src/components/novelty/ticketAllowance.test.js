import { ticketAllowance } from "./ticketAllowance";

const guest = {
  guest: true,
  limited: false,
  signals: async () => ({ latestEpoch: 100, unlockedTickets: new Set() }),
  previous: () => 123,
  deny: jest.fn(),
};

beforeEach(() => {
  localStorage.clear();
  guest.deny.mockClear();
});

test("an abandoned or failed send doesn't consume the event ticket", async () => {
  await ticketAllowance(guest);
  (await ticketAllowance(guest))();
  expect(await ticketAllowance(guest)).toBeNull();
  expect(guest.deny).toHaveBeenCalledWith(expect.stringContaining("#123"));
});

test("a password demo can repeat without resetting the QR allowance", async () => {
  (await ticketAllowance(guest))();
  const demo = { ...guest, guest: false, demo: true, limited: true };
  (await ticketAllowance(demo))();
  (await ticketAllowance(demo))();
  expect(await ticketAllowance(guest)).toBeNull();
});

test("a new event grants another ticket, stale signals do not", async () => {
  (await ticketAllowance(guest))();
  const at = latestEpoch => ticketAllowance({
    ...guest, signals: async () => ({ latestEpoch, unlockedTickets: new Set() }),
  });
  expect(await at(0)).toBeNull();
  (await at(101))();
  expect(await at(100)).toBeNull();
});

test("the operator's unlock can only be consumed once", async () => {
  (await ticketAllowance(guest))();
  const retry = { ...guest, signals: async () => ({ latestEpoch: 100, unlockedTickets: new Set(["123"]) }) };
  (await ticketAllowance(retry))();
  expect(await ticketAllowance(retry)).toBeNull();
});
