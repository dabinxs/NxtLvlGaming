import { enqueueNoveltyPrintJob, loadLocalPrintQueue } from "./NoveltyPrintEngine";
import { supabase } from "../../lib/supabase";

jest.mock("./NoveltyPhase1Tools", () => ({}));
jest.mock("../../lib/supabase", () => ({
  CMS_MEDIA_BUCKET: "test",
  supabase: { storage: { from: jest.fn() }, from: jest.fn() },
}));

const request = {
  productId: "custom-socks",
  imageDataUrl: "data:image/png;base64,AA==",
  requireRemote: true,
};
const upload = jest.fn();
const insert = jest.fn();
const originalFetch = global.fetch;
const originalCrypto = global.crypto;
beforeAll(() => { if (!originalCrypto) global.crypto = require("crypto").webcrypto; });
afterAll(() => { if (!originalCrypto) delete global.crypto; });

beforeEach(() => {
  localStorage.clear();
  global.fetch = jest.fn(async () => ({ blob: async () => new Blob(["test"], { type: "image/png" }) }));
  supabase.storage.from.mockReturnValue({
    list: async () => ({ data: [] }),
    getPublicUrl: () => ({ data: { publicUrl: "https://example.invalid/test.png" } }),
    upload,
  });
  supabase.from.mockReturnValue({ insert });
});
afterEach(() => { global.fetch = originalFetch; });

test("failed image upload does not issue a guided ticket", async () => {
  upload.mockResolvedValue({ error: new Error("offline") });
  await expect(enqueueNoveltyPrintJob(request)).rejects.toThrow("offline");
  expect(loadLocalPrintQueue()).toEqual([]);
  expect(insert).not.toHaveBeenCalled();
});

test("the station can find a guided job by its upload path and ticket", async () => {
  upload.mockResolvedValue({ error: null });
  insert.mockResolvedValue({ error: null });
  const job = await enqueueNoveltyPrintJob(request);
  expect(upload.mock.calls[0][0]).toContain(`print-queue/t${job.ticketNumber}__custom-socks__m0__${job.id}`);
  expect(loadLocalPrintQueue()[0].id).toBe(job.id);
});

test("operator workspace keeps its offline queue fallback", async () => {
  upload.mockResolvedValue({ error: new Error("offline") });
  const job = await enqueueNoveltyPrintJob({ ...request, requireRemote: false });
  expect(loadLocalPrintQueue()[0].id).toBe(job.id);
});
