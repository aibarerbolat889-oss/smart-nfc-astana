const {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} = require("@firebase/rules-unit-testing");
const {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
  collection,
  writeBatch,
  getDocs,
} = require("firebase/firestore");
const fs = require("node:fs");
async function run() {
  const env = await initializeTestEnvironment({
    projectId: "demo-smart-nfc",
    firestore: {
      host: "127.0.0.1",
      port: 8190,
      rules: fs.readFileSync("firestore.rules", "utf8"),
    },
  });
  try {
    await env.clearFirestore();
    const profile = {
      type: "restaurant",
      theme: "light",
      accent: "#865835",
      name: "OKADZAKI",
      subtitle: "Мейрамхана",
      gisUrl: "https://2gis.kz/astana/firm/12345678",
      instagramUrl: "https://instagram.com/",
      tiktokUrl: "https://www.tiktok.com/",
      whatsapp: "77777777777",
      menuText: "Латте — 1200 ₸",
      wifiName: "Guest",
      wifiPass: "test1234",
      address: "Астана, Мәңгілік Ел, 20",
      businessHours: "08:00 – 22:00",
      infoNote: "Күн сайын",
      bonusText: "",
      logo: "",
      menuUrl: "",
      blocks: {
        showRating: true,
        showWifi: true,
        showMenu: true,
        showBonus: false,
        showInstagram: true,
        showWhatsapp: true,
      },
    };
    const path = "businesses/okadzaki",
      metrics = path + "/metrics",
      entry = metrics + "/" + "a".repeat(32);
    await env.withSecurityRulesDisabled(async (c) => {
      const db = c.firestore();
      await setDoc(doc(db, "admins/admin"), { ok: true });
      await setDoc(doc(db, "businessOwners/okadzaki"), { uid: "owner" });
      await setDoc(doc(db, path), profile);
    });
    const [admin, owner, other] = ["admin", "owner", "other"].map((id) =>
        env.authenticatedContext(id).firestore(),
      ),
      guest = env.unauthenticatedContext().firestore();
    await assertFails(setDoc(doc(guest, entry), { view: serverTimestamp() }));
    await assertFails(
      updateDoc(doc(owner, path), {
        statsEnabled: true,
        version: 1,
        updatedAt: serverTimestamp(),
      }),
    );
    await assertSucceeds(updateDoc(doc(admin, path), { statsEnabled: true }));
    await assertSucceeds(
      setDoc(doc(guest, entry), { view: serverTimestamp() }),
    );
    await assertFails(setDoc(doc(guest, entry), { view: serverTimestamp() }));
    await assertFails(getDocs(collection(guest, metrics)));
    await assertFails(getDocs(collection(other, metrics)));
    await assertSucceeds(getDocs(collection(owner, metrics)));
    await assertFails(
      updateDoc(doc(other, path), {
        name: "test",
        version: 1,
        updatedAt: serverTimestamp(),
      }),
    );
    const page = "menu-" + "1".repeat(32),
      url = path + "/menuPages/" + page;
    const b = writeBatch(owner);
    b.set(doc(owner, "previousProfiles/okadzaki"), {
      ...profile,
      statsEnabled: true,
    });
    b.update(doc(owner, path), {
      menuImages: [page, page, page, page, page],
      offer: "-10%",
      order: ["gallery", "promo"],
      photos: Array(8).fill("https://example.com/img"),
      version: 1,
      updatedAt: serverTimestamp(),
    });
    b.set(doc(owner, url), { image: "data:image/webp;base64,AA==" });
    await assertSucceeds(b.commit());
    await assertSucceeds(getDoc(doc(guest, url)));
    await assertSucceeds(updateDoc(doc(admin, path), { sitePaused: true }));
    await assertFails(getDoc(doc(guest, url)));
    await assertFails(getDoc(doc(guest, path)));
    await assertFails(
      setDoc(doc(guest, metrics + "/" + "2".repeat(32)), {
        wifi: serverTimestamp(),
      }),
    );
    await assertSucceeds(
      updateDoc(doc(admin, path), {
        statsEnabled: false,
        sitePaused: false,
        menuImages: [],
        photos: [],
      }),
    );
    await assertFails(getDocs(collection(owner, metrics)));
    console.log("Firestore permission checks passed");
  } finally {
    await env.cleanup();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
